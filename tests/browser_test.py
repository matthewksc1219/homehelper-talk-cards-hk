#!/usr/bin/env python3
"""Browser test + screenshots using headless Chromium (no Playwright dependency).
Loads index.html?autotest=1 at several sizes, checks in-page autotest results
(incl. horizontal overflow), captures screenshots. Screenshots stay local."""
import pathlib, shutil, subprocess, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
SHOTS = ROOT / "screenshots"; SHOTS.mkdir(exist_ok=True)
CANDIDATES = [
    pathlib.Path.home() / ".cache/ms-playwright/chromium_headless_shell-1260/chrome-headless-shell-linux64/chrome-headless-shell",
    pathlib.Path(shutil.which("chromium") or "/nonexistent"),
    pathlib.Path(shutil.which("google-chrome") or "/nonexistent"),
]
CHROME = next((str(p) for p in CANDIDATES if p.exists()), None)
if not CHROME:
    print("FAIL - no headless Chromium found"); sys.exit(1)

SIZES = [("mobile360",360,740),("mobile390",390,844),("tablet-portrait",768,1024),
         ("tablet-landscape",1024,768),("desktop",1280,800)]
checks = []
def ok(cond, name):
    checks.append((bool(cond), name)); print(("  ok - " if cond else "  FAIL - ") + name)

for name, w, h in SIZES:
    url = (ROOT / "index.html").as_uri() + "?autotest=1"
    shot = SHOTS / f"{name}.png"
    r = subprocess.run([CHROME,"--headless","--disable-gpu","--no-sandbox",
        f"--window-size={w},{h}","--virtual-time-budget=5000",
        f"--screenshot={shot}","--dump-dom",url],
        capture_output=True, text=True, timeout=60)
    dom = r.stdout
    ok("AUTOTEST-PASS" in dom, f"{name} {w}x{h} autotest pass")
    ok("FAIL " not in dom.split("autotest-results")[-1][:2000] if "autotest-results" in dom else False,
       f"{name} no autotest FAIL lines")
    ok(shot.exists() and shot.stat().st_size > 5000, f"{name} screenshot saved ({shot.stat().st_size if shot.exists() else 0} bytes)")

passed = sum(1 for c,_ in checks if c)
print(f"\n{passed}/{len(checks)} browser checks passed")
sys.exit(0 if passed == len(checks) else 1)
