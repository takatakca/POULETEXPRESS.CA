import {test} from 'node:test';
import assert from 'node:assert/strict';
import {hashPassword,verifyPassword,newToken,tokenHash} from '../src/auth-crypto.mjs';
import {smtpOptions} from '../src/auth-smtp.mjs';
test('password and token primitives',async()=>{
 const hash=await hashPassword('long-example-password');
 assert.equal(await verifyPassword('long-example-password',hash),true);
 assert.equal(await verifyPassword('wrong',hash),false);
 assert.notEqual(newToken(),newToken());
 assert.equal(tokenHash(newToken()).length,32);
 await assert.rejects(hashPassword('short'));
});
test('SMTP fail closed',()=>{
 assert.throws(()=>smtpOptions({}));
 const env={SMTP_HOST:'example.invalid',SMTP_PORT:'587',SMTP_USER:'example',SMTP_PASSWORD:'example',SMTP_FROM:'example@example.invalid'};
 const opts=smtpOptions(env);assert.equal(opts.requireTLS,true);assert.equal(opts.tls.rejectUnauthorized,true);
 assert.throws(()=>smtpOptions({...env,SMTP_PORT:'25'}));
});
