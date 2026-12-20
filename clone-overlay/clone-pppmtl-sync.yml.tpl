name: Clone pppmtl sync (one-shot 2026-12-14)
on:
  workflow_dispatch:
permissions:
  contents: write
concurrency:
  group: clone-pppmtl-sync
  cancel-in-progress: false
jobs:
  clone:
    runs-on: ubuntu-latest
    timeout-minutes: 15
    steps:
      - uses: actions/checkout@v4
        with:
          ref: clone-pppmtl-2026-12-14
          fetch-depth: 0
      - name: Apply pppmtl clone + locations-72
        env:
          CLONE_BRAND_ID: __BRAND_ID__
          CLONE_BRAND_NAME: __BRAND_NAME__
          CLONE_REPO: __REPO__
          CLONE_SITE_URL: __SITE_URL__
          CLONE_EXTRA_NOTE: __EXTRA_NOTE_YAML__
        run: python3 clone-overlay/apply-clone.py
      - name: Commit and push clone tree
        run: |
          git config user.name "Taktak (clone pppmtl)"
          git config user.email "takatak.ca@gmail.com"
          git add -A
          git status --porcelain | head -20
          git commit -m "feat(clone): apply the pinned pppmtl tree for __BRAND_NAME__ + locations-72

          Same exact app tree as pppmtl except brand default/logo/text
          (__BRAND_ID__), SITE_URL, BRAND/README, Dockerfile, CI, plus the
          shared 72 mall locations (67 shown, 5 coming soon, no invented
          address). COMPANY-INFORMATION.md and docs/ preserved; previous
          site moved to legacy-2026-12-14/. Canonical (450) 999-4999,
          delivery 5.00. Matt 2026-12-14.

          — Taktak"
          git push origin HEAD:clone-pppmtl-2026-12-14
