import assert from 'node:assert/strict';
import test from 'node:test';
import {readFile,stat} from 'node:fs/promises';
import {selectRentals} from '../app/rental-filter.ts';
const rentals=JSON.parse(await readFile(new URL('../app/data/rental-inventory.json',import.meta.url),'utf8'));
const {default:worker}=await import('../dist/server/index.js');
const request=path=>worker.fetch(new Request('http://localhost'+path,{headers:{accept:'text/html'}}),{ASSETS:{fetch:async()=>new Response('Not found',{status:404})}},{waitUntil(){},passThroughOnException(){}});
const visible=html=>html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g,'');

test('rental collection preserves distinct unfurnished annual asking rents and separates sales',async()=>{
  assert.equal(rentals.length,7);assert.deepEqual(rentals.map(r=>r.annualRent),[700000,750000,800000,875000,1000000,1200000,1250000]);
  assert.equal(new Set(rentals.map(r=>r.id)).size,7);
  assert.equal(new Set(rentals.map(r=>[r.title,r.community,r.bedrooms,r.areaSqft].join('|'))).size,7);
  assert.deepEqual([...new Set(rentals.map(r=>r.type))].sort(),['Penthouse','Townhouse','Villa']);
  const data=JSON.stringify(rentals);assert.doesNotMatch(data,/https?:|sourceUrl|broker|agency|Savills|Betterhomes|Union Square|Provident|BlackBrick|Jade & Co/i);
  const catalogue=visible(await(await request('/rent')).text());assert.match(catalogue,/7<!-- --> <!-- -->homes/);assert.match(catalogue,/All home types/);
  const sales=await(await request('/new-launches')).text();const sitemap=await(await request('/sitemap.xml')).text();
  for(const r of rentals){
    assert.equal(r.furnishing,'Unfurnished');assert.equal(r.purpose,'rent');assert.equal(r.period,'year');assert.equal(r.currency,'AED');
    assert.ok(r.annualRent>=700000&&r.areaSqft>0);assert.ok(!sales.includes('/rent/'+r.id));
    const response=await request('/rent/'+r.id);assert.equal(response.status,200);const html=visible(await response.text());
    assert.ok(html.includes('AED '+r.annualRent.toLocaleString('en-US')+' / year'));assert.match(html,/Confirm on enquiry/);assert.ok(sitemap.includes('/rent/'+r.id));
    assert.equal((await request('/properties/'+r.id)).status,404);
    for(const photo of r.images){assert.ok(photo.src.startsWith('/rentals/'));assert.ok((await stat(new URL('../public'+photo.src,import.meta.url))).size>1000);assert.ok(html.includes(photo.src));}
  }
  assert.equal((await request('/rent/not-a-home')).status,404);
});
test('rental filters combine type, community and annual budget without mutating source order',()=>{
  const original=JSON.stringify(rentals);
  assert.deepEqual(selectRentals(rentals,'Townhouse','Al Barari',800000,'price-asc').map(r=>r.id),['ixora-rooftop-townhouse']);
  assert.equal(selectRentals(rentals,'Villa','Dubai Marina',Infinity,'price-asc').length,0);
  assert.equal(selectRentals(rentals,'Penthouse','',700000,'price-asc').length,0);
  assert.equal(selectRentals(rentals,'','',Infinity,'price-desc')[0].annualRent,1250000);
  assert.equal(selectRentals(rentals,'','',Infinity,'size-desc')[0].areaSqft,7823);
  assert.equal(JSON.stringify(rentals),original);
});
test('navigation stays onsite except the authorised WhatsApp contact channel',async()=>{
  const routes=['/','/new-launches','/modon-nawayef-east','/palm-jebel-ali-frond-f','/palm-jebel-ali-villas-for-sale','/palm-jebel-ali-resale','/palm-jebel-ali-villa-prices','/palm-jebel-ali-market-report-2026','/palm-jebel-ali-beach-collection','/palm-jebel-ali-coral-collection','/properties/1777-athlon-zeston-v-11-01','/properties/1777-athlon-zeston-v-51-01','/properties/8120-v-189','/rent',...rentals.map(r=>'/rent/'+r.id),'/contact',...['','/ar','/fr','/ru','/zh','/tr'].flatMap(l=>[...(l?[l]:[]),...['buy','sell','rent','mortgage','property-management','snagging'].map(s=>l+'/'+s)])];
  for(const path of [...new Set(routes)]){
    const response=await request(path);assert.equal(response.status,200,path);const html=visible(await response.text());
    for(const match of html.matchAll(/<(?:a|form)\b[^>]*\b(?:href|action)="([^"]*)"/g)){
      const href=match[1].replaceAll('&amp;','&');if(href.startsWith('tel:')||href.startsWith('https://wa.me/971585414999'))continue;
      const url=new URL(href,'http://localhost');assert.equal(url.origin,'http://localhost',`${path} links outside: ${href}`);
    }
    assert.doesNotMatch(html,/<iframe\b|Explore in 3D/);
  }
});
test('contact form escapes a supplied brief and provides phone and WhatsApp contact',async()=>{
  const html=await(await request('/contact?text='+encodeURIComponent('<script>alert(1)</script>'))).text();
  assert.match(html,/href="tel:\+971585414999"/);assert.match(html,/Send my enquiry/);assert.match(html,/name="consent"/);assert.ok(html.includes('&lt;script&gt;alert(1)&lt;/script&gt;'));
  assert.doesNotMatch(visible(html),/<script>alert\(1\)<\/script>/);
  const prepare=await readFile(new URL('../app/prepare-enquiry.ts',import.meta.url),'utf8');assert.match(prepare,/sessionStorage/);assert.doesNotMatch(prepare,/encodeURIComponent|https?:/);
});
