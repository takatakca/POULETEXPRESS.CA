import {validateDeliveryAddress} from './address.mjs';

// Internal synthetic-policy evaluator only, no real policy or address provider wired.
// Exact approved postal codes, not an inferred radius or partial postal prefix.
export function assessDeliveryCoverage(address,policy){
 validateDeliveryAddress(address);
 const postal=address.postalCode.trim().toUpperCase().replace(/ /g,'');
 const unverified={serviceability:'unverified',addressVerified:false,deliveryFeeCents:null,checkoutAvailable:false};
 if(!policy||policy.approved!==true||typeof policy.reference!=='string'||!policy.reference.trim()||!Array.isArray(policy.zones)||!policy.zones.length)return unverified;
 const found=[];
 for(const zone of policy.zones){
  if(!zone||!['NDG','SAINT_LEONARD'].includes(zone.location)||!Array.isArray(zone.postalCodes)||!zone.postalCodes.length||zone.postalCodes.some(p=>typeof p!=='string'||!/^[GHJ][0-9][ABCEGHJ-NPRSTV-Z][0-9][ABCEGHJ-NPRSTV-Z][0-9]$/.test(p))||!Number.isSafeInteger(zone.feeCents)||zone.feeCents<0)return unverified;
  if(zone.postalCodes.includes(postal))found.push(zone);
 }
 if(found.length!==1)return unverified;
 return {serviceability:'postal-policy-match',addressVerified:false,location:found[0].location,deliveryFeeCents:found[0].feeCents,checkoutAvailable:false};
}
