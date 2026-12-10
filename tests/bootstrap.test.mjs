import {test} from 'node:test';
import assert from 'node:assert/strict';
import {EventEmitter} from 'node:events';
import {bootstrap,startupOptions} from '../src/bootstrap.mjs';
const env={AUTH_ENABLED:'true',PRIVACY_WORKER_ENABLED:'true',AUTH_ORIGIN:'https://example.invalid',AUTH_RATE_SECRET:'x'.repeat(32),PRIVACY_OUTBOX_KEY:Buffer.alloc(32).toString('base64'),DATABASE_URL:'postgres://test@localhost/test',SMTP_PORT:'587',SMTP_HOST:'example.invalid',SMTP_USER:'test',SMTP_PASSWORD:'test',SMTP_FROM:'test@example.invalid'};
test('disabled by default; invalid flags and missing secrets rejected',()=>{
 assert.deepEqual(startupOptions({}),{port:3000,enabled:false,privacyWorkerEnabled:false});
 for(const e of [{AUTH_ENABLED:'yes'},{AUTH_ENABLED:'true'},{PORT:'0'},{...env,AUTH_ORIGIN:'http://example.invalid'},{...env,PRIVACY_OUTBOX_KEY:''}])assert.throws(()=>startupOptions(e));
});
test('startup verifies dependencies before listening',async()=>{
 const calls=[];const server=new EventEmitter();
 await bootstrap(env,{poolFactory:async()=>({query:async()=>calls.push('db'),end:async()=>calls.push('end')}),mailerFactory:async()=>({verify:async()=>calls.push('smtp')}),listen:(port,config)=>{assert.equal(config.privacyWorkerEnabled,true);calls.push('listen');return server;}});
 assert.deepEqual(calls,['db','smtp','listen']);
 server.emit('close');assert.deepEqual(calls,['db','smtp','listen','end']);
});
test('failed dependency closes pool and prevents listening',async()=>{
 let ended=false;
 await assert.rejects(bootstrap(env,{poolFactory:async()=>({query:async()=>{throw Error('unavailable');},end:async()=>{ended=true;}}),listen:()=>assert.fail('must not listen')}));
 assert.equal(ended,true);
});
