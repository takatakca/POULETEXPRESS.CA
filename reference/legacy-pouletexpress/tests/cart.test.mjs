import {test} from 'node:test';
import assert from 'node:assert/strict';
import {quoteCart} from '../src/cart.mjs';
const cart=(lines,mode='pickup')=>quoteCart({mode,lines});
test('server calculates integer cents and merges equivalent lines',()=>{
 const result=cart([{id:1,quantity:1},{id:1,quantity:2},{id:68,quantity:1,meal:'trio'}]);
 assert.equal(result.subtotalCents,6437);
 assert.equal(result.lines.length,2);
 assert.equal(result.lines[0].quantity,3);
 assert.equal(result.lines[0].unitCents,1609);
 assert.equal(result.lines[1].unitCents,1610);
 assert.equal(result.checkoutAvailable,false);
 assert.equal(result.taxesIncluded,false);
 assert.equal(result.deliveryFeesIncluded,false);
 assert.equal(cart([{id:1,quantity:1}],'delivery').subtotalCents,1679);
 assert.equal(cart([{id:113,quantity:1,variant:'Duo (2)'}],'delivery').subtotalCents,2519);
});
test('rejects client prices, invalid formats, ineligible items and unapproved extras',()=>{
 for(const line of [{id:1,quantity:1,price:1},{id:1,quantity:1,unitCents:1},{id:1,quantity:1,variant:'invented'},{id:113,quantity:1},{id:113,quantity:1,variant:'Duo (2)',meal:'combo'},{id:65,quantity:1},{id:66,quantity:1},{id:67,quantity:1},{id:196,quantity:1},{id:197,quantity:1},{id:198,quantity:1},{id:195,quantity:1},{id:999,quantity:1},{id:1,quantity:0},{id:1,quantity:1.5},{id:1,quantity:21},{id:'1',quantity:1}])assert.throws(()=>cart([line]));
 assert.throws(()=>cart([{id:1,quantity:11},{id:1,quantity:10}]));
 assert.throws(()=>cart([]));
 assert.throws(()=>cart([{id:1,quantity:1}],'unknown'));
 assert.throws(()=>quoteCart({mode:'pickup',lines:[{id:1,quantity:1}],subtotalCents:1}));
});

test('extra cheese must belong to a single pizza of the same size',()=>{
 const result=cart([{id:30,variant:'10"',quantity:2,extras:[192]},{id:30,variant:'10"',quantity:1}],'delivery');
 assert.equal(result.lines.length,2);
 assert.equal(result.lines[0].extraCents,599);
 assert.equal(result.lines[0].unitCents,2278);
 assert.equal(result.lines[0].lineCents,4556);
 assert.equal(result.subtotalCents,6235);
 assert.deepEqual(result.lines[0].extras,[192]);
 assert.equal(cart([{id:30,variant:'10"',quantity:1,extras:[192]}]).subtotalCents,2183);
 for(const line of [{id:1,quantity:1,extras:[192]},{id:30,quantity:1,extras:[192]},{id:30,variant:'10"',quantity:1,extras:[192,192]},{id:30,variant:'10"',quantity:1,extras:[193]},{id:30,variant:'10"',quantity:1,extras:[195]},{id:30,variant:'10"',quantity:1,extras:[{id:192,price:1}]},{id:192,variant:'10"',quantity:1}])assert.throws(()=>cart([line]));
});

test('one explicit catalogue topping or meat is priced by parent pizza size',()=>{
 const line={id:30,variant:'10"',quantity:1};
 const tomato={id:193,choice:'tomato'},bacon={id:194,choice:'bacon'};
 assert.equal(cart([{...line,extras:[tomato]}],'pickup').subtotalCents,1954);
 assert.equal(cart([{...line,extras:[tomato]}],'delivery').subtotalCents,2039);
 assert.equal(cart([{...line,extras:[bacon]}],'delivery').subtotalCents,2278);
 const result=cart([{...line,extras:[tomato]},{...line,extras:[{choice:'tomato',id:193}]},{...line,extras:[{id:193,choice:'onion'}]},{...line,extras:[bacon]}]);
 assert.equal(result.lines.length,3);assert.equal(result.lines[0].quantity,2);
 for(const extras of [[193],[{id:193,choice:'bacon'}],[{id:194,choice:'tomato'}],[{id:193,choice:'tomato',price:1}],[tomato,bacon],[{id:193,choice:'unknown'}]])assert.throws(()=>cart([{...line,extras}]));
 assert.throws(()=>cart([{id:1,quantity:1,extras:[tomato]}]));
 assert.throws(()=>cart([{id:193,variant:'10"',quantity:1}]));
});

test('documented nonpizza extras only attach to compatible single meals',()=>{
 const cases=[
  [{id:5,quantity:1,extras:[185]},403,420],
  [{id:5,quantity:1,extras:[187]},173,180],
  [{id:131,variant:'Petite',quantity:1,extras:[188]},321,335],
  [{id:131,variant:'Large',quantity:1,extras:[{id:190,choice:'chicken'}]},403,420],
  [{id:97,quantity:1,extras:[{id:191,choice:'bbq'}]},115,120]
 ];
 for(const [line,pickup,delivery] of cases){
  assert.equal(cart([line]).lines[0].extraCents,pickup);
  assert.equal(cart([line],'delivery').lines[0].extraCents,delivery);
 }
 for(const line of [
  {id:1,quantity:1,extras:[185]},
  {id:5,quantity:1,extras:[188]},
  {id:97,quantity:1,meal:'combo',extras:[{id:191,choice:'bbq'}]},
  {id:97,quantity:1,extras:[{id:190,choice:'chicken'}]},
  {id:131,variant:'Petite',quantity:1,extras:[{id:190,choice:'unknown'}]},
  {id:97,quantity:1,extras:[191]},
  {id:5,quantity:1,extras:[185,187]},
  ...[186,189,195].map(id=>({id:5,quantity:1,extras:[id]}))
 ])assert.throws(()=>cart([line]));
});

test('extra wing is restricted to explicit wing meals, not ambiguous chicken choices',()=>{
 for(const id of [10,13]){
  assert.equal(cart([{id,quantity:1,extras:[186]}]).lines[0].extraCents,173);
  assert.equal(cart([{id,quantity:1,extras:[186]}],'delivery').lines[0].extraCents,180);
 }
 for(const id of [1,2,3,4,5,53,54,55,56,186])assert.throws(()=>cart([{id,quantity:1,extras:[186]}]));
});

test('chicken sauce options match the v3 import and use master catalogue prices',()=>{
 for(const id of [1,2,3,4,5,6,7,8])for(const choice of ['bbq','hot','sweet-sour','honey-mustard','garlic-honey']){
  const line={id,quantity:1,extras:[{id:189,choice}]};
  assert.equal(cart([line]).lines[0].extraCents,173);
  assert.equal(cart([line],'delivery').lines[0].extraCents,180);
 }
 for(const line of [{id:97,quantity:1,extras:[{id:189,choice:'bbq'}]},{id:1,quantity:1,extras:[{id:189,choice:'unknown'}]},{id:1,quantity:1,extras:[189]},{id:189,quantity:1},{id:1,quantity:1,extras:[{id:189,choice:'bbq',price:1}]},{id:1,quantity:1,extras:[{id:189,choice:'bbq'},{id:189,choice:'hot'}]}])assert.throws(()=>cart([line]));
});
