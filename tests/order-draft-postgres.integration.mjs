import {test} from 'node:test';
import assert from 'node:assert/strict';
import {Pool} from 'pg';
import {newToken,tokenHash} from '../src/auth-crypto.mjs';
import {saveOrderDraft} from '../src/order-draft-store.mjs';
test('draft idempotency is durable, account scoped and nontransactional for commerce',{timeout:15000},async()=>{
 const db={host:'127.0.0.1',user:'test',password:'test-only',database:'bootstrap_test'};
 const pool=new Pool(db);const second=new Pool(db);
 const fixture=async email=>{
  const r=await pool.query('INSERT INTO customers(email,verified_at) VALUES($1,now()) RETURNING id',[email]);
  const token=newToken();
  await pool.query("INSERT INTO customer_sessions(token_hash,customer_id,expires_at) VALUES($1,$2,now()+interval '1 hour')",[tokenHash(token),r.rows[0].id]);
  return {id:r.rows[0].id,cookie:'__Host-session='+token};
 };
 try{
  const a=await fixture('draft-a@example.invalid'),b=await fixture('draft-b@example.invalid'),key=newToken();
  const input={mode:'pickup',lines:[{id:1,quantity:2}]};
  const results=await Promise.all([saveOrderDraft(pool,a.cookie,key,input),saveOrderDraft(second,a.cookie,key,input)]);
  assert.equal(results.filter(x=>!x.replayed).length,1);
  assert.deepEqual(results[0].draft,results[1].draft);
  assert.equal(results[0].draft.orderAvailable,false);
  assert.equal(results[0].draft.quote.checkoutAvailable,false);
  const replay=await saveOrderDraft(second,a.cookie,key,{mode:'pickup',lines:[{id:1,quantity:1},{id:1,quantity:1}]});
  assert.equal(replay.replayed,true);assert.deepEqual(replay.draft,results[0].draft);
  await assert.rejects(saveOrderDraft(pool,a.cookie,key,{...input,mode:'delivery'}),/conflict/);
  await assert.rejects(saveOrderDraft(pool,'',key,input),/Unauthorized/);
  await assert.rejects(saveOrderDraft(pool,a.cookie,'invalid',input),/Invalid draft key/);
  const other=await saveOrderDraft(second,b.cookie,key,{...input,mode:'delivery'});assert.equal(other.replayed,false);
  const stored=await pool.query('SELECT customer_id,key_hash,draft FROM order_draft_idempotency WHERE customer_id=ANY($1::uuid[])',[ [a.id,b.id] ]);
  assert.equal(stored.rowCount,2);
  for(const row of stored.rows){assert.deepEqual(row.key_hash,tokenHash(key));assert.equal(row.draft.state,'draft');assert.ok(!JSON.stringify(row.draft).includes(key));}
  await pool.query('UPDATE customer_sessions SET expires_at=now() WHERE customer_id=$1',[a.id]);
  await assert.rejects(saveOrderDraft(pool,a.cookie,key,input),/Unauthorized/);
 }finally{await second.end();await pool.end();}
});
