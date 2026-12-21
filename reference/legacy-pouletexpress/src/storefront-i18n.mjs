export const locales = ['fr','en','es'];
export const messages = {
 fr:{pending:'Catalogue en préparation — commandes indisponibles.',price:'Prix à confirmer',help:'Besoin d’aide ?',privacy:'Confidentialité',signup:'Inscription bientôt disponible',language:'Langue'},
 en:{pending:'Catalogue in preparation — ordering unavailable.',price:'Price to be confirmed',help:'Need help?',privacy:'Privacy',signup:'Registration coming soon',language:'Language'},
 es:{pending:'Catálogo en preparación — pedidos no disponibles.',price:'Precio por confirmar',help:'¿Necesitas ayuda?',privacy:'Privacidad',signup:'Registro próximamente disponible',language:'Idioma'}
};
export function resolveLocale(value){const key=String(value||'').toLowerCase().split('-')[0];return locales.includes(key)?key:'fr';}

const languageRange = /^([a-z]{1,8})(?:-[a-z0-9]{1,8})*(?:\s*;\s*q\s*=\s*(0(?:\.[0-9]{0,3})?|1(?:\.0{0,3})?))?$/i;

export function preferredLocale(header = '') {
  let preferred;
  let bestWeight = 0;
  for (const range of header.split(',')) {
    const match = range.trim().match(languageRange);
    if (!match) continue;
    const locale = match[1].toLowerCase();
    const weight = Number(match[2] ?? 1);
    if (!locales.includes(locale) || weight <= bestWeight) continue;
    preferred = locale;
    bestWeight = weight;
  }
  return preferred;
}
