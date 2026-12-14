"""B3 (Prüfung 8, M2 und S1, 05.12.2026): Prüftext der GERENDERTEN Seite /blog/trade-republic-halal mit Begleitdatei.

Warum: Die Prüftexte aus dem Quelltext (texte.cjs) zeigen Werte aus den Daten nur als „…“; die Zins-Sätze je Depot (zinsHinweise.ts) und die
Zählungen kamen so nie mit ihrem echten Wortlaut in die Halal-Prüfung. Dieser Prüftext ist der Text, den die Seite zeigt (gerendert im Test
vitest mit jsdom, kein Headless-Browser: TradeRepublicHalal rendern, je h2, h3, p, li und Tabellenzeile des Beitragstexts eine Zeile), eine Zeile je Absatz, Listenpunkt, Überschrift und Tabellenzeile.

Aufruf: python3 gerendert_b3.py <gerenderter_text.txt>
Schreibt docs/blog/pruefer-seo106/trade-republic-halal-gerendert.txt und .belege.md. Beleg je Kennung: gleiche Kennung in einer anderen
Begleitdatei unter docs/ (derselbe Satz, Stelle auf diese Seite gezogen), sonst die Regeln unten, nur aus vorhandenen Quellen.
"""
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import belege_k4 as k4  # noqa: E402
from belege_bau import DEPOT_DATEN, ETF_NAME, SUKUK_NAME, ZINS_WEG, ZIEL, kopf  # noqa: E402
import glob  # noqa: E402
import halal_aussagen as ha  # noqa: E402

# Wie altbelege.ALT, aber ohne die eigene Begleitdatei (sonst übernähme ein zweiter Lauf seine eigenen Zeilen).
ALT = {}
for _f in sorted(glob.glob(os.path.expanduser("~/Documents/dev/fm-blog-acht/docs/**/*.belege.md"), recursive=True)):
    if _f.endswith("trade-republic-halal-gerendert.txt.belege.md"):
        continue
    for _k, _b in ha.KENNUNG_BELEG.findall(open(_f, encoding="utf-8").read()):
        ALT.setdefault(_k, (_f, _b.strip()))

DATEI = "src/pages/blog/TradeRepublicHalal.tsx"
SLUG = "trade-republic-halal-gerendert"


def alt(k):
    """Belegtext einer früheren Kennung, Pfade aus älteren Arbeitsbäumen auf diesen gezogen (wie belege_bau.alt)."""
    return re.sub(r"~/Documents/dev/fm-[\w-]+/", k4.R + "/", ALT[k][1][len("Beleg:"):].strip())


def regel(k, s):
    b5 = k4.b5(DATEI, s)  # SEO106 B5 (Prüfung 9 S6): Trading 212 mit der Hilfeseite des Anbieters, Smartbroker+ ohne Dreierreihe
    if b5:
        return b5
    if s == "Dein Guthaben auf dem Verrechnungskonto hat 0 % Zinsen.":
        return k4.ALT_ZINS  # gilt hier für S Broker, Traders Place und Scalable Capital, alle drei im Beleg
    if s.startswith("Zahlt eine Trade Republic Alternative"):
        return kopf("Frage über der Antwort", DATEI, k4.ALT_ZINS)
    if s.startswith("Bei Trade Republic laufen Zinsen erst") or s.startswith("Zinsen aufs Guthaben:") or s == "Lass die Zinsfunktion aus.":
        return k4.TR_ZINSSEITE
    if s.startswith("Reicht es, die Zinsen"):
        return kopf("Frage über der Antwort", DATEI, ZINS_WEG)
    if s.startswith("Häufige Fragen zu Trade Republic"):
        return kopf("Überschrift der Fragen", DATEI, k4.TR_ZINSSEITE)
    if s.startswith("Bei allen") and "ohne Zinsen lassen" in s:
        return k4.ALT_ZINS
    if s.startswith("Bei Trade Republic hängt es an dir"):
        return (k4.TR_ZINSSEITE[:-12] + "; kein Kredit des Brokers: " + alt("S-6fd212a6")[:-12] + "; nur Halal-Anlagen: " + alt("S-e1761161"))
    if s.startswith("Meine Top 3 Halal-Depots") or s.startswith("Die ersten drei im Halal Depot Vergleich") or s.startswith("Alle nebeneinander:"):
        return kopf("Titel des Aufrufs oder Linktext zum Depot-Vergleich", DATEI, DEPOT_DATEN)
    if s.startswith("Islamische Anleihen, Gold und Silber"):
        return k4.ETF_JE_DEPOT[:-12] + "; Sukuk als islamische Anleihen: " + SUKUK_NAME
    if "Beste Halal ETFs 2026" in s:
        return kopf("Linktext zum Beitrag Beste Halal ETFs", DATEI, ETF_NAME)
    if "Halal ETF" in s or "Halal-Auswahl" in s:
        return k4.ETF_JE_DEPOT
    return None


def main(quelle):
    text = open(quelle, encoding="utf-8").read()
    zeilen = ["# Belege zu %s (Prüfung 8, B3, 05.12.2026)" % SLUG, "",
              "Begleitdatei nach fundament/grundlage/HALAL_PRUEFZEILE.md. Text: %s.txt = der Text, den %s gerendert zeigt (jsdom im Test, Werte "
              "aus den Daten eingesetzt), eine Zeile je Absatz, Listenpunkt, Überschrift und Tabellenzeile. Eine Zeile je Kennung; übernommene "
              "Zeilen nennen als Stelle diese Seite." % (SLUG, DATEI), ""]
    fehlt, gesetzt = [], set()
    for t in ha.pruefen(quelle)[0]:
        k, s = t["kennung"], t["satz"]
        if k in gesetzt:
            continue
        b = regel(k, s) or (k4.eigene(DATEI, k, alt(k)) if k in ALT else None)
        if not b:
            fehlt.append((k, s))
            continue
        zeilen.append("%s: Beleg: %s" % (k, b))
        gesetzt.add(k)
    ziel = os.path.join(ZIEL, SLUG + ".txt")
    open(ziel, "w", encoding="utf-8").write(text)
    open(ziel + ".belege.md", "w", encoding="utf-8").write("\n".join(zeilen) + "\n")
    print("Belegzeilen:", len(gesetzt), "ohne Beleg:", len(fehlt))
    for f in fehlt:
        print("  ", f)


if __name__ == "__main__":
    main(sys.argv[1])
