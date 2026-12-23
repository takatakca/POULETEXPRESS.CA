import {test} from 'node:test';
import assert from 'node:assert/strict';
import {prepareOrderDraft,assertOrderActivation} from '../src/order-draft.mjs';
test('draft is nontransactional and fingerprint canonicalizes equivalent baskets',()=>{
 const a={id:1,quantity:1},b={id:30,variant:'10"',quantity:1,extras:[{id:193,choice:'tomato'}]};
 const draft=prepareOrderDraft({mode:'delivery',lines:[a,b,a]});
 assert.equal(draft.state,'draft');
 assert.equal(draft.orderAvailable,false);
 assert.equal(draft.quote.checkoutAvailable,false);
 assert.match(draft.quoteFingerprint,/^[a-f0-9]{64}$/);
 assert.equal(draft.quoteFingerprint,prepareOrderDraft({mode:'delivery',lines:[b,{...a,quantity:2}]}).quoteFingerprint);
 assert.notEqual(draft.quoteFingerprint,prepareOrderDraft({mode:'pickup',lines:[a,b,a]}).quoteFingerprint);
 assert.notEqual(draft.quoteFingerprint,prepareOrderDraft({mode:'delivery',lines:[a,b]}).quoteFingerprint);
 assert.throws(()=>prepareOrderDraft({mode:'delivery',lines:[{...a,unitCents:1}]}));
 assert.throws(()=>assertOrderActivation());
});
