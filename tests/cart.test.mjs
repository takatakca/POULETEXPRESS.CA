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
