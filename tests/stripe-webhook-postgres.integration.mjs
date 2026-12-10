import {test} from 'node:test';
import assert from 'node:assert/strict';
import {Pool} from 'pg';
import {recordWebhookFixture} from '../src/stripe-webhook-replay.mjs';
const config={host:'127.0.0.1',user:'test',password:'test-only',database:'bootstrap_test'};
function fixture(overrides={},eventId='evt_fixture_replay'){
 const expected={account:'acct_fixture_replay',paymentIntentId:'pi_fixture_replay',livemode:false,currency:'cad',amountCents:1679,orderReference:'fixture_order',...overrides};
 const event={id:eventId,object:'event',type:'payment_intent.succeeded',account:expected.account,livemode:expected.livemode,data:{object:{object:'payment_intent',id:expected.paymentIntentId,livemode:expected.livemode,currency:expected.currency,status:'succeeded',amount:expected.amountCents,amount_received:expected.amountCents,metadata:{order_reference:expected.orderReference}}}};
 return {rawBody:Buffer.from(JSON.stringify(event)),signature:'fixture_signature',secret:'whsec_fixture_not_real',expected,constructEvent:()=>event,event};
}
test('non-live webhook replay is atomic and account scoped, with conflicts rejected',{timeout:15000},async()=>{
 const a=new Pool(config),b=new Pool(config);
 try{
  const f=fixture();
  const results=await Promise.all([recordWebhookFixture(a,f),recordWebhookFixture(b,f)]);
  assert.equal(results.filter(r=>!r.replayed).length,1);
  assert.ok(results.every(r=>r.activationAllowed===false));
  assert.deepEqual(await recordWebhookFixture(b,f),{replayed:true,activationAllowed:false});
  await assert.rejects(recordWebhookFixture(a,fixture({amountCents:1680})),/replay conflict/);
  await assert.rejects(recordWebhookFixture(a,fixture({orderReference:'different_order'})),/replay conflict/);
  const otherIntent=fixture({paymentIntentId:'pi_other_fixture'});
  await assert.rejects(recordWebhookFixture(a,otherIntent),/replay conflict/);
  const otherEvent=fixture({},'evt_other_fixture');
  assert.deepEqual(await recordWebhookFixture(b,otherEvent),{replayed:true,activationAllowed:false});
  assert.deepEqual(await recordWebhookFixture(a,otherEvent),{replayed:true,activationAllowed:false});
  await assert.rejects(recordWebhookFixture(a,fixture({paymentIntentId:'pi_alias_conflict'},'evt_other_fixture')),/replay conflict/);
  const receipts=await a.query("SELECT event_id FROM stripe_webhook_event_receipts WHERE account_id='acct_fixture_replay' ORDER BY event_id");
  assert.deepEqual(receipts.rows.map(r=>r.event_id),['evt_fixture_replay','evt_other_fixture']);
  await assert.rejects(recordWebhookFixture(a,fixture({livemode:true})),/Live webhook processing disabled/);
  await assert.rejects(recordWebhookFixture(a,{...f,constructEvent:()=>{throw Error('bad signature');}}),/Invalid webhook signature/);
  const otherAccount=fixture({account:'acct_fixture_other'});
  assert.equal((await recordWebhookFixture(b,otherAccount)).replayed,false);
  const rows=await a.query("SELECT account_id,livemode,event_id,amount_cents FROM stripe_webhook_replay_guard WHERE account_id IN ('acct_fixture_replay','acct_fixture_other')");
  assert.equal(rows.rowCount,2);
  await assert.rejects(a.query("INSERT INTO stripe_webhook_replay_guard(account_id,livemode,event_id,payment_intent_id,amount_cents,currency,order_reference) VALUES('acct_fixture_replay',true,'evt_forbidden_live','pi_forbidden_live',1679,'cad','fixture_order')"),{code:'23514'});
  assert.ok(rows.rows.every(row=>row.livemode===false&&row.amount_cents==='1679'));
 }finally{await b.end();await a.end();}
});
