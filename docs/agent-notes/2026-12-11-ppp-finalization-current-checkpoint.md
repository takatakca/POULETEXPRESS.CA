# PPP Pizzeria — checkpoint de finalisation du 11 décembre 2026

Date : 11 décembre 2026, 10 h 52 HNE (America/Toronto)
Sites : https://pppmtl.com et https://www.pppmtl.com
Décision : code applicatif LIVE confirmé; opérations de production 0/6; projet NON FINALISÉ à 100 %. GitHub uniquement; Drive indisponible.

## Main et CI
- Main HEAD : e38540d6738fc7415a52988faab1dff716a485d0.
- CI exacte main : run 48815480127 SUCCESS 2/2. Job PostgreSQL et job Nitro/TypeScript/ESLint/Vitest réussis.
- Main parent : e286613cc65871e35b99a457d80560435e9ace7a. Le diff parent→main est uniquement documentaire; aucun fichier applicatif PPP modifié dans ce dernier delta.

## Preuve LIVE GET-only
- Run 48720289924, tentative 8, job 150090490388, 2026-12-11 15:37:32–15:37:33 UTC (10:37:32–10:37:33 HNE). Workflow anonyme, GET seulement, sans cookies, POST, API marchand, commande, paiement ou mutation.
- 8/8 HTTP 200 pour les deux hôtes sur /healthz, /orders, /support/order et /locations/saint-leonard.
- Les deux /healthz : status=ok, service=pppmtl, SHA exact servi e286613cc65871e35b99a457d80560435e9ace7a.
- Le SHA servi est le parent direct du main courant; le delta jusqu'à e38540d est documentaire. La version de code applicatif en production correspond donc au code applicatif de main. Ne pas dire que le SHA documentaire e38540d est textuellement servi.
- La sonde a repéré /orders valide, la route /support/order, et le HTML SSR Saint-Léonard sans les anciens IDs inactifs 33598081 ni NDG 28040070.

## /orders après hydratation
- Chromium anonyme, run 48806879435, job 150059525082 SUCCESS. Seul l'appel read-only listMyOrders était autorisé; HTTP 200, chargement retiré et état « No orders » affiché après hydratation, sans erreur JS ni appel mutatif supplémentaire.
- Cela prouve l'état vide anonyme, pas l'historique d'un client réel. Pour celui-ci, ouvrir le navigateur qui détient déjà le cookie PPP signé de reçu; ne pas créer une commande pour le test et ne pas contourner les règles par téléphone/email.

## PR #57 Express/Voice
- PR #57 ouverte, brouillon, non fusionnée. Branche port/ppp-express-voice-after-support-20261210; head fdf3ba5f65be7dca9fd70972855fb24297d3e696.
- CI exacte 48664829335 SUCCESS 2/2 : qualité/build/typecheck/lint/tests et PostgreSQL/migrations/rôle limité/isolation/paiement atomique/leases/commande durable de test.
- Compare main→head : diverged, 6 ahead / 92 behind, mergeable=false. Main a grandement avancé sur item-sheet, order route, catalogue, modifiers, commandes et checkout; main contient seulement voice-to-search simple, pas le parser voice-order.ts ni le module favoris.
- Conserver les changements uniques; ne pas fusionner cette tête obsolète et ne pas copier en bloc les routes/fichiers d'interface. Réaliser un port ciblé contre main courant, puis CI exacte + acceptation microphone physique, mobile, clavier/focus et lecteur d'écran.

## Déploiement
- Fallback GitHub→Coolify run 48815642598 : SKIPPED. Ceci n'est pas la preuve d'un échec de Coolify natif. Les logs/événements natifs Coolify ne sont pas accessibles dans cette session.
- Ne pas activer le fallback et ne pas déployer/redémarrer. La preuve GET indique déjà le code applicatif correspondant à main.

## Six preuves de production : 0/6
1. PostgreSQL production : migrations 0001–0003, RLS forcé/rôle limité et backup/restore réel non prouvés; CI utilise PostgreSQL éphémère.
2. Commande Clover durable + Hosted Checkout + paiement réel/réconciliation non prouvés; aucune commande ni transaction faite.
3. Webhook signé/HMAC + replay/idempotence durables après redémarrage non prouvés en production; la source/tests ne prouvent pas la config runtime.
4. Remboursement non prouvé; aucun remboursement lancé.
5. Worker/outbox et impression physique exactement une fois/récupération non prouvés; aucun ticket client imprimé.
6. SMTP/reçu réellement livré non prouvé; aucune infrastructure d'envoi PPP démontrée et aucun email envoyé.

## Blocages exacts / action propriétaire
- Opérateur Coolify/DB : fournir un export expurgé strictement read-only pour PPP (ressource r13hz1mmbi4eeoc6ssxbvxnv) démontrant revision/conteneur actif, readiness, logs/events, historique DB, rôle/RLS, dernier backup et test restore, outbox/worker/scheduler, webhook présence/statut, file/imprimante et SMTP. Ne jamais transmettre tokens/secrets. Aucun restart/deploy/config change demandé.
- Matt : arbitrer Poutine Steak (master 7,56 $ vs Clover 9,00 $); cheesecake entier (60,00 $ vs 66,58 $); approuver les quatre assets officiels dédiés (Pizza Tacos, Combo #5, Combo #7, Cheesecake Fraise); confirmer horaires/canaux des succursales. Ne pas modifier avant décision écrite.
- Historique client : utiliser seulement le navigateur existant qui détient déjà le cookie PPP de reçu signé.
- Admin : réactiver/rendre installable Google Drive, DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false; ensuite copier dans le journal PPP et relire le contenu. Aucune synchronisation Drive n'est revendiquée.

## Sécurité / résultat
Aucun code applicatif, déploiement, redémarrage, DNS, secret, configuration marchand, commande, paiement, remboursement, impression réelle, donnée client ou email modifié/exécuté. Aucun email TERMINÉ envoyé.
Verdict : PRODUCTION CODE LIVE confirmé par filiation et preuve GET; CI verte; opérations de production 0/6; PPP NON FINALISÉ à 100 %.
## 2026-12-11 11:28 HNE — PPP NDG current-main LIVE verification — 100% NOT YET CERTIFIED

### Main, PR, CI and deployment
- Exact current `main` HEAD: `c08378f63fd8b76f48650ed127d0b6c55e7a9c6d` (`docs(ppp): log Dec 11 live verification checkpoint`, 2026-12-11 15:59:18Z).
- Exact main CI [48819795621](https://github.com/takatakca/pppmtl/actions/runs/48819795621): **SUCCESS 2/2**, application build/typecheck/lint/tests and PostgreSQL/schema/tenant-isolation jobs.
- Latest GitHub→Coolify fallback [48824945517](https://github.com/takatakca/pppmtl/actions/runs/48824945517): **SKIPPED** on this main SHA. This is not deployment evidence. Native Coolify logs remain inaccessible in this session.
- PR #67 merged at `a7d601ad`; PR #74 merged at `84cb2f46`, with exact-head CI [48681977732](https://github.com/takatakca/pppmtl/actions/runs/48681977732) SUCCESS 2/2.
- PR #78 is OPEN / DRAFT / UNMERGED, base current main `c08378f`, head `1267849c4083b24f41c82c7b6b51dcab32401d4b`, exactly 9 commits ahead / 0 behind and only `src/lib/voice-order.ts` + `src/lib/voice-order.test.ts` differ. Exact-head CI [48825025958](https://github.com/takatakca/pppmtl/actions/runs/48825025958): **SUCCESS 2/2**. It remains a standalone parser, not wired into `/order`, ItemSheet or cart; do not merge until integration, human review UX, locale handling, microphone/device, keyboard/focus and screen-reader acceptance are complete.
- PR #57 was closed without merge and superseded by #78; branch/history retained. Stale documentation PR #71 was closed without merge because its base was 64 commits behind/diverged and its checkpoint is superseded by this current note. Independent Po Poulet PR #45 remains separate and untouched.

### Fresh public LIVE proof — read-only
- [GET-only run 48720289924, latest attempt 9](https://github.com/takatakca/pppmtl/actions/runs/48720289924), job `150124125037`, completed SUCCESS at 2026-12-11 16:27:22–16:27:23 UTC (11:27:22–11:27:23 HNE).
- The workflow uses anonymous HTTPS GET only, no cookies/authentication, no POST, merchant API, cart, order, payment or deployment.
- On BOTH `pppmtl.com` and `www.pppmtl.com`, `/healthz` returned HTTP 200, `status=ok`, `service=pppmtl` and **exact served SHA `c08378f63fd8b76f48650ed127d0b6c55e7a9c6d`**, identical to current `main`.
- All eight GETs were HTTP 200 across `/healthz`, `/orders`, `/support/order`, `/locations/saint-leonard`. `/orders` has the expected My Orders marker and no old opening notice; `/support/order` marker is present; Saint-Léonard raw SSR has neither inactive ID `33598081` nor NDG ID `28040070`.
- Script's `MAIN_RELEASE_MATCHES_BOTH=False` is a stale hard-coded comparison to old target `84cb2f46`; actual `served=` values on BOTH servers are exactly current main `c08378f`. `PROBE_VALID=True failures=0`.
- Fresh Chromium anonymous `/orders` hydration test [48806879435, attempt 2](https://github.com/takatakca/pppmtl/actions/runs/48806879435), job `150124629053`, SUCCESS at 16:28:21–16:28:30Z. Both hosts: page HTTP 200; exactly one allowed read-only `listMyOrders` request HTTP 200; anonymous empty state present; loading absent; no alert; zero JS errors; no unexpected blocked requests. The only allowed POST is that identified read-only list call. This verifies anonymous empty state only, NOT access to a real customer's receipt history (no signed receipt cookie or TAKATAK session was used).

### Production blockers — still 0/6 real proofs
1. **Production PostgreSQL / migrations / RLS / backup-restore:** no production migration ledger, limited-role/RLS evidence or actual restore proof. CI uses ephemeral PostgreSQL.
2. **Durable Clover order + payment:** no real/sandbox production-connected persistence evidence or reconciliation; no order/payment performed.
3. **Signed webhook + durable replay/idempotency:** source/tests exist, but no production configuration-presence proof and no signed event/replay-after-restart evidence.
4. **Refund:** no production or sandbox refund evidence; no refund performed.
5. **Kitchen print exactly once:** no production worker/outbox/scheduler and physical print/recovery evidence.
6. **SMTP receipt:** no actual PPP receipt delivery evidence or safe delivery logs; no email sent.

### Exact owners and next actions
- **Coolify / hosting operator:** provide a strictly read-only, secrets-redacted evidence pack for resource `r13hz1mmbi4eeoc6ssxbvxnv` or enable the authorized read-only panel. Include current container revision/readiness and Deployment/Events/Logs; DB migration history, limited role and RLS state; last backup and restore-test result; outbox/worker/scheduler state; webhook configured/active presence only; printer queue and delivery status; SMTP configured/delivery status. Do not provide secret values. No redeploy, restart or config mutation requested.
- **Matt / owner:** written approval/correction for Poutine Steak master $7.56 vs Clover $9.00; whole cheesecake $60.00 vs Clover $66.58; four dedicated official photos (Pizza Tacos, Combo #5, Combo #7, Cheesecake Fraise); canonical weekly hours and actual channel/storefront status. No prices, images or merchant listings changed pending approval.
- **Existing customer receipt check:** use only an authorized browser already holding an existing PPP signed receipt cookie; do not create an order or use phone/email as an access substitute.
- **Google Workspace administrator:** connector still `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`. Enable/install it; then copy this exact current note into the existing PPP Drive journal and re-read/verify. **No Drive read/write or sync is claimed for this checkpoint.**

No purchase, order, payment, refund, merchant mutation, DNS change, deployment, restart, customer-data access, reset or email occurred. **Code LIVE = exact current main on both hosts; CI = green; production operations = 0/6; PPP NDG = NON FINALISÉ. No TERMINÉ email.**
