import {enqueueOldAddressNotice} from './privacy-notifications.mjs';
import {beginEmailRectification,confirmEmailRectification,withdrawConsent} from './privacy-rights.mjs';
import {createPrivacyRequest,exportPersonalData} from './privacy-service.mjs';
import {register,login,requestReset} from './auth-service.mjs';
import {verifyAccount,resetPassword} from './auth-db.mjs';
export function authHandler({pool,mailer,origin,enabled=false,limit}){
 if(enabled&&(!pool||!mailer||!origin||!origin.startsWith('https://')||typeof limit!=='function'))throw new Error('Missing auth safeguards');
 return async(req,res)=>{
 const reply=(status,body)=>{res.writeHead(status,{'Content-Type':'application/json','Cache-Control':'no-store'});res.end(JSON.stringify(body));};
 if(!enabled)return reply(503,{error:'Unavailable'});
 if(req.method!=='POST'||req.headers.origin!==origin||req.headers['content-type']!=='application/json')return reply(403,{error:'Forbidden'});
 try{
 if(!await limit(req))return reply(429,{error:'Try later'});
 let raw='';for await(const chunk of req){raw+=chunk;if(Buffer.byteLength(raw)>8192)return reply(413,{error:'Too large'});}
 const data=JSON.parse(raw);const path=new URL(req.url,origin).pathname;
 const validToken=typeof data.token==='string'&&/^[A-Za-z0-9_-]{43}$/.test(data.token);
 if(path==='/auth/privacy/rectification/start'){await beginEmailRectification(pool,mailer,req.headers.cookie||'',data.password,data.email);return reply(202,{ok:true});}
 if(path==='/auth/privacy/rectification/confirm'){
 const result=await confirmEmailRectification(pool,req.headers.cookie||'',data.password,data.token);
 if(!result)return reply(400,{error:'Request failed'});
 res.setHeader('Set-Cookie','__Host-session=; Path=/; Secure; HttpOnly; SameSite=Strict; Max-Age=0');
 let notificationSent=false;
 try{await mailer.send({to:result.previousEmail,subject:'Poulet Express — account security',text:'Your account email was changed. / Votre adresse de compte a été modifiée. / Se cambió el correo de su cuenta.'});notificationSent=true;}catch{try{await enqueueOldAddressNotice(pool,result,process.env);}catch{return reply(503,{error:'Account changed; notification queued unsuccessfully, operator attention required'});}}
 return reply(200,{ok:true,notificationSent});
 }
 if(path==='/auth/privacy/consent/withdraw'){const ok=await withdrawConsent(pool,req.headers.cookie||'',data.password,data.purpose);return ok?reply(200,{ok:true}):reply(400,{error:'Request failed'});}
 if(path==='/auth/privacy/export'){const data=await exportPersonalData(pool,req.headers.cookie||'');return data?reply(200,data):reply(401,{error:'Unauthorized'});}
 if(path==='/auth/privacy'){const id=await createPrivacyRequest(pool,req.headers.cookie||'',data.kind);return id?reply(202,{id}):reply(401,{error:'Unauthorized'});}
 if(path==='/auth/register'){await register(pool,mailer,data.email,data.password);return reply(202,{ok:true});}
 if(path==='/auth/login'){const token=await login(pool,data.email,data.password);if(!token)return reply(401,{error:'Invalid credentials'});res.setHeader('Set-Cookie','__Host-session='+token+'; Path=/; Secure; HttpOnly; SameSite=Strict; Max-Age=86400');return reply(200,{ok:true});}
 if(path==='/auth/reset-request'){await requestReset(pool,mailer,data.email);return reply(202,{ok:true});}
 if(path==='/auth/verify'&&validToken)return reply(200,{ok:await verifyAccount(pool,data.token)});
 if(path==='/auth/reset'&&validToken)return reply(200,{ok:await resetPassword(pool,data.token,data.password)});
 return reply(400,{error:'Invalid request'});
 }catch{return reply(400,{error:'Request failed'});}
 };
}
