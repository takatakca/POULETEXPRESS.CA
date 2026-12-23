# Poulet Poulet (POULETEXPRESS.CA)

Clone exact de [pppmtl](https://github.com/takatakca/pppmtl) à
`a3fbf33ece369690876ec3c7f129208b0a2b6404` (ordre de Matt, 2026-12-14), sauf logo/textes de la marque
(marque par défaut `pouletpoulet`) + les 72 emplacements en centres
d'achat (67 affichés, 5 à venir). Recette prouvée BMBD : arbre app
`src/ public/ scripts/ db/` + configs racine + `Dockerfile` Coolify.
Détails : `docs/CLONE-72-2026-12-14.md`, `BRAND.md`.

Canonique : (450) 999-4999, livraison 5,00 $.

## Références de la branche principale à préserver lors de l’intégration

- [Architecture du site](https://github.com/takatakca/POULETEXPRESS.CA/blob/e38a9a66ba82ccc9659c5133cc070f5d2a20abf0/docs/CLONE-PPP-POULET-EXPRESS.md)
- [Blocages propriétaire et publication](https://github.com/takatakca/POULETEXPRESS.CA/blob/e38a9a66ba82ccc9659c5133cc070f5d2a20abf0/docs/BLOCAGES-MATT.md)

- État vérifié, conflits et blocages : [docs/ETAT-VERIFIE-2026-12-05.md](docs/ETAT-VERIFIE-2026-12-05.md)
- Calendrier de contenu janvier 2027 : [contenu/2027-01-calendrier.md](contenu/2027-01-calendrier.md) — validation : `python3 -I scripts/valider_calendrier.py contenu/2027-01-calendrier.md`
- Site web (clone rebrandé de pppmtl.com, TanStack Start) : [docs/CLONE-PPP-POULET-EXPRESS.md](docs/CLONE-PPP-POULET-EXPRESS.md) · blocages à jour : [docs/BLOCAGES-MATT.md](docs/BLOCAGES-MATT.md)
- Moteur de catalogue v3 (Node, `src/catalogue.mjs`, `data/catalogue-v3.json`) : voir les relevés `docs/RELEVE-*.md`.

Commandes du site : `bun install` · `npx vitest run` · `npx tsc --noEmit` · `NITRO_PRESET=node-server npx vite build`. — Taktak
