import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import {start} from '../src/server.mjs';
const server=start(0);
await new Promise(r=>server.listening?r():server.once('listening',r));
const browser=await chromium.launch({headless:true});
try{
 for(const width of [320,375,390,768]){
 const page=await browser.newPage({viewport:{width,height:740}});
 for(const lang of ['fr','en','es']){
 await page.goto('http://localhost:'+server.address().port+'/?lang='+lang);
 assert.equal(await page.locator('html').getAttribute('lang'),lang);
 const delivery=page.locator('a[href="?lang='+lang+'&mode=delivery"]');
 await delivery.click();
 assert.equal(new URL(page.url()).searchParams.get('mode'),'delivery');
 assert.equal(await page.locator('a[aria-current="true"]').getAttribute('href'),'?lang='+lang+'&mode=delivery');
 const alternate=lang==='en'?'es':'en';
 await page.locator('a[href="?lang='+alternate+'&mode=delivery"]').click();
 assert.equal(new URL(page.url()).searchParams.get('mode'),'delivery');
 assert.equal(await page.locator('html').getAttribute('lang'),alternate);
 await page.locator('a[href="?lang='+alternate+'&mode=pickup"]').click();
 assert.equal(new URL(page.url()).searchParams.get('mode'),'pickup');
 assert.equal(await page.locator('section[id^="category-"]').count(),18);
 assert.equal(await page.locator('article').count(),195);
 await page.locator('a[href="#category-9"]').click();
 assert.equal(new URL(page.url()).hash,'#category-9');
 await page.goto('http://localhost:'+server.address().port+'/?lang='+lang);
 const dialog=page.locator('dialog[open]');assert.equal(await dialog.count(),1);
 const button=await dialog.locator('button').boundingBox(),help=await page.locator('aside').boundingBox();
 assert.ok(button&&help);
 assert.ok(button.x+button.width<=help.x||help.x+help.width<=button.x||button.y+button.height<=help.y||help.y+help.height<=button.y,'help overlaps close button');
 await dialog.locator('button').click();assert.equal(await page.locator('dialog[open]').count(),0);
 const cart=page.locator('#cart-panel');
 await cart.waitFor({state:'visible'});
 const first=page.locator('[data-cart-add]').first();
 await first.click();
 const status=page.locator('#cart-status');
 const expected=new Intl.NumberFormat(lang+'-CA',{style:'currency',currency:'CAD'}).format(16.09);
 await page.waitForFunction(value=>document.getElementById('cart-status').textContent.includes(value),expected);
 assert.equal(await cart.locator('li').count(),1);
 await cart.locator('input').fill('2');await cart.locator('input').press('Tab');
 const doubled=new Intl.NumberFormat(lang+'-CA',{style:'currency',currency:'CAD'}).format(32.18);
 await page.waitForFunction(value=>document.getElementById('cart-status').textContent.includes(value),doubled);
 await cart.locator('li button').click();
 assert.equal(await cart.locator('li').count(),0);
 assert.equal(await status.textContent(),{fr:'Panier vide',en:'Cart is empty',es:'Carrito vacío'}[lang]);
 await page.locator('a[href="?lang='+lang+'&mode=delivery"]').click();
 await cart.waitFor({state:'visible'});
 assert.equal(await cart.getAttribute('data-mode'),'delivery');
 assert.equal(await cart.locator('li').count(),0);
 const quoteResponse=page.waitForResponse(response=>response.url().endsWith('/api/cart/quote')&&response.request().method()==='POST');
 await page.locator('[data-cart-add]').first().click();
 const deliveryQuote=await quoteResponse;
 assert.equal(deliveryQuote.status(),200);
 assert.equal(deliveryQuote.request().postDataJSON().mode,'delivery');
 const priced=await deliveryQuote.json();
 assert.equal(priced.subtotalCents,1679);
 assert.equal(priced.checkoutAvailable,false);
 const deliveryTotal=new Intl.NumberFormat(lang+'-CA',{style:'currency',currency:'CAD'}).format(16.79);
 await page.waitForFunction(value=>document.getElementById('cart-status').textContent.includes(value),deliveryTotal);
 await cart.locator('input').fill('2');await cart.locator('input').press('Tab');
 const deliveryDouble=new Intl.NumberFormat(lang+'-CA',{style:'currency',currency:'CAD'}).format(33.58);
 await page.waitForFunction(value=>document.getElementById('cart-status').textContent.includes(value),deliveryDouble);
 await cart.locator('#cart-clear').click();
 assert.equal(await cart.locator('li').count(),0);
 assert.equal(await status.textContent(),{fr:'Panier vide',en:'Cart is empty',es:'Carrito vacío'}[lang]);
 const cheeseLabel={fr:'Extra fromage',en:'Extra cheese',es:'Queso extra'}[lang];
 const pizza=page.locator('.cart-control').filter({has:page.locator('option').filter({hasText:cheeseLabel})}).first();
 const cheeseOption=await pizza.locator('option').evaluateAll(options=>options.find(o=>{const v=JSON.parse(o.value);return v.id===30&&v.variant==='10"'&&v.extras?.includes(192);})?.value);
 assert.ok(cheeseOption);
 await pizza.locator('select').selectOption(cheeseOption);
 await pizza.locator('[data-cart-add]').click();
 const cheeseTotal=new Intl.NumberFormat(lang+'-CA',{style:'currency',currency:'CAD'}).format(22.78);
 await page.waitForFunction(value=>document.getElementById('cart-status').textContent.includes(value),cheeseTotal);
 assert.match(await cart.locator('li').textContent(),new RegExp(cheeseLabel));
 await cart.locator('#cart-clear').click();
 for(const [id,choice,amount,label] of [[193,'tomato',20.39,{fr:'Tomates',en:'Tomatoes',es:'Tomates'}[lang]],[194,'bacon',22.78,{fr:'Bacon',en:'Bacon',es:'Tocino'}[lang]]]){
  const selected=await pizza.locator('option').evaluateAll((options,expected)=>options.find(o=>{const v=JSON.parse(o.value);return v.id===30&&v.variant==='10"'&&v.extras?.[0]?.id===expected.id&&v.extras[0].choice===expected.choice;})?.value,{id,choice});
  assert.ok(selected);
  await pizza.locator('select').selectOption(selected);
  await pizza.locator('[data-cart-add]').click();
  const total=new Intl.NumberFormat(lang+'-CA',{style:'currency',currency:'CAD'}).format(amount);
  await page.waitForFunction(value=>document.getElementById('cart-status').textContent.includes(value),total);
  assert.ok((await cart.locator('li').textContent()).includes(label));
  await cart.locator('#cart-clear').click();
 }
 for(const [productId,extraId,choice,variant,extraCents,label] of [
 [1,189,'bbq',null,180,'BBQ'],
 [10,186,null,null,180,{fr:'Aile extra',en:'Extra chicken wing',es:'Alita extra'}[lang]],
 [5,185,null,null,420,{fr:'Pilon extra',en:'Extra drumstick',es:'Muslo extra'}[lang]],
 [5,187,null,null,180,{fr:'Salade de choux extra',en:'Extra coleslaw',es:'Ensalada de col extra'}[lang]],
 [131,188,null,'Petite',335,{fr:'Feta extra',en:'Extra feta',es:'Feta extra'}[lang]],
 [131,190,'chicken','Large',420,{fr:'Poulet',en:'Chicken',es:'Pollo'}[lang]],
 [97,191,'bbq',null,120,'BBQ']
 ]){
  const control=page.locator('.cart-control').filter({has:page.locator('option').filter({hasText:label})});
  const matching=await control.locator('option').evaluateAll((options,e)=>options.find(o=>{const v=JSON.parse(o.value),x=v.extras?.[0];return v.id===e.productId&&(v.variant??null)===e.variant&&(e.choice?x?.id===e.extraId&&x.choice===e.choice:x===e.extraId);})?.value,{productId,extraId,choice,variant});
  assert.ok(matching);
  // Locate the exact option via its DOM value rather than matching translated product text.
  const selectIndex=await page.locator('.cart-control select').evaluateAll((nodes,value)=>nodes.findIndex(n=>[...n.options].some(o=>o.value===value)),matching);
  assert.ok(selectIndex>=0);
  const selectedControl=page.locator('.cart-control').nth(selectIndex);
  await selectedControl.locator('select').selectOption(matching);
  const responsePromise=page.waitForResponse(r=>r.url().endsWith('/api/cart/quote')&&r.request().method()==='POST');
  await selectedControl.locator('[data-cart-add]').click();
  const response=await responsePromise;assert.equal(response.status(),200);
  const result=await response.json();assert.equal(result.lines[0].extraCents,extraCents);
  await page.waitForFunction(value=>document.getElementById('cart-status').textContent.includes(value),new Intl.NumberFormat(lang+'-CA',{style:'currency',currency:'CAD'}).format(result.subtotalCents/100));
  assert.ok((await cart.locator('li').textContent()).includes(label));
  await cart.locator('#cart-clear').click();
 }
 assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
 }
 await page.close();
 }
}finally{await browser.close();await new Promise(r=>server.close(r));}
