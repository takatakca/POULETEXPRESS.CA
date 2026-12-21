import { items, variantsFor, quote } from "./catalogue.mjs";
const escape = (s) =>
  String(s).replace(
    /[&<>"']/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c],
  );
const money = (n) =>
  new Intl.NumberFormat("fr-CA", { style: "currency", currency: "CAD" }).format(n / 100);
export function renderStorefront(mode = "pickup") {
  if (!["pickup", "delivery"].includes(mode)) throw new Error("Canal invalide");
  const cards = items
    .map((item) => {
      const variants = variantsFor(item);
      const prices = (variants.length ? variants : [{ label: "", base: item.base }])
        .map((v) => {
          try {
            return (
              "<li>" +
              escape(v.label) +
              " " +
              escape(money(quote(item.id, mode, v.label || undefined))) +
              "</li>"
            );
          } catch {
            return "<li>Prix à confirmer</li>";
          }
        })
        .join("");
      return (
        "<article><h2>" +
        escape(item.name) +
        "</h2><p>" +
        escape(item.description) +
        "</p><ul>" +
        prices +
        "</ul></article>"
      );
    })
    .join("");
  return (
    '<!doctype html><html lang="fr"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Poulet Express</title><style>body{font:1rem system-ui;margin:1rem}main{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,18rem),1fr));gap:1rem}article{border:1px solid #ccc;padding:1rem;border-radius:.5rem}</style><header><h1>Poulet Express</h1><p>Catalogue en préparation — commandes indisponibles.</p><p>NDG · Saint-Léonard</p><a href="tel:+14509994999">450-999-4999</a></header><main>' +
    cards +
    "</main></html>"
  );
}
