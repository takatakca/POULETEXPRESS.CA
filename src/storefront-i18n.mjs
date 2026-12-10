export const locales = ['fr','en','es'];
export const messages = {
 fr:{pending:'Catalogue en préparation — commandes indisponibles.',price:'Prix à confirmer',help:'Besoin d’aide ?',privacy:'Confidentialité',signup:'Inscription bientôt disponible',language:'Langue'},
 en:{pending:'Catalogue in preparation — ordering unavailable.',price:'Price to be confirmed',help:'Need help?',privacy:'Privacy',signup:'Registration coming soon',language:'Language'},
 es:{pending:'Catálogo en preparación — pedidos no disponibles.',price:'Precio por confirmar',help:'¿Necesitas ayuda?',privacy:'Privacidad',signup:'Registro próximamente disponible',language:'Idioma'}
};
export function resolveLocale(value){const key=String(value||'').toLowerCase().split('-')[0];return locales.includes(key)?key:'fr';}
