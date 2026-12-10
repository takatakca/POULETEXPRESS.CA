import {test} from 'node:test';
import assert from 'node:assert/strict';
import {once} from 'node:events';
import {start} from '../src/server.mjs';
test('cart preview is bounded, read-only and prices on server',async()=>{
 const server=start(0);
 if(!server.listening)await once(server,'listening');
 const base='http://127.0.0.1:'+server.address().port;
 const post=(body,type='application/json')=>fetch(base+'/api/cart/quote',{method:'POST',headers:{'content-type':type},body});
 try{
  const valid={mode:'pickup',lines:[{id:1,quantity:2}]};
  let res=await post(JSON.stringify(valid));
  assert.equal(res.status,200);
  assert.equal(res.headers.get('cache-control'),'no-store');
  const result=await res.json();
  assert.equal(result.subtotalCents,3218);
  assert.equal(result.checkoutAvailable,false);
  assert.equal((await post(JSON.stringify({...valid,subtotalCents:1}))).status,400);
  assert.equal((await post(JSON.stringify({mode:'pickup',lines:[{id:65,quantity:1}]}))).status,400);
  assert.equal((await post('{')).status,400);
  assert.equal((await post('{}','text/plain')).status,415);
  assert.equal((await post('x'.repeat(16385))).status,413);
  assert.equal((await fetch(base+'/api/cart/quote')).status,405);
  for(const path of ['/api/checkout','/api/orders','/webhooks/stripe'])assert.equal((await fetch(base+path,{method:'POST',body:'{}'})).status,404);
 }finally{await new Promise(r=>server.close(r));}
});
