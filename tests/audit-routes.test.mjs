import assert from 'node:assert/strict';
import test from 'node:test';
const {default:worker}=await import('../dist/server/index.js');
const request=path=>worker.fetch(new Request('http://localhost'+path),{ASSETS:{fetch:async()=>new Response(null,{status:404})}},{waitUntil(){},passThroughOnException(){}});
test('legacy section URLs redirect and app stays out of search results',async()=>{
 for(const [from,to] of Object.entries({'/developer-stock':'/new-launches','/portfolio':'/buy','/communities':'/#addresses','/about':'/#about','/why-dubai':'/#why-dubai'})){
  const r=await request(from);assert.equal(r.status,301);assert.equal(r.headers.get('location'),to);
 }
 assert.match(await(await request('/app')).text(),/<meta[^>]*name="robots"[^>]*content="[^"]*noindex/);
 assert.match(await(await request('/sitemap.xml')).text(),/\/privacy/);
 assert.match(await(await request('/robots.txt')).text(),/Disallow: \/api\//);
});
test('contact and sale pages render one global contact button and listing schema',async()=>{
 for(const path of ['/contact','/buy','/sell','/rent']){
  const html=(await(await request(path)).text()).replace(/<script\b[^>]*>[\s\S]*?<\/script>/g,'');
  assert.equal((html.match(/class="floatingCta"/g)||[]).length,1,path);
  assert.equal((html.match(/class="siteHeaderSlot"/g)||[]).length,1,path);
 }
 const home=await import('../app/data/luxury-sales.json',{with:{type:'json'}});
 const h=home.default[0];const html=await(await request('/homes/'+h.id)).text();
 const schemas=[...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(x=>JSON.parse(x[1]));
 const listing=schemas.flatMap(x=>x['@graph']||[x]).find(x=>x['@type']==='RealEstateListing');
 assert.equal(listing.offers.price,h.price);assert.equal(listing.about.address.addressLocality,h.community);
});
