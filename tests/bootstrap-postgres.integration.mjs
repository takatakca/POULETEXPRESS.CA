import {test} from 'node:test';
import assert from 'node:assert/strict';
import {once} from 'node:events';
import {createServer} from 'node:net';
import {Pool} from 'pg';
import {bootstrap} from '../src/bootstrap.mjs';
import {enqueueOldAddressNotice} from '../src/privacy-notifications.mjs';
const db={host:'127.0.0.1',user:'test',password:'test-only',database:'bootstrap_test'};
async function freePort(){const s=createServer();s.listen(0,'127.0.0.1');await once(s,'listening');const p=s.address().port;await new Promise(r=>s.close(r));return p;}
test('fresh migrated database startup and active worker drain',{timeout:15000},async()=>{
 const env={PORT:String(await freePort()),AUTH_ENABLED:'true',PRIVACY_WORKER_ENABLED:'true',AUTH_ORIGIN:'https://example.invalid',AUTH_RATE_SECRET:'x'.repeat(32),PRIVACY_OUTBOX_KEY:Buffer.alloc(32,7).toString('base64'),DATABASE_URL:'postgres://test@localhost/bootstrap_test',SMTP_PORT:'587',SMTP_HOST:'example.invalid',SMTP_USER:'test',SMTP_PASSWORD:'test',SMTP_FROM:'test@example.invalid'};
 const pool=new Pool(db);let ended=0;const end=pool.end.bind(pool);pool.end=async()=>{ended++;return end();};
 let release,entered;const gate=new Promise(r=>{release=r;});const sending=new Promise(r=>{entered=r;});let server;
 try{
  const tables=await pool.query("SELECT tablename FROM pg_tables WHERE schemaname='public'");
  for(const name of ['customers','customer_sessions','auth_rate_limits','customer_consents','privacy_notification_outbox'])assert.ok(tables.rows.some(r=>r.tablename===name));
  const user=await pool.query("INSERT INTO customers(email) VALUES('bootstrap@example.invalid') RETURNING id");
  await enqueueOldAddressNotice(pool,{customerId:user.rows[0].id,previousEmail:'old@example.invalid'},env);
  let verified=false;
  server=await bootstrap(env,{poolFactory:async()=>pool,mailerFactory:async()=>({verify:async()=>{verified=true;},send:async m=>{assert.equal(m.to,'old@example.invalid');entered();await gate;}})});
  if(!server.listening)await once(server,'listening');
  assert.equal(verified,true);await sending;
  const response=await fetch('http://127.0.0.1:'+env.PORT+'/');assert.equal(response.status,200);await response.text();
  const closed=new Promise((resolve,reject)=>server.close(e=>e?reject(e):resolve()));
  const pending=server.closeDependencies();assert.equal(ended,0);release();await pending;await closed;await server.closeDependencies();assert.equal(ended,1);
  const check=new Pool(db);try{const result=await check.query('SELECT delivered_at FROM privacy_notification_outbox WHERE customer_id=$1',[user.rows[0].id]);assert.ok(result.rows[0].delivered_at);}finally{await check.end();}
 }finally{release();if(server?.listening)server.close();if(!ended)await pool.end();}
 const rejectedPool=new Pool(db);let closed=false;const close=rejectedPool.end.bind(rejectedPool);rejectedPool.end=async()=>{closed=true;return close();};
 await assert.rejects(bootstrap(env,{poolFactory:async()=>rejectedPool,mailerFactory:async()=>({verify:async()=>{throw Error('SMTP unavailable');}}),listen:()=>assert.fail('must not listen')}));
 assert.equal(closed,true);
});

test('exhausted notification monitoring uses real isolated PostgreSQL',async()=>{
 const pool=new Pool(db);
 const {startPrivacyWorker,countExhaustedNotices}=await import('../src/privacy-worker.mjs');
 const env={PRIVACY_OUTBOX_KEY:Buffer.alloc(32,9).toString('base64')};
 const events=[];let worker;
 try{
  const customer=await pool.query("INSERT INTO customers(email) VALUES('exhausted-monitor@example.invalid') RETURNING id");
  const customerId=customer.rows[0].id;
  await enqueueOldAddressNotice(pool,{customerId,previousEmail:'old-monitor@example.invalid'},env);
  await enqueueOldAddressNotice(pool,{customerId,previousEmail:'old-monitor@example.invalid'},env);
  const rows=await pool.query('SELECT id FROM privacy_notification_outbox WHERE customer_id=$1 ORDER BY id',[customerId]);
  const [a,b]=rows.rows.map(r=>r.id);
  await pool.query('UPDATE privacy_notification_outbox SET attempts=8 WHERE id=$1',[a]);
  await pool.query('UPDATE privacy_notification_outbox SET attempts=7 WHERE id=$1',[b]);
  assert.equal(await countExhaustedNotices(pool),1);
  worker=startPrivacyWorker({pool,mailer:{},env,report:e=>events.push(e),deliver:async()=>({failed:0})});
  await worker.tick();await worker.tick();
  await pool.query('UPDATE privacy_notification_outbox SET attempts=8 WHERE id=$1',[b]);
  await worker.tick();
  await pool.query('UPDATE privacy_notification_outbox SET delivered_at=now() WHERE customer_id=$1',[customerId]);
  await worker.tick();
  assert.deepEqual(events,[{type:'privacy_notifications_exhausted',count:1},{type:'privacy_notifications_exhausted',count:2},{type:'privacy_notifications_exhausted_cleared'}]);
  assert.equal(await countExhaustedNotices(pool),0);
 }finally{await worker?.stop();await pool.end();}
});
