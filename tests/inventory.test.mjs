import assert from 'node:assert/strict';
import test from 'node:test';
import {readFile,stat} from 'node:fs/promises';
const stock=JSON.parse(await readFile(new URL('../app/data/developer-inventory.json',import.meta.url),'utf8'));
const details=JSON.parse(await readFile(new URL('../app/data/property-details.json',import.meta.url),'utf8'));
const {default:worker}=await import('../dist/server/index.js');
const request=path=>worker.fetch(new Request('http://localhost'+path,{headers:{accept:'text/html'}}),{ASSETS:{fetch:async()=>new Response('Not found',{status:404})}},{waitUntil(){},passThroughOnException(){}});
test('the imported developer stock has unique eligible units and real images',async()=>{
  assert.equal(stock.coverage.projectsReviewed,108);assert.equal(stock.coverage.uponRequest.length,11);assert.equal(stock.units.length,2448);assert.equal(new Set(stock.units.map(u=>u.id)).size,2448);assert.equal(stock.coverage.complete,false);
  assert.equal(stock.units.filter(u=>stock.projects[u.projectId].emirate==='Dubai').length,1813);assert.equal(stock.units.filter(u=>stock.projects[u.projectId].emirate==='Abu Dhabi').length,635);
  for(const u of stock.units){assert.ok(['Villa','Townhouse','Apartment','Commercial'].includes(u.type));assert.ok(u.number&&u.size>0&&u.price>0);assert.ok(u.bedrooms===null||u.bedrooms>=0);assert.ok(stock.projects[u.projectId]);assert.doesNotMatch(u.number,/RESALE/i);}
  for(const p of Object.values(stock.projects)){assert.match(p.sourceUrl,/^https:\/\/geniemap.net\/\d+$/);assert.ok((await stat(new URL('../public'+p.image,import.meta.url))).size>0);}
});
test('catalogue and individual listing render their actual unit values',async()=>{
  let response=await request('/new-launches');assert.equal(response.status,200);let html=await response.text();assert.match(html,/2,448 matching properties/);assert.match(html,/Developer stock/);assert.match(html,/Sharjah/);assert.match(html,/Fujairah/);assert.match(html,/All listed developers/);assert.match(html,/not yet the complete UAE inventory/);
  for(const id of ['8120-v-188','8379-rt-315',stock.units.find(u=>u.bedrooms===0).id,stock.units.find(u=>u.type==='Commercial').id]){
    const u=stock.units.find(u=>u.id===id);response=await request('/properties/'+id);assert.equal(response.status,200);html=await response.text();assert.ok(html.includes(u.number));assert.ok(html.includes(u.price.toLocaleString('en-US',{maximumFractionDigits:2})));assert.ok(html.includes(encodeURIComponent(u.number)));assert.ok(html.includes('23 September 2026'));assert.doesNotMatch(html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g,''),/null-bedroom|0-bedroom|undefined/);
  }
  response=await request('/properties/not-a-real-unit');assert.equal(response.status,404);
});
test('floor drawings match imported unit references and all local media exist',async()=>{
  for(const [id,p] of Object.entries(details.projects)){
    const numbers=new Set(stock.units.filter(u=>u.projectId===id).map(u=>u.number));
    for(const [number,key] of Object.entries(p.unitPlanKeys)){assert.ok(numbers.has(number));if(key)assert.ok(details.layouts[key]?.length);}
    for(const plan of p.paymentPlans){assert.ok(plan.name&&plan.milestones.length);for(const m of plan.milestones)assert.ok(m.amount&&m.timing);}
    for(const src of p.images||[])assert.ok((await stat(new URL('../public'+src,import.meta.url))).size>100);
  }
  for(const drawings of Object.values(details.layouts))for(const d of drawings)assert.ok((await stat(new URL('../public'+d.url,import.meta.url))).size>100);
  const html=await(await request('/properties/8379-rt-315')).text();
  const key=details.projects['8379'].unitPlanKeys['RT-315'];assert.ok(html.includes(details.layouts[key][0].url));assert.match(html,/Q3 2029/);assert.match(html,/Payment Plan 4 \(for 1 BR\)/);assert.match(html,/Radiant Terrace Brochure Final.pdf/);assert.match(html,/projectGallery/);
});
