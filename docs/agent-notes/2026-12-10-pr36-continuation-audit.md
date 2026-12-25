# PPP — PR #36 continuation audit (2026-12-10 02:42 HNE)

## Scope and source-of-truth read
Re-read `AGENTS.md`, `WORKLOG.md` head, `docs/AGENT_HANDOFF.md`, `docs/PROJECT_STATUS.md`, `docs/TASK_QUEUE.md`, `docs/DEPLOYMENT.md`, and `docs/DECISIONS.md` before acting. GitHub is available. Google Drive remains `DISABLED_BY_ADMIN / NOT_AVAILABLE`; no Drive read or write was possible. No attempt was made to reconnect it.

## PR #36 and branch state
- PR: https://github.com/takatakca/pppmtl/pull/36 — “PPP Express — favorites and repeat orders”.
- State: OPEN / DRAFT / UNMERGED; GitHub reports `mergeable=false`.
- PR head: `31862cfecce7826e3205d14517d93f5964e6f54b`; base SHA recorded by PR: `1d368f1499d6cfc79580dfa879ba2acb037a6e18`.
- Current `main` at audit start: `2784fba1d97b3f414d4cfaf4caff8c7e78ca9a98`.
- Compare current main with PR head: DIVERGED, 184 commits ahead on PR side and 20 commits behind relative to current main (the 20 commits on main are not in PR). Compare the historical PR base with current main separately: main is 20 commits ahead, no behind. Do not merge, rebase, squash, or push feature code until the 20 main commits and all 184 PR commits are reconciled without rewriting published Lovable history.
- PR change set: 26 files, 2,493 additions, 58 deletions. Full patch inventory retrieved; review submissions and inline review threads currently empty. PR discussion contains prior handoffs and unresolved gates.

## CI evidence (source commit only)
Exact PR-head run [48170817390](https://github.com/takatakca/pppmtl/actions/runs/48170817390), COMPLETED SUCCESS, 2/2 jobs:
- TypeScript validation, ESLint, Nitro Node build: success.
- Vitest: 35 files passed / 4 skipped; 326 tests passed / 14 skipped.
- `src/lib/__tests__/ppp-express.test.ts`: 4/4 passed.
- `src/lib/voice-order.test.ts`: 31/31 passed.
- PostgreSQL 16 ephemeral integration: migration validation/application, limited app role, tenant isolation, atomic payments, fenced worker leases, durable Clover orders and courier dispatch: all job steps passed.
This is CI proof for PR head `31862cf`, not browser/mobile acceptance, production deployment, production database readiness, or a real merchant transaction. No local tests were run in this session.

## Express / Voice source review
- Favorites are explicitly browser-local; the TAKATAK customer/favorite repository is disabled (`backendEnabled=false`). The implementation filters favorites against currently available catalog items. It does not provide account or cross-device synchronization.
- Voice supports bounded catalog matching, quantities, multi-item parsing, EN/FR/ES locale selection, safe option suggestions and ambiguity/unmatched outcomes. Negated/conflicting modifier suggestions are suppressed. ItemSheet requires customer review and normal confirmation; voice does not itself launch payment.
- Unit tests cover the source parsing and local favorites behavior, but CI does not prove browser speech permissions, real microphone behavior, screen-reader/keyboard/mobile UX, all catalog phrases, or end-to-end order submission.

## Downstream grids — verified status
### Rewards (R)
- R-01 through R-08: BLOCKED / NOT RUN as end-to-end business acceptance. PPP rewards page remains an honest “not active” placeholder; `backendEnabled=false`. LOY4LTY issue #5 is open. No verified merchant installation, authenticated webhook contract, Food Hub balance bridge, supported phone capture, approved economics/terms, or authoritative refund-event/idempotency contract. Do not infer refund reversals from generic Clover payment updates. No points, redemption, payment, or Clover write occurred.

### Schedule (H)
- H-01 through H-09: BLOCKED / NOT RUN as a PPP scheduled-order feature. No PPP `scheduledAt`/slot/capacity contract. Historical Clover OLO URL is for NDG only and does not prove enablement or Saint-Léonard support. A PPP cart cannot be assumed transferable to Clover OLO. Need owner choice (external Clover OLO handoff vs server-authoritative PPP schedule) and merchant/provider evidence, operating/special hours, timezone, capacity, cutoff, cancellation and payment semantics. No date picker or false promise added.

### Group (G)
- G-01 through G-10: BLOCKED / NOT RUN. No durable tenant-scoped groups, invite, member, role, payer, shared-cart or cancellation contract. No localStorage substitute added. Owner must approve invite scope/expiry/revocation, permissions, cart ownership, merge/repricing, payer/split payment, cancellation/refund and abuse/support policy.

## Privacy, coupons and operations
- PR adds a cookie-consent banner with localStorage preferences, but browser/mobile acceptance and legal review have not been completed; preference persistence alone does not prove analytics/marketing enforcement.
- Privacy policy statements about accounts/data rights need privacy-officer/legal review against disabled customer backend and actual workflows.
- No coupon redemption backend or owner-approved discount terms exist.
- Production runtime SHA, Coolify state, production DATABASE_URL/secret presence, migrations, backups/restore, signed webhook replay, physical print-once, merchant setup, paid checkout and refund remain unverified. CI used ephemeral PostgreSQL, not production.
- Public site checks and browser/mobile E2E were not executed in this pass. Previously declined Opera/browser access must not be retried.

## Actions taken and exact boundaries
- Added an active work claim to `WORKLOG.md` on main (commit `361439ca2fed9c950b1017e60bd3d77376c0675e`).
- This audit note is being added to main, followed by handoff/status/queue updates. These are documentation-only changes; their new main head requires its own CI before it can be called certified.
- No source code changed; no PR merge, rebase, feature push, deployment, DB migration, merchant change, order, payment, refund, account reopening, domain/DNS change, Android signing/upload, or external customer communication occurred.
- No email has been sent. Do not send a “TERMINÉ” message while the project remains non-finalized.

## Required next actions
1. Reconcile current main's 20 commits with PR #36's feature history, preserving Lovable history; do not merge until review and exact-head CI are green.
2. Obtain owner decisions/contracts for Rewards, Schedule, Group, privacy/legal and coupons; resolve the LOY4LTY/Clover refund semantics with sanitized authoritative fixtures.
3. Obtain an authorized isolated preview and run browser/mobile EN/FR/ES acceptance for Voice, Express, consent, menu, cart and checkout.
4. Obtain read-only authorized production operator evidence for runtime SHA, DB/secret-presence flags (never values), migrations, backups/restore and webhook/print state; separately obtain explicit approval for any sandbox/merchant payment/refund test.
5. Keep Drive status recorded as unavailable; mirror only if the admin restores connector access.
6. Only after all project gates are genuinely complete, send the requested completion email with verified facts and remaining items.
