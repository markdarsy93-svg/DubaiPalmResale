import assert from 'node:assert/strict';
import test from 'node:test';
import {readFile,stat} from 'node:fs/promises';
const stock=JSON.parse(await readFile(new URL('../app/data/developer-inventory.json',import.meta.url),'utf8'));
const {default:worker}=await import('../dist/server/index.js');
const request=path=>worker.fetch(new Request('http://localhost'+path,{headers:{accept:'text/html'}}),{ASSETS:{fetch:async()=>new Response('Not found',{status:404})}},{waitUntil(){},passThroughOnException(){}});
test('the 103-project developer stock snapshot has unique eligible units and real images',async()=>{
  assert.equal(stock.coverage.projectsReviewed,103);assert.equal(stock.coverage.uponRequest.length,11);assert.equal(stock.units.length,1900);assert.equal(new Set(stock.units.map(u=>u.id)).size,1900);
  assert.equal(stock.units.filter(u=>stock.projects[u.projectId].emirate==='Dubai').length,1813);assert.equal(stock.units.filter(u=>stock.projects[u.projectId].emirate==='Abu Dhabi').length,87);
  for(const u of stock.units){assert.ok(['Villa','Townhouse'].includes(u.type));assert.ok(u.number&&u.size>0&&u.price>0&&u.bedrooms>0);assert.ok(stock.projects[u.projectId]);}
  for(const p of Object.values(stock.projects)){assert.match(p.sourceUrl,/^https:\/\/geniemap.net\/\d+$/);assert.ok((await stat(new URL('../public'+p.image,import.meta.url))).size>0);}
});
test('catalogue and individual listing render their actual unit values',async()=>{
  let response=await request('/new-launches');assert.equal(response.status,200);let html=await response.text();assert.match(html,/1,900 matching homes/);assert.match(html,/Developer stock/);
  for(const id of ['8120-v-188',stock.units.find(u=>stock.projects[u.projectId].emirate==='Abu Dhabi').id]){
    const u=stock.units.find(u=>u.id===id);response=await request('/properties/'+id);assert.equal(response.status,200);html=await response.text();assert.ok(html.includes(u.number));assert.ok(html.includes(u.price.toLocaleString('en-US')));assert.ok(html.includes(encodeURIComponent(u.number)));assert.ok(html.includes('23 September 2026'));
  }
  response=await request('/properties/not-a-real-unit');assert.equal(response.status,404);
});
