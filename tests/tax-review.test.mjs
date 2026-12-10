import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {items} from '../src/catalogue.mjs';
const review=JSON.parse(readFileSync(new URL('../data/tax-review-20261210.json',import.meta.url),'utf8'));
test('every catalogue item has one traceable fiscal review row and no automatic approval',()=>{
 assert.equal(review.status,'review_only');
 assert.equal(review.items.length,items.length);
 const byId=new Map(review.items.map(x=>[x.id,x]));
 assert.equal(byId.size,items.length);
 for(const item of items){
  const row=byId.get(item.id);
  assert.ok(row);
  assert.equal(row.name,item.name);
  assert.equal(row.category,item.category);
  assert.equal(row.approved,false);
  assert.equal(row.gst,null);
  assert.equal(row.qst,null);
  assert.ok(row.reason.length>0);
 }
 for(const id of [173,174])assert.equal(byId.get(id).review,'dessert_context_required');
 for(const id of [175,182])assert.equal(byId.get(id).review,'beverage_format_required');
 for(const id of [65,66,67,196,197,198])assert.equal(byId.get(id).review,'inactive_or_phone_only');
 for(let id=185;id<=195;id++)assert.equal(byId.get(id).review,'parent_context_required');
 const counts=Object.fromEntries([...new Set(review.items.map(x=>x.review))].map(k=>[k,review.items.filter(x=>x.review===k).length]));
 assert.deepEqual(counts,{candidate_both_taxable:163,inactive_or_phone_only:6,dessert_context_required:16,beverage_format_required:2,parent_context_required:11});
});
