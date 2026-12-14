import {readFileSync} from 'node:fs';
import {cartPreview} from './cart-http.mjs';
import {startPrivacyWorker} from './privacy-worker.mjs';
import {recognizeCustomer} from './customer-session.mjs';
import {createRateLimiter} from './auth-rate.mjs';
import {authHandler} from './auth-http.mjs';
import {createServer} from 'node:http';
import {renderStorefront} from './storefront.mjs';
import {resolveLocale,locales} from './storefront-i18n.mjs';
const cartClient=readFileSync(new URL('./cart-client.js',import.meta.url));
export function handler(req,res,recognized=false){
 const url=new URL(req.url,'http://localhost');
 const selected=url.searchParams.get('lang');
 const saved=(req.headers.cookie||'').match(/(?:^|;\s*)lang=(fr|en|es)(?:;|$)/)?.[1];
 const preferred=(req.headers['accept-language']||'').split(',').map(x=>x.split(';')[0].trim()).find(x=>locales.includes(x.toLowerCase().split('-')[0]));
 const lang=resolveLocale(locales.includes(selected)?selected:saved||preferred);
 res.setHeader('Cache-Control','no-store');
 res.setHeader('X-Content-Type-Options','nosniff');
 res.setHeader('Content-Security-Policy',"default-src 'none'; style-src 'unsafe-inline'; script-src 'self'; connect-src 'self'; base-uri 'none'; frame-ancestors 'none'");
 if(req.method==='GET'&&url.pathname==='/assets/cart-client.js'){res.setHeader('Content-Type','text/javascript; charset=utf-8');return res.end(cartClient);}
 if(req.method!=='GET'||url.pathname!=='/'){res.writeHead(404);return res.end();}
 if(locales.includes(selected))res.setHeader('Set-Cookie','lang='+lang+'; Path=/; SameSite=Lax; HttpOnly; Secure; Max-Age=31536000');
 res.setHeader('Content-Type','text/html; charset=utf-8');
 res.end(renderStorefront(url.searchParams.get('mode')==='delivery'?'delivery':'pickup',lang,recognized));
}
export function start(port=3000,authConfig={}){const config={...authConfig};if(config.enabled)config.limit=createRateLimiter(config.pool,config.rateSecret);const auth=authHandler(config);const worker=config.enabled&&config.privacyWorkerEnabled===true?startPrivacyWorker({pool:config.pool,mailer:config.mailer,env:config.env??process.env}):null;const server=createServer(async(req,res)=>{if(new URL(req.url,'http://localhost').pathname==='/api/cart/quote')return cartPreview(req,res);if(new URL(req.url,'http://localhost').pathname.startsWith('/auth/'))return auth(req,res);try{return handler(req,res,config.enabled?Boolean(await recognizeCustomer(config.pool,req.headers.cookie)):false);}catch{res.writeHead(503);res.end('Unavailable');}});let stopping;server.stopPrivacyWorker=()=>stopping??=Promise.resolve(worker?.stop());server.once('close',()=>{void server.stopPrivacyWorker();});server.once('error',()=>{void server.stopPrivacyWorker();});return server.listen(port);}
