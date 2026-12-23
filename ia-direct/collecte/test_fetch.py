import sys, unittest
from datetime import datetime, timezone
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from fetch_events import build, parse_dates, place
from fetch_news import merge, parse_feed

RSS = """<rss xmlns:media="http://search.yahoo.com/mrss/"><channel><item>
<title>L&amp;#39;IA à l'école - Le Monde</title><link>https://ex.fr/1</link>
<pubDate>Tue, 22 Dec 2026 10:00:00 GMT</pubDate><description>&lt;b&gt;Un&lt;/b&gt; résumé</description>
<source url="https://ex.fr">Le Monde</source><media:content url="https://ex.fr/a.jpg" medium="image"/></item>
<item><title>Piège</title><link>javascript:alert(1)</link><pubDate>Tue, 22 Dec 2026 10:00:00 GMT</pubDate></item>
</channel></rss>""".encode()
ATOM = b"""<feed xmlns="http://www.w3.org/2005/Atom"><entry><title>OpenAI unveils a humanoid robot</title>
<link rel="alternate" href="https://ex.com/2"/><updated>2026-12-22T11:00:00Z</updated></entry></feed>"""


class T(unittest.TestCase):
    def test_google(self):
        items = parse_feed(RSS, {"name": "G", "lang": "fr", "disc": "science", "url": "https://news.google.com/x"})
        self.assertEqual(len(items), 1)
        self.assertEqual((items[0]["title"], items[0]["source"]), ("L'IA à l'école", "Le Monde"))
        self.assertEqual((items[0]["discs"], items[0]["image"]), (["societe"], "https://ex.fr/a.jpg"))

    def test_atom_and_merge(self):
        items = parse_feed(ATOM, {"name": "A", "lang": "en", "disc": "science", "url": "https://ex.com"})
        self.assertEqual(items[0]["discs"], ["robots", "modeles"])
        old = {**items[0], "title": "Vieux", "date": "2026-01-01T00:00:00+00:00"}
        self.assertEqual(len(merge(items * 2 + [old], datetime(2026, 12, 22, 12, tzinfo=timezone.utc))), 1)

    def test_dates(self):
        for text, want in (("February 16-23, 2027", ("2027-02-16", "2027-02-23")), ("Jan 6 - 8, 2027", ("2027-01-06", "2027-01-08")),
                           ("September 27 - October 1, 2027", ("2027-09-27", "2027-10-01")),
                           ("May 9-14 (in-person) and 6-7 (virtual), 2027", ("2027-05-06", "2027-05-14")),
                           ("December 8-10 (Sydney), December 9-11 (Paris), 2027", ("2027-12-08", "2027-12-11"))):
            self.assertEqual(tuple(map(str, parse_dates(text, 2027))), want)
        self.assertIsNone(parse_dates("TBD, 2027", 2027))

    def test_places(self):
        for text, want in (("Riocentro, Rio de Janeiro, Brazil", "Rio de Janeiro, Brésil"), ("Hong Kong SAR, China", "Hong Kong"),
                           ("Montréal, Québec, Canada", "Montréal, Canada"), ("Singapore", "Singapour"), ("TBD", "")):
            self.assertEqual(place(text), want)

    def test_build(self):
        c = {"title": "NIPS", "rank": {"ccf": "A"}, "confs": [{"year": 2027, "date": "December 6-9, 2027", "place": "Paris, France", "link": "https://x"}]}
        e = build([c, {"title": "Inconnue", "confs": []}], [])
        self.assertEqual([(x["name"], x["major"], x["place"]) for x in e], [("NeurIPS 2027", True, "Paris, France")])


unittest.main()
