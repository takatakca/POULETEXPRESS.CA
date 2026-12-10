import { readFileSync } from "node:fs";
const catalogue = JSON.parse(
  readFileSync(new URL("../data/catalogue-v3.json", import.meta.url), "utf8"),
);
export const items = Object.freeze(catalogue.items.map(Object.freeze));
export function priceCents(base, mode) {
  if (!/^\d+,\d{2} \$$/.test(base)) throw new Error("Prix source invalide");
  if (!["pickup", "delivery"].includes(mode)) throw new Error("Mode invalide");
  const cents = Number(base.replace(/[^0-9]/g, ""));
  return Math.floor((cents * (mode === "pickup" ? 115 : 120) + 50) / 100);
}
export function variantsFor(item) {
  if (!item.formats) return [];
  const options = item.formats.split(" · ").map((entry) => {
    const match = /^(.+?) : (\d+,\d{2} \$) → (\d+,\d{2} \$)$/.exec(entry);
    if (!match) throw new Error("Format source invalide");
    return Object.freeze({ label: match[1], base: match[2] });
  });
  if ([192, 193, 194].includes(item.id))
    options.unshift(Object.freeze({ label: '8"', base: item.base }));
  if ([113, 114, 115, 116, 117, 118, 119, 128].includes(item.id))
    options.unshift(Object.freeze({ label: "Seul", base: item.base }));
  const baseLabels = {
    30: '8"',
    31: '8"',
    32: '8"',
    33: '8"',
    34: '8"',
    35: '8"',
    36: '8"',
    37: '8"',
    38: '8"',
    39: '8"',
    40: '8"',
    84: "Petit",
    85: "Mini",
    86: "Mini",
    87: "Mini",
    88: "Mini",
    89: "Mini",
    91: "Mini",
    92: "Mini",
    93: "Mini",
    94: "Petit",
    95: "Petit",
    96: "Mini",
    98: "Petit",
    129: "Seul",
    130: "Seul",
    131: "Petite",
    132: "Petite",
    133: "Petite",
    134: "Petite",
    135: "Petite",
    136: "Petite",
    137: "Petite",
    138: "Petite",
    141: "1 taco",
    146: "1 taco",
    147: "1 taco",
    148: "1 taco",
    175: "Petit",
  };
  if (baseLabels[item.id])
    options.unshift(Object.freeze({ label: baseLabels[item.id], base: item.base }));
  return options;
}
export function quote(id, mode, variant) {
  const item = items.find((p) => p.id === id);
  if (!item) throw new Error("Produit inconnu");
  if (item.category === "Bol Choix du Chef")
    throw new Error("Promotion Bol à réconcilier avant vente");
  const options = variantsFor(item);
  if (options.length) {
    const selected = options.find((v) => v.label === variant);
    if (!selected) throw new Error("Format explicite obligatoire");
    return priceCents(selected.base, mode);
  }
  if (variant != null) throw new Error("Format inconnu");
  return priceCents(item.base, mode);
}
export function assertPublicationReady() {
  if (catalogue.publicationReady !== true) throw new Error("Catalogue non validé pour vente LIVE");
}

export function quoteMeal(id, mode, variant, meal = "single") {
  if (!["single", "trio", "combo"].includes(meal)) throw new Error("Option inconnue");
  if (meal === "single") return quote(id, mode, variant);
  const eligible =
    (id >= 68 && id <= 83) ||
    [
      97, 99, 102, 103, 104, 105, 106, 107, 108, 109, 111, 112, 113, 114, 115, 116, 117, 118, 119,
      128, 129, 130,
    ].includes(id);
  if (!eligible) throw new Error("Option non admissible");
  const item = items.find((p) => p.id === id);
  if (item.formats ? variant !== "Seul" : variant != null)
    throw new Error("Option réservée à la portion seule");
  quote(id, mode, variant);
  const base = Number(item.base.replace(/\D/g, "")) + (meal === "trio" ? 500 : 700);
  return priceCents(
    Math.floor(base / 100) + "," + String(base % 100).padStart(2, "0") + " $",
    mode,
  );
}

// Le calendrier du 25 octobre confirme -50 % en ligne, sans préciser l'assiette du rabais.
// Aucun prix promotionnel ni achat ne doit être activé avant validation de cette assiette.
export function bowlRegularQuote(id, channel) {
  const item = items.find((p) => p.id === id && p.category === "Bol Choix du Chef");
  if (!item) throw new Error("Bol inconnu");
  if (channel === "pickup" || channel === "delivery") return priceCents(item.base, channel);
  const cents = Number(item.base.replace(/\D/g, ""));
  if (channel === "counter") return cents;
  if (channel === "doordash" || channel === "uber") return Math.floor((cents * 140 + 50) / 100);
  throw new Error("Canal inconnu");
}
export const bowlPromotion = Object.freeze({
  percent: 50,
  channels: Object.freeze(["pickup", "delivery"]),
  active: false,
  reason: "Assiette du rabais et conditions de publication non confirmées",
});
