import {deliverPendingNotices} from './privacy-notifications.mjs';
export function startPrivacyWorker({pool,mailer,env=process.env,report=event=>console.error(JSON.stringify(event)),intervalMs=60000,deliver=deliverPendingNotices}={}){
 if(!pool||!mailer||Buffer.from(env.PRIVACY_OUTBOX_KEY||'','base64').length!==32)throw Error('Privacy worker configuration incomplete');
 if(!Number.isSafeInteger(intervalMs)||intervalMs<1000)throw Error('Invalid worker interval');
 let active=null,stopped=false;
 const emit=event=>{try{report(event);}catch{}};
 const tick=()=>{
  if(stopped||active)return active;
  active=Promise.resolve().then(()=>deliver(pool,mailer,{env,alert:async event=>emit(event)}))
   .then(result=>{if(result.failed)emit({type:'privacy_worker_retry',failed:result.failed});return result;})
   .catch(()=>{emit({type:'privacy_worker_error'});return null;})
   .finally(()=>{active=null;});
  return active;
 };
 const timer=setInterval(tick,intervalMs);timer.unref();
 void tick();
 return {tick,async stop(){stopped=true;clearInterval(timer);await active;}};
}
