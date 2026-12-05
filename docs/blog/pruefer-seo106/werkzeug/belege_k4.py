"""K-Korr4 (Prüfung 5, M2): Prüftexte und Begleitdateien für ALLE sichtbaren Sätze der Nacht SEO106 (gegen 5921b16).

Ablauf: python3 neu.py <repo> <neu.json>  (Basis 5921b16), dann  python3 belege_k4.py <neu.json>.
Je Datei mit Treffern: <slug>.txt = jeder neue oder geänderte sichtbare Satz, <slug>.txt.belege.md = eine Belegzeile je Treffer.
Beleg in dieser Reihenfolge: Zeile, die schon in derselben Begleitdatei steht (frühere Runden), Eintrag in belege_bau.SEITEN,
gleiche Kennung in einer anderen Begleitdatei unter docs/ (derselbe Satz), Nachtrag unten. Kein Beleg wird erfunden: der
Nachtrag nennt nur vorhandene Quellen (Hourani-Transkripte und -Positionen mit Folge und Zeit, Vault-Belegdateien,
Anbieter-Dokumente in den Daten, Elias' Wortlaut in raw/).
"""
import json
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import belege_bau as bb  # noqa: E402
from belege_bau import (  # noqa: E402
    AKTIEN, AT_DATEN, BLG, D, DEPOT_DATEN, E07, E13, ETF_NAME, GIRO_DATEN, KEINE_BAU, KK_MEIN, KK_ZINS, LEASING, METALL,
    NISAB_JAHR, NISAB_WERT, R, RATENKAUF, RECHNER, SCREENER, T, TR, TRADING, VIERTEL, ZAKAT_PFLICHT, ZINS_0, kopf, P, MURABAHA,
)
from altbelege import ALT  # noqa: E402
import halal_aussagen as ha  # noqa: E402

E01 = T + "01_was-ist-gharar-die-islamische-sicht-auf-risiko-vertr-ge-gl-cksspiele.srt"
E04 = T + "04_clip-die-weisheit-des-islamisches-erbrechts.srt"
E06 = T + "06_clip-die-richtige-verteilung-deiner-zakat-einfach-erklaert.srt"
RAW = "~/Desktop/0_ABLAGE/AgenticOS/AgenticOS/raw/"

# Wiederkehrende Belege, nur aus vorhandenen Quellen
CTA_ELIAS = (RAW + "2026-11-02-elias-seo28-feedback-halal-etf-wie-frontal.md, Elias' freigegebener Aufruf „das beste Depot, um als Muslim langfristig ein gutes "
             "Portfolio aufzubauen“ (Regelbuch seo-und-blog, Gilt „CTA-Text“); Halal und ohne Zinsen je Depot: " + DEPOT_DATEN)
GESCHAEFT = (R + "/src/data/geschaeftskontoVergleich.ts, Feld zinsfreiAbStart je Tarif mit Anbieter-Quelle (beleg(), Z. 73 bis 76) (Zahl „ohne Zinsen nutzbar“ aus den Daten, "
             "wie im Test vergleichDepotKopf); Satz nennt nur, was die Daten zählen, " + D)
KRYPTO = (R + "/src/data/kryptoVergleich.ts, Kriterium zinsfreiAbStart (Z. 11: „Guthaben und Coins bleiben ab Eröffnung ohne Zins, Earn oder Lending“) und quellen.zinsfreiesModell je Angebot vom Anbieter oder aus dem Finanzfluss-Vergleich (Zahl „ohne Zinsen nutzbar“ aus den Daten); „für Muslime“ "
          "bleibt hier nach titel.tsv (Halal darf bei Krypto nicht in Title und Meta), " + D)
MAYSIR = (E01 + ", Ep. 01 00:02:23 „Glücksspiel, von der Definition her, haben wir, Allah subhanahu wa ta'ala benutzt "
          "das Wort al-Maisir,“ (dazu " + P + "maisir-gluecksspiel.md); Name des Beitrags /blog/maysir, kein neues Urteil, " + D)
GHARAR = (E01 + ", Ep. 01 00:00:05 „Die Definition von Raral ist, dass man sagt, Raral bestimmt eine oder ist eine Komponente in "
          "einem Transaktionsvertrag,“ (Raral = Whisper-Schreibung für Gharar, dazu " + P + "gharar.md); Linktext auf den Beitrag /blog/gharar ohne eigene Aussage, " + D)
ERBE = (E04 + ", Ep. 04 00:00:15 „wenn wir uns jetzt die Ayat anschauen, wo Allah subhanahu wa ta'ala das Erbe erklärt,“ (dazu " + P + "erbrecht.md); "
        "Name des Beitrags /blog/erbe ohne eigene Aussage, " + D)
NISAB_GRENZE = (E07 + ", Ep. 07 00:00:00 „Das heißt, wir haben die Finanzmittel, also Geld, Währungen, Gold und Silber.“ und 00:00:04 „Und der Gesamtwert "
                "dieser muss eine bestimmte Schwelle erreichen.“; 00:05:13 „und ein Mondjahr vergeht, dann ist die Zakat Pflicht.“ (" + BLG +
                "zakat.md Nr. 7 und 14), " + D)
RECHTSSCHULEN = (E07 + ", Ep. 07 00:01:25 „Jetzt gibt es unter den Rechtsschulen tatsächlich nur die Hanbalitische Rechtsschule sagt, dass man sich nach dem "
                 "Silber Nisab richtet und die anderen drei Rechtsschulen sagen, wir richten uns nach dem Gold Nisab.“, " + D)
ZAKAT_FALSCH = (E06 + ", Ep. 06 00:08:30 „Und wenn das nicht da angekommen ist und nicht rechtmäßig war,“ und 00:08:33 „dann hast du deine \"Zakar\" nicht "
                "gezahlt, islamisch gesehen.“ (" + BLG + "zakat.md Nr. 28); der Halbsatz „müsste noch einmal gegeben werden“ ist in K-Korr4 gestrichen, " + D)
KT_SELBST = (E13 + ", Ep. 13 00:04:47 bis 00:04:57 „Und ist tatsächlich auch die einzige Bank,“ „die sich islamisch labelt mit einer Vollbanklizenz.“; "
             "Satz nennt die Selbstbezeichnung, kein Urteil, " + D)
HOURANI_BAU = (KEINE_BAU[:-12] + "; der Satz nennt einen Gelehrten (K-Korr4, Prüfung 5 H5), " + D)
BAU_EINER = (P + "immobilienfinanzierung.md, ilmCast Ep. 22 00:14:20 „So jetzt aus islamischer Sicht ist das ganz klar haram.“ und 00:14:43 „es gibt gar keinen "
             "Zweifel daran, dass diese Immobilienfinanzierung haram ist.“; der Satz nennt einen Gelehrten (K-Korr4, Prüfung 5 H5), " + D)
DEBIT = (KK_MEIN[:-12] + "; Debitkarte: " + P + "kreditkarte-debitkarte.md, Ep. 13 00:47:43 „Und ist im Rahmen, wie gesagt, in dem Urteilsrahmen des Kontos "
         "selbst, okay?“ und 00:45:50 „Das heißt, du kannst mit dieser Debitkarte nur so viel Geld ausgeben, wie auf deinem“ „Konto wirklich ist.“, " + D)
KREDITRECHNER = (R + "/src/lib/rechner.ts, kreditKosten(): rechnet die Zinskosten eines Kredits aus, Name und Beschreibung des Werkzeugs ohne Urteil; warum ein "
                 "Kredit mit Zins ein Problem ist: " + ZINS_0)
SPARPLAN = (R + "/src/data/brokerVergleich.ts, Feld werte.etfSparplanKosten je Depot (0 € auf /vergleich/etf-sparplan) und quellen.zinsfreiAbStart vom "
            "Anbieter; Halal-ETFs je Depot aus src/data/anlagenKaufbar.ts; Shariah-Prüfung je ETF wie " + ETF_NAME)


# Beleg der K-Korr3-Zeile S-a3f25b05 (kt-bank-alternative), wörtlich übernommen; die Kennung hat sich durch die Satzgrenze aus dem Quelltext geändert.
KT_GIRO = ("https://www.kt-bank.de/privatkunden/konten-karten/girokonto/, Abschnitt „Die Vorteile im Überblick“: „Kostenlos bedeutet bei uns kostenlos – keine "
           "Gebühren, keine Zinsen, kein Dispositionskredit.“ und „Ihr GiroKonto kostet 0 € – ohne Dispo und ohne Überziehungszinsen.“ (per curl gelesen); "
           "Kontoführung auch Entgeltinformation KT GiroKonto vom 23.06.2026 „0,00 EUR“ (" + BLG + "kt-bank-erfahrungen.md Nr. 15 und 16), 2026-12-05")


# B3 (Prüfung 8, 05.12.2026): Belege der Sätze, die M2 (Trade Republic Alternative), S1 (Text in Bedingungen), S4, S5, S6 und S7 neu bringen.
# Nur Quellen, die schon in den Daten oder im Werkzeug stehen; je Satz der Anbieter-Beleg, kein neues Urteil.
B3_D = "2026-12-05"
TR_ZINSSEITE = ("https://traderepublic.com/de-de/zinsen, FAQ „Bekomme ich Zinsen?“: „Aktiviere die Zinsfunktion in der App und erhalte Zinsen auf dein "
                "gesamtes Cash.“; FAQ „Kann ich die Zinsen deaktivieren?“: „Ja, du kannst die Zinsen in der App deaktivieren, indem du zum Tab „Cash“ > Kachel "
                "„Zinsen“ > „Verwalten“ > „Deaktivieren“ navigierst. Wenn du sie deaktivierst, erhältst du auf nicht investiertes Cash keine Zinsen mehr.“ "
                "(Seiteninhalt per curl am 30.11.2026 gelesen, wie S-7b219cca; quellen.zinsfreiAbStart von Trade Republic in src/data/brokerVergleich.ts, "
                "Hinweis „Zinsen laufen nicht ohne eigene Aktivierung“), " + B3_D)
ALT_ZINS = (R + "/src/data/brokerVergleich.ts, quellen.zinsfreiAbStart der sechs Depots vor Trade Republic mit Anbieter-Beleg, die Sätze je Depot aus "
            "src/data/zinsHinweise.ts: S Broker https://www.sbroker.de/handel/preisuebersicht „Euro-Guthaben (variabel) Verrechnungskonto S Broker AG & Co. KG "
            "0,00 % p.a.“ und KontoPlus nur auf eigenen Auftrag (19.09.2026); Smartbroker+ https://www.smartbrokerplus.de/de-de/konditionen/ Zinsen nur „auf das "
            "Guthaben auf einem separat zu eröffnendem Zinskonto“ (20.09.2026); flatex https://konto.flatex.de/formularcenter_bank/public/1300100.pdf „Guthabenzins "
            "0,00 % p. a.“ und Wertpapierkredit „Ablehnung: … teilen Sie uns dies bitte in Textform mit.“ (20.09. und 12.10.2026); Traders Place "
            "https://tradersplace.de/konditionen/deine-konditionen „EUR-Verrechnungskonto Guthabenzinssatz 0% p.a.“, Zinskonto eigens zu eröffnen (19.09.2026); "
            "Trading 212 https://www.trading212.com/de/interest-on-cash „Wenn du Zinsen aktivierst, halten wir dein Guthaben bei unseren Partnerbanken und in "
            "qualifizierten Geldmarktfonds. Andernfalls halten wir es ausschließlich bei unseren Partnerbanken.“ (24.09.2026); Scalable Capital "
            "https://de.scalable.capital/zinsuebersicht „Verrechnungskonten 0 % p.a.“, Tagesgeld eigenes Produkt (28.09.2026, Kundenservice Ticket 03158853), " + B3_D)
ETF_JE_DEPOT = (R + "/src/data/anlagenKaufbar.ts, ANLAGEN_KAUFBAR je Depot mit Einzelbeleg je ISIN (quellen.halalEtfsFonds in src/data/brokerVergleich.ts, "
                "„Nicht im Angebot: …“ je Depot); Trade Republic https://assets.traderepublic.com/assets/files/DE/Instrument_Universe_DE_de.pdf (Stand 15.09.2026); "
                "Name der Anlageart wie " + ETF_NAME[:-12] + ", " + B3_D)
MAYSIR_WETTEN = (E01 + ", Ep. 01 00:06:44 „Und ich meine, wenn wir heutzutage über Glücksspiel reden, dann reden wir eher über Spielotheken und Wetten und "
                 "Lotterie und so solche Sachen.“ und 00:02:23 „Glücksspiel, von der Definition her, haben wir, Allah subhanahu wa ta'ala benutzt das Wort "
                 "al-Maisir,“ (dazu " + P + "maisir-gluecksspiel.md, Abschnitt „Heutige Erscheinungsformen“); Fall „Lotto, Sportwetten, Casino“ auf /blog/maysir, " + B3_D)

B3 = {
    "S-41ec32b4": lambda d: kopf("„Am besten für“ je Depot", d, ETF_JE_DEPOT),
    "S-ff68b560": lambda d: kopf("Merkmal je Depot (flatex-Auflage)", d, ETF_JE_DEPOT),
    "S-070bc0f4": lambda d: ETF_JE_DEPOT,
    "S-e994e029": lambda d: ETF_JE_DEPOT,
    "S-54d400bf": lambda d: ETF_JE_DEPOT,
    "S-83d97f48": lambda d: ETF_JE_DEPOT,
    "S-2dabd23e": lambda d: ETF_JE_DEPOT,
    "S-c4861c95": lambda d: ALT_ZINS,
    "S-951c0198": lambda d: ALT_ZINS,
    "S-39f2b764": lambda d: ALT_ZINS,
    "S-ce0e0d11": lambda d: TR_ZINSSEITE,
    "S-7b4758a5": lambda d: kopf("Hinführung zum Link auf die Zinsseite von Trade Republic (zweiter Zweig, wenn die Daten den ersten nicht tragen)", d, TR_ZINSSEITE),
    "S-f3a1572d": lambda d: kopf("Linktext zum Depot-Vergleich, Namen aus depotReihe", d, DEPOT_DATEN),
    "S-1641ce76": lambda d: kopf("Kurzbeschreibung des Beitrags Trade Republic halal", d, TR_ZINSSEITE),
    "S-9f326472": lambda d: kopf("Kurzbeschreibung des Beitrags Trade Republic halal", d, ETF_JE_DEPOT[:-12] + "; Zinsen je Depot: " + ALT_ZINS),
    "S-095db24c": lambda d: kopf("Linktext und Kurzbeschreibung des Beitrags /blog/maysir", d, MAYSIR_WETTEN),
    "S-b23f288f": lambda d: kopf("Überschrift der Karten-Reihe (drei Wege ohne Bank, zwei über die Bank)", d,
                                  ZINS_0[:-12] + "; Ratenkauf beim Händler: " + RATENKAUF[:-12] + "; Murabaha nur mit echtem Kauf: " + MURABAHA),
    "S-cfd213e8": lambda d: kopf("Linktext zum Beitrag Auto finanzieren ohne Zinsen", d, RATENKAUF),
}


def nachtrag(datei, k, satz):
    """Beleg für Kennungen ohne frühere Belegzeile. Rückgabe ohne „Beleg: “ oder None."""
    if k in B3:
        return B3[k](datei)
    s = satz
    if s in ("Halal Depot Vergleich", "Halal Depot Vergleich 2026", "Halal Depot") or "Depots dafür zeigt der Halal Depot Vergleich" in s:
        return kopf("Linktext, Name oder Überschrift des Depot-Vergleichs", datei, DEPOT_DATEN if "Konten" not in s else DEPOT_DATEN[:-12] + "; Konten: " + GIRO_DATEN)
    if s in ("Halal Girokonto Vergleich", "Halal Girokonto Vergleich 2026", "Halal Girokonto"):
        return kopf("Linktext, Name oder Überschrift des Girokonto-Vergleichs", datei, GIRO_DATEN)
    if s.startswith("Das beste Depot, um als Muslim"):
        return CTA_ELIAS
    if s.startswith("Konten ohne Zins") or s.startswith("Ohne Dispo geht es") or s == "Girokonten ohne Zinsfalle im Vergleich":
        return kopf("Linktext oder Hinführung zum Girokonto-Vergleich", datei, GIRO_DATEN + ("; Sparplan: " + SPARPLAN if "Sparplan" in s else ""))
    if s.startswith("Die meisten davon stehen in meinen Vergleichen"):
        return kopf("Linktexte zu vier Vergleichen", datei, DEPOT_DATEN[:-12] + "; Konten: " + GIRO_DATEN)
    if s.startswith("ETF Sparplan Vergleich 2026 in Österreich"):
        return kopf("Meta des ETF-Sparplan-Vergleichs Österreich", datei, AT_DATEN)
    if "Sparpl" in s or s.startswith("Jeden Monat automatisch in Halal-ETFs") or s.startswith("ETF Sparplan Vergleich 2026:") or s.startswith("In vier Schritten ohne Zinsen"):
        return kopf("Linktext, Kurzbeschreibung oder Meta zum ETF-Sparplan-Vergleich", datei, SPARPLAN)
    if s.startswith("Krypto Börsen Vergleich 2026 für Muslime"):
        return kopf("Meta des Krypto-Vergleichs", datei, KRYPTO)
    if s.startswith("Halal Depot Vergleich 2026:") or s.startswith("Finde dein Depot für Halal-ETFs"):
        return kopf("Meta des Depot-Vergleichs", datei, DEPOT_DATEN)
    if s.startswith("Halal Girokonto Vergleich 2026:") or s.startswith("Sieh sieben Bankkonten") or s.startswith("Dazu siehst du, welche Konten"):
        return kopf("Meta oder Kurzbeschreibung zu Konten ohne Zinsen", datei, GIRO_DATEN)
    if s.startswith("Geschäftskonto Vergleich 2026:"):
        return kopf("Meta des Geschäftskonto-Vergleichs", datei, GESCHAEFT)
    if s.startswith("Halal Aktien prüfen"):
        return kopf("Meta des Vergleichs der Prüf-Apps", datei, SCREENER)
    if s.startswith("Halal investieren: so fängst du an") or s.startswith("Sieh in vier Schritten"):
        return kopf("Linktext oder Kurzbeschreibung zum Beitrag Halal investieren", datei, DEPOT_DATEN[:-12] + "; Halal ETF: " + ETF_NAME)
    if s == "Glücksspiel im Islam: Maysir":
        return MAYSIR
    if s.startswith("Was Unsicherheit in einem Vertrag bedeutet"):
        return GHARAR
    if s == "Islamisches Erbrecht":
        return ERBE
    if "Ist Leasing haram?" in s:
        return kopf("Linktext zum Beitrag Ist Leasing haram?", datei, LEASING)
    if s.startswith("Fast immer ja, wegen einer Klausel"):
        return LEASING
    if "Ist Trading haram?" in s:
        return kopf("Linktext zum Beitrag Ist Trading haram?", datei, TRADING)
    if "Trade Republic Zinsen deaktivieren" in s:
        return kopf("Linktext zum Beitrag Trade Republic halal", datei, TR)
    if s.startswith("Zur Liste der besten Halal ETFs"):
        return kopf("Sprunglink zur Liste der Halal ETFs", datei, ETF_NAME)
    if s.startswith("Bankkredit und 0 %"):
        return ZINS_0[:-12] + "; Ratenkauf beim Händler: " + RATENKAUF
    if s.startswith("Gelehrte haben dazu zwei Meinungen"):
        return DEBIT
    if s.startswith("Nein, wenn das Geschäft der Firma halal ist"):
        return AKTIEN[:-12] + "; Halal ETF: " + ETF_NAME
    if s.startswith("Kreditkostenrechner 2026") or "Kreditkostenrechner aus" in s:
        return KREDITRECHNER
    if s.startswith("Die KT Bank ist die einzige Bank in Deutschland mit Vollbanklizenz"):
        return KT_SELBST
    if s.startswith("Sheikh Ibrahim Hourani sagt offen"):
        return HOURANI_BAU
    if s.startswith("Den hält Sheikh Ibrahim"):
        return BAU_EINER
    if s.startswith("Beim Konto der KT Bank gibt es laut Bank keine Zinsen"):
        return KT_GIRO
    if s.startswith("Was die KT Bank kostet"):
        return kopf("Hinführung zum Beitrag Bankkonten für Muslime", datei, GIRO_DATEN + "; KT Bank: " + KT_GIRO)
    # Zakat Rechner und Nisab
    if s == "An wen darf ich die Zakat geben?" or s.startswith("Falsch verteilte Zakat"):
        return ZAKAT_FALSCH if s.startswith("Falsch") else kopf("Frage über der Antwort", datei, ZAKAT_FALSCH)
    if s == "Aktuelle Nisab-Werte" or s.startswith("Mit aktuellen Nisab-Werten"):
        return kopf("Überschrift oder Zusatz zum Nisab-Kasten", datei, NISAB_WERT)
    if s.startswith("Der Nisab ist die Grenze") or s.startswith("Verglichen wird die Grenze") or s.startswith("Liegst du darunter"):
        return NISAB_GRENZE
    if s.startswith("Drei der vier großen Rechtsschulen"):
        return RECHTSSCHULEN
    if s == "Wer zahlt Zakat":
        return kopf("Überschrift", datei, ZAKAT_PFLICHT)
    if s.startswith("Ab welchem Vermögen Zakat fällig wird") or "die Grenze erklärt Nisab" in s:
        return kopf("Linktext zum Beitrag Nisab", datei, NISAB_JAHR)
    if s.startswith("Mehr zu Gold steht in Halal Gold kaufen"):
        return kopf("Linktexte zu Beitrag und Vergleich", datei, METALL)
    if "Zakat auf Aktien" in s or s.startswith("Rechne aus, was dein Depot an Zakat kostet") or s.startswith("Wie du Gold und Depot zusammen rechnest"):
        return kopf("Linktext oder Kurzbeschreibung zum Beitrag Zakat auf Aktien, ETF und Krypto", datei, VIERTEL)
    if "Zakat Rechner" in s or s.startswith("Berechne deine Zakat") or s.startswith("Kostenloser Zakat Rechner"):
        return kopf("Name, Title, Meta oder Verweis auf den Zakat Rechner", datei, RECHNER)
    return None


def slug_fuer(datei):
    if datei in bb.SEITEN:
        return bb.SEITEN[datei][0]
    fest = {
        "src/pages/blog/BestesBankkontoFuerMuslime.tsx": "bestes-bankkonto-fuer-muslime",
        "src/pages/blog/KtBankAlternative.tsx": "kt-bank-alternative",
        "src/pages/blog/kontoAlternative.tsx": "konto-alternative-vorlage",
        "src/components/site/SiteFooter.tsx": "fuss",
        "src/components/site/navData.ts": "menue",
        "src/components/vergleich/GeschaeftsRatgeber.tsx": "vergleich-geschaeftskonto-ratgeber",
        "src/components/vergleich/WeitereVergleiche.tsx": "weitere-vergleiche",
        "src/components/vorlagen/ampelTeile.tsx": "ampel-vorlage",
        "src/data/ankertexte.ts": "ankertexte",
        "src/data/anlageSeo.ts": "anlage-seo",
        "src/data/dokumente.ts": "dokumente",
        "src/pages/Index.tsx": "startseite",
        "src/pages/Vergleiche.tsx": "vergleiche",
        "src/pages/Deals.tsx": "deals",
        "src/pages/halal-anlagen/AnlageDetail.tsx": "anlage-detail",
    }
    if datei in fest:
        return fest[datei]
    name = os.path.splitext(os.path.basename(datei))[0]
    return re.sub(r"(?<!^)(?=[A-Z])", "-", name).lower()


FREMD_KOPF = re.compile(r"^" + re.escape(R) + r"/((?:src|public)/[^,]+), .*? ohne eigene Aussage; die Antwort trägt (.*)$", re.S)


def eigene(datei, k, b):
    """K-Korr4 Runde 5 (Prüfung 6, S2, H1, H2): eine übernommene Zeile nennt als Stelle die eigene Seite, nicht die Seite, aus der sie kopiert ist."""
    b = b.replace("00:18:13 CFDs „Das heißt, es ist eine Spekulation", "00:18:27 (CFDs ab 00:18:13) „Das heißt, es ist eine Spekulation")
    if k == "S-2038bb04" and datei != "src/data/screenerVergleich.ts":
        return kopf("Name des Zakat Rechners", datei, RECHNER)
    m = FREMD_KOPF.match(b)
    if m and m.group(1) != datei:
        return kopf("Linktext, Titel oder Name", datei, m.group(2))
    return b


def vorhandene(pfad):
    if not os.path.exists(pfad):
        return {}
    return {k: b.strip() for k, b in ha.KENNUNG_BELEG.findall(open(pfad, encoding="utf-8").read())}


if __name__ == "__main__":
    neu = json.load(open(sys.argv[1]))
    fehlt, zahl, nach, gelesen = [], 0, 0, []
    for datei, e in neu.items():
        if not e["treffer"]:
            continue
        slug = slug_fuer(datei)
        txt = os.path.join(bb.ZIEL, slug + ".txt")
        bel_pfad = txt + ".belege.md"
        alt_hier = vorhandene(bel_pfad)
        seite = bb.SEITEN.get(datei, (None, {}))[1]
        kennungen_text = {ha.kennung(s) for s in e["neu"]}
        zeilen = ["# Belege zu %s (SEO106 K-Korr4, 05.12.2026)" % slug, "",
                  "Begleitdatei nach fundament/grundlage/HALAL_PRUEFZEILE.md. Text: %s.txt = jeder sichtbare Satz aus %s, der in der ganzen Nacht SEO106 "
                  "(Commits ecf87cb6 bis 1494af89, Basis 5921b16) und in K-Korr4 neu ist oder sich geändert hat, im Stand nach K-Korr4 (aus dem Quelltext "
                  "gezogen, weil ein Build nicht erlaubt war; Werte in geschweiften Klammern oder „…“ füllt die Seite zur Laufzeit). Eine Zeile je Kennung. "
                  "Überschriften, Titel und Linktexte tragen den Beleg der Antwort, auf die sie zeigen." % (slug, datei), ""]
        gesetzt = set()
        for s in e["treffer"]:
            k = ha.kennung(s)
            if k in gesetzt:
                continue
            if k in alt_hier:
                b = alt_hier[k][len("Beleg:"):].strip()
            elif k in seite:
                b = seite[k]
            elif k in ALT:
                b = bb.alt(k)
            else:
                b = nachtrag(datei, k, s)
                if b:
                    nach += 1
            if not b:
                fehlt.append((datei, k, s))
                continue
            b = eigene(datei, k, b)
            zeilen.append("%s: Beleg: %s" % (k, b))
            gesetzt.add(k)
            zahl += 1
        # frühere Zusatzzeilen (z. B. K-Korr3 für Sätze ohne Wort der Liste), solange der Satz noch im Text steht
        for k, b in alt_hier.items():
            if k not in gesetzt and k in kennungen_text:
                zeilen.append("%s: %s" % (k, b))
                gesetzt.add(k)
        open(txt, "w", encoding="utf-8").write("\n".join(e["neu"]) + "\n")
        open(bel_pfad, "w", encoding="utf-8").write("\n".join(zeilen) + "\n")
        gelesen.append(slug)
    print("Paare:", len(gelesen), "Belegzeilen:", zahl, "davon Nachtrag K-Korr4:", nach)
    print("ohne Beleg:", len(fehlt))
    for f in fehlt:
        print("  ", f)
