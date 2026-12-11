"""Egypt Manufacturing Map v2 data: Egypt detail + region land for 'Egypt to the world', dot-density grid,
roads, ports, zones, SCZone area, sea routes with destinations (indicative transit days).
Counts come only from the factory workbook summary sheets (no factory names)."""
import json, math, openpyxl

LON0, LAT1 = 24.9, 31.95
K = 80; C = math.cos(math.radians(27))
def P(lon, lat): return ((lon - LON0) * K * C, (LAT1 - lat) * K)
EG_W, EG_H = P(36.4, 21.8)

def dp(pts, tol):
    if len(pts) < 3: return pts
    a, b = pts[0], pts[-1]; dx, dy = b[0]-a[0], b[1]-a[1]; L = math.hypot(dx, dy) or 1e-9
    i, dmax = 0, -1
    for k in range(1, len(pts)-1):
        d = abs(dy*pts[k][0] - dx*pts[k][1] + b[0]*a[1] - b[1]*a[0]) / L
        if d > dmax: i, dmax = k, d
    if dmax > tol:
        return dp(pts[:i+1], tol)[:-1] + dp(pts[i:], tol)
    return [a, b]

def ring_d(r, tol):
    q = [P(x, y) for x, y in r]; h = len(q)//2
    pts = dp(q[:h+1], tol)[:-1] + dp(q[h:], tol)
    if len(pts) < 4: return ''
    return 'M' + 'L'.join(f'{x:.1f},{y:.1f}' for x, y in pts) + 'Z'

G = json.load(open('/tmp/eg.json'))
egypt_rings = []
region = {}
WB = (-20, 66, -12, 58)  # lon0, lon1, lat0, lat1 for the world view
NEAR = {'Egypt', 'Libya', 'Sudan', 'Israel', 'Palestine', 'Jordan', 'Saudi Arabia'}
for f in G['features']:
    n = f['properties']['name']
    g = f['geometry']; polys = g['coordinates'] if g['type'] == 'MultiPolygon' else [g['coordinates']]
    d = ''
    for poly in polys:
        r = poly[0]
        xs = [p[0] for p in r]; ys = [p[1] for p in r]
        if max(xs) < WB[0] or min(xs) > WB[1] or max(ys) < WB[2] or min(ys) > WB[3]: continue
        span = max(max(xs)-min(xs), max(ys)-min(ys))
        if n not in NEAR and span < 0.6: continue
        tol = 0.35 if n in NEAR else 4.5
        d += ring_d(r, tol)
        if n == 'Egypt': egypt_rings.append([P(x, y) for x, y in r])
    if d: region[n] = d

# dot grid inside Egypt
def inside(pt, ring):
    x, y = pt; c = False; j = len(ring)-1
    for i in range(len(ring)):
        xi, yi = ring[i]; xj, yj = ring[j]
        if (yi > y) != (yj > y) and x < (xj-xi)*(y-yi)/(yj-yi+1e-12)+xi: c = not c
        j = i
    return c
big = max(egypt_rings, key=len)
STEP = 10
dots = []
y = STEP/2
row = 0
while y < EG_H:
    x = STEP/2 + (STEP/2 if row % 2 else 0)
    while x < EG_W:
        if inside((x, y), big): dots.append([round(x, 1), round(y, 1)])
        x += STEP
    y += STEP*0.866; row += 1

def line(pts): return [[round(v, 1) for v in P(lo, la)] for la, lo in pts]
nile = line([(22.0,31.4),(22.6,31.9),(23.2,32.4),(23.6,32.75),(23.97,32.88),(24.09,32.9),(24.47,32.95),(24.98,32.87),(25.29,32.55),(25.69,32.64),(26.0,32.75),(26.16,32.72),(26.1,32.45),(26.05,32.24),(26.25,31.95),(26.56,31.69),(26.9,31.4),(27.18,31.18),(27.6,30.85),(28.1,30.75),(28.6,30.85),(29.07,31.1),(29.6,31.2),(30.05,31.23),(30.2,31.13)])
ros = line([(30.2,31.13),(30.6,30.9),(30.9,30.75),(31.1,30.6),(31.4,30.42)])
dam = line([(30.2,31.13),(30.6,31.2),(30.85,31.3),(31.05,31.4),(31.25,31.6),(31.47,31.84)])
canal = line([(31.26,32.3),(30.95,32.31),(30.6,32.27),(30.3,32.38),(29.97,32.55)])
lake = line([(23.95,32.88),(23.6,32.7),(23.2,32.45),(22.8,32.05),(22.3,31.6),(22.0,31.35),(22.0,31.55),(22.4,31.85),(22.9,32.3),(23.3,32.65),(23.7,32.95),(23.95,32.95)])

ROADS = {
 "Cairo–Alexandria Desert Road": [(30.05,31.2),(30.1,30.95),(30.37,30.53),(30.7,30.12),(31.0,29.98),(31.18,29.93)],
 "Cairo–Alexandria Agricultural Road": [(30.05,31.24),(30.46,31.18),(30.79,31.0),(31.03,30.47),(31.18,29.93)],
 "Cairo–Ismailia–Port Said": [(30.07,31.3),(30.23,31.47),(30.3,31.74),(30.6,32.27),(30.95,32.31),(31.26,32.3)],
 "Cairo–Suez Road": [(30.05,31.3),(30.03,31.9),(29.97,32.55)],
 "Cairo–Ain Sokhna Road": [(30.0,31.4),(29.85,31.9),(29.6,32.35)],
 "Red Sea Coast Road": [(29.97,32.55),(29.6,32.35),(29.1,32.65),(28.35,33.08),(27.2,33.8),(26.74,33.94),(26.1,34.28),(25.07,34.89)],
 "Safaga–Qena Road": [(26.74,33.94),(26.45,33.3),(26.16,32.72)],
 "Nile Valley Road": [(29.98,31.2),(29.07,31.1),(28.1,30.75),(27.18,31.18),(26.56,31.69),(26.16,32.72),(25.69,32.64),(24.09,32.9)],
 "International Coastal Road": [(31.18,29.93),(31.4,30.42),(31.55,31.1),(31.42,31.81),(31.26,32.3),(31.13,33.8)],
 "Alexandria–Matrouh Road": [(31.18,29.93),(30.83,28.95),(31.35,27.24)],
 "Cairo–Fayoum Road": [(29.98,31.1),(29.31,30.84)],
 "Benha–Mansoura–Damietta": [(30.46,31.18),(31.04,31.38),(31.42,31.81)],
}
roads = {k: line(v) for k, v in ROADS.items()}

GOV = {"Cairo":(30.05,31.25),"Giza":(29.98,31.02),"Alexandria":(31.2,29.92),"Qalyubia":(30.33,31.22),"Sharqia":(30.55,31.55),"Dakahlia":(31.04,31.38),"Gharbia":(30.79,31.0),"Monufia":(30.52,30.95),"Beheira":(31.03,30.47),"Kafr El Sheikh":(31.11,30.94),"Damietta":(31.42,31.81),"Port Said":(31.26,32.3),"Ismailia":(30.6,32.27),"Suez":(29.97,32.55),"Fayoum":(29.31,30.84),"Beni Suef":(29.07,31.1),"Minya":(28.1,30.75),"Assiut":(27.18,31.18),"Sohag":(26.56,31.69),"Qena":(26.16,32.72),"Luxor":(25.69,32.64),"Aswan":(24.09,32.9),"Red Sea":(27.26,33.81),"New Valley":(25.45,30.55),"Matrouh":(31.35,27.24),"North Sinai":(31.13,33.8),"South Sinai":(28.24,33.62)}
PORTS = {"Alexandria":(31.18,29.87),"Damietta":(31.47,31.76),"Port Said":(31.26,32.3),"Ain Sokhna":(29.6,32.35),"Safaga":(26.74,33.94)}
ZONES = {"10th of Ramadan":(30.3,31.74),"6th of October":(29.93,30.93),"Obour":(30.23,31.47),"Borg El Arab":(30.87,29.58),"Sadat":(30.37,30.53),"SCZone / Sokhna":(29.65,32.3)}
ZONE_GOV = {"10th of Ramadan":"Sharqia","6th of October":"Giza","Obour":"Qalyubia","Borg El Arab":"Alexandria","Sadat":"Monufia","SCZone / Sokhna":"Suez"}
SCZ = line([(31.32,32.2),(31.3,32.45),(30.9,32.42),(30.5,32.42),(30.1,32.62),(29.7,32.5),(29.45,32.42),(29.5,32.25),(29.9,32.4),(30.3,32.25),(30.7,32.18),(31.05,32.2)])

def km(a, b):
    la1, lo1 = map(math.radians, a); la2, lo2 = map(math.radians, b)
    h = math.sin((la2-la1)/2)**2 + math.cos(la1)*math.cos(la2)*math.sin((lo2-lo1)/2)**2
    return 6371*2*math.asin(math.sqrt(h))

wb = openpyxl.load_workbook('/mnt/project-files/factory-data/productory-factory-company-master.xlsx', read_only=True)
rows = list(wb['Summary counts'].iter_rows(values_only=True))
hdr = rows[1]; govs = [h for h in hdr[1:] if h and h not in ('Unknown', 'Total')]
data = {}
for r in rows[2:]:
    if not r[0] or r[0] == 'Total': break
    data[r[0]] = {g: r[1 + hdr[1:].index(g)] or 0 for g in govs}
zr = list(wb['Industrial zones'].iter_rows(values_only=True))
zh = zr[1]; zdata = {}
for r in zr[2:]:
    if not r[0] or r[0] == 'Total': break
    zdata[r[0]] = {z: r[zh.index(z)] or 0 for z in ZONES}

gov_out = {}
for g, (la, lo) in GOV.items():
    if g not in govs: continue
    port, d = min(((p, km((la, lo), c)) for p, c in PORTS.items()), key=lambda t: t[1])
    road = max(5, round(d * 1.3 / 5) * 5)
    x, y = P(lo, la)
    gov_out[g] = {"x": round(x, 1), "y": round(y, 1), "port": port, "km": road, "zones": [z for z, gg in ZONE_GOV.items() if gg == g]}
zone_out = {}
for z, (la, lo) in ZONES.items():
    port, d = min(((p, km((la, lo), c)) for p, c in PORTS.items()), key=lambda t: t[1])
    x, y = P(lo, la)
    zone_out[z] = {"x": round(x, 1), "y": round(y, 1), "gov": ZONE_GOV[z], "port": port, "km": max(5, round(d*1.3/5)*5)}

# sea and land routes: waypoints (lat, lon); days are indicative port-to-port times
ROUTES = [
 {"id":"genoa","from":"Alexandria","to":"Southern Europe","city":"Genoa · Valencia","mode":"sea","days":"4–7","pts":[(31.3,29.85),(33.4,26.0),(36.0,16.5),(38.1,15.7),(40.6,11.6),(44.3,8.9)]},
 {"id":"rdam","from":"Alexandria","to":"Northern Europe","city":"Rotterdam · Hamburg","mode":"sea","days":"10–14","pts":[(31.3,29.85),(34.0,24.0),(36.8,12.0),(37.6,1.0),(36.0,-5.6),(36.9,-9.6),(43.3,-9.8),(48.3,-5.6),(50.2,-0.8),(51.9,4.3)]},
 {"id":"usa","from":"Alexandria","to":"US East Coast","city":"New York","mode":"sea","days":"14–20","pts":[(31.3,29.85),(34.0,24.0),(36.8,12.0),(37.6,1.0),(36.0,-5.6),(36.4,-12.0),(37.5,-20.0)]},
 {"id":"turkey","from":"Port Said","to":"Turkey","city":"Mersin","mode":"sea","days":"2–3","pts":[(31.35,32.3),(33.2,33.3),(35.4,34.3),(36.75,34.65)]},
 {"id":"jeddah","from":"Ain Sokhna","to":"Saudi Arabia","city":"Jeddah","mode":"sea","days":"2–4","pts":[(29.55,32.4),(28.4,33.05),(27.3,34.1),(25.0,36.2),(22.9,38.2),(21.5,39.1)]},
 {"id":"duba","from":"Safaga","to":"Saudi Arabia (north)","city":"Duba","mode":"sea","days":"1–2","pts":[(26.74,33.98),(27.0,34.9),(27.35,35.65)]},
 {"id":"gulf","from":"Ain Sokhna","to":"UAE and the Gulf","city":"Jebel Ali, Dubai","mode":"sea","days":"10–13","pts":[(29.55,32.4),(28.4,33.05),(27.3,34.1),(25.0,36.2),(20.0,39.4),(15.5,41.6),(12.6,43.4),(12.4,46.5),(13.6,51.5),(17.0,56.0),(22.6,60.0),(25.0,57.6),(26.4,56.5),(25.0,55.0)]},
 {"id":"eafrica","from":"Ain Sokhna","to":"East Africa","city":"Mombasa","mode":"sea","days":"8–12","pts":[(29.55,32.4),(28.4,33.05),(27.3,34.1),(25.0,36.2),(20.0,39.4),(15.5,41.6),(12.6,43.4),(12.0,48.0),(11.9,51.6),(6.0,49.5),(1.0,44.5),(-4.05,39.7)]},
 {"id":"libya","from":"Alexandria","to":"Libya","city":"Benghazi","mode":"road","days":"2–3","pts":[(31.18,29.9),(30.83,28.95),(31.35,27.24),(31.56,25.15),(32.08,23.96),(32.75,22.6),(32.12,20.07)]},
]
for r in ROUTES:
    r["pts"] = line(r["pts"])

def bx(lon0, lat1, lon1, lat0):
    x0, y0 = P(lon0, lat1); x1, y1 = P(lon1, lat0); return [round(x0), round(y0), round(x1-x0), round(y1-y0)]
out = {"W": round(EG_W), "H": round(EG_H), "egypt": [0, 0, round(EG_W), round(EG_H)], "world": bx(-21, 55.5, 61, -8),
       "land": region, "dots": dots, "nile": [nile, ros, dam], "canal": canal, "lake": lake, "roads": roads, "scz": SCZ,
       "gov": gov_out, "ports": {p: [round(v, 1) for v in P(c[1], c[0])] for p, c in PORTS.items()},
       "zones": zone_out, "sectors": data, "zdata": zdata, "routes": ROUTES,
       "seas": {"Mediterranean Sea": [round(v) for v in P(27.4, 32.6)], "Red Sea": [round(v) for v in P(35.2, 25.4)]}}
s = json.dumps(out, separators=(',', ':'), ensure_ascii=False)
open('/home/user/productory-web/map-data.js', 'w').write('window.PT_MAP=' + s + ';')
print(len(s), len(dots), len(region), out["world"])
