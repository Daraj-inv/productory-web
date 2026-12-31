# Furniture on white photos (STUDIO 46)

Photos: white fabric, light oak, plain blue background. `furn-white.js` recolours them in the browser; `img/furn-white/` holds what it reads.

    FW.load("img/furn-white/").then(() => FW.piece("sofa")).then(p => FW.paint(canvas, p, {fabric: "#1F2D4A", wood: "walnut"}))

- Pieces: `sofa`, `chair` (fabric + wood), `table` (wood only). 1200 x 896 px.
- `fabric`: any hex; tested colours are in `furniture.json`. `wood`: `oak` (as photographed), `white`, `honey` (teak), `grey`, `walnut`, `wenge`, `black`.
- `bg`: any hex, `null` = transparent with the floor shadow kept. Default `#EFEEEC`.
- Files per piece: `mask` (R = piece, G = wood share, B = floor shadow), `fabric` and `wood` (R = light, G = fine detail), `oak` (the photo's own wood colour). They are lossless and must stay so: do not recompress them.
- It changes colour only. Wood keeps oak's grain and fabric keeps its weave, so do not offer velvet, leather or boucle on these photos.

Rebuild (paths point at /tmp/w and /tmp/up): `seg.py` finds the parts, `rec.py` is the method, `run.py` makes the pictures, `exp.py` writes the browser files, `test.js` paints all of them in Chromium for comparison with `run.py`. Needs numpy, scipy and opencv.
