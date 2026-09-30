import assert from 'node:assert/strict';
import test from 'node:test';
import {readFile,stat} from 'node:fs/promises';
import {isListedSalePrice,isListedProject,isCollectionType,selectLuxuryListings,priorityCommunities} from '../app/listing-curation.ts';
const read=async file=>JSON.parse(await readFile(new URL(file,import.meta.url),'utf8'));
const stock=await read('../app/data/developer-inventory.json');
const homes=await read('../app/data/luxury-sales.json');
const approved=await read('../app/data/approved-property-photos.json');
const {default:worker}=await import('../dist/server/index.js');
const request=path=>worker.fetch(new Request('http://localhost'+path,{headers:{accept:'text/html'}}),{ASSETS:{fetch:async()=>new Response('Not found',{status:404})}},{waitUntil(){},passThroughOnException(){}});
const visible=html=>html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g,'').replace(/<!--.*?-->/g,'');
const initial={community:'',type:'',beds:'',budget:'',status:'',sort:'priority'};

test('sale minimum removes low-priced stock from routes and discovery while preserving annual rentals',async()=>{
  const prior=stock.units.filter(u=>isCollectionType(u.type)&&isListedProject(stock.projects[u.projectId]));
  const removed=prior.filter(u=>!isListedSalePrice(u.price));
  const retained=prior.filter(u=>isListedSalePrice(u.price));
  assert.equal(removed.length,1128);assert.equal(retained.length,308);
  assert.equal(isListedSalePrice(8999999),false);assert.equal(isListedSalePrice(9000000),true);
  const sitemap=await(await request('/sitemap.xml')).text();
  const paths=new Set([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>new URL(m[1]).pathname));
  for(const u of removed)assert.ok(!paths.has('/properties/'+u.id));
  for(const u of retained)assert.ok(paths.has('/properties/'+u.id));
  const samples=[...new Map(removed.map(u=>[u.projectId,u])).values()];
  for(const u of samples)assert.equal((await request('/properties/'+u.id)).status,404,u.id);
  assert.equal((await request('/rent/ixora-rooftop-townhouse')).status,200);
});

test('luxury opportunities keep genuine prices and area basis with no duplicated homes',async()=>{
  assert.ok(homes.length>=30&&homes.length<=40);assert.equal(new Set(homes.map(h=>h.id)).size,homes.length);
  assert.equal(new Set(homes.map(h=>[h.community,h.bedrooms,h.areaSqft,h.plotSqft].join('|'))).size,homes.length);
  for(const community of priorityCommunities)assert.ok(homes.some(h=>h.community===community));
  for(const type of ['Villa','Townhouse','Penthouse'])assert.ok(homes.some(h=>h.type===type));
  assert.ok(homes.filter(h=>h.type==='Villa').length>homes.length/2);
  assert.doesNotMatch(JSON.stringify(homes),/https?:|sourceUrl|broker|agency|Property Finder|ESPACE|fämLuxe|LIVSQUARED|BESTRONG/i);
  const sitemap=await(await request('/sitemap.xml')).text();
  for(const h of homes){
    assert.ok(h.price>=15000000&&h.areaSqft>0);assert.ok(h.areaLabel&&h.handover&&h.paymentPlan);assert.equal(h.furnishing,'Unfurnished');
    const response=await request('/homes/'+h.id);assert.equal(response.status,200);
    const html=visible(await response.text());assert.ok(html.includes('AED '+h.price.toLocaleString('en-US')));assert.ok(html.includes(h.areaLabel));assert.ok(html.includes('Advertised unfurnished'));
    assert.ok(sitemap.includes('/homes/'+h.id));assert.doesNotMatch(html,/<iframe\b/);
    for(const match of html.matchAll(/<(?:a|form)\b[^>]*\b(?:href|action)="([^"]*)"/g)){const href=match[1].replaceAll('&amp;','&');if(!href.startsWith('tel:')&&!href.startsWith('https://wa.me/971585414999'))assert.equal(new URL(href,'http://localhost').origin,'http://localhost');}
    for(const photo of h.images){assert.ok(photo.src.startsWith('/sales/'));assert.ok(photo.caption&&photo.alt);assert.ok((await stat(new URL('../public'+photo.src,import.meta.url))).size>1000);}
  }
  assert.equal((await request('/homes/not-a-property')).status,404);
  assert.equal((await request('/homes/palm-courtyard-cinema-villa')).status,404);
  assert.ok(!sitemap.includes('/homes/palm-courtyard-cinema-villa'));
});

test('luxury filters combine correctly, favour Palm and preserve AED 1 million spacing',()=>{
  const before=JSON.stringify(homes);
  const selected=selectLuxuryListings(homes,initial);assert.equal(selected[0].community,'Palm Jumeirah');assert.equal(selected.length,homes.length);
  for(const community of ['',...priorityCommunities])for(const type of ['','Villa','Townhouse','Penthouse'])for(const budget of ['', '20000000','50000000']){
    const result=selectLuxuryListings(homes,{...initial,community,type,budget});
    for(const h of result){assert.ok(!community||h.community===community);assert.ok(!type||h.type===type);assert.ok(!budget||h.price<=Number(budget));}
    const prices=result.map(h=>h.price).sort((a,b)=>a-b);for(let i=1;i<prices.length;i++)assert.ok(prices[i]-prices[i-1]>=1000000);
  }
  for(const h of selectLuxuryListings(homes,{...initial,beds:'6',status:'Off-plan'})){assert.ok(h.bedrooms>=6);assert.equal(h.status,'Off-plan');}
  const ascending=selectLuxuryListings(homes,{...initial,sort:'low'}).map(h=>h.price);assert.deepEqual(ascending,[...ascending].sort((a,b)=>a-b));
  assert.equal(JSON.stringify(homes),before);
});

test('homepage and Buy expose luxury community filters and exact listing links',async()=>{
  for(const path of ['/','/buy']){
    const html=visible(await(await request(path)).text());assert.match(html,/id="luxury-homes"/);
    for(const community of priorityCommunities)assert.ok(html.includes(community));
    assert.match(html,/AED 15 million/);assert.match(html,/Maximum price/);
  }
  const filtered=visible(await(await request('/buy?community=Sur%20La%20Mer')).text());
  assert.ok(filtered.includes('/homes/sur-la-mer-upgraded-seafront'));assert.ok(!filtered.includes('/homes/emerald-hills-pool-villa'));
  const islands=visible(await(await request('/buy?community=Jumeirah%20Bay%20Island')).text());
  assert.ok(islands.includes('/homes/amalfi-coastal-townhouse'));assert.ok(!islands.includes('/homes/palm-sculptural-beach-villa'));
});

test('developer galleries only use reviewed exteriors and exclude staged interior panoramas',async()=>{
  const retained=stock.units.filter(u=>isListedSalePrice(u.price)&&isCollectionType(u.type)&&isListedProject(stock.projects[u.projectId]));
  const samples=[...new Map(retained.map(u=>[u.projectId,u])).values()];
  for(const u of samples){
    assert.ok(approved.includes(stock.projects[u.projectId].image));
    const html=visible(await(await request('/properties/'+u.id)).text());
    for(const m of html.matchAll(/<img\b[^>]*\bsrc="([^"]*)"/g)){const src=m[1];if(/^\/stock\/[^/]+(?:\/\d+)?\.(?:webp|jpg)/.test(src))assert.ok(approved.includes(src),src);}
    assert.doesNotMatch(html,/id="interior-gallery"|Interior panoramas/);
  }
});
