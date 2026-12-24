"""Bring the WEB 1, 2, 3 and 4 photo sets (2026-12-24) into the site. A photo missing from the folder is skipped.
Run WEB 4 last: it replaces two photos of WEB 1.
Usage: python3 tools/photos/import_web.py <folder with the unzipped photos as name.jpg>
Then rebuild the packs with tools/photos/build.py."""
import sys, os
import numpy as np, cv2
from PIL import Image
SRC = sys.argv[1]
def has(n): return os.path.exists(f"{SRC}/{n}.jpg")
def load(n): return Image.open(f"{SRC}/{n}.jpg").convert("RGB")
def save(im, out, q=84):
    os.makedirs(os.path.dirname(out), exist_ok=True)
    im.save(out, quality=q, **({"method": 6} if out.endswith("webp") else {"optimize": True, "progressive": True}))
def flat(im, box, smooth=9):
    "Paint small unreadable print away inside box, keeping the light on the surface."
    a = np.asarray(im).copy(); x0, y0, x1, y1 = box; r = a[y0:y1, x0:x1]
    g = cv2.cvtColor(r, cv2.COLOR_RGB2GRAY); bg = cv2.morphologyEx(g, cv2.MORPH_CLOSE, np.ones((25, 25), np.uint8))
    m = cv2.dilate(((bg.astype(int) - g) > 10).astype(np.uint8) * 255, np.ones((5, 5), np.uint8))
    a[y0:y1, x0:x1] = cv2.inpaint(r, m, 5, cv2.INPAINT_TELEA); return Image.fromarray(a)

# landscape product photos, 1100 x 880
W = {"bm": "floor_tile_60x60 floor_tile_60x120 outdoor_tiles window_sills countertops wall_cladding floor_standing_toilet pedestal_basin cisterns kitchen_mixer concealed_shower_set paper_holder exterior_paint primers_sealers waterproofing frosted_glass gypsum_boards",
 "hm": "gauze_rolls visitor_coats pull_up_pants dry_wipes hand_soap absorbent_pads headrest_covers calf_sleeves thumb_supports waiting_seats",
 "mp": "solar_rails kiosk_display metal_signage", "fu": "waiting_seating", "tx": "cotton_yarn",
 "bp": "body_hair_mist micellar_water", "fd": "mango_pomegranate_frozen concentrates_purees syrups_hibiscus roasted_peanuts_seeds pickles_lemons",
 "pk": "shelf_ready_display_box printed_roll_film",
 "cg": "softcover_notebooks weekly_planner leather_desk_tray coin_pouches glasses_cases wash_bag sweatshirts jackets_vests drawstring_bags bakhoor_box room_spray mint_chamomile_tea date_syrup plaques award_box espresso_cups mug_gift_box sports_bottles shaker_bottles usb_drives travel_adapter leather_cable_ties"}
for d, names in W.items():
    for n in names.split():
        if not has(f"web_{d}_{n}"): continue
        im = load(f"web_{d}_{n}")
        if n == "concentrates_purees": im = flat(im, (1290, 700, 1375, 860))
        if n == "espresso_cups":  # the saucers carried the name of a real coffee company
            a = np.asarray(im).copy()
            zone = np.zeros(a.shape[:2], np.uint8)
            for line in (((574, 552), (635, 540), (700, 500)), ((1136, 590), (1200, 580), (1284, 535)), ((552, 1020), (610, 1008), (686, 965)), ((1200, 1053), (1260, 1030), (1326, 982))):
                cv2.polylines(zone, [np.array(line, np.int32)], False, 255, 30)
            i = a.astype(int); m = ((i.max(2) < 135) & (i.max(2) - i.min(2) < 45)).astype(np.uint8) * 255 & zone
            last = np.zeros_like(zone); cv2.line(last, (1262, 1022), (1322, 976), 255, 24)
            m |= ((i.max(2) < 170) & (i.max(2) - i.min(2) < 70)).astype(np.uint8) * 255 & last
            a = cv2.inpaint(a, cv2.dilate(m, np.ones((5, 5), np.uint8)), 3, cv2.INPAINT_TELEA)
            im = Image.fromarray(a)
        save(im.resize((1100, 880), Image.LANCZOS), f"img/{d}/x_{n}.webp")
for n, k in [("smart_bulb", "smart"), ("floodlight", "flood"), ("garden_spike_light", "spike")]:
    if not has("web_el_" + n): continue
    im = load("web_el_" + n)
    save(im.resize((1100, 880), Image.LANCZOS), f"img/el/lt_{k}.webp"); save(im.resize((150, 120), Image.LANCZOS), f"img/el/th_lt_{k}.webp", 80)

# Ready Products, portrait 4:5. The 3:4 originals lose a strip; TOP = share taken from above the head
import glob, re
TOP = {28: .5, 26: .7, 22: .8, 23: .8, 24: .8}
for p in glob.glob(f"{SRC}/rp_*.jpg"):
    c = int(re.search(r"rp_(\d+)_", p)[1]); im = Image.open(p).convert("RGB"); w, h = im.size
    cut = h - round(w * 1.25)
    if cut > 0:
        t = round(cut * TOP.get(c, .9)); im = im.crop((0, t, w, t + round(w * 1.25)))
    save(im.resize((720, 900), Image.LANCZOS), f"img/rp/{c}.webp", 82)

# service pages, 1100 x 780
S = {"brand_hero": "brand-hero", "brand_hoodies": "brand-hoodies", "brand_furniture": "brand-furniture", "brand_serum": "brand-serum", "make_sketch": "mfg-brief", "make_preparation": "mfg-ready", "make_check": "mfg-check", "make_sofa": "mfg-sofa", "make_knitwear": "mfg-knit", "make_bottles": "mfg-bottles", "make_gift_box": "mfg-giftbox", "factory_documents": "mfg-papers"}
for n, o in S.items():
    if not has("web_sv_" + n): continue
    im = load("web_sv_" + n); h = round(1600 * 780 / 1100); t = {"make_check": 0, "make_sofa": 1280 - h, "brand_hero": 1280 - h}.get(n, (1280 - h) // 2)
    save(im.crop((0, t, 1600, t + h)).resize((1100, 780), Image.LANCZOS), f"img/{o}.jpg", 84)
# Launch Your Own Brand: hoodie and T-shirt tiles, whole face in the square
if has("rp_04_hoodie"): save(load("rp_04_hoodie").crop((60, 230, 1280, 1450)).resize((720, 720), Image.LANCZOS), "img/launch/product_1.webp")
if has("rp_01_t_shirt"): save(load("rp_01_t_shirt").crop((0, 200, 1280, 1480)).resize((720, 720), Image.LANCZOS), "img/launch/product_2.webp")
