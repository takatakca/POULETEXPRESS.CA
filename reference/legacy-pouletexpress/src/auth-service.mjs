import {transaction} from './auth-db.mjs';
import {hashPassword,verifyPassword,newToken,tokenHash} from './auth-crypto.mjs';
export function normalizeEmail(value){
 if(typeof value!=='string')throw new Error('Invalid email');
 const email=value.trim().toLowerCase();
 if(email.length>254||! /^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9-]+(?:\.[a-z0-9-]+)+$/.test(email))throw new Error('Invalid email');
 return email;
}
export async function register(pool,mailer,email,password){
 email=normalizeEmail(email);
 const hash=await hashPassword(password), token=newToken();
 const created=await transaction(pool,async db=>{
 const result=await db.query('INSERT INTO customers(email,password_hash) VALUES($1,$2) ON CONFLICT(email) DO NOTHING RETURNING id',[email,hash]);
 if(!result.rowCount)return false;
 await db.query("INSERT INTO customer_verifications(token_hash,customer_id,expires_at) VALUES($1,$2,now()+interval '30 minutes')",[tokenHash(token),result.rows[0].id]);
 return true;
 });
 if(created)await mailer.send({to:email,subject:'Poulet Express — verification',text:'Verification code / Code de verification / Código: '+token});
}
export async function login(pool,email,password){
 email=normalizeEmail(email);
 return transaction(pool,async db=>{
 const result=await db.query('SELECT id,password_hash,verified_at FROM customers WHERE email=$1 FOR UPDATE',[email]);
 const user=result.rows[0];
 if(!user||!await verifyPassword(password,user.password_hash)||!user.verified_at)return null;
 const token=newToken();
 await db.query("INSERT INTO customer_sessions(token_hash,customer_id,expires_at) VALUES($1,$2,now()+interval '24 hours')",[tokenHash(token),user.id]);
 return token;
 });
}
export async function requestReset(pool,mailer,email){
 email=normalizeEmail(email);const token=newToken();
 const created=await transaction(pool,async db=>{
 const result=await db.query('SELECT id FROM customers WHERE email=$1 AND verified_at IS NOT NULL FOR UPDATE',[email]);
 if(!result.rowCount)return false;
 const id=result.rows[0].id;
 await db.query('DELETE FROM customer_password_resets WHERE customer_id=$1',[id]);
 await db.query("INSERT INTO customer_password_resets(token_hash,customer_id,expires_at) VALUES($1,$2,now()+interval '15 minutes')",[tokenHash(token),id]);return true;
 });
 if(created)await mailer.send({to:email,subject:'Poulet Express — reset',text:'Reset code / Code de réinitialisation / Código: '+token});
}
