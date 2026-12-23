"""Calendrier officiel de l'UCI -> races.json (bibliothèque standard uniquement)."""
import json, os, re, sys, urllib.parse, urllib.request
from concurrent.futures import ThreadPoolExecutor
from datetime import date, datetime, timedelta, timezone
from pathlib import Path

OUT = Path(os.environ.get("OUT_DIR", ".")) / "races.json"
API = "https://www.uci.org/api/calendar/upcoming"
REFRESH = timedelta(hours=12)
DISCS = {"road": "route", "mountain-bike": "vtt", "cyclo-cross": "cross", "gravel": "gravel", "track": "piste",
         "bmx-racing": "extreme", "bmx-freestyle": "extreme", "trials": "extreme"}
# Du plus au moins prestigieux ; la première classe trouvée donne le libellé.
CLASSES = [("CM", "Championnats du monde"), ("1.UWT", "World Tour"), ("2.UWT", "World Tour"),
           ("1.WWT", "World Tour femmes"), ("2.WWT", "World Tour femmes"), ("CDM", "Coupe du monde"),
           ("UGS", "Gravel World Series"), ("CC", "Championnats continentaux"), ("1.Pro", "ProSeries"),
           ("2.Pro", "ProSeries"), ("HC", "Hors classe"), ("CN", "Championnats nationaux"), ("1.1", "Classe 1"),
           ("2.1", "Classe 1"), ("C1", "Classe 1"), ("1.2", "Classe 2"), ("2.2", "Classe 2"), ("C2", "Classe 2")]
MAJOR = {"CM", "1.UWT", "2.UWT", "1.WWT", "2.WWT", "CDM"}
EXTREME_TYPES = ["DHI", "4X", "PUM"]  # descente, four-cross, pump track
MONTHS = {m: i for i, m in enumerate("Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split(), 1)}
COUNTRIES = dict(p.split(":") for p in """AFG:Afghanistan|ALB:Albanie|ALG:Algérie|AND:Andorre|ANG:Angola|ARG:Argentine|ARM:Arménie|ARU:Aruba|AUS:Australie|AUT:Autriche|AZE:Azerbaïdjan|BEL:Belgique|BEN:Bénin|BER:Bermudes|BIH:Bosnie-Herzégovine|BOL:Bolivie|BRA:Brésil|BRN:Bahreïn|BUL:Bulgarie|BUR:Burkina Faso|CAM:Cambodge|CAN:Canada|CHI:Chili|CHN:Chine|CIV:Côte d'Ivoire|CMR:Cameroun|COL:Colombie|CRC:Costa Rica|CRO:Croatie|CUB:Cuba|CYP:Chypre|CZE:Tchéquie|DEN:Danemark|DOM:République dominicaine|ECU:Équateur|EGY:Égypte|ERI:Érythrée|ESA:Salvador|ESP:Espagne|EST:Estonie|ETH:Éthiopie|FIN:Finlande|FRA:France|GAB:Gabon|GBR:Royaume-Uni|GEO:Géorgie|GER:Allemagne|GRE:Grèce|GUA:Guatemala|HKG:Hong Kong|HON:Honduras|HUN:Hongrie|INA:Indonésie|IND:Inde|IRI:Iran|IRL:Irlande|ISL:Islande|ISR:Israël|ITA:Italie|JAM:Jamaïque|JPN:Japon|KAZ:Kazakhstan|KEN:Kenya|KGZ:Kirghizistan|KOR:Corée du Sud|KOS:Kosovo|KSA:Arabie saoudite|KUW:Koweït|LAO:Laos|LAT:Lettonie|LTU:Lituanie|LUX:Luxembourg|MAR:Maroc|MAS:Malaisie|MDA:Moldavie|MEX:Mexique|MGL:Mongolie|MKD:Macédoine du Nord|MLT:Malte|MNE:Monténégro|MON:Monaco|MRI:Maurice|NAM:Namibie|NED:Pays-Bas|NOR:Norvège|NZL:Nouvelle-Zélande|OMA:Oman|PAK:Pakistan|PAN:Panama|PAR:Paraguay|PER:Pérou|PHI:Philippines|POL:Pologne|POR:Portugal|PUR:Porto Rico|QAT:Qatar|ROU:Roumanie|RSA:Afrique du Sud|RWA:Rwanda|SEN:Sénégal|SGP:Singapour|SLO:Slovénie|SRB:Serbie|SUI:Suisse|SVK:Slovaquie|SWE:Suède|THA:Thaïlande|TPE:Taïwan|TTO:Trinité-et-Tobago|TUN:Tunisie|TUR:Turquie|UAE:Émirats arabes unis|UGA:Ouganda|UKR:Ukraine|URU:Uruguay|USA:États-Unis|UZB:Ouzbékistan|VEN:Venezuela|VIE:Viêt Nam|ZIM:Zimbabwe|BLR:Biélorussie|BDI:Burundi|JOR:Jordanie|NEP:Népal|GHA:Ghana|NGR:Nigeria|ZAM:Zambie|LBN:Liban|LIE:Liechtenstein|SIN:Singapour|TJK:Tadjikistan|BAR:Barbade|---:""".split("|"))


SPORT = {"road": "route", "track": "piste", "mountain bike": "VTT", "mtb": "VTT", "cyclo-cross": "cyclo-cross",
         "gravel": "gravel", "trials": "trial", "bmx racing": "BMX Racing", "bmx freestyle": "BMX Freestyle", "bmx": "BMX",
         "cross-country marathon": "VTT marathon", "snow bike": "VTT sur neige", "cycling": "cyclisme",
         "masters mountain bike": "VTT Masters", "masters track": "piste Masters", "masters road": "route Masters"}
SPORT_RX = "|".join(sorted(SPORT, key=len, reverse=True))
CONTINENT = {"african": "d'Afrique", "asian": "d'Asie", "european": "d'Europe", "pan american": "panaméricains",
             "panamerican": "panaméricains", "pan-american": "panaméricains", "oceania": "d'Océanie", "oceanian": "d'Océanie"}
BY_CODE = {"road": "route", "mountain-bike": "VTT", "cyclo-cross": "cyclo-cross", "track": "piste", "gravel": "gravel",
           "bmx-racing": "BMX Racing", "bmx-freestyle": "BMX Freestyle", "trials": "trial"}


def french(name, country, code):
    """Traduit les intitulés génériques ; les noms propres (Amstel Gold Race…) restent tels quels."""
    if country and re.search(r"\bNationals?\b", name) and re.search(r"\b(Championships?|Nationals)\b", name):
        extra = re.findall(r"\b(?:E-)?(?:XC[OCMERT]|EDR|DHI|PUM|SNO|Park|Flatland|Omnium|Juniors?|Masters|U23|IRR|ITT)\b|#\d+", name)
        return f"Championnats nationaux {BY_CODE[code]} – {country}" + (f" ({', '.join(dict.fromkeys(extra))})" if extra else "")
    sport = lambda m, g=1: SPORT[m.group(g).lower()]
    name = re.sub(rf"\bUCI ({SPORT_RX}) World Cup\b", lambda m: f"Coupe du monde UCI – {sport(m)}", name, flags=re.I)
    name = re.sub(rf"\bUCI ({SPORT_RX}) World Championships\b", lambda m: f"Championnats du monde UCI – {sport(m)}", name, flags=re.I)
    name = re.sub(rf"\bUCI ({SPORT_RX}) Conti\w+ Series\b", lambda m: f"Série continentale UCI – {sport(m)}", name, flags=re.I)
    name = re.sub(rf"\b({'|'.join(CONTINENT)})(?: Continental)?(?: ({SPORT_RX}))?(?: Continental)? Championships?\b",
                  lambda m: f"Championnats {CONTINENT[m.group(1).lower()]}" + (f" – {sport(m, 2)}" if m.group(2) else ""), name, flags=re.I)
    for a, b in ((r"\bWorld Championships\b", "Championnats du monde"), (r"\bWorld Cup\b", "Coupe du monde"),
                 (r"\bUCI XCO Junior Series\b", "Série juniors UCI XCO"), (r"\bJunior Series\b", "Série juniors"), (r"\bRound #?(\d+)", r"manche \1"), (r"\bWomen Elite\b|\bElite Women\b", "Femmes élite"),
                 (r"\bMen Elite\b|\bElite Men\b", "Hommes élite"), (r"\bMen & Women\b", "Hommes et femmes"),
                 (r"\bWomen\b(?!['’])", "Femmes"), (r"\bMen\b(?!['’])", "Hommes")):
        name = re.sub(a, b, name)
    return name


def get(url):
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (compatible; RSSReader/1.0)"})
    with urllib.request.urlopen(req, timeout=40) as r:
        return json.load(r)


def events(**params):
    data = get(API + "?" + urllib.parse.urlencode(params))
    return [e for month in data["items"] for d in month["items"] for e in d["items"] if e.get("detailsLink")]


def parse_dates(text):
    """« 26 Dec - 30 Dec 2026 » ou « 26 Dec 2026 » -> (début, fin)."""
    parts = re.findall(r"(\d{1,2}) ([A-Z][a-z]{2})[a-z]*(?: (\d{4}))?", text)
    if not parts:
        return None
    d2, m2, y2 = parts[-1]
    end = date(int(y2), MONTHS[m2], int(d2))
    d1, m1, y1 = parts[0]
    start = date(int(y1 or y2), MONTHS[m1], int(d1))
    return (start.replace(year=start.year - 1) if start > end else start), end


def build(everything, by_class, extreme):
    levels = {}
    for code, label in CLASSES:
        for url in by_class.get(code, ()):
            levels.setdefault(url, (code, label))
    out = {}
    for e in everything:
        url, disc = e["detailsLink"]["url"], DISCS.get(e["colourCode"])
        dates = parse_dates(e["dates"])
        if not disc or not dates or not url.startswith("/"):
            continue
        code, label = levels.get(url, ("", ""))
        country = COUNTRIES.get(e["country"], e["country"] or "")
        name = re.sub(r"\s+", " ", re.sub(r"^20\d\d(-20\d\d)? ", "", e["name"].strip()))
        out[url] = {"name": french(name, country, e["colourCode"]), "start": str(dates[0]), "end": str(dates[1]),
                    "place": country, "level": label, "major": code in MAJOR,
                    "discs": [disc] + (["extreme"] if url in extreme and disc != "extreme" else []),
                    "link": "https://www.uci.org" + url}
    return sorted(out.values(), key=lambda r: (r["start"], not r["major"], r["name"]))


def main():
    now, old, site = datetime.now(timezone.utc), None, os.environ.get("SITE_URL", "").rstrip("/")
    if site:
        try:
            old = get(f"{site}/races.json")
        except Exception as e:
            print(f"Pas de calendrier déjà en ligne : {e}")
    if old and now - datetime.fromisoformat(old["updated"]) < REFRESH and os.environ.get("FORCE") != "1":
        OUT.write_text(json.dumps(old, ensure_ascii=False), "utf-8")
        return print("Calendrier récent, conservé")
    try:
        urls = lambda **p: {e["detailsLink"]["url"] for e in events(**p)}
        with ThreadPoolExecutor(4) as pool:
            everything = pool.submit(events)
            by_class = {c: pool.submit(urls, raceClass=c) for c, _ in CLASSES}
            extreme = [pool.submit(urls, discipline="MTB", raceType=t) for t in EXTREME_TYPES]
            items = build(everything.result(), {c: f.result() for c, f in by_class.items()},
                          set().union(*(f.result() for f in extreme)))
        if not items:
            raise ValueError("calendrier vide")
    except Exception as e:
        if not old:
            sys.exit(f"Calendrier UCI indisponible : {e}")
        print(f"::warning::Calendrier UCI indisponible, version précédente conservée : {e}")
        return OUT.write_text(json.dumps(old, ensure_ascii=False), "utf-8")
    OUT.write_text(json.dumps({"updated": now.isoformat(timespec="seconds"), "items": items}, ensure_ascii=False), "utf-8")
    print(f"{len(items)} courses, dont {sum(r['major'] for r in items)} grandes")


if __name__ == "__main__":
    main()
