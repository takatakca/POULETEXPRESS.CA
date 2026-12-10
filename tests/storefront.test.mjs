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
 const html=await response.text();assert.match(html,/<html lang="en">/);assert.equal((html.match(/<article>/g)||[]).length,195);assert.match(html,/tel:\+14509994999/);
 assert.equal((await fetch(url+'/checkout')).status,404);
 for(const lang of ['fr','en','es'])for(const mode of ['pickup','delivery']){
  const page=await (await fetch(url+'/?lang='+lang+'&mode='+mode)).text();
  assert.equal((page.match(/<article>/g)||[]).length,195);
  assert.equal((page.match(/<section id="category-/g)||[]).length,18);
  for(const price of ['16,99 
 }finally{await new Promise(r=>server.close(r));}
});
,'40,99 
 }finally{await new Promise(r=>server.close(r));}
});
,'59,99 
 }finally{await new Promise(r=>server.close(r));}
});
])assert.ok(page.includes(price+' — <a href="tel:+14509994999">'));
  const label={fr:'À emporter, par téléphone seulement',en:'Pickup by phone only',es:'Solo para llevar por teléfono'}[lang];
  assert.equal(page.split(label).length-1,3);
 }
 for(const route of ['/checkout','/orders','/webhooks/stripe','/api/orders','/api/checkout']){
  assert.equal((await fetch(url+route,{method:'POST',headers:{'content-type':'application/json'},body:'{}'})).status,404);
 }
 }finally{await new Promise(r=>server.close(r));}
});
