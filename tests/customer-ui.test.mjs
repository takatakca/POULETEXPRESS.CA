import {test} from 'node:test';
import assert from 'node:assert/strict';
import {signupInvitation,newCustomerOffer} from '../src/customer-ui.mjs';
test('invitation localized and no invented offer',()=>{
 for(const [language,title] of [['fr','Inscription client'],['en','Customer registration'],['es','Registro de clientes']]){
 assert.ok(signupInvitation({language}).includes(title));
 assert.equal(signupInvitation({language,recognized:true}),'');
 }
 assert.equal(newCustomerOffer.active,false);assert.equal(newCustomerOffer.amount,null);
});
