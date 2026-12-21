import {createCipheriv,createDecipheriv,randomBytes} from 'node:crypto';
import {transaction} from './auth-db.mjs';
function keyFrom(env){const key=Buffer.from(env.PRIVACY_OUTBOX_KEY||'','base64');if(key.length!==32)throw new Error('PRIVACY_OUTBOX_KEY must be 32-byte base64');return key;}
function encrypt(value,key){const iv=randomBytes(12),c=createCipheriv('aes-256-gcm',key,iv);const ciphertext=Buffer.concat([c.update(value,'utf8'),c.final()]);return {ciphertext,iv,tag:c.getAuthTag()};}
function decrypt(row,key){const d=createDecipheriv('aes-256-gcm',key,row.recipient_iv);d.setAuthTag(row.recipient_tag);return Buffer.concat([d.update(row.recipient_ciphertext),d.final()]).toString('utf8');}
export async function enqueueOldAddressNotice(pool,{customerId,previousEmail},env=process.env){
 const key=keyFrom(env),v=encrypt(previousEmail,key);
 await pool.query('INSERT INTO privacy_notification_outbox(customer_id,notification_type,recipient_ciphertext,recipient_iv,recipient_tag) VALUES($1,$2,$3,$4,$5)',[customerId,'email_rectification',v.ciphertext,v.iv,v.tag]);
}
export async function deliverPendingNotices(pool,mailer,{env=process.env,alert=async()=>{},limit=20}={}){
 const key=keyFrom(env);
 return transaction(pool,async db=>{
  const result=await db.query("SELECT * FROM privacy_notification_outbox WHERE delivered_at IS NULL AND next_attempt_at<=now() AND attempts<8 ORDER BY created_at LIMIT $1 FOR UPDATE SKIP LOCKED",[limit]);
  let delivered=0,failed=0;
  for(const row of result.rows){
   try{
    const recipient=decrypt(row,key);
    await mailer.send({to:recipient,subject:'Poulet Express — account security',text:'Your account email was changed. / Votre adresse de compte a été modifiée. / Se cambió el correo de su cuenta.'});
    await db.query('UPDATE privacy_notification_outbox SET delivered_at=now(),attempts=attempts+1,last_error_code=NULL WHERE id=$1',[row.id]);
    delivered++;
   }catch(error){
    const attempts=row.attempts+1,delay=Math.min(3600,30*2**Math.min(attempts,7));
    await db.query("UPDATE privacy_notification_outbox SET attempts=$2,next_attempt_at=now()+($3 * interval '1 second'),last_error_code=$4 WHERE id=$1",[row.id,attempts,delay,String(error.code||'SMTP_FAILURE').slice(0,64)]);
    failed++;
    if(attempts>=8)await alert({type:'privacy_notification_failed',notificationId:row.id,attempts});
   }
  }
  return {delivered,failed};
 });
}
