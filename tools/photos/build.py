"""Make the photo files that pages load after they open (see photos.js).

  python3 tools/photos/build.py            rebuild all of photos/*.txt
  python3 tools/photos/build.py food rp-*  rebuild some

packs.json lists the photos of each file in the order they should arrive: top of the page first.
The photos themselves live under img/ in this repository. Photos that are only in a pack are NOT
published on their own; publish photos/<name>.txt instead. New page: add its list to packs.json,
then run this.
"""
import base64, fnmatch, io, json, os, sys
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
TYPES = {".webp": "image/webp", ".jpg": "image/jpeg", ".png": "image/png"}

# Page photos are packed as light copies (the files in img/ stay as they are), because the preview holds 256 MiB in all.
# Packs made of photos that are already small are left alone.
KEEP = ("rf-*", "rc-*", "dc-*", "in-*", "ready-*", "dyo", "studio", "launch", "dashboard")
WIDE, QUALITY = 1000, 66

def light(path):
    raw = open(path, "rb").read()
    im = Image.open(io.BytesIO(raw))
    if im.mode == "P":
        im = im.convert("RGBA")
    if im.width > WIDE:
        im = im.resize((WIDE, round(im.height * WIDE / im.width)), Image.LANCZOS)
    b = io.BytesIO()
    im.save(b, "WEBP", quality=QUALITY, method=6)
    small = b.getvalue()
    return (small, "image/webp") if len(small) < len(raw) * .85 else (raw, TYPES[os.path.splitext(path)[1]])

def main():
    packs = json.load(open(os.path.join(HERE, "packs.json")))
    want = sys.argv[1:] or ["*"]
    os.makedirs(os.path.join(ROOT, "photos"), exist_ok=True)
    for name, files in packs.items():
        if not any(fnmatch.fnmatch(name, w) for w in want):
            continue
        assert len(files) == len(set(files)), "listed twice in " + name
        out = os.path.join(ROOT, "photos", name + ".txt")
        with open(out, "w") as f:
            for p in files:
                full = os.path.join(ROOT, p)
                if any(fnmatch.fnmatch(name, k) for k in KEEP):
                    raw, kind = open(full, "rb").read(), TYPES[os.path.splitext(p)[1]]
                else:
                    raw, kind = light(full)
                f.write(f"{p}\tdata:{kind};base64,{base64.b64encode(raw).decode()}\n")
        print(f"{name}.txt  {len(files)} photos  {os.path.getsize(out) // 1024} KB")

main()
