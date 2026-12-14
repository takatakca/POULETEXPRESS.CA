import {test} from 'node:test';
import assert from 'node:assert/strict';
import {estimateQuebecTaxes} from '../src/tax-estimate.mjs';
test('separate GST QST calculations round on the taxable subtotal',()=>{
 assert.deepEqual(estimateQuebecTaxes({taxableCents:10000}),{currency:'CAD',taxableCents:10000,zeroRatedCents:0,gstCents:500,qstCents:998,totalCents:11498,checkoutAvailable:false});
 assert.equal(estimateQuebecTaxes({taxableCents:10}).gstCents,1);
 assert.equal(estimateQuebecTaxes({taxableCents:9}).gstCents,0);
 assert.equal(estimateQuebecTaxes({taxableCents:5}).qstCents,0);
 assert.equal(estimateQuebecTaxes({taxableCents:6}).qstCents,1);
 assert.equal(estimateQuebecTaxes({taxableCents:1679}).totalCents,1930);
 assert.deepEqual(estimateQuebecTaxes({taxableCents:0,zeroRatedCents:1000}),{currency:'CAD',taxableCents:0,zeroRatedCents:1000,gstCents:0,qstCents:0,totalCents:1000,checkoutAvailable:false});
 assert.equal(estimateQuebecTaxes({taxableCents:1000,zeroRatedCents:500}).totalCents,1650);
});
test('rejects malformed or overflowing tax bases',()=>{
 for(const taxableCents of [-1,1.2,'100',NaN,Infinity,Number.MAX_SAFE_INTEGER])assert.throws(()=>estimateQuebecTaxes({taxableCents}));
 assert.throws(()=>estimateQuebecTaxes({taxableCents:1,zeroRatedCents:-1}));
});
