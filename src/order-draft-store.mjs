import {transaction} from './auth-db.mjs';
import {tokenHash} from './auth-crypto.mjs';
import {recognizeCustomer} from './customer-session.mjs';
import {prepareOrderDraft} from './order-draft.mjs';

// Internal preparation only; never invoked from the HTTP server.
export async function saveOrderDraft(pool,cookie,key,input){
 if(typeof cookie!=='string'||typeof key!=='string'||!/^[A-Za-z0-9_-]{43}$/.test(key)||Buffer.from(key,'base64url').toString('base64url')!==key)throw Error('Invalid draft key');
 const draft=prepareOrderDraft(input);
 const hash=tokenHash(key);
 return transaction(pool,async db=>{
  const customerId=await recognizeCustomer(db,cookie);
  if(!customerId)throw Error('Unauthorized');
  const inserted=await db.query('INSERT INTO order_draft_idempotency(customer_id,key_hash,quote_fingerprint,draft) VALUES($1,$2,$3,$4::jsonb) ON CONFLICT(customer_id,key_hash) DO NOTHING RETURNING draft',[customerId,hash,draft.quoteFingerprint,JSON.stringify(draft)]);
  if(inserted.rowCount)return {replayed:false,draft:inserted.rows[0].draft};
  const existing=await db.query('SELECT quote_fingerprint,draft FROM order_draft_idempotency WHERE customer_id=$1 AND key_hash=$2',[customerId,hash]);
  if(!existing.rowCount||existing.rows[0].quote_fingerprint!==draft.quoteFingerprint)throw Error('Draft key conflict');
  return {replayed:true,draft:existing.rows[0].draft};
 });
}
