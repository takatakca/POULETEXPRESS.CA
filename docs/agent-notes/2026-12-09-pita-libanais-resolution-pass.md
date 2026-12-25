# Pita Libanais — factual reconciliation and launch preflight (2026-12-09)

## Canonical business facts reconciled

Read `COMPANY-INFORMATION.md` (master v3, 2026-10-31) and current `src/config/brands.ts`.

- Agency / Groupe TAKATAK contact: **+1 514-825-2825**.
- Customer-facing restaurant phone for all restaurants: **+1 450-999-4999**. The Pita Libanais public shared-platform page independently displays (450) 999-4999. Do not put the agency line in the restaurant's ordering/contact field.
- NDG: **6280 Av. Somerled, Montréal QC H3X 2B6**. Canonical master, brand kitchen config and current public page agree. Do not use H4B 2V5 from Uber Eats search snippets; it is an inconsistent platform geocode/postal display.
- Saint-Léonard: **5839 Rue Jean-Talon E, Montréal QC H1S 1M4**.
- Hochelaga: **3583 Rue Sainte-Catherine E, Montréal QC H1W 2E6**. Company master and the Pita Libanais public page both list it. Brand kitchen helper explicitly includes Hochelaga for all brands, with no platform order links recorded there. Its hours remain unapproved / null; public page says “call for hours”.
- Important scope distinction: `src/config/locations.ts` marks the **PPP Pizzeria** Sainte-Catherine kitchen temporarily closed. That lifecycle status is brand-specific to PPP Pizzeria and must not be copied onto Pita Libanais. Pita's own page still lists Hochelaga, and the owner merchant email from 2026-10-29 separately records a Pita Libanais DoorDash Hochelaga store ID. Therefore keep Pita Hochelaga listed, but do not claim its current orderability or hours without live merchant proof.

## Hours

- NDG: daily **16:00–03:00** (brand config + public page).
- Saint-Léonard: daily **11:00–23:00** (brand config + public page).
- Hochelaga: **not confirmed**; config null, public page “call for hours”.
- ON2GO currently publishes a conflicting snapshot for Saint-Léonard (and a differing NDG time in its listing). The ON2GO site itself says its data is a dated snapshot and hours/orders must be confirmed with the restaurant. Do not change that listing based on the conflict alone.

## Ordering link status

- Current public Pita page exists at `https://www.pppmtl.com/marques/pitalibanais`; indexed crawl shows an “Order online” CTA, but the page cannot be opened with the current web retrieval tool, so the CTA destination and guest checkout cannot be tested.
- `src/config/brands.ts`: DoorDash NDG store 28719391 and Uber Eats NDG entry remain `live: false`; Uber Eats Hochelaga entry remains `live: false`; Hochelaga has no order links in the shared kitchen helper.
- Owner email dated 2026-10-29 lists DoorDash merchant stores for Pita NDG (28719391) and Pita Hochelaga (33596955), but that historical merchant-portal record does not establish today's public status, menu availability, or ability to accept orders.
- Clover shared ordering URL is generic to 6280. No separate Pita-specific verified checkout destination was established in this pass. Do not switch on any link or claim successful order flow until each target is verified in its live merchant portal and a guest test reaches checkout.

## Code, tests and release readiness

- No source-code change is justified by the evidence: agency vs restaurant phones are distinct and the current public Pita phone is the restaurant number; NDG postal code and the two published hour ranges match the canonical master; Hochelaga is listed for Pita but has no approved hours or active order link.
- Source code at `main` remains the code state from `1d368f1499d6cfc79580dfa879ba2acb037a6e18`; GitHub Actions run 47857159501 passed on that code SHA. Subsequent commits through `6f61023c1029c65f3c2853c59e77181f567d4026` are documentation-only. No new code test was run in this pass.
- Latest main HEAD: `6f61023c1029c65f3c2853c59e77181f567d4026`. An unrelated draft PR #36 is open; no Pita Libanais PR was identified.
- Deployment is not 100% verified: no Coolify running SHA, direct public page browser test, order CTA target, merchant-live status, or guest checkout evidence was obtained.

## Remaining exact blockers

1. Google Drive connector is administrator-disabled (`DISABLED_BY_ADMIN`, policy `NOT_AVAILABLE`); cannot read or append the canonical Drive journal.
2. Need live merchant-portal access (DoorDash stores 28719391 and 33596955; Uber Eats NDG/Hochelaga; Clover) to verify status, exact customer URLs, menus and availability. No credentials or live portal session surfaced in this pass.
3. Need Pierre/Matt to confirm Hochelaga operating hours and whether it is currently taking Pita Libanais orders.
4. Need Coolify read access or an owner-verified runtime health/revision capture to establish deployed SHA.
5. Need a successful guest checkout test up to the payment step. Do not submit a paid transaction without merchant authorization.
6. Standalone `pitalibanais.ca` remains “à commander”; no domain purchase/payment/DNS changes.

No external listing or merchant setting was edited. No order, payment, purchase, DNS change, social/account claim, deployment, or completion email was performed.
