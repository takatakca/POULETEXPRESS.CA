import {test} from 'node:test';
import assert from 'node:assert/strict';
import {reviewOrderCompatibility} from '../src/foodhub-order-compatibility.mjs';
import {quoteCart} from '../src/cart.mjs';
import {estimateQuebecTaxes} from '../src/tax-estimate.mjs';
const input={mode:'delivery',lines:[{id:1,quantity:1}]};
const quote=quoteCart(input);
const fee=123;
const evidence={approved:true,reference:'synthetic-fixture-only',lines:quote.lines.map(l=>({...l,taxStatus:'both_taxable'})),tenantVerified:true,provider:'clover',fiscalApproved:true,addressVerified:true,coverageVerified:true,deliveryFeeCents:fee,deliveryFeeTaxStatus:'both_taxable',totalCents:estimateQuebecTaxes({taxableCents:quote.subtotalCents+fee}).totalCents};
test('synthetic reconciliation still never activates checkout or produces merchant payload',()=>{
 const result=reviewOrderCompatibility(input,evidence);
 assert.equal(result.compatible,true);
 assert.deepEqual(result.blockers,[]);
 assert.equal(result.estimate.totalCents,evidence.totalCents);
 assert.equal(result.activationAllowed,false);
 assert.equal(result.checkoutAvailable,false);
 assert.equal(reviewOrderCompatibility(input,{...evidence,totalCents:evidence.totalCents+2}).compatible,true);
 assert.equal(reviewOrderCompatibility(input,{...evidence,totalCents:evidence.totalCents+3}).compatible,false);
});
test('historical price and unapproved commercial or fiscal evidence are blocked',()=>{
 const cases=[
  [{},'missing_approved_authoritative_evidence'],
  [{...evidence,lines:[{...evidence.lines[0],unitCents:1399}]},'merchant_line_mismatch'],
  [{...evidence,lines:[{...evidence.lines[0],taxStatus:'zero_rated'}]},'fiscal_classification_unresolved'],
  [{...evidence,fiscalApproved:false},'fiscal_policy_unapproved'],
  [{...evidence,tenantVerified:false},'tenant_unverified'],
  [{...evidence,provider:null},'payment_provider_unresolved'],
  [{...evidence,coverageVerified:false},'delivery_unverified'],
  [{...evidence,addressVerified:false},'delivery_unverified'],
  [{...evidence,deliveryFeeTaxStatus:null},'delivery_unverified'],
 ];
 for(const [candidate,reason] of cases){
  const r=reviewOrderCompatibility(input,candidate);
  assert.equal(r.compatible,false);assert.ok(r.blockers.includes(reason));
  assert.equal(r.estimate,null);assert.equal(r.activationAllowed,false);
 }
 assert.throws(()=>reviewOrderCompatibility({mode:'delivery',lines:[{id:195,quantity:1}]},evidence));
});
