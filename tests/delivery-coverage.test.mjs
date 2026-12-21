import {test} from 'node:test';
import assert from 'node:assert/strict';
import {assessDeliveryCoverage} from '../src/delivery-coverage.mjs';
const address={street:'1 rue Exemple',city:'Montréal',province:'QC',postalCode:'H2X 1A1',country:'CA'};
// Fictional policy only: no real area or fee implied.
const zone={location:'NDG',postalCodes:['H2X1A1'],feeCents:123};
const policy={approved:true,reference:'synthetic-fixture',zones:[zone]};
test('no real coverage or fee inferred without approved policy',()=>{
 for(const p of [undefined,{}, {...policy,approved:false},{...policy,reference:''},{...policy,zones:[]},{...policy,zones:[{...zone,postalCodes:['H2X']}]},{...policy,zones:[{...zone,location:'HOCHELAGA'}]},{...policy,zones:[{...zone,feeCents:-1}]},{...policy,zones:[zone,{...zone,location:'SAINT_LEONARD'}]}])assert.deepEqual(assessDeliveryCoverage(address,p),{serviceability:'unverified',addressVerified:false,deliveryFeeCents:null,checkoutAvailable:false});
 assert.equal(assessDeliveryCoverage({...address,postalCode:'H2X 1A2'},policy).serviceability,'unverified');
});
test('exact fixture matches still do not verify address or activate checkout',()=>{
 assert.deepEqual(assessDeliveryCoverage(address,policy),{serviceability:'postal-policy-match',addressVerified:false,location:'NDG',deliveryFeeCents:123,checkoutAvailable:false});
 assert.throws(()=>assessDeliveryCoverage({...address,province:'ON'},policy));
});
