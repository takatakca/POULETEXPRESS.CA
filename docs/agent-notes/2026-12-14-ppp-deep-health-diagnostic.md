# PPP deep health — diagnostic par table (2026-12-14 22:41 EST)

- Live avant correctif : `pppmtl.com/healthz` 200 commit `c7e740d3` ; `/healthz?deep=1` 503, `tablesReady=false`, `connected/roleRestricted/privilegesReady/schemaReady/functionsReady=true`, certification `not_proved` (0/6 preuves externes).
- `pppmtl.on2go.ca/healthz?deep=1` répond 200 `service=bmbd` : ce domaine est servi par l'app multi-marques bmbd, pas par l'app pppmtl — le deep probe PPP n'y est pas exposé.
- Le probe agrégé ne disait pas quel sous-contrôle échoue parmi : présence, RLS active/forcée, SELECT/INSERT/UPDATE, privilèges excessifs DELETE/TRUNCATE/TRIGGER, nombre de policies, policy tenant exacte — sur orders/inbound_webhooks/fulfillment_outbox/integration_tokens.
- Correctif : `/healthz?deep=1` expose désormais `database.tables[]` (booléens catalogue + policyCount seulement, transaction READ ONLY, aucune donnée client/secret). Aucun relâchement du critère `tablesReady`.
- Suite : lire le détail live après déploiement, corriger la cause exacte (grants/policy/migration 0004 selon le détail), revérifier deep 200 + tablesReady=true. Preuves externes restantes inchangées : backup_restore, clover_payment_reconciliation, signed_webhook_replay, refund, physical_print_recovery, smtp_receipt_delivery.

— Taktak
