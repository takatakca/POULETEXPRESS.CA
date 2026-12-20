# Pita Libanais — continuation audit (2026-12-09, Montréal)

## Scope and source-of-truth check

Read the current GitHub canonical handoff, project status, task queue, deployment guide, decisions, AGENTS.md and WORKLOG.md before acting. Current source HEAD at audit start: `1d368f1499d6cfc79580dfa879ba2acb037a6e18` on `main`. GitHub Actions run `47857159501` for that exact SHA completed SUCCESS. Search for open PRs and open issues returned none. No code change, merge or deployment was needed or made in this audit.

Google Drive could not be read or updated: plugin discovery returned Google Drive status `DISABLED_BY_ADMIN`, installation policy `NOT_AVAILABLE`, installed=false. This is an administrator-level access block, not a missing file or an empty folder. The canonical Drive project journal referenced in the existing handoff is https://docs.google.com/document/d/1M9aEd9S-IN-oH_ZcMB5i5cCFgd5Q2CFCXzACnQxP83k/edit. Do not claim Drive was synchronized.

## Pita Libanais facts verified in GitHub source

In `src/config/brands.ts`, Pita Libanais is configured at lines 633–722:
- brand id `pitalibanais`; internal shared-platform host `pitalibanais.pppmtl.com`; name Pita Libanais;
- positioning is Lebanese family meals and shish taouk/shawarma;
- two menu rails: four family-sharing dishes and six shish-taouk/shawarma variants;
- family offers described in code: four plates or four pitas, plus two-person combos;
- all listed DoorDash/Uber Eats order links are `live: false`; DoorDash note says inactive (POS outage), Uber Eats links are hidden;
- phone and brand email fields are null, so the UI falls back to the group's phone;
- shared `both(...)` kitchen helper includes NDG, Saint-Léonard and Hochelaga for this brand, with no order links at Hochelaga.

Do not change the external order links to live without current platform confirmation. Do not invent a dedicated Pita Libanais phone/email, prices, hours or location facts.

## Public page verification

Current web crawl (result dated/crawled 3 days before this audit) finds the public shared-platform route:
https://www.pppmtl.com/marques/pitalibanais

It presents:
- family four-plate and four-pita offers;
- two-person combos;
- shish taouk/shawarma subs, poutines and pizzas;
- NDG hours daily 16:00–03:00 and Saint-Léonard daily 11:00–23:00;
- Hochelaga listed as “call for hours”;
- group telephone (450) 999-4999 and an “Order online” CTA.

The crawler's direct page-open request was inaccessible, so this is indexed/public-crawl evidence, not a browser transaction test. The CTA destination was not verified; no cart, checkout, order submission or payment was performed. The page is on the shared PPPMTL platform, not proof that `pitalibanais.ca` has been purchased or hosts a standalone site.

A separate current crawl of ON2GO's Pita Libanais page shows both NDG and Saint-Léonard but stale/different hours (NDG 16:30–03:15; Saint-Léonard 09:00–23:00) and states Saint-Léonard is counter-only. Do not edit ON2GO without an explicit owner-approved item and verified platform access. Reconcile hours with the approved master before any external correction.

## Owner gates — still blocking brand activation

The GitHub owner-gates checklist and `SOCIO-MASTER-SYNC-2026-10-29.md` say:
- `pitalibanais.ca@gmail.com` is connected but its mapping to Pita Libanais is UNCONFIRMED;
- the email was rejected with “Email address not found” in the recorded TAKATAK email OTP check on 2026-10-30; no completed login or workspace identity was established;
- no dedicated Pita Libanais master fact sheet was found in the recorded audit;
- do not create/claim a Facebook page or sign in/claim accounts using this mailbox until Pierre/Matt confirms the mapping;
- do not merge Pita Libanais with Pi Pita;
- live-capture-first, one brand at a time, one writer per platform; no external post or listing creation without specific approval for that action.

Also, the standalone `pitalibanais.ca` domain is recorded as “à commander”; no purchase or payment was attempted. No purchase, payment, DNS change, platform login, listing claim, social post, or external message was made.

## Competitor review — Boustan

Current Montréal DoorDash menu crawls for Boustan show a wider taxonomy: classic pitas, SAJ pitas, oven-baked pitas, several trio formats, bowls, rice bowls, sides/potatoes/poutines, kids' menu, desserts and group/party boxes. This is a useful competitive benchmark, not authorization to copy protected copy or unverified prices.

Pita Libanais already has a clear point of difference in its shared-page copy: four-plate/four-pita family bundles, two-person bundles, and shish taouk/shawarma crossovers (sub, poutine, pizza). Useful next product refinements after the owner gates are resolved: make family and duo bundles prominent, provide clear protein/side/drink customizations only where Clover actually supports them, add accurate dietary/allergen labels from verified recipes, and surface high-margin sides/drinks/desserts as optional add-ons. Do not invent products or alter Clover item IDs/prices.

## Current disposition

- Completed in this audit: source-of-truth GitHub reread; current SHA/CI/open-work verification; current shared-page and ON2GO crawl; source config audit; competitor benchmark; GitHub note updates.
- Not completed: standalone domain purchase/hosting, confirmed mailbox ownership/mapping, a dedicated master fact sheet, live external order links, live checkout/order/payment test, external listing/social alignment, direct Coolify runtime SHA, Drive synchronization.
- Exact blocking access: Google Drive connector is disabled by administrator (`DISABLED_BY_ADMIN`, `NOT_AVAILABLE`). Separately, the owner must explicitly confirm whether `pitalibanais.ca@gmail.com` belongs to Pita Libanais and approve any external account/listing work. Matt must authorize any domain purchase/payment.
- No “100% complete” or “live ordering verified” claim is made.

## Next exact steps

1. Administrator enables Google Drive connector; read the canonical Pita Libanais master notes and mirror this audit into the correct existing project document without overwriting it.
2. Pierre/Matt confirms the mailbox-to-brand mapping and the current verified address/hours facts, especially whether Hochelaga should remain publicly listed.
3. Only after that, live-capture existing profiles and align them one at a time under item-specific approval; never create a duplicate profile.
4. Obtain a verified order-link target for each kitchen, then test the guest flow up to checkout; do not submit a paid transaction without merchant authorization.
5. Matt separately decides whether to purchase `pitalibanais.ca`; no payment or DNS action until approved.

