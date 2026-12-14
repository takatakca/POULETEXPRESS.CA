import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {join} from 'node:path';
import {Pool} from 'pg';
import {recordWebhookFixture} from '../src/stripe-webhook-replay.mjs';

const prefix=process.env.STRIPE_PROOF_SDK_PREFIX;
if(!prefix)throw Error('Isolated SDK proof directory required');
const Stripe=createRequire(join(prefix,'package.json'))('stripe');
const sdk=new Stripe('sk_test_fixture_not_a_real_key',{
 httpClient:Stripe.createFetchHttpClient(async()=>{throw Error('Network forbidden in SDK proof');})
});
const secret='whsec_fixture_not_a_real_secret';
const expected={account:'acct_fixture_combined',paymentIntentId:'pi_fixture_combined',livemode:false,currency:'cad',amountCents:1679,orderReference:'fixture_order_combined'};
const config={host:'127.0.0.1',user:'test',password:'test-only',database:'bootstrap_test'};
function signed(context=expected,eventId='evt_fixture_combined',timestamp=Math.floor(Date.now()/1000)){
 const event={id:eventId,object:'event',type:'payment_intent.succeeded',account:context.account,livemode:context.livemode,data:{object:{object:'payment_intent',id:context.paymentIntentId,livemode:context.livemode,currency:context.currency,status:'succeeded',amount:context.amountCents,amount_received:context.amountCents,metadata:{order_reference:context.orderReference}}}};
 const payload=JSON.stringify(event);
 return {rawBody:Buffer.from(payload),signature:sdk.webhooks.generateTestHeaderString({payload,secret,timestamp}),secret,expected:context,constructEvent:sdk.webhooks.constructEvent.bind(sdk.webhooks)};
}
test('signed synthetic events are verified before durable deduplication; conflicts never activate commerce',{timeout:15000},async()=>{
 const a=new Pool(config),b=new Pool(config);
 const count=async()=>Number((await a.query('SELECT count(*) FROM stripe_webhook_replay_guard WHERE account_id=$1',[expected.account])).rows[0].count);
 try{
  const valid=signed();
  assert.equal(await count(),0);
  await assert.rejects(recordWebhookFixture(a,{...valid,rawBody:Buffer.concat([valid.rawBody,Buffer.from(' ')])}),/Invalid webhook signature/);
  await assert.rejects(recordWebhookFixture(a,{...valid,secret:'whsec_fixture_wrong_secret'}),/Invalid webhook signature/);
  await assert.rejects(recordWebhookFixture(a,signed(expected,'evt_fixture_combined',Math.floor(Date.now()/1000)-600)),/Invalid webhook signature/);
  await assert.rejects(recordWebhookFixture(a,{...signed({...expected,account:'acct_fixture_wrong'}),expected}),/Webhook context mismatch/);
  assert.equal(await count(),0);
  const results=await Promise.all([recordWebhookFixture(a,valid),recordWebhookFixture(b,valid)]);
  assert.equal(results.filter(r=>!r.replayed).length,1);
  assert.ok(results.every(r=>r.activationAllowed===false));
  assert.deepEqual(await recordWebhookFixture(b,signed()),{replayed:true,activationAllowed:false});
  await assert.rejects(recordWebhookFixture(a,signed({...expected,amountCents:1680})),/Webhook replay conflict/);
  await assert.rejects(recordWebhookFixture(a,signed({...expected,orderReference:'fixture_other'})),/Webhook replay conflict/);
  await assert.rejects(recordWebhookFixture(a,signed({...expected,paymentIntentId:'pi_fixture_other'})),/Webhook replay conflict/);
  const aliases=await Promise.all([recordWebhookFixture(a,signed(expected,'evt_fixture_distinct')),recordWebhookFixture(b,signed(expected,'evt_fixture_distinct'))]);
  assert.ok(aliases.every(x=>x.replayed&&x.activationAllowed===false));
  await assert.rejects(recordWebhookFixture(a,signed({...expected,paymentIntentId:'pi_alias_conflict'},'evt_fixture_distinct')),/Webhook replay conflict/);
  await assert.rejects(recordWebhookFixture(a,signed({...expected,amountCents:1680},'evt_fixture_bad_amount')),/Webhook replay conflict/);
  const receipts=await a.query('SELECT event_id FROM stripe_webhook_event_receipts WHERE account_id=$1 ORDER BY event_id',[expected.account]);
  assert.deepEqual(receipts.rows.map(r=>r.event_id),['evt_fixture_combined','evt_fixture_distinct']);
  await assert.rejects(recordWebhookFixture(a,signed({...expected,livemode:true})),/Live webhook processing disabled/);
  await assert.rejects(recordWebhookFixture(b,{...signed({...expected,amountCents:1680}),expected}),/Payment reconciliation mismatch/);
  assert.equal(await count(),1);
  const stored=await a.query('SELECT event_id,payment_intent_id,amount_cents,order_reference,livemode FROM stripe_webhook_replay_guard WHERE account_id=$1',[expected.account]);
  assert.deepEqual(stored.rows,[{event_id:'evt_fixture_combined',payment_intent_id:expected.paymentIntentId,amount_cents:'1679',order_reference:expected.orderReference,livemode:false}]);
  const other=signed({...expected,account:'acct_fixture_combined_other'});
  assert.deepEqual(await recordWebhookFixture(b,other),{replayed:false,activationAllowed:false});
  assert.equal(await count(),1);
 }finally{await b.end();await a.end();}
});
