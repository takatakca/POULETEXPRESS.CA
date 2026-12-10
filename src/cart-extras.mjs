import {normalizePizzaExtra,pizzaExtraChoices} from './pizza-extras.mjs';
const plainLabels={185:['Pilon extra','Extra drumstick','Muslo extra'],186:['Aile extra','Extra chicken wing','Alita extra'],187:['Salade de choux extra','Extra coleslaw','Ensalada de col extra'],188:['Feta extra','Extra feta','Feta extra']};
const groups={
 189:[['bbq','BBQ','BBQ','BBQ'],['hot','Piquante','Hot','Picante'],['sweet-sour','Aigre-douce','Sweet and sour','Agridulce'],['honey-mustard','Moutarde miel','Honey mustard','Mostaza con miel'],['garlic-honey','Ail et miel','Garlic and honey','Ajo y miel']],
 190:[['steak','Steak','Steak','Bistec'],['chicken','Poulet','Chicken','Pollo'],['shawarma','Shawarma','Shawarma','Shawarma'],['shish-taouk','Shish taouk','Shish taouk','Shish taouk'],['gyros','Gyros','Gyros','Gyros']],
 191:[['bbq','BBQ','BBQ','BBQ'],['hot','Piquante','Hot','Picante'],['sweet-sour','Aigre-douce','Sweet and sour','Agridulce'],['honey-mustard','Moutarde miel','Honey mustard','Mostaza con miel'],['garlic-honey','Ail et miel','Garlic and honey','Ajo y miel']]
};
const burgerIds=new Set([97,99,102,103,104,105,106,107,108,109,111,112]);
export function normalizeCartExtra(extra){
 if(typeof extra==='number'&&Object.hasOwn(plainLabels,extra))return extra;
 if(extra&&typeof extra==='object'&&!Array.isArray(extra)&&[189,190,191].includes(extra.id)){
  if(Object.getPrototypeOf(extra)!==Object.prototype||Object.keys(extra).length!==2||!Object.hasOwn(extra,'id')||!Object.hasOwn(extra,'choice')||!groups[extra.id].some(row=>row[0]===extra.choice))throw Error('Unapproved extra choice');
  return {id:extra.id,choice:extra.choice};
 }
 return normalizePizzaExtra(extra);
}
export function extraVariantFor(extra,item,meal,variant){
 const id=typeof extra==='number'?extra:extra.id;
 if(meal!=='single')throw Error('Extra incompatible with meal');
 if([192,193,194].includes(id)){
  if(item.category!=='Pizza'||!['8"','10"','12"','14"'].includes(variant))throw Error('Extra incompatible with pizza');
  return variant;
 }
 if(id===186&&[10,13].includes(item.id))return undefined;
 if(id===189&&[1,2,3,4,5,6,7,8].includes(item.id))return undefined;
 if([185,187].includes(id)&&item.category==='Poulet frit')return undefined;
 if([188,190].includes(id)&&item.category==='Salades')return undefined;
 if(id===191&&burgerIds.has(item.id))return undefined;
 throw Error('Extra incompatible with product');
}
export function cartExtraChoices(locale){
 const index={fr:0,en:1,es:2}[locale]??0;
 return [...Object.entries(plainLabels).map(([id,labels])=>({extra:Number(id),label:labels[index]})),...Object.entries(groups).flatMap(([id,rows])=>rows.map(row=>({extra:{id:Number(id),choice:row[0]},label:row[index+1]}))),...pizzaExtraChoices(locale)];
}
export function extraLabelKey(extra){return typeof extra==='number'?String(extra):extra.id+':'+extra.choice;}
