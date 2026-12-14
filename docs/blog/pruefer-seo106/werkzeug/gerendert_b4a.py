"""B4a (SEO106, 05.12.2026): Prüftexte der GERENDERTEN Seiten /blog/islamische-bank-deutschland und /blog/kt-bank-halal mit Begleitdatei.

Wie gerendert_b3.py: Die Prüftexte aus dem Quelltext (texte.cjs) zeigen Werte aus den Daten nur als „…“; die Zins-Sätze je Konto (zinsHinweise.ts) und die
Zahlen kommen erst gerendert mit ihrem echten Wortlaut in die Prüfung. Gerendert im Test (vitest mit jsdom, kein Headless-Browser), je h2, h3, p, li und
Tabellenzeile eine Zeile; Kopf (H1, Pfad) und Inhaltsverzeichnis stehen im Prüftext aus dem Quelltext.

Aufruf: python3 gerendert_b4a.py <ordner mit islamische-bank-deutschland-gerendert.txt und kt-bank-halal-gerendert.txt>
Beleg je Kennung in dieser Reihenfolge: Regeln unten und belege_k4.b4a (nur vorhandene Quellen: Seiten der Bank, Quellen der Vergleichsdaten), dann dieselbe
Kennung in einer anderen Begleitdatei unter docs/ oder in den Begleitdateien der weggefallenen Seiten (Stand fa064fb6, derselbe Satz).
"""
import glob
import os
import re
import subprocess
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import belege_k4 as k4  # noqa: E402
from belege_bau import DEPOT_DATEN, METALL, ZIEL  # noqa: E402
import halal_aussagen as ha  # noqa: E402

SEITEN = {
    "islamische-bank-deutschland-gerendert": "src/pages/blog/IslamischeBankDeutschland.tsx",
    "kt-bank-halal-gerendert": "src/pages/blog/KtBankHalal.tsx",
}

# Belege aus allen Begleitdateien unter docs/ (ohne die eigenen) und aus den Begleitdateien der weggefallenen Seiten im Stand fa064fb6.
ALT = {}
for _f in sorted(glob.glob(os.path.expanduser("~/Documents/dev/fm-blog-acht/docs/**/*.belege.md"), recursive=True)):
    if any(_f.endswith(s + ".txt.belege.md") for s in SEITEN):
        continue
    for _k, _b in ha.KENNUNG_BELEG.findall(open(_f, encoding="utf-8").read()):
        ALT.setdefault(_k, _b.strip())
for _slug in ("bestes-bankkonto-fuer-muslime", "kt-bank-alternative", "konto-alternative-vorlage", "revolut-alternative", "n26-alternative", "sparkasse-alternative"):
    _t = subprocess.run(["git", "show", "fa064fb6:docs/blog/pruefer-seo106/%s.txt.belege.md" % _slug], cwd=k4.bb.REPO, capture_output=True, text=True).stdout
    for _k, _b in ha.KENNUNG_BELEG.findall(_t):
        ALT.setdefault(_k, _b.strip())

ISLAMIC_KONTO = (k4.R + "/src/data/islamicKonto.ts, Kennzeichnung „Islamic-Konto“ nur für kt-bank-girokonto und kt-bank-geschaeftskonto (Name der Kontoart, kein "
                 "Urteil); Zinsen und Dispo: " + k4.KT_GIRO)


def regel(datei, s):
    b5 = k4.b5(datei, s)  # SEO106 B5 (Prüfung 9): neue Sätze zuerst
    if b5:
        return b5
    if s.startswith("Zinsen aufs Guthaben |") or s.startswith("Dispo |"):
        return k4.kopf("Tabellenzeile der KT Bank laut Bank", datei, k4.KT_GIRO)
    if "Halal Girokonto Vergleich" in s:
        z = k4.KONTEN_DATEN if "KT Bank" not in s and "Platz 40" not in s else k4.KT_GIRO[:-12] + "; Platz und Konten: " + k4.KONTEN_DATEN
        return k4.kopf("Linktext oder Satz mit dem Namen des Girokonto-Vergleichs", datei, z)
    if "Halal-Depots im Vergleich" in s:
        return k4.kopf("Linktext zum Depot-Vergleich", datei, DEPOT_DATEN)
    if "Islamic-Konto" in s:
        return ISLAMIC_KONTO
    if s.startswith("Trade Republic zahlt Zinsen") or "nur, wenn du sie einschaltest" in s:
        return k4.TR_ZINSSEITE
    if s.startswith("N26*:") or s.startswith("Einen Dispo bekommst du bei N26"):
        return k4.N26_Q
    if s.startswith("Auf dein Guthaben im Hauptkonto zahlt Revolut"):
        return k4.REVOLUT_Q
    if s.startswith("Beim HaspaJoker gilt laut Bank") or s.startswith("In unserem Vergleich steht eine Sparkasse"):
        return k4.HASPA_Q
    if s.startswith("Zinsen gibt es nur auf Geld, das du dort einzahlst") or s.startswith("Muss ich das Tagesgeld nutzen") or "Top-Zinskonto" in s:
        return k4.KONTEN_DATEN
    if s.startswith("Wo lege ich Geld an, wenn das Konto keine Zinsen bringt"):
        return k4.kopf("Frage über der Antwort", datei, k4.KONTEN_DATEN[:-12] + "; Gold: " + METALL)
    if re.match(r"^(Das Konto selbst zahlt keine Zinsen|Beim BetterSmart Konto|Die Consorsbank verzinst|Dein Guthaben auf dem DKB-Konto)", s):
        return k4.KONTEN_DATEN
    if re.match(r"^(KT Bank|Norisbank|BBBank|Consorsbank|Trade Republic|DKB|Revolut) \|", s):
        return k4.kopf("Tabellenzeile mit der Spalte „Zinsen laut Anbieter“", datei, k4.KONTEN_DATEN)
    return k4.b4a(datei, s)


def main(ordner):
    for slug, datei in SEITEN.items():
        quelle = os.path.join(ordner, slug + ".txt")
        ziel = os.path.join(ZIEL, slug + ".txt")
        open(ziel, "w", encoding="utf-8").write(open(quelle, encoding="utf-8").read())
        zeilen = ["# Belege zu %s (SEO106 B4a, 05.12.2026)" % slug, "",
                  "Begleitdatei nach fundament/grundlage/HALAL_PRUEFZEILE.md. Text: %s.txt = der Text, den %s gerendert zeigt (jsdom im Test, Werte aus den "
                  "Daten eingesetzt), eine Zeile je Absatz, Listenpunkt, Überschrift und Tabellenzeile. Eine Zeile je Kennung." % (slug, datei), ""]
        fehlt, gesetzt = [], set()
        for t in ha.pruefen(ziel)[0]:
            k, s = t["kennung"], t["satz"]
            if k in gesetzt:
                continue
            b = regel(datei, s) or (k4.eigene(datei, k, re.sub(r"~/Documents/dev/fm-[\w-]+/", k4.R + "/", ALT[k][len("Beleg:"):].strip())) if k in ALT else None)
            if not b:
                fehlt.append((k, s))
                continue
            zeilen.append("%s: Beleg: %s" % (k, b))
            gesetzt.add(k)
        open(ziel + ".belege.md", "w", encoding="utf-8").write("\n".join(zeilen) + "\n")
        print(slug, "Belegzeilen:", len(gesetzt), "ohne Beleg:", len(fehlt))
        for f in fehlt:
            print("  ", f)


if __name__ == "__main__":
    main(sys.argv[1])
