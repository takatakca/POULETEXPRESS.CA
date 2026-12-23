import {test} from 'node:test';
import assert from 'node:assert/strict';
import {inspectStripePaymentEvent} from '../src/stripe-webhook-guard.mjs';
const expected={account:'acct_fixture',paymentIntentId:'pi_fixture',livemode:false,currency:'cad',amountCents:1679,orderReference:'fixture_order'};
const event={id:'evt_fixture',object:'event',type:'payment_intent.succeeded',account:expected.account,livemode:false,data:{object:{object:'payment_intent',id:expected.paymentIntentId,livemode:false,currency:'cad',status:'succeeded',amount:1679,amount_received:1679,metadata:{order_reference:expected.orderReference}}}};
const rawBody=Buffer.from(JSON.stringify(event)),signature='fixture_signature',secret='whsec_fixture_not_a_real_secret';
const inspect=(changes={},verifiedEvent=event)=>inspectStripePaymentEvent({rawBody,signature,secret,expected,constructEvent:(raw,sig,key,tolerance)=>{
 assert.equal(raw,rawBody);assert.equal(sig,signature);assert.equal(key,secret);assert.equal(tolerance,300);
 return verifiedEvent;
},...changes});
test('guard delegates original bytes and signature to verifier; activation remains disabled',()=>{
 assert.deepEqual(inspect(),{eventId:'evt_fixture',account:'acct_fixture',paymentIntentId:'pi_fixture',amountCents:1679,currency:'cad',orderReference:'fixture_order',livemode:false,activationAllowed:false});
 assert.throws(()=>inspect({constructEvent:()=>{throw Error('bad signature');}}),/Invalid webhook signature/);
 for(const change of [{rawBody:'{}'},{rawBody:Buffer.alloc(262145)},{signature:''},{secret:''},{constructEvent:null},{expected:null},{expected:{...expected,amountCents:0}}])assert.throws(()=>inspect(change));
});
test('guard rejects account, environment, type, amount, currency, order and intent mismatches',()=>{
 for(const change of [{account:'acct_other'},{account:undefined},{livemode:true},{type:'payment_intent.processing'},{id:'invalid'}])assert.throws(()=>inspect({}, {...event,...change}));
 for(const change of [{id:'pi_other'},{livemode:true},{currency:'usd'},{status:'processing'},{amount:1},{amount_received:1},{metadata:{order_reference:'other'}}])assert.throws(()=>inspect({}, {...event,data:{object:{...event.data.object,...change}}}));
});
