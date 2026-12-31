## Contrôle TanStack du 25 décembre 2026

Base validée à `d47e9b73f7fa0a77b56f346074532461a295a799`. La branche `fix/tanstack-release-20261225` reprend le correctif de dépendances de la famille PPP. Le contrôle local compare les versions, le verrou et le composant d’erreur avant et après retrait de la seule annotation de type. La CI de la PR doit confirmer la compilation. Le déploiement du domaine et la validation commerciale restent séparés.

## POULETEXPRESS.CA — PR #4 — 2026-12-21

Sur la tête de départ `3b2ac4fe3c6251a4749599953eaf163f105dff30`, le conflit empêche la CI de PR. La CI complète s’exécute aussi sur les envois à la branche du clone. Conserver le contrôle de PR contre main après réconciliation.
Trois fichiers reprennent les blobs de main `e38a9a66ba82ccc9659c5133cc070f5d2a20abf0` : `src/storefront.mjs` et les deux scripts de contrôle structurel SQL. L’archive reste intacte. Rendu local inchangé à catalogue égal pour le retrait et la livraison, neuf tests Node réussis et contrôle structurel des migrations réussi.
Le commit `40fff3226e028b252e3809357b6138a5a0600639` a réussi Catalogue 50819324845 et PPPMTL 50819324832. Le job de base n’exécutait toutefois que 34 des 35 tests PostgreSQL. La liste inclut maintenant le test de préparation en lecture seule sur le rôle limité de CI. Revérifier les cinq suites après ce changement.
Brouillon. Avant la fusion, trancher identité, domaine, catalogue et confidentialité avant de réconcilier les autres divergences. Aucun déploiement. Les notes PPPMTL ci-dessous proviennent de la source copiée.

SOCIO Agent Lévesque

## GoogleAds — 14 décembre 2026, 18 h 50

Docs seulement : `docs/agent-notes/2026-12-14c-googleads-relance-soir.md`. Campagne Saint-Léonard prête et en pause ; landing pages vérifiées. Blocage : compte Google Ads à créer par le propriétaire. — Claude

---

## PPP — Angle D recheck 14 décembre 2026 — NO-GO LIVE

Main `9f1b6d5c046d6e56387f2a853897f3706c01b54a`; CI [49319083110](https://github.com/takatakca/pppmtl/actions/runs/49319083110) green is source/ephemeral PostgreSQL CI only. Exact anonymous GET proof #105 [49321482335](https://github.com/takatakca/pppmtl/actions/runs/49321482335), 18 attempts × 2 hosts, HTTP 200 but both still serve runtime `f370132716fa21c76c6562586e5fc058877fc059`; `deep`/database absent; probe invalid; mutation=0/auth=0. Main contains new /healthz?deep=1 code but is not public runtime.

PR #98 public hydrated attempt3 improves 48/48 and API mobile catalog 173, Noel non-orderable; however GET /menu still shows 174 and service traiteur Noel $434.88 + Add. PR #97/#98/#99/#85 remain open drafts; see angle-D note for per-head CI and exact compare results. #37 open, latest operator note still reports f370 on both hosts at 13:26 HNE. Coolify diagnostic shows fallback off/unset, fallback secrets absent, native app not exposed; deploy [49321783616](https://github.com/takatakca/pppmtl/actions/runs/49321783616) skipped. Production operations 0/6. Drive disabled by admin, no sync. Main protected=false.

Next: Matt approves the candidate SHA / Noel public menu treatment and authorizes operator-only read-only snapshot of native Coolify mapping, deployed image/SHA, latest event/log, readiness/rollback. No promotion until owner/operator authorization. No email or production action.
See `docs/agent-notes/2026-12-14-ppp-angle-d-independent-readonly-recheck.md`.
## GoogleAds — 14 décembre 2026

Docs seulement : `docs/agent-notes/2026-12-14-googleads-saint-leonard.md`. Campagne Saint-Léonard prête et importée en pause. Correction 09:05 : pas d'écart. NDG 11–23 suit les consignes du propriétaire (seul PPP NDG est à 16–03) ; voir `docs/agent-notes/2026-12-14b-googleads-correction.md`. — Claude

---

## OOEUF NDG — relève 14 décembre 2026 — 02 h 04 HNE

**NON FINALISÉ — incohérence apex/www et source, SHA LIVE du domaine OOEUF inconnu.** Dépôt `takatakca/pppmtl`, HEAD de base `6e57d7bc9731f784998944eaf94e1c7755927d3f`; CI de ce HEAD [49231981981](https://github.com/takatakca/pppmtl/actions/runs/49231981981) était PENDING au contrôle. PR #43 est fusionnée à `e286613cc65871e35b99a457d80560435e9ace7a`. Dernier workflow Coolify sur ce HEAD [49231987515](https://github.com/takatakca/pppmtl/actions/runs/49231987515) / job `151457813295` SKIPPED. SHA runtime OOEUF non prouvé.

### Contradiction publique apex / www — P0
- Apex [ooeuf.ca](https://ooeuf.ca/) crawlé aujourd'hui : 193 articles / 17 catégories, cueillette/livraison, Uber Eats/DoorDash, NDG + Saint-Léonard et heures affichées 11 h–23 h; fiches `/locations/*` titulées « Bin Molle & Bin Dure »; Rewards/points/inscription indisponibles, carte-cadeau sans achat en ligne, aperçu app marqué contenu démo.
- [www.ooeuf.ca](https://www.ooeuf.ca/) est crawlé depuis trois jours et présente une ancienne vitrine déjeuner Montréal-Nord + Saint-Léonard : 6241 boul. Léger, H1G 6K8 et 5839 rue Jean-Talon E, H1S 1M4; téléphone +1 514-458-4587, WhatsApp +1 450-999-4999; ramassage Clover + livraison Uber/DoorDash. Aucun Somerled / NDG n'y est listé.
- `src/config/brands.ts` associe `ooeuf.ca` à OOEUF et `resolveBrandId` retire le préfixe `www.` avant recherche du domaine : la source attend donc la même marque sur apex et www. Elle définit NDG 6280 Av Somerled H3X 2B6 / 16:00–03:00 et le menu de marque dédié (2 rails, 6 burgers, 6 hot-dogs/poutines, 10 extras déjeuner appel seulement). La route racine (`src/routes/index.tsx`) rend `BrandStorePage` pour ce domaine; public apex/www ne correspond pas à cette source dans les crawls examinés.
- Source `src/routes/order.tsx` et registry `src/config/locations.ts` restent centrées sur PPP Pizzeria NDG, autre indice de routage partagé; `/order` apex OOEUF affiche 17 catégories généralistes et les pages `/locations/ndg` / `saint-leonard` ont le titre « Bin Molle & Bin Dure ». Cause exacte (runtime ancien, DNS/proxy, mapping Coolify ou autre) inconnue; ne rien changer à l'aveugle.

### GitHub / LIVE
- Main de base : `6e57d7bc9731f784998944eaf94e1c7755927d3f`. Compare depuis le dernier runtime prouvé `ae555f102112fd0a69e0fa07660c889e158552e5` : 18 commits ahead / 0 behind, 7 fichiers de documentation seulement; aucun delta app/config/menu/migration.
- CI 49231981981 PENDING sur ce HEAD; dernier deploy workflow 49231987515 SKIPPED. Branch `main` non protégée (`protected=false`, rulesets `[]`). La dernière sonde runner connue 48892512200 attempt 31 / job 151239191942 a fait 10/10 GET 200 sur `pppmtl.com` et `www.pppmtl.com`, runtime `ae555f`; elle ne prouve rien sur `ooeuf.ca` et ne correspond pas au HEAD actuel.
- `/healthz` de `ooeuf.ca` et `www.ooeuf.ca` inaccessible au lecteur Web; ce résultat n'est pas une preuve de panne. Aucun journal Coolify natif, SHA de conteneur ou digest fourni.

### Marchands et garde-fous
- Uber Eats UUID `6cbb374c-c3a2-5951-b88c-11142bd5121a` et DoorDash `34525477` restent `live:false` en source, test de garde présent. DoorDash 34525477 affiche « OOeuf n'est pas actif ». Uber O'OEUFS EXPRESS affiche H4B 2V5 / 16:30–03:15 / Big Matt 12 $ / Livraison non disponible avant saisie d'adresse; ne pas entrer d'adresse personnelle ni tester panier/pickup.
- Clover 6280 : menu/modificateurs dynamiques non certifiés par le lecteur Web. Aucun achat, commande, paiement, modification marchand ou activation.
- Google Drive : `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`; aucune lecture/écriture possible.

### Actions externes exactes
1. **Matt / owner** : confirmer quel contenu est la vitrine OOEUF autorisée; arbitrer adresse, heures, menu/prix NDG, présence/absence de Montréal-Nord, nom officiel des fiches et éventuelle ancienne marque déjeuner.
2. **Opérateur Coolify/hébergement** : fournir un export expurgé, strictement read-only et horodaté du mapping `ooeuf.ca` + `www.ooeuf.ca`, ressource/app, image/digest/commit/conteneur actif, readiness, événements/logs. Alternative : GET `/healthz` autorisé sur les deux hôtes avec code HTTP, corps et SHA exact. Aucun restart/deploy/DNS.
3. **Matt / Clover** : confirmer store 6280, menu et modificateurs publiés, prix Big Matt et rattachement OOEUF.
4. **Matt / Uber Eats + DoorDash** : vérifier l'UUID et le store 34525477 dans les portails; DoorDash est affiché inactif, conserver `live:false` jusqu'à preuve et approbation distincte.
5. **Workspace admin** : réactiver Google Drive; ensuite mettre à jour le journal OOEUF existant et faire read-back, sans doublon.

Pas de correction code, PR, déploiement, redémarrage, secret, DNS, achat, commande, paiement, courriel ou reset. Reset refusé par Matt le 13 décembre 11:07 HNE — toujours interdit. Détail complet : `docs/agent-notes/2026-12-11-ooeuf-ndg-live-audit.md`.


---
## GoogleAds — 13 décembre 2026 — campagne Saint-Léonard

Docs seulement. Voir `docs/agent-notes/2026-12-13-googleads-saint-leonard.md` : campagne alignée sur 11:00–23:00 et (450) 999-4999, vérifiée en ligne ; reste la création du compte Google Ads par le propriétaire. Aucun changement de code. — Claude

---

## PPP — 12 décembre 2026, 21 h 08 HNE — Contrôle des droits de la connexion

Base de travail `b4739b348382f373aa20a86a5b08d054b58cb6c1`. [Contrôle public](https://github.com/takatakca/pppmtl/actions/runs/48892512200/job/150877268420) réussi sur les deux hôtes. [Mesure complémentaire](https://github.com/takatakca/BMBD.CA/actions/runs/49054470031/job/150891028846) à 21 h 05–06 HNE, catalogue mobile 174 articles, 17 catégories, commande et carte annoncées actives, Interac désactivé. Flux Clover 503 sur le domaine nu et 200 sur www à sept secondes d'intervalle. Cause non déterminée.

La version 2 du contrôle de métadonnées vérifie le rôle de la session et ses droits sur les objets utilisés par PPP. Le rapport exclut les données clients, le nom de connexion et les secrets. Voir [la procédure](DB_ROLLOUT.md). [PR 87](https://github.com/takatakca/pppmtl/pull/87), source SQL `e1c228b8a72b93c3ded5561dee42045420719e52`. [PostgreSQL 16 de test](https://github.com/takatakca/pppmtl/actions/runs/49054753371/job/150891977583) confirme les 4 tables, 5 fonctions et le rôle restreint. Les 7 tests du validateur et les 34 tests de persistance ont réussi. Le premier contrôle de formatage a signalé deux retours à la ligne, corrigés. CI finale et résultats suivants dans [le ticket 37](https://github.com/takatakca/pppmtl/issues/37). Les six preuves d'exploitation restent à obtenir de sources réelles autorisées. Aucun test de restauration, paiement, remboursement, envoi ou impression en production.

Signé pour le journal technique — ChatGPT pour Taktak.

## PPP — 12 décembre 2026 : diagnostic PostgreSQL non-mutant pour l'opérateur

**Ne pas confondre preuve technique et attestation métier.** Les fichiers de ce dépôt fournissent désormais un contrôle **lecture seule de métadonnées** : `db/ops/ppp-readonly-readiness.sql`, `scripts/check-ppp-readonly-readiness.mjs` et ses tests. Le SQL ne lit que `pg_catalog`/`pg_policies` dans une transaction `READ ONLY` ; il vérifie les 4 tables PPP, RLS forcée et clauses des politiques tenant, 5 fonctions et les privilèges non-BYPASSRLS/non-SUPERUSER du rôle. La CI exécute ce contrôle comme `ppp_ci_role` sur PostgreSQL 16 **éphémère**. Voir le mode opérateur sûr dans `docs/DB_ROLLOUT.md`.

- Statut public auparavant certifié : SHA `d74c00ab5cef257cd2d192489f2420eb656dfc99` sur `pppmtl.com` et `www.pppmtl.com` selon [sonde stricte 48892512200 tentative 9](https://github.com/takatakca/pppmtl/actions/runs/48892512200/attempts/9), 10/10 GET 200, CI [49012386076](https://github.com/takatakca/pppmtl/actions/runs/49012386076) PASS 2/2. Une nouvelle fusion **impose** un contrôle SHA LIVE à nouveau ; ne jamais inférer le déploiement de la seule CI.
- **Production 0/6 non attestée :** (1) migrations/RLS/rôle de la vraie base + sauvegarde/restauration existante, (2) paiement/commande Clover durables, (3) webhook HMAC et idempotence/rejeu réels, (4) remboursement autorisé, (5) impression physique unique et recovery, (6) livraison SMTP réelle. Le préflight de catalogues ne vérifie aucun de ces événements externes.
- Coolify `r13hz1mmbi4eeoc6ssxbvxnv` : le Browser connecté exige encore le contexte navigateur d'origine ; aucun accès opérateur natif n'est prouvé depuis ce chat. Ne pas toucher à des secrets, comptes, DNS, Clover ou données personnelles pour contourner cela.
- **Prochaine étape :** relire le statut de [PR #86](https://github.com/takatakca/pppmtl/pull/86), la CI exacte du HEAD et la version publique ; puis utiliser le SQL **uniquement sur une connexion à la vraie base PPP préalablement autorisée**, expurger les preuves et distinguer le résultat structurel de la certification métier. Pour backup-restore, imprimante, remboursement et SMTP, recueillir des traces déjà existantes sans lancer d'événement payant ou d'envoi. Les arbitrages de prix/photos/canaux restent à Matt.
- **Sûreté :** RESET INTERDIT sans oui explicite pour ce compte ; aucun mail, achat, déconnexion, code d'authentification, paiement, mot de passe, secret ou signature Matt. Signé dans le journal par ChatGPT GPT-6 pour TAKATAK, sans signature légale au nom de Matt.

---

## PPP Saint-Léonard — revalidation LIVE (11 décembre 2026 — contrôle ~13 h 15 HNE)

**NON FINALISÉ** — dernier main `9f1d13ee0dd2c5eec858c9514f2efdb0bc117601`, CI [48845083102](https://github.com/takatakca/pppmtl/actions/runs/48845083102) SUCCESS 2/2; fallback Coolify [48845187268](https://github.com/takatakca/pppmtl/actions/runs/48845187268) SKIPPED, natif non attesté. Preuve runner [48720289924 attempt 17](https://github.com/takatakca/pppmtl/actions/runs/48720289924/attempts/17): apex/www 8/8 GET 200, /healthz status ok, SHA servi `69cc43609cc97f019706b49404b9c4889fc614f0`; compare runtime→main 5 commits docs-only / 0 behind, aucun delta applicatif. Le serveur sert le même code applicatif mais SHA Git complet ancien.
- Fiche publique SL affiche « Online ordering unavailable here »; /order public cible NDG; Uber marketplace banner « Delivery unavailable » pré-adresse mais FAQ générique Montréal favorable; zone pickup/livraison non testée. DD 33598081 indéterminé; rester désactivé.
- PR #79 OPEN/DRAFT/UNMERGED, 13 ahead/19 behind, parser non raccordé; #45 Po Poulet hors scope, 16 ahead/5 behind docs-only. Main non protégé / required checks off.
- Production 0/6. Opérateur : pack Coolify/DB/RLS/backup/worker/webhook/printer/SMTP expurgé read-only pour `r13hz1mmbi4eeoc6ssxbvxnv`. Matt : trancher prix Poutine 7,56/9,00 $, cheesecake 60/66,58 $, quatre photos, heures/canaux et ID DD. Workspace admin : Drive encore DISABLED_BY_ADMIN; réactiver puis copie/read-back. Aucun changement ou communication sortante.

Détails : [réaudit PPP Saint-Léonard](agent-notes/2026-12-11-ppp-saint-leonard-recheck-1315.md).

---

## PPP / Pizza Montréal — conformité Loi 25 de la politique publique (12 décembre 2026 — ~04 h 40 HNE)

**Branche `claude/ppp-loi25-confidentialite-20261211`, [PR #85](https://github.com/takatakca/pppmtl/pull/85) en brouillon, CI [48957263543](https://github.com/takatakca/pppmtl/actions/runs/48957263543) SUCCESS 2/2. Aucune fusion, aucun déploiement, aucun courriel. Signé : Claude (Écran 3 · Chat), pour Taktak.**
- Constat sur `main` `d937aae` : `public/privacy.html` ne nommait aucune personne responsable (directive de l'écosystème : Pierre Lévesque, déjà appliquée sur BMBD et takatak.ca), n'avait pas de version espagnole, n'était lié ni depuis le pied de page ni depuis le plan du site, et ne décrivait pas Photon, Nominatim, Google Maps, Google Fonts, les devis DoorDash/Uber ni l'adresse de livraison gardée dans le navigateur.
- Correctif : `public/privacy.html` (FR/EN/ES, responsable nommé, divulgations vérifiées dans le code actuel, mention des traitements hors Québec et de la CAI), `public/data-deletion.html` (FR/EN/ES, responsable, effacement des données du navigateur), `src/components/layout/ppp-footer.tsx` (lien « Confidentialité / Privacy / Privacidad », clé `footer.privacy` déjà traduite), `src/routes/sitemap[.]xml.ts` (`/privacy.html`).
- Vérifié en production le 12 déc. vers 04 h 45 HNE (avant fusion) : sélecteur EN/FR/ES visible en haut et au pied de page, bulle « Help » en bas à droite vers /support, aucun lien Confidentialité au pied de page, aucune offre de bienvenue (aucun montant dans les notes).
- Reste pour Matt : relire et approuver le texte, puis autoriser la fusion. Revue juridique formelle toujours ouverte (TASK_QUEUE P1 Loi 25). Polices Anton et Barlow désormais servies par le site (`@fontsource` 5.3.1, modèle BMBD) : plus aucun appel à Google Fonts; build local OK, aucune référence googleapis dans `.output`, typecheck OK. Suite recommandée sans décision de Matt : suggestions d'adresse et carte à la demande, enregistrement explicite des adresses avec retrait (modèle BMBD).

- **Mise à jour du 14 décembre 2026, ~22 h 40 HNE (Claude, Écran 3) :** `main` `c7e740d` intégrée dans la branche par fusion, sans conflit ; date affichée de la politique corrigée au 14 décembre 2026 en FR/EN/ES (le texte a été précisé les 13 et 14 décembre par d'autres agents : ancres par langue, destinataires BMO et Twilio, données gardées par le navigateur, /data-deletion.html au plan du site). Reste : feu vert de Matt pour fusionner, puis contrôle en production des deux hôtes.
---

## PPP Saint-Léonard — relève actualisée (11 décembre 2026 — contrôle ~12 h 56 HNE)

**Statut : NON FINALISÉ — runtime applicatif équivalent à main, déploiement dernier HEAD non prouvé, opérations production 0/6, Drive admin-disabled.**

- Main au contrôle : 69cc43609cc97f019706b49404b9c4889fc614f0; CI [48841371876](https://github.com/takatakca/pppmtl/actions/runs/48841371876) SUCCESS 2/2. Le fallback Coolify [48841752714](https://github.com/takatakca/pppmtl/actions/runs/48841752714) SKIPPED; les journaux/événements natifs et révision de conteneur restent à fournir par opérateur.
- Dernier LIVE public GET-only : [48720289924 attempt 16](https://github.com/takatakca/pppmtl/actions/runs/48720289924/attempts/16), 8/8 HTTP 200 sur apex/www; /healthz status ok, SHA servi 14808285307fc0b8f71fc474b5dfe7b6c724db9f. Compare runtime→main : 3 commits / 0 behind, sept fichiers doc-only, aucun fichier applicatif différent; SHA complet LIVE différent du HEAD.
- Saint-Léonard : ordering emptyOrdering, menuScope not-published; page publique affiche « Online ordering unavailable here ». DoorDash 33598081 non confirmé; ne jamais remplacer par l'ID NDG 28040070. PR #79 reste Draft/unmerged (parseur non raccordé); #45 est Po Poulet hors périmètre.
- Main non protégé (checks requis off). Action admin : examiner la politique de protection et exiger CI avant fusion; aucun changement effectué.
- Production : preuves 0/6. Opérateur : dossier Coolify/DB/RLS/backup/worker/webhook/printer/SMTP, redacted/read-only, ressource r13hz1mmbi4eeoc6ssxbvxnv. Matt : arbitrer les deux écarts de prix, les quatre photos et heures/canaux/IDs marchands. Workspace admin : rendre Drive installable, puis copie + read-back.
- Drive re-vérifié : DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false; aucun sync effectué. Aucun email/achat/commande/paiement/remboursement/PII/deploy/restart.

Note complète : [audit PPP Saint-Léonard](agent-notes/2026-12-11-ppp-saint-leonard-recheck-1256.md).

---

## 11 décembre 2026, 12 h 33 HNE — PPP Saint-Léonard : main CI verte, canaux réconciliés, 100 % bloqué

**Verdict : NON FINALISÉ.** La CI de main est verte et le code applicatif du runtime public est équivalent au code source main. Les parcours de commande Saint-Léonard et six preuves d’exploitation de production restent ouverts.

### Main / CI / PR / déploiement

- HEAD `main` : `54874fc0e19c0c2d91b638d1298567c5f9574b0b`. CI exacte [48837299499](https://github.com/takatakca/pppmtl/actions/runs/48837299499) **SUCCESS 2/2** (Nitro build, TypeScript, lint, tests, PostgreSQL/schema/tenant isolation).
- Le code applicatif public observé est au SHA `07a81de39dd5f0c28af99d144a74cd3ee569e131`, CI [48832971705](https://github.com/takatakca/pppmtl/actions/runs/48832971705) SUCCESS 2/2. Compare runtime `07a81de` → main `54874fc` : 3 commits / 0 behind, uniquement WORKLOG et notes documentaires; aucun fichier applicatif n'a changé. Le SHA Git complet du runtime reste donc plus ancien que le main, mais le code applicatif est identique.
- Preuve publique GET-only [48720289924, tentative 15](https://github.com/takatakca/pppmtl/actions/runs/48720289924/attempts/15), job `150161418197`, 12:23:04–12:23:06 HNE, SUCCESS : sur `pppmtl.com` et `www.pppmtl.com`, `/healthz`, `/orders`, `/support/order`, `/locations/saint-leonard` = **8/8 HTTP 200**; status ok; SHA servi identique `07a81de...` sur les deux domaines. Page /orders contient « My Orders » sans ancien avis d’ouverture; route support marquée; SSR Saint-Léonard sans IDs DoorDash `33598081` et NDG `28040070`. Le script conserve un booléen de comparaison périmé `MAIN_RELEASE_MATCHES_BOTH=False` (constante historique `84cb2f46`); les valeurs `served=` et le compare Git sont la preuve utile.
- Fallback Coolify pour main `54874fc` [48837469400](https://github.com/takatakca/pppmtl/actions/runs/48837469400) **SKIPPED**. Ce n'est ni une preuve d'échec ni une preuve de déploiement natif réussi. Logs/événements Coolify natifs non accessibles; aucun deploy, restart ou fallback activé.
- PR #36 et #41 : CLOSED / UNMERGED. PR #79 : OPEN / DRAFT / UNMERGED; head `0ada14e...`, compare main→head 13 ahead / 10 behind, seulement `src/lib/voice-order.ts` et son test diffèrent; CI exacte [48827100657](https://github.com/takatakca/pppmtl/actions/runs/48827100657) SUCCESS 2/2. Parser non raccordé à /order, ItemSheet ou panier, locale ES/micro/mobile/accessibilité manquants; conserver en Draft. PR #45 concerne Po Poulet, hors périmètre.

### Vérification récente des liens — faits et conflits

- La fiche publique [Saint-Léonard](https://pppmtl.com/locations/saint-leonard), consultée aujourd'hui, publie 5839 Rue Jean-Talon E, H1S 1M4, (450) 999-4999, 11:00–23:00 tous les jours. Elle présente **« View the menu on Uber Eats »** et indique « Online ordering unavailable here ». Il n'y a pas de parcours PPP Direct local visible.
- Le lien [Uber Eats Saint-Léonard](https://www.ubereats.com/ca/store/ppp-pizzeria-saint-leonard/Yn0J8I-0V_KOwWpxmErSZw) ouvre le menu de la succursale. La page consultée (indexation d'environ 6 jours) indique **« Delivery unavailable »** avant entrée d'une adresse, tout en montrant un onglet **Pickup** et une invite à saisir une adresse. La FAQ rend la disponibilité dépendante de l'adresse. Aucune adresse privée n'a été saisie; aucun pickup, panier ou checkout n'a été testé. Ne pas annoncer la livraison disponible ni le pickup fonctionnel.
- Le parcours [PPP /order](https://pppmtl.com/order) affiche **Order NDG**, sélectionne Notre-Dame-de-Grâce et l'adresse 6280 Av. Somerled, H3X 2B6. Le lien PPP Direct dans ce parcours est celui de NDG, pas la preuve d'un canal à Saint-Léonard.
- **DoorDash reste indéterminé.** La fiche PPP locale ne présente pas de lien DoorDash à Saint-Léonard et la configuration source exclut le lien historique. Cependant, la recherche Web remonte des fiches DoorDash indexées il y a 1–2 mois qui semblent afficher un menu et Delivery/Pickup pour le libellé PPP Pizzeria / ID `33598081`; le lecteur Web ne peut pas ouvrir ces pages directement, et l'ancien contrôle marchand du 10 décembre indiquait le store inactif. Il y a donc contradiction : ne déclarer ni « actif » ni « inactif » sur cette seule base. **Opérateur/Matt doivent confirmer dans le portail marchand le store ID canonique `33598081` et son statut avant toute activation.** Ne jamais substituer l'ID NDG `28040070`.
- Source actuelle `src/config/locations.ts` : Saint-Léonard a `ordering: emptyOrdering`, `legacy: {}`, `menuScope: "not-published"`; aucun canal local Direct/Uber/DoorDash/Skip n'est déclaré activé.

### Gates de production encore 0/6

1. PostgreSQL de production : migrations, rôle limité `ppp_app`/RLS, backup et restauration vérifiée.
2. Commande + paiement Clover réellement persistés et réconciliés.
3. Webhook de production signé (HMAC), rejeu et idempotence durables.
4. Remboursement dans un sandbox expressément autorisé; aucune opération réelle dans ce mandat.
5. Worker/outbox/scheduler et impression cuisine physique exactement une fois, récupération incluse.
6. Reçu SMTP réellement livré. Aucun email n'est permis ici; uniquement journaux existants expurgés ou sink sandbox non délivrant.

Les tests CI utilisent PostgreSQL éphémère et Clover simulé, et ne remplacent aucune preuve de production.

### Responsables et action précise

- **Opérateur Coolify / hébergement** : dossier strictement read-only, expurgé, pour `r13hz1mmbi4eeoc6ssxbvxnv` : image/révision/conteneur/readiness/Deployment/Events/Logs; état migrations, rôle `ppp_app` et RLS; dernier backup + résultat restore-test; worker/outbox/scheduler; présence/statut webhook sans secret; queue imprimante, preuve print-once/récupération; preuve SMTP existante expurgée. Aucun secret, cookie, donnée client, restart, déploiement ou changement de config.
- **Matt / propriétaire** : arbitrer par écrit Poutine Steak (master 7,56 $ vs Clover 9,00 $), cheesecake entier (60,00 $ vs 66,58 $), photos Pizza Tacos / Combo #5 / Combo #7 / Cheesecake Fraise; confirmer heures, canaux par succursale et statut exact de DoorDash `33598081` / disponibilité pickup et livraison Uber Eats par zone. Aucun changement tarifaire, image ou fiche marchande sans décision écrite.
- **Administrateur Google Workspace** : réactiver/rendre installable Google Drive. État revérifié : `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`; aucune lecture, écriture ou synchronisation possible. Après activation, copier ce relevé dans le journal PPP Drive existant et faire un read-back.
- **Historique client** : exiger seulement un navigateur déjà autorisé avec cookie PPP signé préexistant; aucun historique personnel n'a été ouvert. Ne pas créer de commande ni utiliser téléphone/email en contournement.

Aucun achat, commande, paiement, remboursement, mutation marchande, deploy, restart, DNS/secret change, accès/partage de donnée personnelle ni email effectué. **PPP Saint-Léonard NON FINALISÉ à 100 %.**

Prochaine étape : réception par opérateur du pack Coolify/DB/worker/printer/SMTP read-only et vérification officielle des plateformes; décisions écrites de Matt; activation Drive par Workspace admin; aucune activation de lien local sans preuve. Recontrôler HEAD/CI avant prochaine mise à jour.

## 11 décembre 2026, 11 h 39 HNE — PPP Saint-Léonard : sonde LIVE actualisée, 100 % bloqué

**Verdict : NON FINALISÉ.** Les endpoints publics et la concordance du code applicatif sont vérifiés; les opérations de production et les canaux de commande Saint-Léonard ne sont pas certifiés.

- **Main au contrôle :** `c3ae16f619436a7a34bd593b9f3c09ae863f4786`. CI exacte [48827426745](https://github.com/takatakca/pppmtl/actions/runs/48827426745) encore **PENDING** au relevé; le parent immédiat [7e919ef](https://github.com/takatakca/pppmtl/commit/7e919ef6d848710a50eb8cf2a485af3c6db7151e) avait CI [48826997414](https://github.com/takatakca/pppmtl/actions/runs/48826997414) **SUCCESS 2/2**. Ne pas présenter le CI du HEAD courant comme vert avant la fin du run exact.
- **LIVE public, GET-only :** [run 48720289924, tentative 11](https://github.com/takatakca/pppmtl/actions/runs/48720289924/attempts/11), job `150130884025`, succès le 11 décembre à 11:37:27–28 HNE. Sur `pppmtl.com` et `www.pppmtl.com`, `/healthz`, `/orders`, `/support/order`, `/locations/saint-leonard` ont tous renvoyé HTTP 200; les deux health indiquent `status_ok=True` et le SHA servi `78202d4b8bbce17d3124b359603eeea0d3958dea`. `/orders` contient le marqueur « My Orders » et pas l’ancien avis d’ouverture. Le SSR Saint-Léonard ne contient ni l’ancien ID DoorDash inactif `33598081`, ni l’ID NDG `28040070`. `PROBE_VALID=True`, zéro échec.
- **SHA et code :** SHA servi `78202d4b` différent du SHA complet de main. Le compare `78202d4b...c3ae16f619436a7a34bd593b9f3c09ae863f4786` est documentation-only (5 commits / 0 behind; seuls WORKLOG, AGENT_HANDOFF, DEPLOYMENT, PROJECT_STATUS, TASK_QUEUE et notes d’audit), sans changement de fichier applicatif. Le code applicatif servi correspond donc au code applicatif courant, mais **pas le SHA Git complet**.
- **Déploiement :** dernier workflow fallback observé sur le précédent HEAD [48827285192](https://github.com/takatakca/pppmtl/actions/runs/48827285192) **SKIPPED**; il ne prouve ni échec ni réussite du Coolify natif. Aucun déploiement validé pour ce nouveau HEAD lors du contrôle; journaux/événements Coolify natifs non accessibles. Aucun deploy/restart/fallback activé.
- **PR :** [#36](https://github.com/takatakca/pppmtl/pull/36) CLOSED / UNMERGED; [#41](https://github.com/takatakca/pppmtl/pull/41) CLOSED / UNMERGED. [#79](https://github.com/takatakca/pppmtl/pull/79) OPEN / DRAFT / UNMERGED, parseur vocal distinct non raccordé au parcours commande; à laisser hors de ce closeout. #45 concerne Po Poulet, hors périmètre.

### Saint-Léonard — configuration et canaux

La source actuelle `src/config/locations.ts` pour `loc-saint-leonard` indique l’adresse 5839 Rue Jean-Talon E, H1S 1M4, état `open`, heures configurées du lundi au dimanche 11:00–23:00, `ordering: emptyOrdering`, `legacy: {}`, `menuScope: "not-published"`. Aucun canal PPP Direct, Uber Eats, DoorDash ou Skip n’est activé dans la configuration locale. Ne jamais substituer les URL NDG. Les contrôles SSR prouvent l’absence des deux anciens ID DoorDash, pas la disponibilité d’un checkout ou d’une marketplace.

### Preuves de production encore manquantes — 0/6

1. PostgreSQL de production : migrations appliquées, rôle `ppp_app` à privilèges limités/RLS, backup et restauration vérifiée.
2. Commande + paiement Clover durablement persistés et réconciliés.
3. Webhook signé de production et rejeu durable idempotent après reprise.
4. Preuve de remboursement dans l’environnement autorisé.
5. Worker/outbox/scheduler et impression cuisine physique exactement une fois, y compris récupération.
6. Reçu réellement livré par SMTP.

Les tests CI PostgreSQL/Clover utilisent une base temporaire et des simulateurs; ils ne sont pas des preuves de production.

### Propriétaires — action exacte

- **Opérateur Coolify/hébergement :** fournir un dossier expurgé strictement read-only pour la ressource `r13hz1mmbi4eeoc6ssxbvxnv` : révision image/conteneur, readiness et Deployment/Events/Logs; état des migrations, rôle/RLS; dernier backup + résultat du restore-test; outbox/worker/scheduler; présence/statut du webhook sans valeurs; file imprimante et preuve print-once/récupération; état SMTP et preuve de livraison expurgée. Aucun secret, cookie, donnée client, restart, déploiement ou changement de configuration.
- **Matt/propriétaire :** décision écrite sur Poutine Steak (maître 7,56 $ vs Clover 9,00 $), cheesecake entier (60,00 $ vs 66,58 $), photos Pizza Tacos / Combo #5 / Combo #7 / Cheesecake Fraise; confirmer heures 11:00–23:00 et canaux réellement actifs de Saint-Léonard. Aucun changement de prix, photo, heures, lien ou fiche marchand sans approbation documentée.
- **Administrateur Google Workspace :** rendre Google Drive disponible; état actuel `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`. Ensuite copier la note dans le journal PPP Drive existant et relire pour confirmer. Aucune synchronisation n’est revendiquée.

Aucun achat, commande, paiement, remboursement, email, partage, accès à des données personnelles, mutation marchand, déploiement, redémarrage ou changement DNS effectué.

Prochaine étape immédiate : obtenir le résultat CI du SHA courant; obtenir les preuves Coolify/DB/worker/impression/SMTP read-only; demander les décisions écrites du propriétaire; demander à l’administrateur Workspace d’activer Drive. Ne pas annoncer la clôture tant que les six preuves et validations de la succursale ne sont pas obtenues.

## 11 décembre 2026, 11 h 37 HNE — PPP : main CI verte, PR #79 en CI, 100 % encore bloqué

Main HEAD `9133d6591c769a71824b2adf73ad9bcef7c75fa3`; CI [48826625296](https://github.com/takatakca/pppmtl/actions/runs/48826625296) SUCCESS 2/2. Le fallback de déploiement [48826766256](https://github.com/takatakca/pppmtl/actions/runs/48826766256) est SKIPPED. Cela ne prouve ni échec ni réussite du Coolify natif; ses journaux/file restent non consultés et non accessibles. Aucun deploy/restart/fallback activation.

PR [#79](https://github.com/takatakca/pppmtl/pull/79) est OPEN / DRAFT / UNMERGED / mergeable=true, base actuelle `9133d65`, head courant `ce3c681a90c5387ef51126ef8c1a96396e6e7b7a`, compare main→head : 12 commits ahead / 0 behind, exactement deux chemins `src/lib/voice-order.ts` et `src/lib/voice-order.test.ts`. Le head est un merge deux parents : main courant premier parent, historique vocal antérieur second parent. PR #57 et #78 sont CLOSED / UNMERGED en doublons de snapshots base anciens; branches et commits conservés, aucune histoire réécrite.

CI du head exact `ce3c681` : run [48826780041](https://github.com/takatakca/pppmtl/actions/runs/48826780041) EN COURS à 11:37 HNE; jobs build/quality et PostgreSQL démarrés. Le head précédent `677bd0b` a CI [48826520560](https://github.com/takatakca/pppmtl/actions/runs/48826520560) SUCCESS 2/2, mais ce résultat n'est pas substituable à la CI du nouveau SHA. Ne pas déclarer la nouvelle tête verte avant fin de ses deux jobs.

Le parser vocal reste autonome, non raccordé à `/order`, ItemSheet ou au panier. La recherche vocale actuellement visible reste speech-to-search; le hook utilise encore `en-CA` pour l'application en espagnol. Il reste à intégrer revue/confirmation humaine ligne par ligne, locale ES, microphone physique, navigateur mobile, clavier/focus et lecteur d'écran. Aucun ordre vocal ne peut être passé avec ce port actuel.

Preuve LIVE runner la plus récente : [48720289924 tentative 8](https://github.com/takatakca/pppmtl/actions/runs/48720289924), le 11 décembre 10:37:32–10:37:33 HNE : apex et www 8/8 HTTP 200 pour `/healthz`, `/orders`, `/support/order`, `/locations/saint-leonard`; health `status=ok`, SHA `e286613cc65871e35b99a457d80560435e9ace7a`. Les différences source entre ce SHA et les HEAD docs de main sont uniquement documentaires; l'application servie correspond au code applicatif main par filiation. Aucun nouveau GET runner n'a été exécuté dans cette relève. Le lecteur Web ne lit pas `/healthz` sur les deux hôtes, ce qui est une limite du vérificateur, pas preuve d'une panne.

Les crawls publics actuels ouvrent l'accueil (`173 items`) et `/order` (17 catégories, panier vide à `$0.00`); aucune commande/paiement n'a été soumis. `/orders` SSR montre encore `Loading orders…`; le diagnostic Chromium anonyme antérieur [48806879435](https://github.com/takatakca/pppmtl/actions/runs/48806879435) a confirmé l'état `No orders` après hydratation avec l'unique fonction de lecture `listMyOrders`. Ceci ne prouve pas l'historique privé d'un client réel. Saint-Léonard affiche explicitement `Online ordering unavailable here`, avec téléphone et lien de consultation Uber Eats; la disponibilité par adresse et l'approbation des heures restent propriétaires.

Les six contrôles opérationnels de production restent 0/6 : migrations PostgreSQL/RLS/rôle limité et backup/restore; commande/paiement Clover durables; webhook signé + anti-rejeu/idempotence durable; remboursement; impression physique kitchen exactly-once + recovery; SMTP/reçu livré. Les tests PostgreSQL CI utilisent un service temporaire, pas la production.

Action opérateur : fournir un dossier expurgé, strictement read-only, pour PPP Coolify `r13hz1mmbi4eeoc6ssxbvxnv` : SHA/image/conteneur/readiness/logs natifs; historique migrations 0001–0003; rôle `ppp_app`/RLS/privilèges; dernier backup et restauration testée; outbox/worker/scheduler; statut webhook sans valeurs; queue/imprimante et preuve print-once; preuve SMTP/reçu livré. Aucune valeur secrète, aucun renseignement client; aucun restart/deploy.

Action Matt/propriétaire : arbitrer Poutine Steak master 7,56 $ vs Clover 9,00 $, cheesecake entier 60,00 $ vs 66,58 $, approuver photos originales Pizza Tacos, Combo #5, Combo #7, Cheesecake Fraise, confirmer heures et canaux par succursale. Aucun changement sans décision écrite.

Google Drive : `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`; aucun accès, lecture, écriture ou sync fait/revendiqué. Administrateur doit rendre Google Drive disponible; ensuite copier la relève dans le journal maître PPP existant et vérifier le read-back.

Aucun achat, commande, paiement, remboursement, écriture marchand, deployment, restart, DNS, secret, impression production, donnée personnelle approuvée/partagée ou email. Aucun email TERMINÉ envoyé. **Main CI verte; code LIVE par filiation du dernier SHA runner; PR #79 en CI; preuves prod 0/6; PPP NON FINALISÉ à 100 %.**
## 11 décembre 2026, 11 h 35 HNE — PPP : PR #79 clean-base, CI verte, preuves production restantes

Main courant `cf2880100b03c502bc53d6a2dc852ab9ee004941`; CI [48825709412](https://github.com/takatakca/pppmtl/actions/runs/48825709412) SUCCESS 2/2. Depuis le checkpoint `c08378f63fd8b76f48650ed127d0b6c55e7a9c6d`, les 6 commits main portent uniquement sur WORKLOG, AGENT_HANDOFF, PROJECT_STATUS, TASK_QUEUE, DEPLOYMENT et notes d'audit; aucun fichier applicatif n'a changé. Le SHA public servi enregistré `e286613cc65871e35b99a457d80560435e9ace7a` est l'ancêtre direct du `main` d'alors, et le code applicatif demeure inchangé à travers les deltas documentaires. Le SHA docs `cf28801` n'est pas affirmé comme runtime SHA.

PR [#79](https://github.com/takatakca/pppmtl/pull/79) est OPEN / DRAFT / UNMERGED / mergeable=true, base exacte `cf28801`, head `66ad57cf2cab8b1d7de5551a082388e3994dcc96`; compare current main→head : 10 ahead / 0 behind et exactement `src/lib/voice-order.ts` + `src/lib/voice-order.test.ts`. Runs exact-head `48825872053` et `48825981723` ont tous deux SUCCESS 2/2 : build Nitro, TypeScript, lint, tests complets et PostgreSQL. PR #78 est CLOSED / UNMERGED (base metadata restée sur c08378 après les notes concurrentes); PR #57 reste CLOSED / UNMERGED. Leurs branches et commits ne sont pas supprimés; aucun historique réécrit, aucune fusion de code vers main.

Le parser EN/FR/ES reste un utilitaire testé seulement, non raccordé à `/order`, ItemSheet ou au panier. La route actuelle reste speech-to-search; la locale espagnole du hook pointe encore vers `en-CA`. Il reste une intégration UI avec revue et confirmation humaine de chaque ligne, la locale de reconnaissance ES, ainsi que les tests microphone physique, mobile, clavier/focus et lecteur d'écran. Ne pas présenter voice ordering comme live.

Preuve LIVE : dernière sonde runner GET-only enregistrée [48720289924, tentative 8](https://github.com/takatakca/pppmtl/actions/runs/48720289924), 11 décembre 10:37:32–10:37:33 HNE, 8/8 HTTP 200 sur apex et www pour `/healthz`, `/orders`, `/support/order`, `/locations/saint-leonard`; les deux health répondaient `status=ok`, service `pppmtl`, SHA `e286613cc65871e35b99a457d80560435e9ace7a`. Pas de nouvelle sonde runner dans ce checkpoint. Le lecteur Web actuel ne peut lire `/healthz` sur les deux hôtes — limitation de lecture, non preuve d'une panne. Le crawl public du 11 décembre ouvre la page d'accueil et `/order` : 173 items, 17 catégories, NDG, panier vide `$0.00`; aucune commande ni transaction. `/orders` affiche le marqueur SSR `Loading orders…`; le précédent test Chromium read-only [48806879435](https://github.com/takatakca/pppmtl/actions/runs/48806879435) avait résolu après hydratation vers l'état anonyme `No orders` via `listMyOrders` HTTP 200, pas vers l'historique d'un client réel. La page Saint-Léonard précise « Online ordering unavailable here » et propose appel/menu Uber Eats; ne pas lui attribuer PPP Direct disponible.

Fallback GitHub→Coolify le plus récent sur main [48825926680](https://github.com/takatakca/pppmtl/actions/runs/48825926680) est SKIPPED (d'autres runs successifs sur le même SHA aussi). Journaux/file Coolify natifs restent inaccessibles. SKIPPED ne signifie ni échec ni succès du déploiement natif. Aucun restart, deploy ou activation du fallback.

Six preuves de production restent 0/6 : migrations PostgreSQL/RLS/rôle limité + backup/restore; commande/paiement Clover persistés; webhook signé et anti-rejeu/idempotence durable; remboursement; impression physique cuisine exactly-once/récupération worker; reçu SMTP réellement livré. Les jobs PostgreSQL CI utilisent un serveur temporaire et ne prouvent pas la production.

Opérateur (lecture seule) : fournir un relevé expurgé de la ressource PPP Coolify `r13hz1mmbi4eeoc6ssxbvxnv` : SHA/image/conteneur/état health et logs natifs; historique migrations 0001–0003; rôle `ppp_app`, RLS et privilèges; dernier backup et restauration testée; outbox/worker/scheduler; statut de présence webhook (sans valeur); queue/imprimante et preuve print-once; preuve SMTP et reçu livré. N'inclure aucun token, secret, mot de passe ou donnée client. Ne pas redémarrer ni déployer.

Matt/propriétaire : arbitrer Poutine Steak (master 7,56 $ vs Clover 9,00 $), cheesecake entier (60,00 $ vs 66,58 $); approuver les photos officielles Pizza Tacos, Combo #5, Combo #7, Cheesecake Fraise; confirmer heures et canaux par succursale. Aucun changement tarifaire, catalogue ou marchand avant décision documentée.

Google Drive : confirmé `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`. Aucune lecture, écriture ou synchro Drive faite ou revendiquée. Administrateur doit réactiver/rendre installable le connecteur; après cela, copier cette note dans le journal PPP existant et faire un read-back de validation.

Aucun achat, commande, paiement, remboursement, changement marchand, impression de production, déploiement, restart, DNS, secret, partage/approbation de donnée personnelle ni email. Aucun courriel TERMINÉ envoyé. **Code applicatif LIVE par filiation; CI main et PR #79 vertes; PR #79 draft; production 0/6; PPP NON FINALISÉ à 100 %.**
## 11 décembre 2026, 10 h 52 HNE — PPP Express/Voice et état LIVE (NON FINALISÉ)

Main courant : e38540d6738fc7415a52988faab1dff716a485d0; CI exacte 48815480127 SUCCESS 2/2. La sonde publique GET-only [48720289924, tentative 8](https://github.com/takatakca/pppmtl/actions/runs/48720289924) a retourné 8/8 HTTP 200 sur pppmtl.com et www.pppmtl.com (/healthz, /orders, /support/order, /locations/saint-leonard). Les deux /healthz : status=ok, service=pppmtl, SHA servi e286613cc65871e35b99a457d80560435e9ace7a. Ce SHA est le parent direct de main; le delta e286613 → e38540d est documentaire seulement. Le code applicatif LIVE correspond donc au code applicatif de main; le SHA complet e38540d n'est pas celui affiché par /healthz.

Le diagnostic Chromium anonyme [48806879435](https://github.com/takatakca/pppmtl/actions/runs/48806879435) n'a autorisé que listMyOrders en lecture : HTTP 200, chargement retiré, état « No orders » après hydratation, sans erreur JS. Cela ne prouve pas l'historique d'un client réel, qui exige son cookie PPP signé préexistant.

PR #57 Express/Voice : OPEN/DRAFT/UNMERGED, head fdf3ba5f65be7dca9fd70972855fb24297d3e696, CI exacte 48664829335 SUCCESS 2/2. Comparaison au main actuel : DIVERGED, 6 commits ahead / 92 behind, mergeable=false. Main a depuis modifié les routes/flows de commande, item-sheet, catalogue, modifiers, commandes client et checkout. Main a une recherche vocale basique, mais n'a pas le parser voice-order.ts ni le module favoris local de la PR. Conserver la branche; ne pas fusionner/copier les fichiers d'interface en bloc. Faire un port ciblé sur main courant, puis CI exacte, micro/appareil, mobile, clavier et lecteur d'écran.

Le fallback GitHub→Coolify [48815642598](https://github.com/takatakca/pppmtl/actions/runs/48815642598) est SKIPPED; le Coolify natif n'a pas été consulté. Ne pas activer le fallback ni redéployer pour compenser l'absence des logs.

Les six preuves opérationnelles de production restent 0/6 : PostgreSQL migrations/RLS/rôle limité/backup-restore; commande + paiement Clover durable; webhook signé + replay/idempotence durable; remboursement; impression physique exactement une fois + récupération; reçu SMTP réellement livré. CI PostgreSQL = environnement temporaire, pas base production.

Action opérateur : fournir un rapport expurgé, strictement en lecture seule, pour la ressource PPP Coolify r13hz1mmbi4eeoc6ssxbvxnv : révision/conteneur/readiness/logs, migrations 0001–0003, rôle/RLS, dernier backup + restauration, outbox/worker/scheduler, statut webhook, file/imprimante, SMTP; aucune valeur de secret. Pas de restart, deploy ou config change.

Action Matt/propriétaire : arbitrer Poutine Steak maître 7,56 $ vs Clover 9,00 $, cheesecake entier 60,00 $ vs 66,58 $, approuver les photos officielles Pizza Tacos, Combo #5, Combo #7 et Cheesecake Fraise, confirmer les faits d'horaires/canaux des succursales. Ne pas modifier les prix/heures/canaux sans décision écrite.

Google Drive : DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false. GitHub uniquement; aucune synchronisation Drive faite ou revendiquée. Action : administrateur rend le connecteur actif/installable, ensuite recopier la note dans le journal PPP existant et relire.

Aucun achat, commande, paiement, remboursement, changement marchand, DNS, secret, déploiement, impression réelle ou email. Aucun TERMINÉ envoyé. Statut global : code LIVE confirmé; CI verte; opérations 0/6; NON FINALISÉ.

## 11 décembre 2026 — OOEUF NDG, PR #43 fusionnée; runtime/merchant NON CERTIFIÉS

La PR nº 43 a été synchronisée avec main, la CI exacte de sa tête `5f76b4bc41fe2c3e79d54767eb5242c39ac13e1e` a réussi (`48814663760`, deux jobs), puis fusionnée au commit `e286613cc65871e35b99a457d80560435e9ace7a`. La CI post-fusion `48815044660` a également réussi ses deux jobs. La fusion n'a pas remplacé la configuration de marque : Uber Eats et DoorDash NDG restent masqués (`live:false`), et un test de régression protège ces états.

Le workflow Coolify Actions du merge commit est SKIPPED (`48815203026`). L'accès en lecture seule au Coolify natif et au SHA réellement servi est indisponible. Les pages PPP OOEUF de l'apex et du www montrent encore les trois CTA dans des crawls âgés de 5 jours / 1 jour. `/healthz` inaccessible depuis le lecteur web et DNS inaccessible au conteneur; code HTTP, corps et SHA runtime INCONNUS. L'ouverture Uber Eats du 11 décembre présente Delivery unavailable / Too far to deliver avant saisie d'une adresse, puis une FAQ générique indiquant la livraison à Montréal; son adresse/horaire H4B 2V5 / 16:30–03:15 diverge de PPP H3X 2B6 / 16:00–03:00. Clover 6280 n'affiche qu'un shell JavaScript au lecteur. DoorDash 34525477 était inactif au dernier contrôle officiel lisible du 10 décembre; sa page directe est inaccessible aujourd'hui.

**Prochaine action exacte de Matt / opérateur :** transmettre un GET `/healthz` horodaté (apex et www) avec statut, corps et SHA de déploiement exact, plus confirmation en lecture seule du journal Coolify natif; ensuite confirmer par portail marchand Clover 6280, Uber Eats NDG (adresse/code postal approuvé, horaires et pickup/livraison) et DoorDash 34525477. Administrateur doit réactiver Drive, toujours `DISABLED_BY_ADMIN / NOT_AVAILABLE`. Aucune commande/paiement/écriture marchand/déploiement manuel/email. Statut NON FINALISÉ. Voir la note détaillée `docs/agent-notes/2026-12-11-ooeuf-ndg-live-audit.md`.
## 11 décembre 2026, 10 h 25 HNE — OOEUF NDG, reprise de la PR nº 43 (NON FINALISÉ)

Le dépôt takatakca/pppmtl est à main 569920ec1801d848e9746f8cebf3b4c1d3ff0599; la CI 48800915992 a réussi ses deux tâches. L'ancienne tête de la PR nº 43, dc087b220d9398caa2c6b01fda94ef748bbb1dca, était en divergence (20 commits ahead / 36 behind); son run exact 48675947947 a échoué à Prettier dans src/config/brands.ts:474, tandis que le job PostgreSQL a réussi. Surtout, cette branche conservait Uber Eats à live:true, alors que main masquait déjà Uber Eats et DoorDash à NDG (live:false). Une fusion brute aurait pu réactiver Uber Eats. L'historique est préservé par un commit à deux parents dont main est le premier parent; le nouvel arbre conserve le code main, ajoute le test de garde et les notes actualisées. Attendre la nouvelle CI exacte.

Les deux hôtes publics OOEUF affichent encore les CTA Clover / Uber / DoorDash dans des crawls anciens (apex 5 jours, www hier); cela ne certifie pas le HTML actuel. /healthz n'est pas lisible avec le vérificateur et le conteneur ne résout pas le DNS des hôtes. Le SHA réellement servi demeure inconnu. Clover 6280 reste JS-only au lecteur. Uber Eats a des indications contradictoires de disponibilité et une divergence de postal / heures (H4B 2V5 / 16:30–03:15 contre H3X 2B6 / 16:00–03:00). DoorDash 34525477 était inactif au dernier contrôle fiable du 10 décembre. Ne réactiver aucun lien sans confirmation des portails marchands et validation du runtime.

**Prochaine action exacte :** Matt / opérateur fournit un accès Coolify strictement en lecture seule ou une preuve GET /healthz horodatée pour les deux hôtes (status, body, SHA), puis les confirmations marchandes officielles Clover 6280, Uber Eats NDG (adresse / heures / zone) et DoorDash 34525477. Exécuter la nouvelle CI PR #43 et ne l'intégrer qu'après deux tâches vertes et diff sûr. Le connecteur Google Drive reste DISABLED_BY_ADMIN / NOT_AVAILABLE; seules les notes GitHub sont écrites. Aucun achat, commande, paiement, remboursement, DNS, secret, changement marchand, déploiement manuel ou email. Statut NON FINALISÉ. Voir docs/agent-notes/2026-12-11-ooeuf-ndg-live-audit.md.

## 11 décembre 2026, 09 h 12 HNE — audit public et certification PPP

Nouvelle note : [audit live public du 11 décembre](https://github.com/takatakca/pppmtl/blob/main/docs/agent-notes/2026-12-11-ppp-public-live-audit.md). Le site et le menu publics sont accessibles; `/order` affiche le catalogue et un panier à 0,00 $, mais aucun parcours transactionnel n'a été soumis. `/orders` est resté sur « Loading orders… » et `/track` expose les canaux sans reçu de test. Deux restaurants sont opérationnels; Saint-Léonard indique explicitement que la commande PPP en ligne n'y est pas disponible. Récompenses, cartes-cadeaux en ligne et offres restent inactives selon leurs pages publiques. L'aperçu des avis indique 4,0/5 et 21 avis, synchronisé le 9 août 2026.

Le GET de `/healthz` n'a pas été vérifiable par le lecteur web; le conteneur d'audit ne résout pas le domaine en DNS. Ce n'est pas une preuve de panne. Le statut HTTP, le corps et le SHA actuellement servi restent inconnus. Aucune mesure Lighthouse/Core Web Vitals ni validation réelle mobile/accessibilité n'a été obtenue. Le détail et les corrections P0/P1/P2 figurent dans la note du 11 décembre.

GitHub a été mis à jour en documentation seulement. Google Drive reste `DISABLED_BY_ADMIN / NOT_AVAILABLE`; aucun accès ou contournement tenté. Aucun code, PR, déploiement, commande, paiement, remboursement, secret, DNS, donnée client ou courriel n'a été modifié. **Statut : NON FINALISÉ.** Prochaine étape : preuve opérateur autorisée du runtime et des fonctions de production, résolution de `/orders`, puis validation en environnement sandbox/preview.

## 10 décembre 2026, 19 h 30 HNE — PPP Direct, annulations et reprise des reçus

La [PR nº 67](https://github.com/takatakca/pppmtl/pull/67) a été fusionnée à `a7d601ad` après les [deux contrôles réussis](https://github.com/takatakca/pppmtl/actions/runs/48676170672) à `7471719e`. La [nº 74](https://github.com/takatakca/pppmtl/pull/74) à `46ad3008` inclut le complément Drive de 9 382 octets. Les changements suivants se limitent aux écarts constatés depuis ce correctif. L’annulation est conditionnelle à l’état en base. Une demande bancaire en cours bloque l’annulation. La tablette libère la clé du panier après annulation enregistrée. Le reçu de secours masque les liens de paiement. La règle de lien Interac se limite aux demandes ACTC de montant concordant sur interac.ca ou ses sous-domaines, selon les exemples du dépôt. Le comportement du marchand reste à confirmer.

Tests locaux sur PostgreSQL 16.16 éphémère avec rôle limité, quatre migrations et trois contrôles SQL. Vitest a réussi 34 tests PostgreSQL et 16 tests ciblés avec configuration légère et services simulés. ESLint a réussi sur les 11 fichiers. Les processus locaux de compilation et typage ont été interrompus. Vérifier les deux tâches GitHub de la nouvelle tête avant intégration.

Les deux domaines servaient `3be6e3b1` du 10 décembre à 19 h 15 jusqu’au dernier contrôle de 19 h 25. Les 676 WebP correspondent à Git. Les 173 produits et 17 catégories ont des descriptions FR, EN et ES. Les deux /orders chargent l’historique sans l’ancienne annonce. Le HTML de Saint-Léonard contenait encore 33598081, sans lien actif. Relever le nouveau SHA et la disparition de cet identifiant sur les deux hôtes. La console Coolify demande une connexion. Vérifier la file et les journaux avant tout déclenchement manuel. Le [ticket nº 37](https://github.com/takatakca/pppmtl/issues/37) reste ouvert pour les preuves d’exploitation. Aucun achat, paiement, remboursement, envoi ni changement marchand.

## 10 décembre 2026, 18 h 34 HNE — PPP Direct, reçus et historique

La [PR nº 66](https://github.com/takatakca/pppmtl/pull/66) part de la nº 65, `c091af6c`. La [révision fonctionnelle](https://github.com/takatakca/pppmtl/commit/796b843d2a3ed6b5af94edd3203cf7737bf1ed37) harmonise la recherche avec et sans +1 après autorisation, distingue un historique vide d’une erreur, évite d’annoncer la cuisine avant le paiement et affiche les montants enregistrés sans recalcul. Les écrans FR, EN et ES conservent la distinction entre un montant à zéro et un montant inconnu.

La [CI de la révision fonctionnelle](https://github.com/takatakca/pppmtl/actions/runs/48673322940) a réussi les deux tâches, dont 331 tests généraux et 14 sur PostgreSQL isolé. Les 25 tests locaux ciblés ont réussi. La compilation et la suite générale locales ont subi des interruptions. La compilation GitHub a réussi après génération des routes. Aucun test avec une commande réelle.

Les deux domaines servaient `240d64b1` le 10 décembre à 18 h 27 HNE. Le [suivi de publication](https://github.com/takatakca/pppmtl/issues/37#issuecomment-7604021444) reste ouvert. Vérifier la file et le dernier journal du déploiement natif avant de déplacer la cible en cours. Confirmer la CI de la dernière révision de la nº 66 et la version réellement servie, puis contrôler le suivi au clavier et sur mobile, les photos, les deux cuisines et les traductions. Conserver les six vérifications de production du ticket nº 37. Aucun déploiement de secours, paiement ou envoi.

## 10 décembre 2026, 18 h 17 HNE — Pizza Montréal, catalogue unique et contrôles de l’API

Les [PR nº 63](https://github.com/takatakca/pppmtl/pull/63) et [nº 64](https://github.com/takatakca/pppmtl/pull/64) sont fusionnées à 972c7ecd et 64a1f73c. La [CI de la nº 63](https://github.com/takatakca/pppmtl/actions/runs/48669326805), sa [CI après fusion](https://github.com/takatakca/pppmtl/actions/runs/48669694491) et la [CI corrigée de la nº 64](https://github.com/takatakca/pppmtl/actions/runs/48670595308) ont réussi. Deux PR simultanées couvraient les mêmes plats. Le [rapprochement de la nº 65](https://github.com/takatakca/pppmtl/commit/efd0d6ca54255846080c7626c75df29ec1cda69e) garde uniquement la série de la nº 64 pour les plats et les choix. Les nouvelles descriptions des 17 catégories retirent notamment les treize poutines annoncées à tort et les prix à confirmer au comptoir. Les 173 prix au cent et descriptions françaises concordaient avec le menu Clover public relevé à 18 h 01. Les prix restent inchangés. Les 77 tests locaux et ESLint ont réussi.

Vérifier la CI de la [PR nº 65](https://github.com/takatakca/pppmtl/pull/65), le déploiement natif Coolify et les deux /healthz. Comparer les 173 articles, les 17 catégories et les choix de [l’API mobile](https://pppmtl.com/api/mobile/v1/catalog) avec le site en trois langues. Vérifier les parcours, les photos et les six preuves d’exploitation du [ticket nº 37](https://github.com/takatakca/pppmtl/issues/37). Aucun changement de prix, paiement, approbation ou courriel. Avis de fin NON ENVOYÉ.

## 10 décembre 2026, 18 h 13 HNE — PPP, catalogue trilingue et destinations des commandes

Les PR nº 60 et 62 ont intégré le répertoire, les parcours client et les choix de succursales. Les deux contrôles après fusion de la [PR nº 62](https://github.com/takatakca/pppmtl/actions/runs/48669123989) sont verts à 7c476955. Le répertoire PPP exclut trois autres liens de commande dont deux fiches DoorDash inactives et la fiche Pizza Algérie NDG qui pointe vers Jean-Talon Est. Les 17 destinations de marques ont répondu HTTP 200. La page Skip de PPP NDG indique le 6280, avenue Somerled. Les quatre photos Skip ne respectent pas la décision nº 18.

Le [complément au menu](https://github.com/takatakca/pppmtl/commit/1f9c63d76f78eb11566a614a5894c5d161e03d59) part de la PR nº 63 à 972c7ecd. Il conserve les dix traductions de poutines et complète 163 fiches par identifiant Clover, 17 catégories, 107 libellés de groupe et 303 libellés de choix. Les 173 descriptions sont disponibles en français, anglais et espagnol dans les données Web et l’API mobile. La langue de l’application native reste à vérifier séparément. Localement, 13 tests de catalogue et de reçus passent. Sur 1 147 groupes et 7 276 choix, comparaison sans écart des identifiants, contraintes et prix. Le prix de la Poutine Steak reste inchangé.

Le 10 décembre à 18 h 08 HNE, les deux domaines servaient encore 240d64b1 selon la vérification de production consignée au [ticket nº 37](https://github.com/takatakca/pppmtl/issues/37). Vérifier la CI du complément puis la révision réellement publiée avant de tester le menu et le panier trilingues. Vérifier les quatre WebP, les canaux de commande, les quatre photos manquantes et les six preuves d’exploitation. Avis de fin NON ENVOYÉ.

## 10 décembre 2026, 18 h 07 HNE — Pizza Montréal, fiches de poutine et suivi de publication

[PR nº 61](https://github.com/takatakca/pppmtl/pull/61) fusionnée dans 34e01ad6. Les deux contrôles de la [PR](https://github.com/takatakca/pppmtl/actions/runs/48667278699) et ceux de [main](https://github.com/takatakca/pppmtl/actions/runs/48668120076) ont réussi. La [PR nº 62](https://github.com/takatakca/pppmtl/pull/62) est intégrée à 7c476955. À 18 h 06 HNE, les deux domaines servaient encore 240d64b1. La fiche Saint-Léonard indiquait un horaire non confirmé et pointait encore vers DoorDash NDG dans son pied de page.

Le [correctif des dix poutines](https://github.com/takatakca/pppmtl/commit/137bb2b77e15456d630faf7889d1bc41e26124e3) reprend les ingrédients français de Clover en anglais et en espagnol. Le steak AA5T55NBBQSCM et le bacon 0JWAY1VMJ2M2J restent distincts. Les deux tests locaux et ESLint ont réussi. Aucun prix modifié. Faire confirmer par Matt l’écart entre les 9,00 $ de Clover et les 7,56 $ du fichier maître. Vérifier la CI du dernier commit, le déploiement natif dans Coolify, les deux /healthz, les articles de /api/mobile/v1/catalog, les WebP, les parcours de commande et les six preuves du [ticket nº 37](https://github.com/takatakca/pppmtl/issues/37). Avis de fin NON ENVOYÉ.

## 10 décembre 2026, 17 h 55 HNE — Pizza Montréal, rapprochement des PR nº 60 et 61

La [PR nº 61](https://github.com/takatakca/pppmtl/pull/61) reprend les modifications simultanées de la [PR nº 60](https://github.com/takatakca/pppmtl/pull/60), révision 5cafec76, et conserve son répertoire par cuisine, ses horaires réguliers, ses parcours de contact et la désactivation des formulaires sans destinataire. La boutique DoorDash 33598081 signalée inactive reste exclue de la commande. Ne pas la remplacer par NDG. La PR nº 61 ajoute le rapprochement univoque de reçus déjà autorisés sur /support/order et /track, les liens téléphoniques nommés dans l’annuaire, la séparation des quatre statuts, les descriptions de partage et la FAQ corrigée. Les horaires de la [fiche mobile](https://pppmtl.com/api/mobile/v1/catalog) et de COMPANY-INFORMATION.md correspondent aux deux restaurants. NDG affiche de 16 h à 3 h le lendemain et Saint-Léonard de 11 h à 23 h. Les horaires des plateformes restent distincts.

Les tests ciblés du rapprochement initial sont passés (16). Vérifier la CI du dernier commit après extraction du filtre de reçu. À 17 h 51, les deux /healthz servaient 240d64b1. Les quatre WebP de la PR nº 59 répondaient 404 et le pied de page de Saint-Léonard pointait vers NDG. Vérifier la fusion de la nº 60 avant la nº 61, puis la version Coolify, les deux domaines et les six preuves d’exploitation. Aucun paiement, envoi ni changement de paramètres. [Ticket nº 37](https://github.com/takatakca/pppmtl/issues/37) et [journal Drive](https://docs.google.com/document/d/1M9aEd9S-IN-oH_ZcMB5i5cCFgd5Q2CFCXzACnQxP83k/edit).

## 10 décembre 2026, 17 h 28 HNE — Deux visuels PPP vérifiés et fusionnés

La [PR nº 59](https://github.com/takatakca/pppmtl/pull/59) a intégré les fichiers officiels de Végé Burger seul et Tacos Bœuf au commit 6246d3feaeb3c4cd4dc1c9d287ec2e2e69e6348e. La [CI de la PR](https://github.com/takatakca/pppmtl/actions/runs/48661685018) a réussi ses deux tâches. Les quatre WebP décodés mesurent 1200 × 900 et 400 × 300. L’API mobile bâtie depuis cette révision retourne les chemins vérifiés pour les deux produits. Le manifeste comporte 170 identifiants, dont 169 des 173 articles mobiles. Pizza Tacos, Combo nº 5, Combo nº 7 et Cheesecake Fraise restent sans paire dédiée. Le JPG historique du Combo nº 7 montre deux canettes et un fond gris. Les sources, identifiants de design et SHA-256 des JPEG approuvés de 1600 × 1200 figurent dans le [journal de vérification](https://github.com/takatakca/pppmtl/issues/37#issuecomment-7602497218).

À 17 h 25 HNE, GET /healthz retournait 240d64b1613a6e1d2d87203f60e2c3089c61c797. Les quatre WebP répondaient 404 et les deux articles mobiles renvoyaient encore l’image générique du burger. Au prochain contrôle, comparer /healthz sur les deux domaines avec 6246d3f, vérifier les quatre fichiers par SHA-256 et les deux URL par article dans /api/mobile/v1/catalog. Vérifier aussi le DoorDash propre à Saint-Léonard. Les six preuves opérationnelles restent ouvertes et l’avis de fin demeure NON ENVOYÉ.

La [PR nº 57](https://github.com/takatakca/pppmtl/pull/57) reprend les correctifs du message de clarification vocale et du favori en espagnol dans le commit 8d232a2be193f79f06bb626bb1e68e2f75b016d3. Les essais décrits dans le [compte rendu du parcours vocal](https://github.com/takatakca/pppmtl/pull/47#issuecomment-7602354301) utilisent un micro simulé.

## 10 décembre 2026, 17 h 10 HNE — PPP, vérification publique et catalogue

Les deux domaines publics ont servi le commit 240d64b1613a6e1d2d87203f60e2c3089c61c797. Les fiches de produit du menu sont actives. Les pages Carrières et Franchise proposent désormais le contact public, sans formulaire de confirmation fictif. À 17 h 10, le pied de page de Saint-Léonard renvoyait encore au DoorDash NDG. Le correctif est fusionné dans la PR nº 46 au commit 80a41382f74a82648db57a7ff421f117f20d51e1. La PR nº 49 porte les cinq derniers correctifs d’accessibilité au commit 95d745676c1f4ca848fb54acae9f6403c6c91b47. La CI de ce commit a réussi ses deux tâches (48657984133). Vérifier sa présence sur les deux domaines et le lien DoorDash 33598081 à Saint-Léonard.

Les API publiques ont renvoyé 173 articles mobiles et 195 articles Clover. Les prix de base et la disponibilité correspondent pour chacun des 173 identifiants rapprochés. Six fiches de succursales ont passé les essais Chromium à 390 et 1440 px. Sur 25 pages mobiles, axe n’a détecté aucune violation des règles WCAG 2 et 2.1 A/AA testées. Des contrôles manuels restent nécessaires. Les six preuves opérationnelles de production, les deux exports Canva originaux et la validation des horaires locaux restent en attente. Relève détaillée dans le [ticket nº 37](https://github.com/takatakca/pppmtl/issues/37) et le [journal Drive](https://docs.google.com/document/d/1M9aEd9S-IN-oH_ZcMB5i5cCFgd5Q2CFCXzACnQxP83k/edit). Avis de fin NON ENVOYÉ.

## 2026-12-10 17:06 HNE — post-closeout branch refresh

- Main is documentation commit c41f3b257250dc171f62f7825281edb0353fcd23; its CI [48658614364](https://github.com/takatakca/pppmtl/actions/runs/48658614364) completed SUCCESS 2/2. Coolify fallback runs [48658663691](https://github.com/takatakca/pppmtl/actions/runs/48658663691) and [48658757354](https://github.com/takatakca/pppmtl/actions/runs/48658757354) were SKIPPED. No runtime SHA proof after application merge #49.
- Concurrent PR #47 (PPP Express/Voice) advanced to head 34f8d6edacb9bc451bbd23a8d4b09ee20cabe229. Compare with current main: 7 commits ahead / 1 behind; GitHub marks it dirty / not mergeable. Exact latest-head CI has no green run. Earlier green run 48657767135 belongs to an older head 16775b8649cc92d9c6caff333a7d2a275eddfd16 and is not reusable. Keep #47 draft; no merge or rebase. Browser/microphone/mobile acceptance remains unrun.
- Concurrent PR #50 is Pita Libanais branding/location data, not PPP public work. It was not modified or merged. Its observed CI run [48658541956](https://github.com/takatakca/pppmtl/actions/runs/48658541956) failed TypeScript; this separate brand change remains outside this PPP closeout.
- Other distinct-brand PRs #43 (OOEUF) and #45 (Po Poulet) remain untouched. Stale audit PRs #38/#40/#41 and old #36 remain open pending reconciliation. #39 is closed as superseded by merged #48.
- PPP status remains **SOURCE CHANGES + DOCUMENTATION CI GREEN; PRODUCTION LIVE SHA NOT VERIFIED; NOT FINALIZED**. Matt's exact next step remains an approved read-only Coolify view or authorized timestamped /healthz probe returning the served SHA, plus separate production/merchant evidence.

## 10 décembre 2026, 17 h 15 HNE — Photos du menu et preuves publiques

Les domaines pppmtl.com et www.pppmtl.com ont servi le SHA 240d64b1613a6e1d2d87203f60e2c3089c61c797 le 10 décembre à 17 h 04 min 47 s HNE. Les deux sites dirigent Carrières et Franchise vers Contact, Connect vers les offres, et présentent 25 URL au sitemap. Les 42 pages publiques ont répondu 200. Les 67 ancres internes testées sont valides. Les sept pages contrôlées avec axe-core, en format mobile, passent les règles automatiques WCAG 2/2.1 A et AA testées. Le panier invité atteint la caisse en lecture seule. Le journal du ticket [nº 37](https://github.com/takatakca/pppmtl/issues/37#issuecomment-7602085795) a été relu dans [Drive](https://docs.google.com/document/d/1M9aEd9S-IN-oH_ZcMB5i5cCFgd5Q2CFCXzACnQxP83k/edit).

Une mesure mobile sur la production a identifié la photo officielle du trois morceaux comme élément LCP. Elle était téléchargée à 6,2 s et affichée à 13,5 s. Le rendu serveur gardait les photos transparentes jusqu’à leur chargement dans React. Le changement de cette branche laisse le navigateur afficher la photo par-dessus le visuel de remplacement dès son décodage. Les cartes du catalogue peuvent choisir les fichiers officiels de 400 ou de 1 200 px selon la largeur et la densité d’écran. Les 168 paires existent et leurs largeurs ont été vérifiées. Confirmer le SHA déployé puis ouvrir /menu sans JavaScript sur mobile et vérifier la photo sélectionnée. Le navigateur doit continuer de proposer les grandes images aux écrans denses.

Le flux Clover public contient 195 articles, 18 catégories et 226 groupes de modificateurs. L’instantané de main comporte 178 articles. Les 176 articles communs, les 18 catégories et les 226 groupes sont identiques par identifiant et contenu. Les 19 identifiants ajoutés et les 2 retirés nécessitent une décision d’assortiment par marque. Le catalogue mobile affiche 173 produits. Les deux flux ont une portée différente. Les six preuves opérationnelles et les décisions commerciales documentées restent ouvertes. Avis de fin NON ENVOYÉ.

## 2026-12-10 17:03 HNE — PPP public release work completed; project NOT FINALIZED

**Repository/source of truth:** takatakca/pppmtl, release branch main. Latest source main at the start of this closeout: 95d745676c1f4ca848fb54acae9f6403c6c91b47. The canonical notes were read before changes. No JOURNAL-AGENTS / RELEVE file exists in the repository tree; WORKLOG.md and this handoff are the journal equivalents. Google Drive is unavailable in the connected session (existing status DISABLED_BY_ADMIN / NOT_AVAILABLE); GitHub is the only updated record.

### Code changes merged and verified

- PR #42 merged at 0f21fe54f5b8f03da70d3eae76e9702c444da7c9; main CI 48655264318 SUCCESS.
- PR #44 merged at 240d64b1613a6e1d2d87203f60e2c3089c61c797; reconciled PR head e10fe9542eed3b418d39b2d3965298cc93ca20ec, exact-head CI 48656062112 SUCCESS and main CI 48656409969 SUCCESS. Career and franchise CTAs now route to /contact, not the restaurant/kitchen phone line. **Correction to the earlier 16:49 note below:** that note describes an intermediate branch state; the final merged commit removed the phone CTA. The general/corporate inbox is still identified in code as a legacy fallback and is not a confirmed permanent corporate contact.
- PR #46 merged at 80a41382f74a82648db57a7ff421f117f20d51e1; final PR head e2808d75950e6995da0ec57be989d2af3469c361, exact-head CI 48656847325 SUCCESS and main CI 48657091687 SUCCESS. Location detail pages now scope navigation/footer/order channels to that location; temporary/closed states and Spanish controls are clearer.
- PR #48 merged at 256e200a2edc933e165381d05eb83928fb8c8c0d; final PR head 057cf432e7fca743fe1772ef12b110789731f07a, exact-head CI 48657459527 SUCCESS and main CI 48657663436 SUCCESS. Combo #6–#8 descriptions no longer promise a fries substitution absent from the published item names; prices, item IDs, images and modifiers were not changed. Stale duplicate PR #39 was closed with a superseding note to #48; its history was not rewritten.
- PR #49 merged at 95d745676c1f4ca848fb54acae9f6403c6c91b47; exact-head CI 48657786223 SUCCESS and main CI 48657984133 SUCCESS. Accessibility improvements: semantic definition-list order, keyboard access to the food-photo region, accessible external channel names and contrast improvements on five routes. PR report: axe scan zero violations across 25 routes at 390 px; manual review still required.

### Production / public verification — NOT PROVEN at latest main

The last exact direct public health evidence recorded in issue #37 comment 7601719326 was at **16:52 HNE**, before #44/#46/#48/#49 merges: GET https://pppmtl.com/healthz returned HTTP 200 with runtime SHA 361439ca2fed9c950b1017e60bd3d77376c0675e. The later production SHA for main 95d74567 has **not** been verified. The public web verifier could open the homepage and /menu, but /healthz and /sitemap.xml were inaccessible; the connected work container cannot resolve pppmtl.com, which is an environment limitation, not evidence of an outage. The web crawl surfaced 173 items / 17 categories, but it also still showed “Web app preview · demo content” and a “Subscribe” footer that do not match the current source (AppMenu is backed by real popular menu items and the footer states email offers are not available). Treat this as a served-markup/cache discrepancy, not a passing deployment check.

Main CI 48657984133 is green 2/2 on 95d74567. Coolify Actions fallback 48658131376 is **SKIPPED**. The deployment guide explicitly says native Coolify auto-deploy and Actions fallback must not both be active. Native Coolify is only documented as historically enabled (2026-10-26); there is no connected Coolify management tool or authenticated read-only session here. Do not activate the Actions fallback to work around the missing access.

### Public business and competitor findings

Current public PPP crawl: home/menu describe 173 products and 17 categories. Offers page lists zero live deals; Rewards explicitly says points are not being earned/tracked and registration is unavailable. Gift-card online purchase is not available. Do not claim offers, loyalty, gift cards or subscriptions are operational. Current source routes Careers/Franchise to Contact; the contact implementation's on2go.ca@gmail.com is documented as a legacy fallback and needs Matt's approval as a permanent channel.

Direct NDG competitor Pizza Expresso advertises an always-on 2-for-1 on pizzas, free delivery in a declared zone, a $5 coupon on orders of $30+, and typical 30–45 minute delivery; its menu publishes family combos, hours and delivery areas (official specials: https://pizzaexpressondg.com/en/specials/, official menu: https://pizzaexpressondg.com/en/menu/). PPP's current public offers page says zero deals. This is a clear conversion/price-promise gap; do **not** copy competitor promotions without Matt's margin/eligibility approval. No Lighthouse/PageSpeed/Core Web Vitals run was available, so no LCP/INP/CLS claim is made.

### Remaining owner/operator gates

1. **Exact LIVE SHA:** Matt must provide an approved read-only Coolify view (or an authenticated public /healthz probe with timestamp) to prove the running SHA after 95d74567, and confirm which documented deploy mechanism is active. Preserve the no-double-deploy rule.
2. **Production operations:** verify runtime variable-presence flags without reading values, PostgreSQL migration history and backup/restore, Clover merchant/checkout credentials presence, signed webhook/replay, durable order/worker behavior, print-once output, SMTP and per-marketplace merchant status. CI only exercises ephemeral PostgreSQL/tests; it is not production certification. No paid order/refund was run.
3. **Catalogue owner decisions:** Poutine Steak master store price $7.56 vs Clover $9.00; whether the three Chef's Choice bowls belong on PPP Direct; 14 other master items absent from Clover/site mapping; six active product images without Clover photos and official Canva files needing visual verification. Keep disputed price and unmapped SKUs unchanged.
4. **Corporate contact:** Matt to confirm a permanent monitored contact email/URL for Careers, Franchise, press and corporate enquiries; current legacy mailbox is only a fallback.
5. **ON2GO / host expansion:** supply authenticated ON2GO/Contabo management access, the complete exact .on2go.ca host list, verified zero-cost terms and each official logo. Preserve MX/SPF/DKIM/DMARC; no DNS or TLS change was made.
6. **Feature readiness:** Rewards/LOY4LTY, scheduling, group orders, coupons and email capture remain inactive or unverified; keep truthful “in preparation/not available” copy until backend, merchant, owner economics/terms and end-to-end proof exist.
7. **Privacy:** Loi 25/legal review, FR/EN/ES disclosures, persisted consent and operational access/correction/deletion workflow remain partial/unverified.
8. **PPP Express / Voice:** PR #47 remains DRAFT with 5 commits ahead and 2 behind current main; it requires history-safe reconciliation plus real mobile/browser/microphone and voice-order acceptance. The older #36 remains a stale draft; do not merge either automatically.

Open PRs after this audit: #47 (PPP Express/Voice draft), #36 (older Express draft), #38/#40/#41 (stale documentation audits), #43 (OOEUF; separate brand—do not touch), #45 (Po Poulet; separate brand—do not touch). No changes were made to these branches in this session. Final completion email is held; **do not send** until verified production and operational completion and Matt's separate explicit go-ahead.

---

PR #46 integrates the public contact, navigation and accessibility changes already merged by #44 (240d64b1). The prior location branch head b2b658d8 passed both CI jobs. Verify the combined head and public runtime.

## 2026-12-10 — PPP storefront and location-page continuation

PR #42 merged at 0f21fe54. Its final CI 48654999650 passed both jobs. The 16:49 HNE public health check still served 361439ca. HTTP audit at that baseline returned 200 for 44 first-party URLs including all 23 sitemap entries, and 324 distinct image URLs. The /around-the-web canonical, Open Graph and breadcrumb had a localhost origin; the corrected server rendered all three against the requested host in isolated tests.

Follow-on: location detail headers, mobile navigation and footers now use the viewed restaurant for local information. NDG and Saint-Léonard keep their existing distinct marketplace URLs. Closed and future locations do not offer local ordering, and the Hochelaga detail follows the registry's temporary closure status. Spanish ordering controls now use explicit strings and existing product translations where available. Six locations were tested in Chromium at 390 and 1440 px, including the DoorDash links, keyboard focus target, and Spanish order title, search and pickup controls. Check the CI and public runtime after release. Remaining operational gates and photos are tracked in issue #37. Completion email held.

## 10 décembre 2026, 16 h 49 HNE — PPP, reprise de la PR nº 44

La fiche maître et le ticket [#37](https://github.com/takatakca/pppmtl/issues/37) rattachent Pizza Montréal et PPP au même dépôt. En début de reprise, le domaine public servait le commit `361439ca2fed9c950b1017e60bd3d77376c0675e`. Les 42 pages du contrôle HTTP répondaient en 200. Sur 41 pages, le lien Franchise pointait vers une ancre absente. Le formulaire en pied de page ignorait l'envoi. Carrières et Franchise affichaient une confirmation sans remettre la demande à PPP. Le titre espagnol de l'accueil restait en anglais.

La [PR nº 42](https://github.com/takatakca/pppmtl/pull/42), publiée simultanément, a été fusionnée dans main au SHA `0f21fe54f5b8f03da70d3eae76e9702c444da7c9`. Sa version du menu mobile, du pied de page et des liens constitue la base retenue. Le premier commit de la [PR nº 44](https://github.com/takatakca/pppmtl/pull/44), `fea0f3411b9e448c70761baaf72fb95b16e3f49d`, a passé la [CI](https://github.com/takatakca/pppmtl/actions/runs/48655109202). La réconciliation conserve les deux historiques. Le complément utilise le numéro public de PPP pour les demandes d'emploi et de franchise, renvoie aux offres depuis la page Connect, traduit les titres et actions principales du menu et de l'accueil en espagnol, améliore les contrastes, les noms accessibles et la navigation clavier, puis ajoute Aide et Récompenses au sitemap.

Build réconcilié testé dans Chromium à 390 × 844 et 1 366 × 900. Vérifications des destinations, de la fermeture du menu avec retour du focus, des liens téléphoniques, des titres FR/EN/ES, des fiches produit et de la largeur du document. Sur sept pages à 390 px, axe-core ne relève aucune violation des règles WCAG 2/2.1 A et AA testées. Cela couvre l'accueil, le menu, Carrières, Franchise, Contact, Saint-Léonard et la commande. La vérification ne comprend aucun appel, aucune soumission ni transaction. La production et la CI de la réconciliation sont à confirmer séparément dans le ticket nº 37.

Les six certifications opérationnelles restent ouvertes : PostgreSQL et restauration, commande et paiement Clover, webhook signé, remboursement, impression cuisine et réception SMTP. Réutiliser les justificatifs existants dans les consoles autorisées. Les photos officielles et exceptions du catalogue restent dans la PR nº 39, les prérequis Express et métier dans la PR nº 36 et le statut local Saint-Léonard dans la PR nº 41. Le benchmark Pizza Pizza, 5050 rue Jean-Talon Est, montre une fiche avec horaires et services par succursale. Une validation opérationnelle de Saint-Léonard reste nécessaire. Avis de fin NON ENVOYÉ. [Journal Drive](https://docs.google.com/document/d/1M9aEd9S-IN-oH_ZcMB5i5cCFgd5Q2CFCXzACnQxP83k/edit).

---

## 2026-12-10 16:47 HNE — PPP PR #36 continuation audit — NOT FINALIZED

Re-read `AGENTS.md`, the top of `WORKLOG.md`, and canonical handoff/status/queue/deployment/decisions. GitHub connector is available. Google Drive remains `DISABLED_BY_ADMIN / NOT_AVAILABLE`; no Drive note was read or updated.

PR #36 “PPP Express — favorites and repeat orders” is OPEN / DRAFT / UNMERGED and GitHub reports `mergeable=false`. PR head is `31862cfecce7826e3205d14517d93f5964e6f54b`; recorded base is `1d368f1499d6cfc79580dfa879ba2acb037a6e18`. Current main observed at audit start: `2784fba1d97b3f414d4cfaf4caff8c7e78ca9a98`. Main has 20 commits beyond the historical PR base; PR and current main have diverged (PR side ahead 184 and behind 20 in compare). Preserve published Lovable history. No merge/rebase or feature push.

Exact PR-head CI [48170817390](https://github.com/takatakca/pppmtl/actions/runs/48170817390) SUCCESS 2/2: Nitro build, TypeScript, lint, Vitest, ephemeral PostgreSQL migrations, limited role, tenant isolation, atomic payments, worker leases, durable Clover order and courier dispatch checks. Vitest 35 files passed / 4 skipped; 326 tests passed / 14 skipped; Express tests 4/4; Voice tests 31/31. CI is not browser/mobile or production proof.

Express favorites are browser-local only; TAKATAK customer repository remains disabled (`backendEnabled=false`), so no cross-device account sync. Voice code parses EN/FR/ES and requires normal item review/confirmation; voice does not trigger payment. Browser speech, mobile UX and full order E2E remain untested.

Rewards R: blocked/not run; /rewards remains inactive; LOY4LTY issue #5, merchant install/webhook, Food Hub bridge, approved economics/terms and authoritative refund/idempotency contract remain open.
Schedule H: blocked/not run; no PPP scheduledAt/slot/capacity contract. NDG Clover OLO URL does not prove enabled service or Saint-Léonard capability. Owner must choose external OLO handoff vs server-authoritative schedule.
Group G: blocked/not run; no durable tenant-scoped groups/invitations/roles/payer/shared cart/cancellation contract. No localStorage substitute.
Privacy/consent and coupon redemption need browser/legal validation and owner-approved terms. Production SHA, DB, backup/restore, signed webhook, print-once and real payment/refund remain unverified. Opera/browser access was previously declined; do not retry.

Documentation-only audit note: `docs/agent-notes/2026-12-10-pr36-continuation-audit.md` (commit `373fd7e3af7dbe4c21b989bf98a56bdbd78689a0`). Work claim logged on main at `361439ca2fed9c950b1017e60bd3d77376c0675e`. The current documentation head must receive its own CI before certification. No source changes, merge, deploy, production/merchant mutation, payment/refund, Android signing/upload, or email.

Next: reconcile 20 main-only commits without rewriting history; obtain owner contracts/approvals for Rewards, Schedule, Group, privacy and coupons; run authorized isolated-preview browser/mobile acceptance; obtain read-only production evidence and separately authorized payment/refund test. Do not send TERMINÉ email before actual completion.

---

## 2026-12-10 — PPP public storefront, 16:37 HNE continuation

Baseline verified directly on pppmtl.com/healthz and main: `361439ca2fed9c950b1017e60bd3d77376c0675e`. The public order page displayed the inactive Subscribe form and linked Franchise to a missing local anchor. Classic Poutine opened its size and modifier controls. This release candidate repairs the navigation, uses the already-reviewed footer implementation from PR #36, and replaces the simulated phone cart with three live catalogue shortcuts using the existing item sheet. It keeps the install action when supported and removes the inactive Rewards claim from the homepage social description.

Check release CI and the public runtime independently. The dated outcome and continuation instructions go on issue #37 and the existing Drive PPPMTL technical log. Catalogue/photo approvals and merchant evidence are still required for whole-project certification. Completion email held.

## 2026-12-09 20:16 HNE — Matt directive (c): ON2GO domain / restaurant-host expansion — BLOCKED, no changes to hosting

Matt's explicit decision: create `pppmtl.com` as a domain in ON2GO (ON2GO/Contabo server), connect it to the existing PPP site at no cost, then replicate the site to the other restaurant-name `.on2go.ca` hosts, each with its own logo.

**Read-before-work:** re-read `AGENTS.md`, `WORKLOG.md`, this handoff, `docs/PROJECT_STATUS.md`, `docs/TASK_QUEUE.md`, `docs/DEPLOYMENT.md`, and `docs/DECISIONS.md`. The repository already documents one multi-brand codebase with brand-by-host routing, individual host appearance/canonical SEO, and a historical Coolify application on Contabo vps2 (209.145.49.63), with `pppmtl.com` / `www.pppmtl.com` previously attached. That is historical configuration evidence, not proof of the present ON2GO panel, domain inventory, server assignment, or current DNS/TLS state.

**Access/results:** GitHub repository access is available. Google Drive Library search for PPP/pppmtl/ON2GO project notes returned no results; the Google Drive connector reports `DISABLED_BY_ADMIN`, `NOT_AVAILABLE`, `installed=false`, so canonical Drive notes could not be read or written. The connected local browser requires user approval/login and access was declined; do not retry that path in this session. No authenticated ON2GO, Contabo, DNS-provider or Coolify management capability is available in the connected tools. Public repo reads only cannot create domains, edit DNS, attach hosts, issue TLS certificates, or inspect server configuration.

**Decision:** no domain created, DNS changed, site copied, logo uploaded, deployment run, payment made, or customer-facing setting changed. No paid plan or upgrade was selected. This is a blocked preparation/audit, not completion. The latest observed PPPMTL CI run on `main` is [48411590557](https://github.com/takatakca/pppmtl/actions/runs/48411590557), SUCCESS for SHA `67914b0db2dca657aa38a17a419cb24396b231be`; the Coolify deploy workflow for that SHA was SKIPPED, so this audit has not deployed anything.

**Required next access/inputs:** Matt must provide an approved, logged-in ON2GO/Contabo management session or the appropriate connector access (without sharing passwords in chat), and identify the exact complete list of restaurant-name `.on2go.ca` hosts to create. Before any write, inspect existing domain ownership/availability, DNS zone and current records, hosting/app target, free-tier/zero-cost confirmation, TLS support, and rollback path. Preserve all existing MX/SPF/DKIM/DMARC records. Confirm the authoritative logo file for each restaurant; do not reuse the multi-brand Canva banner or infer a logo from an old sheet. Then add only the approved hosts to the existing brand-by-host configuration, validate each host/logo/canonical metadata and CI, and deploy only after explicit verified release gating. No end email until production hosts are independently LIVE and certified.

## 2026-12-09 — Pita Libanais continuation audit (GPT-6)

**Current GitHub source HEAD at audit start:** `1d368f1499d6cfc79580dfa879ba2acb037a6e18` (`main`); CI run [47857159501](https://github.com/takatakca/pppmtl/actions/runs/47857159501) SUCCESS; no open PRs or open issues returned. Re-read AGENTS, WORKLOG, handoff, project status, task queue, deployment and decisions before action.

**Verified correction:** the Pita Libanais public shared-platform page already exists at `https://www.pppmtl.com/marques/pitalibanais` (current web crawl). It shows family four-plate/four-pita bundles, two-person combos, shish taouk/shawarma subs, poutines and pizzas, NDG/SL hours, Hochelaga “call for hours”, group phone and an Order online CTA. The crawler could not open the page directly; this is indexed page evidence only, NOT a checkout or order test. This is the shared PPPMTL route, not proof `pitalibanais.ca` is purchased or hosting a standalone site.

`src/config/brands.ts` has Pita Libanais at lines 633–722, with two menu rails (4+6 dishes), NDG/SL/Hochelaga shared kitchen entries, phone/email null and all listed DoorDash/Uber Eats order links `live: false` (DoorDash marked inactive POS outage; Uber Eats hidden). Do not turn links on without current platform evidence. ON2GO crawl still shows hours differing from code (NDG 16:30–03:15; SL 09:00–23:00); no external edits made.

**Owner gates remain:** `pitalibanais.ca@gmail.com` mapping is unconfirmed; recorded TAKATAK OTP test 2026-10-30 rejected it as “Email address not found” and no login/workspace identity was completed. No dedicated master fact sheet found in recorded audit. Do not create/claim social or listings using this mailbox, do not merge with Pi Pita, and do not publish unverified location/hours. Standalone `pitalibanais.ca` is “à commander”; no purchase/payment/DNS action. Boustan benchmark captured (classic/SAJ/oven-baked pitas, trio combos, bowls, sides, kids, desserts and group boxes); Pita's family bundles and shawarma crossovers remain a differentiator. Details and sources: ${noteLink}

**Drive blocker:** Google Drive connector was discovered but is `DISABLED_BY_ADMIN`, `NOT_AVAILABLE`, not installed. Therefore the canonical Drive journal could not be read or updated. No code change, merge, deploy, external post, account claim, payment, DNS or order was performed. Next: admin enables Drive; Pierre/Matt confirms mailbox mapping and current location facts (especially Hochelaga); then continue live-capture-first under item-specific approval. Do not claim 100% completion or live ordering verified.

---

# PPPMTL — AGENT HANDOFF (read first)

## 2026-12-05, 21:29 HE — Deals / Rewards LIVE, PR #34 / issue #35 CLOSED (owner browser evidence)

**Source-of-truth closure, supersedes the earlier pre-deployment notes immediately below.** Matt personally opened `https://pppmtl.com/` in a browser **5 Dec 2026 at 21:29 HE (America/Toronto)** and confirmed the homepage nav **Deals → /offers** and **Rewards → /rewards**. Both destination pages loaded successfully.

| Nav | Old target and defect | Corrected route | Owner-observed live content |
|---|---|---|---|
| Deals | `#deals`, no matching section (promotions rail uses optional `#offers`) | `https://pppmtl.com/offers` | Page title **Offers & Deals \| PPP Pizzeria NDG Montréal**, heading **DEALS ON NOW — 0 ITEMS**, no discounts running |
| Rewards | `#rewards`, homepage-only anchor, not an independent route | `https://pppmtl.com/rewards` | Page title **PPP Rewards \| PPP Pizzeria Montréal**, heading **REWARDS ARE ON THE WAY**; no points earned/tracked and registration unavailable |

PR [#34](https://github.com/takatakca/pppmtl/pull/34) **merged to `main` at `2e8ec2dd45663026d841d942bc5481b43a4c31e7`**. Quality and PostgreSQL source CI [47598122336](https://github.com/takatakca/pppmtl/actions/runs/47598122336) passed on PR head `ac8f4cc24b8adb3bb5db074bc5f62c4b418a632e`; post-merge CI [47598229264](https://github.com/takatakca/pppmtl/actions/runs/47598229264) passed on the merge SHA. The source changes cover desktop/mobile header links, a truthful public rewards page (FR/EN/ES), footer, homepage CTAs, promo ticker, and regression tests. No payment/secret/DB/DNS changes. Release-verification issue [#35](https://github.com/takatakca/pppmtl/issues/35) **closed as completed** with the owner's timestamped evidence.

**Attribution/scope:** This is a direct **owner-confirmed live functional deployment**, not an independently captured `/healthz` response or raw Coolify running SHA. The visible link/content fixes prove the new behavior is served; **no new exact runtime SHA was read by this agent**. Do not reopen #35 solely because the earlier tool/crawler could not access the new routes. This closure does not certify a paid Clover transaction, refunds, receipt/printing, or production DB backups; track those separately.

**Next:** preserve the now-working links and closed-account policy; separately validate merchant-authorized payment/refund, durable backup/restore, and operational integrations before claiming whole-platform production readiness. The full chronology is in WORKLOG.md and the existing [Google Drive project journal](https://docs.google.com/document/d/1M9aEd9S-IN-oH_ZcMB5i5cCFgd5Q2CFCXzACnQxP83k/edit).

---


## 2026-12-05 — Current security follow-up and documentation reconciliation (GPT-6)

Re-read current `main` at start: `1ce5e0d21f162bb4f0dedfe52e8e1d5162d1d651` (PR #33 merged), CI [47589551658](https://github.com/takatakca/pppmtl/actions/runs/47589551658) SUCCESS, no open PRs/issues. Full branch listing contains working/historical branches; preserve Lovable git history and other agents' code. Read `AGENTS.md`, `WORKLOG.md`, handoff, canonical docs and pre-existing project Google Doc.

**Important factual correction to the older October handoffs:** `src/lib/orders/database.server.ts` now configures a runtime PostgreSQL pool when `DATABASE_URL` exists; `durable-orders.server.ts` implements transactional order persistence and Clover webhook/outbox state, while `order-store.server.ts` is a bounded *cache*. The current checkout readiness also requires Clover merchant, checkout, webhook and REST credentials. Do not repeat the October blanket claim that no durable adapter exists, or the opposite unproven claim that production credentials, paid transaction, title/print/refund and backups are fully verified.

**Project Drive evidence already present before this task:** the existing [PPPMTL technical Google Doc](https://docs.google.com/document/d/1M9aEd9S-IN-oH_ZcMB5i5cCFgd5Q2CFCXzACnQxP83k/edit) contains a Codex entry dated **5 Dec at 19:47 Montréal**, reporting a live exact-SHA match on `https://pppmtl.com/healthz` to `1ce5e0d`, repeat network/browser check, 39 built homepage assets, `/marques/ppp` redirect, mobile guest cart/checkout in FR/EN/ES with $19.49 display, **no submitted or paid order**. This current session could read the menu from a crawl but could not independently fetch live `/healthz`; do not invent a newer Coolify running SHA.

**Verification completed after the initial handoff:** exact new source SHA `b548b0dd1b6cbdf926cd6fd0cf192090e3c2ab82` passed BOTH GitHub CI jobs in [47597321884](https://github.com/takatakca/pppmtl/actions/runs/47597321884) (Nitro, TypeScript, lint, security/app tests, PostgreSQL 16). The existing PPP technical Google Doc was appended successfully. The shared central TAKATAK live journal refused append operations with HTTP 400 `FAILED_PRECONDITION` on revised and unguarded writes; did not overwrite it. **Current GitHub code/notes HEAD after this entry must be checked independently.** Prior Codex proof of deployed SHA `1ce5e0d` is not proof the new source code is deployed.

**New source delta:** client receipt `OrderView.paymentUrl` previously returned an unpaid order's raw Clover URL, despite the durable DB checkout-session attach already requiring HTTPS `clover.com` host. Commit `55c32b559684b25767136fc388f9da14581918ac` introduced pure `src/lib/orders/payment-links.ts` `safeCloverCheckoutUrl` (HTTPS, exact Clover registrable domain/subdomain, no embedded userinfo, max URL length). Commit `0e345fb7c63b09aa3bf4ccf8b6c3494c369f263f` applied it to the read-only receipt projection. Commit `b548b0dd1b6cbdf926cd6fd0cf192090e3c2ab82` adds regression tests against malicious, deceptive and malformed URL destinations while allowing real Clover-hosted URLs. BMO `interac.payUrl` remains separate and unmodified. No payment request, credential, merchant data or production setting was changed. Source CI [47597321884](https://github.com/takatakca/pppmtl/actions/runs/47597321884) was running at note-authoring time; verify its conclusion before release.

**Next:** verify exact new HEAD source CI; inspect authoritative deployed SHA in Coolify or `/healthz` *after* normal native deployment. Test a guest flow up to—but not through—a paid transaction unless owner approval and merchant reconciliation is available; verify production DB, HMAC, queue, outbox and controlled refund separately. Preserve latest open/closed accounts/gift card/BMO operational decisions. See `docs/DEPLOYMENT.md`.

---


## 2026-12-05 — Production release identity (Codex)

PR #32 merged at `389d7112` and its 39 hashed homepage assets match CI. The live storefront serves the guest copy. The checkout journey reached the Clover payment option, total $19.49. The owner requested verification up to checkout only. The newly deployed health response reported a null build SHA, so the server now checks Coolify's `SOURCE_COMMIT` at runtime when the build lacks a revision. Follow the release PR for the actual public response after merge.

## 2026-12-05 — Customer storefront verification (Codex)

Base main was `ebcad495`. Production returned 200 on the storefront, menu, health and mobile
catalog. The catalog advertised 173 items in 17 categories, card enabled and Interac disabled.
The PPP brand alias returned 404 and the homepage promoted closed accounts. This branch fixes
both and adds the build revision to the public health response (`null` if unavailable).
Implementation `0e2f03e` passed [PPPMTL CI 47588614878](https://github.com/takatakca/pppmtl/actions/runs/47588614878). Follow [PR #32](https://github.com/takatakca/pppmtl/pull/32) for deployment and subsequent checks.
Check the merged SHA against `/healthz` and follow the PR for CI and live checkout evidence.
A card-enabled catalog alone does not attest a payment, printed ticket or refund.

## 2026-11-21 (later) — Native MontrealHub app in mobile/ (Claude, branch claude/montrealhub-native)

Real native app (Expo SDK 57, React Native) for iOS + Android in `mobile/`, same recipe as BesoinAvocat's
`mobile/`. Same package `com.pppmtl.montrealhub`, version 2.0.0 / versionCode 100, so it can later REPLACE the
PWABuilder wrapper as an update. Do NOT upload it while the wrapper is in review at Google Play / Amazon.
Site side (needs a deploy of main): `src/routes/api/mobile/v1/` (catalog GET; orders check/place/status/cancel POST),
`src/lib/mobile/*.server.ts`, `public/app-return.html` (Clover sends the customer back to `montrealhub://order/<id>`).
Orders go through the same `order-service` (`submitOrder(id, { returnTo: "app" })`), guest only, each one guarded by
an HMAC token (`signOrderGrant`, `PPP_ORDER_ACCESS_SECRET`) kept in the phone's secure store. When Clover keys or the
secret are missing, the catalog says `onlineOrdering: false` and the app offers phone / delivery apps.
CI: `.github/workflows/mobile.yml` builds `MontrealHub-native-test.apk` + unsigned AAB + iOS simulator build (free).
Root eslint/prettier ignore `mobile/`. Signing for the stores: owner's PC only (mobile/README.md). Apple: needs account.

## 2026-11-21 — MontrealHub store app (Claude, branch claude/foodhub-android-app)

Owner named the pppmtl.com store app **MontrealHub** (not "FoodHub": a UK Foodhub app already exists).
Android package `com.pppmtl.montrealhub` generated with PWABuilder (Trusted Web Activity of https://pppmtl.com/).
Signing keystore + passwords stay ONLY on the owner's PC (never in Git/Drive). Static files added:
`public/.well-known/assetlinks.json` (upload key D0:06:91:…:22:88), `public/privacy.html`, `public/data-deletion.html`.
Next: once Google Play App Signing is on, append Google's app-signing SHA-256 to `sha256_cert_fingerprints`, then
verify https://pppmtl.com/.well-known/assetlinks.json. Store listings: Google Play + Amazon (Groupe TAKATAK accounts).

## 2026-11-01 (later) — Interac through BMO Instant Payments, ready for keys (Claude, main 47f8c94)

Owner: Interac replaces debit; PPP **requests** the money from its **BMO** business account via BMO's API (dev
account applied, keys Monday 2026-11-02). Built in `src/lib/payments/bmo/` against BMO's published spec (Instant
Payments - CA 4.3.1, Push Notifications 1.1.0): pain.013 request at order time (`requests.server.ts`), AES-256-GCM +
RSA-OAEP payload encryption (`crypto.ts`), OAuth code flow "Connect BMO" (`/auth/bmo/connect` admin only →
`/auth/bmo/callback`), tokens sealed in `ppp.integration_tokens` (migration **0004**, owner must apply + grant), push
`/api/public/webhooks/bmo` (`BMO_PUSH_SECRET`) + 60 s poll from `src/server.ts`; settled ACSC/ACCC for the exact
amount → `markInteracPaid` (one Clover order). Tablet `/admin/interac`: BMO banner, status, "Send BMO request again".
Manual buttons unchanged. Food Hub's Interac (customer-push) is NOT used for pppmtl.com (owner, 2026-11-01).

**Verified:** 262 tests incl. 14 BMO (fake BMO with real encryption both ways) and 2 BMO on real PostgreSQL as
`ppp_app`; build, typecheck, eslint 0 errors; built server: routes answer (connect without admin → sign-in, forged
callback → failed, push GET 405, push without secret 503), tablet shows the BMO banner. **NOT verified:** any real
BMO call; open points listed in `docs/integrations/interac.md` › "To confirm on the sandbox".

**Next:** owner follows the Monday checklist in `docs/integrations/interac.md`; first sandbox request, then fix any
format detail BMO reports. Cash for verified accounts: plan only (`docs/integrations/cash-verified-accounts.md`).

## 2026-11-01 — Interac e-Transfer (manual) + Sign in with TAKATAK, both OFF until configured (Claude, main b57381b)

**Interac (b57381b):** checkout offers "Interac e-Transfer" only when `INTERAC_REQUESTS_ENABLED=true` AND the
PostgreSQL store is set (or Clover sandbox). E-mail required. `submitInteracOrder` (order-service.ts) prices via
`priceForInterac` (same Clover pricing as card), stores the order unpaid with `interac {status, amount, lines}`,
texts `INTERAC_ALERT_PHONE` + the customer (Twilio, `src/lib/notifications/sms.server.ts`). Tablet
`/admin/interac` (requireAdmin): Request sent → Paid (row-locked `mutateStoredInterac`; one open Clover order via
`createCloverOrder` + `addCloverLineItems`, title `… · INTERAC`, one print) → `sent_to_kitchen`, or `kitchen_failed`
with "Send to kitchen again" (resumes from the failed step). Cancel only before Paid. Owner guide:
`docs/integrations/interac.md`.

**Sign in with TAKATAK (f955887):** Continue with Google → takatak.ca (OAuth 2.1/OIDC, PKCE + nonce, JWKS-verified)
→ signed HttpOnly session → prefilled checkout; orders keyed by TAKATAK `sub`. Off until `TAKATAK_OAUTH_CLIENT_ID` /
`SECRET` exist (`docs/IDENTITY_INTEGRATION.md`).

**Verified:** 248 tests incl. real PostgreSQL as `ppp_app` (two simultaneous Paid → one Clover order); build,
typecheck, eslint 0 errors; built server + Chromium: e-mail required, order page shows the amount, tablet shows
"Paid · NOT in the kitchen" + retry (Clover 401 with fake keys, expected). **NOT verified:** real Twilio text, real
Clover order/lines/print via the REST token, how the register taxes these custom lines, anything live — Coolify has
not deployed since 22206ee (owner: server down).

**Next:** owner's server back → redeploy main → `/healthz` + checkout; then the switch-on list in
`docs/TASK_QUEUE.md` (2026-11-01).

## 2026-10-31 — Courier dispatch for website delivery orders (Claude, branch `claude/courier-dispatch`, NOT on main)

Restaurant-side "Find a driver" on the kitchen tablet: `/admin/dispatch` (admin session). For a PAID website
DELIVERY order it quotes **DoorDash Drive** and **Uber Direct** side by side (fee, courier available now, pickup and
drop-off ETA, CHEAPEST / FASTEST badges; CLOSEST only if a provider reports a courier distance — neither quote does),
books the chosen quote (real delivery + tracking link), cancels, refreshes, and takes status webhooks at
`/api/public/webhooks/doordash` (Authorization header = `DOORDASH_WEBHOOK_SECRET`) and `/api/public/webhooks/uber`
(HMAC `x-uber-signature`, `UBER_DIRECT_WEBHOOK_SECRET`). **Skip** has no public courier API: manual "book in the Skip
portal" card. **My driver**: no fee, saved list `PPP_OWN_DRIVERS`, optional Twilio text. Code: `src/lib/delivery/`,
guide: `docs/integrations/couriers.md`. The dispatch record lives in `ppp.orders.order_document.dispatch` (row-locked
update, one live courier per order): **no SQL / grant for the owner to run**. Reuses `src/config/delivery.ts`
(RESTAURANT_COORDS, postalCodeOf, distanceKm, deliveryAddressLine). Also: the customer sign-up popup no longer opens
on `/admin/*`; admin sign-in accepts `?next=/admin/dispatch`; CI database job also runs `dispatch.pg.test.ts`.

**Verified:** build, typecheck, eslint (0 errors), vitest 223 passed; CI run 41207103691 on 9b7ee1c green, including
real PostgreSQL 16 as the limited role (dispatch survives a restart, webhook lookup, tenant isolation, two tablets
booking at once → one courier). Built server + Chromium at 1280×800 and 800×1280: board, Find a driver, own driver
assigned, unpaid order refused. **NOT verified:** any real DoorDash/Uber/Twilio call or webhook (no keys yet).

**Next:** lead reviews and merges the branch; owner opens DoorDash Drive (sandbox first) and Uber Direct (test mode),
sets the env vars of `docs/integrations/couriers.md` §7 in Coolify, registers both webhook URLs, then books one test
delivery per provider from `/admin/dispatch`.

## 2026-10-31 — Checkout revamp with tip and website delivery (Claude)

New checkout (`src/routes/checkout.tsx` + `src/components/checkout/*`): pickup (Google embed map, directions, Locate me distance) or delivery (OpenStreetMap address search, Locate me, served-area check from `src/config/delivery.ts`, map preview), contact with email (passed to Clover), tip chips, exact totals (`src/lib/pricing.ts`), pinned mobile pay bar. Server: `CheckoutRequest.tip` (validated), `deliveryFee` set by the server ($5, taxed), Clover lines "Livraison / Delivery" (note = address) and "Pourboire / Tip" (untaxed), title "… · LIVRAISON" and note "LIVRAISON / DELIVERY: <address>". Idempotency key includes the tip. Delivery postal codes are a default list — owner to confirm. A second agent builds courier dispatch (DoorDash / Uber / Skip / own driver) on branch `claude/courier-dispatch` — review before merging. Next: Google via takatak.ca, Interac (Québec).

## 2026-10-29 (latest) — Clover payment page opens on pppmtl.com (Claude)

"We could not send your order to the kitchen" = Clover refused every Hosted Checkout session with HTTP 400 "Please provide either itemRefUuid or name, price." Lines now send name + price (+ note, taxes), no `itemRefUuid`; `User-Agent` sent on all Clover calls; refusals are logged as `checkout.session_refused` with Clover's masked reason (`cloverRefusalDetail`). Verified with Playwright on the live site: Clover's page opens with the right item, $14.99 + $2.25 tax = CA$17.24. NOT verified: a real payment, webhook, title + print, refund. Clover's page is branded "On2GO.CA" (merchant setting in Clover).

## 2026-10-29 (later) — "Something changed with your order" fixed (Claude)

Cause: the site's menu was the Oct 7 Clover **export** snapshot; production checkout re-prices every cart on the **live** Clover API menu, and the owner had reorganised Clover since (144 of 175 items: "Boisson incluse" → required "Breuvage incluse", new Duo/Trio/Combo groups, price changes). Every changed item was refused with `menu_changed`.

Fix: `GET /api/public/clover-menu` (live menu, snapshot format, public menu data only); `npm run clover:snapshot -- --url https://pppmtl.com/api/public/clover-menu` refreshes the snapshot and keeps mapped items Clover removed as unavailable (`cheesecake-chocolat-chips`, `clean-water` — owner to remap or remove); 11 `cloverName` updated; refused carts now log `checkout.menu_changed` with the exact mismatch. Verified: all 173 orderable site items, built as the browser builds them, price on the downloaded live menu with site price = Clover price; 165 tests pass incl. 6 real-PostgreSQL.

**Rule for every agent:** after any Clover menu edit, refresh the snapshot as above or checkout breaks for the changed items. Still NOT verified: a real paid order + refund.

## 2026-10-29 — Durable Clover checkout wired (Claude, 1e57831)

**What changed:** `ordersPersistAcrossRestarts` is gone. With `DATABASE_URL` set, Clover orders use PostgreSQL (`src/lib/orders/database.server.ts` pool, `durable-orders.server.ts` operations, existing `postgres-transactions.server.ts` + `clover-fulfillment-worker.server.ts`). Order stored before Clover's page opens; session linked before redirect (either failure refuses checkout); signed webhook → `ppp.record_verified_clover_payment` → 200 once stored; kitchen outbox titles then prints once; `src/server.ts` starts a 30 s retry loop. Production gate is now `DATABASE_URL` + `CLOVER_API_TOKEN` + merchant/ecomm/webhook keys.

**Database (owner, 2026-10-29):** Coolify PostgreSQL 17 resource on vps2 (container `mfcs2guqflcf1o9sfgonrznd`), database `pppmtl`, migrations 0001–0003 applied, runtime role `ppp_app` (NOSUPERUSER NOBYPASSRLS, grants in DB_ROLLOUT.md), `DATABASE_URL` set on the app. Tenant id = `PPP_TENANT_ID` or `pppmtl` (server config, never the browser).

**Verified:** locally on PostgreSQL 16 as the limited role: 165/165 tests incl. `durable-orders.pg.test.ts` (restart survival, one ticket across redeliveries, Clover-outage retry, unknown session ignored, unlinkable session refused, DB down refuses before Clover, retry after failure). Built Nitro server tested: `/healthz`, signed webhook stored payment as PAID, background loop retried the title. CI database job now runs the same test.

**NOT verified:** a real Clover payment, the live Hosted Checkout request against production Clover, the REST token's permissions, printing on the real printer. Next: owner redeploys, places one small pickup order, checks the `🌐 Site web · PPP-…` ticket, refunds in Clover; read Coolify runtime logs for `[integration_events]`.
## 2026-10-28 ~20:12 EDT — PPP product photo recovery / gift-card UX: CI GREEN; Tak Tak next

**Scope:** Safe, reviewed source changes appended to existing draft [PR #19](https://github.com/takatakca/pppmtl/pull/19) on branch `fix/franchise-truthful-status-gifts-20261028`. No merge, production deployment, DNS, secrets, real payments, provider calls or server commands. Base `main` remained `c6aacee9f180c1bc0849cf86b3e708c8f4ed2057` with full CI [40786387653](https://github.com/takatakca/pppmtl/actions/runs/40786387653) success.

**New proven UI bug + fix:** `src/components/menu/menu-item-image.tsx` previously held one persistent `broken`/`loaded` status even when a reusable product card received a new `src`. Once an old image failed, the component hid its `img`, leaving the next product's valid URL permanently blocked. New `src/components/menu/image-load-state.ts` scopes load status to the current source; three unit cases in `image-load-state.test.ts` cover failed-old/new-success, loaded-old/new-loading/null, and unchanged-source stability. A product's new photo can now load. No product art, Clover photo URLs, Canva designs or menu price data modified.

**Gift-card accessibility/functionality:** `src/routes/gift-cards.tsx` had a prominent "Call PPP" button that merely set `sent=true` and revealed the phone number; it did not actually call anyone. Replaced it with an actual `tel:` link to the verified business phone from `pppBusiness.phone.href`; no gift card is sold or issued. Preview now reflects sender and note already typed in the unused fields, bounds recipient/sender to 40 chars and uses `aria-pressed` for selected denomination buttons. This is a safe visual-only/non-transactional change.

**CI exact:** [PPPMTL CI 40792139824](https://github.com/takatakca/pppmtl/actions/runs/40792139824) = **completed SUCCESS for source SHA `e76326c2ba2a4ddf97b9d1b6054f4a3fff16573a`**, both quality (Nitro build, TS, ESLint, Vitest) and PostgreSQL 16 (tenant isolation/RLS, atomic payments, outbox leases) jobs green. Additional WORKLOG/handoff-only commits followed: recheck latest HEAD CI before concluding release readiness.

**Image inventory evidence:** GitHub `public/menu/clover/` currently has **336 WebP files**, 168 pairs of 400px/1200px Clover item images. `src/data/clover/overlay.ts` prefers `/menu/clover/{id}-1200.webp` if a photo ID exists, otherwise falls back to `src/data/catalog.generated.ts` generic category files. This is **not** evidence that Clover files are the owner's 158 verified **yellow finished Canva JPGs**. Do not bulk overwrite. Issue [#18](https://github.com/takatakca/pppmtl/issues/18) and its manifests are authoritative; 175 public menu entries, 198 master Canva entries and reported 179 Clover menu entries must be reconciled by stable ID / exact product name before attaching new art.

**Tak Tak server handoff:** [issue #20](https://github.com/takatakca/pppmtl/issues/20); review PR #19, verify exact latest CI, real FR/EN/ES/mobile/keyboard QA, approved location statuses, then read-only native Coolify running SHA and rollback on app `r13hz1mmbi4eeoc6ssxbvxnv`. Public /menu crawler currently shows 17 categories/175 products; HTTP health and private routes could not be independently read via this session's browser tools. Never infer running SHA from a public page or successful CI. Actions deploy skip remains intentional. **Live Clover checkout NO-GO**: `ordersPersistAcrossRestarts=false` and #5/#6/#13 not proven in production. Google Docs PPP project and TAKATAK journal to receive these exact CI and handoff updates in place.
## 2026-10-28 ~20:20 EDT — Controlled source security audit / PR #21 DRAFT / CI GREEN

**Owner request:** Authorized non-destructive PPP security assessment; no production exploit, brute force, traffic surge, real checkout, Clover/UrbanPiper call or DNS/server write. Public "/" and "/menu" returned readable SSR text (175 menu items / 17 categories). "/healthz", "/dev/menu-audit" and "/admin/sign-in" could not be retrieved by the web client; container DNS returned HTTP 000 for all attempted routes. Connected browser lacked originating session. These are **tool/access limitations**, NOT a production outage or live security weakness. Do not claim a verified live penetration-test result.

**Finding in source only:** Main src/server.ts did not apply a central security header policy. Native Coolify/proxy might already provide headers; edge status is unverified. New independent **draft PR #21** https://github.com/takatakca/pppmtl/pull/21 applies conservative X-Frame-Options SAMEORIGIN, CSP frame-ancestors self, X-Content-Type-Options nosniff, and Referrer-Policy strict-origin-when-cross-origin. It enforces Cache-Control no-store on private/account/admin/checkout/orders/track/dev/API/write/Set-Cookie/error responses and X-Robots-Tag noindex on private paths; preserves redirects, cookies and stronger pre-existing CSP. Deliberately avoids global script/style CSP and HSTS, which require approved live browser/TLS checks. Six Vitest suites test clickjacking policies, cache behavior, URL-encoded path aliases, cookies, existing CSP and immutable redirects. No code merged, no server updated.

**Exact source CI:** https://github.com/takatakca/pppmtl/actions/runs/40793223598 = completed SUCCESS on code SHA ff1024b954125d70c421074bbd0ac0d811a329e9, both jobs green (Nitro TypeScript lint tests + PostgreSQL 16 tenant/RLS atomic payments/outbox). First CI run failed on only two Prettier formatting issues, subsequently fixed. Doc-only commits follow; recheck HEAD CI before merge. Base main was c6aacee9f180c1bc0849cf86b3e708c8f4ed2057.

**Coordination:** UX PR #19 remains independent; concurrent other-agent security PR #22 (https://github.com/takatakca/pppmtl/pull/22) covers bounded Clover/UrbanPiper callbacks and cross-provider ID isolation. DO NOT redo that work, force-push or merge either PR blindly. Handoff issue https://github.com/takatakca/pppmtl/issues/20 should receive current SHA, CI and production proof.

**Tak Tak to verify:** In native Coolify app uuid r13hz1mmbi4eeoc6ssxbvxnv, read-only inspect running SHA, logs/proxy headers, TLS, healthz, public pages, anonymous /dev 401, redirect/cookie behavior, Google Maps iframe and sign-in integrations. Make only a few GET/HEAD requests, not a destructive pentest or scripted login. Confirm X-Frame/CSP frame-ancestors, nosniff, referrer policy, non-cacheability of private pages and unchanged checkout disablement. Do not enable Actions deploy alongside native Coolify. Obtain release authorization and green exact-SHA CI before any merge/deployment.

**Live payment NO-GO:** src/lib/orders/order-store.server.ts still says ordersPersistAcrossRestarts=false. Issues #5/#6/#13 require production PostgreSQL, TAKATAK tenant-scoped identity, merchant-matched signed Clover webhooks, durable outbox/worker proven after restart/replay. No real payment, order, refund, DNS or secret write authorized.

## 2026-10-28 ~20:27 EDT — OFFENSIVE SOURCE SECURITY AUDIT / PR #22

**Owner-approved task, safely scoped:** examine owned PPP source as an attacker might, but **no live exploit, stress load, merchant/payout operations, production credentials, DNS, server mutation or deployment**. Source-of-truth base main `c6aacee9f180c1bc0849cf86b3e708c8f4ed2057`; [main CI 40786387653](https://github.com/takatakca/pppmtl/actions/runs/40786387653) SUCCESS. Existing [UX PR #19](https://github.com/takatakca/pppmtl/pull/19) and parallel [SSR headers PR #21](https://github.com/takatakca/pppmtl/pull/21) belong to other tasks and remain untouched. This work is isolated on `security/webhook-ingress-guards-20261028` in [**DRAFT PR #22**](https://github.com/takatakca/pppmtl/pull/22).

**Proven issues / fixes / negative tests:**
1. Public UrbanPiper `/api/public/webhooks/provider?provider=urbanpiper` formerly did unbounded `request.text()` before verifying HMAC. Now streams to shared 128 KiB maximum, 413 on oversized declared or actual stream, 400 on read failures, no-store. Tests call the public route handler offline with oversized, forged Content-Length and unsigned data (`src/lib/integration/__tests__/provider-ingress.test.ts`).
2. `findOrderByProviderId` formerly matched only external ID across all providers. Source changed to **require provider id** when finding orders; signed UP status callback and Clover payment cannot accidentally bind each other's matching ID. Regression tests cover overlapping IDs in both storage orders, invalid provider, and wrong ID.
3. A signed, merchant-correct Clover event with **no linked local PPP checkout** could previously call remote Clover title/print in sandbox. New guard responds retryable 503, releases process claim, and refuses Clover REST side effects. Test verifies no order/payments/print request for unrelated signed checkout; existing REST failure/exception replay cases remain exercised with linked mock sandbox orders.
4. Clover checkout identity is immutable once payment linked; a second payment id or an event against a `CANCELLED`/`FAILED` order is rejected rather than reassigning or printing automatically; tests cover same-ID replay and refusal of changed payment ids/terminal orders.

**Verified code CI:** [40793163596](https://github.com/takatakca/pppmtl/actions/runs/40793163596) **COMPLETED SUCCESS** for earlier security code SHA `ed092dc4f52ab62e55a02516d60728412d3e2413`. [40793359989](https://github.com/takatakca/pppmtl/actions/runs/40793359989) **COMPLETED SUCCESS for later security code+tests SHA `523004164e2411d624e09d4cb64a73ca51b24af6`**: two jobs successful (Nitro/TypeScript/ESLint/Vitest and PostgreSQL 16 tenant RLS/payment/outbox). A report note `docs/agent-notes/2026-10-28-offensive-source-security-audit.md` was committed afterward; **check PR final exact HEAD CI again** after these documentation writes. This is code-source CI only, not a real penetration-test certificate or proof of a deploy.

**Remaining security launch NO-GO:** `ordersPersistAcrossRestarts=false`, no production-persistent database/backup/recovery, no verified central TAKATAK tenant RBAC, durable signed webhook inbox/idempotency/outbox/worker and no controlled checkout/print/refund failure-injection (issues #5/#6/#13). Generic webhook replay rings remain in memory, and timestamped-vs-body-only UrbanPiper signing contract must be verified against the actual vendor setup before tightening signature compatibility. Temporary admin login needs trusted-edge rate limiting and eventual RBAC. Native Coolify running SHA, live /dev access enforcement, security headers and rollback have not been independently checked from this session.

**Tak Tak / handoff:** See [issue #20](https://github.com/takatakca/pppmtl/issues/20) and the detailed report in this PR. Verify latest CI and conflicts with PR #21, review branch and tests, then perform strictly read-only/native Coolify and authorized staging checks. No two deployment mechanisms simultaneously. Keep real checkout disabled until launch gates are demonstrated. Update both existing Google Docs (PPP technical and TAKATAK journal) with exact CI and running SHA only once verified.

## 2026-10-28 ~21:40 EDT — SECURITY RECONCILIATION ON FOOD HUB PR #23

Reconciled Clover-specific safety guards from draft PR #22 on existing draft PR #23 **without restoring UrbanPiper**. Provider-scoped external IDs, immutable payment association, terminal-status refusal, retryable 503 on unmatched signed Clover checkout **before** REST title/print; added Food Hub-vs-Clover collision test and signed unrelated-payment regression test. Code-and-test SHA `9173cbabbd74218346a7146d2f0ee8dfaf21f4ce`. See [technical note](agent-notes/2026-10-28-foodhub-clover-reconciliation.md). Latest exact-HEAD CI and native Coolify proof **pending**, no merge/deploy, no live payment or Food Hub order transport. Next: CI and Prettier review, reconcile PR #21/#22/#19, owner staging review; Food Hub issue #103 gates remain NO-GO.

---

## 2026-10-28 — OWNER DIRECTIVE: URBANPIPER RETIRED; FIRST-PARTY FOOD HUB PR #23

**Owner explicitly cancelled UrbanPiper.** Source-only implementation: [draft PPP PR #23](https://github.com/takatakca/pppmtl/pull/23), branch `refactor/ppp-retire-urbanpiper-foodhub-20261028`, base main `c6aacee9f180c1bc0849cf86b3e708c8f4ed2057`. Another security PR #22 touches the same provider webhook and order-service files; MUST reconcile or adapt its still-relevant Clover safeguards in the merged SHA. Existing PRs #19/#21/#22 preserved.

**Actual code work (not deployed):** removed all 11 `src/lib/integration/providers/urbanpiper/*.ts` modules and obsolete API/credential request docs; `POST /api/public/webhooks/provider?provider=urbanpiper` now **410 before reading request bytes**, no sign-in, no test order/sync, no outgoing adapter; vendor no longer in registry, route mappings, environment credential inventory, dashboard or order dispatch. All non-Clover PPP stores now have `orderingProvider:"foodhub"` intent, no verified Food Hub store id, merchant code or active transport. NDG Clover POS/cart, merchant-signed webhook, real catalog and official Canva art untouched. Uber/Skip/DoorDash links are still only their actual customer storefront links. Admin integrations is a read-only status/architecture page. Reusable menu validation, image policy and status mappings moved into PPP generic core with tests. See new [Food Hub architecture](../integrations/foodhub.md) and the migration tests `src/lib/integration/__tests__/retired-urbanpiper.test.ts` (410, obsolete env vars don't activate, registry absent, Food Hub disconnected).

**Cross-repo reality:** Existing first-party [Food Hub](https://github.com/takatakca/foodhubca) already offers direct marketplaces/kitchen, a Clover website-order mirror, and an optional authenticated website-order endpoint. [Food Hub issue #103](https://github.com/takatakca/foodhubca/issues/103) records secure PPP connectivity acceptance requirements, **not a direct payment connection**. Food Hub `lib/foodhub/delivery/website.ts` currently accepts bearer-authenticated JSON-supplied `paid`, line `price`, `brand`, `location`: **DO NOT send PPP live orders there** until server-authoritative catalog/pricing/payment state, explicit tenant/store mapping, signed/replay-protected identity and durable transaction/outbox are implemented and tested in BOTH repos. Prefer already-designed Clover payment → Clover kitchen → Food Hub read-only order mirror to avoid double tickets, pending verification.

**Quality evidence:** Initial CI on this extensive deletion/refactor failed **TypeScript** (legacy health.server import with removed types) and later **Prettier-only** (29 then 4 errors). The obsolete module and docs were removed, tests migrated and all Prettier fixes committed. [PPPMTL CI 40796371110](https://github.com/takatakca/pppmtl/actions/runs/40796371110) shows **both jobs SUCCESS** on source SHA `d986c0cf9906c743bb7ea295eda0fd43ff1287d7` (Nitro build, TS, ESLint, Vitest + PostgreSQL 16 tenant/RLS/atomic payment/worker tests). Handoff/WORKLOG documentation commits follow; check exact latest HEAD CI independently. Do not misreport earlier cancelled interim CI runs as a security failure.

**Operational safety / Tak Tak actions:** No source branch has been merged or deployed. Native Coolify running SHA and external provider channel routing are NOT verified. Do NOT disable a currently delivering marketplace or revoke keys blindly: operator must audit Uber Eats, DoorDash, Skip and Clover merchant admin panels, ensure tablets/direct integrations deliver orders, document rollback then retire vendor platform credentials and webhook registrations in secrets console (not git). Require explicit owner-approved change window if affecting real orders. Check native Coolify for both applications, exact running SHA, `/healthz`, route 410 after authorized deployment, Clover signed webhook 405 on GET and live order print path in staging. Record verified evidence and rollback in [Tak Tak issue #20](https://github.com/takatakca/pppmtl/issues/20) and Food Hub #103. Keep GitHub Actions deploy skipped (native Coolify only). **NO REAL CHECKOUT** until durable PostgreSQL and backup/recovery, TAKATAK tenant RBAC, signed merchant-correlated Clover webhook, transactional inbox/outbox/worker and failure tests #5/#6/#13 proven; `ordersPersistAcrossRestarts=false`. No image edits, DNS, secrets, merchant orders, refunds, or live payment writes were performed.


---


## 2026-10-28 ~19:55 EDT — RELAIS TAK TAK / franchise copy / PR #19 (DRAFT)

**Owner request:** Continue safe PPP franchise-level UX/brand cleanup and delegate native Coolify validation to the server-capable agent **Tak Tak**. The handoff ticket is [issue #20](https://github.com/takatakca/pppmtl/issues/20); the actual fix is [draft PR #19](https://github.com/takatakca/pppmtl/pull/19), branch `fix/franchise-truthful-status-gifts-20261028`, based on verified main `c6aacee9f180c1bc0849cf86b3e708c8f4ed2057`. Main [CI 40786387653](https://github.com/takatakca/pppmtl/actions/runs/40786387653) SUCCESS for this exact SHA (quality + PostgreSQL 16), while Actions Coolify alternative SKIPPED intentionally (native Coolify only). Zero open PRs at start; this draft PR is new and deliberately **not merged**. Existing agent SOCIO changes preserved.

**Demonstrated content defects:** home `story-band.tsx` hard-coded Sainte-Catherine E as open and Saint-Léonard as upcoming, contradicting `src/config/locations.ts` (`temporarily_closed` / `open`). Draft PR now derives story timeline states/labels from that registry via `story-timeline.ts` with three Vitest tests; no store lifecycle facts changed. Gift-card previews falsely promised instantaneous email, unsupported terms ("never expires"), and buying while online processing is not implemented. Draft PR makes its non-transactional status visible before user input, uses existing official PPP logo, changes the homepage gift card link, and aligns FAQ and member copy (no gift-card purchase or email triggered).

**Test evidence and remaining gate:** First PR Actions [40790238039](https://github.com/takatakca/pppmtl/actions/runs/40790238039) had PostgreSQL job SUCCESS, quality job FAILED only at ESLint/Prettier (5 formatting errors); source build and TypeScript succeeded. Formatting was repaired on the same draft branch in `8ec9a433` and `a6d20fcb`. **Check final PR HEAD CI after subsequent handoff/WORKLOG commits**; do not call it green without both job results. No direct local runner or active Coolify browser session was available.

**Server handoff to Tak Tak:** native Coolify PPP app UUID `r13hz1mmbi4eeoc6ssxbvxnv`: read actual live SHA, health, rollback and HTTP smoke proofs; compare exact target to CI. Central TAKATAK Drive journal reports `/healthz 200` around 19:29 EDT, **but liveness is not deployed-SHA proof**, and this session cannot independently validate it. Keep GitHub Actions fallback off. Before any publish, review PR #19, verify operational location statuses and FR/EN/ES mobile, keyboard/accessibility. Official Canva yellow export manifest #18: 158 verified, 13 plain-only, 27 missing out of 198 master records; site currently advertises 175 items and Clover journal reports 179, which requires a source-ID reconciliation rather than assuming a defect or faking missing photos. Never use AI food photos, "PayP" or "Sweet Shack"; the brand is **PPP Pizzeria with its actual gold logo**.

**Absolute payment NO-GO:** `src/lib/orders/order-store.server.ts` still sets `ordersPersistAcrossRestarts=false`; production PostgreSQL, canonical TAKATAK tenant identity, signed merchant-matched Clover webhook and durable outbox/worker are unproven (#5/#6/#13). Do not enable a live payment, modify DNS/server secrets or trigger refunds/orders. No SSH, DNS, Coolify deploy or financial action performed in this review. Preserve all other agents' edits; use ordinary commits only.

---






## 2026-10-28 ~14 h EDT — Guest-order runtime security, CI GREEN and Drive sync

Verified resumption: main at 82a1feb7c4cfe2794d3a9c04a5864f83939e4551, full CI 40660324160 SUCCESS; 13 branches, zero open PR; reviewed AGENTS.md, WORKLOG.md, handoff, status, queue, deployment, decisions, open issues and BOTH Google Docs. The /dev SSR security work 27a0077 was already present; not duplicated. An unrelated concurrent social note in WORKLOG, SHA 7606dc5, was preserved. This task was claimed before coding in WORKLOG commit 410cb21bea2a8fd6d25e1c1985d28c0a4987f0ef.

Code: added pure runtime guards in src/lib/orders/guest-request-input.ts; wired them into cancelMyOrder, listMyOrders, getOrderById in src/lib/orders/orders.functions.ts so malformed/oversized JSON returns safe not-found/null/empty results before reading fields or touching orders. Signed same-browser HttpOnly guest receipt grants STILL exclusively authorize access, never a caller-supplied phone or customer ID. Tests: src/lib/orders/__tests__/guest-request-input.test.ts. Additional bounded signed guest receipt cookies (4096 chars) and admin session cookies (256 chars) before HMAC/JSON/splitting in order-access.server.ts and admin.server.ts, with regression tests in security/__tests__/access.test.ts.

Every source commit on main, in order: 4cebd8cc22c254ca6e8c9fe1d167b38629cfc348; bd7569801732a180d0d75cf80c3fae19e2a8f5ae; a27bcdb9ed13697a386f8a85c2849628c90bd353; c4661daa651498c8fe72c85dce11a17768a8ea5e; fec0009a5d163e828a14444eda4dce77a0372b5e; df190758e193630739f20d2be045aec36ccc5ab8; d1654e88d3655efdded1dd890dc1161c71e02c6e; b3f78b0046560d80d7b17bb4dfca53e9d1ee4abf; ec4e6e24b9c6e10106b2e311e401fc765a97e60f; 762972778b989236279ef8447cd79de170339e9b. Intermediate CI failed formatting only, which was repaired. VERIFIED exact source CI 40740449073 SUCCESS on df190758e193630739f20d2be045aec36ccc5ab8, and CI 40740927778 SUCCESS on 762972778b989236279ef8447cd79de170339e9b; quality (Nitro/Bun build, TypeScript, lint, Vitest) and PostgreSQL 16 tenant/RLS/atomic payment/worker tests both GREEN. Check CI again after this documentation-only commit.

Google Drive confirmed appended/read back in-place: project technical document https://docs.google.com/document/d/1M9aEd9S-IN-oH_ZcMB5i5cCFgd5Q2CFCXzACnQxP83k/edit and TAKATAK live journal https://docs.google.com/document/d/14ONf8gWaMnX5cHiOWMheI0IDUugLfsR_MZ_gj0Szoqk/edit. The PPP document previously lacked latest verified main 82a1feb7/CI 40660324160, now corrected; no duplicate files, no secrets.

Live evidence remains incomplete: public /menu crawl dated today showed 17 categories/175 products, but /healthz fetch unavailable and container curl DNS failed; no running native Coolify container SHA, live anonymous /dev/menu-audit 401, device tests or rollback observed. The GitHub Actions Coolify fallback skip is intentional. No real Clover payments: ordersPersistAcrossRestarts=false, missing proven production DB + TAKATAK tenant identity + signed merchant-correlated webhook/outbox/worker/charge-refund gates #5/#6/#13. No server, DNS, credentials, payment or artwork changed.

Next: fetch newest main/WORKLOG and last CI; verify Coolify app r13hz1mmbi4eeoc6ssxbvxnv actual running SHA, /healthz 200, anonymous /dev/menu-audit 401, Clover webhook GET 405 and mobile UX; keep payment NO-GO pending durable backend proof.

---


## 04:56 EDT 2026-10-28 — /dev security guard: code and CI verified; live deploy unverified

**Verified source:** claim `4db58cf`, security fix `27a0077ce55ff8ed9e02784740cc29a8286eb87a`, [CI 40660026700](https://github.com/takatakca/pppmtl/actions/runs/40660026700) completed **SUCCESS** on that exact code SHA (Nitro build, TS, lint, app/security tests, PostgreSQL 16 tenant/payment/worker). Prior anonymous `/dev/menu-audit` exposure documented in issue #5 (HTTP 200 at 02:20 EDT). New `src/server.ts` guard returns HTTP **401 no-store** before SSR for unauthenticated `/dev/*`, verifies existing signed admin cookie, rejects duplicate cookies/encoded aliases; SPA route redirects unauthenticated client navigation. Public Clover webhook and storefront paths unaffected in code. Full evidence appended to [release-security-gate note](agent-notes/2026-10-28-release-security-gate.md).

**Do not claim deployed:** Native Coolify current running SHA, 401 live response and rollback are not yet independently verified. Another agent reported live `/healthz` OK at 04:32 EDT in central journal; liveness is not source-version proof. Journal also reports three Clover env vars pending redeploy and missing/unconfirmed webhook signing secret at 04:02 EDT; no secrets were copied. Verify live anonymous `/dev/menu-audit=401`, `/healthz=200`, public Clover webhook GET=405 and deployed SHA after an authorized native release; no parallel Actions deploy. **Real checkout NO-GO** pending production PostgreSQL, TAKATAK tenant authorization, signed webhook, durable outbox/worker #5/#6/#13. Both existing PPP Pizzeria and TAKATAK Google Docs updated and read back. No server/DNS/payment changes.

---



## EVENING RELEASE SECURITY HANDOFF — 2026-10-28

**Start-of-work evidence:** initial `main` `280b916763c2a5e935d5687bae6557722aeb167f`, CI `40647117549` SUCCESS, no open PR; read AGENTS/WORKLOG + latest canonical docs and open issues. New task claimed in `WORKLOG.md` **before code**, commit `b21fb002b82458f3c7b22aeb591e63eda1d6fc49`. Preserve prior menu, official Canva imagery and historical Lovable commits. No force-push.

**New fixes:** `src/lib/orders/order-service.ts` commit `59613ab` fixes critical *filtered availability map* gap: server rejects sold-out and wrong-location item before creation, refuses unsupported Clover delivery early, and bounds untrusted checkout fields. `src/lib/orders/__tests__/order-engine.test.ts` `1044e4c`, formatter `eff248a`; `src/lib/integration/__tests__/clover.test.ts` `00b2011` updates the delivery rejection expectation but retains forged webhook coverage. **Full CI [40648225513](https://github.com/takatakca/pppmtl/actions/runs/40648225513) SUCCESS for code SHA `eff248a211680e96b0879e455bdadc219e963202`** (build, TypeScript, lint, Vitest, PostgreSQL 16 RLS/payments/worker). `src/lib/security/admin.server.ts` `77555eb` and formatter `28fbf21`, `src/lib/security/admin.functions.ts` `8ce7481`, `src/lib/security/__tests__/access.test.ts` `2ea9781` add runtime malformed/oversized temporary admin credential rejection; inspect CI of newest HEAD before claiming this addition green. Source/security documentation: [`docs/agent-notes/2026-10-28-release-security-gate.md`](agent-notes/2026-10-28-release-security-gate.md), created `1942c4f`, appended `60fe399`.

**Deployment status:** HISTORICAL Coolify main native auto-deploy to app `pppmtl` UUID `r13hz1mmbi4eeoc6ssxbvxnv`, last documented live SHA `48c00a4` from 26 Oct. No direct 28 Oct authorized Coolify console, running SHA, or live HTTPS/mobile browser proof. `pppmtl.com` homepage appears in a cached web crawl, but direct `/healthz` and `/menu` fetch and container DNS failed; Browser connector requires original browser session. **Do not claim this code deployed**. GitHub Actions Coolify workflow skipped by design; leave native vs Actions split unchanged.

**Paying customers: NO-GO.** Production order store remains an in-memory ring with `ordersPersistAcrossRestarts=false`. Source contains PgSQL 0001–0003 / injected adapters and worker, tested only on ephemeral CI Postgres, not actual production. Missing connected approved DB + backups + least-privilege role, verified server TAKATAK tenant permissions, signed correlated Clover merchant webhook durable inbox, workers/print/retry/manual-review and controlled payment/refund tests. Keep #5/#6/#13 open and payment fail-closed. No secrets, live customer transactions or production environment settings were changed.

**Existing Google Drive documentation CONFIRMED:** appended the actual source/CI go/no-go and exact release blockers on 2026-10-28 to project note https://docs.google.com/document/d/1M9aEd9S-IN-oH_ZcMB5i5cCFgd5Q2CFCXzACnQxP83k/edit and central journal https://docs.google.com/document/d/14ONf8gWaMnX5cHiOWMheI0IDUugLfsR_MZ_gj0Szoqk/edit, preserving prior content. Both were read back from Google Docs and verified (no duplicate docs and no credentials). For the owner's evening deployment urgency, an hourly **time-limited (20 runs)** release-readiness/CI/authorized safe GitHub follow-up automation was created as `6ae1a26fbe3c819181ab4f3c6d5d767e`; it must NOT turn on payments, change DNS or override another agent. Latest complete source CI proof still 40648225513 on `eff248a` (both jobs green); additional bounded admin-auth source has queued/newer CI, do not claim green until checked for the exact SHA.

**Next exact action for evening release:** fetch current `main` and Actions job results, inspect actual Coolify deployed SHA and HTTPS health with authorized console; real mobile/desktop smoke category Desserts, cart, choices and fail-closed checkout. Only after these checks mark storefront deploy done; obtain approved DB/Clover/tenant integrations and failure-injection before switching payment. Do not duplicate Google Drive docs; append evidence to existing project and central live journal.

---


## LATEST HANDOFF — 2026-10-28 — Saved-cart transparency and keyboard dialogs (third pass)

**Source of truth:** `takatakca/pppmtl`, `main`. Source CI and chronological notes supersede historical paragraphs below. Started from `f02b614beaa0a861aaf18ca6f3e9369abfd1d156` with successful CI `40645720067`, no open PR; read `AGENTS.md`, `WORKLOG.md`, newest handoff, issues and CI. Claimed task BEFORE source changes in WORKLOG at `e1ab1f65c46b577e1e4613528c3928f43275dcdc`. Preserve prior agents' menu/Clover fixes and official yellow Canva images (#18).

**Verified code SHA:** `297c0f9e2d4a657228638f90d7a0f5c5546acdd3`, **GitHub CI [40646740316](https://github.com/takatakca/pppmtl/actions/runs/40646740316) COMPLETED SUCCESS**: both jobs green (Nitro/Bun server build, TypeScript, lint/Prettier, Vitest, PostgreSQL 16 migrations 0001-0003, tenant-isolation, atomic payments and worker leases). Subsequent **documentation-only HEAD `9b67267c1cab8ebb4c341ba2687b6c4ef2262583` also passed CI [40646956048](https://github.com/takatakca/pppmtl/actions/runs/40646956048)**; fetch latest main and workflow after this handoff/worklog update.

**What changed:**
- `src/lib/cart.ts` (commit `5fe6009`; Prettier fix `d54e746`): safe `reconcileSavedCart(saved, findItem, locationId)` reports removed/updated historical cart lines, preserving real Clover groups/IDs, re-pricing retained lines from verified published menu, and rejecting invalid groups/items/quantities/serialized choices. Does not invent mandatory options.
- `src/context/ppp-store.tsx` (`565bea3`): restores/sanitizes and re-persists saved cart; user gets an accessible, dismissible **FR/EN/ES** notification on removed/changed lines, with Review cart action instead of silent loss. No payment enablement.
- `src/lib/integration/__tests__/clover.test.ts` (`2ead295`, format `b8287ad`): tests real pita modifier choices, stale price/optional choices, missing required selections, invalid location/quantity/product and malicious stored JSON.
- `src/lib/use-dialog-keyboard.ts` (`5270f21`, format `297c0f9`): reusable modal focus/scroll handler; Tab/Shift+Tab loop, Escape close, return focus after dismissal; onClose identity updates do not restart focus effects.
- `src/components/order/item-sheet.tsx` (`19a87c5`) and `src/components/order/cart-panel.tsx` (`4535e28`): wired modal keyboard focus trap; related-product swap no longer restores focus behind an open item modal.
- Full technical record (no new duplicate audit file): [`docs/agent-notes/2026-10-28-cart-reliability-audit.md`](agent-notes/2026-10-28-cart-reliability-audit.md), appended commit `6d9493c`. Canonical `PROJECT_STATUS`, `TASK_QUEUE`, `DEPLOYMENT`, `DECISIONS` updated in commits `46d122f`, `4c87990`, `3e7ab87`, `9b67267`.

**Google Drive mirror DONE AND READ BACK:** appended third-pass details in place to the pre-existing [PPP Pizzeria 28 Oct technical document](https://docs.google.com/document/d/1M9aEd9S-IN-oH_ZcMB5i5cCFgd5Q2CFCXzACnQxP83k/edit) and central [TAKATAK live journal](https://docs.google.com/document/d/14ONf8gWaMnX5cHiOWMheI0IDUugLfsR_MZ_gj0Szoqk/edit). Both dated entries verified by Google Docs readback; no new duplicate file and no secrets.

**Not verified:** Actual `pppmtl.com` live deployed SHA/HTTPS `/healthz`, real Android/iOS swipe or Tab behavior (browser session tool reports that the originating browser context is missing), real Clover merchant API and production PostgreSQL/TAKATAK-tenant sign-in. Public website fetch via this environment failed, not proof of downtime. Native Coolify GitHub App is the historically active deploy path; skipped Actions fallback is expected. **Payments stay fail-closed** pending durable production transactions/webhook/outbox, real signed merchant callbacks, customer and admin tenant authorization and controlled charge/refund (#5/#6/#13).

**Next exact step:** fetch newest `main`/WORKLOG, confirm CI; inspect actual running Coolify SHA + health, test Desserts category mobile taps/swipe, restored-cart alert and keyboard focus on real Android/iOS browsers; compare current live Clover modifiers to real merchant data; finish durable production DB/TAKATAK-scoped orders/webhook/print prerequisites without enabling checkout based only on CI. Do not mark customer production ready until verified.

---


## LATEST HANDOFF — 2026-10-28 — menu → cart → server checkout reliability

**What was done / ownership:** This is a NEW follow-up task after the 28 Oct menu/Desserts and Clover option-order UX passes. Agent GPT-6 claimed `WORKLOG.md` first at `925cd83de5996373235776ee4f730cee640019f4` and preserved prior agents' source and notes. Read `AGENTS.md`, `WORKLOG.md`, current branch and the five canonical docs before continuing. No open PR was found at session start.

**Tested source SHA:** `db58af73e7c1c42d3d261772195eb28de918a5c9`. **Verifiable GitHub Actions result:** [PPPMTL CI 40645275982](https://github.com/takatakca/pppmtl/actions/runs/40645275982) = **completed/success** on that SHA. Actual jobs passed: Bun frozen install, Nitro Node build, TypeScript, ESLint, Vitest application tests, structural SQL preflight, PostgreSQL 16 migrations 0001/0002/0003, limited DB role + tenant isolation, atomic Clover payments and worker-leasing SQL fixtures. Earlier follow-up CI [40644711329](https://github.com/takatakca/pppmtl/actions/runs/40644711329) was also green at `3a584d6`.

**Last new source changes (all on `main`):**
- `src/lib/modifiers.ts` (`30f45af`): malformed option JSON safely rejected, no `.split` crash.
- `src/lib/cart.ts` (`a3df45e`, format `55dca7c`): `canAddCartLine` checks item availability, location, valid safe integer quantity 1–50, and Clover min/max/actual choice rules.
- `src/context/ppp-store.tsx` (`e969b6a`): invalid legacy cart lines removed on rehydration, valid lines re-priced; add-to-cart/reorders guarded; immutable reorder (no `state.cart.push`); capped setter.
- `src/components/order/cart-panel.tsx` (`eebb73e`, `307c3ce`): disable increment after 50, modal Escape key/scroll containment/body lock and `aria-modal`.
- `src/components/order/item-sheet.tsx` (`c4e8994`, `2de33be`, `3a584d6`): modal background scroll lock, restore focus after close, `aria-modal`, reset sheet scroll to top when switching product, so new required product choices appear first.
- `src/lib/integration/__tests__/clover.test.ts` (`52ffb81`): real pita selection, location, quantity, malformed/null selection tests. Audited all **175 items and 218 option groups** in committed Clover snapshot; no item/group reference absent and no mandatory group with too few available choices, but this is snapshot-only.
- `src/lib/orders/order-service.ts` (`15c63bc`, format `db58af7`), `src/lib/orders/orders.functions.ts` (`4c86ae3`), `src/lib/orders/__tests__/order-engine.test.ts` (`add0d48`): reject missing/null/oversized/wrong-type runtime JSON before order creation or guest identity handling. `createOrder` validates before dereferencing untrusted fields; server re-prices separately. No Clover production credential, live DB or payment code was enabled.

**Documentation:** Full factual technical note at [`docs/agent-notes/2026-10-28-cart-reliability-audit.md`](agent-notes/2026-10-28-cart-reliability-audit.md) (initial `cdd3e69`, API addendum `2db5d3c`). Four other canonical docs updated in source-safety commits `93909de`, `fba4891`, `6e00810`, `206b4ce` and API follow-up `9a8603f`, `4d55618`, `9e05b80`, `43e001a`. This handoff and the worklog-closing commit are newer than tested source; fetch newest `main` SHA on return, and inspect any newer CI job.

**Google Drive mirror COMPLETED AND RE-READ:** existing PPP Pizzeria project handoff document https://docs.google.com/document/d/1M9aEd9S-IN-oH_ZcMB5i5cCFgd5Q2CFCXzACnQxP83k/edit and existing global TAKATAK live journal https://docs.google.com/document/d/14ONf8gWaMnX5cHiOWMheI0IDUugLfsR_MZ_gj0Szoqk/edit were both appended in-place with this second-pass source/CI/deployment evidence; both documents were read back successfully with dated sections. No new duplicate Drive document was created, and no secrets were stored. GitHub worklog closing commit before this verification: `bbd2a757ac4622330804c7db155a12cecdef45ff`. Any subsequent docs-only SHA still requires its own GitHub Actions check but the **last verified source code** remains `db58af73` (CI 40645275982 success).

**Production/deployment:** No Oct 28 deployed image SHA, current Coolify release ID or public HTTPS `/healthz` was verified. Public web fetch failed; container HTTP client could not resolve `pppmtl.com` from this environment. This is **not** a claim that the customer website is unavailable to normal users, only a verification limitation. The known hosting channel remains **native Coolify GitHub-App auto-deploy to `main`**, with Actions fallback intentionally skipped. **Do not enable both**. Source checkout must remain fail-closed (#5/#6/#13) until durable production PostgreSQL, TAKATAK-auth tenant scope, verified live Clover merchant secrets/HMAC, outbox idempotency and refund/reconciliation are actually tested.

**Known UX risk / future improvement:** Invalid saved cart lines are now removed rather than silently treated as valid; the user sees no explanation. Add a user-visible saved-cart-needs-review warning after real-device QA. Modal initial focus/body-scroll is improved but a complete focus trap, actual iOS Safari testing and exact production SHA remain unverified.

**Exact next action:** Fetch newest `main` and `WORKLOG.md`, latest CI, and check for concurrent active agents. Obtain authorized Coolify app deployment status + running SHA and `/healthz`; inspect Desserts navigation, modal product swapping, saved-cart/reorder and keyboard interactions on real mobile browsers. Verify live Clover item groups with authorized merchant API, without changing approved Canva photos (#18). Continue production #5/#6/#13 gate work only with confirmed DB/merchant/tenant context. Keep GitHub and the **existing** [PPP Pizzeria Google Drive project handoff](https://docs.google.com/document/d/1M9aEd9S-IN-oH_ZcMB5i5cCFgd5Q2CFCXzACnQxP83k/edit) synchronized, no secrets, no duplicate Drive file.

---


## CURRENT HANDOFF — 2026-10-28 (America/Toronto) — UX mobile, Clover and CI


**LATEST VERIFIED CI (after source/SQL repairs):** GitHub Actions [PPPMTL CI run 40639386985](https://github.com/takatakca/pppmtl/actions/runs/40639386985) **completed SUCCESS for source SHA `23043b539acdea63385d56bb3da6d31b2959c96e`**. Verified actual job steps: Nitro Node build, TypeScript, ESLint and application tests SUCCESS; PostgreSQL 16 migrations 0001/0002/0003, limited-role tenant-isolation tests, atomic Clover payment tests and fenced fulfillment-worker leasing tests SUCCESS. Runner provisioning is now functional. This is test evidence **only**, not verified live Coolify release or real credit card transaction.

**Subsequent documentation-only commits:** `ac0f3ebd` PROJECT_STATUS, `8dc72b9b` TASK_QUEUE, `a6009d07` DEPLOYMENT, `06ecf430` DECISIONS, and this handoff. The latest exact `main` SHA will be newer than the green CI source commit; fetch and inspect the current branch and its own latest workflow on next resume. This handoff supersedes its older queued-CI paragraph for that specific source revision; don't misread the historical logs below.

**Still incomplete:** actual pppmtl.com mobile touch/browser regression (Desserts swipe/scroll, product modal), the exact deployed Coolify container SHA and HTTPS health for 28 October, live authorized Clover inventory/merchant connection, durable production PostgreSQL wiring and true payments/print/retry/reconciliation. Issue #5/#6/#13 gates remain intact. Do not publish a customer-facing launch claim or real payment switch without these checks.


**Source of truth:** GitHub `takatakca/pppmtl`, branch `main`; read `AGENTS.md` and `WORKLOG.md` before touching files. **Latest HEAD observed before this handoff commit:** `74e1767606a0388c725d5244505053027731443b`. This handoff and WORKLOG will produce newer SHA(s), so fetch actual HEAD on resumption. Two agents were working in parallel on 28 Oct; preserve their different work and check active claims before proceeding. No PR was open at initial check.

**Owner's explicit priorities (28 Oct):** fix sticky/swipe/lag of `/menu` categories (especially Desserts); present product's *existing* Clover modifier groups in kitchen order (required main choice, sauce, garnishes/vegetables, beverage, trio, combo, extras, where present); keep real IDs/prices/limits, never add fake categories; code notes at entry and exit in GitHub, then project-specific mirror in Google Drive. Don't change separate franchise UI/brands or owner-approved finished yellow Canva imagery (#18).

### Completed source changes (pushed, not mobile/live verified)

- `77b3102b6`: WORKLOG claim **before** coding; another agent simultaneously claimed a related task in a separate WORKLOG line, which must be reconciled, not deleted.
- `b927e59f8` `src/routes/menu.tsx`: take sticky category nav out of short intro section; replace competing IntersectionObserver / `scrollIntoView` scroll effects with passive requestAnimationFrame scrollspy, in-nav horizontal chip centering and immediate calculated category jump. Prevent unexpected vertical document scroll when selecting Desserts.
- `a9389f835` `src/lib/integration/providers/clover/site-groups.ts`: sort Clover groups by base/required first, sauce, garnish, drink, trio, combo, extra; retain actual menu-product group membership, option choice order, Clover min/max/price and ID. `c88097721` adds synthetic tests.
- `b88ec0f62` `src/components/order/item-sheet.tsx`: when required selection missing, scroll inside item-sheet content, not the page behind modal.
- `747cb837c` `src/components/menu/product-card.tsx`: remove staggered entrance animation from category grid cards, reducing perceived tap lag.
- Another active agent committed a focused detailed report `docs/agent-notes/2026-10-28-menu-clover-audit.md` (`1f211c1`), moved Node-only fixture out of Vitest discovery to `scripts/sql-migration-check.cases.mjs` (`004e9c9`, `e1d64aa`, `9702122`) and updated canonical `PROJECT_STATUS`, `TASK_QUEUE`, `DEPLOYMENT`, `DECISIONS` (commits `22d286a`, `d89c50c`, `ef3df22`, `d1c3145`). **Do not re-create these notes**.
- **Real GitHub CI now assigns runners**, superseding old runnerless #7. Run `40638818589` on `747cb837c` executed Nitro build **pass** and TypeScript **pass**, but lint blocked on 68 formatting errors and DB Node fixture 4/5. This session corrected the `$;` to `$$;` SQL valid-fixture typo at `74e1767606` (earlier `26b1a8e` edit was a no-op because JS `String.replace` interprets `$$` specially). Verified updated blob SHA changed to `5f2be452`.
- One-shot narrowly scoped Prettier workflow `.github/workflows/format-once.yml` modified in `95eaba2b`: push-triggered only when that workflow file itself changes, no infinite loop, no destructive force-push; format only 9 CI-reported source paths. GitHub Actions formatter run `40639106678` **succeeded**, bot pushed `783fe3e3b09a20d62dd9cb21bcb4f5f2e0405f71`; this is formatting only. Fresh CI `40639198899` for `74e1767606` was **queued** at last observation. Read jobs/logs of *newest main* run, fix any remaining actual Vitest/SQL/lint issues.
- Google Drive documentation: project-specific existing file **`2026-10-28 — PPPMTL — Relève technique menu, Clover, CI et déploiement — GPT-6`** at https://docs.google.com/document/d/1M9aEd9S-IN-oH_ZcMB5i5cCFgd5Q2CFCXzACnQxP83k/edit (other agent wrote full past context). Global TAKATAK `00 — JOURNAL — État en direct` at https://docs.google.com/document/d/14ONf8gWaMnX5cHiOWMheI0IDUugLfsR_MZ_gj0Szoqk/edit received a separate, dated high-level PPP section through Docs API, preserving old content. Update project-specific doc with final CI result and commit, not a duplicate Google Doc.

### Current verification limits and actual environment

- **Historically verified 26 Oct:** `pppmtl.com` served via native GitHub-App auto deploy to Coolify resource `pppmtl` on Contabo vps2; exact `48c00a4` had been verified finished/healthy. **No October 28 deployed SHA/interactive mobile test confirmed by this session.** Public `/menu` and `/healthz` could not be fetched via the current public verification tool; connected browser could not open tabs because not launched in originating browser context.
- **Clover:** site catalog is a 2026-10-07 snapshot export (175 items, 218 groups); server can query live Clover if a valid configured token exists, but **this session did not confirm a live connected merchant account**. Drive central journal says merchant e-commerce/webhook/REST credentials were prepared, yet not installed in Coolify. Never expose/copy secrets. Live checkout remains intentionally off pending #5/#6.
- **Build/typecheck on `747cb837c`: passed (CI 40638818589).** Lint on that SHA failed before format bot; SQL test failed fixture before correction. Newest checks not yet green. `PPPMTL One-Time Formatter` run succeeded on 783fe3e; do not mistake this for full suite passing.
- GitHub Actions deployment-fallback `.github/workflows/deploy-coolify.yml` is **skipped by design**: native Coolify auto-deploy is the active channel, and both must never be enabled together.
- GitHub Issues still include #5 central TAKATAK entitlement/tenant gate, #6/#13 durable PostgreSQL checkout/webhooks/outbox, #7 historical runner issue, and newer #14–#18. These are not closed by menu UX changes.

### Next exact sequence

1. Fetch latest `main` (there were concurrent agents); read open WORKLOG claims, latest CI jobs and logs. Confirm build, typecheck, ESLint, Vitest, PostgreSQL 0001–0003 and SQL rollback probes. If red, fix demonstrated defects without disabling checks.
2. Verify Coolify deployment status and **exact SHA** for `main`; check `/healthz`, ensure no accidental Clover payment enabled. If inaccessible, record that instead of claiming instant deploy succeeded.
3. Interactive smoke tests: mobile Desserts category tap, swipe, sticky nav, browser back, modal required-group scroll; desktop mouse and keyboard, reduced-motion. Source code review is *not* the same as end-to-end test.
4. Validate real burger/pita/pizza/chicken/dessert modifier groups against Clover (required constraints and payload parity); remove no options or prices. If verified authenticated Clover credentials + DB durable release exist then resume scoped integration; otherwise keep checkout fail-closed.
5. Update the *same* project Google Drive handoff note and GitHub docs after new evidence, then finish WORKLOG line; never disclose secrets or create duplicate project records.

**Access and blockers:** A current Coolify deployment status inspector/authorized cloud browser, legitimate app-side Clover credentials and `DATABASE_URL` (not exposed in documents), verified TAKATAK authorization scope, and hands-on device inspection are still needed for end-to-end verification. No payment, order or print success claimed.

---



## CURRENT HANDOFF — 2026-10-28 01:xx (America/Toronto) — menu / Clover / CI / Drive

**Repo:** `takatakca/pppmtl`, `main`; latest main reviewed just before this handoff: `74e1767606a` (another agent's SQL fixture correction). **Fetching current HEAD is mandatory before working; ongoing agents are publishing concurrently.** Prior October 26 verified Coolify release was `48c00a4`, NOT proof the 28 October source is live.

**Owner's current request:** fix Desserts and other category swipe/lag, order product choices correctly (required dish → sauce → vegetables/garnishes → beverage → trio → combo → extras, only if applicable), preserve all actual Clover IDs/min-max/prices, audit website/Clover connection, record notes to GitHub first and mirror to the correct Google Drive project folder before finishing.

### Completed in this session / duplicate-work warning

- Claimed this work at startup in `WORKLOG.md` (commit `4dae445b2`). Found another agent with a parallel active claim `77b3102b6`. On re-fetching `src/routes/menu.tsx` discovered that agent had just changed it; aborted conflicting edit rather than overwriting progress.
- **Other agent's independently committed UX changes reviewed:** `b927e59f8` for sticky category strip/vertical scroll competition; `a9389f835` for Clover group preparation rank while retaining actual backend constraints; `c88097721` adds group-order tests; `b88ec0f62` confines required-option focus to modal scroll; `747cb837c` reduces staggered grid entry latency. Later another agent pushed `95eaba2b` CI targeted formatting workflow, `783fe3e3` formatting, `26b1a8e8` and `74e176760` SQL-fixture corrections. **Do not redo or revert these commits.**
- **This GPT-6 agent's CI repairs:** inspected GitHub Actions CI `40364935041` logs; runners are now allocated. Build and TypeScript passed; lint failed with Prettier errors; PostgreSQL preflight passed but `node --test` had one incorrect fixture (4/5). Changed fixture and moved Node tests out of Vitest discovery to `scripts/sql-migration-check.cases.mjs` (`004e9c903`), updated `.github/workflows/ci.yml` (`e1d64aa`), deleted conflicting `scripts/__tests__/check-sql-migrations.test.mjs` (`9702122`). Follow-on `74e176760` correctly ensures `$$;` in the current fixture. None of this establishes a new green end-to-end CI without inspecting the latest run.
- GitHub detailed dated history and audit: [`docs/agent-notes/2026-10-28-menu-clover-audit.md`](agent-notes/2026-10-28-menu-clover-audit.md), committed `1f211c1e48b9d30759bd564be39ba4601ee7d8da`. Updated the other four canonical docs.
- **Google Drive mirror actually created, populated, moved and verified** in `PPP Pizzeria` folder (`1yM2IlDsbgPlQyVaWmawnotFN0TxIQMwj`): [2026-10-28 — PPPMTL — Relève technique menu, Clover, CI et déploiement — GPT-6](https://docs.google.com/document/d/1M9aEd9S-IN-oH_ZcMB5i5cCFgd5Q2CFCXzACnQxP83k/edit). It records the previous Oct 26 release, PR #12, owner image decision #18, Clover integration boundaries, this session's Git SHA work and next actions. Google Drive's `TAKATAK — MAIN / 00 — JOURNAL — État en direct` already contained a **separate** concurrent agent's summary of menu/Clover work; do not create duplicates or overwrite it.

### Verification and limits

- Used authenticated GitHub connector to read `AGENTS.md`, `WORKLOG.md`, five canonical docs, source files, menu snapshot, branches, issues, commits, `40364935041` job logs and later Action runs.
- GitHub provided actual assigned runners, Nitro build success, TypeScript success, lint failure, broken Node fixture. Latest looked-up `40639198899` on `74e176760` was pending; no green status is claimed.
- Direct external read of `https://pppmtl.com/menu` failed with cache miss and `https://pppmtl.com/healthz` was unavailable via this environment. **No true mobile browser interaction or exact current production SHA could be verified.**
- Current Clover menu snapshot: 175 items, 218 option groups, mapped to site products. Central TAKATAK Drive journal says merchant e-commerce/webhook/REST credentials prepared in another session, **not yet shown injected into Coolify**, and `DATABASE_URL` + end-to-end test outstanding. No secrets read or committed. Keep live payments fail-closed.
- Production app's known historical deployment: Coolify GitHub-App native autodeploy on Contabo VPS2 (26 Oct documentation), alternative `.github/workflows/deploy-coolify.yml` intentionally disabled. Do not enable both.

### Next exact actions (without duplicating another agent)

1. Re-read current HEAD, `WORKLOG.md` and `docs/agent-notes/2026-10-28-menu-clover-audit.md`; inspect CI runs/jobs for the **latest** SHA. Fix remaining lint/Vitest/PostgreSQL errors only if not already corrected by concurrent agent, then verify passing actual jobs.
2. Obtain approved deployed Coolify revision and browse PPPMTL live menu on mobile; test tap Desserts, large category list, sticky strip, item-sheet required-field scrolling, keyboard and reduced motion. Record evidence and any discovered residual bug, do not claim deployed based on push alone.
3. On real representative products check that every group belongs to that specific Clover item; preserve ID, min/max, prices and unknown-group ordering; keep the owner's Canva finished-yellow imagery decision (#18).
4. The direct Clover payment/customer connection remains gated by issues #5/#6: verified TAKATAK identity and PostgreSQL persistent checkout/webhook/outbox, safe worker/printer replays, secure server-only credentials, tested live merchant configuration. **Do not deploy paid checkout as a shortcut.**
5. Continue canonical GitHub handoff notes and append only new facts to the PPP Google Drive project doc above and main central journal, never repeat an existing agent's note or expose tokens.

**Last session files:** `WORKLOG.md`; `scripts/sql-migration-check.cases.mjs`; `.github/workflows/ci.yml`; deleted `scripts/__tests__/check-sql-migrations.test.mjs`; `docs/agent-notes/2026-10-28-menu-clover-audit.md`; `docs/PROJECT_STATUS.md`, `docs/TASK_QUEUE.md`, `docs/DEPLOYMENT.md`, `docs/DECISIONS.md`, this handoff. **No verified new site deployment**.

---



## CURRENT HANDOFF — 2026-10-26 (UTC)

**Production now runs on Coolify, verified.** `https://pppmtl.com` and `https://www.pppmtl.com` are served by Coolify application `pppmtl` (uuid `r13hz1mmbi4eeoc6ssxbvxnv`, project PPPMTL) on server **vps2** (Contabo, 209.145.49.63), branch `main`, native **Coolify GitHub-App auto-deploy ON**. The MochaHost Passenger copy (`~/pppmtl_node`) is no longer receiving traffic and is kept only as a rollback.

- **Release verified:** `48c00a4` (hydration fix) was deployed by a GitHub **webhook** 3 s after the push (Coolify deployment `pqqwxhcy2jctxxhcblwafvia`, status `finished`, container healthy on `/healthz`). Every later push to `main` deploys the same way.
- **Build:** Nixpacks, Node 22, `npm install -g bun && bun install --frozen-lockfile`, `bun run build`, start `node .output/server/index.mjs`, port 3000. Env: `NITRO_PRESET=node-server`, `PUBLIC_SITE_URL=https://pppmtl.com`, `NIXPACKS_NODE_VERSION=22`.
- **Secrets set in Coolify on 2026-10-26** (random, 48 characters, values only in Coolify): `PPP_ORDER_ACCESS_SECRET`, `PPP_ADMIN_ACCESS_TOKEN`, `PPP_ADMIN_SESSION_SECRET`. Verified live: a wrong token is refused, the real token opens `/admin/orders`.
- **Not set (owner action):** Clover credentials, `DATABASE_URL`. Live card payment stays disabled by design (`ordersPersistAcrossRestarts = false`, issue #6). Customers who press "Pay with Clover" see "This restaurant is not taking online orders yet" with a call button (verified live).
- **DNS (MochaHost zone):** apex A → 209.145.49.63 (TTL 300), `www` CNAME → apex, `ftp` A → 209.42.24.127. Mail stays on MochaHost: MX, mail, webmail, SPF and DKIM are unchanged. **Added** `_dmarc` TXT `v=DMARC1; p=none; rua=mailto:admin@pppmtl.com; fo=1` (monitor only). TLS: Let's Encrypt via Traefik, auto-renewed.
- **Fixed in `48c00a4`:** React #418 on home, menu and offers. The favourite button sat inside the product-card button (invalid HTML). Typecheck, ESLint, Prettier, 134 Vitest tests and the Nitro build pass locally. The live site shows no hydration error on 20 pages.
- **Known, unrelated:** `bun run test` reports `scripts/__tests__/check-sql-migrations.test.mjs` as a failed suite ("No test suite found"): it is a `node --test` file that Vitest also collects, and 1 of its 5 node tests fails. Not touched here.
- **Do not also enable** `.github/workflows/deploy-coolify.yml` (`PPPMTL_DEPLOY_VIA_ACTIONS`): native auto-deploy is the active mechanism.

**Next exact action:** owner supplies the Clover credentials and approves the durable PostgreSQL order store (issue #6) before any live payment. A PostgreSQL database can be created on Coolify vps2. After a few stable days, stop the MochaHost `pppmtl_node` app to free a MochaHost process.

---

## PREVIOUS HANDOFF — 2026-10-16 (America/Toronto)

**Repository:** `takatakca/pppmtl` (private), branch `main`, push/admin confirmed. **Main HEAD verified before this handoff update:** `99a20285128487132da2dc61914c95599639b646` (`docs/DB_ROLLOUT.md`); this handoff update and subsequent WORKLOG update create later commits. **Always fetch the real GitHub HEAD**. No open PRs at resume; issues #5 (TAKATAK Auth), #6 (durable checkout/outbox) and #7 (GitHub Actions runner provisioning) remain open.

### Last completed task

**Critical source repair:** `db/migrations/0002_ppp_atomic_payments.sql` was actually malformed. The previous agent's final string substitution truncated the `coalesce(p_payload_digest, '') !~ '^[a-f0-9]{64}$' OR` expression and repeated the remainder of the PL/pgSQL function after `COMMIT;`. Restored the complete validation and removed the second tail (commit `3eba0bbb1de512e3c56e89f26bcd0323941f10cc`).

**Preflight:** created `scripts/check-sql-migrations.mjs`, `scripts/__tests__/check-sql-migrations.test.mjs`, wired the Node structural test to the PostgreSQL job in `.github/workflows/ci.yml`. The checks detect duplicate/missing transaction bounds, unmatched dollar quotes and missing Clover 0002 digest/status guards. Node 22 was used to run a local reproduction of the five checker tests; **all five passed**. Independently inspected current GitHub migration file text: each of 0001 and 0002 has exactly one BEGIN/COMMIT, and 0002 has two function bodies/four dollar delimiters. **This is not a PostgreSQL syntax/execution test**.

**Server code:** added `src/lib/orders/postgres-transactions.server.ts` and `src/lib/orders/__tests__/postgres-transactions.test.ts` with an injected pool/client boundary, `BEGIN` → bound tenant-local `set_config` → COMMIT/ROLLBACK and guaranteed release, SQL-backed guest-order idempotency, Clover checkout session write before redirection and previously verified signed-event persistence. Guest storage rejects any browser-claimed customer identity and refuses `isGuest=false` without master verification; checkout destination requires Clover HTTPS hostname. **No database driver/pool has been provisioned or integrated into `order-service.ts` yet. Mock Vitest tests were authored but have not executed.**

**Docs:** updated `docs/PROJECT_STATUS.md`, `docs/TASK_QUEUE.md`, `docs/DB_ROLLOUT.md`, `docs/DEPLOYMENT.md`, `docs/DECISIONS.md`; `WORKLOG.md` claimed active task and must be marked partial at completion.

### Current and next work

1. **#7 — CI infrastructure:** run 38848538433 from the previous session had both jobs fail with no assigned runner and `steps=[]`. Newly pushed commits launched fresh CI attempts, including `38883685755` (pending when checked); distinguish queued work from failed runnerless jobs. Inspect Actions account/repository billing, hosted runner availability and policy. Once a runner actually executes jobs, run the exact current-main quality/test/build + PostgreSQL 0001/0002 SQL smoke suite, fix *actual* failures. Do not keep rerunning identical runnerless attempts.
2. **#6 — Production durability:** provision an approved PostgreSQL service + restricted role (no new billable Supabase project), apply both reviewed migrations and run the signed-payment/RLS tests. Connect the injected adapter to the existing synchronous order API by a carefully reviewed async/storage transition; ensure a checkout is durably committed before returning its payment URL. Add verified location→tenant scope, durable signed-webhook inbox, parallel/lease recovery, Clover title+print worker with ambiguous print/manual-review handling, reconciled refund/cancellation and backup/restart proof. **Keep `ordersPersistAcrossRestarts=false`.**
3. **#5 — Verified central identity:** integrate a PPPMTL-specific TAKATAK authorization assertion and server-side tenant/product entitlements; never reuse 1LV keys. Keep guest ID null until verified. Replace temporary admin login with TAKATAK roles before launching.
4. **Deployment:** identify the actual Coolify/Contabo/other PPPMTL application, HTTPS domain and scoped secrets; use CI-gated deployment only after successful checks; verify exact release SHA and `/healthz`, not just a queued deployment. At this handoff, public site fetch returned HTTP 403 and `/healthz` could not be read. These do not prove a release.

### Files changed in this session

`db/migrations/0002_ppp_atomic_payments.sql`, `scripts/check-sql-migrations.mjs`, `scripts/__tests__/check-sql-migrations.test.mjs`, `.github/workflows/ci.yml`, `src/lib/orders/postgres-transactions.server.ts`, `src/lib/orders/__tests__/postgres-transactions.test.ts`, `docs/PROJECT_STATUS.md`, `docs/TASK_QUEUE.md`, `docs/DEPLOYMENT.md`, `docs/DECISIONS.md`, `docs/DB_ROLLOUT.md`, `WORKLOG.md`, this handoff.

### Verification performed

- Read from authenticated GitHub: `main` branch SHA, repository access, AGENTS.md, prior handoff, issue/PR lists, CI workflows and runs, relevant SQL and order source. Pushed normal SHA-guarded file commits on authorized `main`; re-read the repaired migration, structural checker and the adapter. No force-push.
- Ran `node --test` on an equivalent local temporary copy of the five migration-preflight tests: **5 pass / 0 fail**. This verifies the checker logic only; the repository's exact files and complete Vitest/build were not executed locally.
- Inspected both migration files' actual GitHub contents with structural assertions; no double commit/trailing SQL issue remained.
- GitHub Actions runs up to `38883685755` were checked; prior attempted CI executions had `runner_id=0`/no steps. A new CI was pending at last check. No successful end-to-end CI, database migration, payment/refund or printer recovery was observed.
- Public `https://pppmtl.com/healthz` inaccessible; `https://pppmtl.com` returned 403 from web fetch. No functioning production SHA can be attested.

### Deployment status and outstanding accesses

**NOT DEPLOYED / VERIFIED IN THIS SESSION.** CI-triggered Coolify workflow has been skipped or awaits upstream status; the PPPMTL Coolify app and live database are not identified through connected tools. Production Clover Hosted Checkout is still fail-closed because orders remain in-memory. Need working GitHub-hosted runner allocation, an approved PostgreSQL target and migration credentials, PPP-specific verified TAKATAK assertion issuer/tenant mapping, merchant-side credentials, actual Coolify service and deploy API access. Never commit secrets. The connection to an external session orchestrator was not present; a prompt alone cannot restart stopped agent sessions.

### Next exact executable operation

Fetch `main` and latest CI jobs. If runnerless persists, implement/review the PostgreSQL-backed order/webhook/outbox path and scoped TAKATAK server assertions in source without enabling live payments. Execute full Postgres SQL/TypeScript checks as soon as an actual runner/DB exists; then complete deployment/rollback verification. Keep AGENTS/WORKLOG and these five docs in sync.

---



## CURRENT HANDOFF — 2026-10-15 late evening (America/Toronto)

**Repository:** `takatakca/pppmtl` · **branch:** `main`, direct pushes permitted and performed without force-push.  
**Latest main SHA confirmed immediately before this handoff update:** `861487b34d26e74fef1a3f65733fef6fff6694de` (`WORKLOG.md`). Updating THIS handoff produces a later SHA; read the actual GitHub branch HEAD at next launch.  
**Open issues:** [#5 authenticated TAKATAK/tenant permissions](https://github.com/takatakca/pppmtl/issues/5), [#6 durable order/payment/webhook store](https://github.com/takatakca/pppmtl/issues/6), [#7 GitHub Actions runner provisioning](https://github.com/takatakca/pppmtl/issues/7). No PRs open at the start.

### Last completed code tasks (committed, not production verified)

- `src/lib/integration/__tests__/clover.test.ts`: mocked Clover checkout now explicitly uses `CLOVER_ENV=sandbox`. Previously live-mode fail-closed safety prevented mocked checkout tests from executing their intended path.
- `src/lib/integration/providers/clover/orders.ts`: do not price or create a live Clover checkout using fallback static inventory when the Clover REST feed cannot be read. Sandbox may use the snapshot; production requires the provider-backed catalogue.
- `src/lib/integration/providers/clover/config.server.ts`: production payment readiness now also requires a REST token in addition to durable storage/merchant/Hosted Checkout/webhook credentials. **The in-memory storage guard still disables live payments.**
- `db/migrations/0002_ppp_atomic_payments.sql`: security-invoker `ppp.create_order_once` (tenant-scoped order idempotency) and `ppp.record_verified_clover_payment` (server-verified payment event deduplication, conflict checks, paid status update and a unique `CLOVER_TITLE` intent). Requires same-transaction `SET LOCAL ppp.tenant_id`; PUBLIC function EXECUTE revoked. No Clover signature is checked inside SQL; the caller must verify it. **No application DB driver calls these functions yet.**
- `db/tests/atomic-payments.sql`: rollback-only tests for same-tenant idempotency, duplicate signed webhook receipts, mismatched payload digest, paid order consistency, unique title-only outbox and cross-tenant session invisibility. `.github/workflows/ci.yml` now applies migrations 0001 and 0002 and runs both PostgreSQL tests as a restricted role.
- `src/lib/integration/core/webhook-body.server.ts` and `src/lib/integration/providers/clover/webhook.ts`: public incoming Clover webhook body limited to 128 KiB **while streaming**, ahead of HMAC/JSON work; return HTTP 413 for oversized, 400 for malformed body. Added `src/lib/integration/__tests__/webhook-body.test.ts` to cover raw bytes, streamed/declared size and handler rejection. Align test formatting with `.prettierrc`.
- Updated `docs/DB_ROLLOUT.md`, `docs/TASK_QUEUE.md`, `docs/PROJECT_STATUS.md`, `docs/DEPLOYMENT.md`, `docs/DECISIONS.md` and `WORKLOG.md` with explicit source-vs-deployed status and irreversible-payment release gates.

### Currently active / blocked work

**Priority 1 — #7:** Restore actual GitHub Actions runner assignment. Latest inspected run [38848450042](https://github.com/takatakca/pppmtl/actions/runs/38848450042) failed both `Typecheck, lint, tests and server build` and `PostgreSQL schema and tenant isolation` with `runner_id: 0` and **zero executed steps**. This is consistent with previous runnerless failures. Review GitHub repository/org billing, Actions restrictions and runner availability in Settings. No tool surfaced the admin billing/runner settings. Re-run CI on the exact current `main` SHA after the runner issue is resolved. Fix real build, types, lint, Vitest or PostgreSQL diagnostics only once the runner actually executes commands.

**Priority 2 — #6:** Obtain approved PostgreSQL connection/roles and staging migration access; review and run migrations 0001/0002 in order, test rollback/recovery, implement TypeScript transactional adapter and lifecycle that atomically stores checkout sessions before external redirection. Add durable webhook lease/retries, worker for Clover title, and print only after title with provider-side read-before-print and ambiguity/manual review. Tests must prove parallel requests, restarts, duplicate signatures and cross-tenant isolation. Schema/function SQL alone is **not** a working durable order service; keep `ordersPersistAcrossRestarts=false`.

**Priority 3 — #5:** Integrate validated TAKATAK identity and product/tenant entitlements through a dedicated PPPMTL-scoped API/assertion; never reuse another app's `TAKATAK_1LV_API_KEY`. Replace the temporary admin token with role-scoped operations login and authorize cross-device order history only via verified user identity.

**Priority 4 — deploy:** Identify PPPMTL's actual authorized Coolify/Contabo or other deployment target, provision scoped secrets and HTTPS without changing email DNS, then use **one** CI-gated deploy mechanism. Test exact commit SHA, HTTPS health and real credentials in staging. Do not enable live Clover production checkout without durable orders and verified backend/workers.

### Files written this continuation

`WORKLOG.md`, `src/lib/integration/__tests__/clover.test.ts`, `src/lib/integration/__tests__/clover-readiness.test.ts`, `src/lib/integration/providers/clover/orders.ts`, `src/lib/integration/providers/clover/config.server.ts`, `src/lib/integration/core/webhook-body.server.ts`, `src/lib/integration/providers/clover/webhook.ts`, `src/lib/integration/__tests__/webhook-body.test.ts`, `db/migrations/0002_ppp_atomic_payments.sql`, `db/tests/atomic-payments.sql`, `.github/workflows/ci.yml`, all five canonical docs and this file.

### Verification/commands genuinely performed

- Through the authenticated GitHub connector: read `AGENTS.md`, previous handoff, `WORKLOG.md`, queue/status, `main`, latest Actions runs/jobs, issues and PRs; reviewed relevant TypeScript, SQL and workflows; committed source changes on `main`, read-back/verified the latest branch head.
- GitHub Actions automatically launched after commits; checked run `38848450042`: both jobs failed **without an assigned runner or steps**. No successful new code build, typecheck, lint, Vitest, PostgreSQL migration/probe or outbox integration test can be claimed.
- Local runtime check: Node 22 exists, but Bun, `psql`, `postgres` server and authenticated private-repository clone/build access are unavailable. No real PostgreSQL or live Clover requests were executed.
- All source commits were published with ordinary updates. No force-push or secret was disclosed.

### Real deployment status

**NOT VERIFIED / NO SUCCESS CLAIMED.** The Coolify opt-in deploy workflow is skipped because CI has not succeeded and the target is not proven configured. No live application SHA, backend liveness, real card payment, database migration or print-out was observed. Live Clover payment remains fail-closed while the in-memory order store is in use. The newly added SQL functions must NOT be described as activated.

### Resume directly without redoing work

Re-read the first sections here, then `AGENTS.md`, `WORKLOG.md`, queue, deployment docs; fetch actual `main` HEAD and latest jobs. Do **not** rerun an identically runnerless CI repeatedly without a changed condition. Work on the next independently executable issue #6/#5 step while Actions runner provisioning is blocked, and preserve the above safeguards. No external autonomous session orchestrator was connected; automatic self-restart is not available from this chat alone.

---



## CURRENT HANDOFF — 2026-10-15, session continued after 15:04 Montréal

**Repository:** `takatakca/pppmtl` · **Release branch:** `main` (write permissions confirmed).  
**Last confirmed pushed commit BEFORE this handoff update:** `4942f45fcd817fe357111044ab09d94a4477938d` (WORKLOG). This file update creates another commit: always read the actual `main` SHA before writing further. No force push.  
**Open issues:** [#5 TAKATAK Auth and tenant permissions](https://github.com/takatakca/pppmtl/issues/5), [#6 PostgreSQL durable order/webhook/outbox](https://github.com/takatakca/pppmtl/issues/6), [#7 GitHub Actions runnerless jobs](https://github.com/takatakca/pppmtl/issues/7). No open PRs were found at resume.

### Last task completed (source commits pushed; production remains blocked)

- **Clover webhook correctness:** `src/lib/integration/providers/clover/webhook.ts` validates signed `PAYMENT` type, provider payment ID, checkout session ID and exact expected merchant before applying payment; rejects wrong merchant. Reversible REST lookup/title failures and unexpected exceptions release in-process replay claims, log a redacted error and return HTTP 503 plus Retry-After. Print failure is surfaced for manual review, not a claim that fulfilment succeeded.
- **Replay helper:** `src/lib/integration/core/webhook-security.ts` gained `releaseWebhookDelivery`. Reminder: still in-process memory, not durable and not exactly-once; #6 is critical.
- **Tests added:** `src/lib/integration/__tests__/clover.test.ts` has wrong-merchant, wrong-event, temporary REST error and thrown-exception retry cases. Also `clover-readiness.test.ts` verifies the live payment safety guard under multiple `NODE_ENV` values.
- **Clover payment gating:** `src/lib/integration/providers/clover/config.server.ts` blocks `CLOVER_ENV=production` when `ordersPersistAcrossRestarts=false`, regardless of Node environment.
- **PostgreSQL tenant safety:** `db/migrations/0001_ppp_orders.sql` now uses composite `(tenant_id, order_id)` foreign keys and `FORCE ROW LEVEL SECURITY` for all PPP tables; `db/tests/tenant-isolation.sql` tests no cross-tenant reads/writes/outbox references in a rollback-only transaction.
- **CI:** `.github/workflows/ci.yml` gained a PostgreSQL 16 service job that applies the migration on an ephemeral instance and runs the isolation test as a restricted role. **No PostgreSQL job has actually executed: GitHub runners are not being provisioned.**
- **CD:** `.github/workflows/deploy-coolify.yml` now uses the official `GET /api/v1/deployments/{uuid}` after the POST, waits for `finished`, requires deployment commit equals the passing CI SHA, and verifies optional `PPPMTL_HEALTHCHECK_URL` (default HTTPS `https://pppmtl.com/healthz`). Deploy job remains opt-in/disabled and untested against a real resource.
- **Documentation:** `docs/DB_ROLLOUT.md` created; `docs/PROJECT_STATUS.md`, `docs/TASK_QUEUE.md`, `docs/DEPLOYMENT.md`, `docs/DECISIONS.md` and `WORKLOG.md` updated.

### Next exact action — unfinished task

**1. CI infrastructure first:** investigate [issue #7](https://github.com/takatakca/pppmtl/issues/7) with GitHub repository/organization Actions policies, billing quota and runner provisioning. Attempt #2 of run `38776419726` was re-triggered through the authenticated GitHub plugin but again failed without running steps. Newest verified CI run `38792461370` failed, as did both jobs of `38792224759`; the GitHub Actions job response had `runner_id=0`, an empty runner name and `steps=[]`. Previous job logs failed with 404 BlobNotFound. **Do not assume these are compile/test failures.** Once a runner becomes available, rerun current-main CI and correct any real Nitro, TypeScript, ESLint, Vitest or PostgreSQL test diagnostics.

**2. Durable payments:** implement a real authorized PostgreSQL connection, verified tenant-bound transactions, persistent order creation, provider IDs, webhook deduplication, recovery worker, print-once outbox, backup/restore and integration tests. SQL exists but has never been applied to production or staging. Do NOT flip `ordersPersistAcrossRestarts` without actually replacing the store. See `docs/DB_ROLLOUT.md`.

**3. Identity:** integrate the TAKATAK master authority via PPP-specific scoped verification and role/tenant entitlements. Do not reuse the existing 1LV credential. Existing temporary admin cookie and signed guest receipts are not full TAKATAK SSO (issue #5).

**4. Hosting:** identify/authorize PPPMTL's actual Coolify/Contabo application (or another verified target), set server secrets without exposing them, attach correct domain and HTTPS, keep DNS email records intact; enable one deployment mechanism only after green CI, and confirm resulting revision/health. Only after durable payment checks may actual merchant checkout be enabled.

### Verification performed and deployment evidence

- Read `AGENTS.md`, prior handoff, tasks/status, GitHub HEAD/PRs/issues, source, checkout/security/webhook modules, workflows and recent GitHub Actions jobs.
- Pushed normal GitHub commits on `main`, read back updated webhook code, migration and CI workflows. All source modifications are recorded in WORKLOG; no local git clone was possible because this environment cannot resolve private GitHub via container DNS.
- Retried one old failed CI job through the GitHub API; still failed before starting its runner. No new build, ESLint, TypeScript, Vitest or SQL probe success can be attested.
- Verified Coolify's documented POST `/api/v1/deploy` and GET `/api/v1/deployments/{uuid}` API contracts, but **did not** call a real authenticated Coolify instance.
- External check: `https://pppmtl.com` returned HTTP 403 via the public fetch tool and `https://pppmtl.com/healthz` could not be retrieved. Neither is evidence of a working release.
- **Real deployment status: NOT VERIFIED / NO SUCCESS CLAIMED.** Optional Coolify workflow runs are skipped. No live payment, checkout, webhook printer or DB transaction was performed.
- Access required: Actions runners, authorized database/migration/app role, PPP-specific TAKATAK assertion service, live merchant credentials, identified Coolify instance and scoped API token. Never record credential values in docs or GitHub history.

### Files changed in this continuation

`src/lib/integration/providers/clover/webhook.ts`, `src/lib/integration/core/webhook-security.ts`, `src/lib/integration/providers/clover/config.server.ts`, `src/lib/integration/__tests__/clover.test.ts`, `src/lib/integration/__tests__/clover-readiness.test.ts`, `db/migrations/0001_ppp_orders.sql`, `db/tests/tenant-isolation.sql`, `.github/workflows/deploy-coolify.yml`, `.github/workflows/ci.yml`, `docs/DB_ROLLOUT.md`, `docs/PROJECT_STATUS.md`, `docs/TASK_QUEUE.md`, `docs/DEPLOYMENT.md`, `docs/DECISIONS.md`, `WORKLOG.md`, and this handoff.

### Agent continuity

Read this section and then the prior handoff. Do not redo merged PR #4 or previously shipped safety improvements. Maintain TAKATAK's central identity authority and strict tenant boundaries. An external orchestrator can restart future sessions only after it has been explicitly installed and authorized; a prompt cannot self-restart an interrupted agent. No orchestrator was connected or configured here.

---


## CURRENT HANDOFF — 2026-10-15, Montréal

**Repository:** `takatakca/pppmtl` (private) · **branch:** `main` · permission: GitHub write/admin.  
**Last pushed commit verified just before this handoff file update:** `74f7b478551d53a59002a6648572950bdc0254eb` (WORKLOG). This handoff update itself becomes the next commit; always fetch the actual branch head before further writes.  
**Open PRs:** none at session start. **Open issues:** #5 identity/permissions, #6 durable orders/Clover idempotency, #7 GitHub Actions runnerless failures.

### Last completed technical task

- Prior 2026-10-14 formatter cleanup succeeded via GitHub Actions bot commit `2de37b9afd521201d0f29dfff896f08a6fd7e0b5`.
- Hardened `src/lib/integration/providers/clover/checkout.ts`: only safe integer quantities 1–50 accepted; rejected fractions/non-finite values rather than rounding.
- Added `ordersPersistAcrossRestarts = false` in `order-store.server.ts`. `cloverCheckoutConfigured()` now **fails closed for real production checkout** (`NODE_ENV=production`, `CLOVER_ENV=production`) when durability is false; also requires the Clover webhook secret. It still allows configured sandbox tests; do not turn the durability flag on without a real transactional implementation.
- `src/lib/security/guest-identity.ts` makes every checkout a guest until a real TAKATAK session can be verified; browser-claimed `customerId` and `takatakCustomerId` are discarded in `placeOrder`.
- Added `src/lib/integration/__tests__/clover-readiness.test.ts` and `src/lib/security/__tests__/guest-identity.test.ts`; **tests have been written but not confirmed executed on a runner**.
- Investigated `takatakca/takatak-v1`: it has Supabase Auth and internal Master API OTP/identity routes. Existing master API authorization is specifically bound to 1LV; **never borrow `TAKATAK_1LV_API_KEY` for PPPMTL**. Requirements documented in `docs/IDENTITY_INTEGRATION.md`.
- Updated README/status/queue/deployment/decisions and switched the formatter workflow to manual trigger only, to avoid unplanned main pushes from bots.

### Currently blocked / next exact executable action

**#7 FIRST:** [Review run 38775503560](https://github.com/takatakca/pppmtl/actions/runs/38775503560) and the most recent failed [PPPMTL CI runs](https://github.com/takatakca/pppmtl/actions). October 15 runs, including 38775503560 and formatter 38775503784, report `runner_id=0`, empty `steps: []`, and their GitHub job-log fetch fails 404 `BlobNotFound`. This means no observed build, typecheck, lint or tests for the new code. GitHub's global status page lists Actions operational on October 15; this does not prove this repository's quota/billing/runner health. Review repository/org Actions/billing quotas, enabled runners and workflow job UI; resolve provisioning or ask GitHub support if necessary. Do not guess the cause and do not weaken CI. Then run **one real** `bun install --frozen-lockfile; NITRO_PRESET=node-server bun run build; bun run typecheck; bun run lint; bun run test` on current `main`, fix any actual diagnostics, and push.

**#6 SECOND:** `db/migrations/0001_ppp_orders.sql` exists but was not applied; no PostgreSQL connection, migration deploy, durable adapter, transactional webhook claims/outbox, backup or recovery test exists. Implement it with an authorized dedicated database (TAKATAK tenant scopes), verify retry/print idempotency and only then change checkout readiness.

**#5 THIRD:** implement scoped TAKATAK ↔ PPPMTL asserted customer identity and server-side tenant entitlements (see IDENTITY_INTEGRATION.md). Current temporary admin session is not TAKATAK SSO.

### Files changed during this continuation

`src/lib/integration/providers/clover/checkout.ts`, `src/lib/integration/providers/clover/config.server.ts`, `src/lib/integration/__tests__/clover-readiness.test.ts`, `src/lib/orders/order-store.server.ts`, `src/lib/orders/orders.functions.ts`, `src/lib/security/guest-identity.ts`, `src/lib/security/__tests__/guest-identity.test.ts`, `.github/workflows/format-once.yml`, `README.md`, `WORKLOG.md`, `docs/IDENTITY_INTEGRATION.md`, `docs/PROJECT_STATUS.md`, `docs/TASK_QUEUE.md`, `docs/DEPLOYMENT.md`, `docs/DECISIONS.md`, and this handoff.

### Verification and access actually used

- Inspected GitHub repository permissions, `main` SHA, open issues/PRs, previous GitHub Actions run metadata, job summaries and historical logs through authenticated GitHub connector; commits above pushed and verified by head/sha reads.
- Latest **observed successful individual checks** remain from the 2026-10-14 CI run `38614204613`: Nitro build and TypeScript passed; ESLint failed Prettier formatting (formatter bot later changed source). **No comprehensive green CI on current head**.
- Attempted to fetch October 15 job logs, but GitHub returned 404 BlobNotFound; `runner_id=0` and no steps are observable. No evidence these jobs executed any build command.
- Consulted official Coolify API docs: `POST /api/v1/deploy?uuid=...` is supported, but no authenticated PPPMTL Coolify app or active deployment was found.
- Attempted external `https://pppmtl.com/healthz`; current web fetch could not access the URL. No live deployed SHA/version, HTTP health or Clover transaction is verified.
- Local container has no GitHub DNS/network credentials for cloning the private repository and cannot install the project's locked dependencies there.
- External access still needed: actual production host/Coolify app, deployed branch/domain mapping, DB/Pg credentials and migration rights, properly scoped TAKATAK assertion auth backend, Clover merchant/webhook secrets, and functioning GitHub Actions runners. Never expose secrets in GitHub, UI or docs.

### Production/deployment status

**NOT DEPLOYED OR VERIFIED IN THIS SESSION.** The opt-in Coolify workflow remains skipped; deployment must be gated by green CI and a matching exact `main` SHA. Real Clover production charges are now blocked in source until order storage is durable. Continue with all independent code/docs work, but do not claim a live launch or complete issue #5/#6/#7.

### Resume instructions

Read `AGENTS.md`, this current section, `WORKLOG.md`, `docs/TASK_QUEUE.md` and `docs/DEPLOYMENT.md`. Check `main` and GitHub Actions, then resume issue #7 recovery; once a working runner exists, address real CI diagnostics and implement #6/#5. No force-push and no duplicating already merged work.

---

## HISTORICAL HANDOFF — 2026-10-14


**Date:** 2026-10-14 (America/Toronto)  
**Repository:** [takatakca/pppmtl](https://github.com/takatakca/pppmtl) (private)  
**Release branch:** `main` · GitHub connection: admin/push granted  
**Last confirmed pushed commit before this handoff document:** `326eaa047f8aa731eee3e1ef5c3a8e0dc6e0ac2c` (WORKLOG update).  
**This handoff document itself is a later commit:** always read the current branch SHA from GitHub before making changes. No force push.

## Last completed work

1. Reused and merged PR #4 (commit `c93d17b`): NDG 16:00–03:00, Saint-Léonard 10:00–23:00, Hochelaga all-brand location with hours unspecified until approval.
2. Hardened checkout return so `?paid=1` does not imply payment; preserved carts and rejected invalid modifier selections and quantities.
3. Implemented a **temporary** server-side auth seam:
   - `src/lib/security/admin.server.ts`, `admin.functions.ts`, `src/routes/admin.sign-in.tsx`: 8-hour signed HttpOnly admin cookie, secure operations sign-in/logout. Admin functions in `src/lib/orders/orders.functions.ts` and `src/lib/integration/integrations.functions.ts` now require a session.
   - `src/lib/security/order-access.server.ts`: signed 14-day browser-scoped order grants; server functions no longer trust a caller-supplied phone/customer ID to return another customer's orders.
   - Per-browser random HttpOnly checkout nonce added to the idempotency key; order IDs generated with `randomUUID()`.
   - Regression tests in `src/lib/security/__tests__/access.test.ts`.
4. Added `.github/workflows/ci.yml` (Bun install, Nitro build/route generation, typecheck, lint, Vitest) and gated the opt-in Coolify deployment workflow on successful `main` CI.
5. Established the required five documents (this file, PROJECT_STATUS, TASK_QUEUE, DEPLOYMENT, DECISIONS) and updated `AGENTS.md`, `WORKLOG.md`, `README.md`.

## Currently active task / next exact action

**FIRST:** inspect [GitHub Actions](https://github.com/takatakca/pppmtl/actions/workflows/ci.yml) for the newest `PPPMTL CI` run on the actual `main` head, fetch failed job logs, fix any remaining typecheck/lint/tests/build errors and push; repeat until a fully green CI run finishes.

At creation of this handoff, earlier CI run [38613539747](https://github.com/takatakca/pppmtl/actions/runs/38613539747) failed at `tsc --noEmit` because strict env access requires brackets and new routes had not been generated before typecheck. Both causes were addressed on `main` in commits `0ea598e`, `23a7cb6` and `6216d7b`. Intermediate runs were cancelled due to follow-up pushes; latest observed run `38613991887` was queued. **No passing CI suite or production build is claimed yet.**

**SECOND:** continue mandatory P0 items [#5](https://github.com/takatakca/pppmtl/issues/5) (per-tenant TAKATAK Auth, final authorizations) and [#6](https://github.com/takatakca/pppmtl/issues/6) (durable orders, checkout/webhook idempotency, retry outbox). Work on independent pieces while waiting for verified external credentials.

## Files changed this session

- `src/lib/security/admin.server.ts`
- `src/lib/security/admin.functions.ts`
- `src/lib/security/order-access.server.ts`
- `src/lib/security/__tests__/access.test.ts`
- `src/routes/admin.sign-in.tsx`
- `src/routes/admin.orders.tsx`, `src/routes/admin.integrations.tsx`
- `src/lib/orders/orders.functions.ts`, `src/lib/orders/order-service.ts`
- `.github/workflows/ci.yml`, `.github/workflows/deploy-coolify.yml`
- `AGENTS.md`, `README.md`, `WORKLOG.md`
- `docs/PROJECT_STATUS.md`, `docs/TASK_QUEUE.md`, `docs/DEPLOYMENT.md`, `docs/DECISIONS.md`, this handoff.

## Commands / verification actually executed

- GitHub connector: read repository metadata, default branch, worklog, source files, open PRs/issues; fetched file SHAs.
- GitHub connector: committed each code/doc file to `main`, read back relevant files and verified branch head between stages.
- GitHub Actions CI was configured and triggered by commits. The failed run installed dependencies and executed `bun run typecheck`; subsequent build-first CI is awaiting a trustworthy final outcome.
- Container `git ls-remote` could not access github.com because the local container lacked DNS/network access; changes were made with the authenticated GitHub connector.
- No connected Coolify app, Clover payment credentials, external DB or stable production health evidence available. No successful live deployment or paid transaction was verified.

## Known problems and risks

- **CRITICAL #6:** order store and webhook replay/dedup are still in-process memory; unsafe for multi-instance or restart scenarios. Do not enable real paid production checkout until replaced by durable transactional storage and verified outbox.
- **CRITICAL #5:** temporary PPP bootstrap login is not central TAKATAK Auth; no actual tenant/entitlement backend is connected. Guest grants work only in the issuing browser and depend on its secure cookie; users cannot recover cross-device history yet.
- **Credentials:** these three independent 32+ character server secrets must be provisioned in production, never exposed in browser or Git:
  `PPP_ADMIN_ACCESS_TOKEN`, `PPP_ADMIN_SESSION_SECRET`, `PPP_ORDER_ACCESS_SECRET`. Without order secret, `placeOrder` fails closed.
- **Clover:** merchant ID, Hosted Checkout e-commerce private key, signed webhook secret, REST token and actual merchant tax/printing config need live secure setup.
- **Hostname / hosting:** `pppmtl.com` production target and current deployed SHA were not verified. Existing files mention both Lovable and Coolify; do not assume either is live.
- **Approved facts:** Hochelaga hours must stay unpublished until the owner approves exact times; external Uber Eats/DoorDash/other store hour updates remain outside this repo.
- CI can uncover additional build/typing/security issues. Do not merge via force-push; consult fresh head and review other agent changes.

## Deployment status

**NOT VERIFIED / NOT DECLARED SUCCESSFUL.** The optional Coolify workflow is intentionally skipped unless `PPPMTL_DEPLOY_VIA_ACTIONS=true` and the two Coolify secrets are configured. It now triggers only after a successful push-originated `main` CI result. Native Coolify GitHub deployment remains an alternative, not confirmed.

## Next action after green CI

Verify which live host actually serves pppmtl.com and which commit, configure server secrets and TLS via authorized host access, implement durable orders and TAKATAK Auth, run controlled Clover payment/retry/refund tests, then deploy and verify app health + live version. Update these files with actual SHAs, logs, test outputs, deployment UUID and any remaining barriers.

**Handoff rule:** resume from the newest source of truth in GitHub; do not repeat tasks already recorded as complete; do not invent a successful deployment.

## 2026-12-09 — Pita Libanais factual reconciliation (GPT-6)

Read the v3 `COMPANY-INFORMATION.md` master and reconciled the apparent phone/location conflicts. Agency contact is +1 514-825-2825; customer-facing restaurant phone is +1 450-999-4999 (the Pita public page shows the restaurant number, and the brand's null phone intentionally falls back to GROUP_PHONE). NDG is 6280 Av Somerled, Montréal QC H3X 2B6; daily 16:00–03:00. Saint-Léonard is 5839 Rue Jean-Talon E, Montréal QC H1S 1M4; daily 11:00–23:00. Hochelaga is 3583 Rue Sainte-Catherine E, Montréal QC H1W 2E6; Pita's public page lists it and the brands.ts kitchen helper includes it, but its hours are null / “call for hours”. Do NOT copy PPP Pizzeria's separate temporarily_closed lifecycle at Sainte-Catherine onto Pita Libanais.

Owner's 2026-10-29 merchant email records Pita DoorDash NDG store 28719391 and Hochelaga store 33596955, but does not prove current public availability. All configured external Pita links remain live:false; public Order online CTA destination cannot be retrieved; no guest checkout tested. ON2GO remains a dated snapshot with conflicting hours. No source code change warranted; source SHA 1d368f1499d6cfc79580dfa879ba2acb037a6e18 passed CI run 47857159501; subsequent main commits are docs-only. Current main HEAD 6f61023c1029c65f3c2853c59e77181f567d4026. Unrelated draft PR #36 is open; no Pita PR identified.

Exact remaining gates: Drive admin enables connector (still DISABLED_BY_ADMIN / NOT_AVAILABLE); live merchant portal access for DoorDash/Uber Eats/Clover; Pierre/Matt confirms Hochelaga hours and current operating/order status; Coolify runtime SHA access; guest checkout verification up to payment. No external settings, listing, payment, domain, DNS, order or deployment changed. Full audit: [Pita Libanais resolution pass](docs/agent-notes/2026-12-09-pita-libanais-resolution-pass.md).

---

## 2026-12-09 16:40 ET — CI and public-page recheck

Requested run [48317964794](https://github.com/takatakca/pppmtl/actions/runs/48317964794) on commit `fbb0a7fa43a2701d5bc5981ae3d7193aa021e4c5` completed SUCCESS. Both jobs passed: Typecheck/lint/tests/server build, and PostgreSQL schema/tenant isolation including durable Clover order/courier dispatch probes. This verifies CI only, not production deployment.

Freshest public crawl (4 days old) still indexes Pita page with restaurant phone (450) 999-4999, NDG 16:00–03:00, Saint-Léonard 11:00–23:00, Hochelaga “call for hours”, the current family/duo and shish taouk/shawarma menu, and an Order online CTA. Direct web open of www and apex failed twice; CTA destination and guest checkout remain unverified. Google Drive rechecked: DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false. No code or external changes, no deploy/payment/domain/DNS/order/email. Detailed evidence and exact gates: [CI/page recheck note](agent-notes/2026-12-09-pita-libanais-ci-page-recheck.md).

---

## 10 décembre 2026 — Fiche publique Pita Libanais

La fiche https://pppmtl.com/marques/pitalibanais répondait en HTTP 200 sur le service PPP, version 57a02598. Elle affichait dix plats, Hochelaga et une fermeture à 3 h à NDG. Le domaine dédié et le sous-domaine historique renvoyaient NXDOMAIN chez Google et Cloudflare. Le dépôt de la marque contient dix-huit plats avec des photos et deux cuisines ouvertes de 11 h à 23 h. La fiche partagée reprend ces données, désigne sa propre URL comme canonique et propose le téléphone en attendant la confirmation d’un canal de commande propre à la marque. Le code source et les contrôles de la boutique dédiée se trouvent dans https://github.com/takatakca/pitalibanais.ca/pull/2 au commit 345a8f15034b3fae8041eba4525fb59c967d11c2. Vérifier le SHA de production, les horaires en HTML et JSON-LD et les dix-huit fiches après déploiement. Aucun achat, paiement ou envoi de courriel.
Rendu serveur local vérifié sur la branche de la PR nº 50. Les 18 photos répondent en HTTP 200, les deux restaurants ont les heures attendues et l’URL canonique est celle de la fiche publique.

## 10 décembre 2026, 18 h HNE — PPP, succursales et catalogue mobile

La [PR nº 60](https://github.com/takatakca/pppmtl/pull/60) a intégré les horaires locaux, le choix de succursale, les liens du répertoire et l’aide sans compte à la révision 3d3fa422. Sa [CI](https://github.com/takatakca/pppmtl/actions/runs/48666419672) a réussi les deux tâches. Le [complément mobile](https://github.com/takatakca/pppmtl/commit/9f2ad75b58651bb035c482ba592fd26fb6f5e12a) filtre les cuisines fermées dans les 17 fiches et reprend les liens publics du répertoire. La fiche Uber Eats de Saint-Léonard au 5839, rue Jean-Talon Est sert à consulter le menu. Vérifier la disponibilité avec une adresse avant d’annoncer la livraison. La fiche publique DoorDash 33598081 se déclare inactive. Garder le téléphone disponible.

À 17 h 59 HNE, les deux points de contrôle /healthz indiquaient 240d64b1. À Saint-Léonard, le pied de page public renvoyait encore au DoorDash de NDG. Les quatre fichiers WebP du Végé Burger et du Tacos Bœuf répondaient 404. Sur 173 articles mobiles, ces deux produits partageaient la photo générique du burger. Les essais locaux isolés ont vérifié 216 rendus de composants et trois redirections. La CI et la vérification publique du complément restent à confirmer dans le [ticket nº 37](https://github.com/takatakca/pppmtl/issues/37).

Après déploiement, vérifier les deux domaines, les quatre fichiers par empreinte et les deux formats de chaque produit dans le catalogue. Contrôler que seules les cuisines NDG et Saint-Léonard sont proposées. Obtenir les quatre photos manquantes et les six preuves d’exploitation décrites dans le ticket. Avis de fin NON ENVOYÉ.

## 10 décembre 2026, 18 h 42 HNE — PPP Direct, reprises d’un même panier

La [PR nº 67](https://github.com/takatakca/pppmtl/pull/67) reprend les reçus de la nº 66. La [révision serveur](https://github.com/takatakca/pppmtl/commit/4f7235f19d54529d25d9854cbb08cf99034a9cdd) coordonne les demandes du même panier au sein du processus et entre serveurs. Elle attend la confirmation de PostgreSQL avant de rendre un lien de carte disponible dans le reçu Web ou mobile. Aucune migration ni modification des paramètres marchands. Les tests font appel à PostgreSQL temporaire et à Clover simulé. Vérifier les deux tâches de la dernière révision et les résultats de reprise avant publication.

À 18 h 38 HNE, le [contrôle public](https://github.com/takatakca/pppmtl/actions/runs/48674005933/job/149607146355) a obtenu 32 réponses HTTP 200 à c091af6c. Les 173 produits et 17 catégories ont des descriptions en français, anglais et espagnol. Le catalogue relie 169 paires de photos et expose NDG et Saint-Léonard. Les quatre WebP examinés ont les mêmes empreintes que Git sur les deux domaines. Relever de nouveau les versions après chaque publication native. Ne pas activer de publication parallèle. Le [suivi nº 37](https://github.com/takatakca/pppmtl/issues/37) distingue les tests automatisés des six preuves de production encore attendues.

À 18 h 43 HNE, le [test avant correction](https://github.com/takatakca/pppmtl/actions/runs/48674677263/job/149609881219) a reproduit deux appels au simulateur pour une seule commande et la perte de l’état soumis après un échec tardif. Le [complément](https://github.com/takatakca/pppmtl/commit/f0a445a3056252ef5b0e6bdd84d46606b33a625f) relit l’état enregistré lorsqu’un autre serveur a pu confirmer la commande. Un échec de relecture ne doit pas réafficher un ancien lien. Sept tests PostgreSQL ont été ajoutés au total. La garantie est limitée au même identifiant de commande ou au même panier dans le périmètre de déduplication existant, sans validation de paiements réels.

À 18 h 50 HNE, le [complément Interac](https://github.com/takatakca/pppmtl/commit/1ae4fef772eb876f324fb68616021ca24414ca56) incorpore la nº 70. Pour une même commande, seul le processus ayant enregistré le passage initial de CREATED à SUBMITTED peut lancer l’annonce Interac. Un second processus relit l’état sans le remettre en attente. Le huitième test simule deux tentatives concurrentes et un retour tardif, en vérifiant que le nombre d’appels réseau reste nul. Les essais de la PR utilisent exclusivement les données de test. Vérifier la CI du dernier commit et le statut public des deux domaines dans le ticket nº 37.

## 10 décembre 2026, 19 h 29 HNE — PPP Direct et annulations

La [nº 67](https://github.com/takatakca/pppmtl/pull/67) a été fusionnée à a7d601adf51d77f7c58c6f7aef56e0bc88de1458 après les 331 tests généraux et 22 tests PostgreSQL de sa révision 7471719e. Aucun écart de fichier entre ces deux révisions. La [nº 74](https://github.com/takatakca/pppmtl/pull/74) poursuit la nº 72 à partir de 2df65373 avec le complément du 10 décembre de 9 382 octets, appliqué une seule fois. La base valide l’annulation avant modification du cache. Une demande Interac annulée garde un statut cohérent après redémarrage. Les tests couvrent aussi une écriture indisponible, une réservation en cours, une session déjà liée et la libération du panier après confirmation. Vérifier la CI et la publication native avant de considérer ces protections comme actives. Les simulations ne certifient pas les six opérations réelles du [ticket nº 37](https://github.com/takatakca/pppmtl/issues/37).
## 11 December 2026, 11 h 28 HNE — PPP NDG current main and blockers

Current main is `c08378f63fd8b76f48650ed127d0b6c55e7a9c6d`; exact CI [48819795621](https://github.com/takatakca/pppmtl/actions/runs/48819795621) SUCCESS 2/2. A fresh GET-only proof [48720289924 attempt 9](https://github.com/takatakca/pppmtl/actions/runs/48720289924) confirms both public hosts serve exactly this SHA with healthy /healthz and 8/8 HTTP 200 across /healthz, /orders, /support/order and Saint-Léonard. The fallback deploy workflow [48824945517](https://github.com/takatakca/pppmtl/actions/runs/48824945517) is SKIPPED; public /healthz is the release proof, not the fallback. Fresh anonymous Chromium /orders test [48806879435 attempt 2](https://github.com/takatakca/pppmtl/actions/runs/48806879435) proves empty state after hydration only, not authenticated customer receipt history.

PR #67 and #74 are merged. PR #78 is OPEN/DRAFT with 9 commits ahead / 0 behind, two parser files only, exact CI [48825025958](https://github.com/takatakca/pppmtl/actions/runs/48825025958) SUCCESS 2/2; standalone voice parser is not yet wired into storefront/cart and requires accessible human-review UI, locale and physical-device acceptance before merge. PR #57 is closed without merge/superseded by #78; stale docs PR #71 is closed without merge; PR #45 is separate and untouched.

PPP NDG is still **NON FINALISÉ** with **0/6 real production operational proofs**: production DB/RLS/migration + backup/restore; durable Clover order/payment; signed webhook/replay; refund; physical print-once; SMTP receipt delivery. Exact operator action: give a strictly read-only, redacted Coolify evidence pack for resource `r13hz1mmbi4eeoc6ssxbvxnv` covering running revision/readiness/events, DB ledger/role/RLS/restore, outbox-worker/scheduler, webhook configuration presence, printer queue and SMTP delivery state. Matt must approve the documented price discrepancies, four product photos, canonical hours and actual channel status. Existing signed-receipt browser only for real history test.

Google Drive remains DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false; no sync. Workspace admin must enable connector; then copy and re-read current audit note. No purchase/order/payment/refund/deploy/restart/customer data/email was used.


## 11 December 2026, 11:30 HNE — OOEUF NDG latest continuation

PR #43 is merged. Current main `cf2880100b03c502bc53d6a2dc852ab9ee004941`; exact main CI [48825709412](https://github.com/takatakca/pppmtl/actions/runs/48825709412) SUCCESS 2/2. Coolify Actions deployment [48825788960](https://github.com/takatakca/pppmtl/actions/runs/48825788960) SKIPPED. GET-only run [48720289924 attempt 9](https://github.com/takatakca/pppmtl/actions/runs/48720289924), job 150124125037, gives both domains /healthz HTTP 200 and 8/8 GETs HTTP 200, with runtime SHA c08378f...; its own log explicitly says equals_target=False against target_main 84cb2f.... Compare c083→cf288 is 6 commits ahead / 0 behind and only docs paths, no app-source change. Never claim exact commit equality with the run target.

OOEUF source still has Uber Eats NDG and DoorDash 34525477 live:false, protected by test. Current web reader caches (2–5 days old) show all marketplace CTAs; no fresh route GET of /marques/ooeuf. Clover 6280 returns JS shell only; Uber Eats lists H4B 2V5 / 16:30–03:15 but Delivery unavailable / Too far to deliver without destination; PPP lists H3X 2B6 / 16:00–03:00; DoorDash official store says OOeuf is not active. Keep links disabled.

Operator actions: (1) Coolify operator supplies read-only current resource status/logs and timestamped GET of /healthz + /marques/ooeuf on apex/www with served SHA and CTA evidence; (2) merchant operator confirms Clover menu/options, Uber canonical address/hours and pickup/delivery for an approved non-personal test postal code, and current DoorDash 34525477 status; (3) workspace admin enables Google Drive then syncs/re-reads notes. Google Drive search still returns DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false. No purchase/order/payment/refund/personal-data sharing/deploy/restart/email. Status remains NON FINALISÉ.


## 11 décembre 2026, 11 h 40 HNE — OOEUF : preuve publique fraîche

Les deux fiches [apex](https://pppmtl.com/marques/ooeuf) et [www](https://www.pppmtl.com/marques/ooeuf) ont été ouvertes aujourd'hui. Le bloc principal OOEUF ne montre qu'un CTA vers Clover 6280; pas de boutons Uber Eats/DoorDash OOEUF. Le footer partagé du site PPP présente toutefois des liens génériques PPP Direct/Uber Eats/DoorDash/Skip : les deux liens marketplace testés pointent vers PPP Pizzeria (NDG), et non OOEUF. Owner doit décider de masquer ou d'étiqueter ce groupe dans les pages `/marques/$brandId`; aucun changement sans décision.

La page Clover 6280 est JS-only au lecteur. Uber Eats OOEUF NDG indique Delivery unavailable, H4B 2V5, 16:30–03:15 (contre H3X 2B6, 16:00–03:00 dans PPP); DoorDash 34525477 affiche OOeuf is not active. Uber/DD restent `live:false`.

Sonde GET-only [48720289924 attempt 11](https://github.com/takatakca/pppmtl/actions/runs/48720289924), job 150130884025 : 8/8 GET HTTP 200 sur apex/www; /healthz sert SHA `78202d4...`. Journal indique `equals_target=False` contre l'ancien `target_main=84cb2f...`; compare 78202d4→main `c3ae16f...` = 5 commits docs-only, aucun changement de code applicatif. Main CI [48827426745](https://github.com/takatakca/pppmtl/actions/runs/48827426745) était encore pending au dernier contrôle; CI précédent [48826997414](https://github.com/takatakca/pppmtl/actions/runs/48826997414) SUCCESS 2/2. Les jobs Coolify du main précédent étaient SKIPPED; preuve de l'état natif et GET direct de /marques/ooeuf hash/SHA restent à fournir.

Blocages : décision owner footer; opérateur Coolify fournit GET horodaté /healthz + /marques/ooeuf sur deux hôtes et état resource read-only; opérateur marchand confirme Clover/Uber/DD; Drive est `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`, aucune synchro. Statut NON FINALISÉ; aucun achat/commande/paiement/remboursement/déploiement/email.


## 11 décembre 2026, 11 h 44 HNE — contrôle final de ce passage

- Main HEAD exact : `6871ec8c5b7a0475735f27ab0abe18099a3b73c2` (commit documentaire d'audit).
- CI exact sur ce HEAD : [48828135964](https://github.com/takatakca/pppmtl/actions/runs/48828135964), **SUCCESS 2/2**. Les jobs « Typecheck, lint, tests and server build » et « PostgreSQL schema and tenant isolation » sont terminés avec succès.
- Déploiement associé : [48828226473](https://github.com/takatakca/pppmtl/actions/runs/48828226473), **SKIPPED**. Le déploiement natif Coolify reste à confirmer par l'opérateur; aucune action de déploiement n'a été lancée.
- Comparaison du runtime prouvé `78202d4b8bbce17d3124b359603eeea0d3958dea` à ce HEAD : 7 commits ahead / 0 behind, huit chemins modifiés et tous de documentation; aucun fichier applicatif ne change. Le code public servi est donc identique au code applicatif courant de main, mais le SHA complet n'est pas égal au HEAD.
- La sonde publique [48720289924, tentative 11](https://github.com/takatakca/pppmtl/actions/runs/48720289924) confirme 8/8 GET HTTP 200 sur apex et www, `/healthz` au SHA `78202d4...`; elle n'a pas interrogé `/marques/ooeuf`. Le lecteur web a ouvert aujourd'hui les deux fiches OOEUF : CTA principal Clover uniquement; le footer PPP commun possède encore un groupe de liens PPP Direct/Uber Eats/DoorDash/Skip. Les liens Uber et DoorDash vérifiés dans ce footer pointent vers PPP Pizzeria, pas OOEUF.
- Clover demeure JS-only au lecteur; Uber Eats OOEUF NDG est « Delivery unavailable » et l'adresse/les heures divergent (H4B 2V5 / 16:30–03:15 versus H3X 2B6 / 16:00–03:00 sur PPP); DoorDash 34525477 annonce « OOeuf is not active ». Uber/DoorDash OOEUF restent `live:false` dans le source et test.
- Google Drive : `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`; aucune note Drive n'a été lue, écrite ou synchronisée.

**Actions qui restent bloquantes avant 100 % :** (1) owner PPP : décider si le groupe Order du footer partagé doit être masqué ou étiqueté comme destinations PPP Pizzeria sur la fiche brand OOEUF; (2) opérateur Coolify : fournir état/logs read-only du resource `r13hz1mmbi4eeoc6ssxbvxnv` et GET horodaté `/healthz` + `/marques/ooeuf` sur apex/www avec SHA, statut et hash de réponse; (3) opérateur marchand : confirmer menu/options Clover 6280, adresse/heures/canaux pickup+delivery Uber avec zone de test non personnelle approuvée, et statut DoorDash 34525477; (4) administrateur ChatGPT : réactiver Drive puis synchroniser et relire le journal. Ne pas réactiver les liens Uber/DD avant preuves merchant positives.

Statut : **OOEUF NDG NON FINALISÉ**. Aucun achat, panier soumis, commande, paiement, remboursement, donnée personnelle partagée, modification marchand, DNS/secret, redémarrage/déploiement ou courriel.


## 11 décembre 2026 — OOEUF NDG, revalidation 12:20 HNE

Main `94184988c0da0b6f1196c38b20344e12931eaa16`; CI exact [48835312427](https://github.com/takatakca/pppmtl/actions/runs/48835312427) SUCCESS 2/2; workflow Coolify [48835555915](https://github.com/takatakca/pppmtl/actions/runs/48835555915) SKIPPED. PR #43 fusionnée à `e286613...`. Preuve GET-only [48720289924 tentative 14](https://github.com/takatakca/pppmtl/actions/runs/48720289924/attempts/14), job 150159437809 : apex+www /healthz HTTP200, SHA servi `07a81de...`; les autres trois routes sur les deux hôtes aussi HTTP200 (8/8). Le compare 07a81de→941849 est 2 commits ahead/0 behind, deux fichiers documentaires seulement : le code LIVE est donc identique au code applicatif main, sans égalité du SHA complet. Le script affiche un comparator false périmé car il compare à l'ancien `84cb2f...`; les SHA `served=` sont bien `07a81de...` sur les deux domaines.

Fiche OOEUF ouverte aujourd'hui : CTA principal Clover seul; footer partagé PPP présente PPP Direct/Uber/DD/Skip, dont Uber et DoorDash pointent vers PPP Pizzeria, pas OOEUF. Clover 6280 est JS-only pour le lecteur, donc parcours inconnu. Uber OOEUFS EXPRESS NDG indique Delivery unavailable, H4B 2V5 /16:30–03:15, Pickup tab sans test; son menu contient d'autres familles de plats et Big Matt 12,00 $ contre 10,00 $ sur la fiche OOEUF. L'association du store à la cuisine NDG reste à confirmer. DoorDash 34525477 inaccessible au lecteur aujourd'hui; le dernier contrôle officiel lisible le 10 décembre disait « OOeuf is not active ». Les deux marketplaces restent `live:false` dans le source et le test. Owner doit décider du libellé/footer. Drive : `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`, aucune synchro.

Bloqueurs : (1) owner décide masquer ou annoter les liens de footer PPP; (2) Matt/opérateur marchand vérifie Clover 6280, l'identité/menu/prix/adresse/heures/canaux Uber, et le statut DoorDash 34525477; (3) opérateur Coolify fournit logs/état natifs read-only et GET horodaté /healthz + /marques/ooeuf apex/www; (4) admin Workspace réactive Google Drive puis sync et relecture. Aucun achat/commande/paiement/remboursement/déploiement/email/PII.


## OOEUF NDG — handoff 11 décembre 2026, 12:50 HNE

Reprendre la note docs/agent-notes/2026-12-11-ooeuf-ndg-live-audit.md avant toute action. État exact : main 19db9634640fc46c8e32ca1d9c67794403c487ea, CI [48839963330] SUCCESS 2/2, déploiement [48840091867] SKIPPED, PR #43 fusionnée, pas de PR OOEUF ouverte. PR #79 (parseur vocal) et #45 (Po Poulet) sont sans lien avec OOEUF et restent draft.

Runtime prouvé par la sonde anonyme [48720289924 attempt 16](https://github.com/takatakca/pppmtl/actions/runs/48720289924/attempts/16) : SHA 14808285307fc0b8f71fc474b5dfe7b6c724db9f sur apex et www, 8/8 GET HTTP 200. Deux commits docs-only séparent ce runtime de main; aucun delta applicatif, mais SHA complet différent. Le déploiement réel reste à confirmer côté Coolify.

Ne pas activer Uber Eats ou DoorDash : source + test exigent live:false. CTA OOEUF principal = Clover; liens du footer partagé redirigent vers PPP Pizzeria. Owner doit trancher le traitement du footer. Matt/opérateur doit vérifier Clover 6280, identité/adresse/heures/menu/pickup/delivery Uber et DoorDash 34525477. Opérateur Coolify doit fournir le relevé read-only et les GET /healthz + /marques/ooeuf apex/www. Drive est DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false; administrateur doit réactiver avant toute synchro/read-back. Ne pas commander, payer, rembourser, changer des données marchand, redémarrer, déployer ou envoyer d'email.


## OOEUF NDG — handoff 11 décembre 2026, 13:05 HNE

Consulter `docs/agent-notes/2026-12-11-ooeuf-ndg-live-audit.md`. Main `976877943c6b3067be7f893d557c97e97eb97481`, CI [48843409990] SUCCESS 2/2, déploiement Coolify [48843547365] SKIPPED. PR #43 merged; #79 et #45 restent DRAFT sans rapport à OOEUF.

Preuve publique GET-only [48720289924 tentative 17](https://github.com/takatakca/pppmtl/actions/runs/48720289924/attempts/17), SHA servi `69cc436...`, 8/8 GET 200 sur apex/www. Compare runtime→main = 4 commits docs-only / aucun code applicatif modifié; SHA complet pas égal, aucun déploiement du main actuel prouvé. Comparateur du script toujours ancien (84cb2f).

Sur le site OOEUF : CTA Clover; Big Matt 10 $, H3X/16:00–03:00; déjeuners téléphoniques. Footer PPP Direct/Uber/DD/Skip amène vers PPP Pizzeria. Uber OOEUFS Express montre H4B/16:30–03:15/Big Matt 12 $, large catalogue et delivery unavailable; adresse et heures diffèrent. DoorDash store 34525477 inaccessible; 27870472 est une autre fiche OOeuf mais sans adresse lisible et horaires 11–22:40; ne pas l'attribuer à NDG. Ne changer aucun live:false.

Bloqueurs : owner tranche footer + déjeuner téléphonique; Matt/opérateur valide Clover, Uber identity/canonical address/hours/prices/modality, DoorDash ID/address/hours (34525477 vs 27870472); Coolify operator livre snapshot read-only + GETs frais apex/www; Workspace admin réactive Drive avant sync/read-back; GitHub admin confirme branch protection. Pas de commandes, emails, PII, merchant writes, restart/deploy.


## OOEUF NDG — handoff 11 décembre 2026, 13:31 HNE

Main exact f15dc59063b9bf12186043fa25616a45ead8238e; CI 48848193724 SUCCESS 2/2; Coolify 48848458043 SKIPPED. PR #43 merged; #79 and #45 remain draft/unrelated. Branch API protected=false; branch-protection detail 403. Latest proof attempt20 48720289924 is 8/8 GET200 but not a clean release proof: apex health serves b8641ade..., www serves 08270cf..., with stale target comparison to 84cb2f and PROBE_VALID=True despite split. Both served SHAs compare to main with only docs/worklog deltas, no app-source difference, but operator must align and retest same release. OOEUF page CTA Clover, generic footer routes to PPP, breakfast phone-only. Uber config UUID is now confirmed to match listing Info URL, but catalog/address/H3X vs H4B/hour/price mismatches remain; DD 34525477 inaccessible; 27870472 is not established as NDG. Keep live:false. Drive DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false; no sync. Exact next blockers/action are in OOEUF audit note. No email, purchase, transaction, PII, merchant write, deploy or restart.


## OOEUF NDG — handoff 11 décembre 2026, 13:45 HNE

Main ba114fe2a96bc693c7dd4dc7c587f814301ee7b9; CI 48849900422 SUCCESS 2/2; Coolify 48850829677 SKIPPED. PR #43 merged. PR #80 fix probe OPEN/DRAFT/UNMERGED head 46f41cc, CI 48850679122 SUCCESS 2/2, strict proof 48850679234 SUCCESS. Public runtime now exact ba114fe on apex+www, 10/10 anonymous GET200 including OOEUF, route markers all true. Prior attempt20 split is no longer present in this proof. PR #80 is not merged; keep draft. Main source/test keep Uber/DD live:false. Owner footer/breakfast decision and merchant confirmations remain. Coolify native snapshot still needed. Drive DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false, no sync; Workspace admin must enable. GitHub admin must inspect branch protection. No purchase/transaction/email/PII/merchant write/deploy/restart.


## OOEUF NDG — handoff 11 décembre 2026, 17:50 HNE

Main 3dd745f3b813800a3e23fa98725b2e976d339e6d, CI 48881065739 SUCCESS 2/2; deploy Coolify 48881201732 / 48892628519 SKIPPED. PR #43 merged. Current strict proof [48892512200](https://github.com/takatakca/pppmtl/actions/runs/48892512200) exact main 3dd745f served on both apex/www, 10/10 GET200 incl /marques/ooeuf; PR #82 exact CI [48892512207] SUCCESS 2/2, remains DRAFT/UNMERGED. PR #80 CLOSED/UNMERGED superseded. PR #79/#45 unrelated drafts.

Owner must decide shared footer / breakfast phone-only. Matt must verify Clover 6280, Uber canonical address/hours/prices/catalogue/pickup-delivery for uuid 6cbb374c-c3a2-5951-b88c-11142bd5121a and exact DoorDash store ID/address/hours (34525477 vs unverified 27870472). Keep Uber/DD live:false. Coolify operator supplies native read-only snapshot. Drive DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false, no sync; Workspace admin must enable. GitHub admin checks main protection (protected=false; rulesets none). No purchases, orders, payments, refunds, PII, emails, merchant write, deploy or restart.

## 2026-12-30 — Claude (cloud)
Branche `claude/zod4-20261230` (base main d3f910bb) : zod 4.6.7, vérifié en local seulement ; ni PR, ni fusion, ni déploiement. CI non lancée ([skip ci]). Prochain geste : revue et fusion.
