import {createHash} from 'node:crypto';
import {quoteCart} from './cart.mjs';
import {assertPublicationReady} from './catalogue.mjs';

// Internal quote preparation only. No persistence, customer data, payment or merchant calls.
export function prepareOrderDraft(input){
 const quote=quoteCart(input);
 const canonical=quote.lines.map(line=>({
  id:line.id,variant:line.variant,meal:line.meal,extras:line.extras??[],quantity:line.quantity,unitCents:line.unitCents
 })).map(line=>JSON.stringify(line)).sort();
 const quoteFingerprint=createHash('sha256').update(JSON.stringify([quote.currency,quote.mode,canonical])).digest('hex');
 return {state:'draft',quote,quoteFingerprint,orderAvailable:false};
}

// A positive catalogue flag alone cannot authorize an order.
// No transaction adapter is wired until independent merchant/payment/coverage proofs exist.
export function assertOrderActivation(){
 assertPublicationReady();
 throw Error('Order activation disabled');
}
