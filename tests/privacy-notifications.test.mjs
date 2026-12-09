import {test} from 'node:test';
import assert from 'node:assert/strict';
import {enqueueOldAddressNotice,deliverPendingNotices} from '../src/privacy-notifications.mjs';
const env={PRIVACY_OUTBOX_KEY:Buffer.alloc(32,7).toString('base64')};
test('outbox encrypts recipient and retries with backoff',async()=>{
 const calls=[];const pool={query:async(sql,args=[])=>{calls.push({sql,args});if(sql.startsWith('SELECT *'))return {rows:[{id:'n1',customer_id:'c1',recipient_ciphertext:Buffer.from('cipher'),recipient_iv:Buffer.alloc(12),recipient_tag:Buffer.alloc(16),attempts:0}]};return {rowCount:1,rows:[]};}};
 await enqueueOldAddressNotice(pool,{customerId:'c1',previousEmail:'old@example.invalid'},env);
 assert.ok(!calls[0].args.includes('old@example.invalid'));
 let alertCount=0;const mailer={send:async()=>{const e=Error('fail');e.code='ECONN';throw e;}};
 const out=await deliverPendingNotices(pool,mailer,{env,alert:async()=>{alertCount++;}});
 assert.equal(out.failed,1);assert.equal(alertCount,0);
 assert.ok(calls.some(x=>x.sql.includes('next_attempt_at=now()')));
});
test('outbox key must be configured',async()=>{
 await assert.rejects(enqueueOldAddressNotice({query:async()=>({})},{customerId:'c',previousEmail:'x@example.invalid'},{}));
});
