import sys, unittest
from datetime import datetime, timezone
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from fetch_news import merge, parse_feed
from fetch_races import build, french, parse_dates

RSS = """<rss xmlns:media="http://search.yahoo.com/mrss/"><channel><item>
<title>Pogačar s&amp;#39;impose - L'Équipe</title><link>https://ex.fr/1</link>
<pubDate>Tue, 22 Dec 2026 10:00:00 GMT</pubDate><description>&lt;b&gt;Un&lt;/b&gt; résumé</description>
<source url="https://ex.fr">L'Équipe</source><media:content url="https://ex.fr/a.jpg" medium="image"/></item>
<item><title>Piège</title><link>javascript:alert(1)</link><pubDate>Tue, 22 Dec 2026 10:00:00 GMT</pubDate></item>
</channel></rss>""".encode()
ATOM = b"""<feed xmlns="http://www.w3.org/2005/Atom"><entry><title>Red Bull Rampage results</title>
<link rel="alternate" href="https://ex.com/2"/><updated>2026-12-22T11:00:00Z</updated></entry></feed>"""


class T(unittest.TestCase):
    def test_google(self):
        items = parse_feed(RSS, {"name": "G", "lang": "fr", "url": "https://news.google.com/x"})
        self.assertEqual(len(items), 1)
        self.assertEqual((items[0]["title"], items[0]["source"]), ("Pogačar s'impose", "L'Équipe"))
        self.assertEqual(items[0]["discs"], ["route"])
        self.assertEqual(items[0]["image"], "https://ex.fr/a.jpg")

    def test_atom_and_merge(self):
        items = parse_feed(ATOM, {"name": "A", "lang": "en", "url": "https://ex.com"})
        self.assertEqual(items[0]["discs"], ["extreme"])
        old = {**items[0], "title": "Vieux", "date": "2026-01-01T00:00:00+00:00"}
        self.assertEqual(len(merge(items * 2 + [old], datetime(2026, 12, 22, 12, tzinfo=timezone.utc))), 1)

    def test_races(self):
        self.assertEqual([str(d) for d in parse_dates("30 Dec - 02 Jan 2027")], ["2026-12-30", "2027-01-02"])
        self.assertEqual([str(d) for d in parse_dates("26 Dec 2026")], ["2026-12-26"] * 2)
        e = {"name": "DH", "colourCode": "mountain-bike", "country": "FRA", "dates": "26 Dec 2026", "detailsLink": {"url": "/x"}}
        r = build([e, e], {"CDM": {"/x"}, "CN": {"/x"}}, {"/x"})
        self.assertEqual(len(r), 1)
        self.assertEqual((r[0]["level"], r[0]["major"], r[0]["discs"]), ("Coupe du monde", True, ["vtt", "extreme"]))

    def test_french(self):
        for name, code, want in (
            ("National Road Championships - India", "road", "Championnats nationaux route – Inde"),
            ("UCI Cyclo-cross World Cup #6, Gavere", "cyclo-cross", "Coupe du monde UCI – cyclo-cross #6, Gavere"),
            ("Oceania Road Championships", "road", "Championnats d'Océanie – route"),
            ("UAE Tour Women", "road", "UAE Tour Femmes"), ("Amstel Gold Race", "road", "Amstel Gold Race")):
            self.assertEqual(french(name, "Inde", code), want)


unittest.main()
