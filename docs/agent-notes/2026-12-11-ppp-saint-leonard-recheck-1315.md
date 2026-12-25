# PPP Saint-Léonard — réaudit public LIVE et état de finalisation (11 décembre 2026 — contrôle ~13 h 15 HNE)

**Verdict : NON FINALISÉ — le résultat reste bloqué avant 100 %.** Les contrôles publics et le code source applicatif sont vérifiés; le déploiement natif Coolify, les opérations réelles de production (0/6) et les décisions marchandes restent non attestés. Aucun achat, commande, paiement, remboursement, email, partage de donnée personnelle ou mutation de production n'a été réalisé.

## MAIN / CI / PR / protections

- HEAD main contrôlé : `9f1d13ee0dd2c5eec858c9514f2efdb0bc117601`, commit documentaire OOEUF du 11 décembre à 18:14:19Z. CI exacte [48845083102](https://github.com/takatakca/pppmtl/actions/runs/48845083102) terminée **SUCCESS 2/2** à 18:14:57Z : Typecheck/lint/tests/server build et PostgreSQL/schema/tenant isolation.
- Fallback Coolify de ce HEAD [48845187268](https://github.com/takatakca/pppmtl/actions/runs/48845187268) **SKIPPED**. Pas de statut natif Coolify, journaux/events ou révision de conteneur à disposition; aucun deploy/restart tenté. Ce SKIPPED ne prouve ni panne, ni succès natif.
- L'objet branche indique `protected=false` et `required_status_checks.enforcement_level=off`. Action précise du repository admin : examiner Settings → Branches / rulesets, puis activer la protection et les checks obligatoires conformément à la politique du propriétaire. Aucun paramètre changé.
- PR [#79](https://github.com/takatakca/pppmtl/pull/79) : **OPEN / DRAFT / UNMERGED**, head `0ada14e95010c857ae326f4ba570671ba4f8fe50`, compare contre main = **13 ahead / 19 behind**, exactement `src/lib/voice-order.ts` et `src/lib/voice-order.test.ts`. CI exacte [48827100657](https://github.com/takatakca/pppmtl/actions/runs/48827100657) **SUCCESS**. Garder en Draft : pas de raccordement à `/order`, `ItemSheet` ou panier; UI de confirmation par article, locale de reconnaissance ES, microphone réel, mobile, clavier/focus et lecteur d'écran manquants.
- PR [#45](https://github.com/takatakca/pppmtl/pull/45) : **OPEN / DRAFT / UNMERGED**, Po Poulet hors périmètre PPP, compare **16 ahead / 5 behind**, huit chemins documentaires seulement, GitHub mergeable=false; CI [48841595919](https://github.com/takatakca/pppmtl/actions/runs/48841595919) SUCCESS. Ne pas fusionner dans ce closeout.

## Preuve LIVE — dernière sonde anonyme GET-only

- Run [48720289924, tentative 17](https://github.com/takatakca/pppmtl/actions/runs/48720289924/attempts/17), job `150185969390`, terminé SUCCESS le 11 décembre à **18:00:28–18:00:30 UTC (13:00:28–13:00:30 HNE)**.
- Sur `pppmtl.com` et `www.pppmtl.com`, `/healthz` = HTTP 200, `status_ok=True`, SHA servi exact `69cc43609cc97f019706b49404b9c4889fc614f0` sur les deux hôtes. `/orders`, `/support/order` et `/locations/saint-leonard` = HTTP 200 sur chaque hôte : **8/8**, `PROBE_VALID=True failures=0`.
- Compare du runtime `69cc436...` vers main `9f1d13ee0dd2c5eec858c9514f2efdb0bc117601` : **5 commits ahead / 0 behind**; huit fichiers modifiés et tous sont documentation/WORKLOG (`WORKLOG.md`, `docs/AGENT_HANDOFF.md`, `docs/DEPLOYMENT.md`, `docs/PROJECT_STATUS.md`, `docs/TASK_QUEUE.md`, audit OOEUF, note PPP finalisation, note PPP Saint-Léonard). Aucun fichier source applicatif ne diffère. Formulation exacte : code applicatif LIVE équivalent à la source de main, mais le SHA Git complet servi est cinq commits documentaire en arrière.
- Workflow relu : `permissions: contents: read`, checkout `persist-credentials: false`; tâche limitée au script de preuve. Les requêtes sont GET anonymes, sans cookies/auth, POST, API Clover, panier, checkout, commande ou paiement. Le script conserve un comparateur `TARGET_MAIN` historique (84cb2f46), ce qui produit `MAIN_RELEASE_MATCHES_BOTH=False`; ce flag n'est pas la valeur de l'endpoint. Les deux lignes `served=` donnent la vraie révision santé.
- SSR : `/orders` contient « My orders » mais reste à « Loading orders… » pour le crawl non authentifié; la route support est présente; le SSR local ne contient ni l'ancien ID DoorDash `33598081`, ni l'ID NDG `28040070`. Cela ne prouve pas un historique client authentifié.
- Fiche publique [Saint-Léonard](https://pppmtl.com/locations/saint-leonard) : 5839 Rue Jean-Talon E, H1S 1M4, `(450) 999-4999`, horaires publiés 11 h–23 h tous les jours, lien Uber Eats et texte **« Online ordering unavailable here »**. Le parcours [PPP /order](https://pppmtl.com/order) sélectionne **NDG**, 6280 Av. Somerled; il ne constitue pas un parcours Saint-Léonard.
- Marketplace [Uber Eats Saint-Léonard](https://www.ubereats.com/ca/store/ppp-pizzeria-saint-leonard/Yn0J8I-0V_KOwWpxmErSZw) : lecture publique affiche « Delivery unavailable » avant saisie d'adresse, un onglet Pickup, et une FAQ générique disant que la livraison est disponible à Montréal mais dépend de l'adresse. Aucune adresse privée n'a été saisie; aucun pickup, panier ou checkout n'a été testé. La disponibilité de cette succursale dans une zone donnée reste **non confirmée**; ne rien promettre.
- DoorDash `33598081` : SSR local ne montre pas l'ID; les résultats anciens indexés contredisent un précédent contrôle marchand indiquant inactif et la page directe n'est pas un accès vérifiable. Statut à considérer **indéterminé**, non activé. Matt/opérateur doit confirmer dans le portail marchand le store ID canonique; ne jamais substituer `28040070`.

## Six preuves de production — toujours 0/6

1. PostgreSQL production : historique migrations, rôle limité `ppp_app`, RLS/privilèges, backup et restauration vérifiée.
2. Clover : commande réelle durable, Hosted Checkout et rapprochement de paiement.
3. Webhook production : HMAC signé + protection durable contre rejouement/idempotence.
4. Refund : procédure sandbox explicitement autorisée et preuve. Aucun remboursement réel.
5. Worker/outbox/scheduler : preuve d'impression cuisine physique exactly-once et récupération.
6. SMTP reçu : preuve existante expurgée de livraison ou sink sandbox non délivrant. Aucun email n'est autorisé sous ce mandat.

Les jobs PostgreSQL CI sont temporaires et les tests Clover simulés; ils ne remplacent pas les preuves réelles de production.

## Responsables — prochaines actions obligatoires

- **Opérateur Coolify/hébergement** : transmettre un état expurgé strictement READ-ONLY pour ressource `r13hz1mmbi4eeoc6ssxbvxnv`: image/révision/conteneur/readiness, deployment events/logs; migrations DB, rôle `ppp_app`, RLS et privilèges; backup + restore-test; worker/outbox/scheduler; statut webhook sans secret; queue imprimante, print-once et recovery; traces SMTP existantes. Exclure tokens/secrets/cookies/PII; aucun restart ou déploiement.
- **Matt/propriétaire** : décision écrite Poutine Steak master **7,56 $ vs Clover 9,00 $** et cheesecake entier **60,00 $ vs Clover 66,58 $**; valider les images officielles Pizza Tacos, Combo #5, Combo #7 et Cheesecake Fraise; confirmer heures/canaux/IDs marchands par succursale, notamment DoorDash `33598081` et disponibilité Uber pickup/livraison à partir d'une zone de test non personnelle. Aucun changement catalogue/prix/photo/heure/canal sans sa décision.
- **Administrateur Google Workspace** : Drive revérifié comme **DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false**. Aucune lecture/écriture/synchronisation n'a été effectuée. Réactiver/rendre le connecteur installable; seulement ensuite copier cette note au journal PPP et vérifier par read-back.
- **Administrateur du dépôt** : examiner les règles de protection de main et rendre les contrôles CI requis conformément à la politique du propriétaire.
- **Équipe technique** : ne pas fusionner #79 avant intégration, confirmation explicite des lignes, locale ES et acceptation appareil/accessibilité.
- **Historique des commandes** : seulement dans une session déjà autorisée avec cookie PPP signé préexistant; aucun test order, aucun contournement par téléphone/email, aucune donnée client consultée ou partagée.

**Aucun achat/commande/paiement/remboursement/email, écriture marchande, changement secret/DNS, deploy/restart, approbation ou partage de PII effectué. Statut : NON FINALISÉ.** Ne pas annoncer 100 % avant livraison des preuves et décisions précédentes.
