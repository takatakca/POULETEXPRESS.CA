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
 assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
 }
 await page.close();
 }
}finally{await browser.close();await new Promise(r=>server.close(r));}
