import {renderCartPanel,renderCartControl} from './cart-ui.mjs';
import {readFileSync} from 'node:fs';
import {signupInvitation} from './customer-ui.mjs';
import {items,variantsFor,quote} from './catalogue.mjs';
import {messages,resolveLocale} from './storefront-i18n.mjs';
const translations=JSON.parse(readFileSync(new URL('../data/catalogue-translations.json',import.meta.url),'utf8'));
const escape = s => String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const money = (n,locale) => new Intl.NumberFormat(locale+'-CA',{style:'currency',currency:'CAD'}).format(n/100);
export function renderStorefront(mode='pickup',language='fr',customerRecognized=false){
 const locale=resolveLocale(language), m=messages[locale];
 if(!['pickup','delivery'].includes(mode)) throw new Error('Canal invalide');
 const channelCopy={fr:['Mode de commande','À emporter','Livraison'],en:['Order method','Pickup','Delivery'],es:['Modalidad de pedido','Para llevar','Entrega']}[locale];
 const channelNav='<nav aria-label="'+escape(channelCopy[0])+'">'+['pickup','delivery'].map((channel,i)=>'<a href="?lang='+locale+'&amp;mode='+channel+'"'+(channel===mode?' aria-current="true"':'')+'>'+escape(channelCopy[i+1])+'</a>').join(' · ')+'</nav>';
 const visibleItems=items.filter(item=>item.category!=='Bol Choix du Chef');
 const categories=[...new Set(visibleItems.map(item=>item.category))];
 const categoryLabels={en:['Chicken wings or nuggets','Fried chicken','Trios #1–18','Family combos','Pizza','Double pizza','Pizza specials','Promotional menu','Submarine sandwiches','Fries / poutine','Snack bar','Pita / wrap / plate','Salads','Mexican','Spaghetti / lasagna','Desserts','Beverages','Extras','Chef’s choice bowl'],es:['Alitas o nuggets de pollo','Pollo frito','Tríos #1–18','Combos familiares','Pizza','Pizza doble','Promociones de pizza','Menú promocional','Sándwiches submarinos','Papas fritas / poutine','Comida rápida','Pita / wrap / plato','Ensaladas','Mexicano','Espaguetis / lasaña','Postres','Bebidas','Extras','Bol a elección del chef']};
 const skipCopy={fr:'Aller au contenu principal',en:'Skip to main content',es:'Ir al contenido principal'}[locale];
 const categoryTitle={fr:'Catégories du menu',en:'Menu categories',es:'Categorías del menú'}[locale];
 const categoryNav='<nav aria-label="'+escape(categoryTitle)+'"><ul>'+categories.map((category,i)=>'<li><a href="#category-'+i+'">'+escape(categoryLabels[locale]?.[i]??category)+'</a></li>').join('')+'</ul></nav>';
 const cards=categories.map((category,i)=>'<section id="category-'+i+'" aria-labelledby="category-title-'+i+'"><h2 id="category-title-'+i+'">'+escape(categoryLabels[locale]?.[i]??category)+'</h2><div class="category-grid">'+visibleItems.filter(item=>item.category===category).map(item=>{
  const phoneOnly=[65,66,67].includes(item.id);
  const phoneCopy={fr:'À emporter, par téléphone seulement',en:'Pickup by phone only',es:'Solo para llevar por teléfono'}[locale];
  const variants=variantsFor(item);
  const prices=phoneOnly?'<li>'+escape(item.base)+' — <a href="tel:+14509994999">'+escape(phoneCopy)+'</a></li>':(variants.length?variants:[{label:'',base:item.base}]).map(v=>{
   try{return '<li>'+escape(v.label)+' '+escape(money(quote(item.id,mode,v.label||undefined),locale))+'</li>';}
   catch{return '<li>'+escape(m.price)+'</li>';}
  }).join('');
  const localized=translations[item.id]?.[locale];
  return '<article><h3 lang="'+(localized?locale:'fr')+'">'+escape(localized?.name??item.name)+'</h3><p lang="'+(localized?locale:'fr')+'">'+escape(localized?.description??item.description)+'</p><ul>'+prices+'</ul>'+renderCartControl(item,localized?.name??item.name,locale,mode)+'</article>';
 }).join('')+'</div></section>').join('');
 return '<!doctype html><html lang="'+locale+'"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Poulet Express</title><style>body{font:1rem system-ui;margin:1rem}.skip-link{position:absolute;left:1rem;top:1rem;transform:translateY(-200%);padding:.75rem;background:white;color:black;z-index:10}.skip-link:focus{transform:none} .category-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,18rem),1fr));gap:1rem}aside{position:fixed;bottom:max(1rem,env(safe-area-inset-bottom));right:1rem;background:white;color:black;padding:.75rem;border:1px solid #555;border-radius:1rem}body{padding-bottom:5rem}main{padding-bottom:4rem}.signup{position:relative;margin:1rem auto;width:calc(100% - 2rem);box-sizing:border-box;max-width:30rem;padding:.75rem;border:1px solid #aaa;border-radius:.5rem}article{border:1px solid #ccc;padding:1rem;border-radius:.5rem}#cart-panel{border:1px solid #555;padding:1rem;margin:1rem 0;border-radius:.5rem} .cart-control select{max-width:100%}#cart-lines input{width:4rem}#cart-lines li{margin-bottom:.5rem}button,select,input{font:inherit;max-width:100%}</style><a class="skip-link" href="#main-content">'+escape(skipCopy)+'</a><header><h1>Poulet Express</h1><p>'+escape(m.pending)+'</p><nav aria-label="'+escape(m.language)+'"><a href="?lang=fr&amp;mode='+mode+'">FR</a> · <a href="?lang=en&amp;mode='+mode+'">EN</a> · <a href="?lang=es&amp;mode='+mode+'">ES</a></nav>'+channelNav+signupInvitation({language:locale,recognized:customerRecognized})+'<p>NDG · Saint-Léonard</p><a href="tel:+14509994999">450-999-4999</a></header><main id="main-content" tabindex="-1">'+renderCartPanel(locale,mode)+categoryNav+cards+'</main><aside><a href="tel:+14509994999">'+escape(m.help)+'</a></aside><script src="/assets/cart-client.js" defer></script></html>';
}
