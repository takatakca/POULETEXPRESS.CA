import {deliverPendingNotices} from './privacy-notifications.mjs';
export async function countExhaustedNotices(pool){
 const result=await pool.query('SELECT count(*)::text AS count FROM privacy_notification_outbox WHERE delivered_at IS NULL AND attempts>=8');
 const count=Number(result.rows[0].count);
 if(!Number.isSafeInteger(count)||count<0)throw Error('Invalid exhausted count');
 return count;
}
export function startPrivacyWorker({pool,mailer,env=process.env,report=event=>console.error(JSON.stringify(event)),intervalMs=60000,deliver=deliverPendingNotices,inspect=countExhaustedNotices}={}){
 if(!pool||!mailer||Buffer.from(env.PRIVACY_OUTBOX_KEY||'','base64').length!==32)throw Error('Privacy worker configuration incomplete');
 if(!Number.isSafeInteger(intervalMs)||intervalMs<1000)throw Error('Invalid worker interval');
 let active=null,stopped=false,lastCount=null,lastReport=0;
 const emit=event=>{try{report(event);}catch{}};
 const tick=()=>{
  if(stopped||active)return active;
  active=Promise.resolve().then(()=>deliver(pool,mailer,{env,alert:async event=>emit(event)}))
   .then(result=>{if(result.failed)emit({type:'privacy_worker_retry',failed:result.failed});return result;})
   .catch(()=>{emit({type:'privacy_worker_error'});return null;})
   .then(async result=>{
    try{
     const count=await inspect(pool),now=Date.now();
     if(count>0&&(count!==lastCount||now-lastReport>=3600000)){emit({type:'privacy_notifications_exhausted',count});lastReport=now;}
     if(count===0&&lastCount>0)emit({type:'privacy_notifications_exhausted_cleared'});
     lastCount=count;
    }catch{emit({type:'privacy_worker_inspection_error'});}
    return result;
   })
   .finally(()=>{active=null;});
  return active;
 };
 const timer=setInterval(tick,intervalMs);timer.unref();
 void tick();
 return {tick,async stop(){stopped=true;clearInterval(timer);await active;}};
}
