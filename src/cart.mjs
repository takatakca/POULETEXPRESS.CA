import {normalizePizzaExtra} from './pizza-extras.mjs';
import {items,quoteMeal,quote} from './catalogue.mjs';

const catalogueById=new Map(items.map(item=>[item.id,item]));
const phoneOnly=new Set([65,66,67]);
const allowedKeys=new Set(['id','quantity','variant','meal','extras']);
const plain=value=>value!==null&&typeof value==='object'&&!Array.isArray(value)&&Object.getPrototypeOf(value)===Object.prototype;
export function quoteCart(input){
 if(!plain(input)||Object.keys(input).some(k=>!['mode','lines'].includes(k)))throw Error('Invalid cart');
 const {mode,lines}=input;
 if(!['pickup','delivery'].includes(mode)||!Array.isArray(lines)||lines.length<1||lines.length>50)throw Error('Invalid cart');
 const merged=new Map();
 for(const line of lines){
  if(!plain(line)||Object.keys(line).some(k=>!allowedKeys.has(k)))throw Error('Invalid cart line');
  const {id,quantity,variant,meal='single',extras=[]}=line;
  if(!Number.isSafeInteger(id)||!Number.isSafeInteger(quantity)||quantity<1||quantity>20||!(variant===undefined||typeof variant==='string'&&variant.length<=128)||!['single','trio','combo'].includes(meal))throw Error('Invalid cart line');
  const item=catalogueById.get(id);
  if(!item||phoneOnly.has(id)||item.category==='Bol Choix du Chef'||item.category==='EXTRA')throw Error('Item not eligible for standalone online quote');
  if(!Array.isArray(extras)||extras.length>1)throw Error('Unapproved extras');
  const normalizedExtras=extras.map(normalizePizzaExtra);
  if(extras.length&&(item.category!=='Pizza'||meal!=='single'||!['8"','10"','12"','14"'].includes(variant)))throw Error('Extra incompatible with product');
  const extraCents=normalizedExtras.length?quote(typeof normalizedExtras[0]==='number'?normalizedExtras[0]:normalizedExtras[0].id,mode,variant):0;
  const unitCents=quoteMeal(id,mode,variant,meal)+extraCents;
  const key=JSON.stringify([id,variant??null,meal,normalizedExtras]);
  const count=(merged.get(key)?.quantity??0)+quantity;
  if(count>20)throw Error('Quantity limit');
  merged.set(key,{id,quantity:count,variant:variant??null,meal,unitCents,lineCents:unitCents*count,...(extras.length?{extras:normalizedExtras,extraCents}:{})});
 }
 const priced=[...merged.values()];
 const quantity=priced.reduce((sum,line)=>sum+line.quantity,0);
 if(quantity>100)throw Error('Cart quantity limit');
 const subtotalCents=priced.reduce((sum,line)=>sum+line.lineCents,0);
 if(!Number.isSafeInteger(subtotalCents))throw Error('Invalid total');
 return {currency:'CAD',mode,lines:priced,subtotalCents,checkoutAvailable:false,taxesIncluded:false,deliveryFeesIncluded:false};
}
