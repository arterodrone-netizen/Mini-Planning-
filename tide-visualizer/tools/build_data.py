"""Construit data/ports.json à partir de TICON-4 (constantes harmoniques) et des
Références Altimétriques Maritimes du SHOM (niveau moyen au-dessus du zéro hydrographique).
Usage : python3 tools/build_data.py chemin/ticon.csv chemin/ram.json"""
import csv, json, math, sys, os
sys.path.insert(0, os.path.dirname(__file__))
from stations import STATIONS
ticon, ramf = sys.argv[1], sys.argv[2]
ram = [f['properties'] for f in json.load(open(ramf))['features']]
ids = {s[0] for s in STATIONS}
cons, pos = {}, {}
for r in csv.DictReader(open(ticon)):
    g = r['tide_gauge_name']
    if g in ids:
        pos[g] = (float(r['lat']), float(r['lon']), float(r['years_of_obs']))
        cons.setdefault(g, []).append([r['con'], round(float(r['amp']) / 100, 4), round(float(r['pha']), 2)])
def dist(a, b, c, d): return math.hypot((a - c) * 111, (b - d) * 111 * math.cos(math.radians(a)))
out = []
for gid, name, zone, rsite in STATIONS:
    la, lo, yrs = pos[gid]
    near = min(ram, key=lambda r: dist(la, lo, r['latitude'], r['longitude']))
    ok = dist(la, lo, near['latitude'], near['longitude']) < 2 and near['nm'] is not None
    p = {"id": gid.split('-')[0], "name": name, "zone": zone, "lat": round(la, 4), "lon": round(lo, 4), "years": yrs,
         "cons": [c for c in cons[gid] if c[1] >= 0.002]}
    if ok:
        p["ram"] = {k: near[k] for k in ("site", "nm", "phma", "pmve", "pmme", "bmme", "bmve", "pbma")}
    out.append(p)
os.makedirs('data', exist_ok=True)
json.dump({"source": {"ticon": "TICON-4, Hart-Davis, Dettmering & Seitz (2025), DOI 10.17882/109129, CC BY 4.0",
                      "ram": "Shom, 2025. Références Altimétriques Maritimes, DOI 10.17183/MAREE_COURANTS_RAM, Licence Etalab 2.0"},
           "ports": out}, open('data/ports.json', 'w'), ensure_ascii=False, separators=(',', ':'))
print(len(out), 'ports', os.path.getsize('data/ports.json'), 'octets')
