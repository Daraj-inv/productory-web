"""Make the photo files that pages load after they open (see photos.js).

  python3 tools/photos/build.py            rebuild all of photos/*.txt
  python3 tools/photos/build.py food rp-*  rebuild some

packs.json lists the photos of each file in the order they should arrive: top of the page first.
The photos themselves live under img/ in this repository. Photos that are only in a pack are NOT
published on their own; publish photos/<name>.txt instead. New page: add its list to packs.json,
then run this.
"""
import base64, fnmatch, json, os, sys
HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
TYPES = {".webp": "image/webp", ".jpg": "image/jpeg", ".png": "image/png"}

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
                b = base64.b64encode(open(os.path.join(ROOT, p), "rb").read()).decode()
                f.write(f"{p}\tdata:{TYPES[os.path.splitext(p)[1]]};base64,{b}\n")
        print(f"{name}.txt  {len(files)} photos  {os.path.getsize(out) // 1024} KB")

main()
