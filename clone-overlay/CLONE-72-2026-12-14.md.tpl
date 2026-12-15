# Clone pppmtl → __BRAND_NAME__ + locations-72 — 2026-12-14

Ordre de Matt (2026-12-14 18:22 EST) : cloner pppmtl dans chaque dépôt de
marque, même exact sauf logo/texte, + les 72 adresses de centres d'achat.

- Source épinglée : pppmtl main `__PPP_SHA__`. Recette BMBD prouvée
  (2026-12-11) : `src/ public/ scripts/ db/` + configs racine +
  `Dockerfile` (clone le dépôt dans l'image, Coolify build pack dockerfile)
  + `.dockerignore` + CI (build, typecheck, lint, tests, PostgreSQL).
  Non copiés : `QUADRO-HOLDINGS/` (.eml), `mobile/`, notes PPP racine.
- Différences marque seulement : `DEFAULT_BRAND_ID = "__BRAND_ID__"`
  (logo/textes = entrée __BRAND_NAME__ déjà dans `brands.ts`),
  `SITE_URL = "__SITE_URL__"`, `BRAND.md`, `README.md`, 3 attentes de test
  du défaut. Tout le reste est byte-identique à pppmtl, y compris menu,
  prix, Clover unique On2GO.CA, (450) 999-4999, livraison 5,00 $.
- Locations-72 : `src/data/locations-72.json` (67 confirmés affichés avec
  adresse, 5 pending « à venir » sans adresse — jamais inventée, aucune
  référence fiscale publiée), `src/config/locations-72.ts` + test, section
  sur `/locations`. Même overlay dans pppmtl, BMBD.CA et chaque clone.
- Préservé : `COMPANY-INFORMATION.md` et `docs/` d'origine (prioritaires),
  tout le reste de l'ancien dépôt déplacé dans `legacy-2026-12-14/`
  (ancien site + anciens workflows, rien effacé).
- Mécanisme : workflow GitHub Actions éphémère (les binaires `public/`
  ne passent pas par l'API texte du connecteur; le workflow clone la
  source épinglée et commite l'arbre, puis se retire).
- Production : ce dépôt n'a pas d'app Coolify propre; le domaine est servi
  par l'app BMBD unique (hostname → marque). Aucun domaine déplacé/bindé
  par ce clone.
__EXTRA_NOTE__
— Taktak
