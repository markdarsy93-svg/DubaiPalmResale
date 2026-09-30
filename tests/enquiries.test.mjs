import test from 'node:test';
import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import { readFileSync } from 'node:fs';
import { handleEnquiry } from '../worker/enquiries.ts';

const payload = (extra={}) => ({id:crypto.randomUUID(),name:'Website QA',phone:'+971 500000000',intent:'buy',community:'Palm Jebel Ali',budget:'AED 20M',timing:'Exploring options',message:'Local test only',consent:true,source:'/contact',...extra});
const request = (body, origin='https://example.test') => new Request('https://example.test/api/enquiries',{method:'POST',headers:{'Content-Type':'application/json',origin,'cf-connecting-ip':'192.0.2.1'},body:JSON.stringify(body)});
function database() {
  const sql = new DatabaseSync(':memory:');
  sql.exec(readFileSync(new URL('../drizzle/0000_lush_kulan_gath.sql',import.meta.url),'utf8'));
  return { sql, DB: {
    prepare(query) {
      const statement = sql.prepare(query);
      return { bind(...args) { return {
        run: async () => ({meta:{changes:statement.run(...args).changes}}),
        first: async () => statement.get(...args),
      }; } };
    },
  } };
}
test('enquiry persists all fields and duplicate retries create one row',async()=>{
  const {sql,DB}=database();const input=payload();
  const first=await handleEnquiry(request(input),{DB});assert.equal(first.status,201);assert.equal((await first.json()).ok,true);
  assert.equal((await handleEnquiry(request(input),{DB})).status,200);
  const rows=sql.prepare('SELECT * FROM enquiries').all();assert.equal(rows.length,1);assert.equal(rows[0].name,input.name);assert.equal(rows[0].message,input.message);assert.equal(rows[0].notification_status,'not_configured');assert.ok(rows[0].consent_at);assert.equal(rows[0].client_hash.length,64);sql.close();
});
test('invalid requests, missing consent and cross-origin posts never save',async()=>{
  const {sql,DB}=database();
  for(const input of [payload({consent:false}),payload({phone:'invalid'}),payload({name:''}),payload({website:'spam'}),payload({message:'a'.repeat(22000)}),null])assert.equal((await handleEnquiry(request(input),{DB})).status,400);
  assert.equal((await handleEnquiry(request(payload(),'https://other.test'),{DB})).status,403);
  assert.equal((await handleEnquiry(new Request('https://example.test/api/enquiries'),{DB})).status,405);
  assert.equal(sql.prepare('SELECT COUNT(*) AS n FROM enquiries').get().n,0);sql.close();
});
test('storage failure reports failure and rapid submissions are limited',async()=>{
  assert.equal((await handleEnquiry(request(payload()),{})).status,503);
  const {sql,DB}=database();for(let i=0;i<5;i++)assert.equal((await handleEnquiry(request(payload()),{DB})).status,201);
  assert.equal((await handleEnquiry(request(payload()),{DB})).status,429);assert.equal(sql.prepare('SELECT COUNT(*) AS n FROM enquiries').get().n,5);sql.close();
});
test('notification failure preserves the saved enquiry and records failed delivery',async()=>{
  const {sql,DB}=database();const old=globalThis.fetch;let attempts=0;
  globalThis.fetch=async()=>{attempts++;return Response.json({ok:false},{status:502});};
  try {const input=payload();const env={DB,TELEGRAM_BOT_TOKEN:'local-test',TELEGRAM_CHAT_ID:'local-test'};assert.equal((await handleEnquiry(request(input),env)).status,201);assert.equal(sql.prepare('SELECT notification_status FROM enquiries').get().notification_status,'failed');assert.equal((await handleEnquiry(request(input),env)).status,200);assert.equal(attempts,1);}finally{globalThis.fetch=old;sql.close();}
});
