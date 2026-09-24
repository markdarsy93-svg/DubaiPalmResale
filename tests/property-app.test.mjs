import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import vm from 'node:vm';
import {registerHooks} from 'node:module';
registerHooks({resolve(specifier,context,next){return next(specifier.endsWith('/listing-curation')?`${specifier}.ts`:specifier,context);}});
const {parseShortlist,selectAppProperties,emptyAppFilters}=await import('../app/app-model.ts');
const row=(id,collection,price,extra={})=>({id:`${collection}:${id}`,collection,price,title:id,community:'Palm Jumeirah',emirate:'Dubai',type:'Villa',bedrooms:5,size:6500,status:'Ready',image:'',...extra});

test('app filters separate rentals and sales, combine the brief and preserve sale price gaps',()=>{
  const rows=[row('a','buy',15000000),row('b','buy',15400000),row('c','buy',18000000),row('d','buy',24000000,{community:'Emirates Hills'}),row('e','developer',9000000),row('f','rent',700000),row('g','rent',850000)];
  const sales=selectAppProperties(rows,'buy',{...emptyAppFilters,community:'Palm Jumeirah',budget:'20000000',beds:'5',type:'Villa',sort:'low'});
  assert.equal(sales.length,2);assert.ok(sales[1].price-sales[0].price>=1000000);
  assert.ok(sales.every(x=>x.community==='Palm Jumeirah'&&x.price<=20000000&&x.collection==='buy'));
  assert.deepEqual(selectAppProperties(rows,'rent',emptyAppFilters).map(x=>x.price),[700000,850000]);
  assert.deepEqual(selectAppProperties(rows,'developer',{...emptyAppFilters,query:'nothing'}),[]);
  assert.equal(rows.length,7);
});
test('shortlist rejects malformed storage and deduplicates valid property references',()=>{
  assert.deepEqual(parseShortlist('{broken'),[]);assert.deepEqual(parseShortlist('{"fake":true}'),[]);
  assert.deepEqual(parseShortlist(JSON.stringify(['buy:a','buy:a','rent:b','developer:c',null,8,'javascript:alert(1)','https://example.com'])),['buy:a','rent:b','developer:c']);
  assert.equal(parseShortlist(JSON.stringify(Array.from({length:250},(_,i)=>`buy:${i}`))).length,200);
});
test('manifest defines a same-site standalone app and real correctly sized icons',async()=>{
  const manifest=JSON.parse(await fs.readFile(new URL('../public/manifest.webmanifest',import.meta.url),'utf8'));
  assert.equal(manifest.start_url,'/app');assert.equal(manifest.scope,'/');assert.equal(manifest.display,'standalone');
  assert.deepEqual(manifest.icons.filter(x=>x.purpose==='any').map(x=>x.sizes),['192x192','512x512']);
  for(const icon of manifest.icons){
    assert.ok(icon.src.startsWith('/app-icons/'));
    const data=await fs.readFile(new URL('../public'+icon.src,import.meta.url));
    const [width,height]=icon.sizes.split('x').map(Number);
    assert.equal(data.readUInt32BE(16),width);assert.equal(data.readUInt32BE(20),height);
  }
  for(const shortcut of manifest.shortcuts)assert.ok(shortcut.url.startsWith('/app'));
});
test('offline worker caches the public app, excludes enquiry text and falls back when disconnected',async()=>{
  const handlers={};const stores=new Map();let online=true;
  const caches={
    open:async name=>{if(!stores.has(name))stores.set(name,new Map());const store=stores.get(name);return {
      addAll:async urls=>urls.forEach(url=>store.set(url,new Response('offline'))),
      put:async(request,response)=>store.set(typeof request==='string'?request:request.url,response),
      match:async request=>store.get(typeof request==='string'?request:request.url)?.clone(),
      keys:async()=>[...store.keys()],delete:async key=>store.delete(key),
    };},
    keys:async()=>[...stores.keys()],delete:async key=>stores.delete(key),
    match:async key=>{for(const store of stores.values()){if(store.has(key))return store.get(key).clone();}},
  };
  const self={location:{origin:'https://example.test'},clients:{claim:async()=>{}},addEventListener:(name,fn)=>handlers[name]=fn};
  vm.runInNewContext(await fs.readFile(new URL('../public/sw.js',import.meta.url),'utf8'),{self,caches,URL,Response,fetch:async request=>{if(!online)throw new Error('offline');return new Response(`network:${request.url}`);}});
  const pending=[];const waitUntil=promise=>pending.push(promise);
  handlers.install({waitUntil});await Promise.all(pending);
  const navigate=async path=>{let result;handlers.fetch({request:{url:`https://example.test${path}`,method:'GET',mode:'navigate'},waitUntil,respondWith:promise=>result=promise});const response=await result;await Promise.all(pending);return response.text();};
  await navigate('/app');await navigate('/contact?text=private-enquiry');
  const keys=[...stores.values()].flatMap(store=>[...store.keys()]);
  assert.ok(keys.includes('/app'));assert.ok(!keys.some(key=>key.includes('private-enquiry')));
  online=false;
  assert.equal(await navigate('/app'),'network:https://example.test/app');
  assert.equal(await navigate('/contact?text=private-enquiry'),'offline');
  let intercepted=false;handlers.fetch({request:{url:'https://outside.test/private.js',method:'GET'},respondWith:()=>intercepted=true});assert.equal(intercepted,false);
});
