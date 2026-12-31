#!/usr/bin/env python3
"""Kurse der 100 Halal-Aktien im Freebie „Aktie“ (AF1, 12.11.2026): Abstand zum Jahreshoch und Woche.

Holt je Aktie die Tagesschlusskurse der letzten 12 Monate bei Yahoo Finance, rechnet sie mit Yahoo-Tageswechselkursen
in Euro um (wie die Halal-Datenbank und das Investment-OS) und schreibt `src/data/top100Kurse.ts`: je Ticker den
Abstand des letzten Schlusskurses zum höchsten Schlusskurs der 12 Monate, die Veränderung über sieben Kalendertage und
eine Kurslinie (jeder fünfte Handelstag). Ein laufender Handelstag zählt nicht, nur fertige Schlusskurse.
Warum Jahreshoch statt Woche: am 12.11.2026 lagen nur 50 von 100 in der Woche im Minus, aber 87 unter dem Jahreshoch
(Elias wollte die Wahrheit zeigen, Vault raw/2026-11-12-elias-af1-01-aktien-freebie-logos-wochenkurs-top15-cta.md).

Läuft jede Nacht in `.github/workflows/kurse.yml`, direkt nach `kurse_holen.py` (31.12.2026: Die Datei stand sieben Wochen
auf dem 12.11., weil das Skript nur von Hand lief).

Ausfälle:
- Fällt eine einzelne Aktie aus, bleibt ihr letzter Wert mit seinem Datum `bis` stehen, die Seite schreibt das Datum dazu.
- Antwortet die Quelle gar nicht, bleibt die Datei Byte für Byte, wie sie war.
- Rückgabe 1 heißt: jemand muss hinsehen (Totalausfall, mehr als AUSFALL_MAX Aktien ohne neuen Kurs, ein Wert älter als
  ALT_TAGE). Der Workflow liefert trotzdem aus und wird in einem eigenen Schritt rot.

Aufruf: python3 scripts/top100-kurse.py   (rund 3 Minuten, keine Kosten)
Selbsttest ohne Netz: python3 scripts/top100-kurse.py --test
"""
import bisect
import collections
import datetime
import json
import math
import os
import pathlib
import re
import sys
import time
import urllib.error
import urllib.parse
import urllib.request

try:
    from zoneinfo import ZoneInfo
except ImportError:  # pragma: no cover
    ZoneInfo = None

WURZEL = pathlib.Path(__file__).resolve().parent.parent
ZIEL = WURZEL / "src" / "data" / "top100Kurse.ts"
UA = "Mozilla/5.0"  # feste Kennung wie kurse_abruf.py des OS; eine volle Browser-Kennung bekommt 429

# Ticker der Liste → Yahoo-Symbol (dieselben Symbole wie kurse-tag.json des Investment-OS, Stand 11.11.2026).
SYMBOLE = {"AAPL": "AAPL", "AVGO": "AVGO", "AMD": "AMD", "ASML": "ASML.AS", "ADBE": "ADBE", "SAP": "SAP.DE",
    "QCOM": "QCOM", "MU": "MU", "CRM": "CRM", "INTC": "INTC", "NVDA": "NVDA", "PANW": "PANW", "ADSK": "ADSK",
    "GRMN": "GRMN", "IFX": "IFX.DE", "AMAT": "AMAT", "LRCX": "LRCX", "6762": "6762.T", "MRVL": "MRVL",
    "SNPS": "SNPS", "PG": "PG", "MNST": "MNST", "LOW": "LOW", "BBY": "BBY", "BEI": "BEI.DE", "HEN": "HEN3.DE",
    "CL": "CL", "OR": "OR.PA", "4901": "4901.T", "7751": "7751.T", "LULU": "LULU", "ESSITY B": "ESSITY-B.ST",
    "ADS": "ADS.DE", "7936": "7936.T", "HD": "HD", "EL": "EL.PA", "ZAL": "ZAL.DE", "KMB": "KMB", "4911": "4911.T",
    "CHD": "CHD", "JNJ": "JNJ", "LLY": "LLY", "NOVO B": "NOVO-B.CO", "AZN": "AZN.L", "NOVN": "NOVN.SW",
    "SAN": "SAN.PA", "ABT": "ABT", "MDT": "MDT", "MRK": "MRK", "ISRG": "ISRG", "BSX": "BSX", "GILD": "GILD",
    "VRTX": "VRTX", "SYK": "SYK", "DASH": "DASH", "BDX": "BDX", "HLN": "HLN.L", "IDXX": "IDXX", "ALV": "ALV",
    "ALC": "ALC.SW", "XOM": "XOM", "ITW": "ITW", "PH": "PH", "EMR": "EMR", "SU": "SU.PA", "MMM": "MMM",
    "LIN": "LIN", "AI": "AI.PA", "APH": "APH", "BHP": "BHP", "CMI": "CMI", "MSI": "MSI", "FTNT": "FTNT",
    "VWS": "VWS.CO", "6367": "6367.T", "STMPA": "STMPA.PA", "CSCO": "CSCO", "6702": "6702.T", "6701": "6701.T",
    "KNEBV": "KNEBV.HE", "TEAM": "TEAM", "5108": "5108.T", "WAT": "WAT", "ECL": "ECL", "XEL": "XEL",
    "PSON": "PSON.L", "WSM": "WSM", "ANET": "ANET", "PWR": "PWR", "6586": "6586.T", "CRWD": "CRWD",
    "QIA": "QIA.DE", "MCK": "MCK", "BIIB": "BIIB", "RMD": "RMD", "RBLX": "RBLX", "CROX": "CROX", "TSLA": "TSLA",
    "MONC": "MONC.MI", "NKE": "NKE"}


# Mehr als so viele Aktien ohne neuen Kurs: Die Quelle hat ein Problem, der Lauf meldet sich.
AUSFALL_MAX = 10
# Älter als so viele Tage darf kein Kurs sein. Deckt Feiertage ab (Neujahr in Tokio, Ostern in Europa).
ALT_TAGE = 10
# Eine Woche mit mehr als so viel Prozent ist fast immer ein Datenfehler (Aktiensplit halb eingerechnet), kein Kurs.
SPRUNG_MAX = 50
# So viele Ausfälle hintereinander, und der Lauf hört auf zu fragen. Sonst wartet er bei einer Sperre über eine Stunde.
ABBRUCH_NACH = 6


def hole(url):
    letzter = None
    for i in range(3):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept": "application/json"})
            with urllib.request.urlopen(req, timeout=25) as r:
                return json.loads(r.read().decode())
        except urllib.error.HTTPError as e:
            if e.code == 404:  # Symbol gibt es nicht, Wiederholen bringt nichts
                raise
            letzter = e
            time.sleep(5 * (i + 1))
        except Exception as e:  # Netz, kaputtes JSON
            letzter = e
            time.sleep(5 * (i + 1))
    raise RuntimeError(f"Abruf gescheitert: {url} ({letzter})")


def tage(symbol, rng="1y"):
    """[(Datum, Schluss)] fertiger Handelstage in Ortszeit der Börse und die Währung."""
    d = hole("https://query1.finance.yahoo.com/v8/finance/chart/" + urllib.parse.quote(symbol)
             + f"?range={rng}&interval=1d")
    time.sleep(1.2)
    r = d["chart"]["result"][0]
    meta, tz = r["meta"], r["meta"].get("exchangeTimezoneName")
    zone = ZoneInfo(tz) if (ZoneInfo and tz) else datetime.timezone.utc
    reihe = {}
    for t, c in zip(r.get("timestamp") or [], r["indicators"]["quote"][0].get("close") or []):
        if c is not None:
            reihe[datetime.datetime.fromtimestamp(t, zone).strftime("%Y-%m-%d")] = c
    reihe = sorted(reihe.items())
    ende = ((meta.get("currentTradingPeriod") or {}).get("regular") or {}).get("end")
    heute = datetime.datetime.now(zone).strftime("%Y-%m-%d")
    if reihe and ende and time.time() < ende and reihe[-1][0] == heute:
        reihe = reihe[:-1]  # Börse läuft noch: kein Schlusskurs
    return reihe, meta.get("currency")


_FX = {}


def fx(waehrung):
    """Fremdwährung je 1 EUR als ([Datum], [Kurs])."""
    b = "GBP" if waehrung == "GBp" else waehrung
    if b not in _FX:
        try:
            r, _ = tage(f"EUR{b}=X")
        except Exception as e:  # einmal fragen reicht, sonst wartet jede Aktie dieser Währung erneut
            print(f"Wechselkurs {b} fehlt: {e}")
            r = []
        _FX[b] = ([x for x, _ in r], [y for _, y in r])
    return _FX[b]


def euro(reihe, waehrung):
    teiler = 100.0 if waehrung == "GBp" else 1.0
    if waehrung == "EUR":
        return list(reihe)
    f = fx(waehrung)
    if not f[0]:
        raise RuntimeError(f"kein Wechselkurs für {waehrung}")
    out = []
    for d, v in reihe:
        i = max(bisect.bisect_right(f[0], d) - 1, 0)
        out.append((d, v / teiler / f[1][i]))
    return out


def werte_aus(reihe):
    """Kennzahlen einer Aktie aus ihren Schlusskursen in Euro. Wirft ValueError, wenn die Reihe nicht trägt."""
    if len(reihe) < 30:
        raise ValueError(f"zu wenig Daten ({len(reihe)} Tage)")
    letzter, kurs = reihe[-1]
    grenze = (datetime.date.fromisoformat(letzter) - datetime.timedelta(days=7)).isoformat()
    start = max(i for i, (d, _) in enumerate(reihe) if d <= grenze)
    basis = reihe[start][1]
    hoch_d, hoch = max(reihe, key=lambda x: x[1])
    woche = round((kurs / basis - 1) * 100, 1) + 0.0  # + 0.0 macht aus -0.0 eine 0.0
    if not (math.isfinite(woche) and kurs > 0):
        raise ValueError("kein brauchbarer Kurs")
    if abs(woche) > SPRUNG_MAX:
        raise ValueError(f"Sprung von {woche:+.1f} % in 7 Tagen, wohl ein Datenfehler")
    linie = [v for _, v in reihe][::-1][::5][::-1]
    return {"hoch": round((kurs / hoch - 1) * 100, 1) + 0.0, "hochAm": hoch_d,
            "woche": woche, "bis": letzter,
            "kurs": round(kurs, 2), "linie": [round(v, 2) for v in linie],
            "wocheLinie": [round(v, 2) for _, v in reihe[start:]]}


def bestand():
    """Die Kurse aus der Datei von gestern, leer wenn es sie nicht gibt oder sie nicht lesbar ist."""
    try:
        return json.loads(re.search(r"AktienKurs> = (\{.*\});\s*$", ZIEL.read_text(), re.S).group(1))
    except (OSError, AttributeError, ValueError):
        return {}


def zusammen(alt, neu):
    """Neue Kurse über den Bestand legen, in der Reihenfolge der Liste. Ein älterer Kurs ersetzt nie einen neueren."""
    werte = {}
    for ticker in SYMBOLE:
        a, n = alt.get(ticker), neu.get(ticker)
        if n and not (a and a["bis"] > n["bis"]):
            werte[ticker] = n
        elif a:
            werte[ticker] = a
    return werte


def befund(werte, fehler, heute):
    """Sätze für den Lauf, wenn jemand hinsehen muss. Leere Liste heißt: alles gut."""
    saetze = []
    if len(fehler) > AUSFALL_MAX:
        saetze.append(f"{len(fehler)} von {len(SYMBOLE)} Aktien ohne neuen Kurs: {', '.join(sorted(fehler))}")
    grenze = (heute - datetime.timedelta(days=ALT_TAGE)).isoformat()
    alte = [f"{t} ({w['bis']})" for t, w in werte.items() if w["bis"] < grenze]
    if alte:
        saetze.append(f"Kurs älter als {ALT_TAGE} Tage: {', '.join(alte)}")
    fehlen = [t for t in SYMBOLE if t not in werte]
    if fehlen:
        saetze.append(f"ganz ohne Kurs: {', '.join(fehlen)}")
    return saetze


def schreibe(werte):
    # Der Tag, den die meisten Kurse tragen: Schließt London mittags, ist der Stand der Liste trotzdem noch der Vortag.
    tage_zahl = collections.Counter(w["bis"] for w in werte.values())
    stand = datetime.date.fromisoformat(max(tage_zahl, key=lambda d: (tage_zahl[d], d))).strftime("%d.%m.%Y")
    kopf = (
        "/**\n * Kurse je Aktie im Freebie „Aktie“, erzeugt von `scripts/top100-kurse.py` (nicht von Hand ändern).\n"
        " * Der Kursbot erneuert die Datei jede Nacht (`.github/workflows/kurse.yml`).\n"
        " * Quelle: Yahoo Finance, Tagesschlusskurse der letzten 12 Monate in Euro, umgerechnet mit Yahoo-Tageswechselkursen.\n"
        " * `hoch`: Abstand des letzten Schlusskurses (`bis`) zum höchsten Schlusskurs der 12 Monate (`hochAm`), in Prozent.\n"
        " * `woche`: Veränderung zum Schlusskurs sieben Kalendertage vor `bis`. `linie`: jeder fünfte Schlusskurs; `wocheLinie`: die Schlusskurse der 7 Tage.\n"
        " * `KURS_STAND` ist der Tag, den die meisten Kurse als `bis` tragen. Fällt eine Aktie aus, behält sie ihren letzten Wert mit altem `bis`.\n */\n"
    )
    # Eine Aktie je Zeile, damit der tägliche Commit lesbar bleibt.
    zeilen = ",\n".join(
        json.dumps(t, ensure_ascii=False) + ":" + json.dumps(w, ensure_ascii=False, separators=(",", ":"))
        for t, w in werte.items())
    ts = (kopf
          + "export type AktienKurs = { hoch: number; hochAm: string; woche: number; bis: string; kurs: number; linie: number[]; wocheLinie: number[] };\n\n"
          + f'export const KURS_STAND = "{stand}";\n\n'
          + "export const kurse: Record<string, AktienKurs> = {\n" + zeilen + "\n};\n")
    # Erst daneben schreiben, dann tauschen: Bricht der Lauf ab, steht nie eine halbe Datei da.
    neben = ZIEL.with_suffix(".ts.neu")
    neben.write_text(ts)
    os.replace(neben, ZIEL)
    return stand


def melde(text):
    """Im GitHub-Lauf als rote Zeile in der Übersicht, sonst schlicht im Terminal."""
    print(f"::error title=Aktienkurse::{text}" if os.environ.get("GITHUB_ACTIONS") else f"PROBLEM: {text}")


def main():
    neu, fehler, am_stueck = {}, {}, 0
    for ticker, symbol in SYMBOLE.items():
        if am_stueck >= ABBRUCH_NACH:
            fehler[ticker] = "nicht mehr gefragt"
            continue
        try:
            reihe, waehr = tage(symbol)
        except Exception as e:
            fehler[ticker], am_stueck = str(e), am_stueck + 1
            print(f"{ticker:9} kein Abruf, letzter Wert bleibt: {e}")
            continue
        am_stueck = 0
        try:
            neu[ticker] = werte_aus(euro(reihe, waehr))
        except Exception as e:
            fehler[ticker] = str(e)
            print(f"{ticker:9} nicht verwendbar, letzter Wert bleibt: {e}")
            continue
        w = neu[ticker]
        print(f"{ticker:9} Hoch {w['hoch']:+6.1f} %  Woche {w['woche']:+6.1f} %  bis {w['bis']}")

    heute = datetime.datetime.now(datetime.timezone.utc).date()
    alt = bestand()
    if not neu:
        melde("Die Kursquelle hat für keine Aktie geantwortet. Die Datei bleibt unverändert.")
        return 1
    werte = zusammen(alt, neu)
    stand = schreibe(werte) if werte != alt else "wie bisher"
    unter = sum(1 for w in werte.values() if w["hoch"] < 0)
    minus = sum(1 for w in werte.values() if w["woche"] < 0)
    print(f"\n{len(werte)} Aktien, {len(neu)} frisch, {unter} unter Jahreshoch, {minus} in der Woche im Minus, Stand {stand}")
    saetze = befund(werte, fehler, heute)
    for satz in saetze:
        melde(satz)
    return 1 if saetze else 0


def selbsttest():
    """Rechenregel und Ausfälle ohne Netz."""
    global ZIEL, tage
    import tempfile
    d0 = datetime.date(2026, 11, 2)
    handel = [d0 + datetime.timedelta(days=i) for i in range(59)]
    besonders = {"2026-12-22": 160.0, "2026-12-23": 200.0, "2026-12-30": 180.0}
    reihe = [(d.isoformat(), besonders.get(d.isoformat(), 100.0)) for d in handel if d.weekday() < 5]
    # Letzter Tag Mittwoch 30.12.: verglichen wird mit Mittwoch 23.12., nicht mit einem Tag davor oder danach.
    w = werte_aus(reihe)
    assert (w["woche"], w["bis"], w["hoch"], w["hochAm"]) == (-10.0, "2026-12-30", -10.0, "2026-12-23"), w
    assert w["wocheLinie"][0] == 200.0 and w["wocheLinie"][-1] == 180.0
    # War vor sieben Tagen Feiertag, zählt der letzte Schlusskurs davor.
    assert werte_aus([x for x in reihe if x[0] != "2026-12-23"])["woche"] == 12.5
    for schlecht in (reihe[:10], reihe[:-1] + [("2026-12-30", 20.0)]):
        try:
            werte_aus(schlecht)
        except ValueError:
            continue
        raise SystemExit("schlechte Reihe ging durch")
    assert str(werte_aus([(d, 100.0) for d, _ in reihe])["woche"]) == "0.0"

    echt_tage, echt_ziel, echt_sleep = tage, ZIEL, time.sleep
    time.sleep = lambda _: None
    try:
        with tempfile.TemporaryDirectory() as ordner:
            ZIEL = pathlib.Path(ordner) / "top100Kurse.ts"
            heute = datetime.datetime.now(datetime.timezone.utc).date()
            frisch = [((heute - datetime.timedelta(days=60 - i)).isoformat(), 100.0 + i) for i in range(60)]
            tage = lambda s, rng="1y": (frisch, "EUR")
            assert main() == 0 and len(bestand()) == len(SYMBOLE)
            voll = ZIEL.read_text()

            def aus(symbole):
                def f(s, rng="1y"):
                    if s in symbole:
                        raise RuntimeError("aus")
                    return frisch[:-1] + [(frisch[-1][0], 150.0)], "EUR"
                return f

            # Eine Aktie fällt aus: ihr alter Wert bleibt, die anderen sind neu, der Lauf ist grün.
            tage = aus({"NVDA"})
            assert main() == 0
            assert bestand()["NVDA"]["kurs"] == 159.0 and bestand()["AAPL"]["kurs"] == 150.0
            # Alles fällt aus: Datei unverändert, der Lauf meldet sich.
            ZIEL.write_text(voll)
            tage = aus(set(SYMBOLE.values()))
            assert main() == 1 and ZIEL.read_text() == voll
            # Viele fallen aus: geschrieben wird, gemeldet auch.
            tage = aus(set(list(SYMBOLE.values())[::5]))
            assert main() == 1 and bestand()["AMD"]["kurs"] == 150.0
            # Ein Wert bleibt zu lange stehen: gemeldet.
            alt = dict(bestand()["NVDA"], bis=(heute - datetime.timedelta(days=ALT_TAGE + 1)).isoformat())
            assert befund({**bestand(), "NVDA": alt}, {}, heute)
    finally:
        tage, ZIEL, time.sleep = echt_tage, echt_ziel, echt_sleep
    print("\nSelbsttest grün")
    return 0


if __name__ == "__main__":
    sys.exit(selbsttest() if "--test" in sys.argv else main())
