import {randomBytes,createHash,scrypt,timingSafeEqual} from 'node:crypto';
import {promisify} from 'node:util';
const derive=promisify(scrypt);
export function newToken(){return randomBytes(32).toString('base64url');}
export function tokenHash(token){return createHash('sha256').update(token).digest();}
export async function hashPassword(password){
 if(typeof password!=='string'||password.length<12||Buffer.byteLength(password)>1024)throw new Error('Invalid password');
 const salt=randomBytes(16);
 const key=await derive(password,salt,64,{N:32768,r:8,p:1,maxmem:64*1024*1024});
 return 'scrypt-v1:'+salt.toString('hex')+':'+key.toString('hex');
}
export async function verifyPassword(password,stored){
 if(typeof password!=='string'||Buffer.byteLength(password)>1024||typeof stored!=='string')return false;
 const m=/^scrypt-v1:([a-f0-9]{32}):([a-f0-9]{128})$/.exec(stored);
 if(!m)return false;
 const key=await derive(password,Buffer.from(m[1],'hex'),64,{N:32768,r:8,p:1,maxmem:64*1024*1024});
 return timingSafeEqual(key,Buffer.from(m[2],'hex'));
}
