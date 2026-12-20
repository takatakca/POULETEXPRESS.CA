## PPP — Angle D statut LIVE — 14 décembre 2026

**NON FINALISÉ — NO-GO LIVE.** Main `9f1b6d5c046d6e56387f2a853897f3706c01b54a`; source CI [49319083110](https://github.com/takatakca/pppmtl/actions/runs/49319083110) SUCCESS is not proof of production. GET-only #105 [49321482335](https://github.com/takatakca/pppmtl/actions/runs/49321482335) = 36/36 HTTP200 but both hosts still serve f370; main expects 9f1; deep/database fields absent. Browser proof #98 attempt3 = 48/48, mobile catalog 173 and Noel not orderable; separate public /menu still 174 entries with Noël $434.88 Add. Six production evidence gates = 0/6.

PR #97/#98/#99/#85 remain OPEN/DRAFT/UNMERGED (PR #98 overall run failure from transport attempt1 despite browser attempt3 48/48). Issue #37 open, 276 comments; operator evidence at comment 7709759268 still shows f370 on apex/www. Coolify diagnostic fallback false/unset, fallback secrets missing, native App not exposed; deploy 49321783616 skipped. Main protected=false. Drive connector disabled/not available; no sync.

Matt's next decision: confirm release target and the intended public treatment of Noël; authorize an operator-only read-only snapshot of existing native Coolify deployment state and rollback. No release/deploy/production write performed. Full detail: angle-D independent recheck note.
## OOEUF NDG — statut 14 décembre 2026 — 02 h 04 HNE

**NON FINALISÉ — apex/www et source `main` ne sont pas réconciliés; SHA LIVE OOEUF non vérifié.**

- Main de base `6e57d7bc9731f784998944eaf94e1c7755927d3f`. PR #43 merged à `e286613cc65871e35b99a457d80560435e9ace7a`. CI [49231981981](https://github.com/takatakca/pppmtl/actions/runs/49231981981) était PENDING; deploy workflow [49231987515](https://github.com/takatakca/pppmtl/actions/runs/49231987515) SKIPPED. Branch `main` non protégée; rulesets `[]`.
- Compare depuis le runtime précédemment prouvé `ae555f102112fd0a69e0fa07660c889e158552e5` : 18 commits ahead / 0 behind, sept fichiers Markdown seulement, aucun delta app/config/menu/migration. Le dernier probe 10/10 GET 200 (48892512200 attempt 31) concernait `pppmtl.com` et `www.pppmtl.com`, pas le domaine OOEUF.

### Sites et source — divergence critique
- Apex [ooeuf.ca](https://ooeuf.ca/) crawlé aujourd'hui : 193 articles / 17 catégories, CTA cueillette/livraison, Uber/DD, NDG + Saint-Léonard, heures affichées 11 h–23 h. Fiches locations titulées « Bin Molle & Bin Dure ». Rewards en préparation; points/inscription indisponibles; cartes-cadeaux sans achat online; aperçu app « contenu démo ».
- [www.ooeuf.ca](https://www.ooeuf.ca/) crawlé il y a trois jours : site déjeuner Montréal-Nord + Saint-Léonard; locations 6241 boul. Léger H1G 6K8 et 5839 rue Jean-Talon E H1S 1M4; téléphone 514-458-4587 et WhatsApp 450-999-4999; aucun NDG/Somerled dans cette page.
- Source main : `ooeuf.ca` est le domaine OOEUF; `resolveBrandId` retire `www.` et associe donc www et apex à la même marque. Source NDG : 6280 Av Somerled H3X 2B6, 16:00–03:00; BrandStorePage attend deux rails de marque + dix extras déjeuner à commander par téléphone. Route `/order` et registry `locations` contiennent encore PPP Pizzeria NDG. La sortie publique apex/www ne correspond pas clairement à la source; cause inconnue.
- `/healthz` apex et www inaccessible au lecteur Web (non preuve d'outage); mapping, SHA, digest et logs Coolify non obtenus.

### Canaux
- Uber UUID `6cbb374c-c3a2-5951-b88c-11142bd5121a` et DoorDash `34525477` restent `live:false`; le test de garde les protège. DoorDash affiche « OOeuf n'est pas actif ». Uber affiche H4B 2V5 / 16:30–03:15 / Big Matt 12 $ / livraison non disponible avant adresse. Clover 6280 non certifié dynamiquement.
- Google Drive `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`. Reset interdit (refus du 13 décembre, 11:07 HNE).

Prochaine action : Matt arbitre le site OOEUF autorisé (menu, heures, points de vente, téléphone); opérateur fournit mapping/SHA/app en lecture seule; Matt confirme Clover et canaux dans portails. Ne rien publier ou activer avant ces preuves.

---


---
## OOEUF NDG — contrôle courant 13 décembre 2026, 16 h 07 HNE

**NON FINALISÉ.** Main `9fc3c431329a32bbfb22d5232d475dbf0188150f`; CI exacte [49070587513](https://github.com/takatakca/pppmtl/actions/runs/49070587513) SUCCESS 2/2. Compare à la dernière révision servie `ae555f102112fd0a69e0fa07660c889e158552e5` : 2 commits, 0 behind, 7 documents seulement, aucun fichier app/config/menu/migration.

Le runner anonyme [48892512200 attempt 31 / job 151239191942](https://github.com/takatakca/pppmtl/actions/runs/48892512200/job/151239191942), collecte 16:07:53–16:07:55 HNE, obtient 10/10 GET HTTP 200 sur apex/www, même runtime SHA `ae555f10` sur les deux, mais attendu `9fc3c431`; échec du contrôle limité à deux comparaisons SHA (`MAIN_RELEASE_MATCHES_BOTH=False`, `failures=2`). Le code applicatif est identique par filiation docs-only; SHA exact du main non attesté. Coolify workflows SKIPPED, logs natifs manquants.

Fiche OOEUF actuelle : Clover CTA, H3X 2B6 / 16–03, Big Matt 10 $, 10 déjeuners téléphone. Footer shared PPP links point to PPP Pizzeria, pas à OOEUF. Uber O'OEUFS EXPRESS NDG existe séparément mais H4B 2V5 / 16:30–03:15 / Big Matt 12 $ / Delivery unavailable sans adresse. Clover 6280 lecteur JS-only; DoorDash 34525477 / 27870472 non vérifiés. Uber et DD restent `live:false` avec test de garde.

Drive : `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`; aucune lecture/écriture de cette passe. Matt a refusé le reset OOEUF à 11:07 HNE le 13 décembre; reset interdit. Six portes de production PPP encore 0/6. PR #88, problème catalogue Noël distinct, reste DRAFT/UNMERGED, CI 2/2.

Détails : [audit OOEUF](agent-notes/2026-12-11-ooeuf-ndg-live-audit.md).

---
## OOEUF NDG — relevé LIVE 12 décembre 2026 — 23 h 42 HNE (13 décembre 2026, 04:42 UTC)

**CODE LIVE vérifié; commercial NON FINALISÉ.** `main` = `ae555f102112fd0a69e0fa07660c889e158552e5`. [CI exacte 49054987224](https://github.com/takatakca/pppmtl/actions/runs/49054987224) **SUCCESS 2/2**. [Preuve publique GET-only 48892512200 / attempt 25 / job 150924885930](https://github.com/takatakca/pppmtl/actions/runs/48892512200/job/150924885930) : SHA attendu résolu dynamiquement, SHA identique servi sur apex et www; `/healthz`, `/orders`, `/support/order`, `/locations/saint-leonard` et `/marques/ooeuf` HTTP 200 sur les deux domaines (**10/10**). Marqueurs OOEUF, Big Matt et CTA Clover présents; zéro échec.

Uber Eats UUID `6cbb374c-c3a2-5951-b88c-11142bd5121a` et DoorDash `34525477` restent `live:false`, avec test de garde. La page publique met Clover en CTA principal; dix déjeuners téléphone; footer global PPP Direct/Uber/DD/Skip ambigu. Décision owner (footer + déjeuners), validations Matt (Clover/Uber/DoorDash) et snapshot read-only Coolify encore requis.

Drive : état courant du connecteur `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`; commentaire #37 du 12 décembre 23:06 rapporte une synchronisation/read-back antérieure, non re-vérifiable depuis cette session. Main non protégée (`protected=false`, rulesets `[]`). Exploitation PPP : **0/6** preuves de production manquantes (DB/restore, Clover, webhook, refund, impression/recovery, SMTP).

Détails : [audit OOEUF NDG](agent-notes/2026-12-11-ooeuf-ndg-live-audit.md).

---
## PPP Saint-Léonard — relevé (11 décembre 2026 — contrôle ~13 h 15 HNE)

**NON FINALISÉ.** Main `9f1d13ee0dd2c5eec858c9514f2efdb0bc117601`; CI [48845083102](https://github.com/takatakca/pppmtl/actions/runs/48845083102) SUCCESS 2/2. Coolify [48845187268](https://github.com/takatakca/pppmtl/actions/runs/48845187268) SKIPPED. Runner LIVE [48720289924 attempt 17](https://github.com/takatakca/pppmtl/actions/runs/48720289924/attempts/17) = 8/8 GET HTTP 200, SHA runtime `69cc436...`; compare au main = 5 commits docs-only / 0 behind / code applicatif inchangé. Exact SHA complet main non observé en production.
- PR #79 toujours Draft, parser standalone, 13/19 divergence, CI exacte SUCCESS. PR #45 Po Poulet, 16/5 divergence, docs-only et Draft.
- Main non protégé (required checks off). Fiche Saint-Léonard dit « Online ordering unavailable here »; PPP /order désigne NDG. Uber Eats page sans adresse montre « Delivery unavailable » mais FAQ générale Montréal positive; disponibilité par zone et pickup non établis. DoorDash 33598081 indéterminé, garder masqué.
- Production gates 0/6. Opérateur Coolify : snapshot strictement read-only redacted pour DB/RLS/backup/worker/webhook/printer/SMTP. Matt : prix/photo/heures/canaux par écrit. Drive `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`; aucune synchronisation; admin Workspace doit rendre installable puis copier/read-back.
- Note complète : [réaudit PPP SL](agent-notes/2026-12-11-ppp-saint-leonard-recheck-1315.md).

---

## PPP Saint-Léonard — état actuel (11 décembre 2026 — contrôle ~12 h 56 HNE)

**NON FINALISÉ.** Main 69cc43609cc97f019706b49404b9c4889fc614f0; CI [48841371876](https://github.com/takatakca/pppmtl/actions/runs/48841371876) SUCCESS 2/2. Coolify fallback [48841752714](https://github.com/takatakca/pppmtl/actions/runs/48841752714) SKIPPED; succès natif non prouvé. LIVE [48720289924 attempt 16](https://github.com/takatakca/pppmtl/actions/runs/48720289924/attempts/16) : 8/8 GET 200 sur pppmtl.com/www, /healthz sain, SHA runtime 14808285307fc0b8f71fc474b5dfe7b6c724db9f. Trois commits docs-only séparent ce SHA du main actuel; aucun delta applicatif, mais SHA Git complet distinct.

- Main non protégé; enforcement checks off. Ouvrir action de gouvernance admin pour branch protection + required CI.
- PR #79 OPEN/DRAFT/UNMERGED, 13 ahead / 14 behind, deux fichiers voice parser seulement, exact CI [48827100657](https://github.com/takatakca/pppmtl/actions/runs/48827100657) SUCCESS; non intégrée au parcours. PR #45 OPEN/DRAFT/UNMERGED, Po Poulet hors scope, 16 ahead / 0 behind doc-only, CI [48841595919](https://github.com/takatakca/pppmtl/actions/runs/48841595919) SUCCESS.
- Page locale Saint-Léonard indique « Online ordering unavailable here »; config locale désactivée (emptyOrdering/not-published). Uber Eats dépend de l'adresse; DoorDash 33598081 status non résolu. Le parcours /order global pointe NDG; ne pas le présenter comme checkout Saint-Léonard.
- Six preuves production restent à 0/6 : PostgreSQL/RLS/backup-restore, Clover order/payment, webhook HMAC+idempotence, refund sandbox, worker/outbox/print-once/recovery, SMTP delivery evidence.
- Google Drive DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false; aucune lecture/écriture/synchronisation faite. Prochaine action Workspace admin : réactiver connecteur, puis déposer note et read-back.

Détails/owners : [note PPP Saint-Léonard](agent-notes/2026-12-11-ppp-saint-leonard-recheck-1256.md).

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

## 11 décembre 2026 — OOEUF NDG après fusion de la PR #43 (NON FINALISÉ)

- PR #43 est fermée/fusionnée au merge commit `e286613cc65871e35b99a457d80560435e9ace7a`. La tête de PR `5f76b4bc41fe2c3e79d54767eb5242c39ac13e1e` a passé la CI `48814663760` SUCCESS 2/2; la CI post-fusion du merge commit `48815044660` est également SUCCESS 2/2.
- Le diff fusionné se limite aux notes d'audit et au test de garde. Le code main garde Uber Eats et DoorDash NDG à `live:false`; le test vérifie que ces deux liens ne se réactivent pas sans preuve.
- Le workflow de déploiement Coolify pour le merge commit a été SKIPPED (`48815203026`). Le SHA servi en production ne peut pas être déduit du CI.
- Les deux pages publiques OOEUF affichent toujours les trois CTA dans des crawls anciens (5 jours / 1 jour). GET `/healthz` sur apex et www inaccessible via le lecteur web et DNS inaccessible dans le conteneur : statut, corps et SHA LIVE INCONNUS.
- Uber Eats, page ouverte le 11 décembre : « Delivery unavailable » / « Too far to deliver » avant adresse précise; FAQ globale « delivery available ». Fiche donne H4B 2V5 et 16:30–03:15, contre H3X 2B6 / 16:00–03:00 dans PPP. Ne pas activer Uber sans code postal de test approuvé et confirmation du marchand. Clover 6280 reste JS-only au lecteur. DoorDash 34525477 était indiqué inactif au dernier contrôle officiel lisible du 10 décembre; lecture directe inaccessible aujourd'hui.
- Google Drive reste `DISABLED_BY_ADMIN / NOT_AVAILABLE`; aucune synchro Drive. Détail + prochaine action propriétaire : `docs/agent-notes/2026-12-11-ooeuf-ndg-live-audit.md`.
- Aucun achat, commande, paiement, remboursement, modification marchand, DNS, secret, déploiement manuel ou email. **Statut : NON FINALISÉ; certification LIVE bloquée sur preuve runtime et confirmation marchande.**
## 2026-12-11 10:25 HNE — OOEUF NDG : PR #43 réconciliée, certification LIVE BLOQUÉE

- HEAD main au contrôle : 569920ec1801d848e9746f8cebf3b4c1d3ff0599; CI 48800915992 SUCCESS avec les deux jobs qualité et PostgreSQL.
- Ancienne tête de PR #43 dc087b2 : 20 commits devant / 36 derrière main; CI exacte 48675947947 échoue à ESLint/Prettier dans src/config/brands.ts:474; le job PostgreSQL est vert. L'ancienne branche réactivait Uber Eats (live:true).
- Le code actuel sur main masque Uber Eats et DoorDash NDG (live:false pour les deux). La PR est réalignée par fusion historique à deux parents et reçoit un test de non-réactivation; attendre la CI exacte de la nouvelle tête avant intégration.
- Les pages PPP OOEUF consultées sont des crawls anciens (apex 5 jours, www 1 jour) et affichent encore les trois CTA. /healthz inaccessible via lecteur web et DNS échoue depuis le conteneur. SHA LIVE / statut HTTP : INCONNUS. Ne pas confondre crawl, CI vert et déploiement.
- Clover 6280 ne fournit qu'une coquille JavaScript au lecteur. Uber Eats est contradictoire (livraison déclarée indisponible vs disponible) et présente H4B 2V5 / 16:30–03:15, contrairement à H3X 2B6 / 16:00–03:00. DoorDash 34525477 était indiqué inactif le 10 décembre. Aucun parcours marchand validé.
- Workflows Coolify GitHub Actions observés sur main : SKIPPED; mode natif Coolify non consultable. Google Drive DISABLED_BY_ADMIN / NOT_AVAILABLE; GitHub seulement.
- Prochaines actions propriétaire / opérateur : (1) preuve autorisée et horodatée GET /healthz + SHA du runtime Coolify pour apex et www; (2) confirmer dans les portails officiels Clover 6280, Uber Eats NDG (adresse / heures / zone), DoorDash 34525477; (3) attendre CI exacte de la nouvelle PR; (4) administrateur réactive Drive.
- Aucun achat, commande, paiement, remboursement, modification marchand, DNS, secret, déploiement manuel ni email. **NON FINALISÉ.** Détail : docs/agent-notes/2026-12-11-ooeuf-ndg-live-audit.md.

## 2026-12-11 09:12 HNE — audit public actualisé (NON FINALISÉ)

- Public homepage/menu are reachable; current catalogue shows 173 items / 17 categories. `/order` renders a menu/cart shell with a $0.00 summary, not verified checkout. No order/payment was attempted.
- `/orders` stayed at “Loading orders…” in the current public read; `/track` presents order-channel choices but no receipt lookup was tested. Two operational branches are listed; Saint-Léonard explicitly says PPP online ordering is unavailable there.
- Rewards registration/points, online gift-card purchase and live offers remain inactive per their own public pages. Public review snippet is 4.0/21 with last sync 2026-08-09; refresh the data.
- `/healthz` status/body/served SHA are unknown: web reader inaccessible and audit container DNS failed. Neither is evidence of production outage. No LCP/INP/CLS/Lighthouse or real mobile/browser acceptance was captured.
- Footer subscription controls conflict with “email offers unavailable” messaging. Validate policy links, consent and forms.
- Detailed evidence and P0/P1/P2 actions: `docs/agent-notes/2026-12-11-ppp-public-live-audit.md`.
- Google Drive remains `DISABLED_BY_ADMIN / NOT_AVAILABLE`; no Drive write. No code/PR/deploy/merchant/payment/customer-data changes; no email.
- Status: **PUBLIC SITE ACCESSIBLE; RELEASE NOT CERTIFIED; NOT FINALIZED**.

## 2026-12-10 17:06 HNE — post-closeout branch refresh

- Main is documentation commit c41f3b257250dc171f62f7825281edb0353fcd23; its CI [48658614364](https://github.com/takatakca/pppmtl/actions/runs/48658614364) completed SUCCESS 2/2. Coolify fallback runs [48658663691](https://github.com/takatakca/pppmtl/actions/runs/48658663691) and [48658757354](https://github.com/takatakca/pppmtl/actions/runs/48658757354) were SKIPPED. No runtime SHA proof after application merge #49.
- Concurrent PR #47 (PPP Express/Voice) advanced to head 34f8d6edacb9bc451bbd23a8d4b09ee20cabe229. Compare with current main: 7 commits ahead / 1 behind; GitHub marks it dirty / not mergeable. Exact latest-head CI has no green run. Earlier green run 48657767135 belongs to an older head 16775b8649cc92d9c6caff333a7d2a275eddfd16 and is not reusable. Keep #47 draft; no merge or rebase. Browser/microphone/mobile acceptance remains unrun.
- Concurrent PR #50 is Pita Libanais branding/location data, not PPP public work. It was not modified or merged. Its observed CI run [48658541956](https://github.com/takatakca/pppmtl/actions/runs/48658541956) failed TypeScript; this separate brand change remains outside this PPP closeout.
- Other distinct-brand PRs #43 (OOEUF) and #45 (Po Poulet) remain untouched. Stale audit PRs #38/#40/#41 and old #36 remain open pending reconciliation. #39 is closed as superseded by merged #48.
- PPP status remains **SOURCE CHANGES + DOCUMENTATION CI GREEN; PRODUCTION LIVE SHA NOT VERIFIED; NOT FINALIZED**. Matt's exact next step remains an approved read-only Coolify view or authorized timestamped /healthz probe returning the served SHA, plus separate production/merchant evidence.

## 2026-12-10 17:03 HNE — PPP finalization checkpoint: source CI green, production/runtime certification BLOCKED

- Exact repository: takatakca/pppmtl; latest main code SHA before documentation update: 95d745676c1f4ca848fb54acae9f6403c6c91b47.
- Merged PRs: #42 0f21fe54, #44 240d64b, #46 80a4138, #48 256e200, #49 95d7456. Each PR head and resulting main CI passed 2/2. See the top of docs/AGENT_HANDOFF.md and the dated audit note.
- Public UX improvements delivered: working mobile navigation/product interactions; corrected public route/contact destinations; Career/Franchise CTAs no longer point to the restaurant line; per-location ordering channels and temporary/closed state labels; more Spanish ordering copy; corrected combo 6–8 copy; improved accessibility across five pages.
- Exact main CI 48657984133 SUCCESS 2/2 on 95d74567. Coolify Actions deployment 48658131376 SKIPPED. No post-merge runtime SHA proof for 95d74567; last direct /healthz proof was pre-merge 361439ca at 16:52 HNE. **Status: NOT FINALIZED / LIVE SHA unverified.**
- Public crawl currently shows 173 products / 17 categories, zero active offers, Rewards not yet earning/tracking, and no online gift-card purchase. The crawler still surfaces legacy demo/subscribe markup that conflicts with current source; this increases the need to prove actual served SHA.
- Competitor gap: Pizza Expresso (NDG) advertises permanent 2-for-1 pizza, free delivery in its service zone, a $5-off-$30 coupon and 30–45m advertised ETA. PPP should not copy these offers until Matt approves the economics; PPP currently has 0 deals published.
- Google Drive is not available here (DISABLED_BY_ADMIN / NOT_AVAILABLE); do not retry. GitHub canonical notes updated.
- Remaining P0: Matt-authorized read-only Coolify/HTTP runtime proof and production DB/Clover/webhook/backup/print/SMTP evidence. Remaining owner approvals: permanent corporate/careers/franchise contact; ON2GO/Contabo hosts and logos; Poutine Steak price mismatch; three bowls and 14 missing master rows; official product images. Rewards, scheduled/group orders, coupons, privacy/legal and consent certification remain open.
- PR #47 Express/Voice remains draft, 5 commits ahead / 2 behind main; no merge until reconciled and real voice/browser acceptance completed. Old PR #36 is stale. PR #39 is superseded/closed; #48 is merged. #43 (OOEUF) and #45 (Po Poulet) are distinct brands and were not touched.
- No production secret, payment/refund, merchant configuration, DNS, paid trial, customer data or external communication performed. No completion email sent.
- Status: **SOURCE CHANGES MERGED + CI GREEN; NOT 100% FINALIZED; POST-MERGE LIVE SHA UNVERIFIED.**

---

## 2026-12-10 16:47 HNE — PR #36 and downstream readiness (NOT FINALIZED)

- PR #36 remains OPEN / DRAFT / UNMERGED; head `31862cfecce7826e3205d14517d93f5964e6f54b`, base recorded as `1d368f1499d6cfc79580dfa879ba2acb037a6e18`; GitHub says `mergeable=false`.
- Main at audit start: `2784fba1d97b3f414d4cfaf4caff8c7e78ca9a98`. Main is 20 commits ahead of historical PR base; feature and main have diverged, PR is 20 commits behind current main. Do not merge/rebase without explicit history-safe reconciliation.
- Exact PR-head CI [48170817390](https://github.com/takatakca/pppmtl/actions/runs/48170817390) SUCCESS 2/2. TypeScript, lint, Nitro, 326 tests passed / 14 skipped; PostgreSQL ephemeral tenant isolation/payment/worker/durable-order checks passed. PPP Express tests 4/4; Voice 31/31. CI does not establish live browser/mobile behavior or production runtime.
- Express favorites are local browser state; TAKATAK customer backend disabled. Voice source has EN/FR/ES parsing and safe review but no certified browser/mic/mobile order E2E.
- Rewards remains inactive; LOY4LTY issue #5 and merchant/webhook/refund/terms gates open. Schedule has no PPP future-slot contract. Group has no durable tenant-scoped participant/invitation/payer model. R/H/G acceptance grids remain BLOCKED/NOT RUN.
- Consent/legal, coupons, production runtime SHA, DB backups/restore, webhook replay, print-once and real Clover payment/refund remain unverified.
- Drive remains `DISABLED_BY_ADMIN / NOT_AVAILABLE`; GitHub-only documentation updated. Audit note: `docs/agent-notes/2026-12-10-pr36-continuation-audit.md`.
- Status: EN COURS — NON FINALISÉ. No source changes, merge, deployment, payment/refund, merchant write, or completion email.

---

## 2026-12-09 20:16 HNE — Matt directive (c): ON2GO domain expansion blocked

Owner requests `pppmtl.com` be created in ON2GO and connected at zero cost to the existing PPP site, followed by the other restaurant-name `.on2go.ca` hosts, each with its own logo. The repo already has a multi-brand, brand-by-host architecture and per-host appearance/canonical SEO; this supports reuse of the existing codebase, not proof of the ON2GO configuration.

No ON2GO/Contabo/DNS/Coolify write access was available in this session. Google Drive connector remains `DISABLED_BY_ADMIN`; PPP Library search returned no note. Connected browser access required approval/login and was declined. Thus no live panel inspection, domain creation, DNS change, host attachment, TLS issuance, logo upload, copy, deployment or payment occurred. The domain inventory and full restaurant-host list remain unverified. Existing mail DNS must remain untouched. The previously documented Coolify target and `pppmtl.com` host mapping are historical, not current-state proof.

Latest observed CI: [48411590557](https://github.com/takatakca/pppmtl/actions/runs/48411590557) SUCCESS on `67914b0db2dca657aa38a17a419cb24396b231be`; Coolify deployment workflow for that SHA was SKIPPED. No LIVE production certification. Matt needs to provide authenticated ON2GO/Contabo management access and the exact list of restaurant-name hosts; each brand needs its confirmed official logo. No TERMINÉ email.

---

## 2026-12-09 — Pita Libanais status reconciliation

Pita Libanais is present as a brand on the shared PPPMTL platform: public route `https://www.pppmtl.com/marques/pitalibanais` was found in a current web crawl. This confirms indexed page/menu content, not direct browser checkout. Its source config has two menu rails, shared NDG/SL/Hochelaga kitchen entries, phone/email null, and all external DoorDash/Uber Eats links `live: false`. The standalone `pitalibanais.ca` is not verified as a purchased/hosted website; the recorded master company list says “à commander”. The connected mailbox `pitalibanais.ca@gmail.com` remains unconfirmed as this brand's account and was rejected in the 2026-10-30 TAKATAK email OTP test. No dedicated master fact sheet found in the recorded audit. Do not merge with Pi Pita or claim/create external accounts until Pierre/Matt confirms mailbox mapping and approves each action. ON2GO hours differ from source hours and require owner-approved correction; no external listing was changed. Google Drive is currently disabled by admin, so this audit is GitHub-only. ${noteLink}

---

# PPPMTL — project status

## 2026-12-05, 21:29 HE — Homepage Deals and Rewards LIVE (owner verified)

**Completed in production for this scope.** Owner Matt directly loaded `https://pppmtl.com/` at **21:29 HE (5 Dec 2026, Montréal)**, clicked **Deals** and **Rewards**, and confirmed both destinations rendered properly. Original navigation: Deals `#deals` (dead fragment) and Rewards `#rewards` (homepage-only fragment). Corrected routes: **`/offers`** and **`/rewards`**. Live browser titles: **Offers & Deals \| PPP Pizzeria NDG Montréal** and **PPP Rewards \| PPP Pizzeria Montréal**. The offers page shows **DEALS ON NOW — 0 ITEMS**, **No discounts are running right now**; the rewards page shows **REWARDS ARE ON THE WAY**, accurately explaining that no points accrue and sign-up is unavailable while TAKATAK-backed customer functionality remains off.

GitHub [PR #34](https://github.com/takatakca/pppmtl/pull/34) merged into `main` as **`2e8ec2dd45663026d841d942bc5481b43a4c31e7`**. CI on this merge SHA [47598229264](https://github.com/takatakca/pppmtl/actions/runs/47598229264) **SUCCESS**, with source changes for header desktop/mobile, footer, homepage CTAs and ticker, public Rewards page FR/EN/ES and targeted regression tests. Issue [#35](https://github.com/takatakca/pppmtl/issues/35) **closed completed** with the owner's timestamped browser proof.

**Evidence precision:** Successful live route and content checks are reported by the **owner**, not independently remeasured in this session. No exact runtime SHA from Coolify or `/healthz` was read here; `2e8ec2d` is the proven GitHub **merge** SHA. The functional navigation fix is shipped; merchant-paid order / signed webhook / refund / print-once / backup operational checks remain separate and are **not proven** by this release.


Historical baseline: 2026-10-15 · branch: `main` · [repository](https://github.com/takatakca/pppmtl)

## Current update — 2026-12-05 (supersedes historical October readiness lines)

- GitHub `main` started this pass at `1ce5e0d`, with successful CI `47589551658` after PR #32/#33 merges, no open PR/issues. The project Google Doc records a Codex live `/healthz` exact-SHA verification for `1ce5e0d` at 19:47 Montréal on Dec 5, plus successful guest/mobile checkout to total $19.49 (without placing an order). This session has not independently repeated the public health check.
- Current runtime **has conditional PostgreSQL persistence** through `src/lib/orders/database.server.ts` and `durable-orders.server.ts`, including Clover order/checkout session persistence. `order-store.server.ts` is now a process cache. Historical statements that the code offers *only* in-memory orders are obsolete. This is not proof the deployed Coolify environment has database connectivity, backups, verified merchant configuration, safe worker recovery or completed real payments/refunds.
- A new source-only receipt safety guard restricts unpaid Clover `paymentUrl` to genuine HTTPS Clover domains; commits `55c32b5`, `0e345fb`, `b548b0d`. BMO Interac payment requests remain separate. New CI run `47597321884` initially pending.
- Preserve the existing closed-account UX and MontrealHub app rollout. Reassess old P0 tickets and old status matrices as dated records, not current open-issue truth.

## Product identity and current implementation

- PPP Pizzeria Montreal and franchise storefronts share a TanStack Start / React 19 / TypeScript / Tailwind application.
- Main experience, category rails, cart, order customization, brand-by-host routing, SEO / sitemaps / llms.txt and multi-language copy already exist.
- Clover real-menu overlay with mapping, option pricing, real product photography, server-side pickup checkout, signed payment webhook handling and restaurant register/KDS title/print workflow exist in source code.
- Owner decision 2026-10-28: UrbanPiper integration retired in draft PR #23; modules and credential handling removed, legacy webhook 410. Non-Clover stores point to first-party TAKATAK Food Hub **as intent only**, no active order transport. Marketplace storefront links are preserved. See `docs/integrations/foodhub.md`; no production merge/deploy verified.
- Business facts from PR #4 were merged: NDG 16:00–03:00, Saint-Léonard 10:00–23:00, Hochelaga listed across brands with hours unpublished until confirmed.
- On 2026-10-14 the payment return screen was corrected not to treat `?paid=1` as proof of payment, order quantities/modifiers were hardened, and an authenticated operations/guest-receipt security seam was added.

## Readiness matrix

| Area | Source status | Production status |
|---|---|---|
| Brand storefronts and catalog | Implemented | DNS/live domains still to verify |
| Clover price mapping/checkout | Code present | Production secrets/real payment/refund not verified |
| Clover print and webhook | Code present | Durable replay tracking and retry missing |
| Orders and history | In-memory implementation | **Not production ready**; issue #6 |
| Admin/integrations | Temporary signed admin login and server guards | Requires env secrets and TAKATAK roles later; issue #5 |
| Guest receipts | Signed HttpOnly same-browser grants | Cross-device TAKATAK account backend unavailable |
| Tests/build | GitHub CI added, checks triggered | A green end-to-end result not yet established |
| Deployment | Opt-in Coolify workflow plus `/healthz` | No verified release or active target configuration |

## Security caveats

- **Do not enable paid production checkout** until durable orders, provider event deduplication and retry are implemented and tested. Current in-memory order state is insufficient for multi-worker restarts.
- Temporary admin login requires three separate server-side secrets: `PPP_ADMIN_ACCESS_TOKEN`, `PPP_ADMIN_SESSION_SECRET`, `PPP_ORDER_ACCESS_SECRET`; all at least 32 characters, not shared. This is not yet TAKATAK Auth.
- Customer phone number and user-controlled customerId do not authorize history. The current browser's signed grant determines which orders may be read or cancelled.
- A guest changing browsers, clearing cookies or returning after a restart may lose access to historical orders; Clover is the authoritative payment source.

## Open issues

- [#5 Authentication, authorization and tenant isolation](https://github.com/takatakca/pppmtl/issues/5)
- [#6 Durable order and Clover webhook pipeline](https://github.com/takatakca/pppmtl/issues/6)

See [TASK_QUEUE.md](TASK_QUEUE.md), [AGENT_HANDOFF.md](AGENT_HANDOFF.md), [DEPLOYMENT.md](DEPLOYMENT.md), and [DECISIONS.md](DECISIONS.md).

## 2026-10-15 safety changes

- Formatter bot successfully committed the previous Prettier cleanup as `2de37b9`. Subsequent GitHub Actions jobs on October 15 have failed before publishing runner steps/logs; follow [#7](https://github.com/takatakca/pppmtl/issues/7). **No full green CI is confirmed** for newer commits.
- Real Clover Hosted Checkout is **disabled for production Clover payments in every Node environment while the order store remains in memory**. Clover sandbox/test routes remain available only with webhook verification credentials. This blocks charging customers until #6 is actually implemented.
- Clover price validation now rejects fractional, NaN, infinite, zero and >50 quantities. Guest checkout discards unverified browser-claimed TAKATAK/customer identity IDs.
- Reviewed `takatakca/takatak-v1` auth source; its current internal identity endpoints use an unrelated 1LV-specific integration credential. Do **not** reuse it for PPPMTL. See [IDENTITY_INTEGRATION.md](IDENTITY_INTEGRATION.md).

## 2026-10-15 continuation — webhook, DB and delivery safety

- Clover Hosted Checkout now rejects signed events whose merchant ID does not match this site's merchant or whose type is not PAYMENT. On recoverable Clover REST lookup/title failures or unexpected processing exceptions, the process-local claim is released and HTTP 503/Retry-After is returned. A print failure is flagged for operator review rather than declared successful fulfilment. These are safety improvements, **not durable exactly-once guarantees** (#6 remains open).
- A production Clover payment cannot be enabled with the current in-memory store by changing `NODE_ENV`. `CLOVER_ENV=production` remains blocked until durable storage exists.
- PostgreSQL schema now uses same-tenant composite foreign keys for outbox/events, forces RLS for table owners and has a rollback-only isolation probe at `db/tests/tenant-isolation.sql`. Neither the schema migration nor the probe has been executed against a real PostgreSQL instance.
- CI has an additional ephemeral PostgreSQL 16 job. Latest verified GitHub CI run `38792224759` failed on two jobs with `runner_id=0` and `steps=[]`; no executable build/test result is available. Track issue #7.
- Optional Coolify workflow now polls the deployment's official API until `finished`, compares its actual commit with the green CI SHA and checks HTTPS `/healthz`. Deployment configuration remains disabled/unverified.

## Late-session hardening (2026-10-15)

- Clover integration mocks explicitly use `CLOVER_ENV=sandbox`; production quotations and payments now fail closed when live Clover inventory cannot be fetched. Production readiness also requires a Clover REST token and durable order storage (still absent).
- `db/migrations/0002_ppp_atomic_payments.sql` adds secure tenant-scoped, idempotent order-creation and verified-webhook/payment-to-title-outbox SQL operations; `db/tests/atomic-payments.sql` tests them. **Neither is applied or proven by a working PostgreSQL runner yet.** The backend still uses the in-memory order store.
- Public Clover webhook bodies are now capped at 128 KiB before signature verification; streaming/body-length regression tests committed.
- The production-payment lockout remains active; this is a security improvement, **not** a successful payment, fully durable implementation or live deployment.

## 2026-10-16 — SQL repair and transactional adapter progress

- Discovered that `db/migrations/0002_ppp_atomic_payments.sql` had an **invalid, truncated payment-digest expression and duplicated trailing SQL after its first COMMIT**. Repaired the migration in commit `3eba0bbb1`. Earlier claims that 0002 was ready to apply are superseded; the corrected SQL still requires a real PostgreSQL staging run.
- Added a dependency-free structural migration preflight (`scripts/check-sql-migrations.mjs`), five negative/positive `node:test` fixtures, and an extra PostgreSQL CI step. A local reproduction of the preflight tests passed 5/5; inspected both migrations' actual GitHub contents and saw one BEGIN/COMMIT pair and balanced function delimiters. **No live PostgreSQL syntax/execution proof.**
- Added `src/lib/orders/postgres-transactions.server.ts`: parameterized transaction-local tenant context, rollback/release safety, atomic create-order SQL function call, durable Clover checkout-session association, and recorded-payment SQL function call. Added mocked database transaction/identity/redirect tests. **These functions are not yet wired into the existing synchronous in-memory order path or any real database pool**; `ordersPersistAcrossRestarts=false` and Clover live payment guard remain unchanged.
- GitHub Actions job provisioning issue #7 remains open; neither the app build nor the PostgreSQL test suite is confirmed green on this source.

## 2026-10-16 — fulfillment worker and webhook safeguards (source-only)

- Updated PostgreSQL migration `0002_ppp_atomic_payments.sql` to **reject reused idempotency keys** when immutable checkout intent differs (location, provider, customer reference, items, customer, order type, address or notes). `db/tests/atomic-payments.sql` now checks changed cart and changed location rejection.
- The production Clover webhook refuses to reconcile/retitle/print when the active order store is still in memory: a valid signed payment event receives retryable HTTP 503. Sandbox webhook tests remain explicit; a new regression test covers this production block.
- Added `0003_ppp_fulfillment_leases.sql` and `db/tests/fulfillment-leases.sql`: RLS-scoped `claim_due_fulfillment` leases with per-claim UUID fencing tokens, `finish_fulfillment` with controlled title retry and print-after-title, and `quarantine_expired_prints` to require operator review for ambiguous physical prints. SQL is wired to the PostgreSQL CI job, but **has not run on a real database**.
- `src/lib/orders/postgres-transactions.server.ts` now includes typed, injected-pool claim/complete/quarantine primitives with unit tests. These are **not** a running worker, real provider integration or live payment backend.
- Structural source readback: migrations 0001/0002/0003 each have one top-level BEGIN/COMMIT and balanced function delimiters. GitHub Actions continues to fail without an allocated runner; no successful build, real SQL probe, production payment, or deployment is attested.

### 2026-10-16 — provider-aware worker source added

`src/lib/orders/clover-fulfillment-worker.server.ts` now implements **one opt-in batch** of paid-order/reconciliation work using the injected PostgreSQL pool: it reads the tenant-scoped PAID Clover order, verifies session and payment ID against the durable outbox, reads Clover provider state before touching a title/print, titles when necessary, skips already-printed orders and quarantines uncertain print outcomes. `src/lib/orders/__tests__/clover-fulfillment-worker.test.ts` adds mocked tests for title already present, incorrect payment association, already printed, uncertain print and expired-print counts. This source does **not** register a scheduler, live endpoint, verified TAKATAK tenant resolver or database connection; it has NOT executed on a GitHub runner or been deployed.

## 2026-10-28 — Mobile menu, Clover modifiers and project-history handoff

- Two simultaneous 28 Oct GitHub agents detected; preserved their commits rather than repeating edits: `b927e59f8` fixes category-chip scroll/jump/sticky rail; `b88ec0f62` fixes required-choice modal scroll; `747cb837c` reduces staggered mobile grid lag; `a9389f835` orders real Clover groups (base choice, sauce, garnish, beverage, trio, combo, extras); `c88097721` adds tests. All must be verified against a deployed exact SHA and real mobile interactions.
- CI has **assigned GitHub-hosted runners**. Run `40364935041` successfully built Nitro and typechecked, then stopped on 25 Prettier errors; PostgreSQL preflight failed one malformed Node fixture (4/5 pass). Fixed the fixture and moved its Node-only test out of Vitest discovery in commits `004e9c9`, `e1d64aa`, `9702122`; complete green CI still not proved.
- Historical evidence from 26 Oct: `48c00a4` hydration fix was verified deployed to native Coolify on Contabo vps2. A newer live SHA was **not** verified during this audit. A public HTTP check from this environment could not access `/menu` or `/healthz`.
- Google Drive PPP project handoff now at https://docs.google.com/document/d/1M9aEd9S-IN-oH_ZcMB5i5cCFgd5Q2CFCXzACnQxP83k/edit and detailed GitHub note at [docs/agent-notes/2026-10-28-menu-clover-audit.md](agent-notes/2026-10-28-menu-clover-audit.md). Preserve owner-approved completed yellow Canva exports (issue #18) and the prepared-but-not-injected Clover secrets.

## 2026-10-28 — Verification update: full CI green after menu and Clover changes

- **GitHub Actions [40639386985](https://github.com/takatakca/pppmtl/actions/runs/40639386985) finished SUCCESS on commit `23043b539acdea63385d56bb3da6d31b2959c96e`.** The quality job passed Bun install, Nitro Node build, TypeScript, ESLint/Prettier and the complete configured application test suite. The database job passed migration structural preflight, PostgreSQL 16 migrations 0001–0003, limited-role tenant isolation, atomic payment and fulfillment-leasing SQL probes.
- The last SQL blocker was malformed `DO $` / `$;` in `db/tests/atomic-payments.sql`, repaired at `23043b5`; the preceding Node fixture missing `$$` was repaired at `74e1767`. Targeted source Prettier run `40639106678` successfully committed `783fe3e`.
- Green CI **does not prove interactive mobile behavior, a new live Coolify release, connected Clover merchant credentials or real transactions**. Source-only runtime and payment release gates #5/#6 remain in place; keep testing on the verified deployed SHA before reporting customer-visible success.

## 2026-10-28 — Second pass: menu-to-cart integrity (verified source)

- Advanced the owner-requested menu QA beyond scroll/visual work: `checkSelections` now rejects malformed JSON modifier values without throwing, and `canAddCartLine` gates the cart with current Clover required groups, availability, selected store and 1–50 safe integer quantity. Restored carts and reorders are checked/re-priced; reorder no longer mutates the live React state array. Mobile item dialogs reset to the first product choice on product swap and contain scrolling; cart has Escape and 50-unit limit.
- Additional tests exercise genuine PPP pita modifier requirements and malformed/null selections. Static snapshot check covered **175 items and 218 Clover groups**, finding zero missing references or groups whose available choices fell short of the required minimum.
- **CI proof:** GitHub Actions [40644711329](https://github.com/takatakca/pppmtl/actions/runs/40644711329) = SUCCESS on source SHA `3a584d6d8664d8621274618d04aa1367a3ffedef` (Node build, TS, lint, Vitest, PostgreSQL 16 migrations/tenant/payment/worker probes).
- **Not proven:** actual live Coolify SHA, mobile touch behavior, live Clover merchant/API, production DB/TAKATAK auth and paid checkout. Previous fail-closed payment gate remains. Full dated audit: [cart reliability notes](agent-notes/2026-10-28-cart-reliability-audit.md).

### 2026-10-28 — Runtime checkout API guard completed

Additional safe-request validation in `src/lib/orders/order-service.ts` and `src/lib/orders/orders.functions.ts` prevents malformed, null or oversized incoming browser checkout JSON from being dereferenced or reaching `createOrder` before server checks. Tests cover missing customer, wrong field types, invalid lines and >100 lines. **GitHub CI [40645275982](https://github.com/takatakca/pppmtl/actions/runs/40645275982) succeeded on code SHA `db58af73e7c1c42d3d261772195eb28de918a5c9`**, including all configured application tests and PostgreSQL 16 probes. This is not proof of an Oct 28 live Coolify rollout or paid Clover checkout; production prerequisites remain pending. See [full technical audit](agent-notes/2026-10-28-cart-reliability-audit.md).

## 2026-10-28 — Saved-cart recovery and modal keyboard reliability (third pass)

- Browser restoration now uses `reconcileSavedCart` to revalidate/prune/reprice historical cart lines against current Clover snapshot; instead of silently removing obsolete items or choices, the UI displays a dismissible English/French/Spanish notice with removal/update counts and a Review cart action. Valid Clover choices are preserved.
- `src/lib/use-dialog-keyboard.ts` supplies Tab/Shift-Tab focus containment, Escape close and previous-focus restoration for item customizer and cart; related-item swaps no longer rerun dialog focus restoration. Confirm interactions on real mobile/browser devices separately.
- Regression tests cover real pita choices, changed prices/options, invalid stores/items/quantities and malformed saved JSON. **GitHub CI [40646740316](https://github.com/takatakca/pppmtl/actions/runs/40646740316) SUCCESS for source SHA `297c0f9e2d4a657228638f90d7a0f5c5546acdd3`**, full app and PostgreSQL 16/RLS/payment/worker tests.
- No verified live Coolify image revision, device QA, production persistent orders, live Clover provider credential/merchant or production paid transaction. Existing payment safety gate remains intact. [Technical note](agent-notes/2026-10-28-cart-reliability-audit.md).

## 2026-10-28 — Evening release safety audit and inventory isolation

- **Source security fix:** `src/lib/orders/order-service.ts` now rejects sold-out items and products not offered by the requested restaurant before order creation. Previous negative availability check was built from an already filtered `getItems(locationId)` map and could miss invalid items. Clover delivery is refused at the server validation boundary (pickup only), before creating an order.
- Incoming checkout fields/choice counts are bounded by length as defense against malformed or oversized JSON. New regression tests cover merchant-sold-out item, wrong-store item, delivery rejection before creation, and oversized input; existing forged webhook tests preserved.
- **CI proof:** [40648225513](https://github.com/takatakca/pppmtl/actions/runs/40648225513) SUCCESS at source commit `eff248a211680e96b0879e455bdadc219e963202` (Nitro build/TypeScript/lint/tests and PostgreSQL 16 RLS/payment/worker). Additional admin auth guard commits `77555eb`, `8ce7481`, `2ea9781`, `28fbf21` reject malformed/oversized administrator credential payloads, with tests; check latest CI before claiming those commits individually verified.
- **Release decision:** site/UI source can be submitted to the already-authorized Coolify auto-deploy path only after verifying actual production SHA/health and mobile smoke; **paid checkout NO-GO** while in-process orders, unverified DB/merchant credentials and missing TAKATAK tenant scope remain. Read [evening release gate](agent-notes/2026-10-28-release-security-gate.md).

## 2026-10-28 — New guest order input/security CI proof

The guest read/list/cancel functions now refuse malformed/oversized runtime JSON before field access and only allow signed HttpOnly receipt grants as before. Oversized guest receipt/admin cookies fail verification early, with tests for valid and invalid cookies. Exact source CI 40740449073 on df190758e and 40740927778 on 762972778 both SUCCESS, with application and PostgreSQL 16 jobs green. Latest known pre-change main 82a1feb7 had CI 40660324160 green. Not a verified Coolify deployment; live payment remains blocked by in-memory storage and #5/#6/#13.

## 2026-12-09 — Pita Libanais facts reconciled; launch still blocked

Canonical master v3 resolves the phone distinction: agency +1 514-825-2825; restaurants +1 450-999-4999. Pita page uses the restaurant line. NDG postal H3X 2B6 and hours 16:00–03:00; Saint-Léonard H1S 1M4 and 11:00–23:00. Hochelaga address 3583 Rue Sainte-Catherine E, H1W 2E6 remains listed for Pita; its hours are unapproved. PPP Pizzeria's temporarily_closed status at that same address is not Pita's lifecycle status. Pita DoorDash IDs found historically (NDG 28719391; Hochelaga 33596955), not current live-order proof. Public Order online CTA destination inaccessible; all source-config external Pita links stay live:false. No code changes justified; source SHA 1d368f... CI 47857159501 green; docs-only main HEAD 6f61023.... No Pita PR; unrelated draft PR #36 open. Drive disabled by admin; live merchant portals, Hochelaga confirmation, Coolify runtime SHA and guest checkout remain blockers. Details: docs/agent-notes/2026-12-09-pita-libanais-resolution-pass.md.

---

## 2026-12-09 16:40 ET — CI green; production still not certified

CI run 48317964794 on fbb0a7fa43a2701d5bc5981ae3d7193aa021e4c5 completed SUCCESS: app build/typecheck/lint/tests and PostgreSQL schema/tenant-isolation/durable-order probes all passed. Latest public crawl (4 days old) still shows Pita Libanais at all three locations, phone (450) 999-4999, NDG 16:00–03:00, SL 11:00–23:00, Hochelaga call for hours, and Order online CTA. Direct page open failed; this is crawl evidence, not live interaction or checkout proof. Drive remains administrator-disabled. Merchant portal, CTA target, guest checkout and Coolify runtime SHA remain unverified; no deployment or paid action. Full note: agent-notes/2026-12-09-pita-libanais-ci-page-recheck.md.

---
## 2026-12-11 11:28 HNE — PPP NDG release and operational status

**Status: application LIVE on both hosts; project NOT FINALISÉ.** Main `c08378f63fd8b76f48650ed127d0b6c55e7a9c6d`; exact main CI [48819795621](https://github.com/takatakca/pppmtl/actions/runs/48819795621) SUCCESS 2/2. Latest GET-only public run [48720289924 attempt 9](https://github.com/takatakca/pppmtl/actions/runs/48720289924): apex and www both return status=ok and exact current main SHA; all eight GET endpoint checks HTTP 200. Anonymous Chromium /orders [48806879435 attempt 2](https://github.com/takatakca/pppmtl/actions/runs/48806879435) resolves after hydration to anonymous No orders state; does not certify private customer receipts. Fallback deploy [48824945517](https://github.com/takatakca/pppmtl/actions/runs/48824945517) SKIPPED; native Coolify logs remain unavailable.

CI and PR #67/#74 code fixes are merged. PR #78 (voice intent parser) is OPEN/DRAFT, exact CI 48825025958 SUCCESS 2/2, but parser remains isolated and not wired to the ordering UI; retain draft pending review UI, language and physical microphone/device/accessibility acceptance. PR #57 closed without merge as superseded; old PR #71 closed without merge because its docs checkpoint diverged and has been superseded. Separate PR #45 is outside PPP NDG.

Production operational evidence remains **0/6**: (1) production DB migrations/RLS/limited role and backup/restore, (2) durable Clover order/payment, (3) signed webhook and durable replay, (4) refund, (5) physical print-once/recovery, (6) SMTP receipt delivery. Tests use isolated CI PostgreSQL. See current audit note `docs/agent-notes/2026-12-11-ppp-finalization-current-checkpoint.md` and issue #37. Operator must provide redacted read-only Coolify/DB evidence for resource `r13hz1mmbi4eeoc6ssxbvxnv`; Matt must approve price/photo/hour/channel discrepancies; customer receipt test must use an existing signed browser cookie. Drive remains DISABLED_BY_ADMIN; no sync.


## 11 décembre 2026, 11 h 30 HNE — OOEUF NDG : état actuel

PR #43 est fusionnée. HEAD main `cf2880100b03c502bc53d6a2dc852ab9ee004941`; CI exact [48825709412](https://github.com/takatakca/pppmtl/actions/runs/48825709412) SUCCESS 2/2. Deploy Coolify [48825788960](https://github.com/takatakca/pppmtl/actions/runs/48825788960) SKIPPED. Le runtime public a été prouvé en GET-only à SHA `c08378f...` sur apex et www (8/8 HTTP 200), et le compare c083→cf288 ne contient que six fichiers docs; le SHA complet n'est pas strictement égal au HEAD. Le log indique `equals_target=False` face au `target_main` de cette exécution; ne pas décrire ce test comme une égalité exacte avec main.

Pour OOEUF, source + test maintiennent Uber Eats et DoorDash NDG à `live:false`. Les snapshots de page publique de 2–5 jours montrent encore les CTA, sans preuve de HTML actuel; Clover 6280 est JavaScript-only pour le lecteur; Uber Eats affiche livraison indisponible/too far et H4B 2V5 + 16:30–03:15 (en conflit avec H3X 2B6 + 16:00–03:00 PPP); DoorDash 34525477 indique « OOeuf is not active ». Statut OOEUF **NON FINALISÉ**. Les actions exactes sont consignées dans `docs/agent-notes/2026-12-11-ooeuf-ndg-live-audit.md` (preuve GET route OOEUF + Coolify read-only par opérateur; confirmation Clover/Uber/DD par opérateur marchand; réactivation Drive par administrateur). Drive demeure `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`, non synchronisé.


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


## 11 décembre 2026 — OOEUF NDG : revalidation 12:50 HNE

Statut **NON FINALISÉ**. Main 19db9634640fc46c8e32ca1d9c67794403c487ea; CI exact [48839963330](https://github.com/takatakca/pppmtl/actions/runs/48839963330) SUCCESS 2/2; Coolify [48840091867](https://github.com/takatakca/pppmtl/actions/runs/48840091867) SKIPPED. PR #43 OOEUF est fusionnée; seuls #79 (voix PPP) et #45 (Po Poulet) restent ouverts en brouillon. GET-only [48720289924 tentative 16](https://github.com/takatakca/pppmtl/actions/runs/48720289924/attempts/16) : 8/8 GET HTTP 200; SHA servi 14808285307fc0b8f71fc474b5dfe7b6c724db9f; écart au HEAD actuel de deux commits documentaires seulement (aucun code applicatif différent), mais SHA complet différent et aucun déploiement nouveau prouvé.

La fiche OOEUF n'a que Clover dans son CTA principal; les liens du footer global conduisent à PPP Pizzeria. Clover reste non vérifiable au lecteur; Uber Eats présente divergences H4B 2V5 / 16:30–03:15 / Big Matt 12 $ vs fiche OOEUF H3X 2B6 / 16:00–03:00 / 10 $; DoorDash direct inaccessible au contrôle du jour. Les deux marketplaces restent masquées dans source + test. Référence complète, preuves et actions owner/marchand/Coolify dans [la note d'audit OOEUF](https://github.com/takatakca/pppmtl/blob/main/docs/agent-notes/2026-12-11-ooeuf-ndg-live-audit.md).

Google Drive : DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false; **aucune synchro faite**. Bloqueurs : décision owner sur le footer; confirmations Matt/opérateur Clover/Uber/DoorDash; snapshot GET-only + état du resource Coolify; activation Drive par administrateur puis write/read-back.


## 11 décembre 2026 — OOEUF NDG, revalidation publique 13:05 HNE

Main `976877943c6b3067be7f893d557c97e97eb97481`; CI exacte [48843409990](https://github.com/takatakca/pppmtl/actions/runs/48843409990) SUCCESS 2/2; Coolify [48843547365](https://github.com/takatakca/pppmtl/actions/runs/48843547365) SKIPPED. PR #43 OOEUF fusionnée; #79 (voice parser PPP) et #45 (Po Poulet) DRAFT, sans PR OOEUF active.

Preuve anonyme GET-only [48720289924 tentative 17](https://github.com/takatakca/pppmtl/actions/runs/48720289924/attempts/17) : 8/8 HTTP 200 sur apex et www; SHA servi exact `69cc43609cc97f019706b49404b9c4889fc614f0`. Compare vers main : 4 commits / 7 fichiers docs-only; aucun diff applicatif, mais SHA complet antérieur au HEAD et déploiement Coolify toujours non prouvé.

Fiche OOEUF : CTA principal Clover seulement; Big Matt 10 $, H3X 2B6, 16:00–03:00. Déjeuners (10 références) téléphone seulement. Footer PPP Direct/UE/DD/Skip dirige vers PPP Pizzeria. Clover non vérifiable au lecteur. Uber OOEUFS EXPRESS affiche H4B 2V5, 16:30–03:15, Big Matt 12 $, catalogue multi-catégories, « Delivery unavailable »; Uber PPP Pizzeria au même numéro civique H4B affiche 16:00–03:00. DoorDash 34525477 inaccessible; une autre fiche 27870472 est trouvée mais adresse absente, heures 11:00–22:40 et catalogue PPP élargi; ne pas substituer l'ID. Source et test maintiennent les marketplaces `live:false`.

Drive reste `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`; aucune synchronisation. Le détail, les preuves et les prochaines actions exactes sont dans [la note audit OOEUF](https://github.com/takatakca/pppmtl/blob/main/docs/agent-notes/2026-12-11-ooeuf-ndg-live-audit.md).


## OOEUF NDG — reprise, 11 décembre 2026, 13:31 HNE

Main `f15dc59063b9bf12186043fa25616a45ead8238e`; CI [48848193724](https://github.com/takatakca/pppmtl/actions/runs/48848193724) SUCCESS 2/2; déploiement [48848458043](https://github.com/takatakca/pppmtl/actions/runs/48848458043) SKIPPED. PR #43 OOEUF fusionnée; #79 et #45 restent DRAFT hors périmètre. Preuve publique attempt20 : 8/8 GET HTTP200, mais apex sert `b8641ade...` et www sert `08270cf...`; compare vers main : trois ou deux commits, seulement deux chemins docs/worklog. Code applicatif identique, SHA de domaine différent; la sonde déclare quand même PROBE_VALID=True. Exiger parité des deux domaines et SHA exact approuvé. La page OOEUF reste CTA Clover; footer global mène aux canaux PPP Pizzeria; déjeuner 10 plats téléphone. Uber info confirme l'UUID configuré mais menu/adresse/heures/prix encore divergents. DoorDash 34525477 non accessible; 27870472 reste une fiche non attribuée à NDG. Source/test gardent live:false. Drive DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false, aucune sync. Décisions owner, confirmations marchand, snapshot Coolify + GET de /marques/ooeuf, branch protection admin requis; détail dans [note d'audit OOEUF](https://github.com/takatakca/pppmtl/blob/main/docs/agent-notes/2026-12-11-ooeuf-ndg-live-audit.md).


## OOEUF NDG — 11 décembre 2026, 13:45 HNE

Main `ba114fe2a96bc693c7dd4dc7c587f814301ee7b9`; CI [48849900422](https://github.com/takatakca/pppmtl/actions/runs/48849900422) SUCCESS 2/2; Coolify [48850829677](https://github.com/takatakca/pppmtl/actions/runs/48850829677) SKIPPED. PR #80 fix probe OPEN/DRAFT/UNMERGED, head 46f41cc; CI [48850679122](https://github.com/takatakca/pppmtl/actions/runs/48850679122) SUCCESS 2/2. Strict probe [48850679234](https://github.com/takatakca/pppmtl/actions/runs/48850679234): expected main resolved read-only; apex+www health serve exact same ba114fe; 10/10 GET200 including /marques/ooeuf; OOEUF/Big Matt/Clover markers true; host SHA parity and expected main match true, no failures. Prior attempt20 split no longer observed. Probe correction remains in PR #80, not merged. Owner footer/breakfast decision, merchant Clover/Uber/DD confirmations, Coolify native snapshot, Drive admin enablement and GitHub branch protection remain open. Drive DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false; no sync. Status NON FINALISÉ.


## OOEUF NDG — 11 décembre 2026, 17:50 HNE : main courant et preuve LIVE revalidés

Main `3dd745f3b813800a3e23fa98725b2e976d339e6d` (PR #81 produit traiteur hors OOEUF incluse), CI [48881065739](https://github.com/takatakca/pppmtl/actions/runs/48881065739) SUCCESS 2/2; Coolify [48881201732](https://github.com/takatakca/pppmtl/actions/runs/48881201732) et [48892628519](https://github.com/takatakca/pppmtl/actions/runs/48892628519) SKIPPED. Strict probe [48892512200](https://github.com/takatakca/pppmtl/actions/runs/48892512200), depuis PR #82 sur current main, SUCCESS : apex et www servent exact SHA 3dd745f; 10/10 GET200 incluant OOEUF, markers OOEUF/Big Matt/Clover vrais, no failures. CI PR #82 [48892512207](https://github.com/takatakca/pppmtl/actions/runs/48892512207) SUCCESS 2/2. PR #82 reste DRAFT/UNMERGED; ancienne PR #80 fermée sans fusion comme superseded. PR #43 OOEUF merged; #79/#45 drafts hors périmètre.

Fiche OOEUF : Clover seul CTA principal, Big Matt 10 $, H3X/16–03, 10 déjeuners téléphone. Footer global mène à PPP Pizzeria. Uber store UUID correspond au store public mais H4B/16:30–03:15/Big Matt 12 $/menu large; DoorDash 34525477 inaccessible et 27870472 non identifié NDG. Les deux liens restent live:false. Clover page JS-only.

Drive DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false, aucune synchronisation. Blocages : owner tranche footer + déjeuner; Matt confirme Clover/Uber/DD, adresse/heures/prix/menu/modalité; Coolify fournit snapshot read-only; Workspace réactive Drive et lecture-retour; GitHub admin vérifie protection main. [Audit détaillé](https://github.com/takatakca/pppmtl/blob/main/docs/agent-notes/2026-12-11-ooeuf-ndg-live-audit.md).
