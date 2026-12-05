"""Baut docs/blog/pruefer-seo106/<slug>.txt und <slug>.txt.belege.md aus neu.json (SEO106 K-Korr2)."""
import json, os, sys
sys.path.insert(0, os.path.expanduser("~/Desktop/0_ABLAGE/AgenticOS/AgenticOS/fundament/audit"))
import halal_aussagen as ha
from altbelege import ALT

HIER = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.expanduser("~/Documents/dev/fm-blog-acht")
ZIEL = os.path.join(REPO, "docs/blog/pruefer-seo106")
D = "2026-12-05"
R = "~/Documents/dev/fm-blog-acht"
T = "~/hourani/transkripte/"
E02 = T + "02_clip-darfst-du-diese-geschenke-annehmen-riba-geschenke-schuldner.srt"
E07 = T + "07_clip-so-entrichtest-du-die-zakat-mondjahr-stichtag-und-nisaab.srt"
E13 = T + "13_haram-oder-halal-umgang-mit-modernen-finanzthematiken.srt"
E18 = T + "18_verboten-oder-erlaubt-aktien-aus-islamischer-sichtweise.srt"
E21 = T + "21_islamische-autofinanzierung-leicht-erklaert.srt"
P = "~/hourani/positionen/"
BLG = "~/Desktop/0_ABLAGE/AgenticOS/AgenticOS/data/seo/quellen/semrush-2026-12/beitragsplan/belege/"


def alt(k):
    """Belegtext einer früheren Kennung ohne „Beleg: “, Pfade auf diesen Arbeitsbaum gezogen."""
    b = ALT[k][1][len("Beleg:"):].strip()
    for alt_baum in ("fm-seo23", "fm-seo81", "fm-seo84-vorschau"):
        b = b.replace("~/Documents/dev/%s/" % alt_baum, R + "/")
    return b


# Wiederkehrende Belege (Stelle immer mit Zitat; Datum = heute gelesen, außer übernommene)
SUKUK_ALT = (E18 + ", Ep. 18 01:24:22 „Es gibt eine Alternative für Anleihen,“ „islamisch gesehen.“ „Die nennen sich Sukuk“; 01:27:07 "
             "„und bekommst jetzt ein Recht an dem Gewinn“ (Sukuk statt verzinster Forderung); dazu " + BLG + "islamische-bank.md Nr. 30, " + D)
SUKUK_NAME = (E18 + ", Ep. 18 01:25:52 „Sukuk sind wie so eine Art“ „islamische Anleihen.“ 01:25:59 „Islamic Bonds werden die auch so“ „genannt.“; "
              "01:24:22 „Es gibt eine Alternative für Anleihen,“ „islamisch gesehen.“; 01:27:07 „und bekommst jetzt ein Recht an dem Gewinn“, " + D)
SUKUK_STELLE = (R + "/src/data/halalAnlagen.ts, zertifikatHinweis der drei Sukuk-Fonds mit Anbieter-Dokument: iShares USD Sukuk (Verkaufsprospekt iShares II plc, "
                "https://www.blackrock.com/ch/individual/en/literature/prospectus/ishares-ii-plc-prospectus-en.pdf: eigenes Sukuk Fund Panel des Shariah Supervisory Board "
                "von Amanie Advisors); Xtrackers II Salam (Prospekt-Anhang https://etf.dws.com/download/asset/338a9b54-af7b-4d09-ad33-9bcaacb30ac5: „The Management Company "
                "has appointed ASB Capital Limited (the „Shari’a Consultant“)“); BNP Paribas Hilal Income (Halbjahresbericht 30.06.2020 https://fondsdocs.edisoft.de/getDoc.php?d=99-65740-12: "
                "„Sharia Supervisory Committee“); der Satz nennt nur die Stelle, die der Anbieter angibt, kein eigenes Urteil, " + D)
ZINS_0 = (E02 + ", Ep. 02 00:07:40 „wenn es Finanzierung geht, auch wenn 0% draufsteht, auch wenn, egal wie,“; " + P +
          "riba.md und " + BLG + "islamische-bank.md Nr. 1 und 4 (Ep. 02 00:00:00 „Jedes Darlehen, welches einen Nutzen für den Darlehensgeber hat, ist Riba.“), " + D)
DARLEHEN = (E13 + ", Ep. 13 00:19:36 „Die bessere Version ist, du nimmst dir von irgendjemand, von deinen Bekannten, irgendein zinsloses Darlehen“ (" + P +
            "schulden.md); Ep. 02 00:00:00 „Jedes Darlehen, welches einen Nutzen für den Darlehensgeber hat, ist Riba.“ (" + BLG + "islamische-bank.md Nr. 1), " + D)
RATENKAUF = (P + "riba.md, ilmCast Ep. 21 00:35:58 „es ist gestattet, einen höheren Preis zu verlangen, wenn jemand einen Ratenkauf macht, solange das vor Vertragsschluss passiert.“; "
             "Ep. 02 00:06:12 „Es geht hier um das Auto.“; " + P + "autofinanzierung.md Ep. 21 00:33:18 „verkauft dem Kunden das Auto in eine Ratenzahlung.“, " + D)
MURABAHA = (BLG + "islamische-bank.md, Nr. 14 Hourani Ep. 22 00:45:14 „Das ist eine Finanzierung, wo, sage ich mal, die Bank das Produkt kauft und dann mit einem Gewinnaufschlag "
            "weiterverkauft.“; Nr. 28 Ep. 22 00:48:20 „Und das heißt dieses Al-Ijara Al-Mutahir Bitamlik,“ (Miete, die im Kauf endet); Nr. 27 Ep. 20 00:02:01 Ijara = Miete, " + D)
ALTERNATIVEN = (BLG + "islamische-bank.md, Nr. 14 (Ep. 22 00:45:14 Murabaha, Kauf mit Gewinnaufschlag), Nr. 24 (Ep. 22 00:55:05 „du zahlst Miete für diese 80%.“, "
                "00:56:18 „Dementsprechend sinkt deine Miete.“, abnehmende Musharaka), Nr. 28 (Ep. 22 00:48:20 Miete, die im Kauf endet), " + D)
KEINE_BAU = (P + "immobilienfinanzierung.md, ilmCast Ep. 22 00:28:22 „Eine Halal-Alternative für eine Immobilienfinanzierung in Deutschland stand jetzt, September 25, gibt es keine.“; "
             "00:34:22 „kenne ich Stand jetzt keine Halal-Alternative, eine Immobilie zu finanzieren.“; 00:35:52 „Ich habe keinen Gelehrten gefunden, der das für Halal erklärt hat“ "
             "(" + BLG + "islamische-bank.md Nr. 45 und 46), " + D)
BAUKREDIT = (P + "immobilienfinanzierung.md, ilmCast Ep. 22 00:14:20 „So jetzt aus islamischer Sicht ist das ganz klar haram.“ und 00:14:43 „es gibt gar keinen Zweifel daran, dass "
             "diese Immobilienfinanzierung haram ist.“; Gegenstimme mit Bedingungen: Fatwa des Europäischen Rats von 1999, Ep. 22 01:08:29 „diese Fatwa wurde gegeben im Jahre 1999 "
             "vom Europäischen Rat für Fatawa und Untersuchungen.“ (darum „die meisten“), " + D)
FATWA99 = (P + "immobilienfinanzierung.md, ilmCast Ep. 22 01:08:29 „Also, diese Fatwa wurde gegeben im Jahre 1999 vom Europäischen Rat für Fatawa und Untersuchungen.“; "
           "Einordnung 01:10:37 „Als zweites, das war 1999, okay, das heißt, die Fatwa ist schon 25 Jahre alt“, " + D)
KT_LIZENZ = (E13 + ", Ep. 13 00:04:47 bis 00:04:57 „Und ist tatsächlich auch die einzige Bank,“ „die sich islamisch labelt mit einer Vollbanklizenz.“; Name „islamische Bank“ nur "
             "für die KT Bank nach Elias' Vorgabe (" + BLG + "islamische-bank.md, Vorgabe Z. 5), " + D)
ISLAM_BANK = (BLG + "islamische-bank.md, Nr. 45 Hourani Ep. 22 00:29:14 „Und ich weiß, es gibt eine Bank, die sich islamisch nennt,“ „aber trotzdessen ist auch die "
              "Immobilienfinanzierung von der Bank“ „keine Halal-Alternative.“, " + D)
HALAL_FIN = (P + "riba.md, ilmCast Ep. 21 00:44:05 „Der Autohändler kann behaupten, ich biete eine Halalfinanzierung an“; " + BLG + "islamische-bank.md Nr. 12 (Ep. 21 00:43:52 "
             "„Der Name Halal ist nicht geschützt in Deutschland.“), " + D)
KK_ZINS = (P + "kreditkarte-debitkarte.md, ilmCast Ep. 13 00:53:49 „Bei der Kreditkarte ist das oftmals so, dass wenn du es an diesem 15. des Folgemonats bezahlst, dass du dann "
           "keine Zinsen bezahlst.“; 00:54:40 „oder vielleicht prozentual zu bezahlen und dafür werden dann Zinsen verlangt.“, " + D)
KK_MEIN = (P + "kreditkarte-debitkarte.md, ilmCast Ep. 13 00:56:29 „Und ich würde sagen, es gibt zwei Meinungen dazu von den zeitgenössischen Gelehrten.“, " + D)
NISAB_JAHR = (E07 + ", Ep. 07 00:05:13 „und ein Mondjahr vergeht, dann ist die Zakat Pflicht.“; 00:00:52 „85 Gramm Gold sind 20 Dinar.“, 00:00:55 „Und 200 Dirham sind 595 Gramm Silber.“ "
              "(" + BLG + "zakat.md Nr. 9 und 14), " + D)
NISAB_WERT = (E07 + ", Ep. 07 00:00:52 „Okay, das heißt, 85 Gramm Gold sind 20 Dinar.“ und 00:00:55 „Und 200 Dirham sind 595 Gramm Silber.“; Euro-Wert aus " + R +
              "/src/data/nisab.json über src/lib/nisab.ts (zakat.md Nr. 11: Nisab hängt am Tagespreis), " + D)
ZAKAT_PFLICHT = (E07 + ", Ep. 07 00:00:00 „Das heißt, wir haben die Finanzmittel, also Geld, Währungen, Gold und Silber.“; 00:00:04 „Und der Gesamtwert dieser muss eine bestimmte "
                 "Schwelle erreichen.“; 00:05:13 „und ein Mondjahr vergeht, dann ist die Zakat Pflicht.“; 2,5 Prozent: Ep. 21 00:55:10 „Zakah ist ein Vierzigstel.“ (" + BLG + "zakat.md Nr. 7, 14, 22), " + D)
VIERTEL = (R + "/src/components/ZakatCalculator.tsx, Z. 29 bis 32: ANTEIL_SATZ = 0,25 „ein Viertel, also 0,625 % vom Depotwert“ für langfristig gehaltene Investments; Vorgabe "
           "~/Desktop/0_ABLAGE/AgenticOS/AgenticOS/raw/2026-11-10-elias-cv39p-zakat-viertel-auf-laufende-investments-wissensbasis-steuer.md (Elias: „auf Investments nur ein Viertel "
           "auf laufende Investments“) und raw/2026-11-10-elias-cv40p-ja-zakat-viertel-seite-und-designvorschlag.md; der Satz sagt nur, wie unser Rechner rechnet, keine Gelehrtenposition "
           "(Gelehrtenquelle offen, zakat.md „Kein Beleg gefunden“), " + D)
RECHNER = (R + "/src/components/ZakatCalculator.tsx, Name und Zweck des Rechners auf /zakat-rechner (Nisab 85 g Gold oder 595 g Silber Z. 25 bis 26, 2,5 Prozent); "
           "Rechenregeln belegt mit " + E07 + " Ep. 07 00:05:13 „und ein Mondjahr vergeht, dann ist die Zakat Pflicht.“; Satz nennt nur das Werkzeug, kein Urteil, " + D)
ZINS_GRUND = (E13 + ", Ep. 13 00:12:25 „Wichtig dabei ist, du hast Geld auf dem Konto und weil du Geld auf dem Konto hast, bekommst du irgendeinen festen Betrag an mehr Geld zurück“ "
              "und 00:12:36 „Das ist Riba und Haram.“ (" + P + "bankkonten.md); " + BLG + "islamische-bank.md Nr. 3 (Ep. 03 00:00:56 „Allah hat den Handel erlaubt und Riba verboten.“), " + D)
KONTO_OHNE = (P + "bankkonten.md, ilmCast Ep. 13 00:09:51 „Das sind die Konten, für die man einen festen Zinssatz bekommt.“ und 00:10:01 „Diese drei Dinge sind klar haram.“ "
              "(Festgeld, Tagesgeld, Sparbuch); 00:11:55 „Oder das Tagesgeldkonto ist das Problem.“; ein Konto ohne Zins ist der Gegenfall, " + D)
GEBUEHR = (P + "bankkonten.md, ilmCast Ep. 13 00:15:31 „Weil diese Kontoführungsgebühren sind kein Prozentsatz von dem, was du einzahlst oder nicht einzahlst,“ und 00:15:37 "
           "„sondern sind meistens irgendwelche Servicebereitstellungskosten, Kartenausstellung“, " + D)
GIRO_HANDGRIFFE = (P + "bankkonten.md, ilmCast Ep. 13 00:16:41 „Deswegen ist die Dispo eine große Falle, eine Rieberfalle, nicht nur, weil es haram ist.“; 00:12:25 Guthaben mit "
                   "festem Mehrbetrag „Das ist Riba und Haram.“ (00:12:36); 00:11:55 „Oder das Tagesgeldkonto ist das Problem.“; die sechs Handgriffe stehen in " + R +
                   "/src/pages/wissen/GirokontoOhneZinsen.tsx, " + D)
GIRO_DATEN = alt("S-ad50ba72")
DEPOT_DATEN = (R + "/src/data/brokerVergleich.ts, Feld werte.zinsfreiAbStart mit quellen.zinsfreiAbStart vom Anbieter je Depot, zum Beispiel flatex "
               "https://konto.flatex.de/formularcenter_bank/public/1300100.pdf „Guthabenzins 0,00 % p. a.“, Scalable Capital https://de.scalable.capital/zinsuebersicht "
               "„Verrechnungskonten 0 % p.a.“, Traders Place https://tradersplace.de/konditionen „EUR-Verrechnungskonto Guthabenzinssatz 0% p.a.“ (wie "
               "docs/blog/pruefer-seo103/trade-republic-alternative.txt.belege.md S-3a4d57e0); Halal-Anlagen je Depot aus src/data/anlagenKaufbar.ts, " + D)
AT_DATEN = (R + "/src/data/land/oesterreich.ts, quellen.zinsfreiAbStart je Depot vom Anbieter, zum Beispiel flatex Österreich "
            "https://konto.flatex.de/formularcenter_at_bank/public/5100100.pdf „Guthabenzins (freibleibend) 0,00 % p.a.“; Halal-ETFs mit Zulassung laut FMA-Register "
            "(AT_ETF_UNIVERSUM Z. 25 bis 29, abgefragt am 01.12.2026), Royal Mint Gold-ETC mit Shariah-Zertifikat "
            "https://hanetf.com/wp-content/assets/The%20Royal%20Mint%20ETC%20-%20Shariah%20Compliance%20Cert%20-%202025.pdf (Amanie Advisors, 17.06.2026), " + D)
METALL = (R + "/src/data/brokerVergleich.ts, quellen.zinsfreiAbStart je Depot vom Anbieter (wie DEPOT oben: flatex „Guthabenzins 0,00 % p. a.“, Scalable „Verrechnungskonten 0 % p.a.“); "
          "Gold- und Silber-ETCs mit Prüfung in src/data/halalAnlagen.ts, Royal Mint Gold-ETC: Shariah-Zertifikat "
          "https://hanetf.com/wp-content/assets/The%20Royal%20Mint%20ETC%20-%20Shariah%20Compliance%20Cert%20-%202025.pdf (Amanie Advisors, ausgestellt 17.06.2026), " + D)
TR = alt("S-a1efbf7b")
ETF_NAME = (R + "/docs/blog/pruefer-seo103/halal-etf.txt.belege.md, Name der Anlageart ohne neues Urteil; Shariah-Prüfung je ETF mit Anbieter-Dokument dort, zum Beispiel S-b4c37b03: "
            "iShares-Verkaufsprospekt vom 21.09.2026 S. 88 f. „The Shari'ah Equity Funds Panel has issued a Fatwa in respect of the Shari'ah Equity Funds.“ und „will issue an annual "
            "Shari’ah compliance certificate“, 2026-12-03")
AKTIEN = (P + "aktien.md, ilmCast Ep. 18 00:19:20 und 00:32:44 (Geschäftszweck Punkt 1, Finanzmanagement Punkt 2); Grenzen nach AAOIFI wie Skill hourani-fatwa "
          "„Bekannte akzeptierte Positionen“ (23.08.2026), " + D)
TRADING = (P + "forex-trading.md, ilmCast Ep. 17 00:16:37 „das ist ein Casino, in das du reingehst, weil du wettest“; 00:18:27 (CFDs ab 00:18:13) „Das heißt, es ist eine Spekulation in einer "
           "Wette, so mäßig“; 00:22:13 „ich mache dir ein islamisches Konto, okay, ich mache diese Swap-Gebühren weg.“, " + D)
LEASING = (P + "mietvertrag-leasing.md, ilmCast Ep. 20 00:02:31 (Miete überlässt die Nutzung gegen Entgelt), 00:03:01 (Eigentum und Haftung bleiben beim Vermieter), "
           "00:08:59 (Vermieter haftet für die Sache); die fünf Punkte im Beitrag " + R + "/src/pages/wissen/IstLeasingHaram.tsx tragen ihre Belege in "
           "docs/blog/pruefer-seo87/ist-leasing-haram.txt.belege.md, " + D)
RIBA_ZWEI = (P + "riba.md, ilmCast Ep. 22 00:14:31 „die Riba des Tausches Geld gegen Mehrgeld“ und „die Riba an Nasiya, dass das Geld versetzt sozusagen oder zeitverzögert "
             "zurückgezahlt wird.“, " + D)
RIBA_WORT = (BLG + "islamische-bank.md, Nr. 2 Hourani Ep. 02 00:00:23 „Riba hat eine sprachliche Definition und bedeutet Wachstum, Vermehrung, Zuwachs“; Nr. 1 Ep. 02 00:00:00 "
             "„Jedes Darlehen, welches einen Nutzen für den Darlehensgeber hat, ist Riba.“, " + D)
RIBA_VERB = (P + "riba.md, ilmCast Ep. 03 00:00:56 „Allah hat den Handel erlaubt und Riba verboten.“, " + D)
ZINS_WEG = (P + "bankkonten.md, ilmCast Ep. 13 00:11:33 „dass du das Geld weggibst, erlaubt dir nicht, das Konto zu haben.“; " + P + "riba.md Ep. 13 00:11:05 „das darf nicht "
            "gespendet werden für ehrenhafte Zwecke“ und 00:11:27 „es gilt nicht als Sadaka“, " + D)
SCREENER = (R + "/src/data/screenerVergleich.ts, Kriterien je App mit Anbieterseite und Stand im Feld quellen (zum Beispiel quellen.zakat Z. 138); Name oder "
            "Kriterium des Vergleichs der Prüf-Apps, kein Urteil über eine Aktie, " + D)


def kopf(art, quelle, ziel_k):
    """Überschrift, Titel, Linktext oder Name: Beleg = Ort der Stelle plus der Beleg, der die Antwort trägt."""
    return "%s/%s, %s ohne eigene Aussage; die Antwort trägt %s" % (R, quelle, art, ziel_k)


# Je Datei: Slug, und je Kennung der Beleg (ohne „Beleg: “)
SEITEN = {}


def seite(datei, slug, belege):
    SEITEN[datei] = (slug, belege)


seite("public/llms.txt", "llms", {
    "S-09dd9ed5": kopf("Linktext und Kurzbeschreibung des Zakat Rechners in llms.txt", "public/llms.txt", RECHNER),
    "S-0428e4c4": kopf("Linktext mit Titel des Beitrags", "public/llms.txt", TRADING),
    "S-8e15e135": kopf("Linktext mit Titel des Beitrags", "public/llms.txt", ETF_NAME),
    "S-0bf02e91": "%s; mehr Halal ETFs je Depot aus %s/src/data/anlagenKaufbar.ts" % (TR[:-12], R) + ", 2026-11-30",
    "S-5f17fa7d": GIRO_DATEN,
    "S-14853419": GIRO_DATEN,
    "S-22426ad5": kopf("Linktext mit Titel des Beitrags", "public/llms.txt", RATENKAUF),
})
seite("src/components/vergleich/DepotRatgeber.tsx", "vergleich-depot-ratgeber", {
    "S-7bc5f96e": kopf("Linktext zur Vergleichsseite Screening-Apps", "src/components/vergleich/DepotRatgeber.tsx", SCREENER)})
seite("src/components/vergleich/GiroRatgeber.tsx", "vergleich-girokonto-ratgeber", {
    "S-7bc5f96e": kopf("Linktext zur Vergleichsseite Screening-Apps", "src/components/vergleich/GiroRatgeber.tsx", SCREENER)})
seite("src/components/vorlagen/goldTeile.tsx", "gold-vorlage", {
    "S-c6913b5d": R + "/src/data/nisab.json, Goldpreis mit Stand, gelesen über src/lib/nisab.ts (nisabEuro); Satz nennt nur die Herkunft der Beispielbeträge, " + D})
seite("src/data/investmentStart.ts", "dein-investmentstart", {"S-106e25ec": RECHNER})
seite("src/data/land/oesterreich.ts", "oesterreich", {"S-768ab66b": AT_DATEN, "S-40ce0ad3": AT_DATEN})
seite("src/data/portfolioBasics.ts", "portfolio-basics", {"S-baa5778f": RECHNER})
seite("src/data/screenerVergleich.ts", "screening-apps-daten", {
    "S-2038bb04": kopf("Name des Kriteriums", "src/data/screenerVergleich.ts", SCREENER),
    "S-e2516e25": "https://finispia.com/, Startseite von Finispia (im Code " + R + "/src/data/screenerVergleich.ts Z. 138, quellen.zakat): „Integrate our advanced Zakat calculator tool on your website to help your customers and improve traffic on your website.“; Sachaussage über die App, kein Urteil, 2026-09-27"})
seite("src/data/wissenBeitraege.ts", "blog-uebersicht", {
    "S-082fb889": kopf("Titel des Beitrags auf der Übersicht", "src/data/wissenBeitraege.ts", ETF_NAME),
    "S-63fe2f9d": kopf("Titel des Beitrags als Frage", "src/data/wissenBeitraege.ts", KK_MEIN),
    "S-2d943f86": kopf("Titel des Beitrags als Frage", "src/data/wissenBeitraege.ts", RATENKAUF),
    "S-b938cdf7": kopf("Titel des Beitrags als Frage", "src/data/wissenBeitraege.ts", TRADING),
    "S-44647bab": kopf("Titel des Beitrags", "src/data/wissenBeitraege.ts", NISAB_WERT)})
seite("src/pages/Budgetrechner.tsx", "budgetrechner", {"S-643a7eef": RECHNER})
seite("src/pages/HalalAnlagen.tsx", "halal-anlagen", {"S-84fc1e4c": kopf("Linktexte zu zwei Vergleichen", "src/pages/HalalAnlagen.tsx", DEPOT_DATEN)})
seite("src/pages/Kreditkostenrechner.tsx", "kreditkostenrechner", {
    "S-e205bae7": R + "/src/lib/rechner.ts, kreditKosten() und kreditVerlauf(): Zinsen hier als Kosten eines Kredits gerechnet, kein Urteil; warum ein Kredit mit Zins ein Problem ist: "
                  + ZINS_0,
    "S-a9623035": kopf("Linktexte zu zwei Beiträgen", "src/pages/Kreditkostenrechner.tsx", KEINE_BAU),
    "S-8f3ab00c": kopf("Linktext zum Beitrag", "src/pages/Kreditkostenrechner.tsx", RATENKAUF)})
seite("src/pages/Rechner.tsx", "rechner", {
    "S-1d93b837": RECHNER,
    "S-1d7e60a3": R + "/src/lib/rechner.ts, kreditKosten(): rechnet die Zinskosten eines Kredits aus, Beschreibung des Werkzeugs ohne Urteil, " + D,
    "S-f18b83fd": kopf("Title der Übersicht", "src/pages/Rechner.tsx", RECHNER),
    "S-fae55395": R + "/src/pages/Rechner.tsx, Meta der Übersicht: rechnerListe mit acht Rechnern, Zakat Rechner wie " + RECHNER})
seite("src/pages/Renditerechner.tsx", "renditerechner", {
    "S-2fa8ce65": SUKUK_ALT,
    "S-fb15517f": KONTO_OHNE,
    "S-d0e138e9": R + "/src/components/ReturnCalculator.tsx, Anlageklassen Z. 36 bis 39 (Aktien und ETFs, Gold, Silber, Sukuk), keine verzinste Anlage im Rechner; Title ohne Urteil "
                  "über ein Produkt, " + D,
    "S-2885aa84": R + "/src/components/ReturnCalculator.tsx, Anlageklassen Z. 36 bis 39 ohne verzinste Anlage; „geprüfte Aktien-ETFs“ wie " + ETF_NAME})
seite("src/pages/Sparzielrechner.tsx", "sparzielrechner", {
    "S-3fbaf9d1": RECHNER,
    "S-0884f9af": kopf("Linktexte zu zwei Beiträgen", "src/pages/Sparzielrechner.tsx", KEINE_BAU)})
seite("src/pages/UeberMich.tsx", "ueber-mich", {"S-b42020e7": kopf("Linktexte zu vier Vergleichen", "src/pages/UeberMich.tsx", DEPOT_DATEN)})
seite("src/pages/VergleichAbgeleitet.tsx", "vergleich-etf-sparplan", {
    "S-d4b237c3": SUKUK_ALT,
    "S-f81d1819": kopf("Title der Vergleichsseite", "src/pages/VergleichAbgeleitet.tsx", DEPOT_DATEN)})
seite("src/pages/VergleichDepot.tsx", "vergleich-depot", {
    "S-c1729525": kopf("Title der Vergleichsseite", "src/pages/VergleichDepot.tsx", DEPOT_DATEN),
    "S-8e296eb8": DEPOT_DATEN})
seite("src/pages/VergleichEdelmetalle.tsx", "vergleich-edelmetalle", {"S-9c0eccd0": METALL})
seite("src/pages/VergleichGirokonto.tsx", "vergleich-girokonto", {
    "S-0a3f3f07": kopf("Title der Vergleichsseite (Banken = Anbieter der Konten, kein Name „islamische Bank“)", "src/pages/VergleichGirokonto.tsx", GIRO_DATEN)})
seite("src/pages/VergleichMethodik.tsx", "vergleiche-methodik", {"S-de3e26f5": SCREENER})
seite("src/pages/VergleichScreener.tsx", "vergleich-screening-apps", {
    "S-fe34912f": SCREENER,
    "S-7bc5f96e": kopf("Title der Vergleichsseite", "src/pages/VergleichScreener.tsx", SCREENER),
    "S-6a840a87": kopf("Title der Vergleichsseite", "src/pages/VergleichScreener.tsx", SCREENER)})
seite("src/pages/WieIchGeldVerdiene.tsx", "wie-ich-geld-verdiene", {
    "S-2fed5332": kopf("Linktexte zu vier Vergleichen", "src/pages/WieIchGeldVerdiene.tsx", DEPOT_DATEN)})
seite("src/pages/Zakatrechner.tsx", "zakat-rechner", {
    "S-04372bc0": ZAKAT_PFLICHT,
    "S-539fb084": kopf("Linktext zum Beitrag Nisab", "src/pages/Zakatrechner.tsx", NISAB_JAHR),
    "S-be38ec21": kopf("Linktexte zu Beitrag und Vergleich", "src/pages/Zakatrechner.tsx", METALL)})
seite("src/pages/blog/HalalEtf.tsx", "halal-etf", {
    "S-b1ec9ce4": kopf("Titel des Beitrags", "src/pages/blog/HalalEtf.tsx", ETF_NAME),
    "S-f40adcfc": kopf("Title des Beitrags", "src/pages/blog/HalalEtf.tsx", ETF_NAME),
    "S-096c9065": ETF_NAME,
    "S-67d76599": kopf("Verweis auf den Beitrag Sind Aktien haram?", "src/pages/blog/HalalEtf.tsx", AKTIEN),
    "S-84dda610": ETF_NAME,
    "S-7aa80e35": kopf("Linktexte zu drei Beiträgen", "src/pages/blog/HalalEtf.tsx", AKTIEN)})
seite("src/pages/blog/HalalInvestieren.tsx", "halal-investieren", {
    "S-c4c5dc93": kopf("Title des Beitrags", "src/pages/blog/HalalInvestieren.tsx", ETF_NAME)})
# Paket 1 B7: Adresse wieder /blog/auto-kaufen-ohne-zinsen, Begleitdateien umbenannt.
seite("src/pages/wissen/AutoKaufenOhneZinsen.tsx", "auto-kaufen-ohne-zinsen", {
    "S-9f13436f": RATENKAUF,
    "S-3246ce79": RATENKAUF})
seite("src/pages/wissen/GirokontoOhneZinsen.tsx", "girokonto-ohne-zinsen", {
    "S-c54c02b4": GEBUEHR,
    "S-e17f7858": GIRO_HANDGRIFFE,
    "S-0fa4cd39": GIRO_DATEN})
seite("src/pages/wissen/HalalKreditOhneZinsen.tsx", "halal-kredit", {
    "S-7e5e52f0": kopf("H1 des Beitrags", "src/pages/wissen/HalalKreditOhneZinsen.tsx", DARLEHEN),
    "S-73dda281": kopf("Title des Beitrags", "src/pages/wissen/HalalKreditOhneZinsen.tsx", DARLEHEN),
    "S-3ed1bb99": ZINS_0[:-12] + "; Ratenkauf: " + RATENKAUF,
    "S-d2629fad": DARLEHEN,
    "S-2d318517": MURABAHA,
    "S-3853394d": ISLAM_BANK,
    "S-ce63e86d": HALAL_FIN})
seite("src/pages/wissen/HausKaufenOhneZinsen.tsx", "haus-kaufen-ohne-zinsen", {
    "S-38c8b795": kopf("Einstieg mit Suchwort", "src/pages/wissen/HausKaufenOhneZinsen.tsx", BAUKREDIT),
    "S-261b8a04": BAUKREDIT,
    "S-f2b55558": ALTERNATIVEN,
    "S-041c761a": KT_LIZENZ,
    "S-ac7db59e": KEINE_BAU,
    "S-1b6737c7": ALTERNATIVEN,
    "S-4a11af35": FATWA99,
    "S-e0d3280f": kopf("Title mit Suchwort „islamische Baufinanzierung“ (Frage an Elias offen)", "src/pages/wissen/HausKaufenOhneZinsen.tsx", KEINE_BAU),
    "S-beb5245a": kopf("H1 mit Suchwort „islamische Baufinanzierung“ (Frage an Elias offen)", "src/pages/wissen/HausKaufenOhneZinsen.tsx", KEINE_BAU)})
seite("src/pages/wissen/IstLeasingHaram.tsx", "ist-leasing-haram", {
    "S-b2185f45": kopf("Teil des Titles", "src/pages/wissen/IstLeasingHaram.tsx", LEASING)})
seite("src/pages/wissen/KreditkarteHalal.tsx", "kreditkarte-halal", {
    "S-f4850317": KK_ZINS,
    "S-a3fbc3eb": kopf("Überschrift als Frage", "src/pages/wissen/KreditkarteHalal.tsx", KK_MEIN),
    "S-403fee69": KK_MEIN,
    "S-63fe2f9d": kopf("Title als Frage", "src/pages/wissen/KreditkarteHalal.tsx", KK_MEIN),
    "S-d55dc2e6": kopf("H1", "src/pages/wissen/KreditkarteHalal.tsx", KK_ZINS),
    "S-2bc9703f": kopf("Title", "src/pages/wissen/KreditkarteHalal.tsx", KK_ZINS)})
seite("src/pages/wissen/Nisab.tsx", "nisab", {
    "S-ac1582db": kopf("Überschrift", "src/pages/wissen/Nisab.tsx", NISAB_WERT),
    "S-e1f6de70": VIERTEL,
    "S-50364122": NISAB_WERT,
    "S-ba57b76d": NISAB_WERT,
    "S-bafb1c66": NISAB_JAHR,
    "S-cd93dceb": kopf("Title", "src/pages/wissen/Nisab.tsx", NISAB_JAHR)})
seite("src/pages/wissen/RatenzahlungHaram.tsx", "ratenzahlung-haram", {
    "S-a4c24104": kopf("Title als Frage", "src/pages/wissen/RatenzahlungHaram.tsx", RATENKAUF)})
seite("src/pages/wissen/SindAktienHalal.tsx", "sind-aktien-haram", {
    "S-de480126": kopf("Überschrift", "src/pages/wissen/SindAktienHalal.tsx", ETF_NAME),
    "S-c1e014cb": AKTIEN,
    "S-ccd326af": ETF_NAME,
    "S-c513ed94": kopf("Linktext zum Beitrag", "src/pages/wissen/SindAktienHalal.tsx", TRADING)})
seite("src/pages/wissen/Sukuk.tsx", "sukuk", {
    "S-18da16da": SUKUK_STELLE,
    "S-d9b28e7e": SUKUK_NAME,
    "S-fc63c800": SUKUK_ALT,
    "S-6558e3d9": SUKUK_STELLE,
    "S-01017b5e": kopf("Linktext zum Beitrag", "src/pages/wissen/Sukuk.tsx", AKTIEN)})
seite("src/pages/wissen/TradingForexCfd.tsx", "trading-forex-cfd", {
    "S-d1efdff6": kopf("Frage in der Meta", "src/pages/wissen/TradingForexCfd.tsx", TRADING),
    "S-d7eeea07": TRADING,
    "S-b938cdf7": kopf("Title und H1 als Frage", "src/pages/wissen/TradingForexCfd.tsx", TRADING)})
seite("src/pages/wissen/ZakatAufAktienEtfKrypto.tsx", "zakat-auf-aktien-etf-krypto", {
    "S-68498d6a": VIERTEL,
    "S-5c61ad43": VIERTEL[:-12] + "; 2,5 Prozent: " + BLG + "zakat.md Nr. 22 (Ep. 21 00:55:10 „Zakah ist ein Vierzigstel.“), " + D,
    "S-6970f1a2": VIERTEL,
    "S-06e9edd8": VIERTEL,
    "S-fb4620a9": VIERTEL})
seite("src/pages/wissen/ZinsenImIslam.tsx", "zinsen-im-islam", {
    "S-c7f483d7": RIBA_WORT,
    "S-6bd7a81b": RIBA_ZWEI,
    "S-86d5359f": MURABAHA,
    "S-bbee6256": RIBA_VERB,
    "S-ff6ba248": ZINS_WEG,
    "S-559a2dc1": kopf("Title", "src/pages/wissen/ZinsenImIslam.tsx", RIBA_VERB),
    "S-45bfa72b": kopf("Linktext zum Beitrag", "src/pages/wissen/ZinsenImIslam.tsx", DARLEHEN)})

if __name__ == "__main__":
    neu = json.load(open(os.path.join(HIER, "neu.json")))
    os.makedirs(ZIEL, exist_ok=True)
    fehlt, rest = [], []
    for datei, e in neu.items():
        if not e["treffer"]:
            continue
        if datei not in SEITEN:
            fehlt.append(datei)
            continue
        slug, bel = SEITEN[datei]
        txt = os.path.join(ZIEL, slug + ".txt")
        open(txt, "w", encoding="utf-8").write("\n".join(e["neu"]) + "\n")
        zeilen = ["# Belege zu %s (SEO106 K-Korr2, 05.12.2026)" % slug, "",
                  "Begleitdatei nach fundament/grundlage/HALAL_PRUEFZEILE.md. Text: %s.txt = jeder sichtbare Satz aus %s, der in den Commits 4bda7a14, "
                  "3687cd86 und 6063abbc neu ist oder sich geändert hat, im Stand nach K-Korr2 (aus dem Quelltext gezogen, weil ein Build in dieser Runde "
                  "nicht erlaubt war; Werte in geschweiften Klammern oder „…“ füllt die Seite zur Laufzeit). Eine Zeile je Kennung. Überschriften, Titel "
                  "und Linktexte tragen den Beleg der Antwort, auf die sie zeigen." % (slug, datei), ""]
        for s in e["treffer"]:
            k = ha.kennung(s)
            if k not in bel:
                rest.append((datei, k, s))
                continue
            zeilen.append("%s: Beleg: %s" % (k, bel[k]))
        open(txt + ".belege.md", "w", encoding="utf-8").write("\n".join(zeilen) + "\n")
    print("ohne Seite:", fehlt)
    print("ohne Beleg im Skript:", rest)
