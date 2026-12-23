const fields=new Set(['street','unit','city','province','postalCode','country']);
const required=(value,max)=>typeof value==='string'&&value.trim().length>0&&value.length<=max&&!/[\u0000-\u001f\u007f]/u.test(value);
export function validateDeliveryAddress(input){
 if(input===null||typeof input!=='object'||Array.isArray(input)||Object.getPrototypeOf(input)!==Object.prototype||Object.keys(input).some(k=>!fields.has(k)))throw Error('Invalid address');
 if(!required(input.street,160)||!required(input.city,100)||!required(input.postalCode,12)||input.province!=='QC'||input.country!=='CA'||!(input.unit===undefined||input.unit===''||required(input.unit,30)))throw Error('Invalid address');
 const postalCode=input.postalCode.trim().toUpperCase().replace(/ /g,'');
 if(!/^[GHJ][0-9][ABCEGHJ-NPRSTV-Z][0-9][ABCEGHJ-NPRSTV-Z][0-9]$/.test(postalCode))throw Error('Invalid Quebec postal code');
 return {formatValid:true,addressVerified:false,serviceability:'unverified',checkoutAvailable:false};
}
