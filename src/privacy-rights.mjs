import {transaction} from './auth-db.mjs';
import {normalizeEmail} from './auth-service.mjs';
import {newToken,tokenHash,verifyPassword} from './auth-crypto.mjs';
import {recognizeCustomer} from './customer-session.mjs';

async function reauthenticate(db,cookie,password){
 const id=await recognizeCustomer(db,cookie);
 if(!id)return null;
 const result=await db.query('SELECT id,email,password_hash FROM customers WHERE id=$1 FOR UPDATE',[id]);
 const user=result.rows[0];
 if(!user||!await verifyPassword(password,user.password_hash)||await recognizeCustomer(db,cookie)!==id)return null;
 return user;
}
export async function beginEmailRectification(pool,mailer,cookie,password,value){
 const email=normalizeEmail(value),token=newToken(),hash=tokenHash(token);
 const id=await transaction(pool,async db=>{
  const user=await reauthenticate(db,cookie,password);
  if(!user||user.email===email)return null;
  await db.query("INSERT INTO customer_email_rectifications(customer_id,token_hash,new_email,expires_at) VALUES($1,$2,$3,now()+interval '15 minutes') ON CONFLICT(customer_id) DO UPDATE SET token_hash=excluded.token_hash,new_email=excluded.new_email,expires_at=excluded.expires_at",[user.id,hash,email]);
  return user.id;
 });
 if(!id)return false;
 try{await mailer.send({to:email,subject:'Poulet Express — email verification',text:'Confirmation code / Code de confirmation / Código: '+token});}
 catch(error){await pool.query('DELETE FROM customer_email_rectifications WHERE customer_id=$1 AND token_hash=$2',[id,hash]);throw error;}
 return true;
}
export async function confirmEmailRectification(pool,cookie,password,token,{enqueueNotice}={}){
 if(typeof token!=='string'||!/^[A-Za-z0-9_-]{43}$/.test(token))return null;
 try{return await transaction(pool,async db=>{
  const user=await reauthenticate(db,cookie,password);
  if(!user)return null;
  const pending=await db.query('DELETE FROM customer_email_rectifications WHERE customer_id=$1 AND token_hash=$2 AND expires_at>now() RETURNING new_email',[user.id,tokenHash(token)]);
  if(!pending.rowCount)return null;
  await db.query('UPDATE customers SET email=$2,verified_at=now() WHERE id=$1',[user.id,pending.rows[0].new_email]);
  for(const table of ['customer_sessions','customer_verifications','customer_password_resets'])await db.query('DELETE FROM '+table+' WHERE customer_id=$1',[user.id]);
  const result={customerId:user.id,previousEmail:user.email};
  if(enqueueNotice)await enqueueNotice(db,result);
  return result;
 });}catch(error){if(error.code==='23505')return null;throw error;}
}
export async function withdrawConsent(pool,cookie,password,purpose){
 if(typeof purpose!=='string'||purpose.length>128)return false;
 return transaction(pool,async db=>{
  const user=await reauthenticate(db,cookie,password);
  if(!user)return false;
  const allowed=await db.query('SELECT purpose FROM consent_purposes WHERE purpose=$1 AND enabled=true',[purpose]);
  if(!allowed.rowCount)return false;
  const changed=await db.query('INSERT INTO customer_consents(customer_id,purpose,granted) VALUES($1,$2,false) ON CONFLICT(customer_id,purpose) DO UPDATE SET granted=false,changed_at=now() WHERE customer_consents.granted=true RETURNING purpose',[user.id,purpose]);
  if(changed.rowCount)await db.query('INSERT INTO customer_consent_events(customer_id,purpose,granted) VALUES($1,$2,false)',[user.id,purpose]);
  return true;
 });
}
