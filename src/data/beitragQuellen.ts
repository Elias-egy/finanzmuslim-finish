/**
 * Quellen je Beitrag (SEO115-11, Elias 07.12.2026: „diese und diese Aussage kam aus denen“). Jeder Beitrag endet mit dem Abschnitt „Quellen“ (Baustein `Quellen` in
 * bausteine2.tsx), der diese Liste zeigt: je Eintrag eine Aussage des Beitrags und die Quelle, aus der sie kommt. Der Schlüssel ist die Adresse ohne /blog/.
 *
 * Regeln: nur Aussagen, die wirklich im Beitrag stehen, und nur Quellen, die sie tragen (Fundstellen in docs/blog/pruefer-seo106/<beitrag>.txt.belege.md und in den
 * Daten der Seite). Links nur bei öffentlichen Dokumenten; `stand` ist das Datum, an dem die Quelle gelesen wurde. Gelehrte stehen nur als „Sheikh Ibrahim Hourani, ilmCast“,
 * nie mit Folge, Minute oder Link, nie als Autor oder Mitwirkender (SEO110-03). Keine Aussage über Nr. 1 eines Vergleichs, die sich mit den Daten ändert.
 */
export type QuellenEintrag = { aussage: string; quelle: string; url?: string; stand?: string };

/** Gelehrter als Quelle: Name und Werk, kein Link, keine Folge (SEO110-03, SEO115-11). */
export const GELEHRTER_QUELLE = "Sheikh Ibrahim Hourani, ilmCast";

const H = GELEHRTER_QUELLE;

export const BEITRAG_QUELLEN: Record<string, QuellenEintrag[]> = {
  "halal-etf": [
    { aussage: "Für die iShares Islamic ETFs hat ein eigenes Gremium eine Fatwa erteilt und prüft jährlich", quelle: "Verkaufsprospekt der iShares II plc vom 30.11.2026", url: "https://www.blackrock.com/ch/individual/en/literature/prospectus/ishares-ii-plc-prospectus-en.pdf", stand: "09.12.2026" },
    { aussage: "Bei den iShares Islamic ETFs spendet der Fonds den kleinen unreinen Anteil selbst", quelle: "Verkaufsprospekt der iShares II plc vom 30.11.2026", url: "https://www.blackrock.com/ch/individual/en/literature/prospectus/ishares-ii-plc-prospectus-en.pdf", stand: "09.12.2026" },
    { aussage: "Shariah-Zertifikat des Invesco Dow Jones Islamic ETF gilt für das Geschäftsjahr 2023", quelle: "Shariah-Zertifikat von Amanie Advisors zum Invesco Dow Jones Islamic Global Developed Markets UCITS ETF", url: "https://www.invesco.com/content/dam/invesco/emea/en/product-documents/etf/fund/ssb-certificate/invesco-dow-jones-islamic-global-developed-markets-ucits-etf_ssb-certficate_en_2023.pdf", stand: "06.12.2026" },
    { aussage: "Shariah-Zertifikat des Saturna Al Kawthar ETF gilt für das Geschäftsjahr 2025", quelle: "Shariah-Zertifikat von Amanie Advisors zum Saturna Al Kawthar Global Focused Equity UCITS ETF", url: "https://hanetf.com/wp-content/assets/Saturna%20Al%20Kawthar%20-%20Shariah%20Compliance%20Cert%20FYE%20-%202025%20(Final%20&%20Executed).pdf", stand: "06.12.2026" },
    { aussage: "Ein Shariah-Ausschuss bei HSBC überwacht den ETF und bescheinigt jährlich die Einhaltung", quelle: "Factsheet des HSBC MSCI World Islamic Screened UCITS ETF vom 31.10.2026", url: "https://www.assetmanagement.hsbc.co.uk/api/v1/download/document/ie000x9fti22/gb/en/factsheet", stand: "09.12.2026" },
    { aussage: "Die MSCI Islamic Indizes filtern Firmen nach Geschäftsfeldern und nach Verschuldung", quelle: "Methodik der MSCI Islamic Index Series", url: "https://www.msci.com/index/methodology/latest/Islamic", stand: "06.12.2026" },
    /* SEO117 Runde 3: eine Zeile für alle justETF-Werte (Test quellenAbschnitt: höchstens 8 Zeilen). 1, 3 und 5 Jahre Stand 30.10.2026; Kalenderjahre 2022 bis 2025, Sektoren und
       der iShares Core MSCI World (IE00B4L5Y983: 0,20 % Kosten, 1.247 Aktien, Finanzen 17,62 %, 2022 −12,96 %) aus den Profilen je ISIN, abgerufen 08.12.2026. */
    { aussage: "Rendite der Halal ETFs über 1, 3 und 5 Jahre und je Kalenderjahr, Sektoren und Vergleichswerte des iShares Core MSCI World, in Euro mit Ausschüttungen", quelle: "Kursdaten und ETF-Profile von justETF", url: "https://www.justetf.com/de/", stand: "08.12.2026" },
    { aussage: "SPUS: Name, rund 200 Aktien aus dem S&P 500, Kosten 0,45 Prozent im Jahr, Richtlinien der AAOIFI, Zertifikat und Prüfbericht von Raqaba LLC", quelle: "Fondsseite von SP Funds zu SPUS", url: "https://www.sp-funds.com/spus/", stand: "08.12.2026" },
  ],
  "islamische-bank-deutschland": [
    { aussage: "KT Bank nennt sich erste und einzige Bank mit islamkonformem Geschäftsmodell in Deutschland", quelle: "Geschäftskonto-Seite der KT Bank AG", url: "https://www.kt-bank.de/firmenkunden/konten/geschaeftskonto/", stand: "06.12.2026" },
    { aussage: "Islamkonformes Bankwesen, Kauf mit Aufschlag statt Zinskredit, keine festgelegte Rendite, Beispiel 85 zu 15 Prozent", quelle: "Seite zum Islamic Banking der KT Bank AG", url: "https://www.kt-bank.de/ueber-uns/islamic-banking/", stand: "08.12.2026" },
    { aussage: "Der Ethikrat der KT Bank orientiert sich an den AAOIFI-Standards", quelle: "Seite zum Ethikrat der KT Bank AG", url: "https://www.kt-bank.de/ueber-uns/ethikrat/", stand: "06.12.2026" },
    { aussage: "Vier Grundsätze, unterschiedliche Auslegungen, Murabaha, Mudaraba, Musharaka, Gewinnteilung statt Zins, Islamic Finance", quelle: "Verbraucherzentrale Berlin, Verbraucherinformation Islamic Finance vom 16.06.2015", url: "https://www.verbraucherzentrale-berlin.de/sites/default/files/migration_files/media236385A.pdf", stand: "08.12.2026" },
    { aussage: "Islamic Banking als Teilbereich des islamischen Finanzwesens", quelle: "Wikipedia, Artikel Islamisches Bankwesen", url: "https://de.wikipedia.org/wiki/Islamisches_Bankwesen", stand: "08.12.2026" },
    { aussage: "Normale Banken finanzieren sich zum Teil mit Kundeneinlagen und vergeben Kredite gegen Zins", quelle: "Monatsbericht der Deutschen Bundesbank vom April 2019 zur Zinsweitergabe im Niedrigzinsumfeld", url: "https://www.bundesbank.de/resource/blob/794132/adf33ddb2ee5562b097d1725637f213d/mL/2019-04-niedrigzinsumfeld-data.pdf", stand: "06.12.2026" },
    { aussage: "Das Top-Girokonto der Norisbank zahlt keine Guthabenzinsen, Zinsen gibt es nur auf dem Top-Zinskonto", quelle: "Preis- und Leistungsverzeichnis der Norisbank", url: "https://www.norisbank.de/dam/norisbank/de/shared/pdf/Preis_und_Leistungsverzeichnis.pdf", stand: "05.11.2026" },
    { aussage: "Position zur KT Bank als Alternative zur Zinsbank, wichtig zu unterstützen, aber mit Vorsicht", quelle: H },
    { aussage: "Urteil zum Girokonto bei einer normalen Bank, wenn es keine echte Alternative gibt", quelle: H },
  ],
  "kt-bank-erfahrungen": [
    { aussage: "Das GiroKonto der KT Bank kostet 0 € im Monat, ohne Dispo und ohne Überziehungszinsen", quelle: "GiroKonto-Seite der KT Bank AG", url: "https://www.kt-bank.de/privatkunden/konten/girokonto/", stand: "06.12.2026" },
    { aussage: "Geschäftsmodell der KT Bank ohne Zinskredite, mit festem Aufschlag beim Erwerb von Gütern", quelle: "Seite zum Islamic Banking der KT Bank AG", url: "https://www.kt-bank.de/ueber-uns/islamic-banking/", stand: "06.12.2026" },
    /* SEO118 Runde 14 (Test quellenAbschnitt: höchstens 8 Zeilen): Informationsbogen (Einlagensicherung) und BaFin-Meldung vom 23.01.2025 stehen als Link im Text,
       die zwei BaFin-Meldungen in einer Zeile. */
    { aussage: "BaFin stellte bei der KT Bank 2026 erneut Mängel bei der Geldwäscheprävention fest, 2025 setzte sie 30 Bußgelder von je 20.000 € fest", quelle: "Meldungen der BaFin vom 18.11.2026 und 23.01.2025 zur KT Bank AG", url: "https://www.bafin.de/SharedDocs/Veroeffentlichungen/DE/Massnahmen/60b_KWG_84_WpIG_und_57_GwG/meldung_2026_11_18_kt_bank_ag.html", stand: "06.12.2026" },
    // SEO118 Runde 14 (09.12.2026, Elias SEO118-07 „Trustpilot hier wieder raus“, Liste runde14a.md Punkt 6): Trustpilot gestrichen, Noten aus seriösen Quellen dazu.
    { aussage: "Bewertung der App KT Bank Mobile Banking im App Store", quelle: "App-Store-Seite der KT Bank Mobile Banking App", url: "https://apps.apple.com/de/app/kt-bank-mobile-banking/id1345993618", stand: "09.12.2026" },
    { aussage: "Geld auf das KT Girokonto kommt nur per Überweisung von einem anderen Konto", quelle: "Fragen zum GiroKonto der KT Bank AG", url: "https://www.kt-bank.de/kundenservice/faq/girokonto/", stand: "09.12.2026" },
    { aussage: "Note der KT Bank bei Bankingcheck aus 24 Kundenbewertungen", quelle: "Bankingcheck-Seite der KT Bank", url: "https://www.bankingcheck.de/banken/kt-bank", stand: "09.12.2026" },
    // Google Play steht mit Link in der Notentabelle (höchstens 8 Zeilen hier).
    { aussage: "Note 2,7 und Platz 13 im Vergleich kostenloser Girokonten ohne Mindesteingang", quelle: "Girokonto-Vergleich ohne Mindesteingang von Finanzfluss", url: "https://www.finanzfluss.de/vergleich/girokonto/kostenlos-ohne-mindesteingang/", stand: "01.12.2026" },
    { aussage: "Anteil positiver und negativer Kundenberichte zur KT Bank bei Finanztip", quelle: "Erfahrungsseite zur KT Bank bei Finanztip", url: "https://www.finanztip.de/erfahrungen/kt-bank/", stand: "06.12.2026" },
  ],
  "norisbank-erfahrungen": [
    { aussage: "Das Top-Girokonto der Norisbank zahlt keine Guthabenzinsen, Zinsen gibt es auf dem Top-Zinskonto", quelle: "Preis- und Leistungsverzeichnis der Norisbank", url: "https://www.norisbank.de/dam/norisbank/de/shared/pdf/Preis_und_Leistungsverzeichnis.pdf", stand: "05.11.2026" },
    { aussage: "Einen Dispo räumt die Norisbank nur auf Antrag und nach Prüfung der Bonität ein", quelle: "Informationen und Bedingungen der Norisbank zum Girokonto", url: "https://www.norisbank.de/dam/norisbank/de/shared/pdf/150_Informationen_und_Bedingungen.pdf", stand: "14.10.2026" },
    /* SEO118 Runde 14 (Test quellenAbschnitt: höchstens 8 Zeilen): die zwei Finanzfluss-Aussagen in einer Zeile; Fragen zur Sicherheit und Google Play stehen als Link im Text. */
    { aussage: "Finanzfluss führt die Norisbank im Girokonto-Vergleich auf Platz 1 mit der Note sehr gut und das Top-Zinskonto als kostenloses Unterkonto mit Zinsen", quelle: "Girokonto-Vergleich von Finanzfluss", url: "https://www.finanzfluss.de/vergleich/girokonto/", stand: "06.12.2026" },
    // SEO118 Runde 14 (09.12.2026, Elias SEO118-07 „Trustpilot kannst du raus“, Liste runde14a.md Punkt 7): Trustpilot gestrichen, Noten aus seriösen Quellen dazu.
    { aussage: "Kontoführung 0 € ohne Mindestgeldeingang für Neukunden ab 01.12.2026, für Bestandskunden ab 01.01.2027", quelle: "Pressemitteilung der Norisbank vom 01.12.2026", url: "https://www.norisbank.de/ueber-uns/presse/aktuelles/presseinformation-norisbank-top-girokonto-kostenlos.html", stand: "09.12.2026" },
    { aussage: "Note der Norisbank bei Bankingcheck aus 880 Kundenbewertungen", quelle: "Bankingcheck-Seite der Norisbank", url: "https://www.bankingcheck.de/banken/norisbank", stand: "09.12.2026" },
    { aussage: "Urteil zum Girokonto bei einer normalen Bank, wenn es keine echte Alternative gibt", quelle: H },
    { aussage: "Bewertung der App norisbank im App Store", quelle: "App-Store-Seite der App norisbank Mobile", url: "https://apps.apple.com/de/app/norisbank-mobile/id425156857", stand: "06.12.2026" },
    { aussage: "Kundenberichte zur Norisbank bei Finanztip zu App, Service und Online-Umzug", quelle: "Erfahrungsseite zur Norisbank bei Finanztip", url: "https://www.finanztip.de/erfahrungen/norisbank/", stand: "06.12.2026" },
  ],
  /* GS1 (13.12.2026): S Broker Erfahrungen, gelesen am 13.12.2026; höchstens 8 Zeilen (Test quellenAbschnitt). */
  "s-broker-erfahrungen": [
    { aussage: "Guthabenzins 0,00 Prozent auf dem Verrechnungskonto, Depotführung 0 Euro, Sofortorder 0,95 Euro, Sparpläne ab 5 Euro ohne Ausführungsentgelt", quelle: "Preisübersicht von S Broker", url: "https://www.sbroker.de/handel/preisuebersicht", stand: "13.12.2026" },
    { aussage: "Bei einem Verrechnungskonto beim S Broker wird das Tagesgeldkonto KontoPlus bei der Depoteröffnung mit eröffnet; Voraussetzungen ab 18 Jahren und ein Girokonto bei einer Sparkasse oder Bank", quelle: "Wertpapierdepot beim S Broker", url: "https://www.sbroker.de/handel/depots-konten/depots-uebersicht/wertpapierdepot", stand: "13.12.2026" },
    { aussage: "Welche Halal ETFs und Fonds beim S Broker kaufbar sind", quelle: "Wertpapiersuche von S Broker", url: "https://www.sbroker.de/", stand: "11.11.2026" },
    { aussage: "DepotPlus nutzt das Girokonto des Kunden als externes Verrechnungskonto, Depotführung entgeltfrei", quelle: "AGB und Preisübersicht des S Broker DepotPlus, gültig ab 17.11.2026", url: "https://www.sbroker.de/fileadmin/redaktion/pdf/DepotPlus/Preisblatt_DepotPlus.pdf", stand: "13.12.2026" },
    { aussage: "Anteil positiver und negativer Kundenberichte zum S Broker bei Finanztip", quelle: "Erfahrungsseite zum S Broker bei Finanztip", url: "https://www.finanztip.de/erfahrungen/s-broker/", stand: "13.12.2026" },
    { aussage: "Note sehr gut (4,3) für das S Broker Direkt-Depot", quelle: "Depot-Vergleich von Finanzfluss", url: "https://www.finanzfluss.de/vergleich/depot/", stand: "13.12.2026" },
    { aussage: "Ablauf des Depotübertrags zum S Broker", quelle: "Depotübertrag beim S Broker", url: "https://sbroker.de/service/leistungen/depotuebertrag", stand: "13.12.2026" },
  ],
  "traders-place-erfahrungen": [
    { aussage: "Verrechnungskonto bei Traders Place mit 0 Prozent Guthabenzins, Zinsen nur auf dem Zinskonto", quelle: "Konditionen von Traders Place", url: "https://tradersplace.de/konditionen", stand: "09.12.2026" },
    { aussage: "Welche Halal ETFs, Sukuk und Edelmetalle bei Traders Place kaufbar sind", quelle: "Wertpapiersuche von Traders Place", url: "https://www.tradersplace.de/wertpapiersuche", stand: "16.10.2026" },
    { aussage: "Finanzfluss führt Traders Place im Depot-Vergleich auf Platz 1 mit der Note sehr gut", quelle: "Depot-Vergleich von Finanzfluss", url: "https://www.finanzfluss.de/vergleich/depot/", stand: "06.12.2026" },
    { aussage: "Finanzfluss nennt kostenlose Depotführung und ETF-Sparpläne ab 1 € ohne Gebühr bei Traders Place", quelle: "Depot-Vergleich von Finanzfluss", url: "https://www.finanzfluss.de/vergleich/depot/", stand: "06.12.2026" },
    { aussage: "Traders Place wirbt mit Handel ab 0 € zuzüglich marktüblicher Spreads", quelle: "Startseite von Traders Place", url: "https://www.tradersplace.de/", stand: "06.12.2026" },
    { aussage: "Sternebewertung und Zahl der Bewertungen von Traders Place bei Trustpilot", quelle: "Trustpilot-Seite von Traders Place", url: "https://de.trustpilot.com/review/tradersplace.de", stand: "06.12.2026" },
    { aussage: "Bewertung der Traders Place App im App Store", quelle: "App-Store-Seite der Traders Place App", url: "https://apps.apple.com/de/app/traders-place/id6450201119", stand: "06.12.2026" },
    { aussage: "Kundenberichte zu Kosten, Service und Depotübertrag bei Traders Place auf Finanztip", quelle: "Erfahrungsseite zu Traders Place bei Finanztip", url: "https://www.finanztip.de/erfahrungen/traders-place/", stand: "06.12.2026" },
  ],
  "halal-investieren": [
    { aussage: "Urteil des Gelehrten zu Aktien, Geschäftszweck der Firma und Umgang mit Geld und Schulden", quelle: H },
    { aussage: "Urteil des Gelehrten zu Zinsen auf dem Guthaben und zum Spenden der Zinsen", quelle: H },
    { aussage: "Urteil des Gelehrten zu Broker-Kredit (Margin) sowie zu Optionen, Futures und Swaps", quelle: H },
    { aussage: "Die MSCI Islamic Indizes schließen Banken, Versicherungen, Alkohol und Glücksspiel aus", quelle: "Methodik der MSCI Islamic Index Series", url: "https://www.msci.com/index/methodology/latest/Islamic", stand: "08.12.2026" },
    { aussage: "Guthabenzins 0,00 Prozent im Jahr beim Depot der flatex Bank", quelle: "Formular der flatex Bank zu den Zinsen", url: "https://konto.flatex.de/formularcenter_bank/public/1300100.pdf", stand: "06.12.2026" },
    { aussage: "Bei den iShares Islamic ETFs spendet der Fonds den kleinen unreinen Anteil selbst", quelle: "Verkaufsprospekt der iShares II plc vom 30.11.2026", url: "https://www.blackrock.com/ch/individual/en/literature/prospectus/ishares-ii-plc-prospectus-en.pdf" },
    /* SEO117 Runde 3: Raten-Tabelle (Monatskurse) und Krypto-Zeile der Tabelle „Auf einen Blick“. */
    { aussage: "Wert eines Sparplans mit 50, 100 oder 500 Euro im Monat über fünf Jahre im iShares MSCI World Islamic, nur Kursgewinn", quelle: "Monatskurse von Yahoo Finance, in Euro umgerechnet", url: "https://finance.yahoo.com/", stand: "08.12.2026" },
    { aussage: "Bitcoin und Ether: Sharia-Analyse ohne Einwand, ausdrücklich eine vorläufige Recherche und keine Fatwa", quelle: "Shariyah Review Bureau, Analysen zu Bitcoin und Ether", url: "https://shariyah.net/cryptocurrencies/bitcoin/", stand: "08.12.2026" },
  ],
  /* SEO118 Runde 14 (09.12.2026): die zwei Versus-Seiten gehen live (Elias SEO118-07), Quellen aus den Belegen der Depotdaten (depotRatgeber, Feld quellen), S Broker zuerst. */
  "s-broker-vs-trade-republic": [
    { aussage: "Guthabenzins 0,00 Prozent auf dem Verrechnungskonto bei S Broker", quelle: "Preisübersicht von S Broker", url: "https://www.sbroker.de/handel/preisuebersicht", stand: "19.09.2026" },
    { aussage: "Welche Halal ETFs und Fonds bei S Broker kaufbar sind", quelle: "Wertpapiersuche von S Broker", url: "https://www.sbroker.de/", stand: "11.11.2026" },
    { aussage: "Bei Trade Republic laufen Zinsen erst, wenn du sie in der App einschaltest", quelle: "Zinsseite von Trade Republic", url: "https://traderepublic.com/de-de/zinsen", stand: "20.09.2026" },
    { aussage: "Welche Halal ETFs, Fonds und islamischen Anleihen bei Trade Republic kaufbar sind", quelle: "Wertpapierliste von Trade Republic", url: "https://assets.traderepublic.com/assets/files/DE/Instrument_Universe_DE_de.pdf", stand: "15.09.2026" },
    { aussage: "Das Depot bei Trade Republic kostet keine Depotgebühr", quelle: "Hilfeseite von Trade Republic zu den Gebühren", url: "https://traderepublic.com/de-de/support", stand: "06.10.2026" },
    { aussage: "Bei Smartbroker+ sind Depot und Konto kostenlos, eine Order bei gettex kostet 0 € ab 500 € Ordervolumen und darunter 1 €", quelle: "Konditionen von Smartbroker+", url: "https://www.smartbrokerplus.de/de-de/konditionen/", stand: "06.10.2026" },
    { aussage: "Welche Halal ETFs und Fonds bei Smartbroker+ kaufbar sind", quelle: "Startseite und Wertpapiersuche von Smartbroker+", url: "https://www.smartbrokerplus.de/", stand: "21.10.2026" },
  ],
  "scalable-capital-vs-trade-republic": [
    { aussage: "Guthabenzins 0,00 Prozent auf dem Verrechnungskonto bei S Broker", quelle: "Preisübersicht von S Broker", url: "https://www.sbroker.de/handel/preisuebersicht", stand: "19.09.2026" },
    { aussage: "Welche Halal ETFs und Fonds bei S Broker kaufbar sind", quelle: "Wertpapiersuche von S Broker", url: "https://www.sbroker.de/", stand: "11.11.2026" },
    { aussage: "Scalable Capital zahlt 0 Prozent auf den Verrechnungskonten", quelle: "Zinsübersicht von Scalable Capital", url: "https://de.scalable.capital/zinsuebersicht", stand: "28.09.2026" },
    { aussage: "Im FREE Broker von Scalable Capital kostet ein Trade 0,99 €", quelle: "Factsheet von Scalable Capital", url: "https://media.scalable.capital/documents/sc-factsheet-de.pdf", stand: "09.12.2026" },
    { aussage: "Welche Halal ETFs und Fonds bei Scalable Capital kaufbar sind", quelle: "Seite von Scalable Capital", url: "https://de.scalable.capital", stand: "28.09.2026" },
    { aussage: "Bei Trade Republic laufen Zinsen erst, wenn du sie in der App einschaltest", quelle: "Zinsseite von Trade Republic", url: "https://traderepublic.com/de-de/zinsen", stand: "20.09.2026" },
    { aussage: "Welche Halal ETFs, Fonds und islamischen Anleihen bei Trade Republic kaufbar sind", quelle: "Wertpapierliste von Trade Republic", url: "https://assets.traderepublic.com/assets/files/DE/Instrument_Universe_DE_de.pdf", stand: "15.09.2026" },
    { aussage: "Das Depot bei Trade Republic kostet keine Depotgebühr", quelle: "Hilfeseite von Trade Republic zu den Gebühren", url: "https://traderepublic.com/de-de/support", stand: "06.10.2026" },
  ],
  "revolut-halal": [
    { aussage: "Revolut zahlt keine Zinsen auf die Einlagen auf dem Girokonto, Zinsen gibt es in eigenen zinstragenden Produkten", quelle: "AGB für Privatkunden von Revolut, Abschnitt 2", url: "https://www.revolut.com/de-DE/legal/terms/", stand: "23.09.2026" },
    { aussage: "Kontoführung 0 € im Standard-Konto, eingeräumte und geduldete Kontoüberziehung nicht verfügbar", quelle: "Entgeltinformation Girokonto der Revolut Bank UAB, Zweigniederlassung Deutschland, gültig ab 05.11.2025", url: "https://cdn.revolut.com/terms_and_conditions/pdf/entgeltinformation_revolut_bank_uab_zweigniederlassung_deutschland_6d6dd2df_1.1.1_1762355972_de.pdf", stand: "13.12.2026" },
    { aussage: "Das Tagesgeld ist ein selbst eröffnetes Unterkonto mit Zinsen, kündbar jederzeit, bei Schließung gehen Guthaben und Zinsen aufs Hauptkonto", quelle: "Bedingungen für Tagesgeldkonten der Revolut Bank UAB", url: "https://cdn.revolut.com/terms_and_conditions/pdf/bedingungen_f_r_tagesgeldkonten_429da2d7_1.0.0_1748330745_de.pdf", stand: "13.12.2026" },
    { aussage: "Revolut bietet CFDs an, gehebelte Verträge mit hohem Verlustrisiko", quelle: "Trading-Bedingungen für Differenzkontrakte von Revolut, gültig ab 29.12.2025", url: "https://cdn.revolut.com/terms_and_conditions/pdf/trading_bedingungen_f_r_differenzkontrakte_f530a9c3_1.1.0_1766044704_de.pdf", stand: "13.12.2026" },
    { aussage: "Krypto-Staking läuft automatisch und lässt sich mit dem Schalter Auto-earn abschalten", quelle: "Hilfeseite von Revolut zum Auto-Staking", url: "https://help.revolut.com/en-DE/help/wealth/cryptocurrencies/crypto-staking/auto-staking/", stand: "21.09.2026" },
    { aussage: "Order bei Revolut: 0,25 % des Orderbetrags, mindestens 1 €, eine Order im Monat ohne Gebühr im Standard-Konto", quelle: "Hilfeseite von Revolut zu den Handelsgebühren", url: "https://help.revolut.com/de-DE/help/wealth/stocks/trading-stocks/trading-fees/what-fees-will-i-be-charged-for-my-trading/", stand: "06.10.2026" },
    { aussage: "Zinsen sind Riba, Zinsen zu spenden macht ein verzinstes Konto nicht erlaubt", quelle: H },
  ],
  "n26-halal": [
    { aussage: "Zinsen gibt es bei N26 nur auf dem separaten Tagesgeldkonto, das du nach dem N26 Konto selbst eröffnest", quelle: "Hilfeseite von N26 zum Tagesgeldkonto", url: "https://support.n26.com/de-de/app-und-produkte/savings-und-invest/was-ist-das-n26-tagesgeldkonto-de-iban", stand: "13.12.2026" },
    { aussage: "Kontoführung 0 € im Girokonto, eingeräumte und geduldete Kontoüberziehung je 13,4 % p.a.", quelle: "Entgeltinformation Girokonto der N26 Bank SE, Datum 19.11.2026", url: "https://docs.n26.com/legal/01+DE/02+ZKG/de/13zkg-pricelist-standard-account-de.pdf", stand: "13.12.2026" },
    { aussage: "Den Dispokredit beantragst du nur in der App, er lässt sich dort jederzeit kündigen", quelle: "Hilfeseite von N26 zum Dispokredit", url: "https://support.n26.com/de-de/app-und-produkte/dispokredit-und-kredit/wie-bekomme-ich-einen-dispokredit", stand: "13.12.2026" },
    { aussage: "Spaces sind Unterkonten, die parallel zum Hauptkonto existieren", quelle: "Seite von N26 zu den Spaces", url: "https://n26.com/de-de/spaces", stand: "13.12.2026" },
    { aussage: "Aktien, ETFs und ETCs bei N26, Order 0,90 €, Depot und ETF-Sparplan ohne Gebühr, Liste der kaufbaren Halal ETFs", quelle: "Seite von N26 zu Aktien und ETFs", url: "https://n26.com/de-de/aktien-und-etfs", stand: "13.12.2026" },
    { aussage: "Krypto kaufen, verkaufen und tauschen in der App, Risikohinweis zum Totalverlust", quelle: "Seite von N26 zu Krypto", url: "https://n26.com/de-de/krypto", stand: "13.12.2026" },
    { aussage: "Die N26 Bank SE ist Mitglied der Entschädigungseinrichtung deutscher Banken, Einlagen bis 100.000 € erstattet", quelle: "Preis- und Leistungsverzeichnis von N26", url: "https://docs.n26.com/legal/01+DE/01+Account/de/13account-pricelist-de.pdf", stand: "13.12.2026" },
    { aussage: "Zinsen sind Riba, Zinsen zu spenden macht ein verzinstes Konto nicht erlaubt", quelle: H },
  ],
  "trade-republic-halal": [
    { aussage: "Bei Trade Republic laufen Zinsen erst nach dem Einschalten und lassen sich in der App deaktivieren", quelle: "Zinsseite von Trade Republic", url: "https://traderepublic.com/de-de/zinsen", stand: "19.09.2026" },
    { aussage: "Welche Halal ETFs und Fonds bei Trade Republic kaufbar sind", quelle: "Wertpapierliste von Trade Republic", url: "https://assets.traderepublic.com/assets/files/DE/Instrument_Universe_DE_de.pdf", stand: "15.09.2026" },
    { aussage: "Urteil des Gelehrten zu Zinsen auf dem Guthaben und zum Spenden der Zinsen", quelle: H },
    { aussage: "Urteil des Gelehrten zu Broker-Kredit (Margin) sowie zu Optionen, Futures und Swaps", quelle: H },
    { aussage: "Guthabenzins 0,00 Prozent auf dem Verrechnungskonto bei S Broker", quelle: "Preisübersicht von S Broker", url: "https://www.sbroker.de/handel/preisuebersicht", stand: "19.09.2026" },
    { aussage: "Guthabenzins 0,00 Prozent im Jahr beim Depot der flatex Bank", quelle: "Formular der flatex Bank zu den Zinsen", url: "https://konto.flatex.de/formularcenter_bank/public/1300100.pdf", stand: "20.09.2026" },
    { aussage: "Guthabenzins 0 Prozent auf den Verrechnungskonten bei Scalable Capital", quelle: "Zinsübersicht von Scalable Capital", url: "https://de.scalable.capital/zinsuebersicht", stand: "28.09.2026" },
    { aussage: "Guthabenzins 0 Prozent auf dem EUR-Verrechnungskonto bei Traders Place", quelle: "Konditionen von Traders Place", url: "https://tradersplace.de/konditionen", stand: "09.12.2026" },
    /* SEO118 R10 B1: Frage zum Girokonto; Wortlaut „Eingeräumte Kontoüberziehung: Dienst nicht verfügbar / Geduldete Kontoüberziehung: Dienst nicht verfügbar“ und
       „Ausgabe einer Debitkarte“ (vergleichKorrekturenDaten.ts, gelesen 23.09. und 27.09.2026). */
    { aussage: "Beim Girokonto von Trade Republic gibt es keine eingeräumte und keine geduldete Überziehung", quelle: "Entgeltinformation zum Girokonto von Trade Republic", url: "https://assets.traderepublic.com/assets/files/FeeInformation_PaymentAccount_de.pdf", stand: "27.09.2026" },
  ],
  "trade-republic-alternative": [
    { aussage: "Welche Halal ETFs, Fonds und Sukuk bei Trade Republic kaufbar sind und welche fehlen", quelle: "Wertpapierliste von Trade Republic", url: "https://assets.traderepublic.com/assets/files/DE/Instrument_Universe_DE_de.pdf", stand: "15.09.2026" },
    { aussage: "Bei Trade Republic laufen Zinsen erst nach dem Einschalten", quelle: "Zinsseite von Trade Republic", url: "https://traderepublic.com/de-de/zinsen", stand: "19.09.2026" },
    { aussage: "Guthabenzins 0,00 Prozent auf dem Verrechnungskonto bei S Broker", quelle: "Preisübersicht von S Broker", url: "https://www.sbroker.de/handel/preisuebersicht", stand: "19.09.2026" },
    { aussage: "Guthabenzins 0,00 Prozent im Jahr beim Depot der flatex Bank", quelle: "Formular der flatex Bank zu den Zinsen", url: "https://konto.flatex.de/formularcenter_bank/public/1300100.pdf", stand: "20.09.2026" },
    { aussage: "Zinsen gibt es bei Smartbroker+ nur auf dem Zinskonto, das du eigens eröffnen müsstest", quelle: "Konditionen von Smartbroker+", url: "https://www.smartbrokerplus.de/de-de/konditionen/", stand: "20.09.2026" },
    { aussage: "Guthabenzins 0 Prozent auf den Verrechnungskonten bei Scalable Capital", quelle: "Zinsübersicht von Scalable Capital", url: "https://de.scalable.capital/zinsuebersicht", stand: "28.09.2026" },
    { aussage: "Guthabenzins 0 Prozent auf dem EUR-Verrechnungskonto bei Traders Place", quelle: "Konditionen von Traders Place", url: "https://tradersplace.de/konditionen", stand: "09.12.2026" },
    { aussage: "Das Guthaben auf dem Verrechnungskonto von tradegate.direct wird nicht verzinst, so teilt es der Support schriftlich mit", quelle: "Dokumente von tradegate.direct", url: "https://tradegate.direct/?showDocuments=true", stand: "21.09.2026" },
  ],
  // SEO117 R5 (08.12.2026): /blog/depot-eroeffnen, Zinsen je Depot wie auf /blog/trade-republic-alternative.
  "depot-eroeffnen": [
    { aussage: "Urteil des Gelehrten zu Zinsen auf dem Guthaben und zu Krediten des Brokers (Margin)", quelle: H },
    { aussage: "Guthabenzins 0,00 Prozent auf dem Verrechnungskonto bei S Broker", quelle: "Preisübersicht von S Broker", url: "https://www.sbroker.de/handel/preisuebersicht", stand: "19.09.2026" },
    { aussage: "Guthabenzins 0,00 Prozent auf dem Cash-Konto bei flatex, Order ab 5,90 Euro zuzüglich Fremdkostenpauschale je nach Handelsplatz", quelle: "Preis- und Leistungsverzeichnis von flatex, gültig ab 20.11.2026", url: "https://konto.flatex.de/formularcenter_bank/public/1300100.pdf", stand: "08.12.2026" },
    { aussage: "Zinsen gibt es bei Smartbroker+ nur auf dem Zinskonto, das du eigens eröffnen müsstest", quelle: "Konditionen von Smartbroker+", url: "https://www.smartbrokerplus.de/de-de/konditionen/", stand: "20.09.2026" },
    { aussage: "Guthabenzins 0 Prozent auf den Verrechnungskonten bei Scalable Capital", quelle: "Zinsübersicht von Scalable Capital", url: "https://de.scalable.capital/zinsuebersicht", stand: "28.09.2026" },
    { aussage: "Guthabenzins 0 Prozent auf dem EUR-Verrechnungskonto bei Traders Place", quelle: "Konditionen von Traders Place", url: "https://tradersplace.de/konditionen", stand: "09.12.2026" },
    { aussage: "Bei Trade Republic laufen Zinsen erst nach dem Einschalten", quelle: "Zinsseite von Trade Republic", url: "https://traderepublic.com/de-de/zinsen", stand: "19.09.2026" },
    // SEO117 Runde 9, Prüfung A (09.12.2026): FAQ „Ist mein Geld im Depot sicher?“ (§ 8 Abs. 1 EinSiG, gelesen 09.12.2026: Deckungssumme 100 000 Euro)
    // in die Gesetzeszeile, die Liste trägt höchstens 8 Zeilen; § 20 Abs. 9 EStG gelesen 08.12.2026.
    { aussage: "Sparer-Pauschbetrag von 1.000 Euro im Jahr (§ 20 Absatz 9 Einkommensteuergesetz), gesetzliche Einlagensicherung für das Geld auf dem Verrechnungskonto bis 100.000 Euro (§ 8 Absatz 1 Einlagensicherungsgesetz)", quelle: "Einkommensteuergesetz und Einlagensicherungsgesetz", url: "https://www.gesetze-im-internet.de/einsig/__8.html", stand: "09.12.2026" },
  ],
  // SEO117 R5 (08.12.2026): /blog/kinderdepot, Seiten der Anbieter zum Kinderdepot per curl gelesen (Vault data/seo/seo117/writer/belege, r5/belege).
  "kinderdepot": [
    { aussage: "Kinderdepot bei flatex: beide Eltern brauchen ein eigenes flatex Depot, Geburtsurkunde, Zustimmung beider Eltern, ein Kinderdepot je Kind, Aktien, ETFs, Fonds und Anleihen", quelle: "Seite von flatex zum Kinderdepot", url: "https://www.flatex.de/kinderdepot/", stand: "08.12.2026" },
    { aussage: "Guthabenzins 0,00 Prozent auf dem Cash-Konto bei flatex", quelle: "Preis- und Leistungsverzeichnis von flatex, gültig ab 20.11.2026", url: "https://konto.flatex.de/formularcenter_bank/public/1300100.pdf", stand: "08.12.2026" },
    { aussage: "Kinderdepot bei Scalable Capital: zuerst ein Konto für alle Sorgeberechtigten, Sparplanausführung 0 Euro, Sparpaten, Tagesgeld und Festgeld als eigene Konten", quelle: "Seite von Scalable Capital zum Kinderdepot", url: "https://de.scalable.capital/kinderkonto", stand: "08.12.2026" },
    { aussage: "Guthabenzins 0 Prozent auf den Verrechnungskonten bei Scalable Capital", quelle: "Zinsübersicht von Scalable Capital", url: "https://de.scalable.capital/zinsuebersicht", stand: "08.12.2026" },
    { aussage: "Kinderdepot bei Traders Place: Sorgeberechtigte eröffnen online, Depot 0 Euro, Order bis 500 Euro 0,95 Euro, Kinder sehen ihr Depot und führen eine Watchlist", quelle: "Seite von Traders Place zum Kinderdepot", url: "https://tradersplace.de/angebot/uebersicht/kinderdepot", stand: "08.12.2026" },
    { aussage: "Guthabenzins 0 Prozent auf dem EUR-Verrechnungskonto bei Traders Place", quelle: "Konditionen von Traders Place", url: "https://tradersplace.de/konditionen", stand: "09.12.2026" },
    // SEO117 Runde 9, Prüfung A (09.12.2026): NV-Bescheinigung (§ 44a, gelesen 09.12.2026) in dieselbe Zeile, die Liste trägt höchstens 8 Zeilen.
    { aussage: "Grundfreibetrag von 12.348 Euro ab dem Jahr 2026 (§ 32a Absatz 1), Sparer-Pauschbetrag von 1.000 Euro im Jahr (§ 20 Absatz 9), mit einer Nichtveranlagungsbescheinigung vom Finanzamt zieht der Broker keine Steuer ab (§ 44a Absatz 1 Satz 4 und Absatz 2 Satz 1 Nummer 2)", quelle: "Einkommensteuergesetz", url: "https://www.gesetze-im-internet.de/estg/__32a.html", stand: "09.12.2026" },
    // GS1 Nr. 9 (13.12.2026): Frühstart-Rente aus den Fragen und Antworten des BMF; BGB-Zeile entfällt (Höchstzahl 8), § 1626 und § 1642 sind im Text der Frage je verlinkt.
    { aussage: "Frühstart-Rente: Gesetz am 16. Oktober 2026 beschlossen, Start am 1. Januar 2027, 10 Euro im Monat für Kinder von 6 bis 18 Jahren in einen Standarddepot-Vertrag Altersvorsorge, bestehende Kinderdepots können sie nicht aufnehmen, zwei Fonds, Auszahlung nicht vor 65", quelle: "Fragen und Antworten des Bundesfinanzministeriums zur Frühstartrente", url: "https://www.bundesfinanzministerium.de/Content/DE/FAQ/fruehstart-rente.html", stand: "13.12.2026" },
  ],
  // GS1 Nr. 6 (13.12.2026): /blog/altersvorsorge-halal. Gesetzeslage aus den Fragen und Antworten des Bundesfinanzministeriums (Stand der Seite 25.11.2026), Anbieter-Seiten per curl gelesen
  // am 13.12.2026, religiöse Aussagen nur mit Gremium und Link (IIFA, AAOIFI, IslamQA). Hourani steht nicht auf der Seite.
  "altersvorsorge-halal": [
    { aussage: "Altersvorsorgedepot ohne Garantie, Positivliste, Standarddepot mit zwei Fonds, Garantieprodukt, Grundzulage bis 540 Euro, Kinderzulage bis 300 Euro, Berufseinsteigerbonus 200 Euro, Riester-Bestandsschutz und Wechsel, Rürup nicht übertragbar, Betriebsrente über Direktversicherung, Pensionskasse und Pensionsfonds, Arbeitgeberzahlungen aufs Altersvorsorgedepot, Start am 1. Januar 2027", quelle: "Fragen und Antworten des Bundesfinanzministeriums zur Reform der geförderten privaten Altersvorsorge", url: "https://www.bundesfinanzministerium.de/Content/DE/FAQ/reform-der-privaten-altersvorsorge.html", stand: "13.12.2026" },
    { aussage: "Altersvorsorgedepot bei flatex mit den Modellen Core, Plus und Flex, Kosten, Fondsauswahl und Start", quelle: "Seite von flatex zum Altersvorsorgedepot", url: "https://www.flatex.de/altersvorsorgedepot/", stand: "13.12.2026" },
    { aussage: "Altersvorsorgedepot bei Smartbroker+ mit Standarddepot und freiem Depot, Kosten, erlaubte Anlagen bis Risikoklasse 5 und Start", quelle: "Seite von Smartbroker+ zum Altersvorsorgedepot", url: "https://www.smartbrokerplus.de/de-de/altersvorsorgedepot/", stand: "13.12.2026" },
    { aussage: "Altersvorsorgedepot bei Scalable Capital mit Standarddepot und Selbst entscheiden, Kosten und Start", quelle: "Seite von Scalable Capital zum Altersvorsorgedepot", url: "https://de.scalable.capital/altersvorsorgedepot", stand: "13.12.2026" },
    { aussage: "Der kommerzielle Versicherungsvertrag mit fester Prämie ist verboten, die genossenschaftliche Versicherung ist die Alternative", quelle: "Internationale Islamische Fiqh-Akademie, Beschluss 9 (9/2) zu Versicherung und Rückversicherung, 1985", url: "https://iifa-aifi.org/en/32229.html", stand: "13.12.2026" },
    { aussage: "Ausgabe, Kauf und Handel mit verzinsten Anleihen sind verboten, auch bei staatlichen Emittenten", quelle: "Internationale Islamische Fiqh-Akademie, Beschluss 60 (11/6) zu Anleihen, 1990", url: "https://iifa-aifi.org/en/32428.html", stand: "13.12.2026" },
    { aussage: "Handel mit Anleihen ist verboten, auch bei staatlichen Anleihen", quelle: "AAOIFI Shari'ah Standard Nr. 21, Financial Paper (Shares and Bonds)", url: "https://aaoifi.com/wp-content/uploads/2020/08/SS-21-Financial-Paper-Shares-and-Bonds.pdf", stand: "13.12.2026" },
    { aussage: "Pflichtbeteiligung an einer Rentenkasse ist unbedenklich, freiwillige Beteiligung ist nicht erlaubt, weil sie auf Ungewissheit beruht und das Geld in Zinsbanken liegt", quelle: "IslamQA, Antwort 125698 zur Rentenkasse der Arbeiter", url: "https://islamqa.info/en/answers/125698/ruling-on-subscribing-to-the-workers-retirement-fund", stand: "13.12.2026" },
  ],
  // GS2 Nr. 7 (14.12.2026): /blog/vermoegenswirksame-leistungen-halal. Gesetz aus dem Amtlichen Lohnsteuer-Handbuch 2026 des Bundesfinanzministeriums (Anhang 30 I, Fünftes Vermögensbildungsgesetz),
  // Anbieter-Seiten per curl gelesen am 14.12.2026, Fondsdaten je ISIN im Portal der FNZ Bank, Zins mit Koran Sure 2 Vers 275 (wie zinsen-im-islam). Hourani steht nicht auf der Seite.
  // Höchstens 8 Zeilen (Test quellenAbschnitt): die Seiten ohne eigene Zeile (finvesto zu den 6,65 bis 40 Euro, comdirect, Commerzbank, BBBank, Smartbroker+, Scalable Capital, Consorsbank) und der Comgest-Prospekt sind eine gebündelte Zeile ohne Link, ihre Links stehen in der Tabelle und im Text. Zinsverbot: Verbraucherzentrale Berlin (vorhandene Quelle), Steuerpflicht der VL: § 2 Abs. 6 (gesetze-im-internet.de).
  "vermoegenswirksame-leistungen-halal": [
    { aussage: "Anlage in Fonds mit mindestens 60 Prozent Aktien, Sparvertrag über Wertpapiere mit sieben Jahren Sperrfrist und sechs Jahren Einzahlung, Verlangen des Arbeitnehmers ab 13 Euro im Monat, Arbeitnehmer-Sparzulage 20 Prozent auf bis zu 400 Euro, Einkommensgrenze 40.000 und 80.000 Euro, Antrag beim Finanzamt, Wegfall bei früherer Verfügung", quelle: "Fünftes Vermögensbildungsgesetz im Amtlichen Lohnsteuer-Handbuch 2026 des Bundesfinanzministeriums, Anhang 30 I", url: "https://ao.bundesfinanzministerium.de/lsth/2026/B-Anhaenge/Anhang-30/I/anhang-30-I.html", stand: "14.12.2026" },
    { aussage: "Vermögenswirksame Leistungen sind steuerpflichtige Einnahmen und Arbeitsentgelt in der Sozialversicherung, steuerfrei ist nur die Arbeitnehmersparzulage", quelle: "Fünftes Vermögensbildungsgesetz, § 2 Absatz 6, auf gesetze-im-internet.de", url: "https://ao.bundesfinanzministerium.de/lsth/2026/B-Anhaenge/Anhang-30/I/anhang-30-I.html", stand: "14.12.2026" },
    { aussage: "Handel ist erlaubt und Zins verboten in Sure 2 Vers 275", quelle: "Koran, Sure 2, Vers 275 auf quran.com", url: "https://quran.com/2/275", stand: "07.12.2026" },
    { aussage: "Das Zinsverbot (Riba) erkennen alle islamischen Rechtsschulen an, es gilt beim Sparen und bei der Kreditaufnahme", quelle: "Verbraucherinformation Islamic Finance der Verbraucherzentrale Berlin vom 16.06.2015", url: "https://www.verbraucherzentrale-berlin.de/sites/default/files/migration_files/media236385A.pdf", stand: "14.12.2026" },
    { aussage: "Bausparvertrag mit Guthabenzinsen in der Sparzeit und Darlehenszinsen in der Darlehenszeit", quelle: "Seite von Wüstenrot zum Bausparvertrag", url: "https://www.wuestenrot.de/bausparen/bausparvertrag-erklaert", stand: "14.12.2026" },
    { aussage: "VL-Fondssparplan im finvesto Depot für 12 Euro im Jahr, über 2.500 VL-fähige Fonds, Bescheinigung für den Arbeitgeber, sechs Jahre Einzahlung und nach höchstens einem Jahr Ruhezeit Auszahlung oder weiterer Vermögensaufbau", quelle: "Seite von finvesto zum VL-Fondssparplan", url: "https://www.finvesto.de/fonds-etfs/fonds-vl/", stand: "14.12.2026" },
    { aussage: "Bei elf der zwölf Halal ETFs und Fonds aus unserer Liste steht in den Fondsdaten bei finvesto VL-fähig Nein, beim Comgest Growth Europe S Ja", quelle: "Fondsdaten der FNZ Bank im Portal von finvesto zum Comgest Growth Europe S EUR Acc", url: "https://portal.fnz.de/finvesto-md/p/Fonds/IE00B4ZJ4634", stand: "14.12.2026" },
    { aussage: "Leistungen der Arbeitgeber meist zwischen 6,65 und 40 Euro im Monat (finvesto); VL-FondsDepot von comdirect mit mehr als 1.000 Fonds und 500 ETFs, Banksparplan zu einem festen Zinssatz ohne staatliche Förderung; Wertpapier-Sparpläne der Commerzbank für VL bis zu 40 Euro im Monat; VL-Depot der BBBank bei Union Investment", quelle: "Seiten und Unterlagen der Anbieter", stand: "14.12.2026" },
    { aussage: "Smartbroker+ bietet keine VL-fähigen Produkte an; bei Scalable Capital und der Consorsbank können keine vermögenswirksamen Leistungen angelegt werden", quelle: "Seiten und Unterlagen der Anbieter", stand: "14.12.2026" },
    { aussage: "Comgest Growth Europe S ist der einzige Shariah Fund von Comgest, das Shariah Supervisory Board stellt Amanie Advisors (Verkaufsprospekt von Comgest Growth plc vom 21. Mai 2025)", quelle: "Seiten und Unterlagen der Anbieter", stand: "14.12.2026" },
  ],
  "trade-republic-depotuebertrag": [
    { aussage: "Sparpläne und Limit-Orders im alten Depot beenden, bevor die Wertpapiere übertragen werden", quelle: "Ratgeber von Finanztip zum Depotübertrag von Trade Republic", url: "https://www.finanztip.de/wertpapierdepot/depotwechsel/depotuebertrag-trade-republic/", stand: "15.01.2026" },
    { aussage: "Die meisten Banken und Broker nehmen nur Wertpapiere an, die bei ihnen handelbar sind", quelle: "Ratgeber von Finanztip zum Depotwechsel", url: "https://www.finanztip.de/wertpapierdepot/depotwechsel/", stand: "10.12.2025" },
    { aussage: "Zinsen bei Trade Republic abschalten über Cash, Kachel Zinsen, Verwalten und Deaktivieren", quelle: "Zinsseite von Trade Republic", url: "https://traderepublic.com/de-de/zinsen", stand: "19.09.2026" },
    { aussage: "Urteil des Gelehrten zu Zinsen auf dem Guthaben, zu Margin-Krediten und zur Wahl der Firmen", quelle: H },
    { aussage: "Ein Depotübertrag soll nach Vorgabe der BaFin innerhalb von längstens drei Wochen ausgeführt werden", quelle: "FAQ der BaFin zum Depotübertrag" },
    { aussage: "Die alte Bank darf für den Depotwechsel keine Gebühren verlangen, so der Bundesgerichtshof 2004", quelle: "Wissensseite der Verbraucherzentrale zum Wertpapierdepot" },
  ],
  "goldsparplan": [
    { aussage: "Gold-ETC der Royal Mint hat ein jährliches Shariah-Zertifikat von Amanie Advisors", quelle: "Shariah-Zertifikat 2025 zum Royal Mint ETC bei HANetf", url: "https://hanetf.com/wp-content/assets/The%20Royal%20Mint%20ETC%20-%20Shariah%20Compliance%20Cert%20-%202025.pdf", stand: "06.12.2026" },
    { aussage: "Beim Royal Mint ETC lösen Privatanleger Barren und Münzen ein, das Gold liegt in Wales", quelle: "Produktseite des Royal Mint Responsibly Sourced Physical Gold ETC bei HANetf", url: "https://hanetf.com/de/fund/rmau-the-royal-mint-responsibly-sourced-physical-gold-etc/", stand: "06.12.2026" },
    { aussage: "INAIA nennt für die Lagerung 1 € im Monat und Tresore in Deutschland und der Schweiz", quelle: "Seite zum Gold Dinar von INAIA", url: "https://www.inaia.finance/en/gold-dinar/", stand: "16.09.2026" },
    { aussage: "INAIA lässt den Sparplan von Minhaj Shari'ah Financial Advisory nach AAOIFI-Kriterien prüfen", quelle: "Seite zum Gold Dinar von INAIA", url: "https://www.inaia.finance/en/gold-dinar/", stand: "16.09.2026" },
    { aussage: "Bundesfinanzhof entschied 2020 zur Steuer auf Papiere mit Anspruch auf Lieferung physischen Goldes", quelle: "Entscheidung des Bundesfinanzhofs vom 16.06.2020 (VIII R 7/17)", url: "https://www.bundesfinanzhof.de/de/entscheidung/entscheidungen-online/detail/STRE202010206/", stand: "06.12.2026" },
    { aussage: "Einordnung von Sparplan-Verträgen und Abschlussgebühren bei Gold, Position des Gelehrten", quelle: H },
    /* SEO117 Runde 3: Mindestrate von INAIA und die Rechnung „50 € im Monat in Gold“. */
    { aussage: "INAIA: Sparpläne auf Gold und Silber ab 25 € im Monat", quelle: "Seite zu den Sparplänen von INAIA", url: "https://www.inaia.finance/de/sparplan/", stand: "08.12.2026" },
    { aussage: "Wert von 50 € im Monat im Royal-Mint-ETC nach 1, 3 und 5 Jahren", quelle: "Monatskurse von Yahoo Finance, in Euro umgerechnet", url: "https://finance.yahoo.com/", stand: "08.12.2026" },
  ],
  "halal-aktien": [
    { aussage: "Zwei Schritte je Aktie, erst Geschäftszweck der Firma, dann Umgang mit Geld, Position des Gelehrten", quelle: H },
    { aussage: "Urteil des Gelehrten zum Hebel beim Handel", quelle: H },
    { aussage: "Urteil des Gelehrten zu Wertpapierkredit und Margin beim Broker", quelle: H },
    { aussage: "Urteil des Gelehrten zu Optionen, Futures und Swaps", quelle: H },
    { aussage: "Einzelprüfung der Aktien meiner Liste durch Musaffa nach Kriterien auf Basis von AAOIFI", quelle: "Halal-Screening von Musaffa, Einzelprüfung der Aktien", stand: "01.11.2026" },
    { aussage: "Guthabenzins 0,00 Prozent auf dem Verrechnungskonto bei S Broker", quelle: "Preisübersicht von S Broker", url: "https://www.sbroker.de/handel/preisuebersicht", stand: "19.09.2026" },
    /* SEO117 Runde 3: die drei Grenzen und die Reinigung der Dividende nach der Methodik von Musaffa (Zitate in HalalAktien.tsx bei MUSAFFA_GRENZEN). */
    { aussage: "Grenzen der Prüfung: höchstens 5 Prozent verbotene Einnahmen, je höchstens 30 Prozent Geldanlagen und Schulden mit Zinsen vom Börsenwert; Reinigung der Dividende", quelle: "Methodik von Musaffa nach dem Standard der AAOIFI", url: "https://musaffa.com/shariah-compliance", stand: "08.12.2026" },
  ],
  "girokonto-ohne-zinsen": [
    { aussage: "Urteil des Gelehrten zu Tagesgeld, Festgeld und Sparbuch mit festem Zinssatz", quelle: H },
    { aussage: "Urteil des Gelehrten zum Girokonto bei einer normalen Bank und zur fehlenden Alternative", quelle: H },
    { aussage: "Positionen des Gelehrten zu Dispozinsen und zum Weggeben von Zinsen", quelle: H },
    { aussage: "Positionen des Gelehrten zu Boni für Einlagen, Kontoführungsgebühren und Kreditkarten", quelle: H },
    { aussage: "Das Top-Girokonto der Norisbank zahlt keine Guthabenzinsen, Zinsen gibt es auf dem Top-Zinskonto", quelle: "Preis- und Leistungsverzeichnis der Norisbank", url: "https://www.norisbank.de/dam/norisbank/de/shared/pdf/Preis_und_Leistungsverzeichnis.pdf", stand: "05.11.2026" },
    { aussage: "Bei Trade Republic laufen Zinsen nur nach eigener Aktivierung in der App", quelle: "Seite von Trade Republic zu Zinsen", url: "https://traderepublic.com/de-de/zinsen", stand: "19.09.2026" },
    { aussage: "Guthabenzinsen 0,00 Prozent im Jahr auf dem Girokonto der DKB", quelle: "Preis- und Leistungsverzeichnis der DKB", url: "https://dok.dkb.de/pdf/plv_pk_konten.pdf", stand: "20.09.2026" },
    { aussage: "Zinsen gibt es bei der ING nur auf dem kostenlosen Extra-Konto, nicht auf dem Girokonto", quelle: "Kundenservice zum Girokonto der ING", url: "https://www.ing.de/girokonto/kundenservice/", stand: "20.09.2026" },
    /* SEO117 R4: H3 „Zahlt meine Bank Zinsen aufs Girokonto?“, Wortlaut der schriftlichen Antworten im Feld hinweis des Girokonto-Vergleichs. */
    { aussage: "Guthabenzinsen aufs Girokonto bei Hamburger Sparkasse und Berliner Volksbank", quelle: "Antworten der Banken an uns", stand: "22.09.2026" },
  ],
  "halal-sparen": [
    { aussage: "Urteil des Gelehrten zu Tagesgeld, Festgeld und Sparbuch mit festem Zinssatz", quelle: H },
    { aussage: "Das Top-Girokonto der Norisbank zahlt keine Guthabenzinsen, Zinsen gibt es auf dem Top-Zinskonto", quelle: "Preis- und Leistungsverzeichnis der Norisbank", url: "https://www.norisbank.de/dam/norisbank/de/shared/pdf/Preis_und_Leistungsverzeichnis.pdf", stand: "05.11.2026" },
    { aussage: "Zinsen gibt es bei der ING nur auf dem kostenlosen Extra-Konto, nicht auf dem Girokonto", quelle: "Kundenservice zum Girokonto der ING", url: "https://www.ing.de/girokonto/kundenservice/", stand: "20.09.2026" },
    { aussage: "Bei Trade Republic laufen Zinsen nur nach eigener Aktivierung in der App", quelle: "Seite von Trade Republic zu Zinsen", url: "https://traderepublic.com/de-de/zinsen", stand: "19.09.2026" },
    { aussage: "KT BeteiligungsKonto: islamrechtlich geprüft und zertifiziert, Anteil am Gewinn, Rendite nicht garantiert, nicht gesetzlich gesichert, ab 200 €", quelle: "Produktseite des KT BeteiligungsKontos der KT Bank", url: "https://www.kt-bank.de/privatkunden/sparen/beteiligungskonto/", stand: "13.12.2026" },
    { aussage: "Geldmarkt-ETFs bestehen aus sehr kurz laufenden Staatsanleihen oder anderen festverzinslichen Papieren, Zinsen sind im Kurs enthalten", quelle: "Ratgeber zum Tagesgeld-ETF von justETF vom 13.04.2026", url: "https://www.justetf.com/de/academy/tagesgeld-etf.html", stand: "13.12.2026" },
    { aussage: "Gremien für den iShares USD Sukuk und den iShares MSCI World Islamic", quelle: "Verkaufsprospekt der iShares II plc", url: "https://www.blackrock.com/ch/individual/en/literature/prospectus/ishares-ii-plc-prospectus-en.pdf", stand: "13.12.2026" },
  ],
  "zinsen-im-islam": [
    { aussage: "Handel ist erlaubt und Zins verboten in Sure 2 Vers 275", quelle: "Koran, Sure 2, Vers 275 auf quran.com", url: "https://quran.com/2/275", stand: "07.12.2026" },
    { aussage: "Aufforderung, übrig gebliebenen Zins aufzugeben, in Vers 278", quelle: "Koran, Sure 2, Vers 278 auf quran.com", url: "https://quran.com/2/278", stand: "07.12.2026" },
    { aussage: "Ankündigung des Krieges und Recht auf das eingesetzte Kapital in Vers 279", quelle: "Koran, Sure 2, Vers 279 auf quran.com", url: "https://quran.com/2/279", stand: "07.12.2026" },
    { aussage: "Bericht über Zinsnehmer, Zahler, Schreiber und Zeugen", quelle: "Sahih Muslim 1598 auf hadithunlocked.com", url: "https://hadithunlocked.com/muslim:1598", stand: "07.12.2026" },
    { aussage: "Position des Gelehrten zu Zins als Aufschlag für Zeitaufschub, Verzugsaufschlag und Ratenkauf", quelle: H },
    { aussage: "Position des Gelehrten zu Zinskonten und zur Weitergabe von Zinsen", quelle: H },
    { aussage: "Position des Gelehrten zum Bürgen für einen Zinskredit", quelle: H },
  ],
  "halal-gold-kaufen": [
    { aussage: "Urteil des Gelehrten zu Gold als Ribaware, Übergabe (Qabd), Online-Kauf und Altgold", quelle: H },
    { aussage: "Shariah-Zertifikat für die Gold-ETCs von Royal Mint und Invesco", quelle: "Shariah-Zertifikat von Amanie Advisors zum Invesco Physical Gold ETC", url: "https://www.invesco.com/content/dam/invesco/emea/en/product-documents/etf/fund/ssb-certificate/invesco-physical-gold-and-silver-etc_ssb-certficate_en_2025.pdf", stand: "06.12.2026" },
    { aussage: "Prüfbericht zu den WisdomTree-Gold-ETCs und zur Abwicklung nach zwei Tagen", quelle: "Prüfbericht des Al-Qalam Shariah Panel vom 22.06.2026", url: "https://www.wisdomtree.eu/-/media/eu-media-files/other-documents/regulatory/sharia-compliant-certificate.pdf", stand: "06.12.2026" },
    { aussage: "Steuerfreiheit von Gold-Wertpapieren mit Lieferanspruch nach einem Jahr, auch bei einem Gold-ETC mit Wahl auf Geld, im Anschluss an das Xetra-Gold-Urteil VIII R 35/14 vom 12.05.2015", quelle: "Bundesfinanzhof, Urteil VIII R 7/17 vom 16.06.2020", url: "https://www.bundesfinanzhof.de/de/entscheidung/entscheidungen-online/detail/STRE202010206/", stand: "08.12.2026" },
    /* SEO117 Runde 5: Rechtsform des Gold-ETC (Schuldverschreibung, Emittent) und Sondervermögen beim ETF. */
    { aussage: "Royal-Mint-ETC: Schuldverschreibung der HANetf ETC Securities plc, zu 100 Prozent physisch mit Gold gedeckt und den Anlegern zugeordnet, Einlösung in Barren und Münzen bei der Royal Mint", quelle: "Produktseite des Royal Mint Responsibly Sourced Physical Gold ETC bei HANetf", url: "https://hanetf.com/de/fund/rmau-the-royal-mint-responsibly-sourced-physical-gold-etc/", stand: "08.12.2026" },
    { aussage: "Ein ETF ist Sondervermögen, getrennt vom Vermögen der Fondsgesellschaft", quelle: "§ 92 Kapitalanlagegesetzbuch", url: "https://www.gesetze-im-internet.de/kagb/__92.html", stand: "08.12.2026" },
    { aussage: "Prüfung des Gold- und Silbersparplans nach AAOIFI-Kriterien", quelle: "Seite Gold Dinar von INAIA", url: "https://www.inaia.finance/en/gold-dinar/", stand: "06.12.2026" },
    /* SEO117 Runde 3: Rate ab 25 € in der Tabelle „Wo und wie kann ich halal Gold kaufen?“ und in der Frage „Ab wie viel Euro“. */
    { aussage: "INAIA: Sparpläne auf Gold und Silber ab 25 € im Monat", quelle: "Seite zu den Sparplänen von INAIA", url: "https://www.inaia.finance/de/sparplan/", stand: "08.12.2026" },
    { aussage: "Position des Gelehrten zu Goldsparplänen und zur Abschlussgebühr", quelle: H },
    { aussage: "Position des Gelehrten zu Zakat auf Gold, 2,5 Prozent und Nisab von 85 Gramm", quelle: H },
  ],
  "ist-leasing-haram": [
    { aussage: "Urteil des Gelehrten zu Leasing als Miete, Haftung und Nebenkosten im Vertrag", quelle: H },
    { aussage: "Position des Gelehrten zum Auto-Abo als islamische Form des Leasings", quelle: H },
    { aussage: "Urteil des Gelehrten zur Autofinanzierung über eine Bank und zum Ratenkauf", quelle: H },
    { aussage: "Position des Gelehrten zu Leasing für Gewerbetreibende im Einzelfall", quelle: H },
    { aussage: "Abo-Rate und Leasingrate im Beispiel Hyundai IONIQ 5", quelle: "Angebote von MOCEAN und Hyundai Finance", stand: "05.11.2026" },
  ],
  "sind-versicherungen-haram": [
    { aussage: "Urteil des Gelehrten zu freiwilligen Versicherungen und zur Lebensversicherung", quelle: H },
    { aussage: "Position des Gelehrten zu Pflichtversicherungen und zum Zwang", quelle: H },
    { aussage: "Position des Gelehrten zur Notlage bei Teilkasko, Vollkasko und Haftpflicht", quelle: H },
    { aussage: "Einordnung der Versicherung auf Gegenseitigkeit (Takaful) und ihrer Verfügbarkeit in Deutschland", quelle: H },
  ],
  "sind-aktien-haram": [
    { aussage: "Urteil des Gelehrten zu Aktien, Geschäftszweck und Finanzmanagement der Firma", quelle: H },
    { aussage: "Position des Gelehrten zu den Grenzen für Zinsschulden, Zinsanlagen und verbotene Einnahmen", quelle: H },
    { aussage: "Urteil des Gelehrten zu Derivaten, Hebel, Margin und Anleihen", quelle: H },
    { aussage: "Ausgeschlossene Branchen beim Scharia-Fonds Comgest Growth Europe S", quelle: "Verkaufsprospekt der Comgest Growth plc, Fassung vom 31.03.2026, Seite 105", url: "https://www.comgest.com/-/media/feature/data/fund-documentation/2026/05/05/13/02/05054c97-8099-45ed-8746-8618f3e3107f.pdf", stand: "06.11.2026" },
    { aussage: "Grenze von 5 Prozent für nicht Scharia-konforme Umsätze nach AAOIFI-Standards", quelle: "Verkaufsprospekt der Comgest Growth plc, Seite 106", url: "https://www.comgest.com/-/media/feature/data/fund-documentation/2026/05/05/13/02/05054c97-8099-45ed-8746-8618f3e3107f.pdf", stand: "05.11.2026" },
  ],
  "haus-kaufen-ohne-zinsen": [
    { aussage: "Urteil des Gelehrten zum Baukredit und zur Immobilienfinanzierung in Deutschland", quelle: H },
    { aussage: "Position des Gelehrten zu Murabaha, Miete mit Kaufende und abnehmender Musharaka", quelle: H },
    { aussage: "Position des Gelehrten zum Ratenkauf vom Eigentümer und zum Mieten statt Kaufen", quelle: H },
    { aussage: "Einordnung der Fatwa von 1999 des Europäischen Rats für Fatwa und Forschung", quelle: H },
    { aussage: "Die KT Bank beschreibt ihr Geschäftsmodell als islamkonform", quelle: "Seite Islamic Banking der KT Bank", url: "https://www.kt-bank.de/ueber-uns/islamic-banking/", stand: "05.12.2026" },
  ],
  "halal-kredit": [
    { aussage: "Urteil des Gelehrten zum Kredit mit Zinsen, zum zinslosen Darlehen und zur 0-Prozent-Finanzierung, wenn eine Bank dazwischen ist", quelle: H },
    { aussage: "Position des Gelehrten zu Geschenken an den Geldgeber, zum Aufschlag bei Verspätung und zum zinslosen Darlehen von Bekannten", quelle: H },
    { aussage: "Position des Gelehrten zur KT Bank, zu Notlage, Kreditkarte und Wegen aus Schulden", quelle: H },
    { aussage: "Wer auf eine festgesetzte Frist eine Geldschuld aufnimmt, schreibt es auf", quelle: "Koran, Sure 2, Vers 282, Übersetzung Bubenheim und Elyas", url: "https://api.alquran.cloud/v1/ayah/2:282/de.bubenheim", stand: "08.12.2026" },
    { aussage: "Alle islamischen Rechtsschulen erkennen das Riba-Verbot an; viele Rechtsgelehrte sehen eine Murabaha an westlichen Zinssätzen nur als gerade noch tolerabel", quelle: "Verbraucherinformation Islamic Finance der Verbraucherzentrale Berlin vom 16.06.2015", url: "https://www.verbraucherzentrale-berlin.de/sites/default/files/migration_files/media236385A.pdf", stand: "08.12.2026" },
    { aussage: "Organisiertes Tawarruq ist verboten; islamische Institute sollen Kassen für zinslose Darlehen einrichten", quelle: "Beschluss 179 (19/5) der Internationalen Islamischen Fiqh-Akademie von 2009", url: "https://iifa-aifi.org/en/2302.html", stand: "08.12.2026" },
    /* SEO118 Runde 14 (Test quellenAbschnitt: höchstens 8 Zeilen): Studium in einer Zeile, Link aufs Gesetz; Darlehenskassen und KfW sind im Text verlinkt. */
    { aussage: "BAföG an Hochschulen zur Hälfte als Darlehen ohne Zinsen, 6 Prozent bei mehr als 45 Tagen Verzug, Raten ab 130 Euro, Erlass nach 77 Raten; Darlehenskassen in Hamburg mit einmalig 1 Prozent, Daka in NRW bis 12.000 Euro mit einmalig 5 Prozent, meist mit Bürgen; KfW-Studienkredit mit variablem Zins", quelle: "Bundesausbildungsförderungsgesetz § 17 und § 18, Studierendenwerk Hamburg, Daka der Studierendenwerke in NRW und KfW", url: "https://www.gesetze-im-internet.de/baf_g/__18.html", stand: "08.12.2026" },
    { aussage: "VerbraucherFinanzierung der KT Bank: 5.000 bis 80.000 Euro, 12 bis 84 Monate, keine Barauszahlung und keine Umfinanzierung, Angebot oder Rechnung hochladen, Studium möglich, fester Aufschlag statt Zins, meist 5 bis 7 Werktage", quelle: "Seite VerbraucherFinanzierung der KT Bank AG und ihre Fragen und Antworten", url: "https://www.kt-bank.de/privatkunden/finanzierung/verbraucherfinanzierung/", stand: "08.12.2026" },
    // SEO118 Runde 14 (09.12.2026): Wortlaut Abschnitt C des Gutachtens (Bild im Beitrag), wer den Ethikrat bestimmt, Urteil des Gelehrten zur Baufinanzierung.
    // Gutachten und Seite Zertifikate in einer Zeile (höchstens 8 Zeilen); die Seite Zertifikate ist im Text verlinkt.
    { aussage: "Nach Ansicht des Ethikrats der KT Bank steht die Verbraucherfinanzierung mit Direkterwerb und Commodity Murabaha im Einklang mit allgemein anerkannten Grundsätzen des islamischen Rechts; der Ethikrat orientiert sich an den AAOIFI-Standards", quelle: "Islamrechtliches Gutachten des Ethikrats der KT Bank AG zur Verbraucherfinanzierung vom 04.04.2025", url: "https://www.kt-bank.de/dokumente/kt-verbraucherfinanzierung-tawarruq/", stand: "09.12.2026" },
    { aussage: "Den Ethikrat der KT Bank bestimmt der Vorstand der Bank selbst", quelle: "Casper und Ait Allali, Islamic Finance Made in Germany, A Case Study on Kuveyt Türk (KT Bank), Universität Münster 2017, S. 27", url: "https://papers.ssrn.com/sol3/papers.cfm?abstract_id=3077366", stand: "09.12.2026" },
    { aussage: "Urteil des Gelehrten zur islamischen Baufinanzierung in Deutschland; kein Gelehrter, der sie für halal erklärt", quelle: H },
  ],
  "auto-kaufen-ohne-zinsen": [
    { aussage: "Urteil des Gelehrten zur Autofinanzierung über eine Bank und zur Null-Prozent-Aktion", quelle: H },
    { aussage: "Position des Gelehrten zu Ratenkauf beim Händler, Murabaha und Gewährleistung", quelle: H },
    { aussage: "Stand des Gelehrten zu halalen Autofinanzierungen in Deutschland und zum Zertifikat", quelle: H },
    { aussage: "Position des Gelehrten zu Leasing-Rückläufern, Ballonrate und zinslosem Darlehen", quelle: H },
  ],
  "kreditkarte-halal": [
    { aussage: "Position des Gelehrten zur Debitkarte als Urteil des Kontos und zu ihren Gebühren", quelle: H },
    { aussage: "Position des Gelehrten zur Kreditkarte, zwei Meinungen und Dringlichkeit", quelle: H },
    { aussage: "Einordnung des Gelehrten zu Kartenarten, Visa und Mastercard und zu Zinsen bei Teilzahlung", quelle: H },
  ],
  "dispo-und-schulden": [
    { aussage: "Position des Gelehrten zum Dispo als tägliche Zinsschuld und zum Kündigen des Rahmens", quelle: H },
    { aussage: "Position des Gelehrten zur Ablösung aus eigenem Vermögen und zu festen Abbauschritten", quelle: H },
    { aussage: "Einordnung des Gelehrten zu Schulden als verpönt und zur Restschuldbefreiung", quelle: H },
    // SEO117 Runde 9, Prüfung A (09.12.2026): eingeräumte und geduldete Überziehung.
    { aussage: "Eingeräumte Überziehungsmöglichkeit (Dispo) und geduldete Überziehung über den vereinbarten Rahmen hinaus", quelle: "§ 504 und § 505 Bürgerliches Gesetzbuch", url: "https://www.gesetze-im-internet.de/bgb/__505.html", stand: "09.12.2026" },
  ],
  "ratenzahlung-haram": [
    { aussage: "Urteil des Gelehrten zu Ratenkauf mit festem Preis und zur Finanzierung mit 0 Prozent", quelle: H },
    { aussage: "Position des Gelehrten zu Aufschlag bei Verzug und zum zinslosen Darlehen von Bekannten", quelle: H },
    { aussage: "Position des Gelehrten zur Kreditkarte in Raten", quelle: H },
    { aussage: "Höherer Preis bei Ratenzahlung erlaubt, wenn die Zahlungsart vor dem Kauf feststeht; Aufschlag bei Verzug ist Riba", quelle: "Internationale Islamische Fiqh-Akademie, Beschluss Nr. 51 (2/6) Installment Sales", url: "https://iifa-aifi.org/en/32398.html", stand: "09.12.2026" },
    { aussage: "Frist von 30 Tagen beim Kauf auf Rechnung", quelle: "AGB Kauf auf Rechnung von Klarna, Version 3.3.0", stand: "16.09.2026" },
    { aussage: "Bonitätsprüfung und Ratenkauf bei Klarna", quelle: "Hilfeseite Ratenkauf von Klarna", stand: "16.09.2026" },
    { aussage: "PayPal als Kreditgeber bei der Ratenzahlung", quelle: "Hilfeseite Ratenzahlung von PayPal", stand: "16.09.2026" },
    { aussage: "Keine Zinsbestimmung bei Bezahlung nach 30 Tagen", quelle: "Bedingungen Bezahlung nach 30 Tagen von PayPal, Stand August 2025", stand: "16.09.2026" },
  ],
  "ist-bitcoin-halal": [
    { aussage: "Vorläufige Sharia-Analyse zu Bitcoin durch drei Gelehrte, keine Fatwa", quelle: "Sharia-Analyse zu Bitcoin des Shariyah Review Bureau", url: "https://shariyah.net/cryptocurrencies/bitcoin/", stand: "01.12.2026" },
    { aussage: "Sharia-Analyse zu Ethereum des Prüfbüros aus Bahrain, mit der Beschreibung des Stakings", quelle: "Sharia-Analyse zu Ethereum des Shariyah Review Bureau", url: "https://shariyah.net/cryptocurrencies/ethereum/", stand: "08.12.2026" },
    /* SEO117 Runde 3: Stellar-Zeile der Coin-Tabelle (Wortlaut im Kommentar bei COIN_ZEILEN in IstBitcoinHalal.tsx). */
    { aussage: "Sharia-Analyse zu Stellar: kein Einwand, solange keine verbotenen Geschäfte darüber laufen, keine Fatwa", quelle: "Sharia-Analyse zu Stellar des Shariyah Review Bureau", url: "https://shariyah.net/cryptocurrencies/stellar/", stand: "08.12.2026" },
    { aussage: "Einordnung des Gelehrten zu Bitcoin und zu Fatwa-Räten in Ägypten und der Türkei", quelle: H },
    { aussage: "Urteil des Gelehrten zu Hebel, Margin und Devisenhandel", quelle: H },
    { aussage: "Urteil des Gelehrten zu Meme-Coins", quelle: H },
    { aussage: "Position des Gelehrten zu Bitcoin als Währung oder Ware und zur Zakat auf Krypto", quelle: H },
  ],
  "ist-trading-haram": [
    { aussage: "Begrenzung des Hebels für Privatanleger bei großen Währungspaaren in der EU", quelle: "Pressemitteilung der ESMA vom 27.03.2018", url: "https://www.esma.europa.eu/press-news/esma-news/esma-agrees-prohibit-binary-options-and-restrict-cfds-protect-retail-investors", stand: "06.12.2026" },
    { aussage: "Anteil der Privatkundenkonten mit Verlust beim CFD Handel (74 bis 89 Prozent)", quelle: "ESMA, Pressemitteilung vom 27.03.2018", url: "https://www.esma.europa.eu/press-news/esma-news/esma-agrees-prohibit-binary-options-and-restrict-cfds-protect-retail-investors", stand: "09.12.2026" },
    { aussage: "Urteil des Gelehrten zum Hebel als Darlehen des Brokers", quelle: H },
    { aussage: "Urteil des Gelehrten zu CFDs, Leerverkäufen, Futures und Forex als Wette", quelle: H },
    { aussage: "Einordnung des Gelehrten zu Swap-Gebühr und islamischem Konto", quelle: H },
    { aussage: "Einordnung des Gelehrten zu Daytrading und Suchtverhalten beim Anlegen", quelle: H },
    { aussage: "Position des Gelehrten zum Handel mit Gold von Hand zu Hand und zu Goldpapieren", quelle: H },
    { aussage: "Beschluss zu Margin, Leerverkauf, Optionen, Termingeschäften und Devisenhandel", quelle: "International Islamic Fiqh Academy, Resolution No. 63 (1/7), Jeddah 1992", url: "https://iifa-aifi.org/en/32438.html", stand: "09.12.2026" },
  ],
  "zakat": [
    { aussage: "Einordnung des Gelehrten zu Zakat als dritter Säule und als Pflicht im Unterschied zur Sadaqa", quelle: H },
    { aussage: "Positionen des Gelehrten zu Nisab, Mondjahr und Satz der Zakat", quelle: H },
    { aussage: "Position des Gelehrten zu Girokonto, Finanzwerten und dem Zeitpunkt der Zahlung", quelle: H },
    { aussage: "Position des Gelehrten zu den Empfängern der Zakat ohne Staat", quelle: H },
    { aussage: "Goldpreis als Terminkurs für den Nisab in Euro", quelle: "Yahoo Finance, Gold-Terminkontrakt GC=F", url: "https://finance.yahoo.com/quote/GC%3DF/", stand: "06.12.2026" },
    { aussage: "Silberpreis als Terminkurs für den Nisab in Euro", quelle: "Yahoo Finance, Silber-Terminkontrakt SI=F", url: "https://finance.yahoo.com/quote/SI%3DF/", stand: "06.12.2026" },
  ],
  "spenden-im-islam": [
    { aussage: "Position des Gelehrten zu Sadaqa als freiwilliger Tat ohne feste Höhe, anders als die Zakat", quelle: H },
    { aussage: "Aussagen des Gelehrten zu Ikhlas, Reinigung und zur Frage, ob Spenden ärmer machen", quelle: H },
    { aussage: "Aussagen des Gelehrten zu Geiz, zwei Challenges und zum Spenden ohne Nachrechnen", quelle: H },
    { aussage: "Position des Gelehrten zu gespendetem Zinsgeld", quelle: H },
    { aussage: "Vers über die Stufe der Güte, die man durch Ausgaben von dem erreicht, was man liebt", quelle: "Koran, Sure 3, Vers 92, auf quran.com", url: "https://quran.com/3/92", stand: "07.12.2026" },
  ],
  "zakat-auf-aktien-etf-krypto": [
    { aussage: "Position des Gelehrten zu Krypto, Währung oder Handelsware, und zum Satz von 2,5 Prozent", quelle: H },
    { aussage: "Position des Gelehrten zu vollständigem Eigentum und zum Girokonto", quelle: H },
    { aussage: "Positionen des Gelehrten zu Mondjahr, Stichtag und früher oder später Zahlung", quelle: H },
    { aussage: "Position des Gelehrten zu Empfängern ohne Staat und zu falsch gegebener Zakat", quelle: H },
    { aussage: "Ein Viertel des Kurswerts als Schätzung für langfristig gehaltene Aktien, geprüft an den Bilanzen der FTSE 100", quelle: "National Zakat Foundation, Zakat on shares", url: "https://nzf.org.uk/knowledge/zakat-on-shares/", stand: "08.12.2026" },
  ],
  "nisab": [
    { aussage: "Position des Gelehrten zu Nisab in Gold und Silber und zu den Rechtsschulen", quelle: H },
    { aussage: "Positionen des Gelehrten zu Stichtag, Mondjahr, Zeitpunkt der Zahlung und Satz der Zakat", quelle: H },
    { aussage: "Position des Gelehrten zum Unterschreiten des Nisab durch einen gestiegenen Goldpreis", quelle: H },
    { aussage: "Position des Gelehrten zu den Empfängern der Zakat und zu falsch gegebener Zakat", quelle: H },
    { aussage: "Goldpreis als Terminkurs für den Nisab in Euro", quelle: "Yahoo Finance, Gold-Terminkontrakt GC=F", url: "https://finance.yahoo.com/quote/GC%3DF/", stand: "06.12.2026" },
    { aussage: "Silberpreis als Terminkurs für den Nisab in Euro", quelle: "Yahoo Finance, Silber-Terminkontrakt SI=F", url: "https://finance.yahoo.com/quote/SI%3DF/", stand: "06.12.2026" },
  ],
  "erbe": [
    { aussage: "Position des Gelehrten zu festen Erbanteilen in der Sure an-Nisa und zur 2 zu 1 Regel", quelle: H },
    { aussage: "Position des Gelehrten zur Reihenfolge Bestattung, Schulden, Testament bis zu einem Drittel", quelle: H },
    { aussage: "Position des Gelehrten zu Testament an Haupterben und zu offener Zakat im Todesfall", quelle: H },
    { aussage: "Regelung zum Pflichtteil von Abkömmlingen, Eltern und Ehegatten", quelle: "Bürgerliches Gesetzbuch, § 2303", url: "https://www.gesetze-im-internet.de/bgb/__2303.html", stand: "06.12.2026" },
    { aussage: "Form des handschriftlichen Testaments mit Ort und Datum", quelle: "Bürgerliches Gesetzbuch, § 2247", url: "https://www.gesetze-im-internet.de/bgb/__2247.html", stand: "06.12.2026" },
    { aussage: "Notarielle Beurkundung beim Verzicht auf den Pflichtteil", quelle: "Bürgerliches Gesetzbuch, § 2348", url: "https://www.gesetze-im-internet.de/bgb/__2348.html", stand: "06.12.2026" },
    { aussage: "Anwendbares Erbrecht nach gewöhnlichem Aufenthalt und Möglichkeit der Rechtswahl", quelle: "Verordnung (EU) Nr. 650/2012, Artikel 21 und 22", url: "https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32012R0650", stand: "06.12.2026" },
    { aussage: "Anteil der Ehefrau: ein Viertel ohne Kinder, ein Achtel mit Kindern, in Sure 4 Vers 12", quelle: "Koran, Sure 4, Vers 12 auf quran.com", url: "https://quran.com/4/12", stand: "08.12.2026" },
  ],
  "sukuk": [
    { aussage: "Einordnung des Gelehrten zu Sukuk als Alternative zur Anleihe mit Anteil am Projekt", quelle: H },
    { aussage: "Position des Gelehrten zu Anleihen als Darlehen mit Zins und zum Handel mit dem Schuldschein", quelle: H },
    { aussage: "Feststellung von Muhammad Taqi Usmani zu Sukuk im Jahr 2008", quelle: "Gulf News, Artikel vom Juni 2008 zu Muhammad Taqi Usmani und Sukuk", url: "https://gulfnews.com/business/markets/sukuk-should-be-equity-instruments-1.110624", stand: "06.12.2026" },
    { aussage: "Prüfstelle des Sukuk-Fonds iShares USD Sukuk UCITS ETF", quelle: "Verkaufsprospekt der iShares II plc", url: "https://www.blackrock.com/ch/individual/en/literature/prospectus/ishares-ii-plc-prospectus-en.pdf", stand: "06.12.2026" },
    { aussage: "Prüfstelle des Sukuk-Fonds Xtrackers II Salam USD Global Aggregate Sukuk", quelle: "Verkaufsprospekt der Xtrackers II, Anhang zum Salam-Sukuk-ETF", url: "https://etf.dws.com/download/asset/338a9b54-af7b-4d09-ad33-9bcaacb30ac5", stand: "06.12.2026" },
    { aussage: "Prüfstelle des Sukuk-Fonds BNP Paribas Islamic Fund Hilal Income", quelle: "Halbjahresbericht des BNP Paribas Islamic Fund zum 30.06.2020", url: "https://fondsdocs.edisoft.de/getDoc.php?d=99-65740-12", stand: "06.12.2026" },
  ],
  "gharar": [
    { aussage: "Definition des Gelehrten von Gharar als unbekannte Komponente im Tauschvertrag", quelle: H },
    { aussage: "Einordnung des Gelehrten zu Glücksspiel als extremster Form von Gharar und zum Wort Maysir", quelle: H },
    { aussage: "Einordnung des Gelehrten zu Versicherungsverträgen, Pflichtversicherungen und Dringlichkeit", quelle: H },
    { aussage: "Urteil des Gelehrten zu Derivaten wie Futures, Optionen und Swaps", quelle: H },
  ],
  "haeufige-fehler": [
    { aussage: "Positionen des Gelehrten zu Dispo, Zinsen auf dem Konto und Prämien der Bank", quelle: H },
    { aussage: "Positionen des Gelehrten zu Stichtag im islamischen Kalender und Zeitpunkt der Zakat", quelle: H },
    { aussage: "Position des Gelehrten zu Haram-Geld aus Erträgen, das Aktionäre abführen", quelle: H },
    { aussage: "Aussage des Gelehrten zur Streuung der Anlage", quelle: H },
  ],
  "ertraege-reinigen": [
    { aussage: "Position des Gelehrten zu Zinsen auf dem Konto und zur Verwendung des weitergegebenen Geldes", quelle: H },
    { aussage: "Position des Gelehrten zu Haram-Einkünften der Firma und zur Berechnung je Aktie", quelle: H },
    { aussage: "Grenzen des AAOIFI-Standards von 2006 für unreine Einnahmen, wie der Gelehrte sie nennt", quelle: H },
    { aussage: "Spende nicht erlaubter Ertragsanteile bei den vier iShares ETFs der Liste", quelle: "Verkaufsprospekt der iShares II plc vom 30.11.2026", url: "https://www.blackrock.com/ch/individual/en/literature/prospectus/ishares-ii-plc-prospectus-en.pdf", stand: "09.12.2026" },
    { aussage: "Rechner für die Reinigung in der Preistabelle von Musaffa", quelle: "Preistabelle von Musaffa", url: "https://musaffa.com/pricing", stand: "27.09.2026" },
    { aussage: "Ausweis des Anteils nicht konformer Einnahmen in der App Zoya", quelle: "Zoya, Leitfaden zur Reinigung von Aktien", url: "https://blog.zoya.finance/stock-purification-guide/", stand: "26.09.2026" },
  ],
  "maysir": [
    { aussage: "Definition des Gelehrten von Maysir mit Einsatz, Zufall und einem leer ausgehenden Teilnehmer", quelle: H },
    { aussage: "Einordnung des Gelehrten zu Lotterien, Spielotheken und Wetten als Glücksspiel", quelle: H },
    { aussage: "Urteil des Gelehrten zu Optionen, Futures, CFDs, Forex und Wetten auf fallende Kurse", quelle: H },
    { aussage: "Einordnung des Gelehrten zu Aktienkauf, Suchtverhalten und Versicherungen", quelle: H },
  ],
};

/** Die Quellen eines Beitrags; ein unbekannter Schlüssel ist ein Fehler, damit kein Beitrag ohne Liste erscheint. */
export const quellenVon = (slug: string): QuellenEintrag[] => {
  const e = BEITRAG_QUELLEN[slug];
  if (!e) throw new Error(`Keine Quellen für den Beitrag ${slug}`);
  return e;
};

/** Eine Zeile der sichtbaren Liste: ein einzelner Eintrag („Aussage: Quelle“) oder gebündelte Aussagen derselben Quelle ohne Link („Quelle: Aussage; Aussage“). */
export type QuellenZeile = { aussagen: string[]; quelle: string; url?: string; stand?: string; gebuendelt: boolean };

/**
 * Bündelt Einträge mit gleicher Quelle und ohne Link zu einer Zeile (Schlussprüfung A, M3: der Name des Gelehrten steht je Beitrag höchstens dreimal;
 * SEO115-11: keine Aussage geht verloren). Einträge mit Link bleiben je eine Zeile, die Reihenfolge folgt dem ersten Eintrag der Quelle.
 */
export const quellenZeilen = (eintraege: QuellenEintrag[]): QuellenZeile[] => {
  const zeilen: QuellenZeile[] = [];
  for (const e of eintraege) {
    const gruppe = e.url ? undefined : zeilen.find((z) => !z.url && z.quelle === e.quelle && z.stand === e.stand);
    if (gruppe) {
      gruppe.aussagen.push(e.aussage);
      gruppe.gebuendelt = true;
    } else zeilen.push({ aussagen: [e.aussage], quelle: e.quelle, url: e.url, stand: e.stand, gebuendelt: false });
  }
  return zeilen;
};
