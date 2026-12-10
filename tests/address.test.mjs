import {test} from 'node:test';
import assert from 'node:assert/strict';
import {validateDeliveryAddress} from '../src/address.mjs';
const fixture={street:'123 rue Exemple',city:'Montréal',province:'QC',postalCode:'h2x 1a1',country:'CA'};
test('valid Quebec syntax never claims deliverability',()=>{
 assert.deepEqual(validateDeliveryAddress(fixture),{formatValid:true,addressVerified:false,serviceability:'unverified',checkoutAvailable:false});
 assert.equal(validateDeliveryAddress({...fixture,unit:'4B'}).formatValid,true);
});
test('rejects unsupported countries, provinces, postal codes and unexpected fields',()=>{
 for(const change of [{province:'ON'},{country:'US'},{postalCode:'M5V 1A1'},{postalCode:'H2D 1A1'},{postalCode:'H2X 1O1'},{street:''},{city:' '},{unit:5},{street:'x'.repeat(161)},{verified:true},{latitude:45}])assert.throws(()=>validateDeliveryAddress({...fixture,...change}));
 assert.throws(()=>validateDeliveryAddress(null));
});
