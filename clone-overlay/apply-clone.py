#!/usr/bin/env python3
"""Clone pppmtl (pinned SHA) into this brand repo — Matt 2026-12-14.

Same exact app tree as pppmtl (src/public/scripts/db + root configs, the
proved BMBD recipe) except brand default/logo/text (brands.ts entry already
carries the brand), SITE_URL, BRAND.md/README, Dockerfile, CI, plus the
shared locations-72 overlay. Existing COMPANY-INFORMATION.md and docs/**
are preserved in place (target wins); everything else pre-existing moves
to legacy-2026-12-14/ (nothing deleted except the binary-push probe).
"""
import os, shutil, subprocess

BRAND_ID = os.environ["CLONE_BRAND_ID"]
BRAND_NAME = os.environ["CLONE_BRAND_NAME"]
REPO = os.environ["CLONE_REPO"]
SITE_URL = os.environ["CLONE_SITE_URL"]
EXTRA_NOTE = os.environ.get("CLONE_EXTRA_NOTE", "")
PPP_SHA = "a3fbf33ece369690876ec3c7f129208b0a2b6404"
ROOT = os.getcwd()
OVERLAY = os.path.join(ROOT, "clone-overlay")
assert os.path.isdir(os.path.join(ROOT, ".git")), "must run at repo root"
assert os.path.isfile(os.path.join(OVERLAY, "locations-72.json")), "overlay missing"

def run(*a, **kw):
    subprocess.run(a, check=True, **kw)

src = "/tmp/pppmtl-src"
shutil.rmtree(src, ignore_errors=True)
run("git", "init", "-q", src)
run("git", "-C", src, "remote", "add", "origin", "https://github.com/takatakca/pppmtl.git")
run("git", "-C", src, "fetch", "-q", "--depth=1", "origin", PPP_SHA)
run("git", "-C", src, "checkout", "-q", "--detach", "FETCH_HEAD")
head = subprocess.check_output(["git", "-C", src, "rev-parse", "HEAD"], text=True).strip()
assert head == PPP_SHA, head
print("pppmtl source", head)

preserve = "/tmp/clone-preserve"
shutil.rmtree(preserve, ignore_errors=True)
os.makedirs(preserve)
for p in ["COMPANY-INFORMATION.md", "docs"]:
    full = os.path.join(ROOT, p)
    if os.path.isdir(full):
        shutil.copytree(full, os.path.join(preserve, p))
    elif os.path.exists(full):
        shutil.copy2(full, os.path.join(preserve, p))

legacy = os.path.join(ROOT, "legacy-2026-12-14")
keep = {".git", "clone-overlay", "legacy-2026-12-14"}
for name in sorted(os.listdir(ROOT)):
    if name in keep:
        continue
    if name == ".github":
        wfdir = os.path.join(ROOT, ".github", "workflows")
        if os.path.isdir(wfdir):
            for wf in os.listdir(wfdir):
                if wf != "clone-pppmtl-sync.yml":
                    dst = os.path.join(legacy, ".github", "workflows")
                    os.makedirs(dst, exist_ok=True)
                    shutil.move(os.path.join(wfdir, wf), os.path.join(dst, wf))
        continue
    if name == "probe2.webp":
        os.remove(os.path.join(ROOT, name))
        print("removed binary-push probe probe2.webp")
        continue
    os.makedirs(legacy, exist_ok=True)
    shutil.move(os.path.join(ROOT, name), os.path.join(legacy, name))

for d in ["src", "public", "scripts", "db", "docs"]:
    shutil.copytree(os.path.join(src, d), os.path.join(ROOT, d))
for f in ["package.json", "bun.lock", "bunfig.toml", "components.json", "eslint.config.js",
          "tsconfig.json", "vite.config.ts", ".env.example", ".gitignore", ".prettierrc",
          ".prettierignore", "AGENTS.md", "CLAUDE.md"]:
    shutil.copy2(os.path.join(src, f), os.path.join(ROOT, f))

if os.path.exists(os.path.join(preserve, "COMPANY-INFORMATION.md")):
    shutil.copy2(os.path.join(preserve, "COMPANY-INFORMATION.md"),
                 os.path.join(ROOT, "COMPANY-INFORMATION.md"))
if os.path.isdir(os.path.join(preserve, "docs")):
    shutil.copytree(os.path.join(preserve, "docs"), os.path.join(ROOT, "docs"),
                    dirs_exist_ok=True)

shutil.copy2(os.path.join(OVERLAY, "locations-72.json"),
             os.path.join(ROOT, "src/data/locations-72.json"))
shutil.copy2(os.path.join(OVERLAY, "locations-72.ts"),
             os.path.join(ROOT, "src/config/locations-72.ts"))
shutil.copy2(os.path.join(OVERLAY, "locations-72.test.ts"),
             os.path.join(ROOT, "src/config/locations-72.test.ts"))
os.makedirs(os.path.join(ROOT, "src/components/locations"), exist_ok=True)
shutil.copy2(os.path.join(OVERLAY, "locations-72-section.tsx"),
             os.path.join(ROOT, "src/components/locations/locations-72-section.tsx"))

def patch(path, old, new, count=1):
    p = os.path.join(ROOT, path)
    s = open(p).read()
    assert s.count(old) == count, (path, old[:60], s.count(old))
    open(p, "w").write(s.replace(old, new))
    print("patched", path)

p = os.path.join(ROOT, "src/routes/locations.index.tsx")
s = open(p).read()
assert "Locations72Section" not in s
lines = s.split("\n")
last = max(i for i, l in enumerate(lines[:30]) if l.startswith("import "))
lines.insert(last + 1,
             'import { Locations72Section } from "@/components/locations/locations-72-section";')
s = "\n".join(lines)
assert s.count("      </main>") == 1
open(p, "w").write(s.replace("      </main>", "        <Locations72Section />\n      </main>"))
print("patched locations.index.tsx")

patch("src/config/brands.ts", 'export const DEFAULT_BRAND_ID: BrandId = "ppp";',
      f'export const DEFAULT_BRAND_ID: BrandId = "{BRAND_ID}";')
patch("src/config/brands.ts", 'domain: "pouletpoulet.popoulet.ca",', 'domain: "pouletexpress.on2go.ca",')
patch("src/config/brands.ts", 'publicListingUrl: "https://pppmtl.com/marques/pouletpoulet",', 'publicListingUrl: "https://pouletexpress.on2go.ca",')
patch("src/config/site.ts", 'export const SITE_URL = "https://pppmtl.com";',
      f'export const SITE_URL = "{SITE_URL}";')
for old in ['expect(resolveBrandId("")).toBe("ppp");',
            'expect(resolveBrandId("evil.example.com")).toBe("ppp");',
            'expect(resolveBrandId("ooeuf.ca.evil.example.com")).toBe("ppp");']:
    patch("src/lib/brand/__tests__/brands.test.ts", old,
          old.replace('"ppp"', f'"{BRAND_ID}"'))

patch("src/config/locations-directory.test.tsx",
      'import { restaurantLocations } from "@/config/locations";',
      'import { restaurantLocations } from "@/config/locations";\n'
      'import { locations72 } from "@/config/locations-72";')
patch("src/config/locations-directory.test.tsx",
      "expect(cards).toHaveLength(restaurantLocations.length);",
      "expect(cards).toHaveLength(restaurantLocations.length + locations72.length);")

patch("eslint.config.js", 'ignores: ["dist", ".output", ".vinxi", "mobile"]',
      'ignores: ["dist", ".output", ".vinxi", "mobile", "legacy-2026-12-14"]')
patch("package.json", '"test": "vitest run"',
      '"test": "vitest run --exclude legacy-2026-12-14/**"')

for tpl, dst in [("Dockerfile.tpl", "Dockerfile"),
                 ("ci.yml.tpl", ".github/workflows/ci.yml"),
                 ("BRAND.md.tpl", "BRAND.md"),
                 ("README.md.tpl", "README.md"),
                 ("CLONE-72-2026-12-14.md.tpl", "docs/CLONE-72-2026-12-14.md")]:
    txt = open(os.path.join(OVERLAY, tpl)).read()
    txt = (txt.replace("__BRAND_ID__", BRAND_ID)
              .replace("__BRAND_NAME__", BRAND_NAME)
              .replace("__REPO__", REPO)
              .replace("__SITE_URL__", SITE_URL)
              .replace("__PPP_SHA__", PPP_SHA)
              .replace("__EXTRA_NOTE__", EXTRA_NOTE))
    parent = os.path.dirname(os.path.join(ROOT, dst))
    if parent:
        os.makedirs(parent, exist_ok=True)
    open(os.path.join(ROOT, dst), "w").write(txt)
    print("wrote", dst)
shutil.copy2(os.path.join(OVERLAY, "dockerignore"), os.path.join(ROOT, ".dockerignore"))

shutil.rmtree(OVERLAY)
sync = os.path.join(ROOT, ".github/workflows/clone-pppmtl-sync.yml")
if os.path.exists(sync):
    os.remove(sync)
print("clone applied:", BRAND_NAME, REPO)
