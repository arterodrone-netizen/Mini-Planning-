"""Construit data/ports.json : tous les ports de France (métropole, Corse, outre-mer).

- Ports de référence : marégraphes français de TICON-4 (constantes harmoniques mesurées).
- Ports secondaires : sites des Références Altimétriques Maritimes (RAM) du SHOM sans
  marégraphe. Leurs constantes viennent des deux marégraphes voisins sur la côte
  (phase interpolée, amplitude pondérée), puis les ondes semi-diurnes et supérieures
  sont mises à l'échelle pour retrouver le marnage de vives-eaux publié par le SHOM.

Usage : python3 tools/build_data.py ticon.csv ram.json [--loo sortie.json]
--loo : écrit aussi le test « un marégraphe retiré » (chaque marégraphe recalculé
à partir de ses voisins) pour mesurer l'erreur de la méthode.
"""
import csv, json, math, sys, os, cmath, re

ticon, ramf = sys.argv[1], sys.argv[2]
loo_out = sys.argv[sys.argv.index('--loo') + 1] if '--loo' in sys.argv else None
RAM = [f['properties'] for f in json.load(open(ramf))['features']]

def dist(a, b, c, d):
    return math.hypot((a - c) * 111.2, (b - d) * 111.2 * math.cos(math.radians((a + c) / 2)))

# ——— Marégraphes TICON-4 ———
raw = {}
for r in csv.DictReader(open(ticon)):
    g = r['tide_gauge_name']
    if not g.endswith('-fra-refmar') and not g.startswith('saintpierreetmiquelon'):
        continue
    s = raw.setdefault(g, {'lat': float(r['lat']), 'lon': float(r['lon']), 'years': float(r['years_of_obs']),
                           'q': r['record_quality'], 'cons': []})
    s['cons'].append([r['con'], float(r['amp']) / 100, float(r['pha'])])

def region(la, lo):
    if 41 < la < 51.5 and -6 < lo < 10:
        if lo > 8.4: return 'corse'
        if la < 43.8 and lo > 2.9: return 'med'
        return 'atl'
    if 14 < la < 19 and -64 < lo < -60: return 'antilles'
    if 2 < la < 6.5 and -55 < lo < -51: return 'guyane'
    if -22 < la < -20 and 55 < lo < 56: return 'reunion'
    if -13.5 < la < -12 and 44 < lo < 46: return 'mayotte'
    if -23 < la < -19 and 163 < lo < 169: return 'caledonie'
    if -24 < la < -8 and -152 < lo < -134: return 'polynesie'
    if -15 < la < -13 and (lo < -175 or lo > 179): return 'wallis'
    if 46 < la < 48 and -57 < lo < -56: return 'spm'
    return None

# Doublons d'un même marégraphe : on garde la plus longue série.
SKIP = {'port_bloc_gpm-297-fra-refmar', 'pauillac-192-fra-refmar', 'ciboure-6270-fra-refmar',
        'rikitea-2969-fra-refmar', 'chaleix_noumea-16-fra-refmar', 'ile_royale-749-fra-refmar',
        'monaco_fontvieille-22-fra-refmar', 'mimizan-6144-fra-refmar', 'makemo-586-fra-refmar',
        'nuku_hiva-795-fra-refmar', 'tubuai-113-fra-refmar', 'clipperton-797-fra-refmar'}
# Marégraphes en fond d'estuaire : de vrais ports, mais pas des modèles pour la côte voisine.
RIVER = {'donges', 'montoir_de_bretagne', 'paimboeuf', 'cordemais', 'le_pellerin', 'nantes_salorges',
         'nantes_usine_brulee', 'richard', 'lamena', 'pauillac_trompeloup', 'fort_medoc', 'ambes',
         'le_marquis', 'bassens', 'bordeaux', 'rochefort', 'pont_du_brault', 'aiguillon_sur_mer'}

TZ = {'atl': 'Europe/Paris', 'med': 'Europe/Paris', 'corse': 'Europe/Paris', 'antilles': 'America/Martinique',
      'guyane': 'America/Cayenne', 'reunion': 'Indian/Reunion', 'mayotte': 'Indian/Mayotte',
      'caledonie': 'Pacific/Noumea', 'polynesie': 'Pacific/Tahiti', 'wallis': 'Pacific/Wallis', 'spm': 'America/Miquelon'}

NAMES = {  # noms affichés des marégraphes
    'dunkerque': 'Dunkerque', 'calais': 'Calais', 'boulogne_sur_mer': 'Boulogne-sur-Mer', 'dieppe': 'Dieppe',
    'le_havre': 'Le Havre', 'ouistreham': 'Ouistreham', 'cherbourg': 'Cherbourg', 'dielette': 'Diélette',
    'saint_malo': 'Saint-Malo', 'saint_quay_portrieux': 'Saint-Quay-Portrieux', 'roscoff': 'Roscoff',
    'le_conquet': 'Le Conquet', 'brest': 'Brest', 'audierne_port': 'Audierne', 'concarneau': 'Concarneau',
    'port_tudy': 'Port-Tudy (Groix)', 'le_crouesty': 'Le Crouesty', 'saint_nazaire': 'Saint-Nazaire',
    'donges': 'Donges', 'montoir_de_bretagne': 'Montoir-de-Bretagne', 'paimboeuf': 'Paimbœuf', 'cordemais': 'Cordemais',
    'le_pellerin': 'Le Pellerin', 'nantes_salorges': 'Nantes (Salorges)', 'nantes_usine_brulee': 'Nantes (Usine Brûlée)',
    'saint_gildas': 'Pointe Saint-Gildas', 'herbaudiere': "L'Herbaudière (Noirmoutier)",
    'les_sables_d_olonne': "Les Sables-d'Olonne", 'aiguillon_sur_mer': "L'Aiguillon-sur-Mer",
    'pont_du_brault': 'Pont du Brault', 'la_rochelle_la_pallice': 'La Rochelle – La Pallice', 'ile_d_aix': "Île d'Aix",
    'rochefort': 'Rochefort', 'la_cotiniere': 'La Cotinière (Oléron)', 'bourcefranc_le_chapus': 'Bourcefranc-le-Chapus',
    'royan': 'Royan', 'port_bloc': 'Port-Bloc (Le Verdon)', 'richard': 'Richard (Gironde)', 'lamena': 'Lamena (Gironde)',
    'pauillac_trompeloup': 'Pauillac', 'fort_medoc': 'Fort Médoc', 'ambes': 'Ambès', 'le_marquis': 'Le Marquis',
    'bassens': 'Bassens', 'bordeaux': 'Bordeaux', 'arcachon_eyrac': 'Arcachon', 'bayonne_boucau': 'Bayonne – Boucau',
    'saint_jean_de_luz_socoa': 'Saint-Jean-de-Luz (Socoa)', 'port_vendres': 'Port-Vendres',
    'port_la_nouvelle': 'Port-la-Nouvelle', 'sete': 'Sète', 'port_camargue': 'Port-Camargue', 'fos_sur_mer': 'Fos-sur-Mer',
    'marseille': 'Marseille', 'toulon': 'Toulon', 'port_ferreol': 'Port Ferréol', 'la_figueirette': 'La Figueirette',
    'nice': 'Nice', 'centuri': 'Centuri', 'ile_rousse': "L'Île-Rousse", 'ajaccio_aspretto': 'Ajaccio',
    'solenzara': 'Solenzara', 'saint_martin': 'Saint-Martin (Marigot)', 'deshaies': 'Deshaies',
    'la_desirade': 'La Désirade', 'pointe_a_pitre': 'Pointe-à-Pitre', 'le_precheur': 'Le Prêcheur',
    'le_robert': 'Le Robert', 'fort_de_france': 'Fort-de-France', 'ile_royale_anse_legoff': 'Îles du Salut',
    'ilet_la_mere': 'Îlet la Mère', 'degrad_des_cannes': 'Dégrad des Cannes (Cayenne)', 'dzaoudzi': 'Dzaoudzi',
    'mata_utu': 'Mata-Utu (Wallis)', 'leava': 'Leava (Futuna)', 'rangiroa': 'Rangiroa', 'huahine': 'Huahine',
    'papeete': 'Papeete', 'vairao': 'Vairao', 'hiva_oa': 'Hiva Oa', 'rikitea_warf': 'Rikitea (Gambier)',
    'ouvea': 'Ouvéa', 'hienghene': 'Hienghène', 'sainte_marie': 'Sainte-Marie', 'lifou': 'Lifou',
    'pointe_des_galets': 'Le Port (Pointe des Galets)', 'mare': 'Maré', 'thio': 'Thio', 'ouinne': 'Ouinné',
    'numbo_noumea': 'Nouméa', 'saintpierreetmiquelontg_60minute': 'Saint-Pierre',
}
NAMES['ile_saint_paul'] = None; NAMES['ile_possession_crozet'] = None; NAMES['kerguelen'] = None; NAMES['dumont_d_urville'] = None

def zone_of(la, lo, reg):
    """Département (ou territoire) pour regrouper les ports dans la liste."""
    if reg == 'atl':
        if la > 50.93 and lo > 2.0: return 'Nord'
        if la > 50.0 and lo > 1.3: return 'Pas-de-Calais et Somme'
        if la > 49.45 and lo > 0.08: return 'Seine-Maritime'
        if lo > -1.15 and la > 49.2: return 'Calvados'
        if lo > -2.0 and la > 48.75: return 'Manche'
        if la > 48.6 and lo > -2.1 or (lo > -1.9 and la > 48.5): return 'Ille-et-Vilaine'
        if la > 48.45 and lo > -3.63: return "Côtes-d'Armor"
        if lo < -3.6 and la > 47.75 or lo < -3.65: return 'Finistère'
        if la > 47.4 or (la > 47.33 and lo < -2.6): return 'Morbihan'
        if la > 47.06: return 'Loire-Atlantique'
        if la > 46.25: return 'Vendée'
        if la > 45.6 or (la > 45.58 and lo > -1.0): return 'Charente-Maritime'
        if la > 44.45: return 'Gironde'
        if la > 43.55: return 'Landes'
        return 'Pyrénées-Atlantiques'
    if reg == 'med':
        if lo < 3.2 and la < 42.8: return 'Pyrénées-Orientales'
        if lo < 3.55: return 'Aude'
        if lo < 4.05: return 'Hérault'
        if lo < 5.6: return 'Gard et Bouches-du-Rhône'
        if lo < 6.88: return 'Var'
        return 'Alpes-Maritimes'
    return {'corse': 'Corse', 'antilles': 'Antilles', 'guyane': 'Guyane', 'reunion': 'La Réunion', 'mayotte': 'Mayotte',
            'caledonie': 'Nouvelle-Calédonie', 'polynesie': 'Polynésie française', 'wallis': 'Wallis-et-Futuna',
            'spm': 'Saint-Pierre-et-Miquelon'}[reg]

ZORDER = ['Nord', 'Pas-de-Calais et Somme', 'Seine-Maritime', 'Calvados', 'Manche', 'Îles Anglo-Normandes', 'Ille-et-Vilaine',
          "Côtes-d'Armor", 'Finistère', 'Morbihan', 'Loire-Atlantique', 'Vendée', 'Charente-Maritime', 'Gironde', 'Landes',
          'Pyrénées-Atlantiques', 'Pyrénées-Orientales', 'Aude', 'Hérault', 'Gard et Bouches-du-Rhône', 'Var',
          'Alpes-Maritimes', 'Corse', 'Antilles', 'Guyane', 'La Réunion', 'Mayotte', 'Saint-Pierre-et-Miquelon',
          'Nouvelle-Calédonie', 'Polynésie française', 'Wallis-et-Futuna']

def nearest_ram(la, lo, km):
    best = min(RAM, key=lambda r: dist(la, lo, r['latitude'], r['longitude']))
    return best if dist(la, lo, best['latitude'], best['longitude']) < km else None

RAMK = ("site", "nm", "phma", "pmve", "pmme", "bmme", "bmve", "pbma")
refs = []
for g, s in raw.items():
    if g in SKIP: continue
    key = g.split('-')[0]
    name = NAMES.get(key, '')
    if name is None: continue
    reg = region(s['lat'], s['lon'])
    if not reg or not name:
        if reg: print('sans nom :', g, file=sys.stderr)
        continue
    r = nearest_ram(s['lat'], s['lon'], 2.5)
    refs.append({'gid': g, 'id': key, 'name': name, 'lat': s['lat'], 'lon': s['lon'], 'years': s['years'], 'reg': reg,
                 'cons': s['cons'], 'ram': {k: r[k] for k in RAMK} if r and r['nm'] is not None else None,
                 'river': key in RIVER})
# Jersey (BODC) : utile entre Cotentin et Saint-Malo
for r in csv.DictReader(open(ticon)):
    if r['tide_gauge_name'] == 'st_helier_jersey-jer-gbr-bodc':
        j = next((x for x in refs if x['id'] == 'st_helier_jersey'), None)
        if not j:
            j = {'gid': r['tide_gauge_name'], 'id': 'st_helier_jersey', 'name': 'Saint-Hélier (Jersey)', 'lat': float(r['lat']),
                 'lon': float(r['lon']), 'years': float(r['years_of_obs']), 'reg': 'atl', 'cons': [], 'ram': None,
                 'river': False, 'zone': 'Îles Anglo-Normandes', 'tz': 'Europe/Jersey'}
            refs.append(j)
        j['cons'].append([r['con'], float(r['amp']) / 100, float(r['pha'])])

def is_semi_up(name):
    return name not in ('MSF', 'MSM', 'MM', 'MF', 'SA', 'SSA', 'MTM', 'MSQM', 'MQM') and bool(re.search(r'[2-8]$', name))

def spring_range(p):
    return (p['ram']['pmve'] - p['ram']['bmve']) if p.get('ram') and p['ram']['pmve'] is not None and p['ram']['bmve'] is not None else None

def m2(p):
    return next(((amp, ph) for n, amp, ph in p['cons'] if n == 'M2'), (0, 0))

def derive(la, lo, reg, target_range, pool, exclude=None):
    """Constantes d'un port sans marégraphe à partir des marégraphes côtiers qui l'encadrent.
    Renvoie aussi une marge d'incertitude sur les heures (minutes)."""
    cands = [p for p in pool if p['reg'] == reg and not p['river'] and p['gid'] != exclude and p['cons']
             and p['id'] != 'st_helier_jersey']
    cands.sort(key=lambda p: dist(la, lo, p['lat'], p['lon']))
    a = cands[0]; da = dist(la, lo, a['lat'], a['lon'])
    use = [(a, 1.0)]
    dphi = lambda p, q: abs((m2(p)[1] - m2(q)[1] + 180) % 360 - 180)
    if da < 3:
        unc = 5
    else:
        b2 = cands[1]; db2 = dist(la, lo, b2['lat'], b2['lon'])
        unc = max(15, round(dphi(a, b2) * 2.07 * da / (da + db2)))
        # Meilleure paire de marégraphes qui encadrent le port
        cx = math.cos(math.radians(la))
        near = [p for p in cands[:7] if dist(la, lo, p['lat'], p['lon']) < 3 * da + 40]
        best = None
        for i, p in enumerate(near):
            for q in near[i + 1:]:
                vp = ((p['lon'] - lo) * cx, p['lat'] - la); vq = ((q['lon'] - lo) * cx, q['lat'] - la)
                cos = (vp[0] * vq[0] + vp[1] * vq[1]) / (math.hypot(*vp) * math.hypot(*vq))
                if cos > -0.2: continue
                dp, dq = dist(la, lo, p['lat'], p['lon']), dist(la, lo, q['lat'], q['lon'])
                if best is None or dp + dq < best[0]: best = (dp + dq, p, q, dp, dq)
        if best:
            _, p, q, dp, dq = best
            wp, wq = 1 / dp, 1 / dq
            use = [(p, wp / (wp + wq)), (q, wq / (wp + wq))]
            unc = max(10, round(dphi(p, q) * 2.07 * 0.35))
    names = {}
    for p, w in use:
        for n, amp, ph in p['cons']:
            e = names.setdefault(n, [0j, 0.0, 0.0])
            e[0] += w * amp * cmath.exp(1j * math.radians(ph)); e[1] += w * amp; e[2] += w
    cons = []
    for n, (z, amp, wsum) in names.items():
        if wsum < 0.999: continue
        cons.append([n, amp, math.degrees(cmath.phase(z)) % 360])
    k = 1.0
    if target_range:
        rr = [(spring_range(p), w) for p, w in use]
        if all(r for r, _ in rr):
            k = target_range / sum(r * w for r, w in rr)
    k = max(0.4, min(2.5, k))
    cons = [[n, amp * (k if is_semi_up(n) else 1.0), ph] for n, amp, ph in cons]
    return cons, [(p['id'], round(w, 2)) for p, w in use], round(k, 3), round(da, 1), unc

def pack(cons):
    return [[n, round(a, 4), round(ph, 1)] for n, a, ph in cons if a >= 0.002]

# ——— Test : chaque marégraphe côtier recalculé à partir de ses voisins ———
if loo_out:
    tests = []
    for p in refs:
        if p['river'] or p['reg'] not in ('atl', 'med', 'corse') or not p['ram'] or p['id'] == 'st_helier_jersey': continue
        cons, src, k, d, unc = derive(p['lat'], p['lon'], p['reg'], spring_range(p), refs, exclude=p['gid'])
        tests.append({'id': p['id'], 'reg': p['reg'], 'src': src, 'd': d, 'unc': unc, 'z0': p['ram']['nm'],
                      'truth': pack(p['cons']), 'derived': pack(cons)})
    json.dump(tests, open(loo_out, 'w'))

# ——— Ports secondaires (RAM sans marégraphe) ———
OFFSHORE = re.compile(r'Banc|Bouée|Balise|PK |Alpha|Large|Sandettié|Roches Douvres|Ardentes|Cordouan|trois Tourtes|'
                      r'Grand Charpentier|Héaux|Sénéquet|Terminal|écluse|Pont |Corniguel', re.I)
# Fonds de golfe et d'estuaire où la marée se déforme trop pour être déduite des ports voisins.
INNER = {'Arradon', 'Vannes', 'Saint-Armel (Le Passage)', 'Le Logeo', 'Auray (St-Goustan)', 'Fort Espagnol', 'Landerneau',
         'Quimper', 'Quimperlé', 'Hennebont', 'Le Légué (Port)', 'Le Vergeroux', 'Le Mont-Saint-Michel', 'Le Crotoy',
         'Saint-Valery-sur-Somme', 'Le Hourdel', 'Le Guildo', "Port d'Étel", 'Locmariaquer', 'Pont de Térénez',
         'La Cayenne', 'Le Grand Piquey', 'Courseulles-sur-Mer', 'Nantes (Chantenay)', 'Monaco', 'Tinduff'}
RENAME = {'Les Sables d\'Olonne': None, 'Port de Sète': None, 'Marseille (Corniche)': None, 'Port du Crouesty': None,
          'Audierne (Quai Pelletan)': None, "L'Herbaudière (Île de Noirmoutier)": None, 'La Rochelle - La Pallice': None,
          'Boucau-Bayonne': None, 'Bordeaux': None, 'Pauillac - Trompeloup': None,
          'Lorient (Port de commerce)': 'Lorient', 'Port-Maria': 'Quiberon (Port-Maria)', 'Le Palais (Belle-Île)': 'Le Palais (Belle-Île)',
          'Port-Joinville (Île d\'Yeu)': "Port-Joinville (Île d'Yeu)", 'Fromentine (embarcadère)': 'Fromentine',
          'Baie de Lampaul (Île d\'Ouessant)': "Lampaul (Ouessant)", "Baie du Stiff (Île d'Ouessant)": 'Le Stiff (Ouessant)',
          'Saint-Martin-de-Ré (Île de Ré)': 'Saint-Martin-de-Ré', "Saint-Denis d'Oléron": "Saint-Denis-d'Oléron",
          'Port du Douhet (Bouée W)': None, 'Grande-Île (Îles Chausey)': 'Îles Chausey', 'Penfret (Îles de Glénan)': 'Glénan (Penfret)',
          'Entrée rivière d\'Étel': "Étel (entrée de la rivière)", 'Port-Louis (Locmalo)': 'Port-Louis',
          'Le Touquet-Étaples': 'Le Touquet – Étaples', 'Berck Plage - Fort Mahon': 'Berck – Fort-Mahon',
          'Grandcamp (Entrée chenal de Carentan)': 'Grandcamp-Maisy', 'Îles Saint-Marcouf': 'Îles Saint-Marcouf',
          'Pont aval de la Seudre': None, 'Pointe de Gatseau': 'Pointe de Gatseau (Oléron)', 'Le Chapus': None,
          'Saintes-Maries-de-la-Mer': 'Saintes-Maries-de-la-Mer', 'Le Petit Gaou': 'Le Brusc (Petit Gaou)',
          'Port de la Salette': 'Carqueiranne (La Salette)', 'Port Pothuau': 'Hyères (Port Pothuau)', 'Port Avis': 'Port-Cros (Port Avis)',
          'Fort de Bregancon': 'Brégançon', 'Dunkerque Ouest': 'Dunkerque Ouest', 'Le Havre-Antifer (Terminal pétrolier)': None,
          'Trouville-Deauville': 'Trouville – Deauville', 'Morlaix (Porte aval de l\'écluse)': None,
          'Moulin Blanc': 'Brest – Moulin Blanc', 'Le Dellec': None, 'Trez-Hir': 'Le Trez-Hir', 'Pilat Plage': 'Pilat-Plage',
          'Cap Ferret': 'Cap-Ferret', 'Pointe de Grave': None, 'Le Verdon-sur-Mer': 'Le Verdon-sur-Mer'}

ports = []
for p in refs:
    if not p['cons']: continue
    ports.append({'id': p['id'], 'name': p['name'], 'zone': p.get('zone') or zone_of(p['lat'], p['lon'], p['reg']),
                  'reg': p['reg'], 'tz': p.get('tz') or TZ[p['reg']], 'lat': round(p['lat'], 4), 'lon': round(p['lon'], 4),
                  'kind': 'ref', 'years': p['years'], 'cons': pack(p['cons']),
                  **({'ram': p['ram']} if p['ram'] else {})})
taken = [(p['lat'], p['lon']) for p in ports]
seen_ids = {p['id'] for p in ports}
for r in RAM:
    la, lo = r['latitude'], r['longitude']
    reg = region(la, lo)
    if reg not in ('atl', 'med', 'corse'): continue
    site = r['site']
    if OFFSHORE.search(site) or site in INNER: continue
    name = RENAME.get(site, site)
    if name is None: continue
    if any(dist(la, lo, a, b) < 2.5 for a, b in taken): continue
    if reg == 'atl' and (r['pmve'] is None or r['bmve'] is None): continue
    if r['nm'] is None: continue
    tr = (r['pmve'] - r['bmve']) if reg == 'atl' else None
    cons, src, k, d, unc = derive(la, lo, reg, tr, refs)
    if reg == 'atl' and unc > 45:
        print('écarté (incertitude', unc, 'min) :', site, file=sys.stderr); continue
    pid = re.sub(r'[^a-z0-9]+', '_', name.lower().translate(str.maketrans('àâäéèêëîïôöùûüçœ', 'aaaeeeeiioouuuco'))).strip('_')
    if pid in seen_ids: pid += '_2'
    seen_ids.add(pid)
    ports.append({'id': pid, 'name': name, 'zone': zone_of(la, lo, reg), 'reg': reg, 'tz': TZ[reg], 'lat': round(la, 4),
                  'lon': round(lo, 4), 'kind': 'sec', 'from': src, 'k': k, 'unc': unc, 'cons': pack(cons),
                  'ram': {kk: r[kk] for kk in RAMK}})
    taken.append((la, lo))

def order(p):
    z = ZORDER.index(p['zone'])
    if p['reg'] in ('med',): return (z, p['lon'])
    return (z, -p['lat'])
ports.sort(key=order)
# Brest reste l'identifiant de base pour le coefficient
os.makedirs('data', exist_ok=True)
json.dump({"source": {"ticon": "TICON-4, Hart-Davis, Dettmering & Seitz (2025), DOI 10.17882/109129, CC BY 4.0",
                      "ram": "Shom, 2025. Références Altimétriques Maritimes, DOI 10.17183/MAREE_COURANTS_RAM, Licence Etalab 2.0"},
           "ports": ports}, open('data/ports.json', 'w'), ensure_ascii=False, separators=(',', ':'))
import collections
print(len(ports), 'ports', collections.Counter(p['kind'] for p in ports), os.path.getsize('data/ports.json'), 'octets')
print(collections.Counter(p['zone'] for p in ports))
