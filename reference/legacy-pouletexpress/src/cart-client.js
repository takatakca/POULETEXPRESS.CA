(()=>{
 const panel=document.getElementById('cart-panel');
 if(!panel)return;
 const copy=JSON.parse(panel.dataset.copy),mode=panel.dataset.mode;
 const list=document.getElementById('cart-lines'),status=document.getElementById('cart-status');
 const entries=new Map();let revision=0;
 const money=cents=>new Intl.NumberFormat(document.documentElement.lang+'-CA',{style:'currency',currency:'CAD'}).format(cents/100);
 const render=()=>{
  list.replaceChildren();
  for(const [key,entry] of entries){
   const li=document.createElement('li'),label=document.createElement('span'),quantity=document.createElement('input'),remove=document.createElement('button');
   label.textContent=[entry.name,entry.line.variant,copy[entry.line.meal],entry.line.extras?.[0]===192?copy.extraCheese:copy.extraLabels?.[typeof entry.line.extras?.[0]==='number'?String(entry.line.extras[0]):entry.line.extras?.[0]?.id+':'+entry.line.extras?.[0]?.choice]].filter(Boolean).join(' · ')+' ';
   quantity.type='number';quantity.min='1';quantity.max='20';quantity.step='1';quantity.value=entry.line.quantity;
   quantity.setAttribute('aria-label',copy.quantity+' — '+label.textContent);
   quantity.addEventListener('change',()=>{const n=Number(quantity.value);if(!Number.isInteger(n)||n<1||n>20){quantity.value=entry.line.quantity;return;}entry.line.quantity=n;refresh();});
   remove.type='button';remove.textContent=copy.remove;remove.setAttribute('aria-label',copy.remove+' — '+label.textContent);
   remove.addEventListener('click',()=>{entries.delete(key);render();refresh();});
   li.append(label,quantity,remove);list.append(li);
  }
 };
 async function refresh(){
  const current=++revision;
  if(!entries.size){status.textContent=copy.empty;return;}
  status.textContent=copy.pending;
  try{
   const res=await fetch('/api/cart/quote',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({mode,lines:[...entries.values()].map(e=>e.line)})});
   if(!res.ok)throw Error('quote failed');
   const result=await res.json();
   if(current!==revision)return;
   if(result.checkoutAvailable!==false||!Number.isSafeInteger(result.subtotalCents))throw Error('invalid quote');
   status.textContent=copy.subtotal+' : '+money(result.subtotalCents);
  }catch{if(current===revision)status.textContent=copy.error;}
 }
 for(const control of document.querySelectorAll('.cart-control')){
  control.hidden=false;
  control.querySelector('[data-cart-add]').addEventListener('click',()=>{
   const line=JSON.parse(control.querySelector('select').value);
   const key=JSON.stringify([line.id,line.variant??null,line.meal,line.extras??[]]);
   const entry=entries.get(key);
   if(entry&&entry.line.quantity>=20||!entry&&entries.size>=50){status.textContent=copy.error;return;}
   if(entry)entry.line.quantity++;else entries.set(key,{name:control.dataset.productName,line});
   render();refresh();
  });
 }
 document.getElementById('cart-clear').addEventListener('click',()=>{entries.clear();render();refresh();});
 panel.hidden=false;
})();
