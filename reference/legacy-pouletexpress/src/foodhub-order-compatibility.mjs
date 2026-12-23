import {quoteCart} from './cart.mjs';
import {estimateQuebecTaxes} from './tax-estimate.mjs';

// Internal review only. Evidence must be independently obtained by a future trusted adapter.
// No customer data, merchant payload, real payment or submission is produced.
export function reviewOrderCompatibility(input,evidence={}){
 const quote=quoteCart(input);
 const blockers=new Set();
 const approved=evidence?.approved===true&&typeof evidence.reference==='string'&&evidence.reference.trim().length>0;
 if(!approved)blockers.add('missing_approved_authoritative_evidence');
 const merchantLines=Array.isArray(evidence?.lines)?evidence.lines:[];
 if(merchantLines.length!==quote.lines.length)blockers.add('merchant_line_count_mismatch');
 let taxableCents=0;
 for(const [index,line] of quote.lines.entries()){
  const other=merchantLines[index];
  if(!other||other.id!==line.id||(other.variant??null)!==line.variant||other.meal!==line.meal||JSON.stringify(other.extras??[])!==JSON.stringify(line.extras??[])||other.quantity!==line.quantity||other.unitCents!==line.unitCents)blockers.add('merchant_line_mismatch');
  if(other?.taxStatus!=='both_taxable')blockers.add('fiscal_classification_unresolved');
  else taxableCents+=line.lineCents;
 }
 if(evidence?.tenantVerified!==true)blockers.add('tenant_unverified');
 if(evidence?.provider!=='clover'&&evidence?.provider!=='stripe')blockers.add('payment_provider_unresolved');
 if(evidence?.fiscalApproved!==true)blockers.add('fiscal_policy_unapproved');
 let feeCents=0;
 if(quote.mode==='delivery'){
  if(evidence?.addressVerified!==true||evidence?.coverageVerified!==true||!Number.isSafeInteger(evidence?.deliveryFeeCents)||evidence.deliveryFeeCents<0||evidence.deliveryFeeTaxStatus!=='both_taxable')blockers.add('delivery_unverified');
  else feeCents=evidence.deliveryFeeCents;
 }
 if(quote.mode==='pickup'&&evidence?.deliveryFeeCents!==undefined&&evidence.deliveryFeeCents!==0)blockers.add('unexpected_pickup_fee');
 let estimate=null;
 if(!blockers.size){
  if(!Number.isSafeInteger(taxableCents+feeCents))blockers.add('invalid_total');
  else {
   estimate=estimateQuebecTaxes({taxableCents:taxableCents+feeCents});
   if(!Number.isSafeInteger(evidence?.totalCents)||Math.abs(estimate.totalCents-evidence.totalCents)>2)blockers.add('merchant_total_mismatch');
  }
 }
 return {compatible:blockers.size===0,blockers:[...blockers],estimate:blockers.size?null:estimate,activationAllowed:false,checkoutAvailable:false};
}
