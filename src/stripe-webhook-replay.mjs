import {transaction} from './auth-db.mjs';
import {inspectStripePaymentEvent} from './stripe-webhook-guard.mjs';

// Internal non-live preparation. One canonical payment effect per intent,
// separate event receipts for equivalent signed succeeded events.
export async function recordWebhookFixture(pool,verification){
 const verified=inspectStripePaymentEvent(verification);
 if(verified.livemode!==false)throw Error('Live webhook processing disabled');
 const values=[verified.account,false,verified.eventId,verified.paymentIntentId,verified.amountCents,verified.currency,verified.orderReference];
 return transaction(pool,async db=>{
  const inserted=await db.query('INSERT INTO stripe_webhook_replay_guard(account_id,livemode,event_id,payment_intent_id,amount_cents,currency,order_reference) VALUES($1,$2,$3,$4,$5,$6,$7) ON CONFLICT DO NOTHING RETURNING event_id',values);
  const result=await db.query('SELECT event_id,payment_intent_id,amount_cents,currency,order_reference FROM stripe_webhook_replay_guard WHERE account_id=$1 AND livemode=$2 AND payment_intent_id=$3',[verified.account,false,verified.paymentIntentId]);
  const row=result.rows[0];
  if(result.rowCount!==1||String(row.amount_cents)!==String(verified.amountCents)||row.currency!==verified.currency||row.order_reference!==verified.orderReference)throw Error('Webhook replay conflict');
  const receipt=await db.query("INSERT INTO stripe_webhook_event_receipts(account_id,livemode,event_id,payment_intent_id,event_type) VALUES($1,$2,$3,$4,'payment_intent.succeeded') ON CONFLICT DO NOTHING RETURNING event_id",values.slice(0,4));
  if(!receipt.rowCount){
   const existing=await db.query('SELECT payment_intent_id,event_type FROM stripe_webhook_event_receipts WHERE account_id=$1 AND livemode=$2 AND event_id=$3',values.slice(0,3));
   if(existing.rowCount!==1||existing.rows[0].payment_intent_id!==verified.paymentIntentId||existing.rows[0].event_type!=='payment_intent.succeeded')throw Error('Webhook replay conflict');
  }
  return {replayed:!inserted.rowCount,activationAllowed:false};
 });
}
