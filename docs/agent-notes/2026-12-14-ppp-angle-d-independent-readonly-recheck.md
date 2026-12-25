# PPP — angle D : vérification indépendante après fusion, 14 décembre 2026

**CLAIM / PORTÉE.** Successeur de revalidation angle D; 26 cycles d'évidence distincts en lecture seule, sans rejouer les travaux de correction #92/#94/#95/#96. Projet strictement limité à PPP / `takatakca/pppmtl`. Un seul nouveau fichier de continuité; aucun PR/issue parallèle créé. **NO-GO LIVE — NON FINALISÉ.**

- HEAD `main` lu avant cette note : `c7b0e57e6900cb9d60186d2e18b7bbec87a8164e`.
- PR #96 est fusionnée normalement : `e3681d5881a2e3fa691f45988eda38ff341c79b9`. Son code de correction de disponibilité est sur la source main, mais la preuve LIVE démontre que le runtime ne le sert pas.
- Toutes les requêtes publiques des sondes existantes sont anonymes GET/HEAD; pas de clic Add, panier, checkout, POST, commande, paiement, mutation, données client ou secrets.
- Aucune fusion, approbation, rebase, reset, modification de code applicatif, déploiement, redémarrage Coolify, suppression, modification DNS, email ou dépense.

## Résultat vérifiable

### Main, PRs et CI

- Main avant le commit de cette note : `c7b0e57e6900cb9d60186d2e18b7bbec87a8164e` (14 déc. 2026). Depuis la fusion #96 `e3681d5`, le compare main contient quatre commits dont les chemins modifiés sont uniquement documentation et workflow diagnostique; aucun delta source applicatif dans ce compare.
- CI exact sur `c7b0e57e6900cb9d60186d2e18b7bbec87a8164e` : [49299355648](https://github.com/takatakca/pppmtl/actions/runs/49299355648) SUCCESS; jobs Typecheck/lint/tests/server build et PostgreSQL schema/tenant-isolation terminés SUCCESS. PostgreSQL est l'instance éphémère du runner, pas une attestation de base de production.
- Diagnostic de configuration Coolify [49299355553](https://github.com/takatakca/pppmtl/actions/runs/49299355553) SUCCESS et lecture seule. Sortie confirmée : `COOLIFY_FALLBACK_SWITCH=false_or_unset`. Les états documentés des deux secrets de fallback sont `missing`; leurs valeurs ne sont pas accessibles ni recherchées. Le statut de l'intégration GitHub App native Coolify n'est pas exposé à Actions.
- Runs de déploiement récents sur la tête main : [49299535230](https://github.com/takatakca/pppmtl/actions/runs/49299535230), [49302493952](https://github.com/takatakca/pppmtl/actions/runs/49302493952) et [49302684368](https://github.com/takatakca/pppmtl/actions/runs/49302684368) sont SKIPPED. Le workflow source n'est pas déclenché sans son commutateur, et ce commutateur n'a pas été activé.
- Main est signalée `protected=false`; l'endpoint de règles de protection retourne exactement `403 Resource not accessible by integration`. Les statuts combinés classiques sont vides (`statuses=[]`); les check-runs Actions ci-dessus sont l'évidence CI, pas des status contexts.
- PR #96 merged; PR #97 (docs), #98 (preuve navigateur LIVE), #99 (durcissement OIDC) et #85 (vie privée/sitemap) restent OPEN/DRAFT/UNMERGED. PR #97 n'a pas été modifiée : head `4cfde15685c327f365f91ae3c73f652f74fadccc`, base `97c65d2e821c1a2b92012da0aa7b48d7afa78d3`; compare de sa tête à main `c7b0e57e6900cb9d60186d2e18b7bbec87a8164e` = diverged, 28 ahead / 109 behind. Ne pas fusionner ni rebaser sans revue humaine.
- PR #98 tête `a53ee34dbd60b6b57e9636aac2fa9d5261b90624`: CI source + PostgreSQL [49294472933](https://github.com/takatakca/pppmtl/actions/runs/49294472933) SUCCESS; vérifications publiques [49294472877](https://github.com/takatakca/pppmtl/actions/runs/49294472877) FAILED. Les workflows P0 et acceptance supplémentaires sont SKIPPED sur cette tête.
- PR #99 tête `2ae1a79133bc0a40bd88c870d261c52d6717f437`: jobs de qualité/build et PostgreSQL SUCCESS; public-readonly SKIPPED. La PR propose validation d'issuer HTTPS strict, refus des redirections token/userinfo, JWKS manuel et no-store, mais demeure draft et non live.

### Production publique — preuve P0 / transport / catalogue / DOM

- P0 le plus récent noté dans l'issue canonique [#37](https://github.com/takatakca/pppmtl/issues/37), run [48892512200](https://github.com/takatakca/pppmtl/actions/runs/48892512200) attempt 49 : 10/10 GET sur apex et www HTTP 200 pour `/healthz`, `/orders`, `/support/order`, `/locations/saint-leonard` et `/marques/ooeuf`; l'égalité de santé ne passe pas le contrôle de release, car les deux hosts servent `ae555f102112fd0a69e0fa07660c889e158552e5`.
- Compare GitHub frais du runtime `ae555f102112fd0a69e0fa07660c889e158552e5` vers main `c7b0e57e6900cb9d60186d2e18b7bbec87a8164e` : 48 commits ahead / 0 behind; plusieurs différences applicatives sont dans le compare. Il ne s'agit donc pas d'un simple écart documentaire.
- Transport PR #98 [49294472877](https://github.com/takatakca/pppmtl/actions/runs/49294472877), 13:18 UTC : les deux hosts ont `/healthz` HTTP 200/`status=ok`, mais runtime SHA `ae555f102112fd0a69e0fa07660c889e158552e5` au lieu du main alors attendu `3f86496e5b45fa9e58a41ec31c0eed409b904ea8`; catalogue public 174 items sur les deux hôtes, Noël `orderable=true`, prix `434.88`; résumé release/catalog = 0/4. Le main actuel `c7b0e57e6900cb9d60186d2e18b7bbec87a8164e` est plus récent, avec delta post-3f864 documentaire/diagnostic seulement.
- Même run, QA navigateur hydratée : `LIVE_HEALTH_PASS=2/2`, `LIVE_CATALOG_PASS=0/2`, `LIVE_BROWSER_QA_PASS=12/48`. 7UP positif 12/12 PASS; les 36 cas restants (Clean Water, Cheesecake Chocolat Chips, Service Traiteur Noël, apex/www × desktop/mobile × EN/FR/ES) échouent. Le DOM observé garde des options, champs ou CTA Add : Clean Water `$0.42`, Cheesecake variantes/extras/cross-sells `$8.25`, Noël Add `$434.88`. `mutation=0`, `credentials=0`; aucun Add n'a été cliqué.
- Catalogue de référence [49210563517](https://github.com/takatakca/pppmtl/actions/runs/49210563517), attempt 9, dans le suivi #37 : Clover 195 items / 18 catégories / 226 groupes, 173 vendables; API mobile 174 items / 17 catégories; parité 173/174, l'élément non attendu étant `service-traiteur-noel`.
- Un HTTP 200 de `/healthz` démontre la disponibilité du handler, pas la version cible ni la santé Clover; le code de `src/routes/healthz.ts` dit explicitement que 200 n'atteste pas Clover.

### Routes publiques et liens marchands

- Accueil [pppmtl.com](https://pppmtl.com/) et [www.pppmtl.com](https://www.pppmtl.com/) crawlé le 14 décembre : les deux présentent PPP NDG, 174 items et 17 catégories; accueil expose les liens PPP Direct, Uber Eats, DoorDash et Skip.
- [`/order`](https://pppmtl.com/order) ouvre NDG, 6280 Av. Somerled, pas Saint-Léonard.
- [Saint-Léonard](https://www.pppmtl.com/locations/saint-leonard) : 5839 Rue Jean-Talon E, H1S 1M4, téléphone (450) 999-4999, 11 h–23 h; texte exact du site : `Online ordering unavailable here`. La fiche renvoie vers Uber Eats et demande d'entrer l'adresse pour vérifier la livraison.
- [Uber Eats NDG](https://www.ubereats.com/ca/store/ppp-pizzeria-ndg/3Ek_uhIPUpylCMrvapJt6Q) : store NDG 6280 Avenue Somerled, heures affichées 16 h–3 h; bannière `Delivery unavailable` avant saisie d'adresse et FAQ générale disant que la livraison dépend de l'adresse. L'Uber affiche le code postal `H4B 2V5`, alors que le site PPP/source main affichent `H3X 2B6`; conflit à faire confirmer, pas à corriger en autonomie.
- [DoorDash NDG](https://www.doordash.com/en-CA/store/ppp-pizzeria-montr%C3%A9al-28040070/112031546/) est la destination de la homepage et porte l'identifiant de store `28040070`. [Skip NDG](https://www.skipthedishes.com/ppp-somerled) indique 6280 Av. Somerled. Aucune activation ou commande n'a été testée.
- [Uber Eats Saint-Léonard](https://www.ubereats.com/ca/store/ppp-pizzeria-saint-leonard/Yn0J8I-0V_KOwWpxmErSZw) identifiant `Yn0J8I-0V_KOwWpxmErSZw`, adresse 5839 Rue Jean-Talon E, 11 h–23 h; bannière actuelle `Delivery unavailable`, bouton Pickup présent, mais la FAQ est générique et l'accès dépend de l'adresse. Ne pas conclure que la livraison est activée dans chaque zone. DoorDash Saint-Léonard `33598081` reste à confirmer par Matt/opérateur; ne pas activer.

### SEO, accessibilité, sécurité, performance

- `/robots.txt` et `/sitemap.xml` sont HTTP 200 sur apex/www dans le transport runner; robots autorise le site et exclut `/dev/`, `/account`, `/admin`; sitemap XML 4,240 octets. Les routes racine, menu et location définissent titres, descriptions, Open Graph et canonicals; la home PPP a schema.org JSON-LD dans la source.
- Source `src/routes/sitemap[.]xml.ts` inclut `/track`; politique centrale `src/lib/security/http-response-headers.server.ts` catégorise `/track` comme privé et pose `X-Robots-Tag: noindex, nofollow`. PR #85 modifie déjà `src/routes/sitemap[.]xml.ts`; pas de changement concurrent dans cette passe.
- Source ItemSheet main blob `5387c13f37120109086c5929aaea20b3909058ca` contient désormais la garde `isItemAvailableAt` et le dialogue exit-only avec `role=dialog`, `aria-modal`, `aria-label`, `aria-describedby`; `useDialogKeyboard` gère Tab/Escape, focus initial et restauration. Cela établit un élément source d'accessibilité, pas une certification lecteur d'écran. Le LIVE observé ne sert pas cette version et affiche encore les anciens CTA.
- TLS public confirmé TLS 1.3 et certificats Let's Encrypt valides sur apex/www; HTTP redirige en 307 vers HTTPS; `X-Content-Type-Options: nosniff` observé. Aucun en-tête HSTS n'a été observé dans la preuve transport; aucune réponse CAA/DS/DNSKEY n'a été retournée dans ce relevé. Cela reste une revue de surface, pas un pentest.
- Performance : aucune mesure Lighthouse, CrUX/Core Web Vitals ou TTFB fiable dans cette passe. Le commentaire #37/7700871637 signale une taille JSON mobile déclarée d'environ 1,29 MB et ~10,8 s entre deux requêtes distinctes; ce n'est ni un TTFB ni un score de chargement et doit rester une piste de mesure, pas un verdict.

## Registre — 26 cycles indépendants, lecture seule

1. AGENT_HANDOFF canonique relu.
2. PROJECT_STATUS canonique relu.
3. TASK_QUEUE canonique relu.
4. DEPLOYMENT et DECISIONS canoniques relus.
5. Note antérieure de l'angle C relue; PR #96 fusionnée, pas de reprise de son travail.
6. Repo/branche main et SHA courant vérifiés.
7. Commit #96 et comparaison main depuis #96 relus; delta post-release qualifié comme documentation/diagnostic.
8. Métadonnées merge #96 et ancestry vérifiés.
9. Inventaire des PR ouvertes et états draft/merge relus.
10. Head/CI de PR #98 vérifiés exactement par SHA.
11. Run navigateur LIVE #98 relu (logs DOM, 48 cas).
12. Run transport LIVE #98 relu (SHA, health, catalogue, robots, sitemap, TLS).
13. CI main vérifiée sur la tête `c7b0e57e6900cb9d60186d2e18b7bbec87a8164e`.
14. Étapes du job PostgreSQL de CI relues; runner éphémère qualifié.
15. Diagnostic Coolify et derniers runs deploy SKIPPED relus.
16. Branch protection/status context vérifiés; erreur 403 enregistrée.
17. Issue canonique #37 et derniers commentaires relus; pas de nouvel issue/commentaire créé.
18. Accueil apex/www ouvert et comparé.
19. Route /order ouverte et sélection NDG confirmée.
20. Route /locations/saint-leonard ouverte; message commande indisponible confirmé.
21. Les destinations Uber Eats, DoorDash et Skip NDG ouvertes et identifiants/adresses relus.
22. Page Uber Eats Saint-Léonard ouverte; bannière et limite adresse notées.
23. robots.txt et sitemap relus dans la preuve runner et la source GitHub.
24. SEO source home/location/menu/root et canonicals/OG/JSON-LD relus.
25. Accessibilité du composant dialog/gestion clavier et PR sécurité #99 lues; aucune validation lecteur d'écran/OIDC LIVE revendiquée.
26. Plugin Google Drive recherché et Bibliothèque Files interrogée; statut courant retourné `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`.

## Ce qui reste / décisions à obtenir

1. **Opérateur Coolify** : fournir un relevé autorisé et expurgé en lecture seule de la ressource, intégration native active, branche/révision/image/digest effectifs, évènements/logs, readiness/health, sauvegarde et rollback. Le diagnostic Actions indique fallback non configuré et secrets manquants; ne pas activer le fallback ni alterner deux intégrations.
2. **Opérateur plateforme/DB** : fournir les attestations de production pour les six gates historiques : PostgreSQL (rôle/RLS/backup/restore), persistance Clover, webhook/idempotence/replay, remboursement, outbox/dispatch imprimante exactement une fois, SMTP/notifications. État : 0/6.
3. **Matt / propriétaire** : confirmer la carte officielle par emplacement, prix/menu, disponibilité, heures et canaux; résoudre le code postal NDG Uber H4B 2V5 vs site H3X 2B6 et la destination DoorDash Saint-Léonard 33598081. Aucun changement sans approbation explicite.
4. **GitHub admin** : rétablir la protection main/required checks; la tête est actuellement `protected=false`.
5. **Workspace admin** : rétablir Google Drive. Ce passage n'a pas pu relire/synchroniser le journal Drive; le catalogue de plugin retourne `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`. Une note #37 précédente signale une synchronisation réussie dans une autre session, non revalidée ici.
6. **Engineering / owner** : attendre une preuve que les deux hôtes servent le SHA approuvé; ensuite seulement exécuter de nouveau les probes P0/catalogue/48 cas par le runner read-only existant. Ne pas créer de nouveau workflow/rerun concurrent ni de commande.
7. **PR #85** : laisser son édition sitemap se résoudre afin d'aligner `/track` et noindex; éviter un patch concurrent. **PR #98** : continuer uniquement la preuve LIVE; **PR #99** : revue humaine et confirmation issuer/KIDs/clients avant toute activation.

## Coolify / Drive — limites exactes

- Aucun accès Coolify direct n'a été entrepris pendant cette passe; aucun HTTP 503 Coolify n'a été reçu. Ne pas rapporter de 503.
- Le diagnostic GitHub exact est `COOLIFY_FALLBACK_SWITCH=false_or_unset`; les deux secrets de fallback sont `missing`; le statut natif Coolify n'est pas exposé à Actions. Les runs restent SKIPPED. Parcourir et attendre les preuves opérateur sans action de déploiement.
- Google Drive est `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`; lecture et synchronisation impossibles dans cette session. Rien n'est déclaré synchronisé.

**Verdict : NON FINALISÉ — NO-GO LIVE.** Le code correctif est fusionné et la CI source est verte, mais le runtime public est 48 commits derrière main, le catalogue diverge et 36/48 scénarios UI échouent. Aucun acte de production n'a été autorisé ni exécuté.


## Angle D — reprise indépendante et seconde preuve — 14 décembre 2026

**Verdict maintenu : NON FINALISÉ — NO-GO LIVE.** Cette passe est distincte des angles PPP consacrés aux corrections produit, au catalogue ou aux succursales. Aucun code applicatif n'est modifié ici. Les résultats ci-dessous réconcilient le nouveau test public réussi sur l'ancien runtime, la divergence de la page menu, et la preuve GET profonde qui montre que le runtime n'est toujours pas aligné sur main.

### État GitHub exact et quatre PR suivies

- Main exact au début et après relecture préalable des notes : `9f1b6d5c046d6e56387f2a853897f3706c01b54a`, commit « feat(ppp): runtime deep database readiness on /healthz (#104) ». Comparaison depuis le checkpoint angle-D précédent `f370132716fa21c76c6562586e5fc058877fc059` : 9 commits ahead / 0 behind; changements source/runtime incluant `.github/workflows/ci.yml`, deux tests `production-readiness`, `src/lib/orders/production-readiness.server.ts` (211 lignes) et `src/routes/healthz.ts` (40 ajouts / 12 suppressions). Le runtime public f370 n'a donc pas ces changements de readiness.
- Main CI push exacte [49319083110](https://github.com/takatakca/pppmtl/actions/runs/49319083110) SUCCESS : qualité, TypeScript/lint/tests/build et job PostgreSQL de CI SUCCESS. Ce PostgreSQL est un runner éphémère, pas une preuve de la base de production.
- PR #97 — docs — OPEN / DRAFT / UNMERGED; head `4cfde15685c327f365f91ae3c73f652f74fadccc`, base enregistrée `97c65d2e821c1a2b92012da0aa7b48d7afa78c63`; 109 ahead / 38 behind la tête main actuelle, compare divergent, mergeable=false. Head check-runs = aucun; commit status pending avec 0 statuses. Les CI SUCCESS antérieures de la branche documentaire ne sont pas une CI de sa tête actuelle, encore moins une preuve LIVE.
- PR #98 — navigateur public — OPEN / DRAFT / UNMERGED; head `a53ee34dbd60b6b57e9636aac2fa9d5261b90624`; compare au main actuel 14 ahead / 38 behind, divergent. CI qualité + PostgreSQL [49294472933](https://github.com/takatakca/pppmtl/actions/runs/49294472933) SUCCESS 2/2 sur ce head. Le run public [49294472877](https://github.com/takatakca/pppmtl/actions/runs/49294472877), tentative 3, demeure globalement FAILURE car le job transport-readonly d'une tentative précédente a échoué. Son job live-hydrated-readonly [151717099238](https://github.com/takatakca/pppmtl/actions/runs/49294472877/job/151717099238) est néanmoins SUCCESS et donne le résultat public navigateur détaillé ci-dessous. Ne pas requalifier le run complet en SUCCESS.
- PR #99 — durcissement OIDC — OPEN / DRAFT / UNMERGED; head `2ae1a79133bc0a40bd88c870d261c52d6717f437`; compare 6 ahead / 38 behind, divergent. CI qualité et PostgreSQL [49274744070](https://github.com/takatakca/pppmtl/actions/runs/49274744070) SUCCESS 2/2; public-readonly [49274743983](https://github.com/takatakca/pppmtl/actions/runs/49274743983) SKIPPED. La validation d'issuer/redirect reste non fusionnée et non activée; revue humaine requise pour issuer, KIDs, clients, redirects, nonce et claim phone.
- PR #85 — confidentialité Loi 25 — OPEN / DRAFT / UNMERGED; head `893899f2155f0102fbcd0eea5f04df837c4e4816`; compare 9 ahead / 79 behind, divergent. CI qualité et PostgreSQL [49274482425](https://github.com/takatakca/pppmtl/actions/runs/49274482425) SUCCESS 2/2; public-readonly [49274482524](https://github.com/takatakca/pppmtl/actions/runs/49274482524) SKIPPED. La branche propose politique FR/EN/ES, responsable nommé et liens de suppression; les fichiers main sont encore anciens et la page publique n'a pas été certifiée par cette CI. Approbation propriétaire et revue juridique restent requises.
- Issue [#37](https://github.com/takatakca/pppmtl/issues/37) toujours OPEN; lecture à 276 commentaires, mise à jour la plus récente visible à 18:34:20Z. Les commentaires `7708310686` et `7709759268` rapportent que le main est `9f1b6d5c046d6e56387f2a853897f3706c01b54a` et que les deux hôtes servent toujours f370; ils demandent le snapshot opérateur Coolify, gardent les six attestations de production à 0/6 et déconseillent tout rerun tant que l'opérateur n'a pas fourni un delta.

### Production — trois signaux à ne pas confondre

1. **Runtime exact / deep health.** Run audit GET-only [49321482335](https://github.com/takatakca/pppmtl/actions/runs/49321482335), job `151811974902`, attempt 3 : 18 essais successifs entre 16:24:50 et 16:27:46 UTC (11:24:50–11:27:46 HNE), sur `pppmtl.com` et `www.pppmtl.com`. Chaque appel a répondu HTTP 200, mais les 36 réponses contenaient le SHA runtime `f370132716fa21c76c6562586e5fc058877fc059`, et non le SHA main attendu `9f1b6d5c046d6e56387f2a853897f3706c01b54a`. Dans chaque réponse `deep`, `database`, `productionCertification` et `remainingExternalEvidence` étaient absents/null. Résumé exact : `DEEP_READINESS_PROBE_VALID=false`, `MUTATION=0`, `AUTH_CREDENTIALS=0`. Le HTTP 200 prouve le handler/ancien runtime accessible, pas la release cible ni readiness DB.
2. **API mobile et boîte de dialogue hydratée.** La tentative 3 du job navigateur #98 a interrogé les deux hôtes en lecture anonyme. `HEALTH=2/2`; chaque catalogue mobile contient 173 items, `stale_present=[]`, `noel_orderable=False`, `noel_price=None`. Les 48 scénarios (2 hôtes × 2 viewports × 3 langues × 4 items) passent : 12 cas 7UP positifs; 36 cas Clean Water, Cheesecake Chocolat Chips et Service Traiteur Noël affichent un dialogue de refus localisé, exactement un bouton de retour, zéro prix, zéro champ, zéro Add. `LIVE_BROWSER_QA_PASS=48/48`; `mutation=0`, `credentials=0`. C'est une vraie amélioration vérifiée de l'UI/API publique sur le runtime `f370132...`, mais pas sur le SHA `9f1b6d5c046d6e56387f2a853897f3706c01b54a`.
3. **Menu public SSR / catalogue web.** Le crawl GET indépendant de [`/menu`](https://pppmtl.com/menu) observé le 14 décembre affiche encore 17 catégories / 174 produits et une ligne « service traiteur NOEL » à 434,88 $ avec CTA Add. Cela contredit les 173 articles mobile et le dialogue stale exit-only. Aucun bouton n'a été cliqué. La liste publique des menus et le catalogue mobile ne sont donc pas cohérents; la présentation d'un CTA sur le menu web reste un risque commercial même si la sonde d'ItemSheet refuse le deep link.

### Routes, sécurité et readiness

- GET public [`/`](https://pppmtl.com/) accessible; [`/order`](https://pppmtl.com/order) sélectionne NDG et ne prouve pas commande réelle. [`/locations/saint-leonard`](https://pppmtl.com/locations/saint-leonard) indique 5839 Rue Jean-Talon E, 11 h–23 h et « Online ordering unavailable here »; la fiche renvoie vers Uber Eats avec vérification par adresse. Aucun canal n'est activé ou testé transactionnellement.
- Le nouveau code main de `/healthz?deep=1` appelle `productionDatabaseReadiness`, interroge uniquement les catalogues PostgreSQL dans `BEGIN TRANSACTION READ ONLY`, contrôle le rôle restreint, les privilèges, 4 tables RLS/FORCE RLS/politiques tenant et 5 fonctions. Il doit retourner des booléens et `productionCertification: "not_proved"` tant que les autres preuves manquent. Le code est sur main après PR #104; le runtime public ne le sert pas encore, donc le probe n'a pas prouvé PostgreSQL de production.
- Le workflow deploy Coolify [49321783616](https://github.com/takatakca/pppmtl/actions/runs/49321783616) et les runs précédents au SHA main sont SKIPPED. Diagnostic [49319083109](https://github.com/takatakca/pppmtl/actions/runs/49319083109) : `COOLIFY_FALLBACK_SWITCH=false_or_unset`, `COOLIFY_DEPLOY_WEBHOOK_SECRET=missing`, `COOLIFY_API_TOKEN_SECRET=missing`, `COOLIFY_NATIVE_GITHUB_APP=not_exposed_to_github_actions`. Ne pas activer le fallback ni supposer le mode natif. Aucun accès Coolify direct, événement, image/digest ou rollback obtenu.
- La protection de main demeure `protected=false`; lecture du détail branch protection refusée avec 403 par l'intégration.
- Aucune requête n'a démontré un HTTP 503 Coolify. Les URL `/healthz?deep=1`, `/privacy.html`, `/data-deletion.html`, robots/sitemap n'étaient pas accessibles via le lecteur web dans ce passage; cela est une limite d'outil, pas une preuve d'indisponibilité. Les résultats précédents du transport runner (HTTP 200 robots/sitemap, TLS 1.3, pas de HSTS observé) concernaient le runtime précédent et ne sont pas une certification transport complète du SHA actuel.

### Six portes opérationnelles réelles — toujours 0/6

1. Attestation PostgreSQL de production, rôle/RLS/privilèges et backup + restauration vérifiée.
2. Commande Clover réellement persistée, Hosted Checkout/paiement et rapprochement.
3. Webhook Clover signé, anti-rejeu, idempotence durable et reprise.
4. Remboursement réellement autorisé et rapproché.
5. Impression physique exactement une fois, ACK et récupération outbox/worker.
6. Reçu SMTP déjà livré ou preuve de sandbox non distribuante.

Les tests CI, mocks, le check PostgreSQL éphémère, le code du probe, le navigateur et les HTTP 200 ne ferment aucune de ces portes.

### Registre — 24 cycles indépendants de cette passe

1. Relecture main de `AGENT_HANDOFF` à SHA `9f1b6d5c046d6e56387f2a853897f3706c01b54a`.
2. Relecture main de `PROJECT_STATUS` à SHA `9f1b6d5c046d6e56387f2a853897f3706c01b54a`.
3. Relecture main de `TASK_QUEUE` à SHA `9f1b6d5c046d6e56387f2a853897f3706c01b54a`.
4. Relecture main de `DEPLOYMENT` à SHA `9f1b6d5c046d6e56387f2a853897f3706c01b54a`.
5. Relecture main de `WORKLOG` à SHA `9f1b6d5c046d6e56387f2a853897f3706c01b54a`.
6. Relecture de la note angle-D précédente blob `4959b6eea2decef3031228fdbe324bdc58f5c5c1`.
7. Recherche plugin Google Drive : `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`.
8. Recherche ciblée Bibliothèque PPP / fiche maître / journal : aucun résultat; pas une preuve d'absence du document Drive.
9. Lecture repo + branche main et comparaison du SHA exact; main = `9f1b6d5c046d6e56387f2a853897f3706c01b54a`, `protected=false`.
10. CI par SHA du main : [49319083110](https://github.com/takatakca/pppmtl/actions/runs/49319083110), SUCCESS.
11. Lecture par SHA du commit main et comparaison depuis f370 : 9 commits, incluant le probe deep-readiness.
12. PR #97 metadata, head, base et changed files relus; OPEN/DRAFT/UNMERGED, 109 ahead / 38 behind.
13. PR #97 check-runs exactes et commit status : aucun check-run, pending / 0 statuses.
14. PR #98 metadata, changed files et comparaison : OPEN/DRAFT/UNMERGED, 14 ahead / 38 behind.
15. PR #98 CI exacte [49294472933](https://github.com/takatakca/pppmtl/actions/runs/49294472933), SUCCESS 2/2.
16. PR #98 logs transport du run [49294472877](https://github.com/takatakca/pppmtl/actions/runs/49294472877) : première tentative FAIL SHA/catalogue sur ae555f; distincte de la tentative 3 navigateur.
17. PR #98 logs navigateur attempt 3 : 48/48 et catalogue API 173, Noel false sur runtime f370.
18. Crawl GET de `/menu` : 174/17 et Noël CTA $434.88 toujours visible.
19. Crawl GET `/locations/saint-leonard` : adresse/heures et commande directe unavailable.
20. Crawl GET accueil et `/order` : NDG sélectionné, liens publics/états UI; aucun checkout.
21. PR #99 metadata, changed files, compare et CI par SHA : 6 ahead / 38 behind, qualité + PostgreSQL SUCCESS, public-readonly SKIPPED.
22. PR #85 metadata, changed files, privacy/data-deletion source comparison and CI by SHA : 9 ahead / 79 behind, qualité + PostgreSQL SUCCESS, public-readonly SKIPPED; aucun feu vert légal.
23. Issue #37 relue et comparée aux derniers commentaires `7708310686` et `7709759268`; état open, 276 commentaires, runtime f370 toujours signalé à 13:26 HNE.
24. Run #105 [49321482335](https://github.com/takatakca/pppmtl/actions/runs/49321482335) relu avec 18×2 GET, SHA mismatch, deep/database absents, zéro mutation/credentials; diagnostic Coolify + deploy SKIPPED relus.

### Décision nécessaire / prochain geste

- **Matt :** confirmer le SHA `9f1b6d5c046d6e56387f2a853897f3706c01b54a` comme candidat de release et autoriser l'opérateur à inspecter le chemin Coolify natif déjà configuré, puis décider explicitement du traitement de la ligne Noël (retrait/maintien non commandable et cohérence du menu web) ainsi que des textes légaux #85 et de la configuration OIDC #99. Aucune de ces décisions n'est présumée.
- **Opérateur Coolify :** fournir un relevé strictement read-only et expurgé de la ressource `r13hz1mmbi4eeoc6ssxbvxnv` : domain/branch mapping, dernier déploiement terminé, commit/image/digest actif, événements/logs, readiness et rollback. Ne pas inclure de secrets. Ne pas activer le fallback Actions en parallèle du natif.
- Après preuve de promotion autorisée de `9f1b6d5c046d6e56387f2a853897f3706c01b54a`, le probe #105 existant peut être relancé une seule fois par l'opérateur avec GET seulement. Ensuite il faudra obtenir les six attestations métier; sans elles, le statut ne pourra pas passer à FINALISÉ.

### Restrictions effectivement respectées

Aucune commande/commande réelle, aucun panier ni checkout soumis, aucun Add cliqué, aucun paiement/refund, aucun email ou brouillon, aucun accès secret/PII, aucun DNS, aucune action Coolify, aucun restart, aucun déploiement, aucun merge/rebase, aucune modification PR, aucun nouveau workflow/issue/commentaire parallèle. Les seules écritures de cette reprise sont les notes GitHub demandées; Drive indisponible, aucune synchronisation revendiquée.

**Verdict final de ce checkpoint : NON FINALISÉ — NO-GO LIVE.**
