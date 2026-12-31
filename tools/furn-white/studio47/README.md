# STUDIO 47: the 16 new pieces

Rebuild: put the 16 photos and these scripts in one folder, run `python3 seg47.py`, then `python3 exp47.py`, then `node test47.js` and `python3 cmp.py`.
The scripts use /tmp/w47 as that folder, /tmp/w/pack for the first three pieces, and the wood photos under /tmp/up.

- `seg47.py` cuts the piece out and splits fabric from wood. `rec.py` smooths the outline and keeps only the floor shadow. `exp47.py` writes the layers and one furniture.json with all 19 pieces.
- `test47.js` paints every colour in Chromium, `cmp.py` compares it with the Python picture and makes the sheets.
- Differences in thin dark grooves for non-oak woods are expected: the browser layers keep them darker, as in the photo.
- The layers are data: never recompress or resize them.
