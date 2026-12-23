// One extra per portion for estimates only; no merchant modifier mapping.
const groups={
 193:[
 ['tomato','Tomates','Tomatoes','Tomates'],
 ['green-pepper','Poivrons verts','Green peppers','Pimientos verdes'],
 ['green-olive','Olives vertes','Green olives','Aceitunas verdes'],
 ['black-olive','Olives noires','Black olives','Aceitunas negras'],
 ['red-pepper','Poivrons rouges','Red peppers','Pimientos rojos'],
 ['onion','Oignons','Onions','Cebollas'],
 ['mushroom','Champignons','Mushrooms','Champiñones']],
 194:[
 ['taco-meat','Viande tacos','Taco meat','Carne para tacos'],
 ['gyros','Gyros','Gyros','Gyros'],
 ['bacon','Bacon','Bacon','Tocino'],
 ['philly-steak','Philly steak','Philly steak','Bistec Philly'],
 ['chicken','Poulet','Chicken','Pollo'],
 ['pepperoni','Pepperoni','Pepperoni','Pepperoni'],
 ['shawarma','Shawarma','Shawarma','Shawarma'],
 ['shish-taouk','Shish taouk','Shish taouk','Shish taouk']]
};
export function normalizePizzaExtra(extra){
 if(extra===192)return 192;
 if(!extra||typeof extra!=='object'||Array.isArray(extra)||Object.getPrototypeOf(extra)!==Object.prototype||Object.keys(extra).length!==2||!Object.hasOwn(extra,'id')||!Object.hasOwn(extra,'choice')||![193,194].includes(extra.id)||typeof extra.choice!=='string'||!groups[extra.id].some(row=>row[0]===extra.choice))throw Error('Unapproved extra choice');
 return {id:extra.id,choice:extra.choice};
}
export function pizzaExtraChoices(locale){
 const index={fr:1,en:2,es:3}[locale]??1;
 return Object.entries(groups).flatMap(([id,rows])=>rows.map(row=>({extra:{id:Number(id),choice:row[0]},label:row[index]})));
}
