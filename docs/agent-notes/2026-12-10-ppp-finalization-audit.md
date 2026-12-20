## 2026-12-10 17:06 HNE — post-closeout branch refresh

- Main is documentation commit c41f3b257250dc171f62f7825281edb0353fcd23; its CI [48658614364](https://github.com/takatakca/pppmtl/actions/runs/48658614364) completed SUCCESS 2/2. Coolify fallback runs [48658663691](https://github.com/takatakca/pppmtl/actions/runs/48658663691) and [48658757354](https://github.com/takatakca/pppmtl/actions/runs/48658757354) were SKIPPED. No runtime SHA proof after application merge #49.
- Concurrent PR #47 (PPP Express/Voice) advanced to head 34f8d6edacb9bc451bbd23a8d4b09ee20cabe229. Compare with current main: 7 commits ahead / 1 behind; GitHub marks it dirty / not mergeable. Exact latest-head CI has no green run. Earlier green run 48657767135 belongs to an older head 16775b8649cc92d9c6caff333a7d2a275eddfd16 and is not reusable. Keep #47 draft; no merge or rebase. Browser/microphone/mobile acceptance remains unrun.
- Concurrent PR #50 is Pita Libanais branding/location data, not PPP public work. It was not modified or merged. Its observed CI run [48658541956](https://github.com/takatakca/pppmtl/actions/runs/48658541956) failed TypeScript; this separate brand change remains outside this PPP closeout.
- Other distinct-brand PRs #43 (OOEUF) and #45 (Po Poulet) remain untouched. Stale audit PRs #38/#40/#41 and old #36 remain open pending reconciliation. #39 is closed as superseded by merged #48.
- PPP status remains **SOURCE CHANGES + DOCUMENTATION CI GREEN; PRODUCTION LIVE SHA NOT VERIFIED; NOT FINALIZED**. Matt's exact next step remains an approved read-only Coolify view or authorized timestamped /healthz probe returning the served SHA, plus separate production/merchant evidence.

# PPP finalization audit — 10 December 2026 (America/Toronto)

**Status: NOT FINALIZED.** Source changes and CI are complete for the public work below; exact post-merge production runtime SHA and operational certification remain blocked.

## Repository and instructions

Repository identified from the connected GitHub installation: takatakca/pppmtl, branch main. Read AGENTS.md, README.md, WORKLOG.md, docs/AGENT_HANDOFF.md, docs/PROJECT_STATUS.md, docs/TASK_QUEUE.md, docs/DEPLOYMENT.md, docs/DECISIONS.md, relevant agent notes and open PR/CI before code changes. There is no JOURNAL-AGENTS or RELEVE file in the repository tree. Google Drive is unavailable in this session (DISABLED_BY_ADMIN / NOT_AVAILABLE); no retry was made. GitHub is the canonical updated record.

## Merges and CI

All merges used the normal merge-commit method; no force push, rebase, squash or history rewrite:

| PR | Scope | Merge commit | Exact PR-head CI | Main CI after merge |
|---|---|---|---|---|
| [#42](https://github.com/takatakca/pppmtl/pull/42) | mobile menu/navigation foundation | 0f21fe54f5b8f03da70d3eae76e9702c444da7c9 | CI passed | [48655264318](https://github.com/takatakca/pppmtl/actions/runs/48655264318) SUCCESS |
| [#44](https://github.com/takatakca/pppmtl/pull/44) | public navigation, contact and accessibility; application CTAs | 240d64b1613a6e1d2d87203f60e2c3089c61c797 | [48656062112](https://github.com/takatakca/pppmtl/actions/runs/48656062112) SUCCESS on e10fe95 | [48656409969](https://github.com/takatakca/pppmtl/actions/runs/48656409969) SUCCESS |
| [#46](https://github.com/takatakca/pppmtl/pull/46) | location-specific ordering channels and translated labels | 80a41382f74a82648db57a7ff421f117f20d51e1 | [48656847325](https://github.com/takatakca/pppmtl/actions/runs/48656847325) SUCCESS on e2808d7 | [48657091687](https://github.com/takatakca/pppmtl/actions/runs/48657091687) SUCCESS |
| [#48](https://github.com/takatakca/pppmtl/pull/48) | remove unapproved fries substitution from combo 6–8 copy | 256e200a2edc933e165381d05eb83928fb8c8c0d | [48657459527](https://github.com/takatakca/pppmtl/actions/runs/48657459527) SUCCESS on 057cf43 | [48657663436](https://github.com/takatakca/pppmtl/actions/runs/48657663436) SUCCESS |
| [#49](https://github.com/takatakca/pppmtl/pull/49) | accessibility improvements on five public routes | 95d745676c1f4ca848fb54acae9f6403c6c91b47 | [48657786223](https://github.com/takatakca/pppmtl/actions/runs/48657786223) SUCCESS on 2d3fc4c | [48657984133](https://github.com/takatakca/pppmtl/actions/runs/48657984133) SUCCESS 2/2 |

Main code HEAD before this docs commit is 95d745676c1f4ca848fb54acae9f6403c6c91b47. The new docs-only commit will advance HEAD but does not change application source.

## What changed

- PR #42 replaces the earlier simulated mobile menu with genuine catalogue/item selection and fixes storefront navigation.
- PR #44 corrects route destinations, removes non-functional application/signup paths, improves Spanish titles/order labels and the public sitemap. Career and franchise CTAs now route to /contact, not the kitchen line. The corporate address used as fallback in the Contact source is explicitly legacy and needs owner confirmation.
- PR #46 makes location detail headers/footers/order controls depend on the actual location page. Closed/coming-soon/temporarily-closed states do not offer misleading order paths; Spanish order controls use translations.
- PR #48 removes descriptions of additional fries substitutions from combos #6–8 where the published product names do not show those extras; IDs, prices, item images and modifier configuration are unchanged. Historical PR #39 was closed as superseded; no old branch history was rewritten.
- PR #49 adjusts semantic definition-list order, keyboard access to the food-photo region, accessible ordering-channel names and contrast. PR author reports zero axe violations on 25 routes at 390px; this is not a substitute for manual assistive-technology review.

## Live website evidence and limitations

Public web crawl opened homepage and menu on 10 December, displaying 173 products across 17 categories. The public offers page currently indicates zero active deals. The homepage and rewards page state that Rewards points are not being earned or tracked and registration is not available; online gift-card purchase is also not available.

Crucially, the only recent direct /healthz SHA evidence is the pre-merge check at 16:52 HNE: HTTP 200 with SHA 361439ca2fed9c950b1017e60bd3d77376c0675e, recorded in issue #37 comment 7601719326. This precedes PR #44/#46/#48/#49 merges. The web verifier cannot open /healthz or /sitemap.xml; the work container cannot resolve the public hostname. These are verification-tool limitations, not proof of an outage.

The public crawl still showed legacy “Web app preview · demo content” and “Subscribe” footer markup, while the current source AppMenu is connected to real popular items and PPPFooter states email offers are not available. Do not assume the crawl reflects the current source commit. This discrepancy makes a timestamped served-SHA/runtime check essential.

Current exact main CI 48657984133 is SUCCESS 2/2 on 95d74567. Coolify Actions fallback 48658131376 is SKIPPED. The deployment guide documents native Coolify auto-deploy as the alternative and prohibits enabling both methods. Only historical Coolify settings from 26 Oct are recorded; no current authenticated panel read is available.

## Competitor benchmark and conversion gaps

Pizza Expresso NDG currently advertises on its own site an always-on 2-for-1 pizza offer, free delivery in its declared service zone, a $5 discount on orders of $30+, and typical delivery in 30–45 minutes; its menu publishes family combos, categories, hours and delivery areas (official specials: https://pizzaexpressondg.com/en/specials/, official menu: https://pizzaexpressondg.com/en/menu/). PPP's offers page lists zero active promotions and does not publish an equivalent ETA/zone promise in the current crawl. These competitor offers are not verified by PPP and must not be copied without Matt's approved margin/eligibility and fulfillment rules. PPP's 173-item catalogue, direct pickup/delivery ordering, three-language UI and location-specific menus are strengths. Rewards and online gift cards are not live. A Lighthouse/PageSpeed/Core Web Vitals run was not performed; no LCP, INP or CLS measurements should be claimed.

## Open work and owner-only blockers

- **Production runtime:** exact served SHA after 95d74567, deployment mechanism, Coolify release record and authenticated HTTP status are unverified. Matt's next step: provide an approved read-only Coolify session or allow an authorized direct public probe and record URL, timestamp, status and SHA. Do not share secrets in chat.
- **DB/Clover operations:** production env presence, DB migrations, backup/restore, Clover checkout configuration, signed webhook/replay, durable order/worker, kitchen print-once, refunds and SMTP are not certified by ephemeral CI. No live charge or refund was performed. Real payment/refund requires separate explicit owner approval and reconciliation.
- **Catalogue:** Matt must resolve Poutine Steak $7.56 master vs $9.00 Clover; whether three Chef's Choice bowls belong on PPP Direct; fourteen other master rows missing from Clover/site map; and provide/approve original official photos for six active items lacking Clover photos. Do not invent IDs, prices or image assets.
- **Corporate contact:** confirm a permanent monitored inbox/form for Careers, Franchise, press and corporate queries; current legacy mailbox is not authoritative.
- **ON2GO expansion:** provide authenticated ON2GO/Contabo access, exact .on2go.ca host list, zero-cost terms and official per-brand logos. No DNS/TLS/host write was done; preserve MX/SPF/DKIM/DMARC.
- **Product roadmap:** Rewards/LOY4LTY, scheduled orders, group orders, coupons, email capture and privacy/Loi 25 workflows remain inactive/partial until server, merchant, legal, owner economics and end-to-end proof are complete.
- **PPP Express / Voice:** PR #47 remains draft; latest observed head 34f8d6edacb9bc451bbd23a8d4b09ee20cabe229 is 7 commits ahead / 1 behind current main and GitHub marks the branch dirty/not mergeable. No green CI run exists for that exact head; earlier CI 48657767135 is for obsolete head 16775b86. Real microphone/browser/mobile order acceptance remains unverified. Older #36 is a stale draft. Do not merge automatically.
- Other open branches #38/#40/#41 are stale documentation audits; #43 (OOEUF) and #45 (Po Poulet) are other brands, untouched. New PR #50 is Pita Libanais, a separate brand scope, and was not modified; its observed CI 48658541956 failed TypeScript. No actions taken on them.

No production secret access or modification, purchase, paid trial, payment, refund, merchant setting, data deletion, account change, external customer communication or email send occurred. No final completion email has been sent. **Project remains NOT FINALIZED.**

