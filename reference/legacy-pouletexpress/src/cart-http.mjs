import {quoteCart} from './cart.mjs';

const maxBytes=16384;
export async function cartPreview(req,res){
 const reply=(status,body)=>{
  res.writeHead(status,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});
  res.end(JSON.stringify(body));
 };
 if(req.method!=='POST')return reply(405,{error:'Method not allowed'});
 if((req.headers['content-type']||'').split(';')[0].trim().toLowerCase()!=='application/json')return reply(415,{error:'JSON required'});
 if(Number(req.headers['content-length'])>maxBytes){req.resume();return reply(413,{error:'Request too large'});}
 try{
  let size=0;const chunks=[];
  for await(const chunk of req.iterator({destroyOnReturn:false})){
   size+=chunk.length;
   if(size>maxBytes){req.resume();return reply(413,{error:'Request too large'});}
   chunks.push(chunk);
  }
  const input=JSON.parse(Buffer.concat(chunks).toString('utf8'));
  return reply(200,quoteCart(input));
 }catch{
  if(!res.headersSent&&!res.destroyed)return reply(400,{error:'Invalid cart'});
 }
}
