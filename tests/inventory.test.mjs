import assert from 'node:assert/strict';
import test from 'node:test';
import {readFile,stat} from 'node:fs/promises';
import {curateListings,isCollectionType,isListedDeveloper,isListedProject,isListedSalePrice,MINIMUM_PRICE_GAP} from '../app/listing-curation.ts';
const stock=JSON.parse(await readFile(new URL('../app/data/developer-inventory.json',import.meta.url),'utf8'));
const details=JSON.parse(await readFile(new URL('../app/data/property-details.json',import.meta.url),'utf8'));
const {default:worker}=await import('../dist/server/index.js');
const request=path=>worker.fetch(new Request('http://localhost'+path,{headers:{accept:'text/html'}}),{ASSETS:{fetch:async()=>new Response('Not found',{status:404})}},{waitUntil(){},passThroughOnException(){}});
test('World Islands keeps only Amali, with other islands removed and DAMAC stock preserved',async()=>{
  const removedProjects=['189','190','386','1445'];
  for(const id of ['189','190','386'])assert.equal(isListedDeveloper(stock.projects[id].developer),false);
  const removed=stock.units.filter(u=>removedProjects.includes(u.projectId));
  assert.equal(removed.length,8);
  const sitemap=await(await request('/sitemap.xml')).text();
  for(const unit of removed){
    assert.equal((await request('/properties/'+unit.id)).status,404);
    assert.ok(!sitemap.includes('/properties/'+unit.id));
  }
  const retained=stock.units.filter(u=>isListedSalePrice(u.price)&&isCollectionType(u.type)&&isListedProject(stock.projects[u.projectId]));
  assert.deepEqual([...new Set(retained.filter(u=>stock.projects[u.projectId].district==='The World Islands').map(u=>u.projectId))],['777']);
  assert.equal((await request('/properties/777-7')).status,200);
  assert.ok(sitemap.includes('/properties/777-7'));
  const damac=stock.units.filter(u=>stock.projects[u.projectId].developer==='DAMAC Properties'&&isCollectionType(u.type));
  assert.ok(damac.length>0);
  assert.equal(isListedDeveloper('DAMAC Properties'),true);
  for(const unit of damac){assert.equal(retained.includes(unit),isListedSalePrice(unit.price));assert.equal(sitemap.includes('/properties/'+unit.id+'</loc>'),isListedSalePrice(unit.price));}
  assert.equal((await request('/properties/'+damac[0].id)).status,isListedSalePrice(damac[0].price)?200:404);
  for(const path of ['/','/new-launches','/new-launches?emirate=Dubai&type=Villa']){
    const html=await(await request(path)).text();
    const visible=html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g,'');
    assert.doesNotMatch(visible,/Germany Island Villas|Sweden Beach Palace|The Floating Seahorse|Zuha Island|The Heart of Europe/);
    if(path==='/')assert.match(visible,/Amali Island/);
  }
});
test('Reportage stock is removed from catalogue filters, public routes and sitemap',async()=>{
  const removedProjects=Object.entries(stock.projects).filter(([,p])=>/reportage/i.test(p.developer));
  assert.equal(removedProjects.length,8);
  const removedIds=new Set(removedProjects.map(([id])=>id));
  assert.equal(stock.units.filter(u=>removedIds.has(u.projectId)&&isCollectionType(u.type)).length,502);
  const sitemap=await(await request('/sitemap.xml')).text();
  for(const unit of stock.units.filter(u=>removedIds.has(u.projectId)))assert.ok(!sitemap.includes('/properties/'+unit.id));
  for(const [projectId,p] of removedProjects){
    assert.equal(isListedDeveloper(p.developer),false);
    const unit=stock.units.find(u=>u.projectId===projectId);
    assert.equal((await request('/properties/'+unit.id)).status,404);
  }
  for(const path of ['/','/new-launches','/new-launches?emirate=Dubai&type=Townhouse']){
    const html=await(await request(path)).text();
    const visible=html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g,'');
    assert.doesNotMatch(visible,/Reportage|Taormina Village|Verdana|Reportage Hills/i);
  }
});
test('Modon has an official project showcase without invented individual stock',async()=>{
  const {modonEast}=await import('../app/modon-media.ts');
  const response=await request('/modon-nawayef-east');assert.equal(response.status,200);
  const html=await response.text();
  assert.match(html,/Individual availability on enquiry/);assert.match(html,/not photographs of completed or individually available units/);
  assert.match(html,/Confirm on enquiry/);assert.match(html,/preload="none"/);
  assert.ok(html.includes(modonEast.video));
  assert.match(html,/id="modon-gallery"/);assert.doesNotMatch(html,/href="https:\/\/world\.modon/);
  for(const photo of modonEast.images){assert.ok(html.includes(photo.url));assert.ok((await stat(new URL('../public'+photo.url,import.meta.url))).size>10000);}
  assert.equal(modonEast.images.length,2);assert.doesNotMatch(html,/nawayef-east-(living|dining|bedroom|pool)\.jpg|AED 6\.6M/);
  assert.equal(stock.units.filter(u=>/modon/i.test(stock.projects[u.projectId].developer)).length,0);
  for(const path of ['/','/new-launches','/sitemap.xml'])assert.ok((await(await request(path)).text()).includes('/modon-nawayef-east'));
});
test('the imported developer stock has unique eligible units and real images',async()=>{
  assert.equal(stock.coverage.projectsReviewed,108);assert.equal(stock.coverage.uponRequest.length,11);assert.equal(stock.units.length,2448);assert.equal(new Set(stock.units.map(u=>u.id)).size,2448);assert.equal(stock.coverage.complete,false);
  assert.equal(stock.units.filter(u=>stock.projects[u.projectId].emirate==='Dubai').length,1813);assert.equal(stock.units.filter(u=>stock.projects[u.projectId].emirate==='Abu Dhabi').length,635);
  for(const u of stock.units){assert.ok(['Villa','Townhouse','Apartment','Commercial'].includes(u.type));assert.ok(u.number&&u.size>0&&u.price>0);assert.ok(u.bedrooms===null||u.bedrooms>=0);assert.ok(stock.projects[u.projectId]);assert.doesNotMatch(u.number,/RESALE/i);}
  for(const p of Object.values(stock.projects)){assert.match(p.sourceUrl,/^https:\/\/geniemap.net\/\d+$/);assert.ok((await stat(new URL('../public'+p.image,import.meta.url))).size>0);}
});
test('catalogue and individual listing render their actual unit values',async()=>{
  let response=await request('/new-launches');assert.equal(response.status,200);let html=await response.text();assert.match(html,/\d+ selected properties/);assert.match(html,/Developer stock/);assert.match(html,/Sharjah/);assert.match(html,/Fujairah/);assert.match(html,/All listed developers/);assert.match(html,/not yet the complete UAE inventory/);
  for(const id of ['8120-v-188','7180-scy-or-1322',stock.units.find(u=>u.type==='Townhouse'&&isListedSalePrice(u.price)&&isListedProject(stock.projects[u.projectId])).id]){
    const u=stock.units.find(u=>u.id===id);response=await request('/properties/'+id);assert.equal(response.status,200);html=await response.text();const rendered=html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g,'');assert.ok(!rendered.includes(u.number));assert.ok(html.includes(u.price.toLocaleString('en-US',{maximumFractionDigits:2})));assert.ok(html.includes('23 September 2026'));assert.doesNotMatch(rendered,/null-bedroom|0-bedroom|undefined|Unit reference/);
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
  const html=await(await request('/properties/8120-v-189')).text();
  const key=details.projects['8120'].unitPlanKeys['V-189'];assert.ok(html.includes(details.layouts[key][0].url));assert.match(html,/Q1 2029/);assert.match(html,/Payment Plan/);
});

test('curation preserves source prices and enforces AED 1M gaps across filters',()=>{
  const before=JSON.stringify(stock);
  const eligible=stock.units.filter(unit=>isListedSalePrice(unit.price)&&isCollectionType(unit.type)&&isListedProject(stock.projects[unit.projectId]));
  const preferred=['777-7','5955-v9','7198-bayn-views-v-01-sw'];
  const featured=eligible.filter(unit=>preferred.includes(unit.id));
  for(const emirate of ['', 'Dubai', 'Abu Dhabi', 'Sharjah'])for(const type of ['', 'Villa', 'Townhouse', 'Penthouse']){
    const matching=eligible.filter(u=>(!emirate||stock.projects[u.projectId].emirate===emirate)&&(!type||u.type===type));
    for(const reserved of [[],featured]){
      const result=curateListings(matching,preferred,reserved);
      const ordered=[...result,...reserved].sort((a,b)=>a.price-b.price);
      for(let i=1;i<ordered.length;i++)assert.ok(ordered[i].price-ordered[i-1].price>=MINIMUM_PRICE_GAP);
      for(const unit of result)assert.ok(matching.includes(unit));
      assert.equal(new Set(ordered.map(u=>u.id)).size,ordered.length);
    }
  }
  assert.equal(JSON.stringify(stock),before);
});

test('homepage prioritises Palm Jebel Ali while developer filters and excluded types remain correct',async()=>{
  const html=await(await request('/')).text();
  for(const expected of ['palm-selection','why-dubai','Frond F','Selected resale opportunities','Developer stock'])assert.ok(html.includes(expected),expected);
  assert.ok(html.indexOf('id="palm-selection"') < html.indexOf('id="super-luxury"'));
  const abuDhabi=await(await request('/new-launches?emirate=Abu%20Dhabi&type=Townhouse')).text();
  assert.match(abuDhabi,/<option[^>]*selected[^>]*>Abu Dhabi<\/option>/);
  assert.match(abuDhabi,/<option[^>]*selected[^>]*>Townhouse<\/option>/);
  const penthouses=await(await request('/new-launches?type=Penthouse')).text();
  assert.match(penthouses,/No confirmed penthouse listings/);
  const sitemap=await(await request('/sitemap.xml')).text();
  for(const type of ['Apartment','Commercial']){
    const unit=stock.units.find(u=>u.type===type);
    assert.equal((await request('/properties/'+unit.id)).status,404);
    assert.ok(!sitemap.includes('/properties/'+unit.id));
  }
});

test('Aldar media and layouts stay attached to their exact stock records',async()=>{
  const media=JSON.parse(await readFile(new URL('../app/data/developer-media.json',import.meta.url),'utf8'));
  for(const [id,entry] of Object.entries(media)){
    const unit=stock.units.find(u=>u.id===id);assert.equal(unit.projectId,'1777');assert.equal(unit.type,'Villa');
    assert.match(entry.sourceUrl,/^https:\/\/world\.aldar\.com\/uae\/dubai\/athlon\/property\/Zeston-/);
    assert.match(entry.video,new RegExp('v_p_'+unit.bedrooms+'b_b\\.mp4'));
    const html=await(await request('/properties/'+id)).text();
    assert.match(html,/exterior animation/);assert.doesNotMatch(html,/Interior panoramas|id="interior-gallery"/);assert.match(html,/not photographs of a completed home/);
    assert.ok(html.includes(entry.video));assert.ok(html.includes(unit.price.toLocaleString('en-US',{maximumFractionDigits:2})));
    for(const photo of entry.images)assert.ok(!html.includes(photo.url));
    for(const asset of entry.floorPlans){assert.ok(html.includes(asset.url));assert.ok((await stat(new URL('../public'+asset.url,import.meta.url))).size>1000);}
    const visible=html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g,'').replace(/<[^>]*>/g,'');
    assert.ok(!visible.includes(unit.number));assert.doesNotMatch(visible,/Zeston-11-01|Zeston-51-01|Delphi-103-04/);
  }
  const other=await(await request('/properties/1777-athlon-zeston-v-46-01')).text();
  assert.ok(!other.includes('/stock/aldar/'));assert.ok(!other.includes('id="developer-media"'));
  const home=await(await request('/')).text();assert.match(home,/Athlon \/ Five-bedroom villa/);assert.match(home,/Athlon \/ Six-bedroom villa/);
  for(const id of Object.keys(media))assert.ok(home.includes('/properties/'+id));
});
