// Internal preparation only. No HTTP route, Stripe connection, SDK dependency or state changes.
// constructEvent must later be bound to the official Stripe SDK on the trusted server.
const identifier=(value,prefix)=>typeof value==='string'&&value.startsWith(prefix)&&/^[A-Za-z0-9_]+$/.test(value)&&value.length<=128;
export function inspectStripePaymentEvent({rawBody,signature,secret,constructEvent,expected}){
 if(!Buffer.isBuffer(rawBody)||rawBody.length<1||rawBody.length>262144||typeof signature!=='string'||!signature||signature.length>4096||typeof secret!=='string'||!secret.startsWith('whsec_')||secret.length<16||typeof constructEvent!=='function')throw Error('Webhook verification unavailable');
 if(!expected||!identifier(expected.account,'acct_')||!identifier(expected.paymentIntentId,'pi_')||typeof expected.livemode!=='boolean'||expected.currency!=='cad'||!Number.isSafeInteger(expected.amountCents)||expected.amountCents<1||typeof expected.orderReference!=='string'||!/^[A-Za-z0-9_-]{1,128}$/.test(expected.orderReference))throw Error('Trusted payment context missing');
 let event;
 try{event=constructEvent(rawBody,signature,secret,300);}catch{throw Error('Invalid webhook signature');}
 if(!event||!identifier(event.id,'evt_')||event.object!=='event'||event.type!=='payment_intent.succeeded'||event.account!==expected.account||event.livemode!==expected.livemode)throw Error('Webhook context mismatch');
 const intent=event.data?.object;
 if(!intent||intent.object!=='payment_intent'||intent.id!==expected.paymentIntentId||intent.livemode!==expected.livemode||intent.currency!==expected.currency||intent.status!=='succeeded'||intent.amount!==expected.amountCents||intent.amount_received!==expected.amountCents||intent.metadata?.order_reference!==expected.orderReference)throw Error('Payment reconciliation mismatch');
 return {eventId:event.id,account:event.account,paymentIntentId:intent.id,amountCents:intent.amount_received,currency:intent.currency,orderReference:expected.orderReference,livemode:event.livemode,activationAllowed:false};
}
