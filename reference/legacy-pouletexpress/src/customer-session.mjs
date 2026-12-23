import {tokenHash} from './auth-crypto.mjs';
export async function recognizeCustomer(pool,cookie=''){
 const token=cookie.match(/(?:^|;\s*)__Host-session=([A-Za-z0-9_-]{43})(?:;|$)/)?.[1];
 if(!token)return null;
 const result=await pool.query('SELECT c.id FROM customer_sessions s JOIN customers c ON c.id=s.customer_id WHERE s.token_hash=$1 AND s.expires_at>now() AND c.verified_at IS NOT NULL',[tokenHash(token)]);
 return result.rows[0]?.id??null;
}
