import {test} from 'node:test';
import assert from 'node:assert/strict';
import {enqueueOldAddressNotice,deliverPendingNotices} from '../src/privacy-notifications.mjs';
const env={PRIVACY_OUTBOX_KEY:Buffer.alloc(32,7).toString('base64')};
test('outbox encrypts recipient and retries SMTP failure',async()=>{
 const calls=[];let row;
 const query=async(sql,args=[])=>{calls.push({sql,args});if(sql.startsWith('INSERT INTO privacy_notification_outbox')){row={id:'n1',customer_id:args[0],recipient_ciphertext:args[2],recipient_iv:args[3],recipient_tag:args[4],attempts:0};return {rowCount:1};}if(sql.startsWith('SELECT *'))return {rows:[row]};return {rowCount:1,rows:[]};};
 const pool={query,connect:async()=>({query,release(){}})};
 await enqueueOldAddressNotice(pool,{customerId:'c1',previousEmail:'old@example.invalid'},env);
 assert.ok(!calls[0].args.includes('old@example.invalid'));
 let attempts=0;const mailer={send:async m=>{attempts++;assert.equal(m.to,'old@example.invalid');const e=Error('fail');e.code='ECONN';throw e;}};
 const out=await deliverPendingNotices(pool,mailer,{env,alert:async()=>{}});
 assert.equal(attempts,1);assert.equal(out.failed,1);
 assert.ok(calls.some(x=>x.sql.includes('next_attempt_at=now()')));
});
test('outbox key must be configured',async()=>{
 await assert.rejects(enqueueOldAddressNotice({query:async()=>({})},{customerId:'c',previousEmail:'x@example.invalid'},{}));
});
