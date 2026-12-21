import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {quoteCart} from '../src/cart.mjs';
import {assessDeliveryCoverage} from '../src/delivery-coverage.mjs';
const review=JSON.parse(readFileSync(new URL('../data/cross-branch-review-20261210.json',import.meta.url),'utf8'));
const raw=readFileSync(new URL('../data/catalogue-v3.json',import.meta.url));
test('catalogue remains identical to the pinned common Git blob',()=>{
 const blob=createHash('sha1').update('blob '+raw.length+'\0').update(raw).digest('hex');
 assert.equal(blob,review.sources.catalogueBlob);
 assert.equal(JSON.parse(raw).items.length,198);
});
test('historical Clover prices differ from current channel estimates; do not submit them to strict FoodHub pricing',()=>{
 for(const {catalogueId,priceCents} of review.cloverSnapshot.samples){
  for(const mode of ['pickup','delivery']){
   const quote=quoteCart({mode,lines:[{id:catalogueId,quantity:1}]});
   assert.notEqual(quote.subtotalCents,priceCents);
   assert.equal(quote.checkoutAvailable,false);
  }
 }
 assert.equal(review.payments.provider,null);
 assert.equal(review.payments.merchantConfirmed,false);
});
test('unapproved historic delivery policy and unresolved merchant extra stay disabled',()=>{
 const result=assessDeliveryCoverage({street:'1 rue Exemple',city:'Montréal',province:'QC',country:'CA',postalCode:'H3X 1A1'},{approved:review.delivery.approved,reference:review.sources.pr2,zones:[{location:review.delivery.location,postalCodes:review.delivery.postalPrefixes,feeCents:review.delivery.feeCents}]});
 assert.equal(result.serviceability,'unverified');
 assert.equal(result.deliveryFeeCents,null);
 assert.throws(()=>quoteCart({mode:'pickup',lines:[{id:5,quantity:1,extras:[195]}]}));
 assert.equal(review.cloverSnapshot.extra195.parentsVerified,false);
 assert.equal(review.tax.approvedItems,0);
});
test('identity tenant is unresolved; default tenants and language contract are not local identity approval',()=>{
 assert.equal(review.identity.tenant,null);
 assert.ok(!review.identity.defaultTenants.includes('pouletexpress'));
 assert.deepEqual(review.identity.languages,['fr','en']);
 assert.equal(review.identity.localAccountsApproved,false);
 assert.equal(review.activationAllowed,false);
});
