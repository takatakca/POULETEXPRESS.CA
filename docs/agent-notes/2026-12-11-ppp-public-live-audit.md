# PPP Pizzeria — public live audit and finalization checkpoint

**Date:** 11 December 2026, 09:12 America/Toronto  
**Site:** https://pppmtl.com  
**Scope:** Public website inspection, non-transactional flows, SEO/UX/performance review, local competitor context, and release blockers.  
**Decision:** **NOT FINALIZED — 100% LIVE certification not supported by available evidence.**

## Executive result

The public storefront is reachable through the web inspection service. The homepage and current menu expose a substantial catalogue (173 products across 17 categories), location pages, public ordering entry points, help/contact information and language controls.

The current `/order` page renders a real menu/catalogue shell with location and pickup/delivery controls, item prices, and a cart summary at $0.00. This is evidence of a storefront UI, not proof that add-to-cart, checkout, payment, order creation, kitchen dispatch, receipt or customer tracking works end to end. No order or payment was placed.

The current `/orders` route remained on **“Loading orders…”** in the public inspection. The `/track` page provides channel selection (PPP Direct, phone, Uber Eats, DoorDash and Skip), but no order lookup was executed because no genuine receipt was available. The older indexed text that said PPP Direct ordering was not yet open is stale relative to today's current `/orders` page; do not rely on that older snippet as current state.

The `/healthz` endpoint could not be read by the web inspector. A GET attempt from the audit container failed at local DNS resolution for `pppmtl.com`. This is a limitation of the inspection environment and is **not proof of a production outage**. The current HTTP status, body and served runtime SHA remain unknown.

## Current public findings

### Storefront and locations

- Homepage and menu are publicly readable.
- Current menu evidence shows 173 products and 17 categories.
- `/order` renders the NDG catalogue, pickup/delivery choices, product cards and a zero-value cart summary. No checkout or order submission was attempted.
- `/orders` did not progress beyond “Loading orders…” in the public inspection; its authenticated/empty-state behavior is not certified.
- `/track` exposes channel selection but no receipt-based tracking was tested.
- Two restaurants are listed as operational:
  - NDG: 6280 avenue Somerled; published hours daily 16:00–03:00.
  - Saint-Léonard: 5839 rue Jean-Talon Est; published hours daily 11:00–23:00.
- Saint-Léonard's page expressly says online ordering is unavailable at that location and directs customers to its marketplace link.
- Hochelaga is marked temporarily closed; Montréal-Nord is closed; Chambly and Brossard are coming soon.
- “In operation” is a branch-operational label, not an assertion that a restaurant is open at every current hour. NDG's published opening time of 16:00 is consistent with being closed at 09:12.

### Features and customer communication

- Rewards page says points are not being earned or tracked and registration is not available.
- Gift-card page is a preview: digital delivery and online purchase are not active; it states no payment is collected and no gift card is sent.
- Offers page currently reports zero active offers. Do not invent or publish discounts without owner-approved margins, eligibility and funding.
- Careers and franchise forms are visible, as is the contact/callback flow. No form was submitted.
- Some page footers expose newsletter/subscription input controls while other current storefront wording says email offers are not available yet. Reconcile this state; do not collect consent until the actual service and privacy handling are ready.
- FAQ/help material covers ordering, delivery, tracking, refunds, privacy and other topics. Individual form submissions and actual support handling were not tested.
- The homepage review snippet shows 4.0/5 from 21 reviews and a sync timestamp of 9 August 2026. Refresh from the authoritative current business listing or clearly label the last sync.

### Catalogue QA follow-up

A public search/menu snippet surfaced the “10 Pcs + Fries + Sauce + Pepsi” product at $16.99 alongside separate chicken bundle prices. The naming/portion and pricing should be reconciled with the approved Clover/POS source before changing anything. This is a verification flag, not a confirmed pricing defect. Existing repository records also identify the owner decision still needed for the Poutine Steak master-vs-Clover price mismatch and several master items not represented in the site map; do not alter prices, IDs or mappings without approval.

## SEO, performance and accessibility

### Positive evidence

- The page title identifies PPP Pizzeria, Montréal, pizza, chicken and poutine in NDG.
- Menu and location content is text-readable and provides product categories, addresses and published opening hours.
- The site exposes language controls for English, French and Spanish. The actual language-switch and translated content parity were not comprehensively exercised.
- Public pages provide clear entry points for ordering, locations, contact, careers, franchise and help.

### Not certified

- `/robots.txt`, `/sitemap.xml`, `/privacy` and `/terms` could not be read by the web inspection service. This does not establish their HTTP status or that the resources do not exist.
- Canonical tags, redirects, hreflang, Restaurant/LocalBusiness structured data, Open Graph metadata and Search Console coverage were not independently verified.
- PageSpeed/Lighthouse and CrUX could not be measured in this session. No LCP, INP, CLS, TTFB or Lighthouse score is claimed.
- No authorized real-device or browser-extension mobile session was available. Responsive layout, horizontal overflow, focus order, touch targets, screen-reader output, keyboard operation and cart interactions still require an exact-head browser/device pass.
- The footer subscription controls and policy visibility deserve review, particularly because contact, careers and franchise forms collect personal information.

## Competitor context — NDG

Nearby alternatives surfaced in the local business index:

- Freakin’ Poulet — nearby chicken-focused restaurant, 6530 avenue Somerled.
- Côte St-Luc BBQ — rotisserie/barbecue positioning, 5403 chemin de la Côte-Saint-Luc.
- Pizzeria Melrose NDG — nearby pizza positioning, 5779 rue Sherbrooke Ouest.

PPP's differentiation is the breadth of its menu (pizza, fried chicken, poutine, subs and combos), its two operational locations, three-language storefront and late NDG hours. Competitors provide focused category alternatives. Use this as positioning context only; do not copy competitors' offers, prices, delivery promises or claims.

## Prioritized remediation

### P0 — required before 100% LIVE certification

1. Obtain an authorized GET-only production health probe or read-only Coolify evidence for both `pppmtl.com` and `www.pppmtl.com`: timestamp, HTTP status, response health and exact served SHA. Compare it with the intended main SHA. Do not infer outage from this audit's DNS/tool limitation.
2. Resolve the `/orders` loading state. Prove the intended empty state and authenticated guest-order history without creating a real order; capture the relevant server response and error handling.
3. Run a sandbox/test-only order acceptance pass on an isolated preview with no real charge: item selection, modifiers, cart repricing, pickup/delivery eligibility, guest identity, checkout session, signed webhook/replay, durable order, receipt and tracking. Keep production payment disabled until approved gates are satisfied.
4. Complete the production operational evidence already tracked in issue #37: database migration/RLS and limited-role state, backup/restore evidence, Clover merchant/Hosted Checkout and signed webhook configuration, worker/outbox recovery, print-once behavior and receipt/SMTP delivery. Report only presence/status; never expose secret values.
5. Confirm the served SHA and runtime functionality after the latest application merges. CI success alone is not deployment proof.

### P1 — customer trust and conversion

6. Reconcile newsletter controls with the “email offers unavailable” message and privacy/consent behavior.
7. Refresh the Google review snapshot and its sync date.
8. Reconcile the chicken combo naming/portion/pricing flag with the approved Clover/POS catalogue; Matt must also resolve the outstanding Poutine Steak discrepancy and missing master catalogue rows documented in prior repository notes.
9. Make the Saint-Léonard order limitation unmistakable in every CTA and make its marketplace route/location attribution explicit.
10. Keep Rewards, gift cards and offers visibly inactive until their server, merchant, funding, terms and operational flows are actually enabled.
11. Confirm that privacy and terms are reachable and clearly linked from forms that collect personal information.

### P2 — technical quality and discoverability

12. Independently inspect robots, sitemap, canonicals, hreflang, redirects, structured data and metadata; submit/inspect through Search Console where authorized.
13. Run Lighthouse and field/Core Web Vitals measurements on current production and on an exact-head preview. Prioritize LCP image payload, JS execution/INP and layout stability/CLS from actual measurements.
14. Run responsive and accessibility checks at 360, 390 and 430 px and a desktop width; include keyboard, screen reader, touch targets, focus restoration, cart/dialog behavior and all three locales.
15. Maintain accurate location-specific structured data, opening hours and channel availability.

## External blockers and safety

- **Runtime access:** no current /healthz status/body/runtime SHA available from this audit environment; authorized operator evidence is needed.
- **Browser/device test:** no Chrome/browser-extension session and no real device was used; order/cart/mobile/accessibility E2E remains unverified.
- **Merchant/operations:** no production database/Clover configuration, backup/restore, signed webhook, printer, refund or SMTP runtime evidence was inspected. No real payment/refund was attempted.
- **Owner decisions:** outstanding catalogue price, SKU/mapping, corporate contact and merchant availability decisions remain in the canonical task queue.
- **Google Drive:** connector is `DISABLED_BY_ADMIN` with installation `NOT_AVAILABLE`; no Drive read/write is possible in this session. No attempt was made to bypass the policy or connect another account.
- **GitHub:** this audit is documentation-only. No application code, source configuration, PR merge, deployment, DNS, secrets, merchant configuration or production data was changed.
- No purchase, payment, live order, refund, data deletion, logout, reset or email occurred.

**Final status: NOT TERMINÉ.** The public-facing site and menu are accessible, but the current runtime SHA, `/healthz`, server-side order/receipt flow, production operational controls, mobile/performance measurements and Drive filing remain unverified or inaccessible. Do not issue a 100% completion claim.

## Evidence URLs

- https://pppmtl.com/
- https://pppmtl.com/order
- https://pppmtl.com/orders
- https://pppmtl.com/track
- https://pppmtl.com/locations
- https://pppmtl.com/locations/saint-leonard
- https://pppmtl.com/offers
- https://pppmtl.com/rewards
- https://pppmtl.com/gift-cards
- https://pppmtl.com/healthz
- https://pppmtl.com/robots.txt
- https://pppmtl.com/sitemap.xml
- https://pppmtl.com/privacy
- https://pppmtl.com/terms
