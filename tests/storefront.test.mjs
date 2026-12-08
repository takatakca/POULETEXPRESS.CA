import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {handler} from '../src/server.mjs';
test('langue navigateur, sélection et préférence',async()=>{
 const server=createServer(handler);await new Promise(r=>server.listen(0,'127.0.0.1',r));
 try{
 const url='http://127.0.0.1:'+server.address().port;
 let response=await fetch(url,{headers:{'accept-language':'es-MX,fr;q=0.8'}});
 assert.match(await response.text(),/<html lang="es">/);
 response=await fetch(url+'/?lang=en');
 assert.match(response.headers.get('set-cookie'),/lang=en/);
 assert.match(await response.text(),/<html lang="en">/);
 response=await fetch(url,{headers:{cookie:'lang=en'}});
 const html=await response.text();assert.match(html,/<html lang="en">/);assert.equal((html.match(/<article>/g)||[]).length,198);assert.match(html,/tel:\+14509994999/);
 assert.equal((await fetch(url+'/checkout')).status,404);
 }finally{await new Promise(r=>server.close(r));}
});
