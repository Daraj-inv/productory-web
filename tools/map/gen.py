import json, math, openpyxl
LON0, LON1, LAT0, LAT1 = 24.9, 36.4, 21.8, 31.95
K = 80; C = math.cos(math.radians(27))
def P(lon, lat): return ((lon - LON0) * K * C, (LAT1 - lat) * K)
W, H = P(LON1, LAT0)
def ring_path(r, step=1):
    pts = [P(x, y) for x, y in r[::step]]
    # crude clip: keep all; viewBox clips
    return 'M' + 'L'.join(f'{x:.1f},{y:.1f}' for x, y in pts) + 'Z'
G = json.load(open('/tmp/eg.json'))
names = {'Egypt', 'Libya', 'Sudan', 'Israel', 'Palestine', 'Jordan', 'Saudi Arabia', 'Chad', 'Cyprus', 'Syria', 'Lebanon', 'Eritrea'}
paths = {}
for f in G['features']:
    n = f['properties']['name']
    if n not in names: continue
    g = f['geometry']; polys = g['coordinates'] if g['type'] == 'MultiPolygon' else [g['coordinates']]
    d = ''
    for poly in polys:
        r = poly[0]
        xs = [p[0] for p in r]; ys = [p[1] for p in r]
        if max(xs) < LON0 - 2 or min(xs) > LON1 + 2 or max(ys) < LAT0 - 2 or min(ys) > LAT1 + 2: continue
        if len(r) < 8 and n != 'Egypt': continue
        step = 1 if len(r) < 400 else 2
        d += ring_path(r, step)
    if d: paths[n] = d
def line(pts): return 'M' + 'L'.join('%.1f,%.1f' % P(lo, la) for la, lo in pts)
nile = line([(22.0,31.4),(22.6,31.9),(23.2,32.4),(23.6,32.75),(23.97,32.88),(24.09,32.9),(24.47,32.95),(24.98,32.87),(25.29,32.55),(25.69,32.64),(26.0,32.75),(26.16,32.72),(26.1,32.45),(26.05,32.24),(26.25,31.95),(26.56,31.69),(26.9,31.4),(27.18,31.18),(27.6,30.85),(28.1,30.75),(28.6,30.85),(29.07,31.1),(29.6,31.2),(30.05,31.23),(30.2,31.13)])
ros = line([(30.2,31.13),(30.6,30.9),(30.9,30.75),(31.1,30.6),(31.4,30.42)])
dam = line([(30.2,31.13),(30.6,31.2),(30.85,31.3),(31.05,31.4),(31.25,31.6),(31.47,31.84)])
canal = line([(31.26,32.3),(30.95,32.31),(30.6,32.27),(30.3,32.38),(29.97,32.55)])
lake = 'M' + 'L'.join('%.1f,%.1f' % P(lo, la) for la, lo in [(23.95,32.88),(23.6,32.7),(23.2,32.45),(22.8,32.05),(22.3,31.6),(22.0,31.35),(22.0,31.55),(22.4,31.85),(22.9,32.3),(23.3,32.65),(23.7,32.95),(23.95,32.95)]) + 'Z'
GOV = {"Cairo":(30.05,31.25),"Giza":(29.98,31.02),"Alexandria":(31.2,29.92),"Qalyubia":(30.33,31.22),"Sharqia":(30.55,31.55),"Dakahlia":(31.04,31.38),"Gharbia":(30.79,31.0),"Monufia":(30.52,30.95),"Beheira":(31.03,30.47),"Kafr El Sheikh":(31.11,30.94),"Damietta":(31.42,31.81),"Port Said":(31.26,32.3),"Ismailia":(30.6,32.27),"Suez":(29.97,32.55),"Fayoum":(29.31,30.84),"Beni Suef":(29.07,31.1),"Minya":(28.1,30.75),"Assiut":(27.18,31.18),"Sohag":(26.56,31.69),"Qena":(26.16,32.72),"Luxor":(25.69,32.64),"Aswan":(24.09,32.9),"Red Sea":(27.26,33.81),"New Valley":(25.45,30.55),"Matrouh":(31.35,27.24),"North Sinai":(31.13,33.8),"South Sinai":(28.24,33.62)}
PORTS = {"Alexandria":(31.18,29.87),"Damietta":(31.47,31.76),"Port Said":(31.26,32.3),"Ain Sokhna":(29.6,32.35),"Safaga":(26.74,33.94)}
ZONES = {"10th of Ramadan":(30.3,31.74),"6th of October":(29.93,30.93),"Obour":(30.23,31.47),"Borg El Arab":(30.87,29.58),"Sadat":(30.37,30.53),"SCZone / Sokhna":(29.65,32.3)}
ZONE_GOV = {"10th of Ramadan":"Sharqia","6th of October":"Giza","Obour":"Qalyubia","Borg El Arab":"Alexandria","Sadat":"Monufia","SCZone / Sokhna":"Suez"}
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
    road = round(d * 1.3 / 5) * 5 if d > 3 else 5
    x, y = P(lo, la)
    gov_out[g] = {"x": round(x, 1), "y": round(y, 1), "port": port, "km": max(5, road), "zones": [z for z, gg in ZONE_GOV.items() if gg == g]}
out = {"W": round(W), "H": round(H), "land": paths, "nile": [nile, ros, dam], "canal": canal, "lake": lake,
       "gov": gov_out, "ports": {p: [round(v, 1) for v in P(c[1], c[0])] for p, c in PORTS.items()},
       "zones": {z: [round(v, 1) for v in P(c[1], c[0])] for z, c in ZONES.items()},
       "sectors": data, "zdata": zdata,
       "seas": {"Mediterranean Sea": [round(v) for v in P(27.4, 31.62)], "Red Sea": [round(v) for v in P(35.0, 25.6)]},
       "routes": [["Alexandria", P(29.2, 32.1), "To Europe and the Americas"], ["Port Said", P(33.6, 32.1), "To Turkey and the Eastern Mediterranean"], ["Ain Sokhna", P(37.3, 23.6), "To Jeddah, the Gulf and Asia"], ["Safaga", P(36.4, 22.0), "To East Africa"]]}
out["routes"] = [[a, [round(b[0], 1), round(b[1], 1)], c] for a, b, c in out["routes"]]
open('/home/user/productory-web/map-data.js', 'w').write('window.PT_MAP=' + json.dumps(out, separators=(',', ':')) + ';')
print(round(W), round(H), len(json.dumps(out)), list(paths), len(data), list(zdata)[:3])
