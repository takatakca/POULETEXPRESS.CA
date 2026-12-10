import {resolveLocale} from './storefront-i18n.mjs';
const copy={
 fr:{title:'Inscription client',body:'Les inscriptions seront disponibles prochainement.',close:'Fermer'},
 en:{title:'Customer registration',body:'Registration will be available soon.',close:'Close'},
 es:{title:'Registro de clientes',body:'El registro estará disponible próximamente.',close:'Cerrar'}
};
export function signupInvitation({language='fr',recognized=false}={}){
 if(recognized)return '';
 const m=copy[resolveLocale(language)];
 return '<dialog open class="signup" aria-labelledby="signup-title"><h2 id="signup-title">'+m.title+'</h2><p>'+m.body+'</p><form method="dialog"><button>'+m.close+'</button></form></dialog>';
}
export const newCustomerOffer=Object.freeze({amount:null,active:false});
