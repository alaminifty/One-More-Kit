"""Turns the photos/ folders into the website's gallery, and refreshes Premier League data.
Runs by itself on GitHub (see .github/workflows/site.yml). Nobody needs to run it by hand.
  python tools/build.py photos    python tools/build.py league    (no argument: both)"""
import json, re, shutil, sys, urllib.request
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PHOTOS, OUT, DATA = ROOT / "photos", ROOT / "images" / "web", ROOT / "data"
FPL_ID = 4405215
IMG = {".jpg", ".jpeg", ".png", ".webp", ".heic", ".heif"}
ORDER = ["front", "back", "crest", "collar", "fabric", "worn"]
GROUPS = ["premier-league", "national-teams", "european-clubs", "other"]


def natural(p):
    return [int(x) if x.isdigit() else x.lower() for x in re.split(r"(\d+)", p.name)]


def images(d):
    return sorted((p for p in d.iterdir() if p.suffix.lower() in IMG), key=natural) if d.is_dir() else []


def save(src, name, side=1400):
    from PIL import Image, ImageOps
    try:
        from pillow_heif import register_heif_opener
        register_heif_opener()
    except ImportError:
        pass
    im = ImageOps.exif_transpose(Image.open(src))      # fixes sideways phone photos
    im = im.convert("RGBA" if im.mode in ("RGBA", "LA", "P") else "RGB")
    im.thumbnail((side, side))
    OUT.mkdir(parents=True, exist_ok=True)
    im.save(OUT / f"{name}.webp", quality=82)          # new file carries no GPS or camera data
    return f"images/web/{name}.webp"


def slug(s):
    return re.sub(r"[^a-z0-9]+", "-", s.lower()).strip("-") or "photo"


def caption(p):
    return re.sub(r"^\d+[\s_.-]+", "", p.stem).replace("_", " ").replace("-", " ").strip()


def photos():
    shutil.rmtree(OUT, ignore_errors=True)
    skipped, kits = [], []

    def attempt(p, name, side=1400):
        try:
            return save(p, name, side)
        except Exception as e:                          # one bad file must not stop the site
            skipped.append(f"{p.relative_to(ROOT)}: {e}")

    for group in GROUPS:
        base = PHOTOS / "01-kits" / group
        for d in sorted((x for x in base.iterdir() if x.is_dir()), key=natural) if base.is_dir() else []:
            part = [x.strip() for x in d.name.split("_")]
            no = part.pop(0) if part and part[0].isdigit() else ""
            part += [""] * 3
            shots = []
            for p in images(d):
                src = attempt(p, slug(f"{group}-{d.name}-{p.stem}"))
                if src:
                    shots.append({"label": caption(p).capitalize() or "Photo", "src": src})
            shots.sort(key=lambda s: next((i for i, o in enumerate(ORDER) if o in s["label"].lower()), 9))
            note = d / "note.txt"
            if shots:
                kits.append({"no": no, "cat": group, "team": part[0], "season": part[1], "version": part[2],
                             "note": note.read_text("utf-8-sig").strip() if note.exists() else "", "shots": shots})
    kits.sort(key=lambda k: int(k["no"] or 9999))
    out = {"kits": kits}
    for key, folder in (("matchday", "02-matchday"), ("wearing", "03-wearing")):
        out[key] = [{"src": s, "caption": caption(p)} for i, p in enumerate(images(PHOTOS / folder)) if (s := attempt(p, f"{key}-{i}-{slug(p.stem)}"))]
    face = images(PHOTOS / "04-portrait")
    out["portrait"] = (attempt(face[0], "portrait") or "") if face else ""
    logo = PHOTOS / "05-logo"
    files = sorted(logo.glob("*.svg")) + images(logo) if logo.is_dir() else []
    for key, word in (("logo", "icon"), ("logoFull", "full")):   # icon: menu. full: profile. One file does both jobs.
        f = next((x for x in files if word in x.stem.lower()), files[0] if files else None)
        out[key] = ""
        if f and f.suffix.lower() == ".svg":
            OUT.mkdir(parents=True, exist_ok=True)
            shutil.copy(f, OUT / f"{key}.svg")
            out[key] = f"images/web/{key}.svg"
        elif f:
            out[key] = attempt(f, key, 700) or ""
    write("photos", "PHOTOS", out)
    print(f"{len(kits)} kits, {len(out['matchday'])} matchday, {len(out['wearing'])} wearing")
    for s in skipped:
        print("SKIPPED", s)


def write(name, var, obj):
    DATA.mkdir(exist_ok=True)
    text = json.dumps(obj, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/")
    (DATA / f"{name}.js").write_text(f"const {var} = {text};\n", "utf-8")


def get(path):
    req = urllib.request.Request("https://fantasy.premierleague.com/api/" + path, headers={"User-Agent": "Mozilla/5.0"})
    with urllib.request.urlopen(req, timeout=30) as r:
        return json.load(r)


def league():
    boot, fx = get("bootstrap-static/"), get("fixtures/")
    ids = {t["id"]: t["short_name"] for t in boot["teams"]}
    games = [{"md": f["event"], "utc": f["kickoff_time"], "h": ids[f["team_h"]], "a": ids[f["team_a"]],
              "hs": f["team_h_score"] if f["started"] else None, "as": f["team_a_score"] if f["started"] else None,
              "ft": bool(f["finished_provisional"])} for f in fx if f["event"] and f["kickoff_time"]]
    fpl = None
    try:
        e = get(f"entry/{FPL_ID}/")
        fpl = {"team": e["name"], "total": e["summary_overall_points"], "rank": e["summary_overall_rank"],
               "gw": e["current_event"], "gwPoints": e["summary_event_points"]}
    except Exception as err:
        print("FPL profile not available:", err)
    write("league", "LEAGUE", {"updated": datetime.now(timezone.utc).isoformat(timespec="seconds"),
                               "teams": {t["short_name"]: t["name"] for t in boot["teams"]}, "games": games, "fpl": fpl})
    print(len(games), "fixtures,", sum(g["ft"] for g in games), "played, FPL", fpl)


if __name__ == "__main__":
    what = sys.argv[1] if len(sys.argv) > 1 else "both"
    if what != "league":
        photos()
    if what != "photos":
        try:
            league()
        except Exception as err:                        # keep the last good data if the source is down
            print("League data not refreshed:", err)
