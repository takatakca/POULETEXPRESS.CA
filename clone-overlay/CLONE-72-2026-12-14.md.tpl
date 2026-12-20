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
  du défaut et choix des liens de livraison de la marque active. Le menu,
  les prix, Clover On2GO.CA, le (450) 999-4999 et la livraison à 5,00 $ sont
  repris de pppmtl.
- La source épinglée fournit les 72 emplacements, leur configuration et
  leurs tests. Le fichier du bootstrap doit correspondre à celui de la
  source, qui fournit une seule section `/locations`. Elle affiche 67
  emplacements confirmés avec adresse et 5 à venir sans adresse.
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
