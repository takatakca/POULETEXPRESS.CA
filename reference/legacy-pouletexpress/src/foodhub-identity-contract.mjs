// Contract rehearsal only: no real transport, credentials, cookies, persistence or HTTP routes.
// The supplied transport must be a synthetic fixture; no default fetch or configured origin.
const prefix='/api/foodhub/customers';
const slug=/^[a-z0-9][a-z0-9-]{1,39}$/;
const phonePattern=/^\+1[2-9][0-9]{9}$/;
const safeError=status=>({ok:false,status});
export function createIdentityContractFixture({tenant,transport,now=()=>Date.now()}={}){
 if(typeof tenant!=='string'||!slug.test(tenant)||!tenant.startsWith('fixture-')||tenant.length<=8||typeof transport!=='function')throw Error('Explicit isolated tenant and transport required');
 function tokenParts(token){
  if(typeof token!=='string'||token.length>1024)return null;
  const parts=token.split('.');
  if(parts.length!==6||parts[0]!=='cust'||!/^cus_[A-Za-z0-9_-]+$/.test(parts[1])||!slug.test(parts[2])||!/^\d+$/.test(parts[3])||!/^\d+$/.test(parts[4])||!/^[A-Za-z0-9_-]{43}$/.test(parts[5]))return null;
  const exp=Number(parts[3]),version=Number(parts[4]);
  if(!Number.isSafeInteger(exp)||!Number.isSafeInteger(version)||exp<=Math.floor(now()/1000))return null;
  return {id:parts[1],tenant:parts[2],exp};
 }
 async function request(path,method,body,token){
  if(token!==undefined){
   const parts=tokenParts(token);
   if(!parts)return safeError(401);
   if(parts.tenant!==tenant)return safeError(403);
  }
  const headers={'authorization':'Bearer fixture_only_not_a_secret','x-customer-tenant':tenant,'accept':'application/json'};
  if(body!==undefined)headers['content-type']='application/json';
  if(token!==undefined)headers['x-customer-token']=token;
  let result;
  try{result=await transport({path:prefix+path,method,headers,...(body===undefined?{}:{body})});}catch{return safeError(503);}
  if(!result||!Number.isInteger(result.status)||result.status<200||result.status>599)return safeError(502);
  if(result.status!==200)return safeError([400,401,403,410,422,429,503].includes(result.status)?result.status:502);
  if(result.body?.ok!==true)return safeError(502);
  return {ok:true,body:result.body};
 }
 function projection(customer,id){
  if(!customer||customer.id!==id||typeof customer.phone!=='string'||!phonePattern.test(customer.phone)||!['fr','en'].includes(customer.lang)||typeof customer.marketingConsent!=='boolean')return null;
  // A brand recognition view only; no addresses, phone, email, names, orders or consent details returned.
  return {id,lang:customer.lang};
 }
 return Object.freeze({
  async start({phone,lang}={}){
   if(typeof phone!=='string'||!phonePattern.test(phone)||!['fr','en'].includes(lang))return safeError(422);
   const r=await request('/verify/start','POST',{tenant,phone,lang});
   if(!r.ok)return r;
   if(r.body.channel!=='sms'||r.body.expiresInS!==600)return safeError(502);
   return {ok:true,channel:'sms',expiresInS:600};
  },
  async check({phone,code}={}){
   if(typeof phone!=='string'||!phonePattern.test(phone)||typeof code!=='string'||!/^\d{6}$/.test(code))return safeError(422);
   const r=await request('/verify/check','POST',{tenant,phone,code});
   if(!r.ok)return r;
   const parts=tokenParts(r.body.token);
   if(!parts||parts.tenant!==tenant||!projection(r.body.customer,parts.id)||r.body.customer.phone!==phone||Date.parse(r.body.expiresAt)!==parts.exp*1000)return safeError(502);
   // Never authenticate locally: require a fresh upstream /me response before recognition.
   return {ok:true,token:r.body.token,expiresAt:r.body.expiresAt,activationAllowed:false};
  },
  async me(token){
   if(typeof token!=='string')return safeError(401);
   const r=await request('/me','GET',undefined,token);
   if(!r.ok)return r;
   const customer=projection(r.body.customer,tokenParts(token)?.id);
   return customer?{ok:true,customer,activationAllowed:false}:safeError(502);
  }
 });
}
