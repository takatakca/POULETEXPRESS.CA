import {test} from 'node:test';
import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {assertStandaloneIdentityInactive} from '../src/identity-release-guard.mjs';
test('standalone account activation cannot proceed before central reconciliation',()=>{
 assert.doesNotThrow(()=>assertStandaloneIdentityInactive({}));
 assert.doesNotThrow(()=>assertStandaloneIdentityInactive({AUTH_ENABLED:'false',PRIVACY_WORKER_ENABLED:'false'}));
 for(const env of [{AUTH_ENABLED:'true'},{PRIVACY_WORKER_ENABLED:'true'},{AUTH_ENABLED:'true',PRIVACY_WORKER_ENABLED:'true'}]){
  assert.throws(()=>assertStandaloneIdentityInactive(env),/Local customer activation blocked/);
 }
 const run=spawnSync(process.execPath,['src/main.mjs'],{env:{...process.env,AUTH_ENABLED:'true',PRIVACY_WORKER_ENABLED:'true'},encoding:'utf8',timeout:5000});
 assert.equal(run.status,1);
 assert.match(run.stderr,/Application startup failed/);
});
