## PPP — Angle D release evidence — 14 décembre 2026

**NO-GO LIVE.** Main `9f1b6d5c046d6e56387f2a853897f3706c01b54a` has CI [49319083110](https://github.com/takatakca/pppmtl/actions/runs/49319083110) SUCCESS, but no exact production promotion evidence. The latest deep-read-only probe #105 [49321482335](https://github.com/takatakca/pppmtl/actions/runs/49321482335) made 18 × GETs to apex/www; all 36 returned HTTP200 and all reported `f370132716fa21c76c6562586e5fc058877fc059`, not main `9f1b6d5c046d6e56387f2a853897f3706c01b54a`. `deep` / database readiness fields absent; probe invalid; no mutation/auth.

PR #98 current public hydrated attempt3 passed 48/48 and mobile catalog 173 with Noel not orderable; public SSR /menu still lists 174 products and Noël at $434.88 with Add. Thus partial live UI/catalog improvement on f370 is not full surface consistency or current-main proof.

Deploy workflow latest [49321783616](https://github.com/takatakca/pppmtl/actions/runs/49321783616) SKIPPED. Diagnostic [49319083109](https://github.com/takatakca/pppmtl/actions/runs/49319083109): fallback switch false/unset; webhook and API token missing; native Coolify GitHub App not exposed to Actions. Do not enable the fallback or guess a deploy path. Require owner-approved target + operator read-only resource/mapping/branch/image SHA/digest/event/log/readiness/rollback snapshot first. No HTTP503 received in this pass.

Six actual production attestations remain 0/6. Google Drive unavailable; nothing synced. Full recheck: `docs/agent-notes/2026-12-14-ppp-angle-d-independent-readonly-recheck.md`.

## OOEUF NDG — publication / mapping domaine 14 décembre 2026 — 02 h 04 HNE

- Main de base `6e57d7bc9731f784998944eaf94e1c7755927d3f`; CI `49231981981` PENDING; dernier deploy workflow [49231987515](https://github.com/takatakca/pppmtl/actions/runs/49231987515) SKIPPED. Aucun deploy/restart ou accès Coolify natif.
- Compare dernier runtime `ae555f102112fd0a69e0fa07660c889e158552e5` → main : 18 commits/0 behind, sept chemins documentaires seulement; aucun delta app. Sonde 10/10 GET 200 du 13 décembre concernait `pppmtl.com`/`www.pppmtl.com`, pas OOEUF.
- Apex `ooeuf.ca` crawlé aujourd'hui : 193 articles / 17 catégories, NDG+SL, heures affichées 11–23, noms de location « Bin Molle & Bin Dure »; /order menu global; points Rewards non actifs, cartes-cadeaux sans achat online, app preview demo.
- `www.ooeuf.ca` crawl daté de trois jours : page déjeuner Montréal-Nord+SL, 6241 Bd Léger H1G 6K8 et 5839 Jean-Talon E H1S 1M4; 514-458-4587 / WhatsApp 450-999-4999; aucun Somerled/NDG listé.
- Source main mappe www et apex sur la même marque OOEUF (`resolveBrandId` retire www); source root BrandStorePage attend deux rails de menu marque + extras téléphoniques, NDG 16–03, alors `/order` et registry affichent encore PPP NDG. Public apex/www ne concorde pas clairement. Cause exacte et runtime SHA inconnus.
- GET `/healthz` de l'apex et du www OOEUF inaccessible au lecteur Web; cette erreur de lecteur ne prouve pas l'indisponibilité. Opérateur doit fournir mapping + SHA/digest/logs redacted/read-only ou GET horodaté exact avant toute intervention.
- Uber/DD OOEUF restent live:false; DoorDash 34525477 dit « OOeuf n'est pas actif ». Pas d'activation, d'adresse privée ou de panier.
- Drive `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`. Aucun reset, email, achat, commande, paiement, merchant write, secret, DNS, deploy ou restart.


---
## OOEUF NDG — vérification de publication 13 décembre 2026, 16 h 07 HNE

- `main` = `9fc3c431329a32bbfb22d5232d475dbf0188150f`; CI [49070587513](https://github.com/takatakca/pppmtl/actions/runs/49070587513) SUCCESS 2/2.
- Preuve [job 151239191942 / run 48892512200 attempt 31](https://github.com/takatakca/pppmtl/actions/runs/48892512200/job/151239191942) : 10/10 routes HTTP 200 sur apex/www à 16:07:53–16:07:55 HNE. `/healthz` renvoie `ae555f102112fd0a69e0fa07660c889e158552e5` sur les deux hôtes; main attendu `9fc3c431...`; hôtes égaux entre eux mais exact-main check false, deux erreurs SHA seulement.
- Git compare ae555f→9fc3 est de 2 commits docs-only, aucun fichier app. La version applicative servie correspond donc au code applicatif actuel; **le SHA complet de main n'est pas servi**.
- Déploiement Coolify runs `49117563526`, `49117914168`, `49118031604`, `49118188910` : SKIPPED. Runtime HTTP observé; native deployment state/events/logs non inspectés. Ne pas activer de fallback concurrent, ni redémarrer ou déployer manuellement.
- Sonde anonyme GET-only, sans cookie/auth, contents read-only. Pas de POST, panier, achat, commande, paiement ou action marchande.
- OOEUF route `/marques/ooeuf` HTTP 200 sur les deux domaines. Le CTA mène à Clover 6280 (web reader JS only); footer marketplace mène PPP Pizzeria plutôt qu'OOEUF. Uber direct OOEUFS EXPRESS listing a des différences d'adresse/heures/prix et requiert une adresse pour statuer sur delivery. Les deux liens OOEUF externes restent `live:false`.
- Matt refuse le reset OOEUF (13 décembre 2026, 11:07 HNE). Aucun reset; cette règle est permanente dans la présente relève.

---
## OOEUF NDG — vérification de publication 12 décembre 2026 — 23 h 42 HNE (13 décembre 2026, 04:42 UTC)

- Main exact : `ae555f102112fd0a69e0fa07660c889e158552e5`; CI [49054987224](https://github.com/takatakca/pppmtl/actions/runs/49054987224) SUCCESS 2/2.
- Preuve runtime exacte : [run 48892512200 attempt 25 / job 150924885930](https://github.com/takatakca/pppmtl/actions/runs/48892512200/job/150924885930). `git ls-remote` a résolu le main attendu; `/healthz` sur apex et www HTTP 200 avec le SHA exact; `/orders`, `/support/order`, `/locations/saint-leonard`, `/marques/ooeuf` HTTP 200 sur les deux domaines, 10/10. Marqueurs OOEUF/Big Matt/Clover présents, zéro échec.
- Workflows Coolify `49055064479`, `49061335077` et `49061337471` : SKIPPED. La preuve HTTP établit la version publique réellement servie; elle ne fournit pas les événements/logs natifs Coolify ni l'image/conteneur actif de `r13hz1mmbi4eeoc6ssxbvxnv`. Opérateur : fournir le snapshot read-only expurgé; ne pas relancer ni redémarrer.
- Sonde anonyme, GET-only, contents:read, checkout sans credentials persistants; aucune écriture marchand, cookie, authentification, POST, panier, checkout, commande ou paiement. Les SHA de release apex/www sont identiques; les hashes HTML diffèrent malgré leur taille identique, donc aucune identité octet pour octet du SSR n'est revendiquée.
- Configuration OOEUF : Uber Eats UUID `6cbb374c-c3a2-5951-b88c-11142bd5121a` et DoorDash 34525477 restent masqués `live:false`. La page web publique expose Clover et le footer PPP partagé; décisions owner et preuves marchandes manquent. Production PPP demeure 0/6.

---
## PPP Saint-Léonard — publication / health (11 décembre 2026 — contrôle ~13 h 15 HNE)

- Main `9f1d13ee0dd2c5eec858c9514f2efdb0bc117601`; CI exacte [48845083102](https://github.com/takatakca/pppmtl/actions/runs/48845083102) SUCCESS 2/2. Workflow Coolify [48845187268](https://github.com/takatakca/pppmtl/actions/runs/48845187268) SKIPPED. Logs/events Coolify natifs et révision du conteneur non disponibles; aucune publication du dernier HEAD revendiquée.
- LIVE [48720289924 attempt 17](https://github.com/takatakca/pppmtl/actions/runs/48720289924/attempts/17): deux hôtes, /healthz 200 status ok, servi SHA `69cc43609cc97f019706b49404b9c4889fc614f0`, 8/8 GET 200. Compare au main = 5 commits docs-only, 0 behind, aucun fichier app modifié; code app équivalent, SHA Git complet différent.
- Sonde anonyme GET seulement, workflow contents:read, checkout persist-credentials=false; aucun POST/cookie/auth/checkout/commande/paiement. Comparator TARGET_MAIN 84cb2f46 obsolète; utiliser `served=`, pas l'ancien booléen.
- Main non protégé / required checks off; admin à examiner les règles. Aucun deploy/restart/secrets/DNS changé.
- Saint-Léonard config locale emptyOrdering / not-published; page indique « Online ordering unavailable here ». Marketplace Uber livraison zone-dépendante et contradictoire avant adresse; DD 33598081 non confirmé. Ne pas présenter de canal actif.
- Production 0/6, pas d'attestation de migrations/RLS/backup, Clover, webhook, refund, printer/worker ou receipt. Aucune email; preuves SMTP seulement préexistantes expurgées ou sink non délivrant.
- Action opérateur : snapshot read-only expurgé ressource `r13hz1mmbi4eeoc6ssxbvxnv`. Voir [note de réaudit](agent-notes/2026-12-11-ppp-saint-leonard-recheck-1315.md).

---

## PPP Saint-Léonard — contrôle de publication (11 décembre 2026 — contrôle ~12 h 56 HNE)

- Main contrôlé 69cc43609cc97f019706b49404b9c4889fc614f0; CI exacte [48841371876](https://github.com/takatakca/pppmtl/actions/runs/48841371876) SUCCESS 2/2. Fallback GitHub → Coolify [48841752714](https://github.com/takatakca/pppmtl/actions/runs/48841752714) SKIPPED. Le workflow de fallback est optionnel et soumis à variable/secret; il n'a pas été déclenché. Ne pas conclure au succès ou à l'échec de Coolify natif sans son état/logs/événements.
- Dernier health probe runner [48720289924 attempt 16](https://github.com/takatakca/pppmtl/actions/runs/48720289924/attempts/16): 8/8 GET HTTP 200 sur les domaines apex/www; health status ok; SHA servi 14808285307fc0b8f71fc474b5dfe7b6c724db9f. Compare vers le main contrôlé = 3 commits docs-only, aucun code applicatif différent, SHA complet distinct.
- Le dernier runner est anonyme, GET-only, contents:read et checkout sans credentials persistants; aucun POST/panier/checkout/paiement/commande. Le marqueur comparateur MAIN_RELEASE_MATCHES_BOTH=False est périmé (constante ancienne 84cb2f46); lire les valeurs réelles served=.
- Le main n'est pas protégé, required checks off. Décision admin nécessaire avant modifier les règles. Pas de deploy, restart, secret ou DNS modifié.
- Opérateur doit renvoyer un export Coolify redacted/read-only de la ressource r13hz1mmbi4eeoc6ssxbvxnv, incluant SHA/image/container/readiness/events/logs et preuves PostgreSQL/RLS/backup/worker/webhook/printer/SMTP. Aucun secret, token, cookie ou PII.
- Saint-Léonard n'a pas de canal local activé (emptyOrdering, menuScope: not-published); page publique affiche « Online ordering unavailable here ». Ne pas présenter une disponibilité marketplace comme confirmée.
- Production non certifiée : six gates 0/6. Gmail/email strictement interdit par le mandat; SMTP ne peut être prouvé qu'avec une trace déjà existante et expurgée ou un sink non délivrant.

Dossier détaillé : [PPP Saint-Léonard recheck](agent-notes/2026-12-11-ppp-saint-leonard-recheck-1256.md).

---

## 11 décembre 2026, 12 h 33 HNE — PPP Saint-Léonard : main CI verte, canaux réconciliés, 100 % bloqué

### Preuve publique / runtime

- [48720289924 attempt 15](https://github.com/takatakca/pppmtl/actions/runs/48720289924/attempts/15), job `150161418197`, 12:23 HNE : 8/8 GET HTTP 200 sur apex/www, santé ok, SHA runtime `07a81de39dd5f0c28af99d144a74cd3ee569e131`. Main `54874fc` a trois commits documentaires après ce SHA; aucun changement app. Code application live = source app main, SHA complet de runtime behind docs only.
- Lien Saint-Léonard actuel : [menu Uber Eats](https://www.ubereats.com/ca/store/ppp-pizzeria-saint-leonard/Yn0J8I-0V_KOwWpxmErSZw), mais la page locale dit « Online ordering unavailable here ». Uber affiche « Delivery unavailable » sans adresse et Pickup tab; disponibilité non testée. `/order` sélectionne NDG.
- DoorDash: index ancien d'ID `33598081` paraît montrer une offre, mais page directe inaccessible; contradiction avec statut marchand inactif du 10 décembre. Ne pas activer sans confirmation officielle.

### CI / déploiement

- HEAD main `54874fc0e19c0c2d91b638d1298567c5f9574b0b`; CI [48837299499](https://github.com/takatakca/pppmtl/actions/runs/48837299499) SUCCESS 2/2.
- Fallback Coolify [48837469400](https://github.com/takatakca/pppmtl/actions/runs/48837469400) SKIPPED. Aucun accès logs/queue natifs; aucun deploy/restart ou activation du fallback.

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

### Preuve publique GET-only

- Run [48720289924, tentative 11](https://github.com/takatakca/pppmtl/actions/runs/48720289924/attempts/11), job `150130884025`, 11:37:27–28 HNE : apex + www, endpoints /healthz, /orders, /support/order et /locations/saint-leonard tous HTTP 200; health ok; SHA servi `78202d4b8bbce17d3124b359603eeea0d3958dea` sur les deux. SSR Saint-Léonard sans DoorDash `33598081` ni NDG `28040070`.
- Compare runtime SHA → main est documentation-only : le code applicatif du runtime correspond au code source main, mais le SHA complet main n’a pas été vu dans /healthz.

### CI / déploiement

- Main exact `c3ae16f619436a7a34bd593b9f3c09ae863f4786`; CI [48827426745](https://github.com/takatakca/pppmtl/actions/runs/48827426745) PENDING au relevé. Parent 7e919ef CI [48826997414](https://github.com/takatakca/pppmtl/actions/runs/48826997414) SUCCESS 2/2.
- Fallback Coolify [48827285192](https://github.com/takatakca/pppmtl/actions/runs/48827285192) SKIPPED sur 7e919ef; pas de deployment proof pour le nouveau HEAD. Ne pas activer fallback ni déployer manuellement.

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

## 2026-12-11 — OOEUF NDG after PR #43 merge (runtime proof BLOCKED)

- Merge commit `e286613cc65871e35b99a457d80560435e9ace7a`; PR-head CI `48814663760` SUCCESS 2/2; post-merge main CI `48815044660` SUCCESS 2/2.
- Coolify deploy workflow run `48815203026` for this exact merge commit is SKIPPED. The historical native Coolify auto-deploy path is documented, but no current read-only panel/log access or exact running SHA is available. Do not enable Actions fallback as a workaround.
- GET `/healthz` on apex and www remains inaccessible via public web reader; audit-container DNS resolution also fails. Runtime HTTP status, body and source SHA remain UNKNOWN. Old crawls of both OOEUF pages still contain Clover/Uber Eats/DoorDash CTAs; do not treat crawls as proof of current content.
- Source main has Uber Eats and DoorDash NDG `live:false`. The PR merged only docs plus a regression guard; no active merchant channel was enabled.
- **Owner/operator gate:** provide timestamped read-only GET `/healthz` results and exact native Coolify running SHA for both hosts, then inspect current OOEUF page output and native deployment logs. Merchant portal confirmation is separate. No deploy request or runtime config change performed.
## 2026-12-11 10:25 HNE — OOEUF NDG deployment proof (BLOCKED)

- Main HEAD 569920ec1801d848e9746f8cebf3b4c1d3ff0599; PPPMTL CI 48800915992 SUCCESS 2/2.
- Coolify Actions deploy workflows for this HEAD are SKIPPED (latest observed 48807153063). Native Coolify is the documented historical mechanism; no current authenticated read-only Coolify access / deployment logs are available. Do not turn on Actions fallback alongside native auto-deploy.
- Direct public /healthz cannot be retrieved by the web reader; audit container DNS resolution fails for apex and www. Runtime status / body / SHA are UNKNOWN. Public OOEUF page snapshots still include Clover / Uber / DoorDash CTAs but are crawls 5 days / 1 day old, not direct proof of current deployment.
- Current main source marks Uber Eats and DoorDash NDG live:false. The stale PR #43 head would re-enable Uber Eats; a history-preserving sync is being checked via a fresh exact-head CI. Do not merge old head or claim LIVE.
- **Owner / operator gate:** Matt / operator supplies an authorized timestamped GET-only /healthz response and exact Coolify running SHA for pppmtl.com and www.pppmtl.com, plus native deployment status / log reference. After SHA match, verify current OOEUF page hides unverified marketplaces and Clover / merchant flow under an approved read-only path. No deployment command or configuration changed.

## 2026-12-11 09:12 HNE — latest runtime verification attempt (BLOCKED)

- Public site pages are readable, but current `/healthz` could not be independently retrieved. The web reader refused the endpoint and the audit container failed local DNS resolution for `pppmtl.com`. Treat the runtime HTTP status/body/SHA as **UNKNOWN**, not as an outage.
- `/order` serves a public menu/cart shell; no checkout/order/payment was submitted. `/orders` remained at “Loading orders…” and order receipt/track behavior is not certified.
- Obtain a timestamped read-only probe or authorized Coolify runtime record for both hosts and compare exact served SHA with main. Do not enable the Actions fallback or modify native Coolify settings to work around unavailable visibility.
- No secrets/values, DB, merchant, webhook, printer, DNS, production configuration or deployment were accessed or changed. See `docs/agent-notes/2026-12-11-ppp-public-live-audit.md`.

## 2026-12-10 17:06 HNE — post-closeout branch refresh

- Main is documentation commit c41f3b257250dc171f62f7825281edb0353fcd23; its CI [48658614364](https://github.com/takatakca/pppmtl/actions/runs/48658614364) completed SUCCESS 2/2. Coolify fallback runs [48658663691](https://github.com/takatakca/pppmtl/actions/runs/48658663691) and [48658757354](https://github.com/takatakca/pppmtl/actions/runs/48658757354) were SKIPPED. No runtime SHA proof after application merge #49.
- Concurrent PR #47 (PPP Express/Voice) advanced to head 34f8d6edacb9bc451bbd23a8d4b09ee20cabe229. Compare with current main: 7 commits ahead / 1 behind; GitHub marks it dirty / not mergeable. Exact latest-head CI has no green run. Earlier green run 48657767135 belongs to an older head 16775b8649cc92d9c6caff333a7d2a275eddfd16 and is not reusable. Keep #47 draft; no merge or rebase. Browser/microphone/mobile acceptance remains unrun.
- Concurrent PR #50 is Pita Libanais branding/location data, not PPP public work. It was not modified or merged. Its observed CI run [48658541956](https://github.com/takatakca/pppmtl/actions/runs/48658541956) failed TypeScript; this separate brand change remains outside this PPP closeout.
- Other distinct-brand PRs #43 (OOEUF) and #45 (Po Poulet) remain untouched. Stale audit PRs #38/#40/#41 and old #36 remain open pending reconciliation. #39 is closed as superseded by merged #48.
- PPP status remains **SOURCE CHANGES + DOCUMENTATION CI GREEN; PRODUCTION LIVE SHA NOT VERIFIED; NOT FINALIZED**. Matt's exact next step remains an approved read-only Coolify view or authorized timestamped /healthz probe returning the served SHA, plus separate production/merchant evidence.

# PPPMTL — deployment and verification

## 2026-12-10 17:03 HNE — release state after PR #49 (NOT LIVE-SHA VERIFIED)

- Current release branch head before this docs-only commit: 95d745676c1f4ca848fb54acae9f6403c6c91b47.
- Main CI 48657984133 SUCCESS 2/2 on this exact SHA.
- Coolify GitHub Actions workflow 48658131376 SKIPPED. This workflow is opt-in; the repository guide says native Coolify auto-deploy is the alternative, and they must never both run.
- Historical evidence of native Coolify auto-deploy (2026-10-26) is not a current status read. No authenticated Coolify connector or approved read-only panel access is present in this session. Do not modify deployment variables or enable the Actions fallback to work around this.
- Last direct public GET /healthz evidence before today's release PR merges was at 16:52 HNE on 361439ca2fed9c950b1017e60bd3d77376c0675e; this predates source merges #44/#46/#48/#49. After-merge runtime SHA for 95d74567 is unverified. Public web crawl opened / and /menu, but /healthz and /sitemap.xml were inaccessible; the crawl still exposed demo/subscribe markup not present in current source. Container DNS could not resolve the host; this is not a production outage determination.
- **Next exact step:** Matt provides an approved read-only Coolify session (do not share credentials in chat) or an authorized HTTP probe from a network that can reach production; capture timestamp, URL, status and exact runtime SHA. Compare it with main and inspect only presence/health/migration status without exposing secret values. Then record deploy logs and verify public routes, checkout disabled/sandbox-safe, order flow, DB migrations/backups and Clover webhooks under separate approved scope.
- Status: CI GREEN; deploy method unresolved; runtime SHA NOT VERIFIED; no claim of 100% LIVE.



The application is a **server-rendered TanStack Start / Nitro Node application**. Static shared hosting by itself cannot receive Clover signed webhooks or keep checkout secrets.

## Current evidence

- The repository has `main` as the release branch.
- `.github/workflows/ci.yml` runs typecheck, ESLint, Vitest and Nitro Node build when source changes on `main`.
- `.github/workflows/deploy-coolify.yml` is **opt-in only** and runs only when the main-branch CI workflow concludes successfully. The GitHub Actions variable `PPPMTL_DEPLOY_VIA_ACTIONS` must equal `true`.
- When disabled or missing secrets, no Coolify deployment is requested by this workflow. Native Coolify GitHub auto-deploy is an alternative; never configure both at the same time.
- `GET /healthz` is a server liveness endpoint; it is not proof that a payment or database integration is healthy.
- **Production host (verified 2026-10-26):** Coolify application `pppmtl` (uuid `r13hz1mmbi4eeoc6ssxbvxnv`) on Contabo server vps2 (209.145.49.63), domains `https://pppmtl.com` and `https://www.pppmtl.com`, branch `main`, native Coolify GitHub auto-deploy enabled. A push to `main` triggered webhook deployment of `48c00a4` within seconds. The Actions workflow above must stay disabled.
- DNS stays in the MochaHost zone. Only the apex A record (and `www`, a CNAME to it) points to Coolify; mail records remain on MochaHost. A monitor-only DMARC record (`p=none`, reports to admin@pppmtl.com) was added on 2026-10-26 at the owner's request.

## Back-end prerequisites

Before enabling the customer repository (`backendEnabled`) and before any **live** Clover payment, the back-end wiring below must be in place. Variable names are documented in [`.env.example`](../.env.example); all values stay server-side only.

- **Identity — Supabase Auth, canonical TAKATAK project.** Set `SUPABASE_URL` and `SUPABASE_ANON_KEY` for the canonical « TAKATAK User Official Dashboard V1 » Supabase project (contract: [IDENTITY_INTEGRATION.md](IDENTITY_INTEGRATION.md)). PPPMTL never creates its own master customer table: customer identity belongs to TAKATAK (`takatakca/takatak-v1`), and PPP holds restaurant-tenant orders only. The Supabase **service_role** key is never used in PPP and must never be exposed to the browser.
- **Durable order storage — PostgreSQL.** Set `DATABASE_URL` to the PostgreSQL 15+ target and apply the migrations `db/migrations/0001` + `0002`, in order, before the runtime can persist orders across restarts and process the signed-event replay/outbox.
- **Clover.** Set `CLOVER_MERCHANT_ID`, `CLOVER_ECOMM_PRIVATE_KEY`, `CLOVER_WEBHOOK_SECRET`, the production `CLOVER_ENV`, `PUBLIC_SITE_URL=https://pppmtl.com`, and the permitted `CLOVER_TAX_RATES` / `CLOVER_PRINT_WEB_ORDERS` settings. `CLOVER_API_TOKEN` stays optional (current price/availability fetch and payment reconciliation; otherwise the Food Hub OAuth app covers order titling/printing).
- **Order access + temporary admin bootstrap.** Set `PPP_ORDER_ACCESS_SECRET`, `PPP_ADMIN_ACCESS_TOKEN` and `PPP_ADMIN_SESSION_SECRET`. The admin token is a temporary bootstrap credential only and is retired once authorized TAKATAK administrator roles are live.
- **Release gates.** Issues [#5](https://github.com/takatakca/pppmtl/issues/5) (server-function security) and [#6](https://github.com/takatakca/pppmtl/issues/6) (durable orders + webhook idempotency) gate production payments: do not enable the customer repository or live Clover checkout until both are closed and verified.

## Coolify configuration (after identifying the actual target)

1. Connect the **private** repository `takatakca/pppmtl` on `main`, Node.js 22.
2. Install from `bun.lock` with `bun install --frozen-lockfile`, then build using `NITRO_PRESET=node-server bun run build`. Start: `node .output/server/index.mjs` (port 3000).
3. Configure production domain(s) and TLS; keep all MX, SPF, DKIM and DMARC records untouched.
4. Set a health check for `GET /healthz` and read logs after deployment.
5. Set separate **server-side** secrets:
   - `PPP_ORDER_ACCESS_SECRET` (32+ random characters, stable across releases)
   - `PPP_ADMIN_ACCESS_TOKEN` (32+ random characters, temporary operations login credential)
   - `PPP_ADMIN_SESSION_SECRET` (32+ random characters, distinct from the credential)
   - `CLOVER_MERCHANT_ID`, `CLOVER_ECOMM_PRIVATE_KEY`, `CLOVER_WEBHOOK_SECRET` and optional `CLOVER_API_TOKEN`
   - `PUBLIC_SITE_URL=https://pppmtl.com`, production `CLOVER_ENV`, plus permitted tax/print settings when applicable
   **Never** commit these values or put them in client `VITE_*` variables. Rotate any exposed credentials.
6. Set Clover Hosted Checkout webhook to `https://pppmtl.com/api/public/webhooks/clover` **only when the production backend is ready**.

## GitHub Actions alternative to Coolify native push deployment

- In GitHub repository Variables: `PPPMTL_DEPLOY_VIA_ACTIONS=true`.
- In Actions secrets: `PPPMTL_COOLIFY_DEPLOY_WEBHOOK` (trusted HTTPS Coolify `/api/v1/deploy?uuid=...` endpoint) and `PPPMTL_COOLIFY_API_TOKEN` (least-privilege deploy-only bearer token).
- It requests a deploy **after** `PPPMTL CI` succeeds on a `main` push; then polls Coolify `GET /api/v1/deployments/{uuid}` for `finished`, checks its `commit` equals the verified CI SHA and verifies the HTTPS application health endpoint. Configure optional repository variable `PPPMTL_HEALTHCHECK_URL` (default `https://pppmtl.com/healthz`). A queued request alone is **not** proof of success.
- Keep native Coolify git-push deploy disabled if this fallback is enabled.

## Production release verification (not yet executed)

- Confirm current deployment SHA from Coolify logs or a trusted artifact manifest, not a bare HTTP 200.
- Verify `https://pppmtl.com/healthz`, page SSR, canonical URLs and each configured brand.
- Confirm admin endpoints reject unauthenticated callers and customer order RPCs reject unknown cookies/other customers.
- Confirm sensitive keys never appear in JS bundles, Git history, logs or network responses.
- With a test merchant and only after #5/#6: execute one real Clover pickup payment, signed webhook, retry/duplicate, print exactly once, refund, simulated restart and multi-worker retry.
- Record actual live SHA, deployment UUID, timestamp and verification outputs in `AGENT_HANDOFF.md`. Do **not** claim completion without evidence.

## Rollback

Revert a faulty commit using a new non-destructive commit, or redeploy a known-good immutable commit via authorized Coolify controls. Avoid force-push and preserve other agents' history.

## 2026-10-15 payment and pipeline status

- Never enable **live Clover Hosted Checkout** based solely on configured merchant keys. `src/lib/integration/providers/clover/config.server.ts` now rejects live production checkout while `src/lib/orders/order-store.server.ts` declares non-durable in-process storage. Finish transactional PostgreSQL order persistence and signed-event replay/outbox before lifting this guard. Sandbox testing is not authorization to accept real payments.
- CI and one-time formatter runs dated October 15 failed with `runner_id: 0`, empty job steps and job log downloads returning 404 BlobNotFound. Outcome is tracked in [issue #7](https://github.com/takatakca/pppmtl/issues/7). Check repository billing/Actions quotas and runner provisioning. No green commit verification or live deployment is established by those failed runs.
- Official Coolify API documentation supports `POST /api/v1/deploy?uuid=...` with a bearer token, returning a deployment UUID when a request is queued. Its response is **not** successful deployment verification. Validate against the exact installed Coolify instance before activation.

## Deployment verifier (added 2026-10-15)

The opt-in Coolify workflow uses the official POST `/api/v1/deploy` response's `deployment_uuid`, then calls authenticated GET `/api/v1/deployments/{uuid}` for up to 36 attempts. It refuses cancelled/failed or stale-SHA deployments, requires `status=finished`, and finally checks the configured HTTPS `/healthz` response identifies PPPMTL. It fails closed on API errors/verification timeout and never prints the bearer token. This feature is **committed but not tested against a real resource**, and does not replace merchant/payment testing or application-level transaction monitoring.

Real Clover payment remains disabled with the in-memory order store in **all** Node environments; do not infer that a development-mode node process permits safe live payments. See [DB_ROLLOUT.md](DB_ROLLOUT.md) for the RLS and outbox migration gate.

As of the latest check, the public PPPMTL homepage returned HTTP 403 via external retrieval, while `/healthz` could not be fetched. Neither proves that the intended application is running; real deployment SHA/health are **not verified**.

## 2026-10-15 late-session payment preflight

- The new database migration `0002_ppp_atomic_payments.sql` must be reviewed/applied **after** `0001_ppp_orders.sql` against the approved PostgreSQL target. Both are currently source-only. Their TypeScript driver and recovery worker are not connected; they do not make live checkout safe.
- The production Clover `CLOVER_API_TOKEN` or `CLOVER_API_KEY` is required to fetch current price/availability and reconcile payment in the restaurant; public payment redirects must not fall back to a committed inventory snapshot.
- Signed Clover webhook handlers reject public bodies larger than 128 KiB before HMAC processing. Confirm Clover sends supported event sizes in staging.
- Never flip `ordersPersistAcrossRestarts` merely because migrations exist. Transactional runtime storage, outbox processing, signed webhook replay recovery and verified TAKATAK tenant scope are launch prerequisites.

## 2026-10-16 release gate

- SQL `0002` was malformed in a prior commit and was **repaired**, not applied. The zero-dependency structural preflight is now run by the PostgreSQL CI job before `psql`; only a real PostgreSQL CI/staging execution can validate SQL semantics and RLS.
- `src/lib/orders/postgres-transactions.server.ts` is an injected PostgreSQL transaction boundary, not an actual configured DB pool. Never assume its presence means persistent orders. It must get its tenant from a verified TAKATAK server-side entitlement, never from browser fields.
- The runtime order service still uses in-process memory; no production Clover payment authorization, print-out, release revision, DB migration or provider webhook retry has been verified.
- Keep Coolify post-CI deploy disabled until the Actions runner, signed TAKATAK tenant identity, real PostgreSQL adapter/outbox, payment reconciliation, and authorized target configuration are verified.

## 2026-10-16 — release gate for queued kitchen actions

The PostgreSQL migration order is now `0001_ppp_orders.sql` → `0002_ppp_atomic_payments.sql` → `0003_ppp_fulfillment_leases.sql`. **None is confirmed applied to a live authorized database.** The CI PostgreSQL test role receives explicitly granted EXECUTE privileges and runs `tenant-isolation.sql`, `atomic-payments.sql` and `fulfillment-leases.sql`; those tests remain unexecuted because runner provisioning is failing.

The new 0003 procedure returns tenant-scoped outbox claims with fencing tokens and controlled leases. Title retries require a provider-side read to confirm whether the title already exists; print retries are deliberately withheld after ambiguous failures (manual review) to avoid duplicate kitchen tickets. A caller must have a verified TAKATAK tenant entitlement, actual scoped PostgreSQL connection, provider API credentials and a monitored worker. The typed TypeScript outbox primitives do not start this process.

Production Clover webhook processing is **fail-closed** (HTTP 503) while `ordersPersistAcrossRestarts=false`. The checkout readiness gate is still false in production. Do not turn it on until both the transactional ledger and the outbox/print recovery operations are deployed and validated end to end. Do not treat `/healthz` or a Coolify queued response as a paid-order readiness check.

### 2026-10-16 — worker activation prerequisites

The codebase now contains `processPppCloverFulfillmentBatch(pool, verifiedServerTenantId, maxTasks)`, but **no deployed scheduler or database connection starts it**. Never expose it as an unauthenticated HTTP route. Invoke only from a trusted background job with PPP-scoped TAKATAK entitlement and a restricted database role after applying and testing 0001–0003. Each worker batch must be monitored for `manualReview`/`quarantinedPrints`; uncertain physical prints require a restaurant operator to verify and clear them, not automated replay.

## 2026-10-28 — Live deployment vs source verification

- Historical Coolify production server/application was verified on 26 Oct for SHA `48c00a4`; native GitHub-App push deployment is active. **Do not enable Actions fallback alongside native deployment.**
- Mobile menu corrections `b927e59f8`/`b88ec0f62`/`747cb837c`, modifier ranking `a9389f835` and Node SQL suite corrections `004e9c9`/`e1d64aa`/`9702122` are committed; their exact current-running Coolify SHA has not been verified here. The public `/menu` and `/healthz` pages were inaccessible to the external verification tool; verify Coolify deployment ID, current container SHA and health using an authorized connector before success claim.
- GitHub Actions runner allocation now works; latest inspected initial CI run `40364935041` failed at Prettier and Node test fixture, NOT runner provisioning. Don't skip required build/test gate.
- Clover credentials may exist in secure merchant administration per TAKATAK central journal but were not confirmed set in Coolify; no `DATABASE_URL` validated. Production card checkout must remain disabled until #5/#6 end-to-end verified.
- Project documentation mirrored into Drive at https://docs.google.com/document/d/1M9aEd9S-IN-oH_ZcMB5i5cCFgd5Q2CFCXzACnQxP83k/edit, GitHub source note `docs/agent-notes/2026-10-28-menu-clover-audit.md`.

## 2026-10-28 — CI green, live release evidence still outstanding

**Verification for code commit `23043b539acdea63385d56bb3da6d31b2959c96e`:** GitHub Actions `PPPMTL CI` run [40639386985](https://github.com/takatakca/pppmtl/actions/runs/40639386985) concluded `success`. Its Node quality and PostgreSQL schema/atomic-payment/worker-leasing jobs both completed successfully.

The repository still has native Coolify GitHub-App auto-deploy as the historically verified production mechanism, not the opt-in Actions fallback. **No deployment event/actual running revision was read from Coolify on this date.** Public `/menu`/`/healthz` could not be reached with the connected verification tools. Therefore `23043b5` is CI-validated source, **not verified customer-visible production**. Verify exact SHA/health with authorized Coolify access, and test the reported mobile Desserts/menu interactions before treating UX bug as closed.

No Clover production checkout may be enabled solely because the SQL staging CI passes: server durable order adapter, scoped identity, configured merchant secrets, production DB/migrations, retries, order title/print and refund/reconciliation remain subject to #5/#6/#13.

## 2026-10-28 — Second-pass source CI verified; deployed build remains unconfirmed

- Current verified application/source revision: `3a584d6d8664d8621274618d04aa1367a3ffedef`. GitHub Actions [40644711329](https://github.com/takatakca/pppmtl/actions/runs/40644711329) finished SUCCESS for both quality and PostgreSQL database/test jobs; latest documentation commits naturally produce later SHAs.
- Added client-side required Clover option validation, safe old-cart rehydration, immutable reorder, quantity cap, malformed JSON guard, cart Escape/scroll containment and item-dialog focus/scroll restoration. No backend merchant secrets, database credentials, payment routing or network callbacks changed.
- **Do not mistake green CI for live deployment.** Public `/menu` and `/healthz` could not be accessed by the verification environment (network/DNS restricted); no Oct 28 Coolify running image SHA or actual mobile touch test was obtained. Native Coolify GitHub-App auto-deploy is the historical channel. The Actions deployment fallback is disabled/skipped intentionally; don't enable both.
- Controlled release: verify Coolify exact running commit + HTTPS readiness; check mobile Desserts and customizer; then address #5/#6/#13 PostgreSQL/merchant/HMAC + outbox + end-to-end prerequisites before authorizing any real charge.

### 2026-10-28 — Runtime API hardening passed CI; not a verified deployment

GitHub Actions [40645275982](https://github.com/takatakca/pppmtl/actions/runs/40645275982) completed `success` for both quality and PostgreSQL checks at tested code SHA `db58af73e7c1c42d3d261772195eb28de918a5c9`. The checkout API now rejects malformed browser payloads before parsing guest identity or creating an order. No credentials or deployment workflows were changed. **The installed/running Coolify SHA was not inspected** because `pppmtl.com` was inaccessible (web fetch and external DNS unavailable in this environment), so preserve the payment fail-closed gate and verify a native Coolify release + `/healthz` before customer-facing claims.

## 2026-10-28 — Third-pass CI green, release still unverified

`297c0f9e2d4a657228638f90d7a0f5c5546acdd3` passed [PPPMTL CI 40646740316](https://github.com/takatakca/pppmtl/actions/runs/40646740316) in both jobs: Nitro build, TypeScript, lint/tests and PostgreSQL 16 migrations/tenant RLS/payment/worker probes. Third pass added only browser cart recovery and focus/scroll management plus tests; no merchant config, secrets or checkout release toggle changed. Public web fetch failed and Browser connector required originating browser context, so no 28 October Coolify running SHA/HTTPS health/mobile tests were proven. Keep Actions deploy fallback skipped in favor of the existing native Coolify GitHub-App channel; do not claim deployed without checking the actual running revision. Real payments remain blocked until #5/#6/#13 verified.

## 2026-10-28 — Evening release go/no-go (security audit)

**Code tests, not a deployment:** [PPPMTL CI run 40648225513](https://github.com/takatakca/pppmtl/actions/runs/40648225513) passed the quality and PostgreSQL jobs at `eff248a211680e96b0879e455bdadc219e963202`. The changes harden sold-out and cross-location cart rejection, Clover pickup-only validation, and request-size bounds. A follow-up bounded administrator login guard and tests were added on `main` (through `28fbf2149`); fetch its CI result for the actual code+docs HEAD.

**Live status NOT independently verified:** Web crawl yielded a previously indexed PPPMTL homepage, but direct `/menu`/`/healthz` retrieval was unavailable; this agent's container could not resolve the domain and the browser connector had no originating browser session. These are tool limitations, not evidence the site is down. Native Coolify GitHub App auto-deploy remains the historical path; GitHub Actions fallback intentionally skips. Verify exact running SHA, deployment finished, health/TLS, latest image and tested rollback in Coolify resource `r13hz1mmbi4eeoc6ssxbvxnv` before declaring public launch.

**PAYMENTS MUST REMAIN OFF:** `ordersPersistAcrossRestarts = false` is still true; backend order storage is a bounded in-memory ring. CI's PostgreSQL 16 tests use an ephemeral database and DO NOT mean production migrations have been applied or the runtime uses PostgreSQL. No verified TAKATAK tenant Auth, real Clover merchant HMAC environment, durable webhook/outbox and print/reconcile worker or controlled charge/refund has been established. Keep #5/#6/#13 open. See [release verification procedure](agent-notes/2026-10-28-release-security-gate.md).

## 2026-10-28 — Guest order security source verified, live still unverified

Latest tested source 762972778b989236279ef8447cd79de170339e9b passed CI 40740927778 SUCCESS, both Nitro TypeScript lint tests and PostgreSQL 16 tenant/payments/worker. New boundary validates guest order list/read/cancel payloads and bounds signed cookie lengths. Website /menu was readable via web today with 17 categories and 175 items, but /healthz could not be fetched and container DNS failed. No live Coolify running SHA, /dev anonymous 401 or mobile interaction proven. Native Coolify GitHub-App path remains; Actions fallback intentionally skipped. Preserve payments fail-closed with in-process orders and unverified tenant DB/webhook/worker #5/#6/#13.

## 2026-10-29 — Production Clover checkout requirements

Production checkout opens when ALL are set on the Coolify app (runtime, not build time): `DATABASE_URL` (limited role, see DB_ROLLOUT.md), `CLOVER_MERCHANT_ID`, `CLOVER_ECOMM_PRIVATE_KEY`, `CLOVER_WEBHOOK_SECRET`, `CLOVER_API_TOKEN`, `PPP_ORDER_ACCESS_SECRET`; `CLOVER_ENV` empty. Missing any one keeps "Pay with Clover" refusing with "temporarily unavailable". Enable scheduled backups on the Coolify database resource. After each deploy, look in the runtime logs for `[ppp-db]` errors; a paid order logs `[integration_events]` `payment.approved` with `kitchen done 2`.

## 2026-11-01 — Optional switches (all off by default)

- Interac e-Transfer: `INTERAC_REQUESTS_ENABLED=true`, `INTERAC_ALERT_PHONE`, `TWILIO_ACCOUNT_SID` / `TWILIO_AUTH_TOKEN` / `TWILIO_FROM_NUMBER`; Clover REST token needs Orders write. See `docs/integrations/interac.md`.
- Sign in with TAKATAK: `TAKATAK_OAUTH_CLIENT_ID`, `TAKATAK_OAUTH_CLIENT_SECRET` (redirect `https://pppmtl.com/auth/takatak/callback`).
- Couriers: `docs/integrations/couriers.md` §7.
- Coolify stopped deploying after 22206ee (owner: server down, 2026-10-31). Nothing after that commit is live until a deploy succeeds; confirm `/healthz` and the checkout page after it does.

## 2026-12-05 — Current release evidence and destination hardening

- The **existing project Google Doc** reports the running `/healthz` SHA `1ce5e0d21f162bb4f0dedfe52e8e1d5162d1d651` in production on Dec 5 at 19:47 Montréal, independently checked from a second network and a checkout browser; 39 built assets match source, and the FR/EN/ES guest checkout displays $19.49 without an actual order/payment. Source GitHub CI [47589551658](https://github.com/takatakca/pppmtl/actions/runs/47589551658) was green for this revision. **No later deployed SHA was independently established in this pass.**
- Runtime contains conditional PostgreSQL persistence via `DATABASE_URL`, and real Clover checkout is gated by DB configuration and merchant checkout/webhook/REST secrets. Older October notes that runtime orders are *exclusively* ephemeral are historical and no longer accurate. Configuration presence alone does not establish DB availability, backups, or successful paid order/refund.
- Source follow-up `b548b0d` / `0e345fb` / `55c32b5`: the customer receipt's unpaid card URL must be HTTPS at `clover.com` or a subdomain, never a deceptive external link; no effects on separate BMO Interac URL. Check CI [47597321884](https://github.com/takatakca/pppmtl/actions/runs/47597321884), and compare latest actual live SHA after native deployment. Do not conflate source CI with a charge/refund, printer output or Coolify deployment.
## 2026-12-11 11:28 HNE — PPP NDG LIVE revision evidence / deployment blocker

Public read-only [GET probe 48720289924 attempt 9](https://github.com/takatakca/pppmtl/actions/runs/48720289924), job 150124125037, proves both `https://pppmtl.com` and `https://www.pppmtl.com` return `/healthz` HTTP 200 with `status=ok`, service `pppmtl`, and exact served commit `c08378f63fd8b76f48650ed127d0b6c55e7a9c6d`, equal to current main. All 8 public GETs for `/healthz`, `/orders`, `/support/order` and `/locations/saint-leonard` returned 200. This confirms the public runtime source revision; it does not prove native Coolify job internals or business operations.

Main CI [48819795621](https://github.com/takatakca/pppmtl/actions/runs/48819795621) SUCCESS 2/2. Fallback GitHub→Coolify [48824945517](https://github.com/takatakca/pppmtl/actions/runs/48824945517) SKIPPED because the optional fallback variable is not enabled; do not enable it concurrently with native Coolify and do not manually redeploy. Native Coolify logs/events remain operator-only.

Before marking fully operational, collect redacted read-only evidence from resource `r13hz1mmbi4eeoc6ssxbvxnv`: active deployment/image/revision and health, DB migration ledger and limited role/RLS, backup and restore result, worker/outbox/scheduler, webhook configuration presence without secrets, print queue/print-once evidence and SMTP delivery status. Do not share secret values. Live payments/refunds/real receipt sends are not performed in a no-purchase/no-email task.


## 2026-12-11 11:30 HNE — OOEUF NDG current release proof and blockers

Main HEAD: `cf2880100b03c502bc53d6a2dc852ab9ee004941`; exact CI [48825709412](https://github.com/takatakca/pppmtl/actions/runs/48825709412) SUCCESS 2/2. The corresponding Actions→Coolify workflow [48825788960](https://github.com/takatakca/pppmtl/actions/runs/48825788960) is SKIPPED. Actions fallback remains off; use neither fallback nor manual deploy while native Coolify is operator-owned.

Fresh GET-only proof [48720289924 attempt 9](https://github.com/takatakca/pppmtl/actions/runs/48720289924), job 150124125037, returned /healthz HTTP 200 and status=ok on both apex and www, plus 8/8 GETs HTTP 200. It served SHA `c08378f63fd8b76f48650ed127d0b6c55e7a9c6d`. Important correction: log explicitly records `equals_target=False` and `MAIN_RELEASE_MATCHES_BOTH=False` for `target_main=84cb2f...`; this is a successful endpoint probe, not proof that the served SHA exactly equals the run's target. GitHub compare c083→cf288 is 6 commits ahead / 0 behind, all six paths documentation only, no application source difference. Runtime application code therefore matches current main code, but full commit SHA differs.

Local DNS and web-reader direct /healthz are inaccessible. OOEUF page snapshots on apex (5 days old) and www (2 days old) still show Clover/Uber Eats/DoorDash CTAs but are not fresh HTML responses; add a timestamped GET of /marques/ooeuf on both hosts to the operator proof pack. Public marketplace status remains unverified/blocked: Clover 6280 JS-only; Uber Eats listing shows delivery unavailable/too far, H4B 2V5 and 16:30–03:15 vs PPP H3X 2B6 and 16:00–03:00; DoorDash 34525477 says OOeuf is not active. Keep Uber Eats and DoorDash live:false until merchant confirmations. Exact owner/operator actions are in the OOEUF audit note.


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


## 11 décembre 2026 — OOEUF NDG, preuve LIVE 12:44 HNE / état 12:50 HNE

HEAD main 19db9634640fc46c8e32ca1d9c67794403c487ea; CI exact [48839963330](https://github.com/takatakca/pppmtl/actions/runs/48839963330) SUCCESS 2/2; workflow deploy [48840091867](https://github.com/takatakca/pppmtl/actions/runs/48840091867) SKIPPED (job deploy skipped). Runtime anonyme GET-only [48720289924 attempt 16](https://github.com/takatakca/pppmtl/actions/runs/48720289924/attempts/16) : /healthz HTTP 200 sur apex + www, SHA servi 14808285307fc0b8f71fc474b5dfe7b6c724db9f; les trois routes testées sur chaque hôte retournent également HTTP 200 (8/8). Le runtime précède le HEAD par deux commits documentaires uniquement; le SHA complet n'est pas celui de main. Le log note que son comparateur TARGET_MAIN est périmé (84cb2f...) et dit explicitement que runtime != source main. Le déploiement natif Coolify n'est pas vérifié.

Ne pas lancer le workflow fallback, déployer manuellement ni redémarrer. Demande opérateur : relever en lecture seule le resource r13hz1mmbi4eeoc6ssxbvxnv (revision/image/container/health/logs/events) et fournir GET horodatés /healthz + /marques/ooeuf sur apex/www avec status, SHA et hash de réponse. Aucun secret, cookie ou PII.


## 11 décembre 2026 — OOEUF NDG, preuve publique 13:00 HNE / état 13:05 HNE

HEAD main `976877943c6b3067be7f893d557c97e97eb97481`; CI [48843409990](https://github.com/takatakca/pppmtl/actions/runs/48843409990) SUCCESS 2/2; workflow Coolify [48843547365](https://github.com/takatakca/pppmtl/actions/runs/48843547365) SKIPPED. Public GET-only [48720289924 attempt 17](https://github.com/takatakca/pppmtl/actions/runs/48720289924/attempts/17) : /healthz 200 sur apex/www, SHA servi 69cc43609cc97f019706b49404b9c4889fc614f0, plus /orders, /support/order et /locations/saint-leonard 200 sur les deux hôtes (8/8). Compare runtime vers main : 4 ahead / 0 behind, sept chemins de documents seulement; code applicatif identique, SHA full ancien. Le log signale le stale TARGET_MAIN 84cb2f et public runtime != source main. Pas de preuve de déploiement Coolify natif.

NE PAS déclencher le fallback, déployer manuellement ou redémarrer. Opérateur : fournir snapshot en lecture seule du resource r13hz1mmbi4eeoc6ssxbvxnv, puis GET horodatés /healthz et /marques/ooeuf apex/www avec status, SHA, hash de réponse. Pas de secrets, cookies, PII.


## 11 décembre 2026 — OOEUF NDG, 13:30 HNE : preuve publique et parité de domaine

Main f15dc59063b9bf12186043fa25616a45ead8238e; exact CI 48848193724 SUCCESS 2/2; Coolify 48848458043 SKIPPED. Attempt20 GET-only 48720289924 : 8/8 HTTP200, mais apex SHA b8641ade1fb31fc400a42c4bf929fc3604d2007b et www SHA 08270cf262f9bb388ef451fb50f71cc2cebc920b. Les comparaisons indépendantes vers main indiquent seulement docs/worklog modifiés; aucun source app ne diffère, mais la parité exacte SHA n'est pas atteinte. Le runner reste PROBE_VALID malgré SHA split, et TARGET_MAIN est hard-coded à 84cb2f obsolète. Action Coolify : mapping host/app/release + logs read-only, GET /healthz et /marques/ooeuf sur les deux domaines avec SHA et hash de réponse; aligner les deux domaines via le cycle de release autorisé, sans restart/deploy manuel. Améliorer ensuite le test en exigeant apex == www == SHA attendu. Pas de nouveau déploiement entrepris.


## OOEUF NDG — preuve stricte 13:45 HNE / état deployment

Main ba114fe2a96bc693c7dd4dc7c587f814301ee7b9; strict PR #80 read-only GET run 48850679234 SUCCESS; SHA main resolved dynamically; apex and www /healthz both 200 and exact same ba114fe; /orders,/support/order,/locations/saint-leonard,/marques/ooeuf each 200 on both hosts, 10/10 total; OOEUF, Big Matt and Clover CTA markers true. APEX_WWW_SHA_MATCH=True and MAIN_RELEASE_MATCHES_BOTH=True. Deployment workflow main 48850829677 SKIPPED; HTTP proof demonstrates served revision, not native Coolify logs/release event. Operator still must provide read-only snapshot for resource r13hz1mmbi4eeoc6ssxbvxnv; no restart/deploy initiated.


## 11 décembre 2026 — OOEUF NDG, 17:49 HNE : current live release proof

Current application main SHA `3dd745f3b813800a3e23fa98725b2e976d339e6d`; CI [48881065739](https://github.com/takatakca/pppmtl/actions/runs/48881065739) SUCCESS 2/2; Coolify workflow [48881201732](https://github.com/takatakca/pppmtl/actions/runs/48881201732) and later [48892628519](https://github.com/takatakca/pppmtl/actions/runs/48892628519) both SKIPPED. Strict anonymous public proof [48892512200](https://github.com/takatakca/pppmtl/actions/runs/48892512200) on current-main PR #82: dynamic expected SHA 3dd745f; apex/www /healthz each 200 and serve exact same SHA; /orders, /support/order, /locations/saint-leonard, /marques/ooeuf on both hosts 200; total 10/10. OOEUF, Big Matt, Clover markers true; APEX_WWW_SHA_MATCH, MAIN_RELEASE_MATCHES_BOTH true; no failures.

PR #82 head 4c34c99 exact-head CI [48892512207](https://github.com/takatakca/pppmtl/actions/runs/48892512207) SUCCESS 2/2, DRAFT/UNMERGED. PR #80 CLOSED/UNMERGED superseded; no deployment is implied. Native Coolify snapshot/events/logs still needed for audit; do not manually deploy/restart.
