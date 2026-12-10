import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createIdentityContractFixture} from '../src/foodhub-identity-contract.mjs';
const now=()=>1700000000000,exp=1700000600;
const tenant='fixture-poulet',phone='+15145550123',id='cus_fixture';
const tokenFor=(t=tenant,e=exp,i=id)=>['cust',i,t,e,1,'a'.repeat(43)].join('.');
const token=tokenFor();
const customer={id,phone,lang:'fr',marketingConsent:false,email:'fixture@example.invalid',name:'Fixture'};
function harness(response){
 const calls=[];
 const adapter=createIdentityContractFixture({tenant,now,transport:async req=>{calls.push(req);return typeof response==='function'?response(req):response;}});
 return {adapter,calls};
}
test('verification and recognition use fixed paths, explicit tenant and minimal projection',async()=>{
 const {adapter,calls}=harness(req=>({status:200,body:req.path.endsWith('/start')?{ok:true,channel:'sms',expiresInS:600,code:'must-not-return'}:req.path.endsWith('/check')?{ok:true,token,expiresAt:new Date(exp*1000).toISOString(),customer}: {ok:true,customer,addresses:['not-returned'],orders:['not-returned']}}));
 assert.deepEqual(await adapter.start({phone,lang:'fr',tenant:'other'}),{ok:true,channel:'sms',expiresInS:600});
 assert.deepEqual(calls[0].body,{tenant,phone,lang:'fr'});
 assert.equal(calls[0].path,'/api/foodhub/customers/verify/start');
 assert.deepEqual(await adapter.check({phone,code:'123456'}),{ok:true,token,expiresAt:new Date(exp*1000).toISOString(),activationAllowed:false});
 assert.equal(calls[1].path,'/api/foodhub/customers/verify/check');
 assert.deepEqual(await adapter.me(token),{ok:true,customer:{id,lang:'fr'},activationAllowed:false});
 assert.equal(calls[2].path,'/api/foodhub/customers/me');
 assert.equal(calls[2].method,'GET');
 assert.equal(calls[2].headers['x-customer-token'],token);
 for(const call of calls){
  assert.equal(call.headers['x-customer-tenant'],tenant);
  assert.equal(call.headers.authorization,'Bearer fixture_only_not_a_secret');
 }
});
test('rejects cross-tenant or expired tokens before transport and requires upstream recognition every time',async()=>{
 const {adapter,calls}=harness({status:403,body:{ok:false,error:'private detail'}});
 assert.deepEqual(await adapter.me(tokenFor('other-brand')),{ok:false,status:403});
 assert.deepEqual(await adapter.me(tokenFor(tenant,exp-600)),{ok:false,status:401});
 assert.deepEqual(await adapter.me('invalid'),{ok:false,status:401});
 assert.equal(calls.length,0);
 assert.deepEqual(await adapter.me(token),{ok:false,status:403});
 assert.deepEqual(await adapter.me(token),{ok:false,status:403});
 assert.equal(calls.length,2);
});
test('malformed upstream response, mismatched identity and wrong tenant never recognize',async()=>{
 for(const changed of [{token:tokenFor('other-brand')},{customer:{...customer,id:'cus_other'}},{customer:{...customer,phone:'+15145550124'}},{expiresAt:'invalid'}]){
  const {adapter}=harness({status:200,body:{ok:true,token,expiresAt:new Date(exp*1000).toISOString(),customer,...changed}});
  assert.deepEqual(await adapter.check({phone,code:'123456'}),{ok:false,status:502});
 }
 const {adapter}=harness({status:200,body:{ok:true,customer:{...customer,id:'cus_other'}}});
 assert.deepEqual(await adapter.me(token),{ok:false,status:502});
});
test('no implicit tenant, transport or Spanish fallback; safe errors only',async()=>{
 for(const t of [undefined,'pppmtl','on2go','pouletexpress','fixture-','INVALID'])assert.throws(()=>createIdentityContractFixture({tenant:t,transport:()=>{}}));
 assert.throws(()=>createIdentityContractFixture({tenant}));
 const {adapter,calls}=harness({status:429,body:{ok:false,error:'private detail'}});
 assert.deepEqual(await adapter.start({phone,lang:'es'}),{ok:false,status:422});
 assert.deepEqual(await adapter.check({phone,code:'wrong'}),{ok:false,status:422});
 assert.equal(calls.length,0);
 assert.deepEqual(await adapter.start({phone,lang:'en'}),{ok:false,status:429});
 const unavailable=harness(()=>{throw Error('private detail');}).adapter;
 assert.deepEqual(await unavailable.me(token),{ok:false,status:503});
});
