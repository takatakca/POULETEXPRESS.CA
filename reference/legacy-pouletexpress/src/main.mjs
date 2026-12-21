import {bootstrap} from './bootstrap.mjs';
import {assertStandaloneIdentityInactive} from './identity-release-guard.mjs';
try{assertStandaloneIdentityInactive();await bootstrap();}catch{console.error('Application startup failed');process.exitCode=1;}
