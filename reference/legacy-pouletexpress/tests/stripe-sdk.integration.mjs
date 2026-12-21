import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {join} from 'node:path';
import {inspectStripePaymentEvent} from '../src/stripe-webhook-guard.mjs';

const prefix=process.env.STRIPE_PROOF_SDK_PREFIX;
if(!prefix)throw Error('Isolated SDK proof directory required');
const require=createRequire(join(prefix,'package.json'));
const Stripe=require('stripe');
const sdk=new Stripe('sk_test_fixture_not_a_real_key',{
 httpClient:Stripe.createFetchHttpClient(async()=>{throw Error('Network forbidden in SDK proof');})
});
const secret='whsec_fixture_not_a_real_secret';
const expected={account:'acct_fixture_sdk',paymentIntentId:'pi_fixture_sdk',livemode:false,currency:'cad',amountCents:1679,orderReference:'fixture_order'};
const event={id:'evt_fixture_sdk',object:'event',type:'payment_intent.succeeded',account:expected.account,livemode:false,data:{object:{object:'payment_intent',id:expected.paymentIntentId,livemode:false,currency:'cad',status:'succeeded',amount:1679,amount_received:1679,metadata:{order_reference:expected.orderReference}}}};
const payload=JSON.stringify(event);
const rawBody=Buffer.from(payload);
const sign=(timestamp=Math.floor(Date.now()/1000),body=payload,key=secret)=>sdk.webhooks.generateTestHeaderString({payload:body,secret:key,timestamp});
const inspect=(changes={})=>inspectStripePaymentEvent({rawBody,signature:sign(),secret,expected,constructEvent:sdk.webhooks.constructEvent.bind(sdk.webhooks),...changes});
test('official SDK verifies synthetic signature and reconciles context offline',()=>{
 const result=inspect();
 assert.equal(result.eventId,event.id);
 assert.equal(result.amountCents,1679);
 assert.equal(result.activationAllowed,false);
});
test('official SDK rejects altered bytes, wrong secret, invalid signature and expired timestamp',()=>{
 assert.throws(()=>inspect({rawBody:Buffer.from(payload+' ')}),/Invalid webhook signature/);
 assert.throws(()=>inspect({secret:'whsec_fixture_wrong_secret'}),/Invalid webhook signature/);
 assert.throws(()=>inspect({signature:'t=1,v1=0000'}),/Invalid webhook signature/);
 assert.throws(()=>inspect({signature:sign(Math.floor(Date.now()/1000)-600)}),/Invalid webhook signature/);
});
test('cryptographically valid fixture with incorrect business context is rejected',()=>{
 const other=JSON.stringify({...event,account:'acct_other'});
 assert.throws(()=>inspect({rawBody:Buffer.from(other),signature:sign(undefined,other)}),/Webhook context mismatch/);
});
