import {test} from 'node:test';
import assert from 'node:assert/strict';
import {startPrivacyWorker} from '../src/privacy-worker.mjs';
const env={PRIVACY_OUTBOX_KEY:Buffer.alloc(32,1).toString('base64')};
test('worker validates configuration',()=>assert.throws(()=>startPrivacyWorker({pool:{},mailer:{},env:{}})));
test('worker serializes ticks and reports failures',async()=>{
 const events=[];let calls=0,release;
 const gate=new Promise(r=>{release=r;});
 const worker=startPrivacyWorker({pool:{},mailer:{},env,inspect:async()=>0,report:e=>events.push(e),deliver:async(p,m,{alert})=>{calls++;await gate;await alert({type:'privacy_notification_failed',attempts:8});return {failed:1};}});
 try{const a=worker.tick(),b=worker.tick();assert.equal(a,b);release();await a;assert.equal(calls,1);assert.deepEqual(events.map(e=>e.type),['privacy_notification_failed','privacy_worker_retry']);}finally{await worker.stop();}
 assert.equal(worker.tick(),null);
});
test('worker reports delivery errors without exposing error text',async()=>{
 const events=[];const worker=startPrivacyWorker({pool:{},mailer:{},env,inspect:async()=>0,report:e=>events.push(e),deliver:async()=>{throw Error('private');}});
 try{await worker.tick();assert.deepEqual(events,[{type:'privacy_worker_error'}]);}finally{await worker.stop();}
});

test('exhausted count alerts on startup, change and recovery without duplicate ticks',async()=>{
 const events=[];let count=2;
 const worker=startPrivacyWorker({pool:{},mailer:{},env,inspect:async()=>count,report:e=>events.push(e),deliver:async()=>({failed:0})});
 try{await worker.tick();await worker.tick();count=3;await worker.tick();count=0;await worker.tick();assert.deepEqual(events,[{type:'privacy_notifications_exhausted',count:2},{type:'privacy_notifications_exhausted',count:3},{type:'privacy_notifications_exhausted_cleared'}]);}finally{await worker.stop();}
});
