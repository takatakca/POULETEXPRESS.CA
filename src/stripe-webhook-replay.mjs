import {transaction} from './auth-db.mjs';
import {inspectStripePaymentEvent} from './stripe-webhook-guard.mjs';

// Internal preparation only. Never called by an HTTP route or live payment handler.
// All writes are explicitly restricted to non-live events by both code and schema.
export async function recordWebhookFixture(pool,verification){
 const verified=inspectStripePaymentEvent(verification);
 if(verified.livemode!==false)throw Error('Live webhook processing disabled');
 const values=[verified.account,false,verified.eventId,verified.paymentIntentId,verified.amountCents,verified.currency,verified.orderReference];
 return transaction(pool,async db=>{
  const inserted=await db.query('INSERT INTO stripe_webhook_replay_guard(account_id,livemode,event_id,payment_intent_id,amount_cents,currency,order_reference) VALUES($1,$2,$3,$4,$5,$6,$7) ON CONFLICT DO NOTHING RETURNING event_id',values);
  if(inserted.rowCount)return {replayed:false,activationAllowed:false};
  const result=await db.query('SELECT event_id,payment_intent_id,amount_cents,currency,order_reference FROM stripe_webhook_replay_guard WHERE account_id=$1 AND livemode=$2 AND (event_id=$3 OR payment_intent_id=$4)',values.slice(0,4));
  const row=result.rows[0];
  if(result.rowCount!==1||row.event_id!==verified.eventId||row.payment_intent_id!==verified.paymentIntentId||String(row.amount_cents)!==String(verified.amountCents)||row.currency!==verified.currency||row.order_reference!==verified.orderReference)throw Error('Webhook replay conflict');
  return {replayed:true,activationAllowed:false};
 });
}
