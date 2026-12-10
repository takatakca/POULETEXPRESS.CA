import {pizzaExtraChoices} from './pizza-extras.mjs';
import {quoteCart} from './cart.mjs';
import {variantsFor} from './catalogue.mjs';
const escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const copy={
 fr:{extraCheese:'Extra fromage',cart:'Panier — estimation',add:'Ajouter au panier',format:'Format et option',quantity:'Quantité',remove:'Retirer',clear:'Vider',empty:'Panier vide',subtotal:'Sous-total estimé',pending:'Calcul en cours…',error:'Impossible de calculer le panier. Vérifiez les quantités.',single:'Seul',trio:'Trio',combo:'Combo',notice:'Taxes et frais de livraison non inclus. Disponibilité non confirmée. Commande et paiement désactivés.',session:'Le panier est réinitialisé si vous changez de langue, de mode ou rechargez la page.'},
 en:{extraCheese:'Extra cheese',cart:'Cart — estimate',add:'Add to cart',format:'Size and option',quantity:'Quantity',remove:'Remove',clear:'Clear',empty:'Cart is empty',subtotal:'Estimated subtotal',pending:'Calculating…',error:'Unable to calculate cart. Check quantities.',single:'Single',trio:'Trio',combo:'Combo',notice:'Taxes and delivery fees excluded. Availability not confirmed. Ordering and payment disabled.',session:'The cart resets when you change language, order method or reload the page.'},
 es:{extraCheese:'Queso extra',cart:'Carrito — estimación',add:'Añadir al carrito',format:'Tamaño y opción',quantity:'Cantidad',remove:'Eliminar',clear:'Vaciar',empty:'Carrito vacío',subtotal:'Subtotal estimado',pending:'Calculando…',error:'No se pudo calcular el carrito. Revise las cantidades.',single:'Solo',trio:'Trío',combo:'Combo',notice:'No incluye impuestos ni gastos de entrega. Disponibilidad no confirmada. Pedidos y pagos desactivados.',session:'El carrito se reinicia al cambiar de idioma, modalidad o recargar la página.'}
};
export function renderCartPanel(locale,mode){
 const m={...copy[locale],extraLabels:Object.fromEntries(pizzaExtraChoices(locale).map(({extra,label})=>[extra.choice,label]))};
 return '<section id="cart-panel" aria-labelledby="cart-title" data-mode="'+escape(mode)+'" data-copy="'+escape(JSON.stringify(m))+'" hidden><h2 id="cart-title">'+escape(m.cart)+'</h2><p>'+escape(m.notice)+'</p><p>'+escape(m.session)+'</p><ul id="cart-lines"></ul><p id="cart-status" role="status" aria-live="polite">'+escape(m.empty)+'</p><button type="button" id="cart-clear">'+escape(m.clear)+'</button></section>';
}
export function renderCartControl(item,name,locale,mode){
 const m=copy[locale],variants=variantsFor(item);
 const options=[];
 for(const variant of variants.length?variants.map(v=>v.label):[undefined])for(const meal of ['single','trio','combo']){
  const line={id:item.id,quantity:1,meal,...(variant===undefined?{}:{variant})};
  try{quoteCart({mode,lines:[line]});}catch{continue;}
  options.push('<option value="'+escape(JSON.stringify(line))+'">'+escape([variant,m[meal]].filter(Boolean).join(' · '))+'</option>');
  if(item.category==='Pizza'&&meal==='single'){
   const withCheese={...line,extras:[192]};
   try{
    quoteCart({mode,lines:[withCheese]});
    options.push('<option value="'+escape(JSON.stringify(withCheese))+'">'+escape([variant,m[meal],m.extraCheese].filter(Boolean).join(' · '))+'</option>');
   }catch{}
   for(const {extra,label} of pizzaExtraChoices(locale)){
    const selected={...line,extras:[extra]};
    try{
     quoteCart({mode,lines:[selected]});
     options.push('<option value="'+escape(JSON.stringify(selected))+'">'+escape([variant,m[meal],label].filter(Boolean).join(' · '))+'</option>');
    }catch{}
   }
  }
 }
 if(!options.length)return '';
 return '<div class="cart-control" hidden data-product-name="'+escape(name)+'"><label>'+escape(m.format)+' <select aria-label="'+escape(name+' — '+m.format)+'">'+options.join('')+'</select></label> <button type="button" data-cart-add aria-label="'+escape(m.add+' — '+name)+'">'+escape(m.add)+'</button></div>';
}
