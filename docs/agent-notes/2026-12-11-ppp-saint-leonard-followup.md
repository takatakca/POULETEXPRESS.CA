# PPP Saint-Léonard — audit de reprise du 11 décembre 2026, 12 h 33 HNE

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

# PPP Saint-Léonard — audit de reprise du 11 décembre 2026, 11 h 39 HNE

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

