import {createPool} from './auth-db.mjs';
import {createMailer,smtpOptions} from './auth-smtp.mjs';
import {start} from './server.mjs';
export function startupOptions(env){
 const port=Number(env.PORT??3000);
 if(!Number.isInteger(port)||port<1||port>65535)throw Error('Invalid port');
 for(const key of ['AUTH_ENABLED','PRIVACY_WORKER_ENABLED'])if(env[key]!==undefined&&!['true','false'].includes(env[key]))throw Error('Invalid activation flag');
 const enabled=env.AUTH_ENABLED==='true',privacyWorkerEnabled=env.PRIVACY_WORKER_ENABLED==='true';
 if(enabled!==privacyWorkerEnabled)throw Error('Authentication and privacy worker must be enabled together');
 if(enabled){
  const origin=new URL(env.AUTH_ORIGIN||'');
  if(origin.protocol!=='https:'||origin.origin!==env.AUTH_ORIGIN||Buffer.byteLength(env.AUTH_RATE_SECRET||'')<32||Buffer.from(env.PRIVACY_OUTBOX_KEY||'','base64').length!==32||!env.DATABASE_URL)throw Error('Incomplete security configuration');
  smtpOptions(env);
 }
 return {port,enabled,privacyWorkerEnabled};
}
export async function bootstrap(env=process.env,{poolFactory=createPool,mailerFactory=createMailer,listen=start}={}){
 const {port,enabled,privacyWorkerEnabled}=startupOptions(env);
 if(!enabled)return listen(port,{enabled:false});
 const pool=await poolFactory(env);
 try{
  await pool.query('SELECT 1 FROM privacy_notification_outbox LIMIT 0');
  const mailer=await mailerFactory(env);
  await mailer.verify();
  const server=listen(port,{enabled,privacyWorkerEnabled,pool,mailer,origin:env.AUTH_ORIGIN,rateSecret:env.AUTH_RATE_SECRET,env});
  let closing;
  server.closeDependencies=()=>closing??=(async()=>{await server.stopPrivacyWorker?.();await pool.end();})();
  const cleanup=()=>{void server.closeDependencies().catch(()=>console.error('Dependency shutdown failed'));};
  server.once('close',cleanup);
  server.once('error',cleanup);
  return server;
 }catch(error){await pool.end();throw error;}
}
