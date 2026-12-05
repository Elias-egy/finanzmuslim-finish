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


# B4a (SEO106, 05.12.2026): Bank-Seite /blog/islamische-bank-deutschland und KT-Bank-Seite /blog/kt-bank-halal. Belege nur aus den Seiten der Bank
# (per curl gelesen am 05.12.2026, Wortlaut wie in beitragsplan/belege/kt-bank-erfahrungen.md und islamische-bank.md) und aus den Quellen der
# Vergleichsdaten je Konto (src/data/girokontoVergleich.ts, quellen.zinsfreiAbStart und keinDispoAbStart). Kein Gelehrter, kein neues Urteil.
B4_D = "2026-12-05"
KT_ISLAMIC = ("https://www.kt-bank.de/ueber-uns/islamic-banking/, Einleitung „die KT Bank ist die erste Bank in Deutschland, die Finanzprodukte und "
              "Dienstleistungen nach den Prinzipien des wertebewussten und transparenten islamischen Bankwesens anbietet.“; Grundsätze „konsequenter Verzicht "
              "auf verzinslichen Geldverleih (auf Arabisch „Riba“)“; „Durch die Unterlegung jeder Transaktion mit einem Gut fördert die KT Bank die "
              "Realwirtschaft.“; „Die KT Bank ist als zeitgemäße islamische Bank offen für alle Kunden, … unabhängig von Nationalität oder "
              "Religionszugehörigkeit.“; „Die Muttergesellschaft der KT Bank AG und der Kuveyt Türk Beteiligungsbank, das Kuwait Finance House, ist seit 1977 "
              "im Markt.“ (Selbstaussage der Bank, kein Halal-Urteil; per curl gelesen; " + BLG + "islamische-bank.md Nr. 35, 37, 40), " + B4_D)
KT_KARTE = ("https://www.kt-bank.de/kundenservice/faq/mastercard/, FAQ: „Da die KT Bank ein zinsfreies Bankwesen pflegt, können Sie mit der Mastercard nur "
            "über das Guthaben verfügen, das sich auf Ihrem Girokonto befindet.“ und „Ja, für die Mastercard der KT Bank wird eine jährliche Gebühr von 30 Euro "
            "erhoben.“ (per curl gelesen; " + BLG + "kt-bank-erfahrungen.md Nr. 22 und 23), " + B4_D)
KT_FAQ = ("https://www.kt-bank.de/kundenservice/faq/girokonto/, FAQ: „Ja, das KT Girokonto kann kostenfrei und ohne die Notwendigkeit eines "
          "Mindestgeldeingangs als Zweitkonto genutzt werden.“ und „Zurzeit können Sie Geld auf Ihr KT Girokonto ausschließlich per Überweisung von einem "
          "anderen Konto einzahlen.“ (per curl gelesen; " + BLG + "kt-bank-erfahrungen.md Nr. 20 und 21), " + B4_D)
KT_ORT = ("https://www.kt-bank.de/impressum/, Anschrift „Platz der Einheit 2“ „60327 Frankfurt am Main“, zuständige Aufsichtsbehörden „Europäische "
          "Zentralbank“ und „Bundesanstalt für Finanzdienstleistungsaufsicht“ (" + BLG + "kt-bank-erfahrungen.md Nr. 1 und 2); Name „islamische Bank“: "
          "Selbstaussage auf https://www.kt-bank.de/ueber-uns/islamic-banking/ „zeitgemäße islamische Bank“, " + B4_D)
KONTEN_DATEN = (R + "/src/data/girokontoVergleich.ts, Werte zinsfreiAbStart und keinDispoAbStart „gut“ mit quellen je Konto vom Anbieter: Norisbank "
                "Preis- und Leistungsverzeichnis https://www.norisbank.de/dam/norisbank/de/shared/pdf/Preis_und_Leistungsverzeichnis.pdf (Top-Girokonto ohne "
                "Guthabenzins, Zinsen nur auf dem Top-Zinskonto; Dispo „Auf Antrag und nach Prüfung der Bonität“); BBBank https://www.bbbank.de/services/"
                "preise-und-konditionen.html „BetterSmart Konto ./.“; Consorsbank „Guthaben auf dem Girokonto werden aktuell nicht verzinst.“; Trade Republic "
                "https://traderepublic.com/de-de/zinsen „Aktiviere Zinsen in der App“ (Zinsen nur nach eigenem Einschalten) und Entgeltinformation "
                "„Eingeräumte Kontoüberziehung: Dienst nicht verfügbar“; DKB https://dok.dkb.de/pdf/plv_pk_konten.pdf „0,00% p. a.“; Revolut "
                "https://www.revolut.com/de-DE/legal/terms/ „Wir zahlen keine Zinsen auf die Einlagen auf deinem Girokonto.“ und „Wir bieten derzeit keinen "
                "Überziehungsdienst in DE an.“; KT Bank https://www.kt-bank.de/privatkunden/konten-karten/girokonto/ „keine Gebühren, keine Zinsen, kein "
                "Dispositionskredit.“; dazu " + BLG + "../entwuerfe/muslimische-bank.md Belege B4 und B51 bis B56, " + B4_D)
N26_Q = ("https://support.n26.com/de-de/app-und-produkte/savings-und-invest/was-ist-das-n26-tagesgeldkonto-de-iban, N26-Hilfe zum Tagesgeldkonto: Zinsen "
         "gibt es nur dort, eröffnet wird es nach dem Bankkonto eigens (" + R + "/src/data/girokontoVergleich.ts, quellen.zinsfreiAbStart von n26-standard, "
         "Stand 23.09.2026); Dispo: „Du kannst einen Dispokredit nur in der mobilen N26-App beantragen.“ (quellen.keinDispoAbStart, Stand 14.09.2026), " + B4_D)
REVOLUT_Q = ("https://www.revolut.com/de-DE/legal/terms/, AGB Abschnitt 2: „Wir zahlen keine Zinsen auf die Einlagen auf deinem Girokonto.“; Dispo "
             "https://help.revolut.com/de-DE/help/credit-products/question-credit-overdraft-availability/ „Wir bieten derzeit keinen Überziehungsdienst in DE "
             "an.“ (" + R + "/src/data/girokontoVergleich.ts, quellen von revolut-standard), " + B4_D)
HASPA_Q = ("https://www.haspa.de/de/home.html, schriftliche Antwort der Hamburger Sparkasse vom 21.09.2026: „Unsere Girokonten haben keine "
           "Guthabenverzinsung.“ und „Zudem wird auch kein Dispositionskredit im Rahmen einer Girokontoeröffnung „automatisch“ eingestellt. … In der Regel "
           "gibt es einen kleinen Überziehungspuffer, den wir jedoch mit einer Überziehungssperre vermeiden können.“ (" + R + "/src/data/girokontoVergleich.ts, "
           "quellen von hamburger-sparkasse-haspajoker), " + B4_D)
KEIN_URTEIL = ("~/.claude/CLAUDE.md, Abschnitt 5 „Halal und haram: nur, was mit Beleg vorliegt, nie ein eigenes Urteil.“ (der Satz sagt, dass kein Urteil "
               "gefällt wird; die Sätze danach tragen die Angaben der Anbieter), " + B4_D)
SCHEMA_TEXT = (R + "/src/pages/blog/HalalEtf.tsx, Schema-Knoten Person (knowsAbout) und Organization (description), wortgleich auf allen Bestenlisten "
               "seit vor der Basis 5921b16, kein Satz des Beitrags, " + B4_D)


# B5 (SEO106, Prüfung 9, 05.12.2026): Sätze, die M1 bis M3 und S1 bis S6 neu bringen. Nur Seiten der Anbieter, per curl am 05.12.2026 gelesen
# (Rohtext im Scratchpad der Sitzung B5), dazu Elias' Wortlaut in raw/. Kein Gelehrter, kein neues Urteil.
B5_D = "2026-12-05"
KT_EINZIGE = ("https://www.kt-bank.de/firmenkunden/konten/geschaeftskonto/, Einleitung (die Adresse /geschaeftskunden/geschaeftskonto/ leitet dorthin): „Als erste und "
              "einzige Bank in Deutschland und in der Eurozone mit islamkonformem Geschäftsmodell unterstützen wir Ihr Unternehmen dort, wo es darauf ankommt“ "
              "(Selbstaussage der Bank, per curl gelesen; derselbe Satz schon am 25.11.2026, docs/blog/pruefer-seo84/geschaeftskonto-fuer-muslime.txt.belege.md "
              "S-aa826d39); Elias, " + RAW + "2026-12-03-elias-seo100-06-alles-base44-stil-weisse-mitte-aufruf-rechts-mehr-aufrufe-titel-bankkonto.md Z. 6: "
              "„Man darf nicht die anderen als islamische Bank bezeichnen. Es gibt nur eine islamische Bank.“ (Aussage über den Markt, kein Halal-Urteil), " + B5_D)
KT_FILIALEN = ("https://www.kt-bank.de/kundenservice/faq/allgemeines/, FAQ: „Aktuell stehen Ihnen unsere Mitarbeiter in unseren Filialen in Mannheim, "
               "Frankfurt, Berlin, Köln und München gerne persönlich zur Verfügung.“ (per curl gelesen; " + BLG + "kt-bank-erfahrungen.md Nr. 6; Daten: "
               + R + "/src/data/vergleichKorrekturenDaten.ts, GIRO_WERTE und GIRO_QUELLEN kt-bank-girokonto filialen), " + B5_D)
KT_MC = ("https://www.kt-bank.de/privatkunden/konten-karten/mastercard/, Abschnitt „Zwei Karten. Eine PIN.“: „Virtuelle Karte“ „0 €“ „kostenlos“ „Ideal für "
         "Online-Einkäufe“, „Physische Karte“ „30 €“ „pro Jahr“ „Kontaktlos bezahlen an der Kasse“; „Mit der physischen Karte heben Sie dreimal im Monat an "
         "jedem Geldautomaten weltweit kostenlos Euro ab. An mehr als 2.500 Euronet-Automaten in Deutschland heben Sie ebenfalls kostenfrei ab.“; Fußnote "
         "„Bargeldabhebungen sind nur bei Abhebungen in Euro bis zu dreimal im Monat gebührenfrei.“; Mastercard-FAQ „Da die KT Bank ein zinsfreies "
         "Bankwesen pflegt, können Sie mit der Mastercard nur über das Guthaben verfügen“ (per curl gelesen; Fremdwährung „3 € + 1,5 %“ und „Mastercard, "
         "2,50€“ im Monat aus " + R + "/src/data/girokontoVergleich.ts, Werte auslandFremdAbheben und debitkarte der KT Bank), " + B5_D)
T212_Q = ("https://helpcentre.trading212.com/hc/de-de/articles/15475153380637-Was-sind-Zinsen-auf-dein-Geldguthaben, Abschnitt „Wie aktiviere ich die "
          "Verzinsung?“: „Melde dich in deinem Konto an.“ „Tippe auf „Zinsen auf Guthaben“ und folge den Anweisungen.“ „Tippe auf die Schaltfläche "
          "„Aktivieren“.“ (per curl gelesen 05.12.2026; Fassung vom 14.09.2026 abgelegt in ~/rebrand/data/vergleiche/belege/trading212/"
          "01-was-sind-zinsen-auf-dein-geldguthaben.txt mit „Was ist, wenn ich keine Zinsen erhalten möchte? Kein Problem. Du kannst die Funktion jederzeit "
          "in deiner App … deaktivieren.“); dazu https://www.trading212.com/de/interest-on-cash „Wenn du Zinsen aktivierst, halten wir dein Guthaben bei "
          "unseren Partnerbanken und in qualifizierten Geldmarktfonds. Andernfalls halten wir es ausschließlich bei unseren Partnerbanken.“ (DEPOT_QUELLEN "
          "in src/data/vergleichKorrekturenDaten.ts, Stand 24.09.2026; die Seite sperrt Abrufe per curl). Verzinsung erst nach eigenem Aktivieren, " + B5_D)
SB_ZINS = ("https://www.smartbrokerplus.de/de-de/konditionen/, Konditionen: Guthabenzinsen nur unter „Zinskonto (Baader)“: „Zinssatz für Guthaben auf dem "
           "Zinskonto 2,25 % p.a.“; Zinskonto-Seite: „auf das Guthaben auf einem separat zu eröffnendem Zinskonto“ (quellen.zinsfreiAbStart in "
           "src/data/brokerVergleich.ts)")


def b5(datei, s):
    """B5 (Prüfung 9): Beleg für einen neuen oder geänderten Satz der Bank-Seite, der KT-Bank-Seite oder der Trade-Republic-Seite, sonst None."""
    def k(art, z):
        return kopf(art, datei, z)
    if s.startswith("Islamische Bank Deutschland: Es gibt nur eine"):
        z = KT_EINZIGE if len(s) < 80 else KT_EINZIGE[:-12] + "; Konten ohne Guthabenzinsen: " + KONTEN_DATEN
        return k("H1, Name oder Meta der Bank-Seite", z) if not s.endswith(".") else z
    if "erste und einzige" in s or s.startswith("Gibt es mehrere islamische Banken") or "keine islamischen Banken" in s:
        z = KT_EINZIGE if "keine islamischen Banken" not in s else KT_EINZIGE[:-12] + "; Konten: " + KONTEN_DATEN
        if "islamische Bank" in s and "erste und einzige in Deutschland" in s:
            z = KT_ISLAMIC[:-12] + "; „erste und einzige“: " + KT_EINZIGE
        return k("Frage über der Antwort", z) if s.endswith("?") else z
    if "Filiale" in s and ("KT Bank" in s or "Mannheim" in s or "Köln" in s or s.startswith("Filialen hat sie")):
        z = KT_FILIALEN if "Frankfurt am Main" not in s else KT_ORT[:-12] + "; Filialen: " + KT_FILIALEN
        return k("Frage über der Antwort", z) if s.endswith("?") else z
    if s.startswith("Gibt es eine islamische Bank in Köln"):
        return k("Frage über der Antwort", KT_FILIALEN)
    if s.startswith("Filialen wie die Sparkasse"):
        return KT_FILIALEN[:-12] + "; BBBank: " + R + "/src/data/girokontoVergleich.ts, bbbank-bettersmart filialen true und bargeldEinzahlen „Kostenlose Bargeldeinzahlungen nur bei BBBank Filialen möglich.“ (Finanzfluss-Vergleich, Stand 14.09.2026), " + B5_D
    if s.startswith("Bargeld zahlst du kostenlos in den Filialen"):
        return (R + "/src/data/girokontoVergleich.ts, bbbank-bettersmart bargeldEinzahlen „Kostenlose Bargeldeinzahlungen nur bei BBBank Filialen möglich.“; KT Bank: "
                + KT_FAQ)
    if "virtuell" in s or "Plastikkarte" in s or "Euronet" in s or "Andere Währungen kosten" in s or s.startswith("Die virtuelle Karte"):
        return KT_MC if s.endswith((".", "€")) or "|" in s else k("Zeile, Spalte oder Stichpunkt zur Karte der KT Bank", KT_MC)
    if s == "KT Bank Geld abheben":
        return k("Überschrift", KT_MC)
    if s in ("KT Bank Einlagensicherung",):
        return k("Überschrift", BLG + "kt-bank-erfahrungen.md Nr. 28, Informationsbogen für den Einleger der KT Bank „100.000 Euro pro Einleger pro Kreditinstitut“, " + B5_D)
    if s == "Das Konto der KT Bank":
        return k("Überschrift", KT_GIRO)
    if s.endswith("normale Konten ohne Guthabenzinsen laut Anbieter") or s.startswith("Ihr Konto nutzt du laut Anbieter ohne Guthabenzinsen"):
        return k("Überschrift der Liste", KONTEN_DATEN) if not s.endswith(".") else KONTEN_DATEN
    if s.startswith("Die 6 normalen Konten stehen in der Reihenfolge") or s.startswith("Die KT Bank steht vorn, weil"):
        return KONTEN_DATEN if s.startswith("Die 6") else ISLAMIC_KONTO_B5
    if s.startswith("Zinsen laufen erst, wenn du sie selbst aktivierst") or s == "Lass sie aus.":
        return T212_Q
    if s.startswith("Bei Smartbroker+ und Trading 212 lässt du die Zinsen aus"):
        return SB_ZINS + "; Trading 212: " + T212_Q
    if s.startswith("Am besten für: alle") and "Sukuk" in s:
        return ETF_JE_DEPOT
    if s.startswith("Sieh, welche Bank sich") and "islamisch" in s:
        return k("Kurzbeschreibung der Bank-Seite", KT_ISLAMIC[:-12] + "; Kosten: " + KT_GIRO)
    if s == "Gibt es eine islamische Bank in Deutschland?" and "VergleichGirokonto" in datei:
        return k("Linktext zur Bank-Seite", KT_EINZIGE)
    if s.startswith("Mehr dazu: Islamische Bank Deutschland"):
        return k("Linktext zur Bank-Seite", KT_EINZIGE)
    return None


ISLAMIC_KONTO_B5 = (R + "/src/data/islamicKonto.ts, Kennzeichnung „Islamic-Konto“ nur für kt-bank-girokonto und kt-bank-geschaeftskonto (Name der Kontoart, "
                    "kein Urteil), " + B5_D)


B4A_DATEIEN = ("src/pages/blog/IslamischeBankDeutschland.tsx", "src/pages/blog/KtBankHalal.tsx")


def b4a(datei, s):
    """Beleg für einen Satz der Bank-Seite oder der KT-Bank-Seite (und ihrer Verweise in Register, llms.txt, Vergleich), sonst None."""
    def k(art, z):
        return kopf(art, datei, z)
    b = b5(datei, s)
    if b:
        return b
    if s in ("Halal Investieren", "Riba") or s.startswith("Bildung für islamkonformes (halal) Investieren"):
        return SCHEMA_TEXT
    if s == "src/pages/blog/IslamischeBankDeutschland.tsx":
        return R + "/src/data/routen.ts, Quelldatei der Adresse /blog/islamische-bank-deutschland (Dateiname, kein sichtbarer Text), " + B4_D
    if s.startswith("Wo lege ich Geld an, wenn das Konto keine Zinsen bringt"):
        return k("Frage über der Antwort", KONTEN_DATEN[:-12] + "; Gold: " + METALL)
    if s == "Zinsen aufs Guthaben":
        return k("Zeile der Tabelle KT Bank laut Bank", KT_GIRO)
    if s.startswith("Für Ersparnisse in Gold"):
        return k("Linktext zum Beitrag Gold kaufen halal", METALL)
    if s.startswith("Ein Urteil,"):
        return KEIN_URTEIL
    if s == "Welche Bank ist halal in Deutschland?":
        return k("Frage über der Antwort", KEIN_URTEIL[:-12] + "; Antwort: " + KT_ISLAMIC[:-12] + "; " + KONTEN_DATEN)
    if "Sparkasse" in s or s.startswith("Ist mein Konto haram") or s.startswith("Frag dort nach Zinsen"):
        return k("Frage oder Hinweis zur Sparkasse", HASPA_Q) if s.endswith("?") else HASPA_Q
    if s.startswith("N26") or s.startswith("Ist N26"):
        return k("Überschrift zu N26", N26_Q[:-12] + "; die Konten der Liste: " + KONTEN_DATEN)
    if s.startswith("Revolut"):
        return k("Überschrift zu Revolut", REVOLUT_Q[:-12] + "; die Konten der Liste: " + KONTEN_DATEN)
    if "zinsfreies Bankwesen" in s or s == "Zinsfreie Bank":
        z = KT_KARTE[:-12] + "; Verzicht auf verzinslichen Geldverleih: " + KT_ISLAMIC
        return k("Überschrift", z) if s == "Zinsfreie Bank" else z
    if s.startswith("Gibt es eine islamische Bank in Frankfurt"):
        return k("Frage über der Antwort", KT_ORT)
    if s.startswith("Willst du dein Geld bei einer Bank haben, die sich islamisch nennt"):
        return KT_ISLAMIC[:-12] + "; Zweitkonto und Kosten: " + KT_FAQ[:-12] + "; Kontoführung: " + KT_GIRO
    if s.startswith("dir, wenn dein Geld bei einer islamischen Bank"):
        return KT_ISLAMIC[:-12] + "; Zweitkonto: " + KT_FAQ
    if ("islamisch" in s.lower() or "verzinslichen Geldverleih" in s) and ("Guthabenzinsen" in s or "Konten" in s):
        return (k("Title, H1, Name, Meta oder Linktext der Bank-Seite", KT_ISLAMIC[:-12] + "; Konten ohne Guthabenzinsen: " + KONTEN_DATEN)
                if not s.endswith(".") or len(s) < 130 else KT_ISLAMIC[:-12] + "; Konten ohne Guthabenzinsen: " + KONTEN_DATEN)
    if s.startswith("Islamische Bank Deutschland") or "islamische Bank" in s or "islamischen Bank" in s or "islamischen Bankwesens" in s or "verzinslichen Geldverleih" in s:
        z = KT_ISLAMIC if "Frankfurt" not in s else KT_ISLAMIC[:-12] + "; Ort: " + KT_ORT
        return k("Überschrift, Title oder Frage", z) if (s.endswith("?") or s.startswith("Islamische Bank Deutschland") or s.startswith("Häufige Fragen")) else z
    if "KT Bank" in s or "GiroKonto" in s or s.startswith("Für ihr GiroKonto") or s.startswith("Was die Bank selbst"):
        z = KT_GIRO if "Mastercard" not in s else KT_GIRO[:-12] + "; Karte: " + KT_KARTE
        if "halal" in s and not s.endswith("."):
            return k("Title, H1, Frage oder Linktext der KT-Bank-Seite", KT_ISLAMIC[:-12] + "; Konto: " + z)
        return z if s.endswith(".") and not s.startswith("Konto, Karte") else k("Überschrift, Meta oder Linktext zur KT Bank", z)
    if "Guthabenzinsen" in s or "Zinsen laut Anbieter" in s or "Zinsen auf das Guthaben" in s or "Guthaben Zinsen" in s or "Konten ohne" in s:
        return KONTEN_DATEN if s.endswith((".", ":")) and len(s) > 60 else k("Überschrift, Titel eines Aufrufs, Spaltenkopf oder Linktext", KONTEN_DATEN)
    return None


def b4b(datei, s):
    """SEO106 B4b: Linktext zur KT-Bank-Seite im Geschäftskonto-Ratgeber, Title und Spaltenkopf der Tabelle „Zinsen abschalten je Bank“, der Satz
    „…: keine Zinsangabe laut Anbieter“ der Bank-Daten (Wert „unbekannt“, kein Urteil). Die Zeilen der Tabelle stehen gerendert in
    antwort-zuerst-gerendert.txt (gerendert_b4b.py)."""
    if datei == "src/components/vergleich/GeschaeftsRatgeber.tsx" and s.startswith("Was die Bank selbst über Zinsen und Dispo sagt"):
        return kopf("Linktext zur KT-Bank-Seite", datei, KT_GIRO)
    if datei == "src/pages/wissen/GirokontoOhneZinsen.tsx" and s in ("So bleibt dein Girokonto ohne Zinsen", "Girokonto ohne Zinsen: Zinsen abschalten je Bank"):
        return kopf("Spaltenkopf oder Title der Tabelle Zinsen abschalten je Bank", datei, KONTEN_DATEN)
    if datei == "src/pages/blog/bankDaten.ts" and s.endswith("keine Zinsangabe laut Anbieter"):
        return (R + "/src/data/girokontoVergleich.ts, Wert zinsfreiAbStart „unbekannt“ (Satz in src/pages/blog/bankDaten.ts): Der Satz sagt nur, dass der Anbieter "
                "nichts Ausdrückliches zu Zinsen schreibt (Regelbuch anbieter-und-partner.md, Belege: „Ein Feld wird nie grün, weil in einer Quelle nichts zum Zins "
                "steht“), kein Urteil, " + B4_D)
    return None


def nachtrag(datei, k, satz):
    """Beleg für Kennungen ohne frühere Belegzeile. Rückgabe ohne „Beleg: “ oder None."""
    if k in B3:
        return B3[k](datei)
    if datei in ("src/pages/blog/IslamischeBankDeutschland.tsx", "src/pages/blog/KtBankHalal.tsx", "src/data/wissenBeitraege.ts", "public/llms.txt", "src/pages/VergleichGirokonto.tsx", "src/data/routen.ts", "src/pages/wissen/GirokontoOhneZinsen.tsx") or "-gerendert" in datei:
        b = b4a(datei, satz)
        if b:
            return b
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
        # SEO106 B4a: Bank-Seite und KT-Bank-Seite; die Seiten bestes-bankkonto, kt-bank-alternative und die Vorlage der Alternativen sind weg.
        "src/pages/blog/IslamischeBankDeutschland.tsx": "islamische-bank-deutschland",
        "src/pages/blog/KtBankHalal.tsx": "kt-bank-halal",
        "src/pages/blog/bankDaten.ts": "bank-daten",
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
            elif b5(datei, s):
                b = b5(datei, s)  # SEO106 B5 (Prüfung 9): neue Sätze vor alten Zeilen, die auf weggefallene Dateien zeigen
            elif datei in B4A_DATEIEN and b4a(datei, s):
                b = b4a(datei, s)  # B4a: eigene Regeln vor alten Zeilen, die auf weggefallene Dateien zeigen
            elif b4b(datei, s):
                b = b4b(datei, s)  # B4b: Antwort zuerst, Zinsen abschalten je Bank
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
