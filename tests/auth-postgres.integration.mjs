import {createPrivacyRequest} from '../src/privacy-service.mjs';
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {Pool} from 'pg';
import {register,login,requestReset} from '../src/auth-service.mjs';
import {verifyAccount,resetPassword} from '../src/auth-db.mjs';
import {createRateLimiter} from '../src/auth-rate.mjs';
test('isolated PostgreSQL lifecycle',async()=>{
 const pool=new Pool({host:'127.0.0.1',user:'test',password:'test-only',database:'test'});
 const messages=[];const mailer={send:async m=>messages.push(m)};
 const email='integration@example.invalid',password='example-password-123',next='new-example-password-456';
 try{
 await register(pool,mailer,email,password);
 assert.equal(await login(pool,email,password),null);
 const token=messages[0].text.split(' ').at(-1);
 assert.equal(await verifyAccount(pool,token),true);
 assert.equal(await verifyAccount(pool,token),false);
 assert.ok(await login(pool,email,password));
 await requestReset(pool,mailer,email);
 const reset=messages[1].text.split(' ').at(-1);
 assert.equal(await resetPassword(pool,reset,next),true);
 assert.equal(await resetPassword(pool,reset,next),false);
 assert.equal((await pool.query('SELECT count(*)::int AS n FROM customer_sessions')).rows[0].n,0);
 assert.equal(await login(pool,email,password),null);
 const session=await login(pool,email,next);assert.ok(session);
 const cookie='__Host-session='+session;
 assert.equal(await createPrivacyRequest(pool,'','access'),null);
 for(const kind of ['access','correction','deletion','withdrawal'])assert.ok(await createPrivacyRequest(pool,cookie,kind));
 assert.equal((await pool.query('SELECT count(*)::int AS n FROM privacy_requests')).rows[0].n,4);
 await assert.rejects(createPrivacyRequest(pool,cookie,'invalid'));
 const limit=createRateLimiter(pool,'test-secret-only-'.repeat(3),{max:2});
 const req={socket:{remoteAddress:'127.0.0.1'}};
 assert.equal(await limit(req),true);assert.equal(await limit(req),true);assert.equal(await limit(req),false);
 }finally{await pool.end();}
});
