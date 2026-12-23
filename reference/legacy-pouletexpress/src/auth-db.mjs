import {tokenHash,newToken,hashPassword,verifyPassword} from './auth-crypto.mjs';
export async function createPool(env=process.env){
 if(!env.DATABASE_URL)throw new Error('DATABASE_URL required');
 const url=new URL(env.DATABASE_URL);
 if(!['postgres:','postgresql:'].includes(url.protocol)||url.search)throw new Error('Invalid database URL');
 const {Pool}=await import('pg');
 return new Pool({connectionString:env.DATABASE_URL,ssl:{rejectUnauthorized:true},max:10});
}
export async function transaction(pool,fn){
 const db=await pool.connect();
 try{await db.query('BEGIN');const result=await fn(db);await db.query('COMMIT');return result;}
 catch(error){await db.query('ROLLBACK');throw error;}finally{db.release();}
}
export async function verifyAccount(pool,token){
 return transaction(pool,async db=>{
 const result=await db.query('UPDATE customer_verifications SET used_at=now() WHERE token_hash=$1 AND used_at IS NULL AND expires_at>now() RETURNING customer_id',[tokenHash(token)]);
 if(!result.rowCount)return false;
 await db.query('UPDATE customers SET verified_at=COALESCE(verified_at,now()) WHERE id=$1',[result.rows[0].customer_id]);return true;
 });
}
export async function resetPassword(pool,token,password){
 const hash=await hashPassword(password);
 return transaction(pool,async db=>{
 const result=await db.query('UPDATE customer_password_resets SET used_at=now() WHERE token_hash=$1 AND used_at IS NULL AND expires_at>now() RETURNING customer_id',[tokenHash(token)]);
 if(!result.rowCount)return false;
 const id=result.rows[0].customer_id;
 await db.query('UPDATE customers SET password_hash=$1 WHERE id=$2',[hash,id]);
 await db.query('DELETE FROM customer_sessions WHERE customer_id=$1',[id]);
 await db.query('DELETE FROM customer_password_resets WHERE customer_id=$1',[id]);return true;
 });
}
