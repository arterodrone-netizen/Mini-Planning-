"""Agenda IA -> events.json : salons.json (tenu à la main) + conférences du projet libre ccf-deadlines."""
import io, json, os, re, sys, tarfile, urllib.request
from datetime import date, datetime, timedelta, timezone
from pathlib import Path

import yaml

ROOT = Path(__file__).resolve().parent
OUT = Path(os.environ.get("OUT_DIR", ".")) / "events.json"
ARCHIVE = "https://codeload.github.com/ccfddl/ccf-deadlines/tar.gz/refs/heads/main"
REFRESH = timedelta(hours=12)
# Conférences retenues : nom -> (catégories, sujet en français). Les autres sont trop pointues.
CONFS = {
    "AAAI": ("science", "Intelligence artificielle"), "IJCAI": ("science", "Intelligence artificielle"),
    "ECAI": ("science", "Intelligence artificielle, Europe"), "NeurIPS": ("science modeles", "Apprentissage automatique"),
    "ICML": ("science modeles", "Apprentissage automatique"), "ICLR": ("science modeles", "Apprentissage profond"),
    "AISTATS": ("science", "IA et statistiques"), "UAI": ("science", "Raisonnement incertain"),
    "AAMAS": ("science modeles", "Agents autonomes"), "MLSys": ("science business", "Systèmes et puces pour l'IA"),
    "ACL": ("modeles science", "Langage"), "EMNLP": ("modeles science", "Langage"), "NAACL": ("modeles science", "Langage, Amériques"),
    "EACL": ("modeles science", "Langage, Europe"), "COLING": ("modeles science", "Langage"), "COLM": ("modeles science", "Modèles de langage"),
    "CVPR": ("images science", "Vision par ordinateur"), "ICCV": ("images science", "Vision par ordinateur"),
    "ECCV": ("images science", "Vision par ordinateur, Europe"), "WACV": ("images science", "Applications de la vision"),
    "ACM MM": ("images science", "Image, son et vidéo"), "SIGGRAPH": ("images science", "Images de synthèse"),
    "EvoMUSART": ("images science", "IA dans l'art et la musique"),
    "ICASSP": ("images science", "Son et parole"), "INTERSPEECH": ("images science", "Parole"),
    "ICRA": ("robots science", "Robotique"), "IROS": ("robots science", "Robots intelligents"),
    "RSS": ("robots science", "Robotique"), "CoRL": ("robots science", "Apprentissage des robots"),
    "SIGKDD": ("science business", "Exploration de données"), "MICCAI": ("science", "IA et imagerie médicale"),
    "CHI": ("societe science", "Humains et machines"), "ECAF": ("societe science", "Équité des algorithmes"),
}
KEYS = {k.upper(): k for k in CONFS} | {"NIPS": "NeurIPS"}
MONTHS = {m: i for i, m in enumerate("jan feb mar apr may jun jul aug sep oct nov dec".split(), 1)}
COUNTRIES = dict(p.split(":") for p in """usa:États-Unis|united states:États-Unis|united states of america:États-Unis|us:États-Unis|canada:Canada|mexico:Mexique|brazil:Brésil|argentina:Argentine|chile:Chili|france:France|germany:Allemagne|uk:Royaume-Uni|united kingdom:Royaume-Uni|ireland:Irlande|spain:Espagne|portugal:Portugal|italy:Italie|greece:Grèce|austria:Autriche|switzerland:Suisse|belgium:Belgique|netherlands:Pays-Bas|the netherlands:Pays-Bas|denmark:Danemark|sweden:Suède|norway:Norvège|finland:Finlande|poland:Pologne|czech republic:Tchéquie|czechia:Tchéquie|hungary:Hongrie|croatia:Croatie|slovenia:Slovénie|lithuania:Lituanie|latvia:Lettonie|estonia:Estonie|turkey:Turquie|morocco:Maroc|south africa:Afrique du Sud|egypt:Égypte|uae:Émirats arabes unis|united arab emirates:Émirats arabes unis|saudi arabia:Arabie saoudite|india:Inde|china:Chine|hong kong:Hong Kong|taiwan:Taïwan|japan:Japon|korea:Corée du Sud|south korea:Corée du Sud|republic of korea:Corée du Sud|singapore:Singapour|malaysia:Malaisie|thailand:Thaïlande|vietnam:Viêt Nam|indonesia:Indonésie|philippines:Philippines|australia:Australie|new zealand:Nouvelle-Zélande|online:En ligne""".split("|"))
CITIES = {"Montréal": "Montréal", "Montreal": "Montréal", "Athens": "Athènes", "Seoul": "Séoul", "Vienna": "Vienne", "Florence": "Florence",
          "Lisbon": "Lisbonne", "Barcelona": "Barcelone", "London": "Londres", "Geneva": "Genève", "Brussels": "Bruxelles",
          "Copenhagen": "Copenhague", "Singapore": "Singapour", "Beijing": "Pékin", "Hanoi": "Hanoï", "San Jose": "San José",
          "Mexico City": "Mexico", "Vilnius": "Vilnius", "Mainz": "Mayence", "Macau": "Macao", "Bruges": "Bruges"}
VENUE = r"\b(center|centre|hotel|university|campus|resort|springs|palace|cordis|riocentro)\b"


def fetch(url):
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (compatible; RSSReader/1.0)"})
    with urllib.request.urlopen(req, timeout=60) as r:
        return r.read()


def parse_dates(text, year):
    """« February 16-23, 2027 », « September 27 - October 1, 2027 », « May 9-14 (in-person) and 6-7… » -> (début, fin)."""
    text = re.sub(r"\([^)]*\)|\b20\d\d\b", " ", text.lower())
    month, days = None, []
    for word, num in re.findall(r"\b(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*|\b(\d{1,2})\b", text):
        if word:
            month = MONTHS[word]
        elif month:
            days.append((month, int(num)))
    wraps = {1, 12} <= {m for m, _ in days}  # du 30 décembre au 2 janvier
    try:
        found = [date(year + (wraps and m == 1), m, d) for m, d in days]
    except ValueError:
        return None
    if not found:
        return None
    start, end = min(found), max(found)
    # Un écart trop long trahit une date mal comprise.
    return (start, end) if end - start <= timedelta(days=15) else None


def place(text):
    """« Riocentro, Rio de Janeiro, Brazil » -> « Rio de Janeiro, Brésil »."""
    first = re.split(r";|/| and online", text or "", flags=re.I)[0]
    parts = [re.sub(r"\([^)]*\)| SAR\b", "", p).strip() for p in first.split(",")]
    parts = [p for p in parts if p]
    if not parts or parts[0].lower() in ("tbd", "tba"):
        return ""
    country = COUNTRIES.get(parts[-1].lower(), parts[-1])
    if country == "Chine" and "Hong Kong" in first:
        return "Hong Kong"
    cities = [p for p in parts[:-1] if not re.search(VENUE, p, re.I)]
    city = CITIES.get(cities[0], cities[0]) if cities else ""
    return ", ".join(dict.fromkeys(filter(None, (city, country))))


def build(confs, salons):
    out = [{**s, "major": True} for s in salons]
    for c in confs:
        name = KEYS.get(str(c.get("title", "")).upper())
        if not name:
            continue
        discs, topic = CONFS[name]
        for y in c.get("confs") or []:
            dates = parse_dates(str(y.get("date", "")), int(y["year"]))
            link = str(y.get("link", ""))
            if not dates or not link.startswith(("https://", "http://")):
                continue
            out.append({"name": f"{name} {y['year']}", "start": str(dates[0]), "end": str(dates[1]), "place": place(str(y.get("place", ""))),
                        "level": topic, "major": (c.get("rank") or {}).get("ccf") == "A", "discs": discs.split(), "link": link})
    return sorted(out, key=lambda e: (e["start"], not e["major"], e["name"]))


def main():
    now, old, site = datetime.now(timezone.utc), None, os.environ.get("SITE_URL", "").rstrip("/")
    if site:
        try:
            old = json.loads(fetch(f"{site}/events.json"))
        except Exception as e:
            print(f"Pas d'agenda déjà en ligne : {e}")
    if old and now - datetime.fromisoformat(old["updated"]) < REFRESH and os.environ.get("FORCE") != "1":
        OUT.write_text(json.dumps(old, ensure_ascii=False), "utf-8")
        return print("Agenda récent, conservé")
    try:
        confs = []
        with tarfile.open(fileobj=io.BytesIO(fetch(ARCHIVE))) as tar:
            for m in tar:
                if m.isfile() and re.search(r"/conference/[A-Z]+/[^/]+\.yml$", m.name):
                    confs += yaml.safe_load(tar.extractfile(m)) or []
        items = build(confs, json.loads((ROOT / "salons.json").read_text("utf-8")))
        items = [e for e in items if e["end"] >= str(now.date() - timedelta(days=1))]
        if len(items) < 5:
            raise ValueError("agenda presque vide")
    except Exception as e:
        if not old:
            sys.exit(f"Agenda indisponible : {e}")
        print(f"::warning::Agenda indisponible, version précédente conservée : {e}")
        return OUT.write_text(json.dumps(old, ensure_ascii=False), "utf-8")
    OUT.write_text(json.dumps({"updated": now.isoformat(timespec="seconds"), "items": items}, ensure_ascii=False), "utf-8")
    print(f"{len(items)} rendez-vous, dont {sum(e['major'] for e in items)} grands")


if __name__ == "__main__":
    main()
