#!/usr/bin/env python3
"""Clone pppmtl (pinned SHA) into this brand repo — Matt 2026-12-14.

Same exact app tree as pppmtl (src/public/scripts/db + root configs, the
proved BMBD recipe) except brand default/logo/text (brands.ts entry already
carries the brand), SITE_URL, BRAND.md/README, Dockerfile, CI, plus the
shared locations-72 overlay. Existing COMPANY-INFORMATION.md and docs/**
are preserved in place (target wins); everything else pre-existing moves
to legacy-2026-12-14/ (nothing deleted except the binary-push probe).
"""
import os, shutil, subprocess, tempfile
from pathlib import Path

BRAND_ID = os.environ["CLONE_BRAND_ID"]
BRAND_NAME = os.environ["CLONE_BRAND_NAME"]
REPO = os.environ["CLONE_REPO"]
SITE_URL = os.environ["CLONE_SITE_URL"]
EXTRA_NOTE = os.environ.get("CLONE_EXTRA_NOTE", "")
PPP_SHA = "a3fbf33ece369690876ec3c7f129208b0a2b6404"

def run(*a, **kw):
    subprocess.run(a, check=True, **kw)


def fetch_source(src):
    run("git", "init", "-q", src)
    run("git", "-C", src, "remote", "add", "origin", "https://github.com/takatakca/pppmtl.git")
    run("git", "-C", src, "fetch", "-q", "--depth=1", "origin", PPP_SHA)
    run("git", "-C", src, "checkout", "-q", "--detach", "FETCH_HEAD")
    head = subprocess.check_output(["git", "-C", src, "rev-parse", "HEAD"], text=True).strip()
    assert head == PPP_SHA, head
    print("pppmtl source", head)


def archive_path(source, directory, legacy):
    if os.path.commonpath((os.path.realpath(directory), legacy)) != legacy:
        raise ValueError(f"Archive path leaves the legacy directory: {directory}")
    os.makedirs(directory, exist_ok=True)
    destination = os.path.join(directory, os.path.basename(source))
    if os.path.lexists(destination):
        raise FileExistsError(destination)
    shutil.move(source, destination)


def prepare_clone(ROOT, src, preserve, *, write_workflows=True):
    OVERLAY = os.path.join(ROOT, "clone-overlay")
    # The pinned source already implements and tests the single public locations section.
    location_files = (
        "src/data/locations-72.json",
        "src/config/locations-72.ts",
        "src/config/locations-72.test.ts",
        "src/config/locations-directory.test.tsx",
        "src/components/locations/locations-72-section.tsx",
        "src/routes/locations.index.tsx",
    )
    for path in location_files:
        assert os.path.isfile(os.path.join(src, path)), f"missing pinned locations file {path}"
    with open(os.path.join(src, location_files[0]), "rb") as pinned_data, open(
        os.path.join(OVERLAY, "locations-72.json"), "rb"
    ) as overlay_data:
        assert pinned_data.read() == overlay_data.read(), "pinned locations differ from overlay payload"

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
            if write_workflows and os.path.isdir(wfdir):
                for wf in os.listdir(wfdir):
                    if wf != "clone-pppmtl-sync.yml":
                        dst = os.path.join(legacy, ".github", "workflows")
                        archive_path(os.path.join(wfdir, wf), dst, legacy)
            continue
        if name == "probe2.webp":
            os.remove(os.path.join(ROOT, name))
            print("removed binary-push probe probe2.webp")
            continue
        archive_path(os.path.join(ROOT, name), legacy, legacy)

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

    def patch(path, old, new, count=1):
        p = os.path.join(ROOT, path)
        s = open(p).read()
        assert s.count(old) == count, (path, old[:60], s.count(old))
        open(p, "w").write(s.replace(old, new))
        print("patched", path)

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

    patch("src/lib/brand/__tests__/brands.test.ts",
          'expect(resolveBrandId("pouletpoulet.popoulet.ca")).toBe("pouletpoulet");',
          'expect(resolveBrandId("pouletexpress.on2go.ca")).toBe("pouletpoulet");')

    # The branch default is a host fallback; only PPP owns PPP's delivery links.
    patch("src/context/brand.tsx",
          "if (brand.id === DEFAULT_BRAND_ID) return orderingChannels;",
          'if (brand.id === "ppp") return orderingChannels;')

    patch("eslint.config.js", 'ignores: ["dist", ".output", ".vinxi", "mobile"]',
          'ignores: ["dist", ".output", ".vinxi", "mobile", "legacy-2026-12-14"]')
    patch("package.json", '"test": "vitest run"',
          '"test": "vitest run --exclude legacy-2026-12-14/**"')

    for tpl, dst in [("Dockerfile.tpl", "Dockerfile"),
                     ("ci.yml.tpl", ".github/workflows/ci.yml"),
                     ("BRAND.md.tpl", "BRAND.md"),
                     ("README.md.tpl", "README.md"),
                     ("CLONE-72-2026-12-14.md.tpl", "docs/CLONE-72-2026-12-14.md")]:
        if not write_workflows and dst.startswith(".github/workflows/"):
            continue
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
    if write_workflows and os.path.exists(sync):
        os.remove(sync)


def install_clone(candidate, target):
    backup = Path(tempfile.mkdtemp(prefix=".clone-original-", dir=target.parent))
    archived, installed = [], []
    try:
        for path in sorted(target.iterdir()):
            if path.name != ".git":
                path.rename(backup / path.name)
                archived.append(path.name)
        for path in sorted(candidate.iterdir()):
            path.rename(target / path.name)
            installed.append(path.name)
    except BaseException:
        try:
            for name in reversed(installed):
                (target / name).rename(candidate / name)
            for name in reversed(archived):
                (backup / name).rename(target / name)
            backup.rmdir()
        except OSError as error:
            raise RuntimeError(f"Could not restore target directory; originals kept at {backup}") from error
        raise
    shutil.rmtree(backup)


def main():
    target = Path.cwd()
    assert (target / ".git").is_dir(), "must run at repo root"
    assert (target / "clone-overlay/locations-72.json").is_file(), "overlay missing"
    for relative in (".github", ".github/workflows", "clone-overlay", "legacy-2026-12-14"):
        if (target / relative).is_symlink():
            raise ValueError(f"Expected a real repo directory: {relative}")

    def skip_git(directory, entries):
        return {".git"} if Path(directory) == target else set()

    # All checks and edits run in an isolated sibling on the same filesystem.
    with tempfile.TemporaryDirectory(prefix=".clone-stage-", dir=target.parent) as directory:
        work = Path(directory)
        source = work / "source"
        candidate = work / "candidate"
        fetch_source(source)
        shutil.copytree(target, candidate, ignore=skip_git, symlinks=True)
        prepare_clone(candidate, source, work / "preserved")
        install_clone(candidate, target)
    print("clone applied:", BRAND_NAME, REPO)


if __name__ == "__main__":
    main()
