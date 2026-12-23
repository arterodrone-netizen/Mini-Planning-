"""Récupère les flux RSS/Atom et écrit news.json (bibliothèque standard uniquement)."""
import html, json, os, re, sys, time, unicodedata, urllib.error, urllib.request
import xml.etree.ElementTree as ET
from datetime import datetime, timedelta, timezone
from email.utils import parsedate_to_datetime
from pathlib import Path

ROOT = Path(__file__).resolve().parent
OUT = Path(os.environ.get("OUT_DIR", ".")) / "news.json"
MAX_ITEMS, MIN_DISC, MAX_DAYS, MAX_BYTES = 500, 60, 7, 5_000_000
# La première catégorie trouvée donne l'étiquette de l'article.
DISCS = {
    "images": r"\b(deepfakes?|midjourney|sora|runway|suno|veo ?\d|(image|video|photo|film|musique|music|chanson|clip)s? (genere|cree)\w*|(image|video|music) (generat\w*|model)|(video|image|musique)s? (par |en |d.)?ia)\b",
    "robots": r"\b(robot\w*|humanoid\w*|boston dynamics|waymo|robotaxis?)\b",
    "modeles": r"\b(chatgpt|gpt.?\d\w*|openai|anthropic|claude (code|opus|sonnet|haiku|fable|ai|\d)|gemini|mistral ai|le chat|llama|grok|deepseek|qwen|copilot|llms?|chatbots?|perplexity|modeles? de langage|language models?)\b",
    "science": r"\b(chercheu\w+|researchers?|etudes?|study|scientifi\w+|scientists?|benchmarks?|medecins?|medecine|medical\w*|cancer|sante|health|mathemati\w+|maths?)\b",
    "business": r"\b(nvidia|milliards?|billion|bourse|levee|funding|raises|start-?ups?|investi\w+|invest\w*|data ?-?cent(er|re)s?|acqui\w+|ipo|puces?|chips?|actions?|entreprises?)\b",
    "societe": r"\b(lois?|reglement\w*|regulat\w*|ai act|emplois?|justice|proces|cnil|ecoles?|eleves?|enseignants?|jobs?|laws?|lawsuit|copyright|droits? d.auteur|gouvernement|government|elections?|ethi\w+)\b",
}


def plain(text):
    text = html.unescape(re.sub(r"<[^>]+>", " ", html.unescape(text or "")))
    return re.sub(r"\s+", " ", text).strip()


def fold(text):
    text = unicodedata.normalize("NFKD", text.lower())
    return "".join(c for c in text if not unicodedata.combining(c))


def parse_date(text):
    text = (text or "").strip()
    try:
        date = parsedate_to_datetime(text)
    except (TypeError, ValueError):
        try:
            date = datetime.fromisoformat(text.replace("Z", "+00:00"))
        except ValueError:
            return None
    return (date if date.tzinfo else date.replace(tzinfo=timezone.utc)).astimezone(timezone.utc)


def parse_feed(data, source):
    items = []
    # Certains flux contiennent des caractères de contrôle interdits en XML.
    data = re.sub(rb"[\x00-\x08\x0b\x0c\x0e-\x1f]", b"", data)
    for node in ET.fromstring(data).iter():
        if node.tag.split("}")[-1] not in ("item", "entry"):
            continue
        f, image = {}, ""
        for child in node:
            tag = child.tag.split("}")[-1]
            if tag == "link" and child.get("href"):
                if child.get("rel", "alternate") == "alternate":
                    f["link"] = child.get("href")
            elif child.text:
                f.setdefault(tag, child.text)
        for child in node.iter():
            tag, url = child.tag.split("}")[-1], child.get("url") or ""
            is_image = tag == "thumbnail" or "image" in (child.get("type") or child.get("medium") or "")
            if not image and tag in ("content", "thumbnail", "enclosure") and is_image and url.startswith("https://"):
                image = url
        title, link = plain(f.get("title")), (f.get("link") or "").strip()
        date = parse_date(f.get("pubDate") or f.get("published") or f.get("updated") or f.get("date"))
        # Pages d'index que Google prend pour des articles.
        if re.search(r"vidéos relatives|Actualités & Infos", title):
            continue
        if not title or not date or not link.startswith(("https://", "http://")):
            continue
        name, summary = source["name"], plain(f.get("description") or f.get("summary"))
        if "news.google.com" in source["url"]:
            # Google met le média à la fin du titre et répète le titre en résumé.
            name, summary = plain(f.get("source")) or name, ""
            title = title.removesuffix(f" - {name}")
        folded = fold(title)
        # Sans indice dans le titre : la catégorie du flux.
        discs = [d for d, rx in DISCS.items() if re.search(rx, folded)] or [source["disc"]]
        items.append({
            "title": title, "link": link, "source": name, "lang": source["lang"],
            "date": date.isoformat(timespec="seconds"), "image": image,
            "summary": summary[:220] + ("…" if len(summary) > 220 else ""),
            "discs": discs,
        })
    return items


def merge(items, now):
    seen = {}
    # À titre égal, on garde la version illustrée et on cumule les catégories.
    for it in sorted(items, key=lambda i: not i["image"]):
        key = re.sub(r"\W+", "", fold(it.get("orig") or it["title"]))
        date = datetime.fromisoformat(it["date"])
        if date < now - timedelta(days=MAX_DAYS) or date > now + timedelta(hours=1):
            continue
        if key in seen:
            seen[key]["discs"] = sorted({*seen[key]["discs"], *it["discs"]})
            if it.get("orig"):  # déjà traduit lors d'une collecte précédente
                seen[key].update(title=it["title"], orig=it["orig"])
        else:
            seen[key] = dict(it)
    # Les plus récents, plus un minimum par catégorie pour que les petites ne disparaissent pas.
    kept, count = [], dict.fromkeys(DISCS, 0)
    for it in sorted(seen.values(), key=lambda i: i["date"], reverse=True):
        if len(kept) < MAX_ITEMS or any(count[d] < MIN_DISC for d in it["discs"]):
            kept.append(it)
            for d in it["discs"]:
                count[d] += 1
    return kept


def main():
    items, ok, retried = [], 0, set()
    queue = json.loads((ROOT / "sources.json").read_text("utf-8"))
    for source in queue:
        try:
            if "news.google.com" in source["url"]:
                time.sleep(2)  # évite le blocage pour requêtes trop rapprochées
            req = urllib.request.Request(source["url"], headers={"User-Agent": "Mozilla/5.0 (compatible; RSSReader/1.0)"})
            with urllib.request.urlopen(req, timeout=25) as r:
                found = parse_feed(r.read(MAX_BYTES), source)
            ok += bool(found)
            items += found
            print(f"{'OK  ' if found else 'VIDE'} {source['url']} : {len(found)} articles")
        except urllib.error.HTTPError as e:
            print(f"::warning::{source['url']} : {e}")
            if e.code == 429 and source["url"] not in retried:  # trop de requêtes : second essai à la fin
                retried.add(source["url"])
                queue.append(source)
        except Exception as e:  # un flux en panne ne doit pas bloquer les autres
            print(f"::warning::{source['url']} : {e}")
    if site := os.environ.get("SITE_URL", "").rstrip("/"):
        try:  # les articles déjà en ligne restent, même si leur flux est en panne
            with urllib.request.urlopen(f"{site}/news.json", timeout=25) as r:
                items += json.load(r)["items"]
        except Exception as e:
            print(f"Pas d'actus déjà en ligne : {e}")
    now = datetime.now(timezone.utc)
    merged = merge(items, now)
    if not merged:
        sys.exit("Aucun article récupéré : on garde la version déjà en ligne.")
    OUT.write_text(json.dumps(
        {"updated": now.isoformat(timespec="seconds"), "items": merged}, ensure_ascii=False), "utf-8")
    print(f"{len(merged)} articles, {ok} flux actifs")


if __name__ == "__main__":
    main()
