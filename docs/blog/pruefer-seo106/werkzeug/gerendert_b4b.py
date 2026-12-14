"""B4b (SEO106, 05.12.2026): Prüftext „Antwort zuerst“ und KI-Fragen mit Begleitdatei.

Die neuen Sätze stehen in src/data/antwortZuerst.ts und src/data/kiFragen.ts als Vorlagen, gefüllt mit den Werten des ersten Platzes der Liste.
Der Prüftext ist darum der GERENDERTE Wortlaut (Werte aus den Daten eingesetzt, gezogen im Test mit vitest, kein Headless-Browser): je Vergleich die
Antwort unter der H1, je KI-Frage Frage und Antwort, dazu die Tabelle „Zinsen abschalten je Bank“ (GirokontoOhneZinsen.tsx). Die zweite Eingabe ist
eine JSON-Datei mit den Quellen je Anbieter (quellen.zinsfreiAbStart und quellen.keinDispoAbStart aus den Vergleichsdaten).

Aufruf: python3 gerendert_b4b.py <antwort-zuerst-gerendert.txt> <antwort-zuerst-quellen.json>
Beleg je Kennung, nur aus vorhandenen Quellen: die Anbieter-Quelle des genannten Anbieters (Zins, bei „Dispo“ auch Dispo), die Datendatei des Vergleichs,
für übernommene Sätze die Belegzeile derselben Kennung in einer anderen Begleitdatei unter docs/. Fehlt ein Beleg, steht der Satz in der Ausgabe.
"""
import glob
import json
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import belege_k4 as k4  # noqa: E402
from belege_bau import DEPOT_DATEN, GIRO_DATEN, METALL, R, ZIEL, kopf  # noqa: E402
import halal_aussagen as ha  # noqa: E402

SLUG = "antwort-zuerst-gerendert"
DATEIEN = "src/data/antwortZuerst.ts und src/data/kiFragen.ts (gezeigt in VergleichsSeite.tsx, DepotRatgeber.tsx, GiroRatgeber.tsx, GeschaeftsRatgeber.tsx, VergleichEdelmetalle.tsx, VergleichAbgeleitet.tsx, GirokontoOhneZinsen.tsx)"
DATEI = "src/data/kiFragen.ts"
D = "2026-12-05"

ALT = {}
for _f in sorted(glob.glob(os.path.join(os.path.dirname(os.path.dirname(ZIEL)), "**/*.belege.md"), recursive=True)):
    if _f.endswith(SLUG + ".txt.belege.md"):
        continue
    for _k, _b in ha.KENNUNG_BELEG.findall(open(_f, encoding="utf-8").read()):
        ALT.setdefault(_k, _b.strip())


def alt_von(satz):
    """Belegzeile derselben Sätze an anderer Stelle (Kennung des Originalsatzes), ohne „Beleg: “ und ohne Datum."""
    b = ALT.get(ha.kennung(satz))
    if not b:
        return None
    b = b[len("Beleg:"):].strip() if b.startswith("Beleg:") else b
    b = re.sub(r"~/Documents/dev/fm-[\w-]+/", R + "/", b)
    return re.sub(r",\s*\d{4}-\d{2}-\d{2}\s*$", "", b)


DEPOT_HALAL_SATZ = ("Ob dein Depot halal ist, hängt unter anderem davon ab, was du kaufst, ob dein Guthaben Zinsen bringt und ob du einen Kredit des "
                    "Brokers nutzt.")
GOLD_ALT = "Die Gold-ETCs in diesem Vergleich haben ein Shariah-Zertifikat: Hinter ihnen liegt echtes Gold im Tresor."
GELEHRTE_ALT = "Ob das als Übergabe reicht, sehen Gelehrte unterschiedlich."
GESCHAEFT_DATEN = (R + "/src/data/geschaeftskontoVergleich.ts, Werte zinsfreiAbStart und keinDispoAbStart „gut“ mit quellen je Tarif vom Anbieter")
BBBANK_PRAEMIE = (R + "/src/data/girokontoBonus.ts, BBBANK_PRAEMIE: https://www.bbbank.de/privatkunden/girokonto.html „Das kostenfreie Konto 0 € "
                  "Kontoführung + 50 € Startprämie*“, Voraussetzung „Neukunde, du hast in den letzten 24 Monaten kein Girokonto bei uns geführt.“ "
                  "(gelesen 14.11.2026)")


def quelle(q):
    if not q:
        return None
    return "%s „%s“ (gelesen %s)" % (q.get("url", ""), (q.get("hinweis") or "").strip(), q.get("stand", ""))


def anbieter_belege(zeile, quellen, dispo):
    """Quellen der Anbieter, deren Name in der Zeile steht, in der Art der Zeile (Geschäftskonto, Girokonto, sonst Depot)."""
    if "Geschäftskonto" in zeile:
        art = "geschaeft"
    elif re.search(r"Depot|Broker|Order|ETF|Gold", zeile) and "Girokonto" not in zeile:
        art = "depot"
    elif re.search(r"Girokonto|Konto\b|Konten|Bank \||Norisbank|BBBank zahlt|\| ", zeile):
        art = "giro"
    else:
        art = "depot"
    teile, gesehen = [], set()
    for schluessel, v in quellen.items():
        aid, name = schluessel.split("|", 1)
        ist = ("geschaeftskonto" in aid or aid.startswith("accountable") or "business" in aid) if art == "geschaeft" else (
            ("depot" in aid) if art == "depot" else ("depot" not in aid and "business" not in aid and "geschaeftskonto" not in aid))
        if not ist or name in gesehen or not re.search(r"(?<![\w-])" + re.escape(name) + r"(?![\w-])", zeile):
            continue
        z = quelle(v.get("zins"))
        if not z:
            continue
        gesehen.add(name)
        t = "%s (%s): Zins %s" % (name, aid, z)
        if dispo and v.get("dispo"):
            t += "; Dispo " + quelle(v["dispo"])
        teile.append(t)
    daten = {"depot": R + "/src/data/brokerVergleich.ts, Feld werte.zinsfreiAbStart „gut“", "giro": R + "/src/data/girokontoVergleich.ts, Felder werte.zinsfreiAbStart und keinDispoAbStart „gut“",
             "geschaeft": GESCHAEFT_DATEN}[art]
    return (daten + " mit Anbieter-Quelle je Anbieter: " + "; ".join(teile)) if teile else None


def beleg(satz, zeile, naechste, quellen):
    s = satz
    if s.startswith("Ob dein Depot halal ist"):
        return alt_von(DEPOT_HALAL_SATZ)
    if s.startswith("Lehne bei der Eröffnung ab"):
        b = alt_von(DEPOT_HALAL_SATZ)
        return (b + "; der Satz sagt dasselbe wie DEPOT_HALAL_SATZ (src/data/depotRatgeber.ts) als Handlung bei der Eröffnung") if b else None
    if s.startswith("Die Gold-ETCs in diesem Vergleich haben ein Shariah-Zertifikat"):
        b = alt_von(GOLD_ALT)
        z = anbieter_belege(zeile, quellen, False)
        return (b + ("; Zinsen und Kauf bei S Broker: " + z if z else "") + "; Kaufbarkeit: " + METALL) if b else None
    if s == GELEHRTE_ALT:
        return alt_von(GELEHRTE_ALT)
    if s.startswith("Die BBBank zahlt Neukunden"):
        z = anbieter_belege(zeile, quellen, False)
        return BBBANK_PRAEMIE + ("; " + z if z else "")
    if s.endswith("?") or s.startswith("Bank |"):
        # Frage oder Spaltenkopf: Beleg der Antwort darunter.
        unter = naechste or ""
        if "Depot ist halal" in s or "Depoteröffnung" in s:
            ant = alt_von(DEPOT_HALAL_SATZ)
        elif "Gold" in s:
            ant = alt_von(GOLD_ALT)
        else:
            ant = anbieter_belege(unter, quellen, "Dispo" in unter) or (k4.KONTEN_DATEN if "Konto" in s or "Girokonto" in s else DEPOT_DATEN)
        return kopf("Frage über der Antwort" if s.endswith("?") else "Spaltenkopf der Tabelle Zinsen abschalten je Bank", DATEI, ant) if ant else None
    if re.match(r"^\d+ der \d+ (Depots|Konten)", s) or s.startswith("Ohne Zinsen nutzbar sind"):
        z = anbieter_belege(zeile, quellen, False)
        basis = DEPOT_DATEN if "Depots" in s else GIRO_DATEN
        return basis + ("; genannter Anbieter: " + z if z else "")
    if s.startswith("Oft laufen Zinsen nur auf einem eigenen"):
        return k4.KONTEN_DATEN
    z = anbieter_belege(zeile, quellen, "Dispo" in s)
    if z:
        return z
    # Satz ohne Namen (zweiter Satz der Antwort): Anbieter der Zeile davor gilt, die Zeile nennt ihn.
    return None


def main(txt, js):
    quellen = json.load(open(js, encoding="utf-8"))
    ziel = os.path.join(ZIEL, SLUG + ".txt")
    zeilen_text = open(txt, encoding="utf-8").read().splitlines()
    open(ziel, "w", encoding="utf-8").write("\n".join(zeilen_text) + "\n")
    aus = ["# Belege zu %s (SEO106 B4b, 05.12.2026)" % SLUG, "",
           "Begleitdatei nach fundament/grundlage/HALAL_PRUEFZEILE.md. Text: %s.txt = der Wortlaut, den %s gerendert zeigen (Werte aus den Daten eingesetzt, "
           "gezogen im Test), eine Zeile je Antwort, Frage und Tabellenzeile. Eine Zeile je Kennung." % (SLUG, DATEIEN), ""]
    fehlt, gesetzt = [], set()
    for t in ha.pruefen(ziel)[0]:
        k, s = t["kennung"], t["satz"]
        if k in gesetzt:
            continue
        i = next((n for n, z in enumerate(zeilen_text) if " ".join(s.split()) in " ".join(z.split())), None)
        zeile = zeilen_text[i] if i is not None else s
        # Ein zweiter Satz ohne Namen gehört zum Anbieter der Zeile: Die Zeile wird im Ganzen gelesen.
        naechste = zeilen_text[i + 1] if i is not None and i + 1 < len(zeilen_text) else ""
        b = beleg(s, zeile, naechste, quellen)
        if not b and i is not None:
            b = anbieter_belege(zeile + " " + (zeilen_text[i - 1] if i > 0 else ""), quellen, "Dispo" in s)
        if not b:
            fehlt.append((k, s))
            continue
        aus.append("%s: Beleg: %s, %s" % (k, b, D))
        gesetzt.add(k)
    open(ziel + ".belege.md", "w", encoding="utf-8").write("\n".join(aus) + "\n")
    print(SLUG, "Belegzeilen:", len(gesetzt), "ohne Beleg:", len(fehlt))
    for f in fehlt:
        print("  ", f)


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])
