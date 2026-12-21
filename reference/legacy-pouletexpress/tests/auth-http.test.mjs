import {test} from 'node:test';
import assert from 'node:assert/strict';
import {authHandler} from '../src/auth-http.mjs';
test('auth disabled by default',async()=>{
 let status;let body;
 await authHandler({})({}, {writeHead(s){status=s;},end(s){body=JSON.parse(s);}});
 assert.equal(status,503);assert.equal(body.error,'Unavailable');
});
test('auth requires explicit safeguards',()=>assert.throws(()=>authHandler({enabled:true})));
