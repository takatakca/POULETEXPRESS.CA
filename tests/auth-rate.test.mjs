import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createRateLimiter} from '../src/auth-rate.mjs';
test('limiter fails closed',async()=>{
 let count=0;const pool={query:async()=>({rows:[{attempts:++count}]})};
 const limit=createRateLimiter(pool,'x'.repeat(32),{max:2});
 const req={socket:{remoteAddress:'127.0.0.1'}};
 assert.equal(await limit(req),true);assert.equal(await limit(req),true);assert.equal(await limit(req),false);
 assert.equal(await limit({}),false);
 pool.query=async()=>{throw Error('db down');};assert.equal(await limit(req),false);
});
