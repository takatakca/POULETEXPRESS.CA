## PPP — Angle D P0 decision queue — 14 décembre 2026

- [x] Re-read canonical GitHub notes before evidence collection; confirmed main `9f1b6d5c046d6e56387f2a853897f3706c01b54a`.
- [x] Verify PR #97/#98/#99/#85 heads, exact check-runs and compare to current main; all remain OPEN/DRAFT/UNMERGED, details in angle-D audit note.
- [x] Recheck issue #37 and latest operator evidence: open, 276 comments; runtime f370 still reported on apex/www at 13:26 HNE.
- [x] Public GET-only evidence: #105 36/36 HTTP200 but exact SHA mismatch and deep fields absent; #98 attempt3 browser 48/48 and mobile catalog 173/Noël not orderable; public /menu still displays 174 and Noël $434.88 Add.
- [ ] **Matt:** authorize/confirm whether `9f1b6d5c046d6e56387f2a853897f3706c01b54a` is the release target; decide how Noel should appear in the public SSR menu while non-orderable; approve privacy/legal content #85 and OIDC owner parameters #99 before any merge.
- [ ] **Coolify operator:** redacted read-only snapshot of resource `r13hz1mmbi4eeoc6ssxbvxnv`: domain/branch, completed deployment, active commit/image/digest, events/logs, readiness and rollback. Confirm native release path. Do not activate Actions fallback in parallel.
- [ ] After proof of authorized release promotion, run one existing GET-only SHA/deep-health check against both hosts. Then obtain the six production attestations: PostgreSQL backup/restore; durable Clover order/payment reconciliation; signed webhook replay/idempotence; authorized refund; physical print exactly-once/recovery; SMTP delivery. Current count 0/6.
- [ ] Workspace admin restore Drive connector; current status DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false; no Drive sync claimed.
- [ ] GitHub admin restore main branch protection (currently protected=false).

No deployment, restart, DNS, merchant write, order, checkout, payment, refund, email or secret action is authorized by this checklist.
See `docs/agent-notes/2026-12-14-ppp-angle-d-independent-readonly-recheck.md`.

## OOEUF NDG — file P0 14 décembre 2026 — 02 h 04 HNE

- [x] HEAD de base `6e57d7bc9731f784998944eaf94e1c7755927d3f`; CI 49231981981 PENDING au contrôle; deploy 49231987515 SKIPPED.
- [x] PR #43 CLOSED/MERGED (`e286613cc65871e35b99a457d80560435e9ace7a`); Uber/DD OOEUF toujours `live:false`, DoorDash 34525477 indique non actif.
- [x] Comparaison source : `ooeuf.ca` et `www.ooeuf.ca` sont mappés à la même marque par `resolveBrandId` (www retiré).
- [x] Crawl apex 14 déc : 193 articles/17 catégories, NDG+SL, heures 11–23, pages « Bin Molle & Bin Dure », Rewards/carte-cadeau inactifs, aperçu démo.
- [x] Crawl www (3 jours) : site déjeuner Montréal-Nord+SL, 6241 boul. Léger H1G 6K8 + 5839 Jean-Talon E H1S 1M4, 514-458-4587/WhatsApp 450-999-4999; aucun Somerled/NDG listé.
- [x] Source main : OOEUF = 6280 Somerled H3X 2B6, 16–03, deux rails marque + dix extras déjeuner téléphone; `/order` et registry locations restent PPP NDG. Divergence publique/source/mapping non résolue.
- [ ] **Matt / owner** : décider quelle vitrine et quels points de vente constituent la marque OOEUF officielle (NDG/Somerled vs Montréal-Nord/Léger + SL), identité des pages, heures, menu et prix.
- [ ] **Opérateur** : mapping apex/www, app Coolify, image/digest/SHA actif, readiness/logs expurgés read-only, ou GET `/healthz` autorisé horodaté sur les deux hôtes avec code/corps/SHA.
- [ ] **Matt / Clover** : confirmer store 6280, menu/modificateurs, prix Big Matt et propriétaire du compte.
- [ ] **Matt / Uber/DD** : confirmer UUID, stores et disponibilité; DoorDash 34525477 actuellement explicitement inactif, garder `live:false`. Pas d'adresse personnelle, de panier ni de commande.
- [ ] **Workspace admin** : réactiver Drive (`DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`), mettre à jour et relire le journal existant.
- [ ] **GitHub admin** : examiner `main protected=false`, rulesets `[]`.
- [ ] Pas de correction code ni déploiement avant résolution owner + preuve opérateur; aucun DNS, secret, marchand, paiement, commande, courriel ou reset.

Maintenir **NON FINALISÉ**.


---
## OOEUF NDG — tâches P0 ouvertes (13 décembre 2026, 16 h 07 HNE)

- [x] Relecture des notes GitHub OOEUF et état `main` `9fc3c431329a32bbfb22d5232d475dbf0188150f`.
- [x] CI main [49070587513](https://github.com/takatakca/pppmtl/actions/runs/49070587513) SUCCESS 2/2.
- [x] Nouvelle sonde publique [48892512200 attempt 31 / job 151239191942](https://github.com/takatakca/pppmtl/actions/runs/48892512200/job/151239191942) : 10/10 GET 200, parité apex/www, runtime `ae555f10`; deux échecs SHA seulement car main `9fc3c431` est 2 commits docs-only plus loin.
- [x] Confirmer que l'UUID Uber Eats et DoorDash `34525477` restent `live:false`, gardés par test.
- [ ] **Owner PPP/UX** : trancher le footer Order partagé et l'état téléphonique des dix déjeuners.
- [ ] **Matt / Clover** : confirmer le rattachement du store 6280 à OOEUF NDG, menu et modificateurs en lecture seule.
- [ ] **Matt / Uber Eats** : confirmer le vrai rattachement du UUID OOEUF, adresse canonique, heures, prix Big Matt, catalogue et pickup/delivery; ne pas entrer d'adresse personnelle.
- [ ] **Matt / DoorDash** : confirmer quel store OOEUF NDG est officiel (`34525477` vs `27870472`) et son statut dans le portail marchand.
- [ ] **Opérateur Coolify** : snapshot read-only horodaté du resource `r13hz1mmbi4eeoc6ssxbvxnv`, sans secrets/PII; pas de restart/deploy.
- [ ] **Workspace admin** : Drive `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`; réactiver voie autorisée puis ajouter au document existant et faire read-back. Aucun accès ni carte d'autorisation obtenue dans cette passe.
- [ ] **GitHub admin** : examiner main `protected=false`, rulesets non configurés.
- [ ] **Reset** : Matt a dit NON le 13 décembre 2026 à 11:07 HNE. Aucun reset autorisé.
- [ ] **Production PPP 0/6** : DB/restore; Clover durable; webhook signé/idempotent; refund; impression/recovery; SMTP reçu remis/reçu.

Maintenir OOEUF NON FINALISÉ jusqu'à preuve du magasin Clover et des canaux, décision owner et preuves runtime/opérateur. [Audit détaillé](agent-notes/2026-12-11-ooeuf-ndg-live-audit.md).

---
## OOEUF NDG — actions ouvertes après preuve LIVE 12 décembre 2026 — 23 h 42 HNE (13 décembre 2026, 04:42 UTC)

- [x] Vérifier le SHA exact de `main` : `ae555f102112fd0a69e0fa07660c889e158552e5`.
- [x] CI exacte main : [49054987224](https://github.com/takatakca/pppmtl/actions/runs/49054987224), SUCCESS 2/2.
- [x] Sonde publique anonyme GET-only : [48892512200 attempt 25 / job 150924885930](https://github.com/takatakca/pppmtl/actions/runs/48892512200/job/150924885930), SHA exact sur apex/www, 10/10 routes HTTP 200.
- [x] Confirmer que les liens Uber Eats et DoorDash NDG restent `live:false` et couverts par un test de garde.
- [ ] **Owner PPP/UX** : décider si le footer partagé Order est masqué ou étiqueté PPP Pizzeria; confirmer le statut téléphone des dix déjeuners.
- [ ] **Matt / Clover** : confirmer en lecture seule le menu et les options publiés du store 6280.
- [ ] **Matt / Uber Eats** : confirmer UUID, adresse canonique, horaires, prix Big Matt et catalogue; vérifier pickup/livraison seulement avec code postal non personnel autorisé, sans panier.
- [ ] **Matt / DoorDash** : confirmer le store officiel OOEUF NDG entre 34525477 et 27870472, son adresse, ses horaires et son état.
- [ ] **Opérateur Coolify** : snapshot horodaté read-only de `r13hz1mmbi4eeoc6ssxbvxnv`; aucun restart/deploy manuel.
- [ ] **Workspace admin** : Drive actuellement `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`; rétablir une voie autorisée, ajouter cet audit au journal existant et faire un read-back. Le commentaire #37 rapporte un read-back antérieur à 23:06; non vérifiable depuis cette session.
- [ ] **GitHub admin** : vérifier/configurer la protection de main (`protected=false`, rulesets `[]`).
- [ ] **Production 0/6** : preuve DB réelle et backup/restore; Clover durable; webhook signé/idempotent; refund autorisé; ticket cuisine exactly-once/recovery; preuve SMTP/remise du reçu préexistant.

Garder la tâche ouverte malgré le code LIVE tant que les décisions owner, preuves marchandes et six preuves d'exploitation ne sont pas fermées. [Audit détaillé](agent-notes/2026-12-11-ooeuf-ndg-live-audit.md).

---
## PPP Saint-Léonard — actions P0 (11 décembre 2026 — contrôle ~13 h 15 HNE)

**Ne pas déclarer 100 %.** Main `9f1d13ee0dd2c5eec858c9514f2efdb0bc117601` CI [48845083102](https://github.com/takatakca/pppmtl/actions/runs/48845083102) SUCCESS 2/2; Coolify [48845187268](https://github.com/takatakca/pppmtl/actions/runs/48845187268) SKIPPED; runner [48720289924 attempt 17](https://github.com/takatakca/pppmtl/actions/runs/48720289924/attempts/17) 8/8 GET 200, served SHA 69cc436..., runtime→main cinq commits docs-only.
- [ ] **Opérateur Coolify**: lecture seule/expurgé ressource `r13hz1mmbi4eeoc6ssxbvxnv`, image/SHA/conteneur/readiness/events/logs, migrations, `ppp_app`/RLS, backup+restore, worker/outbox, webhook sans secret, imprimante exactly-once/recovery, traces SMTP existantes.
- [ ] **Matt**: décision écrite prix Poutine Steak 7,56 $ / Clover 9,00 $; cheesecake 60,00 $ / Clover 66,58 $; approbation Pizza Tacos, Combo #5, Combo #7, Cheesecake Fraise; heures/canaux; confirmer DD 33598081 et Uber pickup/livraison sur zone non personnelle.
- [ ] **Workspace admin**: Drive `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`; réactiver puis copier/re-lire le journal. Aucune synchro en l'état.
- [ ] **Repo admin**: main non protégé, checks requis off; examiner rulesets/branch protection et exiger CI selon politique.
- [ ] **Engineering**: garder #79 en Draft jusqu'au raccordement parseur et aux essais ES/micro/mobile/a11y; #45 Po Poulet hors scope.
- [ ] **Customer history**: session déjà autorisée avec reçu PPP signé préexistant uniquement; pas de commande test ni de contournement téléphone/email.
- [ ] **Production gates 0/6**: PostgreSQL/RLS/backup-restore; Clover durable; webhook HMAC/idempotence; refund sandbox; print-once/recovery; SMTP preuve existante/sink non délivrant.

Détails : [audit PPP Saint-Léonard](agent-notes/2026-12-11-ppp-saint-leonard-recheck-1315.md).

---

## PPP Saint-Léonard — file P0 actuelle (11 décembre 2026 — contrôle ~12 h 56 HNE)

**Ne pas fermer / ne pas déclarer 100 %.** Main 69cc43609cc97f019706b49404b9c4889fc614f0, CI [48841371876](https://github.com/takatakca/pppmtl/actions/runs/48841371876) SUCCESS 2/2; fallback Coolify [48841752714](https://github.com/takatakca/pppmtl/actions/runs/48841752714) SKIPPED; LIVE [48720289924 attempt 16](https://github.com/takatakca/pppmtl/actions/runs/48720289924/attempts/16) 8/8 GET 200, runtime SHA 148082853..., compare au main = 3 commits doc-only / 0 behind / aucun delta app.

- [ ] **Opérateur Coolify** — snapshot expurgé STRICTEMENT read-only pour r13hz1mmbi4eeoc6ssxbvxnv : image/revision/container/readiness/events/logs; migrations PostgreSQL, ppp_app, RLS; backup + restore réel; worker/outbox/scheduler; webhook statut sans secret; queue printer, exactly-once et recovery; traces SMTP existantes. Aucun secret/PII, restart ou deploy.
- [ ] **Matt/propriétaire** — confirmer par écrit Poutine Steak 7,56 $ master vs 9,00 $ Clover; cheesecake entier 60,00 $ master vs 66,58 $ Clover; approuver photos Pizza Tacos, Combo #5, Combo #7, Cheesecake Fraise; confirmer heures, canaux et ID DoorDash canonique 33598081, statut Uber pickup/delivery par zone non personnelle. Ne rien changer avant écrit.
- [ ] **Workspace admin** — réactiver Google Drive actuellement DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false; ensuite copier le journal PPP et faire read-back. Aucune sync faite.
- [ ] **Engineering** — ne garder PR #79 qu'en Draft jusqu'à intégration avec confirmation ligne par ligne, locale ES, tests micro/mobile/a11y; PR #45 est Po Poulet et hors périmètre.
- [ ] **Gouvernance GitHub** — main est non protégé, required checks off; administrateur à activer branche protégée + CI obligatoire selon la politique du dépôt.
- [ ] **Client orders** — pas d'accès à l'historique client dans ce mandat. Réserver la validation à une session déjà autorisée munie du cookie PPP signé; aucune commande test ou contournement téléphone/email.

Six preuves opérationnelles production : 0/6 (PostgreSQL/RLS/backup-restore; Clover order/payment; webhook HMAC/replay; refund sandbox; worker/printer exactly-once; receipt SMTP existant/sink non délivrant). Page publique indique que l'online ordering est indisponible à Saint-Léonard; canaux locaux restent désactivés jusqu'à validation. Détails : [note de reprise](agent-notes/2026-12-11-ppp-saint-leonard-recheck-1256.md).

---

## 11 décembre 2026, 12 h 33 HNE — PPP Saint-Léonard : main CI verte, canaux réconciliés, 100 % bloqué

### P0 — prochaines actions bloquantes

- [ ] Opérateur Coolify : fournir pack redacted, strictement read-only, ressource `r13hz1mmbi4eeoc6ssxbvxnv` (revision/conteneur/readiness/logs, migrations/RLS/role, backup/restore, worker/outbox, webhook state, printer/print-once, SMTP evidence).
- [ ] Matt : confirmer prix Poutine Steak et cheesecake, 4 photos, heures/canaux Saint-Léonard; confirmer ID/statu DoorDash `33598081` et pickup/delivery Uber Eats pour une zone test non personnelle approuvée.
- [ ] Conserver les canaux localement désactivés tant que les états marchands ne sont pas établis. PPP Direct /order pointe NDG; fiche Saint-Léonard dit « Online ordering unavailable here ».
- [ ] Workspace admin : rendre Drive disponible (`DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`), puis copier/re-lire le journal PPP.
- [ ] Garder PR #79 en Draft; parser non intégré, UI/locale ES/micro/mobile/a11y non acceptés.
- [ ] Obtenir les six preuves réelles production (DB/RLS/backup-restore, Clover order/payment, webhook signed/replay, remboursement sandbox autorisé, print-once/récupération, SMTP preuve existante ou sink non délivrant).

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

### P0 — à obtenir avant toute clôture

- [ ] Vérifier la CI complète sur le HEAD exact `c3ae16f619436a7a34bd593b9f3c09ae863f4786` ([48827426745](https://github.com/takatakca/pppmtl/actions/runs/48827426745)); ne pas la déclarer verte avant la fin.
- [ ] Opérateur Coolify : dossier expurgé read-only pour `r13hz1mmbi4eeoc6ssxbvxnv` (revision/conteneur, readiness, logs, migrations/RLS/role, backup/restore, worker/outbox, webhook, imprimante, SMTP). Pas de restart ni déploiement.
- [ ] Obtenir les six preuves réelles énumérées au checkpoint; les tests CI isolés ne comptent pas.
- [ ] Matt : arbitrages écrits prix, photos, heures et canaux Saint-Léonard. Ne pas substituer NDG ni publier un lien non vérifié.
- [ ] Workspace admin : activer Drive (`DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`), puis synchroniser et relire le journal PPP.
- [ ] Garder PR #79 en brouillon : parser vocal non intégré, revue humaine/locale ES/micro/mobile/accessibilité manquantes.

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

## 11 décembre 2026 — OOEUF NDG, priorités après fusion #43 (P0; NON FINALISÉ)

1. **P0 — Runtime LIVE :** Matt/opérateur fournit GET `/healthz` horodaté et strictement read-only sur `https://pppmtl.com/healthz` et `https://www.pppmtl.com/healthz`, avec status, corps et SHA de build exact. Confirmer le SHA du conteneur et l'état du déploiement natif Coolify dans le panneau/journal. Le workflow fallback `48815203026` est SKIPPED; ne pas activer de second mécanisme.
2. **P0 — Fiche publique :** après preuve du SHA servi, confirmer sur apex et www que les CTAs Uber Eats et DoorDash sont masqués tant que leur état marchand n'est pas confirmé. Les crawls connus sont âgés de 5 jours / 1 jour.
3. **P0 — Marchands :** opérateur confirme Clover 6280 et la disponibilité de son menu; confirme l'identité Uber Eats NDG, le code postal de test autorisé, les heures officielles et éligibilité pickup/livraison; confirme DoorDash 34525477 dans le portail. Résoudre H3X 2B6 / H4B 2V5 et 16:00–03:00 / 16:30–03:15. Aucune soumission de panier ni commande réelle.
4. **P0 — CI / code :** PR #43 fusionnée; tête 5f76b4bc CI 48814663760 SUCCESS et merge commit e286613 CI 48815044660 SUCCESS, deux jobs chaque fois. Le test de garde est dans main; aucune autre correction code nécessaire avant preuve marchande.
5. **P0 — Drive :** administrateur réactive le connecteur Google Drive (`DISABLED_BY_ADMIN / NOT_AVAILABLE`); GitHub seulement en attendant. Ne jamais écrire que Drive est synchronisé.

Audit détaillé : `docs/agent-notes/2026-12-11-ooeuf-ndg-live-audit.md`. Garder NON FINALISÉ jusqu'à preuve runtime/merchant. Pas de commande, achat ou paiement.
## 2026-12-11 10:25 HNE — OOEUF NDG — prochaines actions (P0; NON FINALISÉ)

1. **P0 — CI / PR #43 :** l'ancienne tête dc087b2 a échoué au lint (Prettier dans src/config/brands.ts:474); son job PostgreSQL a réussi. Elle était 20 commits ahead / 36 behind et réactivait Uber Eats (live:true). La branche est réalignée à l'historique sur main 569920e, où Uber Eats + DoorDash sont live:false; vérifier les deux jobs sur la nouvelle tête et le diff avant intégration.
2. **P0 — preuve production :** obtenir de Matt / opérateur un GET autorisé et horodaté de https://pppmtl.com/healthz et https://www.pppmtl.com/healthz, avec statut / corps / SHA exact, puis l'état / journal natif Coolify. Les workflows Actions de déploiement sont SKIPPED; ne pas activer le fallback ou changer les paramètres Coolify.
3. **P0 — preuve marchand sans commande :** opérateur vérifie le menu Clover 6280, le store Uber Eats NDG et son éligibilité pickup / livraison pour le code postal exact, ainsi que DoorDash 34525477 dans le panneau officiel. Confirmer adresse et horaires canoniques; aucun panier soumis ni paiement.
4. **P0 — réconciliation de la fiche publique :** après preuve runtime, vérifier que les CTA Uber / DD masqués dans le code le sont bien sur apex et www; les crawls connus sont anciens et affichent encore Clover / Uber / DD.
5. **P0 — Google Drive :** administrateur réactive le connecteur (DISABLED_BY_ADMIN / NOT_AVAILABLE); ne pas prétendre que GitHub a été synchronisé vers Drive.

Audit détaillé : docs/agent-notes/2026-12-11-ooeuf-ndg-live-audit.md. Ne pas marquer LIVE / 100 % ni envoyer de courriel avant toutes les preuves.

## 2026-12-11 09:12 HNE — public audit follow-up (priority order; NOT FINALIZED)

1. **P0 — Runtime proof:** operator-authorized GET-only evidence for `pppmtl.com/healthz` and `www.pppmtl.com/healthz`, with timestamp, HTTP status, response and exact served SHA; compare with current intended main SHA. Audit tooling could not resolve/read the endpoint; this is not an outage claim.
2. **P0 — Orders state:** diagnose why public `/orders` remains “Loading orders…”; prove no-orders and authenticated receipt-history states without creating a real order.
3. **P0 — Safe order E2E:** on an isolated preview/sandbox only, exercise product selection, modifiers, cart repricing, location/channel eligibility, checkout-session creation, webhook/replay, durable order, receipt and track. Never charge a real card for this acceptance pass.
4. **P0 — Production operations:** close the existing issue #37 evidence for DB migrations/RLS/limited role, backup/restore, Clover configuration and signed webhook/replay, worker/outbox recovery, print-once, and receipt/SMTP delivery. Secrets are never to be exposed.
5. **P1 — Customer trust:** reconcile newsletter capture controls with the “email offers unavailable” message; refresh stale Google rating snapshot; make Saint-Léonard’s unavailable PPP Direct ordering clear on every CTA; keep Rewards/gift cards/offers inactive until real operating capability is ready.
6. **P1 — Catalogue and owner decisions:** reconcile the public chicken-combo label/portion/price with approved POS data; Matt to resolve Poutine Steak master-vs-Clover price and missing catalogue rows before changing prices or IDs.
7. **P1 — Privacy and forms:** prove reachable privacy/terms disclosures and consent behavior for contact, careers, franchise and newsletter data capture.
8. **P2 — SEO/performance:** verify robots, sitemap, canonical, redirects, hreflang, structured data and Search Console; run Lighthouse/CrUX and record LCP/INP/CLS from current production and exact-head preview.
9. **P2 — Mobile/accessibility:** perform real desktop/mobile browser and device checks at 360/390/430 px; test keyboard, focus, screen reader, touch targets, cart/dialog and EN/FR/ES.
10. **Closeout:** keep NOT FINALIZED until runtime SHA, server-side order and production controls are evidenced. Google Drive sync is blocked by `DISABLED_BY_ADMIN / NOT_AVAILABLE`; do not retry or bypass. No completion email was sent or requested in this continuation.

Audit note: `docs/agent-notes/2026-12-11-ppp-public-live-audit.md`.

## 2026-12-10 17:06 HNE — post-closeout branch refresh

- Main is documentation commit c41f3b257250dc171f62f7825281edb0353fcd23; its CI [48658614364](https://github.com/takatakca/pppmtl/actions/runs/48658614364) completed SUCCESS 2/2. Coolify fallback runs [48658663691](https://github.com/takatakca/pppmtl/actions/runs/48658663691) and [48658757354](https://github.com/takatakca/pppmtl/actions/runs/48658757354) were SKIPPED. No runtime SHA proof after application merge #49.
- Concurrent PR #47 (PPP Express/Voice) advanced to head 34f8d6edacb9bc451bbd23a8d4b09ee20cabe229. Compare with current main: 7 commits ahead / 1 behind; GitHub marks it dirty / not mergeable. Exact latest-head CI has no green run. Earlier green run 48657767135 belongs to an older head 16775b8649cc92d9c6caff333a7d2a275eddfd16 and is not reusable. Keep #47 draft; no merge or rebase. Browser/microphone/mobile acceptance remains unrun.
- Concurrent PR #50 is Pita Libanais branding/location data, not PPP public work. It was not modified or merged. Its observed CI run [48658541956](https://github.com/takatakca/pppmtl/actions/runs/48658541956) failed TypeScript; this separate brand change remains outside this PPP closeout.
- Other distinct-brand PRs #43 (OOEUF) and #45 (Po Poulet) remain untouched. Stale audit PRs #38/#40/#41 and old #36 remain open pending reconciliation. #39 is closed as superseded by merged #48.
- PPP status remains **SOURCE CHANGES + DOCUMENTATION CI GREEN; PRODUCTION LIVE SHA NOT VERIFIED; NOT FINALIZED**. Matt's exact next step remains an approved read-only Coolify view or authorized timestamped /healthz probe returning the served SHA, plus separate production/merchant evidence.

## 2026-12-10 17:03 HNE — current verified queue (source merged; PPP remains NOT FINALIZED)

1. **P0 — prove current release is LIVE:** current main 95d745676c1f4ca848fb54acae9f6403c6c91b47; main CI 48657984133 SUCCESS 2/2. Coolify fallback 48658131376 SKIPPED. Get Matt-authorized read-only Coolify runtime evidence or direct timestamped /healthz with exact SHA. Do not enable Actions fallback until the native deployment mode is known; never run both.
2. **P0 — production data/payment safety:** read-only DB migration/backup/restore evidence, env-presence flags (never values), Clover merchant/Hosted Checkout configuration, webhook signature/replay, durable order + worker, kitchen print-once, SMTP and per-location marketplace readiness. No real charge/refund without separate explicit approval.
3. **P0 — authoritative contacts:** Matt confirms a monitored corporate/careers/franchise email or form endpoint; code currently routes Careers/Franchise to /contact, and on2go.ca@gmail.com is a legacy fallback only.
4. **P1 — catalogue master reconciliation:** Matt resolves Poutine Steak $7.56 (master) vs $9.00 (Clover), PPP Direct treatment of three Chef's Choice bowls, 14 other master rows without Clover/site mapping, six active SKUs lacking verified Clover photos. No price or SKU change pending confirmation; acquire original official assets and verify them visually.
5. **P1 — promotions / conversion:** PPP Offers currently shows zero live deals; compare Pizza Expresso's permanent 2-for-1, free zone delivery, $5-off-$30 and 30–45m advertised ETA. Matt must approve margins, scope, exclusions and delivery promise before publishing any PPP promotion. Do not copy competitor terms.
6. **P1 — ON2GO domain expansion:** obtain approved ON2GO/Contabo access, exact .on2go.ca host inventory, zero-cost confirmation and official logo per host; inspect DNS/ownership/TLS and rollback before any write; preserve all mail records.
7. **P1 — Rewards / LOY4LTY:** merchant installation, authenticated webhook, Food Hub bridge, phone capture, refund/idempotency, economics and terms; keep inactive until full test.
8. **P1 — schedule and group ordering:** owner contract for slot capacity/payment/cancellation, group roles/invitations/cart/payer/split/refund and durable tenant-scoped service; no UI claims until implemented.
9. **P1 — privacy / Loi 25:** legal review, complete FR/EN/ES disclosures, consent persistence/enforcement and rights workflows.
10. **P2 — PPP Express / Voice:** PR #47 is draft, branch 5 commits ahead / 2 behind main and exact PR CI passed on head 16775b8649cc92d9c6caff333a7d2a275eddfd16; reconcile safely, then real mic/browser/mobile and order-review acceptance. Older #36 is stale; no blind merge.
11. **P2 — stale documentation work:** #38/#40/#41 use older bases; review, consolidate and close only after contents are reconciled. #43 (OOEUF) and #45 (Po Poulet) are separate brands; do not touch in PPP closeout.
12. **Closeout:** re-read WORKLOG, AGENT_HANDOFF, PROJECT_STATUS, TASK_QUEUE and DEPLOYMENT after the next update. Mark 100% / LIVE only with exact served-SHA and operational proofs. Prepare the requested completion email only after true completion; send only on Matt's separate explicit approval.

Audit: docs/agent-notes/2026-12-10-ppp-finalization-audit.md. Google Drive unavailable (DISABLED_BY_ADMIN / NOT_AVAILABLE), so GitHub is the only updated record. Status **NOT FINALIZED**.

---

## 2026-12-10 16:47 HNE — verified continuation queue (PR #36 NOT FINALIZED)

1. **P0 — History-safe PR reconciliation:** review the 20 main-only commits and the PR's feature commits; preserve Lovable history; no blind merge/rebase. PR #36 remains OPEN/DRAFT/UNMERGED and GitHub says mergeable=false.
2. **P0 — Browser/mobile acceptance:** use an owner-authorized isolated preview matching the candidate SHA; test Express favorites, Voice EN/FR/ES, microphone permission, ambiguous/compound orders, modifier review, item/cart totals, consent, keyboard/screen-reader and mobile navigation. No preview/browser E2E is certified.
3. **P0 — Production operational proof:** authorized read-only evidence for running SHA, DB readiness/migrations, backup/restore, signed Clover webhook/replay and print-once. Real charge/refund only with separate explicit merchant-test approval and reconciliation.
4. **P1 — Rewards / LOY4LTY:** issue #5; merchant installation, authenticated webhook, Food Hub bridge, supported phone capture, authoritative refund semantics/idempotency and owner-approved economics/terms. Keep inactive.
5. **P1 — Schedule:** owner selects Clover OLO external handoff (with per-location enabled merchant proof) or approves PPP server-authoritative slot/capacity/payment/cancellation contract. No date picker before proof.
6. **P1 — Group:** owner approves roles, invite scope/expiry/revocation, member lifecycle, cart ownership/merge/repricing, payer/split payment, cancellation/refund and abuse/support; implement only with durable tenant-scoped service.
7. **P1 — Privacy/consent:** privacy officer/legal review of data map, claims, FR/EN/ES policy, actual consent enforcement and rights workflows; validate banner in browser.
8. **P1 — Coupons:** owner-approved amount, eligibility, expiration, stacking and funding; durable idempotent redemption service before display.
9. **P2 — Drive reconciliation:** remains unavailable `DISABLED_BY_ADMIN / NOT_AVAILABLE`; do not retry connection. Mirror only after admin enables it or owner supplies export.
10. **Closeout:** only after verified completion, update handoff/status/queue/worklog and send the requested completion email with precise done/remaining items.

Audit note: `docs/agent-notes/2026-12-10-pr36-continuation-audit.md`. Current state EN COURS — NON FINALISÉ.

---

## 2026-12-09 20:16 HNE — Matt directive (c): ON2GO domain expansion blocked

Owner requests `pppmtl.com` be created in ON2GO and connected at zero cost to the existing PPP site, followed by the other restaurant-name `.on2go.ca` hosts, each with its own logo. The repo already has a multi-brand, brand-by-host architecture and per-host appearance/canonical SEO; this supports reuse of the existing codebase, not proof of the ON2GO configuration.

No ON2GO/Contabo/DNS/Coolify write access was available in this session. Google Drive connector remains `DISABLED_BY_ADMIN`; PPP Library search returned no note. Connected browser access required approval/login and was declined. Thus no live panel inspection, domain creation, DNS change, host attachment, TLS issuance, logo upload, copy, deployment or payment occurred. The domain inventory and full restaurant-host list remain unverified. Existing mail DNS must remain untouched. The previously documented Coolify target and `pppmtl.com` host mapping are historical, not current-state proof.

Latest observed CI: [48411590557](https://github.com/takatakca/pppmtl/actions/runs/48411590557) SUCCESS on `67914b0db2dca657aa38a17a419cb24396b231be`; Coolify deployment workflow for that SHA was SKIPPED. No LIVE production certification. Matt needs to provide authenticated ON2GO/Contabo management access and the exact list of restaurant-name hosts; each brand needs its confirmed official logo. No TERMINÉ email.

---

## 2026-12-09 — Pita Libanais continuation: next owner gates

1. **Admin:** enable the Google Drive connector so the canonical project journal/master notes can be read and this audit mirrored there. Exact current status: `DISABLED_BY_ADMIN`, installation `NOT_AVAILABLE`.
2. **Pierre/Matt:** confirm whether `pitalibanais.ca@gmail.com` is the Pita Libanais mailbox. Recorded 2026-10-30 TAKATAK OTP check rejected it (“Email address not found”); no identity login completed. Confirm current address/hours facts, especially Hochelaga, before any external publication.
3. After confirmation only: capture existing platform profiles and align them in place, one platform/action at a time; no duplicate listing, no Facebook account/page claim from the unconfirmed mailbox, and do not merge with Pi Pita.
4. Verify each order-link destination and the Pita-specific guest cart/checkout before claiming online ordering works. All DoorDash/Uber Eats links in source are `live: false`; no order/payment test was performed.
5. Standalone domain `pitalibanais.ca` purchase remains Matt-only and unpaid. Do not change DNS or incur a charge without Matt's explicit approval.

Shared page exists at `https://www.pppmtl.com/marques/pitalibanais`; it is not a standalone domain or proof of successful checkout. Boustan competitor review and product recommendations are documented in ${noteLink}. No code change or deployment was justified while owner facts and access remain gated.

---

# PPPMTL — prioritized task queue

## 2026-12-05, 21:29 HE — Priority completed: homepage Deals / Rewards (PR #34, issue #35)

**DONE — owner-validated production navigation.** Old homepage links: Deals `#deals` (no matching section), Rewards `#rewards` (homepage-only anchor). New: Deals `/offers`, Rewards `/rewards` (new truthful FR/EN/ES page). Also updated desktop/mobile header, footer, homepage loyalty CTAs/ticker and regression tests, without modifying checkout/payment configuration. [PR #34](https://github.com/takatakca/pppmtl/pull/34) merged at `2e8ec2dd45663026d841d942bc5481b43a4c31e7`; source CI [47598229264](https://github.com/takatakca/pppmtl/actions/runs/47598229264) green. **Matt personally verified at 21:29 HE on 5 Dec 2026** that both homepage links loaded real public pages: Offers & Deals page showed **0 ITEMS / No discounts are running right now**; PPP Rewards showed **REWARDS ARE ON THE WAY**, points not earned and sign-up unavailable. [Issue #35](https://github.com/takatakca/pppmtl/issues/35) CLOSED (completed; browser proof in final issue comment).

**No further action required for navigation ticket #35.** Distinguish the owner's functional live proof from an independently retrieved Coolify runtime SHA (not measured here). Future tasks must not re-open these links based only on older crawl results. Other independent production readiness work remains: authorized Clover payment/refund and webhook/print-once reconciliation, database backup/recovery and separate TAKATAK identity integrations. Do not invent a paid-order test.


Historical backlog created 2026-10-15; verify current issues and the latest handoff before using this as an open-task list.

## Reconciled 2026-12-05 status

On current GitHub `main` `1ce5e0d`, no open PRs or open issues were returned; older issue numbers below are historical completion/decision context, NOT a live list of outstanding open issues. A PostgreSQL runtime pool, durable Clover order paths and signed TAKATAK Auth functions now exist in source; validate actual operational configuration and payment/refund evidence rather than assuming they are absent. Project Drive records the public exact SHA on Dec 5 (Codex); this agent's public `/healthz` request was not independently retrieved. Immediate follow-up: CI and production-source match on the new Clover URL receipt guard; then merchant-authorized live checkout + refund, printing/queue reconciliation, mobile regression and disaster recovery in the appropriate operational process.

## P0 — mandatory before enabling production payments

**Owner migration directive, 2026-10-28:** Replace UrbanPiper with own TAKATAK Food Hub; track PPP draft PR #23 and `docs/integrations/foodhub.md`. Before any production switch, compare with security PR #22 (legacy webhook overlap), merge/retest on the final SHA, validate Clover→Food Hub order mirror and a reversible external marketplace routing plan. No automatic Food Hub transmission, payments, or vendor cancellation actions from this source change.


1. **#6 Durable order store:** choose a production PostgreSQL service or TAKATAK tenant-scoped order API; implement schema/migrations, atomic order/payment transactions, unique provider checkout+payment ids, outbox for Clover title/print retries, durable webhook delivery claims, backup/restore; no duplicate charges or tickets. Tests must exercise parallel workers, restarts, duplicate callbacks, declined payments and refunds. Status: open, not implemented.
2. **#5 Verified identity and permissions:** replace temporary PPP admin credential with authenticated TAKATAK roles, tenant scope and entitlements; authorize customer order access with verified TAKATAK identity and/or signed guest grants. Status: *temporary server gate and cookie grants committed*, permanent integration open.
3. **Clover live credential onboarding:** configure merchant ID, Hosted Checkout private key, webhook signing secret, REST token, taxes and webhook URL on verified backend host. Confirm production merchant and HTTPS before payment test. Status: external access required.
4. **Server and CI validation:** successful typecheck, lint, tests, Node/Nitro build and a controlled real payment/refund test before launch. Status: CI added; outcome to read from GitHub Actions.

## P1 — operations and usability

5. Verify actual target hosting: do not assume old MochaHost or Coolify is active. Attach pppmtl.com domains and HTTPS, preserve email DNS, configure health check, back-ups and deployment rollback.
6. Admin workflow: improve sign-in UX, rate-limit attempts at trusted edge, add logout and operator auditing. Temporary admin cookie is 8 hours and HttpOnly; no privileged action is allowed without it. Do not publicly expose any admin data.
7. Connect TAKATAK customer profiles/rewards/favourites/addresses and real order history without creating a competing master customer database.
8. Update the `/track` and support flows to identify signed-browser receipts as such rather than promising lookup by phone alone. Use verified identities for cross-device support.
9. Verify external delivery menus/links and operating hours with owner-approved facts; Hochelaga hours remain unpublished pending approval.

## P2 — refinements

10. Full mobile visual QA of customizer, cart, checkout, brand domains and accessibility.
11. Verify webhook failure monitoring, metrics, alerts, analytics, uptime and incident-response procedure.
12. Remove stale Lovable placeholder references only after migrations/hosting are verified; preserve Git history and existing design.

## Work protocol

- Read `AGENTS.md`, `WORKLOG.md`, this queue and `AGENT_HANDOFF.md` before changing code.
- Claim a single task in `WORKLOG.md`; do not redo open agent work; make narrow commits to `main` only when permitted.
- Never mark an integration as live because a file or secret *name* exists. Obtain API/response evidence.
- Keep `AGENT_HANDOFF.md` and this queue aligned after every complete development session.

## Update 2026-10-15

- **Safety applied:** source now fails closed on real Clover production checkout until the order repository becomes durable (not just a configuration flag), and refuses malformed Clover quantities.
- **Identity boundary applied:** guest checkouts ignore caller-supplied TAKATAK/customer IDs; a dedicated TAKATAK-scoped auth assertion/service is still needed. Review [IDENTITY_INTEGRATION.md](IDENTITY_INTEGRATION.md) and do not borrow 1LV credentials.
- **#7 CI infrastructure blocker:** recent Actions runs have `runner_id=0`, no job steps, logs returning 404 BlobNotFound. Inspect repo/org Actions billing, quotas, disabled runners and policies; restore an actual runner, then run the full CI suite. GitHub's public service-status page cannot verify this account's runner availability.
- **Migration remains unapplied:** `db/migrations/0001_ppp_orders.sql` defines tenant-scoped order, webhook and outbox tables. It is not a working database or replacement for #6 without a verified PostgreSQL instance, application driver, transaction logic, backups and restart/replay tests.

## Current next actions (continuation 2026-10-15)

1. **#7:** restore GitHub-hosted runner provisioning; run `PPPMTL CI` and fix real diagnostics (Nitro build, TypeScript, lint, Vitest **and** PostgreSQL RLS smoke job). Latest observed run `38792224759` had two failed unstarted jobs with `runner_id=0` and no steps; job logs are not evidence of an executed test.
2. **#6:** implement `db/migrations/0001_ppp_orders.sql` against an approved database, wire the actual driver/transactions/outbox and verify restart, concurrent, signed webhook replay and print-once behavior. Schema and `db/tests/tenant-isolation.sql` are committed but not run; see `docs/DB_ROLLOUT.md`.
3. **#5:** integrate central TAKATAK verified identity and restaurant-scoped entitlements; temporary signed admin cookie and browser guest receipt do not replace SSO.
4. Confirm the real Coolify PPPMTL resource, API access, domain routing and secrets. Optional post-CI pipeline now verifies completion/status/SHA/HTTPS health but is **disabled** until its authorized trigger and credentials are configured. Do not switch on paid Clover until #5/#6 are actually verified.

## Late-session additions (2026-10-15)

- The atomic PostgreSQL operations migration and corresponding rollback-only tests were committed; CI is configured to execute both SQL migrations and tenant/isolation/atomic tests once GitHub runners are available. **Implement the TypeScript/PostgreSQL transactional connection, outbox worker, lease/retry and verified tenant integration next.** See `docs/DB_ROLLOUT.md`.
- Clover production pricing cannot fall back to the committed snapshot if the live REST inventory is unavailable. Real payment readiness requires a REST token and a durable order repository.
- Webhook HTTP request bodies now have a verified-on-stream 128 KiB upper bound with regression coverage. Tests have not run on a real GitHub-hosted runner.
- GitHub issue #7 remains first infrastructure blocker. Preserve the release gate until a full green quality and PostgreSQL CI run exists for the actual main SHA.

## 2026-10-16 continuation — concrete remaining tasks

- **Integrity repaired:** fixed broken `0002_ppp_atomic_payments.sql` from the previous session; an automated Node preflight now refuses an unbalanced/truncated/duplicated migration. The preflight is structural only; PostgreSQL must still parse and execute 0001+0002.
- **Durable adapter started:** `src/lib/orders/postgres-transactions.server.ts` encapsulates `BEGIN`, parameter-bound `set_config('ppp.tenant_id', ..., true)`, COMMIT/ROLLBACK/release, SQL-order idempotency, Clover checkout-session binding and verified-payment persistence. Its unit tests are committed, not run via Vitest. It is not a live storage replacement.
- **Next executable #6:** provision an *approved* database and application role, run both migrations/probes in staging, wire the verified-tenant PostgreSQL pool into all order APIs without a second identity authority, implement lease/retry and operator-safe title/print outbox, and prove restart/concurrency behavior.
- **Next external #7:** inspect GitHub Actions billing, settings and runner registration; newest Actions jobs have continued to fail with no assigned runner/steps. Then rerun full CI and fix genuine diagnostics.
- **#5:** connect PPP-scoped TAKATAK assertions/entitlements before granting cross-device order retrieval or persistent authenticated customer IDs. Guest-only storage must reject browser-claimed master identities.

## 2026-10-16 — title/print worker increment

- Done in source: mismatched-cart idempotency-key reuse is rejected; signed live Clover webhooks refuse payment or print side effects without a durable order ledger.
- Added unapplied `db/migrations/0003_ppp_fulfillment_leases.sql`, regression `db/tests/fulfillment-leases.sql` and the CI SQL step. Leases use UUID fencing tokens; title calls may be retried after a provider read, while an uncertain printed ticket must enter FAILED/manual review, never automatic reprint.
- Added `claimFulfillmentWork`, `finishFulfillmentWork`, `quarantineExpiredPrintWork` PostgreSQL adapter methods and mocked tests. They require a verified TAKATAK tenant and do not start a worker.
- **Next #6:** identify/authorize actual PostgreSQL service; run 0001/0002/0003 as the limited app role; implement the runtime Postgres pool, durable order transitions, verified webhook inbox, real outbound Clover title/print worker, outage alerting, manual-review queue and concurrent restart tests. Never enable live checkout based only on source migrations.
- **Next #7:** restore GitHub Actions runner allocation (no runner steps reported), then run full Bun/Nitro/typecheck/ESLint/Vitest/PostgreSQL CI and repair actual diagnostics.
- **Next #5:** integrate scoped TAKATAK identity and product/tenant verification for all guest, operator and customer permissions.

### 2026-10-16 — next integration after worker source

The opt-in `processPppCloverFulfillmentBatch` worker and mocked tests have been committed. Migration 0003 excludes unrelated CUSTOMER_NOTIFICATION tasks from Clover claims. Next: wire a real PostgreSQL pool and trusted TAKATAK-verified tenant mapping; schedule bounded worker runs with alerts and operator reconciliation UI; resolve crash/retry tests under real PostgreSQL; validate that the signed webhook always persists the session/payment event before worker processing; verify merchant print behavior. Keep the server gate shut before these checks.

## 2026-10-28 — Owner-reported UX bug and verified next actions

1. **Menu lag / Desserts category:** commits `b927e59f8`, `b88ec0f62` and `747cb837c` changed scroll/sticky/animations; perform real mobile/desktop and keyboard test on deployed exact SHA, not just source review. Preserve PR #12 simplified layout.
2. **Required Clover modifier sequencing:** `a9389f835` sorts base / sauce / garnish / beverage / trio / combo / extras while keeping Clover min/max/ids/prices; `c88097721` adds tests. Check representative burger, pita, pizza, chicken, desserts/trio/combos and group membership. No fake group on unrelated items.
3. **CI repair:** runner now provisioned (supersedes earlier issue #7 status). Run 40364935041 had real execution: build/typecheck pass, lint 25 Prettier errors, SQL Node fixture 4/5. GPT-6 changed test to `scripts/sql-migration-check.cases.mjs` and fixed `$$` fixture; await newest build/lint/Vitest/SQL success, repair other formatting failures without bypassing tests.
4. **Real Clover and #5/#6:** project Drive journal reports merchant ecomm/webhook/REST credentials prepared externally, but **not installed in Coolify**. Do not enable card charges before verified PostgreSQL, webhook/outbox, tenant identity and signed end-to-end reconciliation. Keep the source-only distinction.
5. **Handoff:** [GitHub 2026-10-28 notes](agent-notes/2026-10-28-menu-clover-audit.md) and [Drive PPP project notes](https://docs.google.com/document/d/1M9aEd9S-IN-oH_ZcMB5i5cCFgd5Q2CFCXzACnQxP83k/edit). Update both after further changes.

## 2026-10-28 — Post-CI priorities (green code SHA `23043b5`)

- **Completed verification:** CI run 40639386985 succeeded both quality and PostgreSQL jobs (Nitro build/TypeScript/lint/Vitest + PostgreSQL migrations 0001–0003 and transaction/RLS/worker probes). Runner provisioning issue #7 no longer prevents CI; assess issue closure separately with repository owner.
- **Next P0 visual check:** connect to authorized Coolify deployment for `pppmtl.com`, prove actual running SHA and HTTPS `/healthz`; reproduce and verify a **real mobile** Desserts/category tap, horizontal swipe, sticky navigation, product sheet required-group scrolling and rapid category switching. This was not physically browser-tested from the current environment.
- **Next P0 Clover verification:** on each representative real item (burger/pita/pizza/chicken/trio/combo/dessert), inspect actual linked modifier group order, required min/max, price and identity. Tokens prepared in merchant dashboard are **not** proof of production configuration or real payments; maintain fail-closed payment until durable DB, tenant assertions and webhook/outbox end-to-end release gates succeed (#5/#6/#13).
- **Agent rule:** start GitHub WORKLOG claim before coding; preserve concurrent changes; close/update handoff at end; mirror same verified results into the existing PPP Google Drive handoff document, not a duplicate file.

## 2026-10-28 — Next actionable tasks after cart safety fixes

1. **Source task complete:** `3a584d6` (CI `40644711329` SUCCESS) validates cart lines against actual product min/max, availability, location, quantity 1–50, and safely rejects malformed selections before reaching checkout; stale old cart/reorders are filtered and re-priced. Mobile modal background scroll, Escape handling and product-swap scroll reset were addressed in source.
2. **Highest priority live QA:** confirm actual Coolify app deployed SHA and `/healthz` for this code; real Android/iOS/desktop browser test of category Desserts, horizontal nav, item customization and old-cart behavior. GitHub Actions Coolify fallback is intentionally skipped; native Coolify auto-deploy is separate.
3. **P1 UX follow-up:** notify customers when outdated saved selections/lines are dropped from localStorage on restore; safety is now fail-closed, but silently losing a previously selected item is confusing. Verify focus trapping/scroll behavior on iOS.
4. **Keep payment release gates #5/#6/#13:** confirm actual production role-scoped DB, signed Clover callbacks and durable order/outbox, merchant keys configured in protected environment, TAKATAK identity and controlled refund/reconciliation. Do not activate live checkout based solely on green CI.
5. **Full technical evidence:** [2026-10-28 cart reliability audit](agent-notes/2026-10-28-cart-reliability-audit.md); append updates to the *existing* PPP Pizzeria Drive project handoff and global summary, not duplicate folders.

### 2026-10-28 — Checked off additional server input-safety task

- **Completed in source:** `db58af73` validates untrusted checkout JSON at runtime before creating orders or sanitizing guest identity. New malformed-body tests passed in **CI 40645275982 (success)** together with build, lint and PostgreSQL tenant/atomic-payment probes. It supplements the browser cart guards; do not redo it.
- **Still blocking release:** current Coolify container SHA/health not verified here, no real Android/iOS modal/cart QA or live Clover inventory assertion, production tenant/DB/merchant/outbox gates #5/#6/#13 unresolved. Do not activate payments.

## 2026-10-28 — UX/QA progress after saved-cart and modal repairs

- **Source complete (CI GREEN 40646740316 at `297c0f9`):** customer notice for restored cart removals/updated items, safe cart reconciliation/pricing tests, and keyboard focus trap for cart/customizer with Escape and focus restoration. Read [dated technical audit](agent-notes/2026-10-28-cart-reliability-audit.md).
- **P1 remain:** verify mobile/desktop keyboard, screen reader, swipe/scroll and recovery-notice behavior on actual public build; inspect native Coolify running SHA + `/healthz` instead of assuming CI is a deployment; confirm live Clover inventory choices and prices.
- **P0 remains #5/#6/#13:** durable production DB, scoped TAKATAK authorization, signed Clover webhook and outbox/print/replay safety, controlled real payment/refund. Leave checkout fail-closed pending actual integration evidence.

## 2026-10-28 — Evening go/no-go order

1. **Done in source, tested:** sold-out and cross-restaurant products can no longer escape validation because of an already-filtered menu map; Clover DELIVERY is refused before order creation. Input length guards and regression tests passed full CI `40648225513` at `eff248a211`. Admin malformed-login guard added afterward; verify current full CI.
2. **First external check required now:** inspect authorized native Coolify application `r13hz1mmbi4eeoc6ssxbvxnv` running SHA/container deployment log and `https://pppmtl.com/healthz`. GitHub Actions deployment fallback is intentionally skipped; do not turn it on beside native Coolify. A cached home page does not confirm the running commit.
3. **Then:** real Android/iOS and desktop smoke (Desserts swipe, required Clover options, cross-sell, cart saved-state warning, keyboard focus trap, no asset 404, checkout fail-closed).
4. **Payment release NO-GO until #5/#6/#13:** actual tenant-authorized PostgreSQL, applied migrations and backup/restore, order persistence before redirect, signed merchant-verified webhooks, durable inbox/outbox/worker, printer reconciliation and controlled refund test. No replacement of `ordersPersistAcrossRestarts=false` without wiring and proving all of these.
5. [Detailed source and production checklist](agent-notes/2026-10-28-release-security-gate.md).

## 2026-10-28 — Guest order input boundary (source completed)

DONE: validate guest order read/history/cancel runtime JSON, limit malformed receipt/admin cookies before signature verification and test the safe behavior. CI 40740927778 SUCCESS at 762972778 (both jobs). NEXT: verify native Coolify running SHA, anonymous /dev/menu-audit=401, /healthz=200, webhook GET=405, real mobile menu/cart, approved Canva imagery and rollback. NO-GO real Clover payments until authorized production PostgreSQL, tenant-scoped auth, signed webhook/outbox/worker and controlled charge/refund #5/#6/#13.

## 2026-10-29 — #6 durable order store wired (1e57831)

Source done and tested on real PostgreSQL (see AGENT_HANDOFF.md). Remaining: owner's first controlled real payment + refund on pppmtl.com, then close #6 with that evidence. #5 (TAKATAK identity/entitlements) still open; the tenant is server config for this single-merchant site.

## 2026-11-01 — Owner switch-on steps (source done, off until set)

1. Coolify server back up, redeploy main, confirm `/healthz` + checkout (tip, delivery) + one real pickup payment and refund.
2. Interac: env vars + Twilio + Clover tender "Interac e-Transfer" + Orders write on the REST token (`docs/integrations/interac.md`); first order: compare the register total with the amount received.
3. Sign in with TAKATAK: Google provider in TAKATAK Supabase, Google button on takatak.ca login (takatak-v1), OAuth client, env vars.
4. Couriers: DoorDash Drive + Uber Direct keys and webhooks (`docs/integrations/couriers.md`).
5. Confirm the delivery postal codes in `src/config/delivery.ts`.

## 2026-11-02 — BMO keys (owner)

Follow `docs/integrations/interac.md` › Monday checklist: BMO app redirect + push URL + our public key, Coolify `BMO_*` variables, migration 0004 + grant, Connect BMO on `/admin/interac`, one sandbox request. Then: choose the ID-verification provider for cash (`docs/integrations/cash-verified-accounts.md`).

## 2026-12-09 — Pita Libanais launch gates updated

Resolved from COMPANY-INFORMATION.md master v3: agency phone +1 514-825-2825 vs restaurant phone +1 450-999-4999; NDG H3X 2B6 / 16:00–03:00; Saint-Léonard H1S 1M4 / 11:00–23:00; Hochelaga 3583 Rue Sainte-Catherine E H1W 2E6 is listed for Pita but hours/orderability are unconfirmed. Never copy PPP Pizzeria's temporarily_closed status onto Pita. Historic DD merchant IDs: NDG 28719391 and Hochelaga 33596955; not proof of current status. Keep external Pita links live:false until merchant portals and CTA target are verified. Remaining: Drive admin enable; live DoorDash/Uber Eats/Clover access; owner confirms Hochelaga; Coolify runtime SHA; guest checkout to payment step. No code change justified; CI green on unchanged source SHA. Full details in docs/agent-notes/2026-12-09-pita-libanais-resolution-pass.md.

---

## 2026-12-09 16:40 ET — Pita Libanais verification update

DONE: CI run 48317964794 on fbb0a7fa43a2701d5bc5981ae3d7193aa021e4c5 = SUCCESS; both app build/typecheck/lint/tests and PostgreSQL tenant/durable-order job green. Latest public crawl still lists Pita NDG, Saint-Léonard, Hochelaga, restaurant phone, published NDG/SL hours and “call for hours” at Hochelaga. Direct page reader failed twice; CTA destination/checkout not certified. Drive connector still DISABLED_BY_ADMIN / NOT_AVAILABLE. Keep all external order links live:false. No deploy, purchase, payment, DNS or merchant portal changes. Detailed note: docs/agent-notes/2026-12-09-pita-libanais-ci-page-recheck.md.

---
## 2026-12-11 11:28 HNE — PPP NDG P0 closeout queue (do not mark complete)

- [x] Confirm current main and exact source CI: `c08378f63fd8b76f48650ed127d0b6c55e7a9c6d`, run [48819795621](https://github.com/takatakca/pppmtl/actions/runs/48819795621), SUCCESS 2/2.
- [x] Confirm public LIVE source parity read-only: [run 48720289924 attempt 9](https://github.com/takatakca/pppmtl/actions/runs/48720289924), both apex/www /healthz return exact main SHA; 8/8 GETs HTTP 200.
- [x] Confirm anonymous /orders hydration only: [run 48806879435 attempt 2](https://github.com/takatakca/pppmtl/actions/runs/48806879435), No orders after hydration on both hosts, no JS errors; no real customer receipt history tested.
- [x] Close stale PR #71 without merge; update PR #78 exact-head CI state (run 48825025958 SUCCESS 2/2), keep #78 draft/unmerged because parser is not integrated/accepted.
- [ ] Operator — resource `r13hz1mmbi4eeoc6ssxbvxnv`: provide redacted read-only Coolify deployment/events/logs and DB evidence: active revision/readiness, migration ledger, role/RLS, last backup + restore test, worker/outbox/scheduler, webhook presence/config status (never secret value), printer queue/physical print evidence, SMTP transport/delivery evidence. No restart or deploy.
- [ ] Matt — written approval/correction of Poutine Steak $7.56 master vs $9.00 Clover; whole cheesecake $60.00 master vs $66.58 Clover; approve official images for Pizza Tacos, Combo #5, Combo #7 and Cheesecake Fraise; confirm canonical weekly hours, address/postal code and each marketplace's actual store ID/orderability. No catalog/merchant changes before decision.
- [ ] Existing customer order history — perform read-only check only inside an authorized existing browser that already holds a signed PPP receipt cookie; do not create an order or use phone/email as a substitute.
- [ ] Workspace admin — enable Google Drive connector (currently DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false); then copy current audit note into existing PPP journal and verify by re-reading.
- [ ] Six production operations remain unproven (0/6): production PostgreSQL/RLS/backup restore; durable Clover order/payment; signed webhook replay/idempotency; refund; kitchen print-once; SMTP receipt delivery. No purchase, order, payment, refund or email undertaken in this task.


## 11 décembre 2026, 11 h 30 HNE — OOEUF NDG (ne pas fermer)

- [x] PR #43 fusionnée; main `cf2880100b03c502bc53d6a2dc852ab9ee004941`.
- [x] CI exact main [48825709412](https://github.com/takatakca/pppmtl/actions/runs/48825709412) SUCCESS 2/2.
- [x] Vérifier le workflow de déploiement correspondant : [48825788960](https://github.com/takatakca/pppmtl/actions/runs/48825788960) SKIPPED; ne pas activer la voie de secours ni lancer un déploiement manuel.
- [x] Reconfirmer dans le source OOEUF NDG Uber Eats et DoorDash `live:false`; test de régression vert.
- [x] Lire la preuve GET-only : deux `/healthz` HTTP 200 et 8/8 GET HTTP 200; runtime SHA `c08378f...`. Le log marque `equals_target=False` face à son `target_main`; comparaison c083→cf288 = 6 commits documentation-only. Ne pas décrire comme un exact SHA parity test.
- [ ] Opérateur infrastructure : fournir GET horodaté de `/marques/ooeuf` sur apex + www avec statut, SHA, hash du corps et état des liens; joindre l'état/journal natif Coolify en lecture seule pour resource `r13hz1mmbi4eeoc6ssxbvxnv`.
- [ ] Opérateur marchand : fournir la confirmation read-only du menu/options Clover 6280, résoudre l'adresse et les horaires divergents de Uber Eats et confirmer pickup/livraison avec zone de test non personnelle approuvée; confirmer DoorDash 34525477 (actuellement « OOeuf is not active »). Garder les liens masqués tant que non prouvés.
- [ ] Administrateur espace ChatGPT : réactiver Drive (`DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`), puis synchroniser et relire les notes; aucune synchro prétendue.
- [ ] Ne pas fermer OOEUF NDG avant les preuves opérateur ci-dessus. Aucun achat, commande, paiement, remboursement ni email.


## 11 décembre 2026, 11 h 40 HNE — OOEUF : preuve publique fraîche

Les deux fiches [apex](https://pppmtl.com/marques/ooeuf) et [www](https://www.pppmtl.com/marques/ooeuf) ont été ouvertes aujourd'hui. Le bloc principal OOEUF ne montre qu'un CTA vers Clover 6280; pas de boutons Uber Eats/DoorDash OOEUF. Le footer partagé du site PPP présente toutefois des liens génériques PPP Direct/Uber Eats/DoorDash/Skip : les deux liens marketplace testés pointent vers PPP Pizzeria (NDG), et non OOEUF. Owner doit décider de masquer ou d'étiqueter ce groupe dans les pages `/marques/$brandId`; aucun changement sans décision.

La page Clover 6280 est JS-only au lecteur. Uber Eats OOEUF NDG indique Delivery unavailable, H4B 2V5, 16:30–03:15 (contre H3X 2B6, 16:00–03:00 dans PPP); DoorDash 34525477 affiche OOeuf is not active. Uber/DD restent `live:false`.

Sonde GET-only [48720289924 attempt 11](https://github.com/takatakca/pppmtl/actions/runs/48720289924), job 150130884025 : 8/8 GET HTTP 200 sur apex/www; /healthz sert SHA `78202d4...`. Journal indique `equals_target=False` contre l'ancien `target_main=84cb2f...`; compare 78202d4→main `c3ae16f...` = 5 commits docs-only, aucun changement de code applicatif. Main CI [48827426745](https://github.com/takatakca/pppmtl/actions/runs/48827426745) était encore pending au dernier contrôle; CI précédent [48826997414](https://github.com/takatakca/pppmtl/actions/runs/48826997414) SUCCESS 2/2. Les jobs Coolify du main précédent étaient SKIPPED; preuve de l'état natif et GET direct de /marques/ooeuf hash/SHA restent à fournir.

Blocages : décision owner footer; opérateur Coolify fournit GET horodaté /healthz + /marques/ooeuf sur deux hôtes et état resource read-only; opérateur marchand confirme Clover/Uber/DD; Drive est `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`, aucune synchro. Statut NON FINALISÉ; aucun achat/commande/paiement/remboursement/déploiement/email.

- [ ] Owner PPP : décider si la liste Order globale du footer (Uber Eats/DoorDash/PPP Direct/Skip vers les magasins PPP) doit être masquée ou clairement marquée « PPP Pizzeria » sur `/marques/ooeuf`; liens testés Uber/DD vont vers PPP, pas OOEUF.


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

- [ ] Bloqueurs owner/opérateurs ci-dessus; garder le statut OOEUF NON FINALISÉ jusqu'à preuve publique / merchant / Coolify et décision footer.


## 11 décembre 2026 — OOEUF NDG, revalidation 12:20 HNE

Main `94184988c0da0b6f1196c38b20344e12931eaa16`; CI exact [48835312427](https://github.com/takatakca/pppmtl/actions/runs/48835312427) SUCCESS 2/2; workflow Coolify [48835555915](https://github.com/takatakca/pppmtl/actions/runs/48835555915) SKIPPED. PR #43 fusionnée à `e286613...`. Preuve GET-only [48720289924 tentative 14](https://github.com/takatakca/pppmtl/actions/runs/48720289924/attempts/14), job 150159437809 : apex+www /healthz HTTP200, SHA servi `07a81de...`; les autres trois routes sur les deux hôtes aussi HTTP200 (8/8). Le compare 07a81de→941849 est 2 commits ahead/0 behind, deux fichiers documentaires seulement : le code LIVE est donc identique au code applicatif main, sans égalité du SHA complet. Le script affiche un comparator false périmé car il compare à l'ancien `84cb2f...`; les SHA `served=` sont bien `07a81de...` sur les deux domaines.

Fiche OOEUF ouverte aujourd'hui : CTA principal Clover seul; footer partagé PPP présente PPP Direct/Uber/DD/Skip, dont Uber et DoorDash pointent vers PPP Pizzeria, pas OOEUF. Clover 6280 est JS-only pour le lecteur, donc parcours inconnu. Uber OOEUFS EXPRESS NDG indique Delivery unavailable, H4B 2V5 /16:30–03:15, Pickup tab sans test; son menu contient d'autres familles de plats et Big Matt 12,00 $ contre 10,00 $ sur la fiche OOEUF. L'association du store à la cuisine NDG reste à confirmer. DoorDash 34525477 inaccessible au lecteur aujourd'hui; le dernier contrôle officiel lisible le 10 décembre disait « OOeuf is not active ». Les deux marketplaces restent `live:false` dans le source et le test. Owner doit décider du libellé/footer. Drive : `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`, aucune synchro.

Bloqueurs : (1) owner décide masquer ou annoter les liens de footer PPP; (2) Matt/opérateur marchand vérifie Clover 6280, l'identité/menu/prix/adresse/heures/canaux Uber, et le statut DoorDash 34525477; (3) opérateur Coolify fournit logs/état natifs read-only et GET horodaté /healthz + /marques/ooeuf apex/www; (4) admin Workspace réactive Google Drive puis sync et relecture. Aucun achat/commande/paiement/remboursement/déploiement/email/PII.

- [ ] Owner footer decision, merchant portal confirmations (Clover 6280 / Uber UUID and mismatch / DoorDash 34525477), Coolify read-only snapshot, and Workspace Drive enablement remain prerequisites. Do not close.


## OOEUF NDG — reprise du 11 décembre 2026, 12:50 HNE

- [ ] **Owner PPP** : décision écrite sur le footer partagé des pages brand : masquer le bloc Order ou étiqueter ses destinations comme PPP Pizzeria. Les liens Uber/DoorDash du footer OOEUF ouvrent PPP Pizzeria.
- [ ] **Matt / opérateur marchand** : confirmer Clover 6280 + menu/options; confirmer que l'Uber UUID 6cbb374c-c3a2-5951-b88c-11142bd5121a est réellement OOEUF NDG et résoudre H4B 2V5 / 16:30–03:15 / Big Matt 12 $ contre H3X 2B6 / 16:00–03:00 / 10 $; confirmer pickup/livraison seulement avec zone non personnelle préalablement approuvée; confirmer statut actuel DoorDash 34525477. Garder les deux liens live:false.
- [ ] **Opérateur Coolify** : snapshot read-only horodaté du resource r13hz1mmbi4eeoc6ssxbvxnv, plus GET apex/www /healthz et /marques/ooeuf avec HTTP, SHA et hash du corps; aucun redémarrage/déploiement.
- [ ] **Administrateur Workspace/ChatGPT** : activer Google Drive (actuellement DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false), puis synchroniser la note d'audit existante et vérifier par relecture. Aucune synchro n'est prétendue avant activation.
- [ ] Vérifier à nouveau le SHA servi après tout déploiement officiellement autorisé. Main actuel 19db963...; CI [48839963330](https://github.com/takatakca/pppmtl/actions/runs/48839963330) SUCCESS 2/2; Coolify [48840091867](https://github.com/takatakca/pppmtl/actions/runs/48840091867) SKIPPED; runtime attempt 16 148082853..., 8/8 GET HTTP 200, compare docs-only.

**Ne pas fermer cette tâche** tant que les quatre validations ci-dessus ne sont pas acquises. Note détaillée : [audit OOEUF NDG](https://github.com/takatakca/pppmtl/blob/main/docs/agent-notes/2026-12-11-ooeuf-ndg-live-audit.md).


## OOEUF NDG — recheck du 11 décembre 2026, 13:05 HNE

- [ ] **Owner PPP** : décision écrite sur le footer Order partagé (masquer sur pages marque ou étiqueter « PPP Pizzeria »); décider si les 10 articles de déjeuner restent téléphoniques ou doivent entrer dans Clover.
- [ ] **Matt / opérateur marchand** : confirmer Clover 6280 + menu/options; résoudre adresse H3X 2B6 vs H4B 2V5, 16:00–03:00 vs 16:30–03:15 et Big Matt 10 $ vs 12 $; confirmer que le store Uber UUID 6cbb374c-c3a2-5951-b88c-11142bd5121a appartient bien à OOEUF NDG et vérifier le catalogue; confirmer le bon store DoorDash entre 34525477 et la piste 27870472, avec adresse et horaires. Ne saisir aucune adresse personnelle; si un postal de test est nécessaire, obtenir d'abord l'accord owner pour un code non personnel. Garder les liens live:false jusque-là.
- [ ] **Opérateur Coolify** : snapshot read-only horodaté du resource r13hz1mmbi4eeoc6ssxbvxnv (révision/image/container/health/logs/events), plus GET /healthz et /marques/ooeuf sur apex/www avec code HTTP, SHA et hash de corps; aucun restart/deploy.
- [ ] **Administrateur Workspace/ChatGPT** : activer Google Drive (DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false) puis synchroniser et relire la note. Aucune synchronisation n'est revendiquée.
- [ ] **Administrateur GitHub** : confirmer Settings → Branches pour main (API metadata protected=false); aucune setting modifiée.
- [ ] Après un déploiement autorisé et vérifiable, refaire la sonde sur le SHA exact. Current main 976877... CI [48843409990](https://github.com/takatakca/pppmtl/actions/runs/48843409990) SUCCESS 2/2; deploy [48843547365](https://github.com/takatakca/pppmtl/actions/runs/48843547365) SKIPPED; current public proof attempt17 serves 69cc436..., 8/8 GET 200, docs-only compare.
  
Ne pas fermer OOEUF NDG tant que les actions ci-dessus ne sont pas acquises. [Audit détaillé](https://github.com/takatakca/pppmtl/blob/main/docs/agent-notes/2026-12-11-ooeuf-ndg-live-audit.md).


## OOEUF NDG — reprise du 11 décembre 2026, 13:31 HNE

- [ ] **Owner PPP** : décision écrite sur footer Order partagé (masquer sur pages marque ou étiqueter canaux PPP Pizzeria); confirmer si les 10 produits déjeuner restent appel téléphonique / non online ou si une préparation d'ajout Clover est souhaitée après validation marchand.
- [ ] **Matt / opérateur marchand** : confirmer Clover 6280 + menu/modificateurs; adresse canonique H3X 2B6 vs H4B 2V5; heures 16:00–03:00 vs 16:30–03:15; prix Big Matt 10 $ vs 12 $; confirmer portée du store Uber UUID 6cbb374c-c3a2-5951-b88c-11142bd5121a et pickup/livraison; confirmer DoorDash ID + adresse + horaires, 34525477 vs piste 27870472. Ne pas entrer une adresse personnelle; aucun panier/commande test. Garder Uber/DD live:false.
- [ ] **Opérateur Coolify / réseau** : résoudre le split de SHA public, apex b8641ade... / www 08270cf..., malgré 8/8 HTTP200 et sans delta applicatif vers main; snapshot read-only du resource r13hz1mmbi4eeoc6ssxbvxnv et GET apex/www /healthz + /marques/ooeuf avec HTTP, SHA, hash corps, mapping révision/domain. Le test GET doit échouer sur SHA différent par hôte; corriger TARGET_MAIN obsolète 84cb2f uniquement par PR contrôlé.
- [ ] **Administrateur Workspace** : réactiver Drive (DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false), puis copier et relire cette note. Aucune synchronisation revendiquée.
- [ ] **Administrateur GitHub** : vérifier Settings → Branches / rulesets, car API main protected=false et le détail protection retourne 403; aucune setting modifiée.
- [ ] CI exacte sur le nouveau commit d'audit doit être SUCCESS 2/2; Coolify ne doit pas être déclaré déployé à partir d'un run SKIPPED.
- [ ] Nouveau probe read-only seulement quand autorisé par la voie existante; confirmer égalité des SHAs avant de déclarer cohérence runtime.

**Ne pas clôturer OOEUF NDG.** [Note de preuves détaillée](https://github.com/takatakca/pppmtl/blob/main/docs/agent-notes/2026-12-11-ooeuf-ndg-live-audit.md).


## OOEUF NDG — tâche mise à jour, 11 décembre 2026, 13:45 HNE

- [ ] **Owner PPP** : décision écrite footer commun (masquer sur pages marque ou étiqueter canaux PPP Pizzeria) et confirmer le caractère téléphone seulement des dix déjeuners.
- [ ] **Matt / opérateur marchand** : confirmer Clover 6280 + modificateurs; H3X/16:00–03:00 vs Uber H4B/16:30–03:15; Big Matt 10 $ vs 12 $; pickup/livraison et catalogue Uber UUID 6cbb374c-c3a2-5951-b88c-11142bd5121a; ID/address/hours DoorDash (34525477 ou 27870472). Aucun PII ou panier/commande test.
- [ ] **Opérateur Coolify** : snapshot read-only resource r13hz1mmbi4eeoc6ssxbvxnv, mapping domaines/révision/conteneur/health/logs/events. SHA public maintenant exact/égal sur apex+www (strict probe 48850679234), mais journaux natifs restent absents.
- [ ] **Workspace admin** : Drive DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false; réactiver puis sync et read-back. Aucune sync faite.
- [ ] **GitHub admin** : examiner branch protection main (protected=false; endpoint 403).
- [ ] **PR #80** : maintenir DRAFT; head 46f41cc; CI 48850679122 SUCCESS 2/2 et sonde stricte 48850679234 SUCCESS; patch pas encore mergé.

Garder cette tâche ouverte. Voir [audit OOEUF](https://github.com/takatakca/pppmtl/blob/main/docs/agent-notes/2026-12-11-ooeuf-ndg-live-audit.md).


## OOEUF NDG — tâche réactualisée 11 décembre 2026, 17:50 HNE

- [ ] **Owner PPP** : décision écrite footer global (masquer sur OOEUF ou étiqueter canaux PPP Pizzeria); confirmer si les 10 déjeuners restent appel téléphonique seulement.
- [ ] **Matt / Clover** : vérifier store 6280, menu/options/modificateurs et disponibilité du CTA; fournir confirmation en lecture seule.
- [ ] **Matt / Uber** : confirmer adresse H3X vs H4B, heures 16:00–03:00 vs 16:30–03:15, Big Matt 10 $ vs 12 $, scope catalogue, pickup/livraison et identité du UUID 6cbb374c-c3a2-5951-b88c-11142bd5121a. Aucun renseignement personnel à fournir; tout code postal test doit être non personnel et approuvé avant usage.
- [ ] **Matt / DoorDash** : confirmer ID marchand OOEUF NDG entre 34525477 et 27870472, adresse/horaire/statut du bon store via portail officiel.
- [ ] **Coolify operator** : snapshot read-only horodaté du resource r13hz1mmbi4eeoc6ssxbvxnv (domain mapping, revision/image/container, health/readiness, release events/logs); SHA live exact 3dd745f est prouvé sur apex et www, 10/10 GET200, mais preuve native Coolify manque.
- [ ] **Workspace admin** : réactiver Drive (DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false), copier et relire la note. Aucune sync effectuée.
- [ ] **GitHub admin** : vérifier/protéger main, API protected=false, rulesets [] et branch-protection detail 403.
- [ ] **PR #82** : garder DRAFT/UNMERGED; current-main base 3dd745f, CI 48892512207 SUCCESS 2/2, strict probe 48892512200 SUCCESS 10/10; PR #80 fermée UNMERGED superseded.

Garder cette tâche ouverte jusqu'à preuve owner/marchand et snapshot opérateur. [Note d'audit](https://github.com/takatakca/pppmtl/blob/main/docs/agent-notes/2026-12-11-ooeuf-ndg-live-audit.md).
