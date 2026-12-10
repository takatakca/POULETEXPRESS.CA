import {bootstrap} from './bootstrap.mjs';
try{await bootstrap();}catch{console.error('Application startup failed');process.exitCode=1;}
