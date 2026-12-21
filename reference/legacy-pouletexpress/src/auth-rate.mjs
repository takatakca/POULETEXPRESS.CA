import {createHmac} from 'node:crypto';
export function createRateLimiter(pool,secret,{max=10}={}){
 if(typeof secret!=='string'||Buffer.byteLength(secret)<32||!Number.isInteger(max)||max<1)throw new Error('Invalid limiter config');
 return async req=>{
 const ip=req.socket?.remoteAddress;
 if(!ip)return false;
 const bucket=createHmac('sha256',secret).update(ip).digest();
 try{
 const result=await pool.query("INSERT INTO auth_rate_limits(bucket,window_start,attempts) VALUES($1,date_trunc('minute',now()),1) ON CONFLICT(bucket,window_start) DO UPDATE SET attempts=LEAST(auth_rate_limits.attempts+1,2147483647) RETURNING attempts",[bucket]);
 return result.rows[0].attempts<=max;
 }catch{return false;}
 };
}
