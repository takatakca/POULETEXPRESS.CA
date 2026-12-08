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
 const dialog=page.locator('dialog[open]');assert.equal(await dialog.count(),1);
 const button=await dialog.locator('button').boundingBox(),help=await page.locator('aside').boundingBox();
 assert.ok(button&&help);
 assert.ok(button.x+button.width<=help.x||help.x+help.width<=button.x||button.y+button.height<=help.y||help.y+help.height<=button.y,'help overlaps close button');
 await dialog.locator('button').click();assert.equal(await page.locator('dialog[open]').count(),0);
 assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
 }
 await page.close();
 }
}finally{await browser.close();await new Promise(r=>server.close(r));}
