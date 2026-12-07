import { readFileSync } from 'node:fs';
const catalogue = JSON.parse(readFileSync(new URL('../data/catalogue-v3.json', import.meta.url), 'utf8'));
export const items = Object.freeze(catalogue.items.map(Object.freeze));
export function priceCents(base, mode) {
  if (!/^\d+,\d{2} \$$/.test(base)) throw new Error('Prix source invalide');
  if (!['pickup','delivery'].includes(mode)) throw new Error('Mode invalide');
  const cents = Number(base.replace(/[^0-9]/g,''));
  return Math.floor((cents * (mode === 'pickup' ? 115 : 120) + 50) / 100);
}
export function variantsFor(item) {
  if (!item.formats) return [];
  const options = item.formats.split(' · ').map(entry => {
    const match = /^(.+?) : (\d+,\d{2} \$) → (\d+,\d{2} \$)$/.exec(entry);
    if (!match) throw new Error('Format source invalide');
    return Object.freeze({ label: match[1], base: match[2] });
  });
  if ([192,193,194].includes(item.id)) options.unshift(Object.freeze({label:'8"',base:item.base}));
  if ([113,114,115,116,117,118,119,128].includes(item.id)) options.unshift(Object.freeze({label:'Seul',base:item.base}));
  return options;
}
export function quote(id, mode, variant) {
  const item = items.find(p => p.id === id);
  if (!item) throw new Error('Produit inconnu');
  if (item.category === 'Bol Choix du Chef') throw new Error('Promotion Bol à réconcilier avant vente');
  const options = variantsFor(item);
  if (options.length) {
    const selected = options.find(v => v.label === variant);
    if (!selected) throw new Error('Format explicite obligatoire');
    return priceCents(selected.base, mode);
  }
  if (variant != null) throw new Error('Format inconnu');
  return priceCents(item.base, mode);
}
export function assertPublicationReady() {
  if (catalogue.publicationReady !== true) throw new Error('Catalogue non validé pour vente LIVE');
}
