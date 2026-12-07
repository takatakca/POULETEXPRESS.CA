import { readFileSync } from 'node:fs';
const catalogue = JSON.parse(readFileSync(new URL('../data/catalogue-v3.json', import.meta.url), 'utf8'));
export const items = Object.freeze(catalogue.items.map(Object.freeze));
export function priceCents(base, mode) {
  if (!/^\d+,\d{2} \$$/.test(base)) throw new Error('Prix source invalide');
  if (!['pickup','delivery'].includes(mode)) throw new Error('Mode invalide');
  const cents = Number(base.replace(/[^0-9]/g,''));
  return Math.floor((cents * (mode === 'pickup' ? 115 : 120) + 50) / 100);
}
export function quote(id, mode) {
  const item = items.find(p => p.id === id);
  if (!item) throw new Error('Produit inconnu');
  if (item.formats || item.category === 'Bol Choix du Chef') throw new Error('Variantes ou exception à valider');
  return priceCents(item.base, mode);
}
export function assertPublicationReady() {
  if (catalogue.publicationReady !== true) throw new Error('Catalogue non validé pour vente LIVE');
}
