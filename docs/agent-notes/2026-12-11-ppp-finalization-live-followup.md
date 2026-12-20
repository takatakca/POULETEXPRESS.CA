# PPP Pizzeria — état final de relève du 11 décembre 2026, 11 h 37 HNE

## Résumé

Le code applicatif en production reste celui de main par filiation au dernier SHA health observé. Main CI est verte. PR #79 est propre et en attente de CI de son nouveau merge SHA. Les six preuves de production ne sont pas démontrées; Google Drive est administrateur-bloqué. PPP n'est pas 100 % finalisé.

## Main / CI / déploiement

- Main: `9133d6591c769a71824b2adf73ad9bcef7c75fa3`.
- CI main [48826625296](https://github.com/takatakca/pppmtl/actions/runs/48826625296) SUCCESS 2/2.
- Coolify fallback main [48826766256](https://github.com/takatakca/pppmtl/actions/runs/48826766256) SKIPPED. Coolify natif inaccessible en lecture seule; aucun restart/deploy/modification.
- Le delta applicatif du dernier SHA runner `e286613cc65871e35b99a457d80560435e9ace7a` vers les commits docs ultérieurs est documentaire uniquement. Le code applicatif LIVE correspond à main par filiation; le SHA documentaire main n'est pas affirmé comme texte exact renvoyé par health.

## PR #79 — voice parser

- OPEN / DRAFT / UNMERGED / mergeable=true. Base `9133d65`, head `ce3c681a90c5387ef51126ef8c1a96396e6e7b7a`. Compare main→head ahead 12 / behind 0, deux fichiers uniquement : `src/lib/voice-order.ts`, `src/lib/voice-order.test.ts`.
- Le head est un commit de merge non destructif : main en premier parent, historique parser précédent en second parent. PR #57 et #78 fermées sans fusion; leurs branches/commits conservés.
- CI du head actuel `48826780041` encore EN COURS à 11:37 HNE. La tête précédente `677bd0b` a passé [48826520560](https://github.com/takatakca/pppmtl/actions/runs/48826520560) SUCCESS 2/2, mais la nouvelle tête exige son résultat propre.
- Le parser est standalone; pas de connexion à /order/ItemSheet/cart. Le hook de speech reste search-only et ES utilise `en-CA`. Il reste integration UI avec confirmation ligne par ligne, locale de reconnaissance ES, micro, mobile, clavier/focus, lecteur d'écran.

## Preuve publique

- Dernier runner GET-only [48720289924 attempt 8](https://github.com/takatakca/pppmtl/actions/runs/48720289924), 10:37:32–10:37:33 HNE : 8/8 HTTP 200 sur apex + www pour health/orders/support/order/Saint-Léonard; health status ok et SHA e286613. Pas de nouvelle sonde runner; le lecteur Web ne récupère pas health.
- Crawls publics ouvrent homepage (173 items) et `/order` (17 catégories, panier vide), aucun achat/commande. `/orders` HTML SSR marque Loading; ancien Chromium anonyme read-only `48806879435` termine après hydratation sur `No orders`, pas d'historique privé d'un client. Saint-Léonard indique `Online ordering unavailable here`.

## Production 0/6

1. PostgreSQL production / migrations / RLS / rôle limité / backup et restore non démontrés.
2. Commande Clover durable et paiement/réconciliation réels non démontrés.
3. Webhook signé/HMAC, rejeu, idempotence durable en production non démontrés.
4. Refund non démontré et non exécuté.
5. Worker/outbox, récupération et impression physique kitchen exactement une fois non démontrés.
6. SMTP et reçu transactionnel réellement livré non démontrés.

## Propriétaires / actions précises

- Opérateur : rapport expurgé read-only sur l'application Coolify PPP `r13hz1mmbi4eeoc6ssxbvxnv` : révision/conteneur/health/logs, DB migrations 0001–0003, rôle ppp_app et RLS, backup+restore, outbox/worker/scheduler, état webhook sans secret, print queue/print-once et SMTP delivery/reçu. Aucun secret ou PII; pas de restart/deploy.
- Matt : décider Poutine Steak (7,56 $ vs 9,00 $), cheesecake entier (60,00 $ vs 66,58 $), approuver les quatre photos manquantes Pizza Tacos, Combo #5, Combo #7, Cheesecake Fraise, confirmer horaires et canaux. Aucun changement avant approval.
- Client existant : utiliser uniquement son navigateur porteur du cookie reçu PPP signé existant pour historique, sans nouvelle commande.
- Administrateur : Google Drive `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`. Rendre le connecteur disponible, puis copier le relevé dans le journal PPP et vérifier lecture retour. Aucune sync revendiquée ici.
- Équipe technique : terminer l'intégration sûre du parser vocal et les tests microphone/mobile/accessibilité après la CI courante.

## Limites

Aucun achat/commande/paiement/remboursement, modification marchand, déploiement/restart, DNS/secret, impression réelle, donnée personnelle partagée, email. GitHub seulement; Google Drive non disponible.

**CI main verte; LIVE code par filiation; PR #79 en CI; production 0/6; NON FINALISÉ À 100 %.**

# PPP NDG — 11 décembre 2026, 11 h 38 HNE — probe 11 réconciliée

## Main / CI / PR
- Main actuel : `7e919ef6d848710a50eb8cf2a485af3c6db7151e`; le commit est documentaire. Comparaison de `78202d4b8bbce17d3124b359603eeea0d3958dea` (SHA runtime identique sur les deux hôtes à la sonde) jusqu'au main : 3 commits / 0 behind, seulement WORKLOG, AGENT_HANDOFF, DEPLOYMENT, PROJECT_STATUS, TASK_QUEUE et notes d'audit. Aucun fichier de code applicatif PPP modifié.
- CI exacte main [48826997414](https://github.com/takatakca/pppmtl/actions/runs/48826997414) **SUCCESS 2/2**.
- PR #79 OPEN / DRAFT / UNMERGED, head `0ada14e95010c857ae326f4ba570671ba4f8fe50`, base `7e919ef`, 13 ahead / 0 behind, seulement `src/lib/voice-order.ts` + test. CI exacte [48827100657](https://github.com/takatakca/pppmtl/actions/runs/48827100657) **SUCCESS 2/2**. Le parseur n'est pas connecté à `/order`, ItemSheet ou cart; UI de revue humaine, locale ES, essais micro réels, mobile, clavier/focus et lecteur d'écran restent requis. Ne pas merger.
- #67 et #74 fusionnées. #57 et #78 fermées sans fusion. Aucun code voix non accepté n'a été fusionné.
- Fallback Coolify pour main [48827285192](https://github.com/takatakca/pppmtl/actions/runs/48827285192) **SKIPPED**; journaux natifs Coolify inaccessibles. Aucun deploy/restart/fallback activation.

## Preuve publique — GET-only, probe 11
- [Run 48720289924, tentative 11](https://github.com/takatakca/pppmtl/actions/runs/48720289924), job `150130884025`, SUCCESS, **2026-12-11 16:37:26–16:37:28 UTC (11:37 HNE)**.
- Hôtes `pppmtl.com` et `www.pppmtl.com` : 8/8 GET HTTP 200 pour `/healthz`, `/orders`, `/support/order`, `/locations/saint-leonard`. Les deux `/healthz` : `status=ok`, `service=pppmtl`, SHA servi identique `78202d4b8bbce17d3124b359603eeea0d3958dea`.
- Ce SHA est ancêtre du main actuel; les trois commits entre `78202d4` et `7e919ef` sont docs-only. Le code applicatif live correspond donc au code applicatif courant de main. Le booléen historique `MAIN_RELEASE_MATCHES_BOTH=False` compare à la cible codée en dur `84cb2f46` et est obsolète; `PROBE_VALID=True failures=0`.
- `/orders` garde le marqueur attendu et l'ancien avis d'ouverture est absent; `/support/order` marqueur présent; SSR Saint-Léonard sans `33598081` ni `28040070`.
- Chromium anonyme [48806879435, tentative 2](https://github.com/takatakca/pppmtl/actions/runs/48806879435), job `150124629053`, SUCCESS : sur les deux hôtes, une requête `listMyOrders` read-only HTTP 200, état vide « No orders » après hydratation, loading absent, aucune erreur JS/alerte/requête inattendue. Ceci ne prouve pas l'historique d'un client avec cookie signé; aucun nouveau reçu créé.

## Production — 0/6 / propriétaires
1. PostgreSQL production : historique migrations, RLS/rôle limité, backup et restore réel non prouvés.
2. Commande/paiement Clover persistés et réconciliation non prouvés.
3. Webhook HMAC signé et replay/idempotence durable post-redémarrage non prouvés.
4. Remboursement non prouvé et non exécuté.
5. Worker/outbox/scheduler, impression physique exactly-once et récupération non prouvés.
6. Reçu SMTP effectivement livré non prouvé.
- **Opérateur** : fournir relevé strictement lecture seule et expurgé pour Coolify resource `r13hz1mmbi4eeoc6ssxbvxnv`: révision/image/conteneur/health/logs/events; DB ledger, ppp_app, RLS; dernier backup + restore test; worker/outbox/scheduler; webhook présence seulement; file et résultat imprimante; SMTP et log de livraison. Aucun secret, PII, redémarrage ni déploiement.
- **Matt** : décider par écrit Poutine Steak master 7,56 $ vs Clover 9,00 $, cheesecake entier 60,00 $ vs 66,58 $, approuver photos Pizza Tacos / Combo #5 / Combo #7 / Cheesecake Fraise, confirmer horaires, adresses/code postal et canaux/IDs par succursale. Aucun changement sans décision.
- **Client existant** : utiliser uniquement un navigateur autorisé déjà porteur du cookie PPP de reçu signé; aucun achat/commande pour créer ce contexte.
- **Administrateur Workspace** : Google Drive reste `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`; aucune lecture/écriture/synchronisation revendiquée. Activer le connecteur, puis recopier cette note dans le journal PPP et la relire.
- Le détail le plus récent a aussi été enregistré à [issue #37 commentaire 7627467628](https://github.com/takatakca/pppmtl/issues/37#issuecomment-7627467628).

Aucun achat, commande, paiement, remboursement, email, écriture marchand, changement DNS, déploiement ou redémarrage effectué. **LIVE code confirmé par GET + filiation; main CI verte; PR #79 CI verte mais Draft; preuves opérationnelles 0/6; NON FINALISÉ à 100 %.**


# PPP Pizzeria — revalidation 11 December 2026, 11:48 HNE

## État exact GitHub
- `main` confirmé à `e19357be5aa6b7ab688fc6dce7558862b6f5b95a` : comparaison du ref `main` vers ce SHA = `identical`.
- CI exacte main [48828479925](https://github.com/takatakca/pppmtl/actions/runs/48828479925) : **SUCCESS 2/2**. Les jobs PostgreSQL schema/tenant isolation et typecheck/lint/tests/Nitro build sont tous deux verts.
- PR #79 : OPEN / DRAFT / UNMERGED; tête `0ada14e95010c857ae326f4ba570671ba4f8fe50`; CI exacte [48827100657](https://github.com/takatakca/pppmtl/actions/runs/48827100657) **SUCCESS 2/2**. Compare `main` → tête : **13 ahead / 5 behind** (merge-base `7e919ef`), avec exactement deux chemins différents : `src/lib/voice-order.ts`, `src/lib/voice-order.test.ts`. Les cinq commits main-only sont des docs/worklog/audit. GitHub signale maintenant `mergeable=false`; aucune fusion, mise à jour de branche, rebase ou réécriture n'a été faite.
- Le parseur voix demeure autonome et n'est pas raccordé à `/order`, `ItemSheet` ni au panier. L'UI de revue ligne par ligne avec confirmation explicite, locale de reconnaissance ES correcte, essais micro/appareils réels, mobile, clavier/focus et lecteur d'écran restent obligatoires avant de le rendre prêt.

## LIVE / pages publiques
- Preuve runner GET-only [48720289924](https://github.com/takatakca/pppmtl/actions/runs/48720289924), job inspecté `150138349609`, 2026-12-11 11:48:30–11:48:32 HNE : apex et www; `/healthz`, `/orders`, `/support/order`, `/locations/saint-leonard` = **8/8 HTTP 200**. Les deux réponses `/healthz` annoncent `status=ok`, SHA servi `e19357be5aa6b7ab688fc6dce7558862b6f5b95a`, exactement identique au HEAD main confirmé. Journal runner : `PROBE_VALID=True failures=0`.
- Le booléen historique `MAIN_RELEASE_MATCHES_BOTH=False` résulte du comparateur codé en dur qui pointe vers l'ancien SHA `84cb2f46...`; ce test de comparaison est périmé. Ne pas le traiter comme un SHA runtime différent : le SHA réellement retourné par les deux hôtes correspond au main actuel.
- Crawl public : homepage affiche 173 articles; `/order` affiche 17 catégories et panier vide à `$0.00`; `/orders` conserve le texte SSR « Loading orders… » pour le crawler; Saint-Léonard affiche « Online ordering unavailable here ». Le runner atteint aussi `/support/order` en 200. Aucun panier soumis ni checkout.
- Fallback Coolify main [48827583026](https://github.com/takatakca/pppmtl/actions/runs/48827583026) : **SKIPPED**. Logs/queue natifs Coolify non accessibles; aucun redéploiement, redémarrage ni activation du fallback.

## Portes restantes — 0/6
1. PostgreSQL production : migrations 0001–0003, RLS, rôle limité `ppp_app`, privilèges, backup et restore vérifié.
2. Commande Clover durable, Hosted Checkout et rapprochement de paiement réels.
3. Webhook Clover HMAC signé et idempotence/rejeu durable après redémarrage.
4. Preuve de flux remboursement (aucun remboursement exécuté).
5. Impression cuisine exactement une fois et récupération worker/outbox physique.
6. Preuve SMTP de reçu effectivement livré. Aucun email envoyé; recueillir uniquement des preuves existantes expurgées ou utiliser un sink sandbox non délivrant.

### Actions et propriétaires
- **Opérateur** — fournir le relevé strictement lecture seule et expurgé de la ressource Coolify PPP `r13hz1mmbi4eeoc6ssxbvxnv`: révision/image/conteneur/health/logs/events; historique des migrations, rôle `ppp_app`, RLS/privilèges; dernier backup et restore vérifié; outbox/worker/scheduler; présence/statut webhook seulement; file imprimante et preuve exactly-once/reprise; transport SMTP et reçus déjà livrés. Aucun secret, credential ou PII; aucun restart/deploy.
- **Matt / propriétaire** — arbitrer Poutine Steak master **7,56 $ vs Clover 9,00 $**; cheesecake entier **60,00 $ vs Clover 66,58 $**; approuver les images officielles Pizza Tacos, Combo #5, Combo #7 et Cheesecake Fraise; confirmer horaires publiés et disponibilité/IDs des canaux. Pas de changement avant approbation écrite.
- **Client existant** — historique de commande uniquement dans un navigateur déjà autorisé portant son cookie de reçu PPP signé existant; aucun achat/commande de test et aucun contournement via téléphone/email.
- **Administrateur Workspace** — Google Drive confirmé **DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false**; réactiver et rendre le connecteur disponible, puis copier le journal maître PPP et vérifier le read-back. Aucune synchronisation revendiquée.
- **Équipe technique** — connecter le parseur vocal à l'interface avec confirmation humaine explicite avant commande, corriger le locale ES et tester micro/mobile/clavier/lecteur d'écran.

Aucun achat, commande, paiement, remboursement, écriture marchand, changement DNS/secret, déploiement/restart, donnée personnelle approuvée/partagée ou email. **État : CI verte et runtime public SHA = main; PR en brouillon et mergeable=false; production 0/6; NON FINALISÉ À 100 %.**


# PPP Pizzeria — contrôle public et état GitHub, 11 décembre 2026, 12 h 20 HNE

## Main / PR / CI — revalidation du HEAD
- `main` est toujours exactement `07a81de39dd5f0c28af99d144a74cd3ee569e131` (compare ref `main` → SHA = identical).
- CI exacte main [48832971705](https://github.com/takatakca/pppmtl/actions/runs/48832971705) : **SUCCESS 2/2**. Job PostgreSQL schema/tenant isolation/durable-order tests et job Nitro build/TypeScript/lint/full tests tous deux verts.
- PR #79 : **OPEN / DRAFT / UNMERGED / mergeable=true** à la dernière lecture; base `7e919ef6d848710a50eb8cf2a485af3c6db7151e`, head `0ada14e95010c857ae326f4ba570671ba4f8fe50`; compare current main → head **13 ahead / 7 behind**, exactement deux chemins différents : `src/lib/voice-order.ts`, `src/lib/voice-order.test.ts`. CI exacte du head [48827100657](https://github.com/takatakca/pppmtl/actions/runs/48827100657) **SUCCESS 2/2**. Garder DRAFT : parser toujours autonome, non connecté à `/order`, `ItemSheet` ou panier; UI de confirmation ligne par ligne, locale de reconnaissance ES, essais micro/device/mobile/clavier/focus/lecteur d'écran manquants.
- Fallback Coolify main [48827583026](https://github.com/takatakca/pppmtl/actions/runs/48827583026) : **SKIPPED**; logs/queue natifs Coolify inaccessibles. Aucun déploiement/redémarrage.
- Les commits de notes ajoutés dans cette session sont documentaires uniquement; aucun code applicatif touché.

## Preuve publique fraîche — tentative 14 GET-only
- Run [48720289924, tentative 14](https://github.com/takatakca/pppmtl/actions/runs/48720289924), job `150159437809`, démarré 2026-12-11 17:19:59 UTC et exécuté 17:20:06–17:20:07 UTC (**12:20:06–12:20:07 HNE**).
- Le workflow a `permissions: contents: read`, checkout `persist-credentials: false`; script audité : GET anonymes uniquement, aucun cookie/auth/header client, POST, panier, checkout, API Clover, commande ou paiement.
- Apex `pppmtl.com` et `www.pppmtl.com` : les deux `/healthz` = HTTP 200, `status=ok`, SHA servi **exact `07a81de39dd5f0c28af99d144a74cd3ee569e131`**, identique au HEAD main. Les six autres GET (`/orders`, `/support/order`, `/locations/saint-leonard` sur les deux hôtes) = HTTP 200. Total **8/8 HTTP 200**, `PROBE_VALID=True failures=0`.
- Le script affiche `MAIN_RELEASE_MATCHES_BOTH=False` car `TARGET_MAIN` est codé en dur sur l'ancien SHA `84cb2f461e51fa232c97e0a03db181f88c236e1a`; ce booléen et le NOTICE associé sont périmés. Les valeurs réellement lues `served=` aux deux hôtes sont toutes deux `07a81de39dd5f0c28af99d144a74cd3ee569e131`. Aucun déploiement entrepris.
- Crawl web public du jour : homepage 173 articles; `/order` 17 catégories et panier vide `$0.00`; `/orders` reste sur « Loading orders… » en SSR/crawler; Saint-Léonard affiche l'adresse 5839 Rue Jean-Talon E, heures publiées chaque jour 11:00–23:00, lien Uber Eats/menu, et « Online ordering unavailable here ». Le lecteur web ne peut pas ouvrir directement `/healthz`; la sonde runner ci-dessus est la preuve santé. Les heures et le statut boutique restent à faire confirmer par le propriétaire.
- Aucune session cliente authentifiée n'a été ouverte; aucun historique personnel n'a été lu/partagé.

## Drive / production / propriétaires
- Google Drive vérifié encore **DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false**. Aucun accès/écriture/synchronisation n'est possible ici; ne pas prétendre que le journal Drive est synchronisé. Étape exacte : administrateur Workspace rend le connecteur disponible; ensuite copier le journal PPP existant et relire le document pour valider.
- Production toujours **0/6 preuves** : (1) PostgreSQL production migrations 0001–0003/RLS/rôle `ppp_app`/privilèges/backup+restore; (2) commande Clover durable/Hosted Checkout/paiement/réconciliation; (3) webhook HMAC signé et rejeu/idempotence durable après restart; (4) refund flow (aucun refund effectué); (5) impression physique exactement une fois et reprise worker/outbox; (6) preuve SMTP de reçu livré (aucun email envoyé).
- **Opérateur** : rapport strictement lecture seule, expurgé, pour Coolify resource `r13hz1mmbi4eeoc6ssxbvxnv` : révision/image/conteneur/health/logs/events; DB migration history et `ppp_app`/RLS/privilèges; backup le plus récent et résultat de restore; outbox/worker/scheduler; webhook statut/présence seulement; file et preuve d'impression exactly-once/recovery; SMTP et preuves de livraison déjà existantes. Sans secrets, tokens, cookies ou PII; pas de restart/deploy.
- **Matt / propriétaire** : décisions écrites sur Poutine Steak master **7,56 $ vs Clover 9,00 $**, cheesecake entier **60,00 $ vs Clover 66,58 $**; approbation des photos Pizza Tacos, Combo #5, Combo #7, Cheesecake Fraise; confirmation des heures publiées et canaux/IDs officiels. Aucun changement catalogue/marchand avant accord.
- **Équipe technique** : intégrer le parseur vocal et confirmer humainement chaque ligne avant tout ajout/commande; locale ES correcte, tests réels micro, mobile, clavier/focus et lecteur d'écran.
- Le test anonyme Chromium précédent `48806879435` voit un état vide « No orders » après hydratation; l'accès à l'historique d'un client réel exige un navigateur existant déjà autorisé avec son cookie reçu PPP signé. Ne pas créer une commande de test ni contourner via téléphone/email.

**Correction importante au bloc 11 h 48 ci-dessus :** la PR #79 est actuellement `mergeable=true` (toujours DRAFT/UNMERGED), et la nouvelle tentative 14 prouve maintenant le SHA exact de `main` (`07a81de39dd5f0c28af99d144a74cd3ee569e131`) sur apex et www. Les anciens champs d'état ont été remplacés par ceux du présent bloc.

Aucun achat/commande/paiement/refund, aucune écriture marchand, modification DNS/secrets, déploiement/restart, partage de données personnelles ou email. **LIVE SHA = MAIN exact sur les deux domaines; CI main + PR head verte; production 0/6; Drive bloqué admin; NON FINALISÉ À 100 %.**


# PPP Pizzeria — nouvelle revalidation complète, 11 décembre 2026, 12 h 44 HNE

## MAIN / CI / PR
- HEAD main confirmé : `14808285307fc0b8f71fc474b5dfe7b6c724db9f` (compare `main` vers ce SHA = identical).
- CI exacte du HEAD main [48837754881](https://github.com/takatakca/pppmtl/actions/runs/48837754881) : **SUCCESS 2/2**. Les jobs PostgreSQL schema/tenant isolation et Nitro build/TypeScript/lint/full tests ont tous les deux réussi.
- Depuis le SHA applicatif auparavant prouvé `07a81de39dd5f0c28af99d144a74cd3ee569e131`, le compare vers main contient **4 commits / 0 behind, 8 chemins de documentation/WORKLOG uniquement**. Aucun changement de code applicatif; la sonde fraîche ci-dessous confirme maintenant le SHA exact du nouveau HEAD.
- PR #79 : **OPEN / DRAFT / UNMERGED / mergeable=true** au dernier contrôle. Base/merge-base `7e919ef6d848710a50eb8cf2a485af3c6db7151e`, head `0ada14e95010c857ae326f4ba570671ba4f8fe50`; compare main → head **13 ahead / 11 behind**, exactement deux chemins différents : `src/lib/voice-order.ts`, `src/lib/voice-order.test.ts`. CI exacte PR [48827100657](https://github.com/takatakca/pppmtl/actions/runs/48827100657) **SUCCESS 2/2**. Garder DRAFT : le parser reste autonome/non connecté à `/order`, `ItemSheet` ou au panier; UI de revue/confirmation ligne par ligne, locale de reconnaissance ES, essais micro/appareil, mobile, clavier/focus et lecteur d'écran manquent.
- Le fallback Coolify associé au HEAD main, [48837907180](https://github.com/takatakca/pppmtl/actions/runs/48837907180), est **SKIPPED**. Ce n'est pas une preuve de succès/échec du Coolify natif; ses logs/events/queue restent inaccessibles. Aucun déploiement ou redémarrage n'a été tenté.

## Preuve publique fraîche — tentative 16, GET-only anonyme
- Run [48720289924, attempt 16](https://github.com/takatakca/pppmtl/actions/runs/48720289924/attempts/16), job `150175526343`, déclenché à 12:44:14 HNE; requêtes 12:44:22–12:44:23 HNE le 11 décembre 2026.
- Sur `pppmtl.com` ET `www.pppmtl.com`, `/healthz` répond HTTP **200**, `status=ok`, SHA servi exactement `14808285307fc0b8f71fc474b5dfe7b6c724db9f` sur les deux hôtes, égal au HEAD main courant. Six autres GET (`/orders`, `/support/order`, `/locations/saint-leonard` sur chaque hôte) répondent également HTTP **200** : **8/8**, `PROBE_VALID=True failures=0`.
- Le workflow conserve `permissions: contents: read` et checkout `persist-credentials: false`; son script effectue uniquement des GET anonymes/no-cache, sans cookies, auth, POST, API Clover, panier, checkout, commande ni paiement.
- Le script affiche toujours `MAIN_RELEASE_MATCHES_BOTH=False` / NOTICE, car `TARGET_MAIN` est codé en dur à l'ancien SHA `84cb2f461e51fa232c97e0a03db181f88c236e1a`. Les deux champs réellement observés `served=` sont identiques au SHA exact `14808285307fc0b8f71fc474b5dfe7b6c724db9f`. Le comparateur du script est périmé; ce marqueur n'indique pas une divergence runtime. Cette sonde 16 remplace les tentatives précédentes 14/15 et prouve maintenant l'égalité exacte runtime/main.
- Vérification web du même jour : accueil 173 articles; `/order` 17 catégories et panier vide `$0.00`; `/orders` SSR « Loading orders… »; fiche Saint-Léonard 5839 Rue Jean-Talon E, tous les jours 11 h–23 h, lien menu Uber Eats, « Online ordering unavailable here ». Le lecteur web ne récupère pas `/healthz`; la preuve santé provient du runner.
- Aucune session cliente authentifiée n'a été ouverte; aucun historique privé consulté/partagé. Le test Chromium anonyme historique `48806879435` voyait « No orders » après hydratation, ce qui ne prouve pas l'historique réel d'un client.

## Portes de production toujours ouvertes — 0/6
1. **PostgreSQL production** : historique de migrations 0001–0003, RLS, rôle limité `ppp_app`, privilèges, backup et restauration vérifiée.
2. **Commande/paiement** : commande Clover durable, Hosted Checkout réel et rapprochement non prouvés.
3. **Webhook** : HMAC signé en production et idempotence/rejeu durable après reprise non prouvés.
4. **Refund** : parcours non prouvé; aucun remboursement réel exécuté.
5. **Cuisine** : preuve physique d'impression exactement une fois et récupération worker/outbox non fournie.
6. **Reçu SMTP** : preuve de livraison réelle non fournie; aucun email envoyé dans ce mandat. N'utiliser que des traces existantes expurgées ou un sink sandbox non délivrant.

### Blocages et prochaines actions exactes
- **Opérateur hébergement/Coolify** — fournir un instantané strictement lecture seule et expurgé pour la ressource PPP `r13hz1mmbi4eeoc6ssxbvxnv`: révision/image/conteneur/health/logs/events; migrations DB, rôle `ppp_app` et RLS/privilèges; dernier backup et preuve restore; outbox/worker/scheduler; webhook présence/statut uniquement sans secret; file imprimante et preuves exactly-once/reprise; SMTP et preuves existantes de réception. Sans secret/token/cookie/PII, sans redémarrage ni déploiement.
- **Matt / propriétaire** — décision écrite pour Poutine Steak master **7,56 $ vs Clover 9,00 $**, cheesecake entier **60,00 $ vs Clover 66,58 $**; approbation des photos Pizza Tacos, Combo #5, Combo #7, Cheesecake Fraise; confirmation des heures publiées et canaux officiels/IDs par succursale. Aucun changement catalogue/marchand sans approbation.
- **Administrateur Workspace** — Google Drive confirmé **DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false**. Action : rendre le connecteur disponible, puis copier ce journal dans le dossier maître PPP et relire le document. Aucune synchronisation n'est revendiquée.
- **Équipe technique** — raccorder le parseur vocal à l'UI avec confirmation explicite de chaque ligne avant toute commande; corriger locale ES; valider micro réel, mobile, clavier/focus et lecteur d'écran.
- **Parcours historique client** — vérifier uniquement dans un navigateur existant déjà autorisé portant le cookie reçu PPP signé; aucune commande test, aucun contournement via téléphone/email.

Aucun achat, commande, paiement, refund, écriture marchand, DNS/secret, déploiement/redémarrage, approbation/partage de donnée personnelle ou email. **Main CI 2/2; PR #79 CI 2/2 et DRAFT; runtime SHA exact = main sur apex/www, 8/8 GET 200; Coolify fallback SKIPPED; Drive admin-disabled; production 0/6; NON FINALISÉ À 100 %.**


# Revalidation continuation — 2026-12-11 13:01 HNE — LIVE attempt 17

## Current source, CI, PR and release evidence
- Snapshot of `main` before this note commit: `0e0455dbeb0c2434a58ccc6e8c8d95641c78b939`. Its exact main CI [48842438416](https://github.com/takatakca/pppmtl/actions/runs/48842438416) completed **SUCCESS 2/2** (TypeScript/lint/security/order/brand/integration tests/Nitro build + PostgreSQL schema/tenant isolation, limited test role and durable-order/dispatch tests). The preceding main CI [48842379932](https://github.com/takatakca/pppmtl/actions/runs/48842379932) on `a77c9480a68d93992d28ee05e8acf1245fa8de67` is also SUCCESS.
- PR [#79](https://github.com/takatakca/pppmtl/pull/79) is still **OPEN / DRAFT / UNMERGED**, head `0ada14e95010c857ae326f4ba570671ba4f8fe50`, GitHub `mergeable=true` at this read. Compare current main → PR head: **13 ahead / 16 behind**, merge-base `7e919ef6d848710a50eb8cf2a485af3c6db7151e`, exactly two differing paths: `src/lib/voice-order.ts` and `src/lib/voice-order.test.ts`. Exact PR-head CI [48827100657](https://github.com/takatakca/pppmtl/actions/runs/48827100657) **SUCCESS**. Keep DRAFT and do not merge: parser remains standalone, not connected to `/order`, `ItemSheet` or cart; human line-by-line review/confirmation, proper ES recognition locale, real microphone/device, mobile, keyboard/focus and screen-reader acceptance still required.
- Latest public release workflow fallback for current main, [48842527648](https://github.com/takatakca/pppmtl/actions/runs/48842527648), is **SKIPPED**. This is not native Coolify health/deployment evidence. No deploy/restart/config change was attempted.
- Current branch-protection read was attempted via GitHub API `GET /branches/main/protection`, but returned **403 Resource not accessible by integration**. Therefore branch-protection/required-check settings cannot be independently confirmed with this connection. **Repository admin next action:** inspect Settings → Branches for `main`; ensure protection/ruleset and required CI checks align with owner policy. No setting was changed.

## Fresh public LIVE proof — attempt 17, anonymous GET-only
- Runner [48720289924, attempt 17](https://github.com/takatakca/pppmtl/actions/runs/48720289924/attempts/17), job `150185969390`, on 11 Dec 2026 18:00:28–18:00:30 UTC (13:00:28–13:00:30 HNE), SUCCESS.
- Both `pppmtl.com` and `www.pppmtl.com`: `/healthz` HTTP 200, `status_ok=True`, served SHA exactly `69cc43609cc97f019706b49404b9c4889fc614f0` on both hosts. `/orders`, `/support/order`, `/locations/saint-leonard` each HTTP 200 on both hosts. **8/8**, `PROBE_VALID=True failures=0`.
- Compare served runtime SHA `69cc43609cc97f019706b49404b9c4889fc614f0` → source main snapshot `0e0455dbeb0c2434a58ccc6e8c8d95641c78b939`: **2 commits ahead / 0 behind**; the six changed paths are `WORKLOG.md`, `docs/AGENT_HANDOFF.md`, `docs/DEPLOYMENT.md`, `docs/PROJECT_STATUS.md`, `docs/TASK_QUEUE.md`, and `docs/agent-notes/2026-12-11-ppp-saint-leonard-recheck-1256.md`. They are documentation/worklog only; no application file differs. Accurate statement: public app code is equivalent to current main at this snapshot, but the full Git SHA served is older than main.
- The runner uses `contents: read`, checkout `persist-credentials: false`, and its script performs only anonymous GETs. No cookies/authenticated session, POST, cart, checkout, Clover API mutation, order, payment or customer-history access. The script still prints `MAIN_RELEASE_MATCHES_BOTH=False` because its `TARGET_MAIN` is hard-coded to obsolete `84cb2f46...`; the observed `served=` value above is the actual health endpoint SHA. No deployment was initiated by this probe.
- Web crawl on 11 Dec: `/orders` initial HTML displays “My orders” / “Loading orders…” for an unauthenticated crawl; no private order history was opened. Saint-Léonard page states daily 11:00–23:00 and “Online ordering unavailable here”. Keep these public claims separate from merchant-channel proof.

## Production completion remains blocked — 0/6 independently evidenced
1. **Production PostgreSQL** — operator must supply redacted read-only migration history 0001–0003, RLS and limited `ppp_app` privileges, plus latest backup and a verified restore result. CI uses an ephemeral test database only.
2. **Clover order/payment** — owner/operator must provide evidence of durable production order, Hosted Checkout and reconciliation; no test purchase or payment was made.
3. **Webhook** — operator must provide presence/status and redacted HMAC verification/replay/idempotency-after-restart evidence; never share secrets.
4. **Refund** — no evidence; only an explicitly authorized sandbox procedure can be considered later. No refund executed.
5. **Kitchen** — operator must provide printer queue and physical exactly-once + worker/outbox/scheduler recovery evidence. No print was triggered.
6. **SMTP receipt** — use only existing redacted delivery traces or a non-delivering sandbox sink. **No email was sent or authorized.**

## Exact owner/operator actions and external blockers
- **Coolify/hosting operator**: give a redacted, strictly read-only snapshot for resource `r13hz1mmbi4eeoc6ssxbvxnv`: active revision/image/container/readiness, deployment events/logs; production migration history, `ppp_app`/RLS/privileges, latest backup + restore result, worker/outbox/scheduler, webhook status (no key), print queue/exactly-once/recovery, SMTP transport and pre-existing delivery proof. No credentials, tokens, cookies or customer data; no restart/deploy.
- **Matt / PPP owner**: written decision for Poutine Steak master **$7.56 vs Clover $9.00**, whole cheesecake **$60.00 vs Clover $66.58**; approve official assets for Pizza Tacos, Combo #5, Combo #7 and Cheesecake Fraise; confirm location hours and approved channel/merchant IDs per branch. No catalogue, price, asset, hour or channel changes without written approval.
- **Workspace administrator**: Google Drive still **DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false** on fresh lookup. No Drive read/write/sync occurred. Enable the connector for the workspace; only then copy the PPP master/journal and verify by read-back.
- **Repository administrator**: check main branch protection/required status checks because the read endpoint was denied (403); enable/adjust only under owner policy.
- **Technical team**: wire parser into ordering UX with explicit line-item confirmation, correct ES locale, and real mic/mobile/keyboard/focus/screen-reader QA; preserve PR #79 as DRAFT until accepted.
- **Order-history validation**: only an already-authorized existing browser session with a pre-existing signed PPP receipt cookie. No test order and no phone/email bypass.

**No purchase, order, payment, refund, email, merchant write, secret/DNS change, deployment/restart, approval or personal-data disclosure. Status: NON FINALISÉ; production gates 0/6.**


# Revalidation continuation — 11 December 2026, 13:03 EDT

## Current GitHub state
- Current `main` HEAD at recheck: `d09b942d3d30578bbe9143e9e820c6bcea1e41b5` ("docs(ppp): record LIVE attempt 17 and exact remaining blockers").
- Exact HEAD CI [48842899802](https://github.com/takatakca/pppmtl/actions/runs/48842899802): **SUCCESS 2/2** — PostgreSQL schema/tenant isolation and TypeScript/lint/tests/server build.
- Main remains unprotected (`protected=false` from branch object); previous branch protection/ruleset inspection has not been authorized/available through the connected read-only API. Required checks are not evidenced as enforced. Repository administrator: inspect Settings → Branches / rulesets; enable protection and required CI checks under owner policy. No settings changed.
- PR [#79](https://github.com/takatakca/pppmtl/pull/79): OPEN / DRAFT / UNMERGED, head `0ada14e95010c857ae326f4ba570671ba4f8fe50`, current compare main→head **13 ahead / 17 behind**; only `src/lib/voice-order.ts` and `src/lib/voice-order.test.ts` differ. Exact-head CI [48827100657](https://github.com/takatakca/pppmtl/actions/runs/48827100657) SUCCESS 2/2. Keep Draft until parser is wired into /order/ItemSheet/cart with line-item confirmation and ES locale, and microphone/device, mobile, keyboard/focus and screen-reader checks pass.
- PR [#45](https://github.com/takatakca/pppmtl/pull/45): OPEN / DRAFT / UNMERGED, head `ba49cb56d0d5c0fbf5d42eb6f0b75fcfaabbf55c`, compare main→head **16 ahead / 3 behind**, eight changed paths, all documentation. Exact-head CI [48841595919](https://github.com/takatakca/pppmtl/actions/runs/48841595919) SUCCESS. It is Po Poulet documentation, not PPP release scope; mergeability is false and base metadata remains stale. Do not merge into PPP.
- Latest Coolify fallback for current `main`, [48843021163](https://github.com/takatakca/pppmtl/actions/runs/48843021163), is **SKIPPED**. Native Coolify queue/events/logs/revision remain unverified; do not enable a parallel GitHub deploy fallback or restart/deploy.

## Latest public LIVE proof — anonymous GET-only attempt 17
- [Run 48720289924, attempt 17](https://github.com/takatakca/pppmtl/actions/runs/48720289924/attempts/17), job `150185969390`, completed SUCCESS on 11 Dec 2026 at 18:00:30 UTC (13:00 EDT).
- Both `pppmtl.com` and `www.pppmtl.com`: `/healthz` HTTP 200, status `ok`, served SHA exactly `69cc43609cc97f019706b49404b9c4889fc614f0`; `/orders`, `/support/order`, and `/locations/saint-leonard` also HTTP 200 on both domains. **8/8 GETs, PROBE_VALID=True, failures=0.**
- Compared served SHA `69cc436...` to current main `d09b942...`: **3 commits ahead / 0 behind**, exactly seven changed paths, all documentation/worklog (WORKLOG, AGENT_HANDOFF, DEPLOYMENT, PROJECT_STATUS, TASK_QUEUE, this follow-up and the Saint-Léonard recheck). No application source files differ. Therefore public application source remains equivalent to main, but the exact full runtime commit is three docs-only commits behind the current main SHA.
- Re-read workflow `.github/workflows/ppp-p0-get-proof-20261211.yml`: `permissions: contents: read`, checkout `persist-credentials: false`, scoped to the existing audit branch; it runs only `scripts/ppp-p0-get-proof-20261211.py`. Re-read script: two public hosts × four paths, HTTP GET only, no redirects, no cookies/auth headers, no POST, no Clover/marketplace/checkout/order/payment actions. The script's `TARGET_MAIN` remains hard-coded to old SHA `84cb2f46...`, which explains `MAIN_RELEASE_MATCHES_BOTH=False` and the notice despite current `served=` values being valid; the comparison marker is stale and must not be treated as evidence the live app differs from main.
- SSR checks in the same proof: `/orders` has the "My Orders" marker and no old opening notice; support route marker present; Saint-Léonard raw SSR contains neither DoorDash `33598081` nor NDG `28040070`. This does not establish an authenticated customer's order history or actual ordering availability.
- No personal customer session/history was opened.

## Drive and production blockers — unchanged
- Google Drive remains **DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false**; no Google Drive tools/connector are exposed in this session. No Drive content was read, written or synchronized. Exact next action: Workspace administrator enables the Drive connector; then copy the PPP journal to the master Drive location and verify by read-back. No sync is claimed.
- Production remains **0/6 independent operational proofs**: (1) production PostgreSQL migrations, restricted `ppp_app`, RLS/privileges, backup + restore; (2) durable Clover order, Hosted Checkout and payment reconciliation; (3) production-signed HMAC webhook plus durable replay/idempotency; (4) refund evidence; (5) kitchen print exactly-once plus worker/outbox recovery; (6) pre-existing redacted SMTP delivery evidence or a non-delivering sandbox sink. No live refund or email may be performed under the current mandate.
- **Hosting/Coolify operator**: provide a redacted strictly read-only snapshot for resource `r13hz1mmbi4eeoc6ssxbvxnv`: active revision/image/container/readiness/events/logs; production migration history and `ppp_app`/RLS/privileges; most recent backup and successful restore result; outbox/worker/scheduler state; webhook presence/status without secrets; printer queue and exactly-once/recovery evidence; existing SMTP delivery proof. No credentials, cookies, PII, restart or deployment.
- **Matt / owner**: written price decision Poutine Steak master **$7.56 vs Clover $9.00** and whole cheesecake **$60.00 vs Clover $66.58**; approve official Pizza Tacos, Combo #5, Combo #7 and Cheesecake Fraise images; confirm hours and official channels/store IDs per location. Do not change menu, prices, hours or merchant settings without written approval.
- **Workspace administrator**: enable Drive connector, then copy and verify the PPP master journal.
- **Technical team**: complete voice parser integration and accessibility/device acceptance listed above. Customer order-history validation only within an already-authorized existing signed session; no test order and no phone/email bypass.

No purchase, order, payment, refund, email, merchant write, secrets/DNS change, deployment/restart, approval or sharing of personal data occurred. **Main CI 2/2; live proof 8/8 GET 200 on app-equivalent SHA (3 docs-only commits behind current main); PRs #79/#45 remain Draft; Coolify fallback skipped; Drive admin-disabled; production 0/6; PPP NOT FINALIZED 100%.**


# Continuation — exact LIVE/main verification, 11 December 2026, 13:25 HNE

## Exact current main and fresh public proof
- Source HEAD at time of public check: `b8641ade1fb31fc400a42c4bf929fc3604d2007b`.
- Exact main CI [48845685129](https://github.com/takatakca/pppmtl/actions/runs/48845685129) is **COMPLETED SUCCESS 2/2**. Both Typecheck/lint/tests/server build and PostgreSQL schema/tenant isolation/limited-role/durable order test jobs completed successfully.
- Fresh anonymous proof [48720289924, attempt 18](https://github.com/takatakca/pppmtl/actions/runs/48720289924/attempts/18), job `150202191690`, completed **SUCCESS** at 11 Dec 2026 18:25:19–18:25:20 UTC (13:25:19–13:25:20 HNE). On both `pppmtl.com` and `www.pppmtl.com`, `/healthz` returned HTTP **200**, `status_ok=True`, served SHA exactly `b8641ade1fb31fc400a42c4bf929fc3604d2007b`; `/orders`, `/support/order`, and `/locations/saint-leonard` returned HTTP **200** on both hosts. **8/8, `PROBE_VALID=True failures=0`.**
- At the instant of attempt 18, **the complete public runtime SHA exactly equalled the then-current main HEAD**. This is the strongest proof so far of actual public release. The probe itself did not deploy anything; it performed only anonymous GET requests. Workflow remains `permissions: contents: read`, checkout `persist-credentials: false`; no cookies/auth, POST, Clover mutation, cart, checkout, order, payment or customer-history access.
- The runner still prints `MAIN_RELEASE_MATCHES_BOTH=False` / notice because its `TARGET_MAIN` is hard-coded to the obsolete `84cb2f46...`. Do not use this stale marker as the runtime measurement: the two explicit `served=` fields are the observed health payload and both equal the exact main SHA above.
- Comparing previous measured runtime `69cc43609cc97f019706b49404b9c4889fc614f0` to main at attempt 18: **7 commits ahead / 0 behind; 9 changed paths, all documentation/worklog** (`WORKLOG.md`, `AGENT_HANDOFF.md`, `DEPLOYMENT.md`, `PROJECT_STATUS.md`, `TASK_QUEUE.md`, OOEUF audit, PPP follow-up, and two Saint-Léonard audit notes). No application source path differs. Note: the attempt18 proof supersedes attempt17's earlier source-equivalence statement by proving exact full-SHA parity at the attempt's timestamp.
- As this note is committed after the attempt, the source HEAD will move by a documentation-only commit. The historical proof remains exact for the pre-note HEAD `b8641ade...`; compare the new HEAD against it and state the documentation-only delta rather than claiming the endpoint serves the post-note commit.

## PR #79 and deployment
- [PR #79](https://github.com/takatakca/pppmtl/pull/79) remains **OPEN / DRAFT / UNMERGED**, head `0ada14e95010c857ae326f4ba570671ba4f8fe50`. Current main → PR compare at this check: **13 ahead / 21 behind**, merge-base `7e919ef6d848710a50eb8cf2a485af3c6db7151e`; exactly two differing final-tree paths remain, `src/lib/voice-order.ts` and `src/lib/voice-order.test.ts`. Exact PR CI [48827100657](https://github.com/takatakca/pppmtl/actions/runs/48827100657) is **SUCCESS 2/2**. Keep DRAFT: parser is still not wired into `/order`, `ItemSheet` or cart; explicit per-line human review/confirmation, correct ES recognition locale, real mic/device, mobile, keyboard/focus and screen-reader acceptance are outstanding.
- Latest fallback deployment run for main SHA `b8641ade...`, [48846854816](https://github.com/takatakca/pppmtl/actions/runs/48846854816), is **SKIPPED** (repeated fallback attempts on the same SHA are also skipped). The inspected workflow `.github/workflows/deploy-coolify.yml` explains that GitHub Actions is a fallback only when repository variable `PPPMTL_DEPLOY_VIA_ACTIONS == 'true'`; its comment says native Coolify GitHub App deployment is used when enabled, and warns not to enable both paths. The public attempt18 health SHA now proves the current main revision is live, so SKIPPED is consistent with the fallback not being used; the connector does not expose the variable value or native Coolify deployment logs, so do not claim internal Coolify job success. No deployment/restart was initiated here.
- GitHub branch-protection GET remains inaccessible to this integration (403 Resource not accessible by integration). Repository admin action remains: inspect Settings → Branches / rulesets and required CI checks under owner policy. No branch rules or settings were changed.

## Drive and production owner gates
- Google Drive is still **DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false** on the latest connector lookup. No Drive access, copy or sync is possible in this session; no synchronization is claimed. Precise next action: Workspace administrator must enable/install the Drive connector, after which the PPP master/journal can be copied and verified by read-back.
- Production operational evidence remains **0/6** independently verified; test CI is ephemeral and not a substitute:
  1. Production PostgreSQL migration history 0001–0003, RLS, limited `ppp_app` privileges, latest backup and verified restore.
  2. Durable production Clover order + Hosted Checkout + payment/reconciliation.
  3. Production HMAC-signed Clover webhook with durable replay/idempotency after restart.
  4. Refund flow evidence; no refund executed.
  5. Physical kitchen exactly-once print and outbox/worker/scheduler recovery.
  6. Existing SMTP receipt-delivery evidence (redacted) or a non-delivering sandbox sink. No email sent.
- **Hosting/Coolify operator**: provide a redacted strictly read-only snapshot for resource `r13hz1mmbi4eeoc6ssxbvxnv`: active revision/image/container/readiness, deployment logs/events, production migration history, `ppp_app`/RLS/privileges, latest backup + verified restore, outbox/worker/scheduler, webhook presence/status only (no secret), printer queue/exactly-once/recovery, and existing SMTP delivery proof. No token, secret, cookie or customer data; no restart or deploy.
- **Matt / PPP owner**: written price decision Poutine Steak master **$7.56 vs Clover $9.00** and whole cheesecake **$60.00 vs Clover $66.58**; approve official Pizza Tacos, Combo #5, Combo #7 and Cheesecake Fraise photo assets; confirm location hours and approved merchant/channel IDs by branch. No catalogue, price, photo, hour or channel change without written approval.
- **Repository admin**: inspect branch protection and required checks (current read denied). **Workspace admin**: enable Drive and allow read-back verification. **Technical team**: integrate parser with line-by-line confirmation, correct ES locale and device/accessibility acceptance. **Customer order history**: only pre-existing authorized browser session with signed receipt cookie; no test order or phone/email bypass.

No purchase, order, payment, refund, email, merchant write, DNS/secret change, deployment/restart, approval or personal-data disclosure. **Status NON FINALISÉ; do not certify 100% until the six production gates and owner decisions above have evidence.**


# Recheck continuation — mixed public SHAs on apex/www, 11 December 2026, 13:30 HNE

## Current main / CI / PR / deployment
- Current main HEAD at this recheck: `08270cf262f9bb388ef451fb50f71cc2cebc920b`; latest exact CI [48847430351](https://github.com/takatakca/pppmtl/actions/runs/48847430351) **SUCCESS 2/2**. Typecheck/lint/tests/server build and PostgreSQL schema/tenant isolation both passed.
- Current fallback for this HEAD [48847588709](https://github.com/takatakca/pppmtl/actions/runs/48847588709) is **SKIPPED**. This is not evidence of native Coolify deployment internals. No deployment/restart was initiated.
- Branch object still reports `protected=false`, `required_status_checks` enforcement off. Repository admin must inspect Settings → Branches / rulesets and require CI before merge. No settings changed.
- PR #79 remains OPEN / DRAFT / UNMERGED, head `0ada14e95010c857ae326f4ba570671ba4f8fe50`; compare current main → head **13 ahead / 22 behind**, only `src/lib/voice-order.ts` and `src/lib/voice-order.test.ts` differ. Exact PR-head CI [48827100657](https://github.com/takatakca/pppmtl/actions/runs/48827100657) SUCCESS 2/2. Keep Draft: still not wired into ordering UI/cart; explicit per-line review, ES recognition locale, real microphone/device, mobile, keyboard/focus and screen-reader QA remain.
- PR #45 remains OPEN / DRAFT / UNMERGED, head `5da7cb947582be6a2d3cde8ff77344af3f7855b2`; compare current main → head **30 ahead / 1 behind**, 9 changed paths (WORKLOG and docs only). Exact head CI [48846660048](https://github.com/takatakca/pppmtl/actions/runs/48846660048) SUCCESS 2/2. It's Po Poulet documentation, not PPP app release scope; `mergeable=false`; do not merge into PPP.

## Public LIVE — new read-only attempts 19 and 20
- The existing audit workflow and script were re-read before rerun. Workflow permissions `contents: read`; checkout `persist-credentials: false`; script uses only anonymous GET against two public hosts × four paths. No cookies/auth, POST, Clover/marketplace, cart, checkout, order, payment or customer history.
- Attempt [19](https://github.com/takatakca/pppmtl/actions/runs/48720289924/attempts/19), job `150204996619`, completed SUCCESS at 18:29:37–18:29:40 UTC. Attempt [20](https://github.com/takatakca/pppmtl/actions/runs/48720289924/attempts/20), job `150205391408`, completed SUCCESS at 18:30:19–18:30:20 UTC.
- **Both attempts repeatedly show mixed full commit SHAs across the domains**:
  - `pppmtl.com` `/healthz`: HTTP 200, status OK, served SHA `b8641ade1fb31fc400a42c4bf929fc3604d2007b`.
  - `www.pppmtl.com` `/healthz`: HTTP 200, status OK, served SHA `08270cf262f9bb388ef451fb50f71cc2cebc920b`.
  - All other GETs (`/orders`, `/support/order`, `/locations/saint-leonard`) return HTTP 200 on each host. Total **8/8 per attempt**; `PROBE_VALID=True failures=0`.
- Important audit limitation: the current probe defines `PROBE_VALID` without enforcing that both hosts report the same SHA. The manual log inspection above catches a release consistency discrepancy that the script's pass marker does not. `MAIN_RELEASE_MATCHES_BOTH=False` is also stale because `TARGET_MAIN` remains hard-coded to old SHA `84cb2f46...`.
- Git compare from the apex-served SHA `b8641ade...` to current main `08270cf...` is **1 commit ahead / 0 behind**, only two documentation files: `WORKLOG.md` (8 lines) and this note (32 lines). No app/source/config file differs. Thus application code is source-equivalent across both runtime SHA values, but the full release SHA is inconsistent between apex and www after the docs-only commit.
- Attempt 18 had proven exact full-SHA equality across both domains before the notes commit; attempts 19 and 20 now show apex retained the parent docs SHA while www serves the current docs HEAD. Do not claim exact full-SHA parity across both hosts at present. The precise next action is for the hosting/Coolify operator to inspect deployment/alias/revision routing read-only and confirm why the domains report different commit metadata; no manual deploy/restart under this mandate.

## Drive and production gates
- Google Drive fresh plugin lookup still returns **DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false**. No Drive connector access, read, write or sync occurred. Workspace administrator must enable/install it; only afterwards copy the PPP master journal and verify by read-back. No Drive sync is claimed.
- Production remains **0/6 independent proofs**: (1) production PostgreSQL migrations, least-privilege `ppp_app`, RLS, backup + verified restore; (2) durable Clover order/Hosted Checkout/payment reconciliation; (3) production signed HMAC webhook with durable replay/idempotency; (4) refund evidence (none executed); (5) physical kitchen print-once plus worker/outbox recovery; (6) existing redacted SMTP delivery evidence or non-delivering sandbox sink. No email or refund operation is allowed in this mandate.
- **Hosting/Coolify operator**: supply redacted, strict read-only evidence for `r13hz1mmbi4eeoc6ssxbvxnv`: current revision/image/container/readiness/events/logs and domain-to-release mapping for apex + www; production migrations, `ppp_app`/RLS/privileges; most recent backup + successful restore result; outbox/worker/scheduler; webhook presence/status without secret; printer exactly-once/recovery; prior SMTP delivery proof. No credentials, tokens, cookies, PII, deploy or restart.
- **Matt / PPP owner**: written decision Poutine Steak master **$7.56 vs Clover $9.00**; whole cheesecake **$60.00 vs Clover $66.58**; approve photos Pizza Tacos, Combo #5, Combo #7, Cheesecake Fraise; confirm hours and official merchant/channel IDs per branch. No merchant/catalogue changes without written decision.
- **Repository admin**: inspect and enable main protection/required checks under owner policy. **Workspace admin**: enable Drive then copy/read-back. **Technical team**: complete voice integration + UX/accessibility acceptance. Authenticated customer order history only in a pre-authorized existing session; no test order or phone/email workaround.

No purchase, order, payment, refund, email, merchant write, secret/DNS change, deployment/restart, personal-data access/approval/sharing occurred. **Main CI 2/2; public routes 8/8 GET 200 but apex/www full SHAs differ by one docs-only commit (repeat confirmed twice); PRs #79/#45 Draft; Coolify fallback skipped; Drive admin-disabled; production 0/6; NON FINALISÉ — do not claim 100%.**
