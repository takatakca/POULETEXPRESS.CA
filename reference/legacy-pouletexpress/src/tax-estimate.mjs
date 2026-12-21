// Internal arithmetic only: caller must establish taxable base from trusted fiscal rules.
// Revenu Québec, calcul en deux étapes: TPS 5%, TVQ 9.975%, each on sale price.
// No fiscal classification, invoice, merchant configuration or checkout activation.
export function estimateQuebecTaxes({taxableCents,zeroRatedCents=0}={}){
 for(const n of [taxableCents,zeroRatedCents])if(!Number.isSafeInteger(n)||n<0)throw Error('Invalid tax base');
 const taxable=BigInt(taxableCents),zero=BigInt(zeroRatedCents);
 const gst=(taxable*5n+50n)/100n;
 const qst=(taxable*9975n+50000n)/100000n;
 const total=taxable+zero+gst+qst;
 if(total>BigInt(Number.MAX_SAFE_INTEGER))throw Error('Invalid total');
 return {currency:'CAD',taxableCents,zeroRatedCents,gstCents:Number(gst),qstCents:Number(qst),totalCents:Number(total),checkoutAvailable:false};
}
