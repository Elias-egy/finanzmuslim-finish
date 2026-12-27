/**
 * Österreich-Version der Vergleiche (DACH1, 23.11.2026). HANDGEPFLEGT, Stand 23.11.2026. Reihenfolge je Vergleich nach der
 * Rangfolge-Entscheidung DACH1 (`reihenfolge`, siehe `typen.ts`). Kosten-Punkte nach den Regeln des deutschen Generators
 * (~/rebrand/data/vergleiche/bauen.py, depot_punkte und giro_punkte), Werte aus dem Finanzfluss Depot-Vergleich Österreich
 * (Stand 01.10.2026), den Preisblättern der Banken und justETF Österreich.
 *
 * Belegregel: Deutsche Produkte, die Kunden in Österreich nehmen (Traders Place, Smartbroker+, DKB), tragen die Belege des
 * deutschen Vergleichs, Abweichungen in Österreich stehen dabei (nicht steuereinfach). Österreichische Niederlassungen
 * (flatex, Trade Republic, Scalable) tragen nur Belege für Österreich. Fehlt einer, steht null („noch nicht geprüft“), nie
 * grün ohne Zitat. Ausnahme flatex (Elias VG20-01, 01.12.2026, „Ja, wie Deutschland“): flatex Österreich ist dieselbe Bank
 * (flatexDEGIRO Bank SE, Niederlassung Österreich), ACWI und Sukuk tragen deshalb den Beleg von flatex Deutschland (Mail 07.10.2026),
 * die Edelmetalle die Seite flatex.at (01.12.2026). Der Royal-Mint-Vorteil „nach einem Jahr steuerfrei“ gilt in Österreich nicht belegt und steht hier nie.
 */
import { leereListe, type LandDaten } from "./typen";

/**
 * VG19 (01.12.2026, Elias: „Mach doch wie in DE-Vergleich. 11 von 12 … 2 von 3, 7 von 7 … und mach mal anständige Recherche.“): Die Seite zeigt
 * wie Deutschland Zähler „x von y“, nicht mehr den Namen des einen Papiers. Das Papier-Universum für Österreich nach der Recherche vom
 * 01.12.2026 (Vault data/vergleiche-ausbau/vg19/at-depot-recherche.md): sechs ETFs und Fonds (die vier Halal-ETFs mit Vertriebszulassung
 * laut justETF, dazu Comgest Growth Europe S und Franklin Shariah Technology Fund laut FMA-Register), ein Sukuk (iShares USD Sukuk), acht
 * Edelmetall-ETCs (die sieben Gold- und Silber-ETCs der deutschen Liste und der Royal Mint Gold). Nicht zugelassen in Österreich laut FMA-Register
 * und justETF Österreich: iShares MSCI USA und EM Islamic, alle vier HSBC Islamic, Xtrackers II Salam Sukuk. Nenner: `anteilN` unten (6, 1, 8).
 * Die Belege jeder Zelle stehen in `quellen`; ein Papier ohne Beleg des Anbieters steht dort als „Offen“ und zählt nicht.
 */
const FMA_REGISTER = "FMA-Register (Fondssuche ausländische OGAW nach § 140 InvFG, abgefragt am 01.12.2026)";
const AT_ETF_UNIVERSUM =
  `In Österreich gezählt werden die sechs Halal-ETFs und Fonds mit Zulassung für Österreich laut ${FMA_REGISTER}: iShares MSCI World Islamic (IE00B27YCN58), ` +
  "Invesco Dow Jones Islamic Global Developed Markets (IE000UOXRAM8), Invesco MSCI ACWI Islamic (IE000LFC57H7), HANetf Saturna Al-Kawthar (IE00BMYMHS24), " +
  "Comgest Growth Europe S (IE00B4ZJ4634) und Franklin Shariah Technology Fund (LU2458330086). " +
  "Nicht zugelassen laut FMA-Register und justETF Österreich: iShares MSCI USA und EM Islamic, alle HSBC-ETFs.";
const AT_SUKUK_UNIVERSUM =
  `In Österreich gezählt wird der iShares USD Sukuk (IE000929U2U9): ${FMA_REGISTER}, iShares II plc, seit 18.12.2023, und BlackRock Österreich „Zum Vertrieb zugelassen“. ` +
  "Nicht zugelassen laut FMA-Register: Xtrackers II Salam USD Global Aggregate Sukuk. Der BNP Paribas Islamic Fund Hilal Income zählt nicht, die Zulassung seines Teilfonds in Österreich ist offen.";
const AT_METALL_UNIVERSUM =
  "In Österreich gezählt werden die acht Edelmetall-ETCs, die ihr Emittent für Österreich nennt: Invesco Physical Gold (IE00B579F325) und Silver (IE00B43VDT70), Prospekt der Invesco Physical Markets plc vom 04.06.2026 " +
  "(Billigung an die zuständigen Behörden gemeldet, Österreich genannt); WisdomTree Physical Gold (JE00B1VS3770), Core Physical Gold (JE00BN2CJ301), Physical Swiss Gold (JE00B588CD74), Physical Silver (JE00B1VS3333) " +
  "und Core Physical Silver (JE00BQRFDY49), Prospekt der WisdomTree Metal Securities Ltd vom 06.03.2026 (Zertifikat an die Österreichische Finanzmarktaufsicht, öffentliches Angebot in Österreich); " +
  "Royal Mint Physical Gold ETC (XS2115336336), HANetf, Registrations „Austria“. ETCs sind keine OGAW und stehen nicht im FMA-Register.";

/**
 * Seit 07.12.2026 (Elias SEO115-07, Regel 20 in `src/lib/rangfolge.ts`) liest niemand mehr die Felder `reihenfolge`: Die Seiten ordnen die Länderlisten allein
 * nach der Formel von `rangfolge()` (`src/lib/landRangfolge.ts`), ohne Link-Pflicht für Platz 1 und 2 und ohne die Ausnahme der Punkte 3, 3a und 3b. Die Felder und
 * die Regeln darunter bleiben als Daten und Geschichte liegen.
 *
 * VG16 Rangfolge (30.11.2026, Elias: erst alle Anbieter geordnet und begründet, ohne auf Geld zu achten, damit die Reihenfolge
 * nach einer Woche nicht wechselt). Regeln der `reihenfolge` in allen fünf Listen:
 * 1. Sie folgt der angezeigten Note (eine Stelle, abgerundet, Formel `rangfolge.ts`), nie dem Link oder der Provision.
 * 2. Bei gleicher angezeigter Note entscheidet die genaue Note, bei genau gleicher Note der Link, der in Österreich sicher gilt,
 *    damit Platz 1 nicht wechselt (Traders Place vor Smartbroker+, dessen deutscher Textlink für Österreich nicht belegt ist und
 *    ruht; Bank Austria vor Raiffeisen: gleiche Werte, aber Raiffeisen belegt nur die Landesbank NÖ-Wien).
 * 3. Einzige Abweichung: Platz 1 bekommt nur ein Anbieter mit eigenem Link, der in Österreich gilt (Regel 6, im Gold von Hand
 *    gesetzt, der Test in `landRangfolge.test.ts` sichert es). Steht dort ein Anbieter mit niedrigerer Note, steigt die Note dahinter
 *    einmal; die Seite zeigt dann Plätze ohne Note. Sobald Trade Republic (Depot, Gold, Sparplan) oder Bitvavo (Krypto) einen Link
 *    haben, rücken sie nach vorn (im Gold eine Zeile).
 * 3a. VG18 (01.12.2026, Elias: „Wir wollen die ersten 1-2 Plätze auf jeden Fall als Link haben.“): Auch Platz 2 trägt einen Link, wenn es einen gibt
 *    (Zins belegt aus oder abschaltbar, keine rote Grundlage); `festeOrdnung` holt ihn nach vorn, alle anderen bleiben nach Note. Wo kein zweiter Link
 *    besteht (Sparplan, Krypto), bleibt Platz 2 nach Note, bis eine Zusage kommt. Bitpanda Krypto steht nicht mehr auf der Seite (`zurueckgestellt.ts`).
 * 3b. VG19 (01.12.2026, Elias: „Trade Republic auf 2“, dann nach der Recherche „Smartbroker+ auf 2“, Vault raw/2026-12-01-elias-vg19-02-… und
 *    raw/2026-12-01-elias-vg19-03-smartbroker-platz-2-at.md): Im Depot, im Gold und im ETF-Sparplan steht ab Platz 2 jeder nach Note, auch ohne eigenen Link.
 *    Depot und Sparplan: Smartbroker+ (4,6) auf 2, Trade Republic auf 3; Gold: Trade Republic (4,5) auf 2. Platz 1 bleibt Traders Place. Die DKB ist nicht
 *    mehr auf 2 gezwungen. Die Ausnahme steht in `landRangfolge.ts` (`LISTEN_NACH_NOTE_AT`).
 * 4. Automatisch verzinste Anbieter stehen nicht auf der Seite (Erste Bank, `zurueckgestellt.ts`), 0,000 % im Preisblatt und
 *    Zins nur nach Aktivierung (Trade Republic; Trading 212 seit SEO117 zurückgestellt) zählen als ohne Zinsen.
 */
export const OESTERREICH: LandDaten = {
  "depot": {
    entwurf: false,
    stand: "01.12.2026",
    quellenHinweis: "Basis: Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026; eigene Halal-Prüfung mit Anbieter-Belegen. Traders Place, Smartbroker+ und DKB: Belege des deutschen Vergleichs, dasselbe Depot. Zulassung der Halal-Anlagen in Österreich: FMA-Register (Fondssuche ausländische OGAW, abgefragt am 01.12.2026) und die Prospekte der ETC-Emittenten Invesco und WisdomTree, für Royal Mint die Registrierungsliste von HANetf. Kaufbar: Trade Republic nach seiner Liste „Handelsuniversum Österreich“, Smartbroker+ nach seiner Wertpapier-Schnittstelle, flatex nach dem flatex.at Fondsfinder (alle 01.12.2026), Bitpanda, Scalable und die DKB nach justETF und Finanzfluss (Portal-Belege), N26 und Traders Place nach den Belegen des deutschen Vergleichs. Bitpanda, N26 und easybank: Zeilen aus dem Finanzfluss-Vergleich Österreich, Preise von N26 und easybank aus ihren eigenen Preisblättern. Bank Direkt und Börse Live (beide Raiffeisenlandesbank Oberösterreich): Konditionen der Bank, Stand Oktober 2026. DADAT: Zins und Papiere schriftlich von der Bank (Mail vom 27.11.2026). Was ein Anbieter nicht belegt, steht als offen.",
    /* Prüfung 2 (S-2): ein Satz, er steht am Handy unter der Liste. */
    einleitung: ["Ein Depot verwahrt deine Aktien und ETFs, ohne Depot geht beim Vermögensaufbau nichts. Ich habe {anzahl} Depots verglichen, die du mit Wohnsitz in Österreich eröffnen kannst, vor allem danach, ob dein Geld dort ohne Zinsen liegt, welche Halal-ETFs und welches Gold du kaufen kannst und ob die Bank die KESt für dich abführt."],
    kriterien: [{"titel": "Ohne Zinsen nutzbar", "text": "Liegt dein Guthaben ohne Zins, oder lassen sich die Zinsen abschalten? Ein Ja steht nur mit Beleg des Anbieters. Fehlt der Beleg, steht Offen und wir fragen nach."}, {"titel": "Halal-Anlagen für Österreich", "text": "Kannst du dort die sechs Halal-ETFs und Fonds, den Sukuk-ETF und die acht Edelmetall-ETCs kaufen, die in Österreich zugelassen sind? Gezählt wird nur, was in Österreich zum Vertrieb zugelassen ist."}, {"titel": "Kosten", "text": "Es zählen Depotgebühr, Orderkosten, Sparplankosten, Steuerabführung, Handelsplätze, Kundenservice-Wege und der Sitz der depotführenden Bank in Deutschland oder Österreich, die letzten drei nur mit Beleg vom Anbieter. Bei den Handelsplätzen reicht ein Handelsplatz im Inland. Halal und Kosten zählen je zur Hälfte."}],
    reihenfolge: ["traders-place-depot-at", "smartbroker-plus-depot-at", "flatex-depot-at", "trade-republic-depot-at", "scalable-capital-depot-at", "trading-212-depot-at", "bitpanda-depot-at", "dkb-depot-at", "n26-depot-at", "dadat-depot-at", "easybank-depot-at", "bank-direkt-depot-at", "boerse-live-depot-at", "erste-bank-selfinvest-depot-at"],
    anteilN: {"halalEtfsFonds": 6, "halalSukuk": 1, "halalEdelmetalle": 8},
    /* VG24-02 (Elias 03.12.2026: „Österreich Depot … sieht ein bisschen vollgeklatscht aus … Vielleicht weil man keinen Filter hat“): ein Filter wie beim
       Girokonto, nur mit Zeilen, die belegt in den Daten stehen. „Ohne Zinsen nutzbar“ ist kein Filter (Regelbuch, Nie: „Der Knopf ohne Zins nutzbar
       macht keinen Sinn“). */
    filter: [
      { key: "kapest", label: "Steuereinfach (KESt wird abgeführt)", erlaubt: ["true"] },
      { key: "etfSparplanKosten", label: "ETF-Sparplan kostenlos", erlaubt: ["0 €", "0€"] },
    ],
    /* VG22 (SEO99, vg22/seo-vergleiche.md 4.3): Hauptwort mit Land vorn, Muslim-Zusatz hinten; „{anzahl}“ ist die Zahl der Länderliste. */
    seoTitel: "Depot Vergleich Österreich 2026 für Muslime | finanzmuslim",
    titel: "Depot Vergleich Österreich 2026",
    seoText: "Depot Vergleich Österreich 2026 für Muslime: {anzahl} Broker geprüft, ohne Zinsen nutzbar und steuereinfach mit KESt. Wo du Halal-ETFs, Sukuk und Gold kaufst.",
    anbieter: [
      {
        "id": "flatex-depot-at",
        "name": "flatex",
        "produkt": "Depot",
        "domain": "flatex.de",
        "haus": "flatex-at",
        "link": "/out/flatex-at",
        "werte": {
          "zinsfreiAbStart": "gut",
          "halalEtfsFonds": "6 von 6",
          "halalSukuk": "1 von 1",
          "halalEdelmetalle": "8 von 8",
          "depotgebuehr": "0 €, exkl. Verwahrgebühr für Xetra-Gold, ADRs, GDRs",
          "orderkosten": "5,90 € bis 3.500 € Ordervolumen (Wien und Deutschland)",
          "etfSparplanKosten": "1,50 € je Ausführung, über 700 Premium-Sparpläne 0 € zzgl. marktüblicher Spreads, Zuwendungen und Produktkosten",
          "sparrate": "25 € bis unbegrenzt",
          "intervalle": "Monat, Quartal, Halbjahr, Jahr",
          "handelsplaetze": "AT, Europa (ex-AT), USA, Sonstige, OTC",
          "kapest": true,
          "appIos": "4,6 / 5",
          "kundenservice": "E-Mail, Telefon"
        },
        "quellen": {
          "depotgebuehr": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 23.11.2026"
          },
          "sparrate": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 23.11.2026"
          },
          "intervalle": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 23.11.2026"
          },
          "handelsplaetze": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 23.11.2026"
          },
          "kapest": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 23.11.2026"
          },
          "appIos": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 23.11.2026"
          },
          "kundenservice": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 23.11.2026"
          },
          "zinsfreiAbStart": {
            "url": "https://konto.flatex.de/formularcenter_at_bank/public/5100100.pdf",
            "stand": "23.11.2026",
            "hinweis": "Preis- und Leistungsverzeichnis der flatexDEGIRO Bank SE Niederlassung Österreich, gültig ab 20.11.2026: „Guthabenzins (freibleibend) 0,00 % p.a.“"
          },
          "orderkosten": {
            "url": "https://www.flatex.at/preise/",
            "stand": "23.11.2026",
            "hinweis": "flatex.at, Preise: 5,90 € je Order bis 3.500 € Ordervolumen an den Börsen Wien und Deutschland."
          },
          "etfSparplanKosten": {
            "url": "https://www.flatex.at/preise/",
            "stand": "23.11.2026",
            "hinweis": "flatex.at, Preise: Sparplan 1,50 € je Ausführung, über 700 Premium-Sparpläne ohne Ausführungsgebühr."
          },
          "halalEtfsFonds": {
            "url": "https://www.flatex.at/produkte-handel/produkte/etfs/ergebnisse/?tx_ftfondssearch_search%5Bisin%5D=IE00B27YCN58&tx_ftfondssearch_search%5Bcategory%5D=-1",
            "stand": "01.12.2026",
            "hinweis": "Kaufbar: alle sechs. flatex.at Fondsfinder, je ISIN abgefragt am 01.12.2026: iShares MSCI World Islamic, Invesco Dow Jones Islamic, Saturna, Comgest und Franklin mit „Sparplanfähig: Ja“. Invesco MSCI ACWI Islamic (IE000LFC57H7): kein Ergebnis im Fondsfinder, der nur sparplanfähige Produkte führt; Beleg ist die Antwort von flatex Deutschland vom 07.10.2026 (Mail, info@flatex.de): „diese aktuell bei flatex handelbar … Die Produkte können regulär online gekauft werden“. flatex Österreich ist dieselbe Bank (flatexDEGIRO Bank SE, Niederlassung Österreich); Elias wertet sie wie Deutschland (01.12.2026). Den Ausgabeaufschlag der beiden Fonds belegt flatex für Österreich nicht, sie zählen darum in der Note wie bei vollem Aufschlag halb. " + AT_ETF_UNIVERSUM
          },
          "halalSukuk": {
            "url": "https://www.flatex.de/",
            "stand": "07.10.2026",
            "hinweis": "Kaufbar: iShares USD Sukuk (IE000929U2U9). Beleg: Antwort von flatex Deutschland vom 07.10.2026 (Mail, info@flatex.de): „diese aktuell bei flatex handelbar … Die Produkte können regulär online gekauft werden“. Der flatex.at Fondsfinder führt den Fonds nicht, er listet nur sparplanfähige Produkte. flatex Österreich ist dieselbe Bank (flatexDEGIRO Bank SE, Niederlassung Österreich); Elias wertet sie wie Deutschland (01.12.2026). " + AT_SUKUK_UNIVERSUM
          },
          "halalEdelmetalle": {
            "url": "https://www.flatex.at/produkte-handel/produkte/edelmetalle/",
            "stand": "01.12.2026",
            "hinweis": "Kaufbar: alle acht Edelmetall-ETCs. flatex.at, Seite Edelmetalle, Tabellen Gold ETCs und Silber ETCs, abgerufen am 01.12.2026: Invesco Physical Gold (IE00B579F325), Invesco Physical Silver (IE00B43VDT70), WisdomTree Physical Gold (JE00B1VS3770), Core Physical Gold (JE00BN2CJ301), Physical Swiss Gold (JE00B588CD74), Physical Silver (JE00B1VS3333), Core Physical Silver (JE00BQRFDY49), Royal Mint (XS2115336336). " + AT_METALL_UNIVERSUM
          }
        },
        "finanzPunkte": {
          "depotgebuehr": 16,
          "etfSparplanProzent": 6,
          "etfSparplanPauschal": 1.333,
          "orderProzent": 3,
          "orderPauschal": 0,
          "mindestsparrate": 1,
          "maximalsparrate": 1,
          "intervalle": 2.0,
          "handelsplaetze": 2,
          "kapest": 9,
          "kundenservice": 4,
          "app": 5,
          "abzug": 0
        },
        "halalAnlagenPunkte": {
          "halalEtfsFonds": 5,
          "halalSukuk": 1,
          "halalEdelmetalle": 8
        }
      },
      {
        "id": "traders-place-depot-at",
        "name": "Traders Place",
        "produkt": "Depot",
        "domain": "tradersplace.de",
        "haus": "traders-place",
        "werte": {
          "zinsfreiAbStart": "gut",
          "halalEtfsFonds": "6 von 6",
          "halalSukuk": "1 von 1",
          "halalEdelmetalle": "8 von 8",
          "depotgebuehr": "0€",
          "orderkosten": "0,95€ je Order unter 500€, ab 500€: 0€",
          "etfSparplanKosten": "0€",
          "sparrate": "1€ bis 7.500€",
          "intervalle": "Woche, Zweiwöchentlich, Monat, Zweimonatlich, Quartal, Halbjahr, Jahr",
          "kundenservice": "E-Mail, Telefon, Chat",
          "handelsplaetze": "AT, Europa (ex-AT), USA, Sonstige, OTC",
          "kapest": false,
          "appIos": "4,3 / 5"
        },
        "quellen": {
          "zinsfreiAbStart": {
            "url": "https://tradersplace.de/konditionen",
            "stand": "09.12.2026",
            "hinweis": "Beleg aus dem deutschen Vergleich, dasselbe Produkt für Kunden in Österreich: Reiter Kontokonditionen, „Zinssätze Verrechnungskonto … EUR-Verrechnungskonto Guthabenzinssatz 0% p.a. … Fremdwährungs-Verrechnungskonto (USD, CHF, GBP) Guthabenzinssatz 0% p.a.“ / Zinskonto (tradersplace.de/angebot/uebersicht/zinskonto): „Um das Zinskonto zu eröffnen, benötigst du ein Traders Place Depot. Einzahlungen auf das Zinskonto können nur von deinem bestehenden Traders Place Verrechnungskonto erfolgen“"
          },
          "orderkosten": {
            "url": "https://tradersplace.de/konditionen",
            "stand": "09.12.2026",
            "hinweis": "Beleg aus dem deutschen Vergleich, dasselbe Produkt für Kunden in Österreich: Handelsplatz gettex: „Gebühr je Order bei Aktien, ETFs, Fonds und Anleihen“ „€ 0,00“, „Gebühr bei Orders unter € 500,- Kurswert“ „€ 0,95“."
          },
          "etfSparplanKosten": {
            "url": "https://tradersplace.de/konditionen",
            "stand": "09.12.2026",
            "hinweis": "Beleg aus dem deutschen Vergleich, dasselbe Produkt für Kunden in Österreich: „Sparpläne in ETFs und Fonds unserer Premium Partner Amundi, DWS, DJE, DWS xtrackers, iShares und Vanguard“ „€ 0,00“, „Sonstige Sparpläne in ETFs und Fonds“ „€ 0,50“."
          },
          "kapest": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 23.11.2026: „Steuereinfach in Österreich“ nein. Die KESt führst du über die Steuererklärung selbst ab."
          },
          "appIos": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 23.11.2026"
          },
          "handelsplaetze": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 23.11.2026"
          },
          "halalEtfsFonds": {
            "url": "https://www.tradersplace.de/wertpapiersuche",
            "stand": "22.12.2026",
            "hinweis": "Kaufbar: alle sechs. Traders Place Wertpapiersuche (tradersplace.de/wertpapiersuche, deutscher Vergleich, dasselbe Depot), Beleg vom 16.10.2026 für iShares MSCI World Islamic, Invesco Dow Jones Islamic Global Developed Markets, Invesco MSCI ACWI Islamic, HANetf Saturna Al-Kawthar Global Focused Equity und Comgest Growth Europe S. Neu am 22.12.2026, 09:12: Die Wertpapiersuche findet den Franklin Shariah Technology Fund (ISIN LU2458330086), „Franklin Shariah Technology Fund - A (acc) USD, Fonds, USD 18,25“, dazu gettex EUR 16,97; am 16.10.2026 stand er dort noch nicht im Angebot. Die Suche zeigt auch Börsenplätze, ein Kaufauftrag wurde nicht getestet (derselbe Maßstab wie beim Beleg vom 16.10.). Den Ausgabeaufschlag des Franklin belegt Traders Place nicht, er zählt darum in der Note wie bei vollem Aufschlag halb (Elias, 15.09.2026, wie bei flatex): 5,5 von 6 Punkten. " + AT_ETF_UNIVERSUM
          },
          "halalSukuk": {
            "url": "https://www.tradersplace.de/wertpapiersuche",
            "stand": "16.10.2026",
            "hinweis": "Kaufbar: iShares USD Sukuk. Traders Place Wertpapiersuche (deutscher Vergleich, dasselbe Depot), Beleg vom 16.10.2026. " + AT_SUKUK_UNIVERSUM
          },
          "halalEdelmetalle": {
            "url": "https://www.tradersplace.de/wertpapiersuche",
            "stand": "04.11.2026",
            "hinweis": "Kaufbar: Invesco Physical Gold, Invesco Physical Silver, WisdomTree Physical Gold, WisdomTree Core Physical Gold, WisdomTree Physical Swiss Gold, WisdomTree Physical Silver, WisdomTree Core Physical Silver, Royal Mint Physical Gold ETC. Traders Place Wertpapiersuche (deutscher Vergleich, dasselbe Depot), Belege vom 16.10.2026 und, für den Royal Mint, vom 04.11.2026. " + AT_METALL_UNIVERSUM
          }
        },
        "finanzPunkte": {
          "depotgebuehr": 16,
          "etfSparplanProzent": 6,
          "etfSparplanPauschal": 4,
          "orderProzent": 3,
          "orderPauschal": 6,
          "mindestsparrate": 3,
          "maximalsparrate": 0.667,
          "intervalle": 2.5,
          "handelsplaetze": 2,
          "kapest": 0,
          "kundenservice": 5,
          "app": 5,
          "abzug": 0
        },
        "halalAnlagenPunkte": {
          "halalEtfsFonds": 5.5,
          "halalSukuk": 1,
          "halalEdelmetalle": 8
        },
        "link": "/out/traders-place-at"
      },
      {
        "id": "smartbroker-plus-depot-at",
        "name": "Smartbroker+",
        "produkt": "Depot",
        "domain": "smartbrokerplus.de",
        "haus": "smartbroker",
        "link": "/out/smartbroker-at",
        "werte": {
          "zinsfreiAbStart": "gut",
          "halalEtfsFonds": "6 von 6",
          "halalSukuk": "1 von 1",
          "halalEdelmetalle": "8 von 8",
          "depotgebuehr": "0€",
          "orderkosten": "1€ je Order unter 500€, ab 500€: 0€",
          "etfSparplanKosten": "0€",
          "sparrate": "1€ bis 5.000€",
          "intervalle": "Monat, Zweimonatlich, Quartal, Halbjahr, Jahr",
          "kundenservice": "E-Mail, Telefon, Chat",
          "handelsplaetze": "AT, Europa (ex-AT), USA, Sonstige, OTC",
          "kapest": false,
          "appIos": "4,2 / 5"
        },
        "quellen": {
          "zinsfreiAbStart": {
            "url": "https://www.smartbrokerplus.de/de-de/konditionen/",
            "stand": "25.11.2026",
            "hinweis": "Beleg aus dem deutschen Vergleich, dasselbe Produkt für Kunden in Österreich: Konditionen: „Wertpapierverwahrung und Kontoführung (Baader): Depotführung inklusive Nebendepots kostenlos, Kontoführung inklusive Währungskonten kostenlos“; Guthabenzinsen werden nur unter „Zinskonto (Baader)“ genannt: „Zinssatz für Guthaben auf dem Zinskonto 2,25 % p.a.“ / Zinskonto-Seite: „auf das Guthaben auf einem separat zu eröffnendem Zinskonto“ Für Kunden in Österreich schriftlich bestätigt vom Smartbroker-Kundenservice am 25.11.2026: „Ein Wertpapierkredit wird nicht automatisch eingerichtet. Diesen müssen Sie bei Bedarf eigenständig beantragen.“"
          },
          "orderkosten": {
            "url": "https://www.smartbrokerplus.de/de-de/konditionen/",
            "stand": "06.10.2026",
            "hinweis": "Beleg aus dem deutschen Vergleich, dasselbe Produkt für Kunden in Österreich: Transaktionspreise, gettex (Aktien, Anleihen, ETFs/ETPs, Fonds): „0 EUR (ab 500 EUR Ordervolumen)“, „1 EUR (bis 499,99 EUR Ordervolumen)“."
          },
          "kapest": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 23.11.2026: „Steuereinfach in Österreich“ nein. Die KESt führst du über die Steuererklärung selbst ab."
          },
          "appIos": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 23.11.2026"
          },
          "handelsplaetze": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 23.11.2026"
          },
          "halalEtfsFonds": {
            "url": "https://www.smartbrokerplus.de/api/data/tradeable-assets/?q=IE00B27YCN58",
            "stand": "01.12.2026",
            "hinweis": "Kaufbar: iShares MSCI World Islamic, Invesco Dow Jones Islamic Global Developed Markets, Invesco MSCI ACWI Islamic, HANetf Saturna Al-Kawthar Global Focused Equity, Comgest Growth Europe S, Franklin Shariah Technology Fund. Smartbroker+, Wertpapier-Schnittstelle je ISIN abgefragt am 01.12.2026: Alle sechs sind handelbar. Smartbroker+ führt keine eigene Österreich-Liste, es gilt die deutsche Plattform, die Kunden aus Österreich aufnimmt. " + AT_ETF_UNIVERSUM
          },
          "halalSukuk": {
            "url": "https://www.smartbrokerplus.de/api/data/tradeable-assets/?q=IE000929U2U9",
            "stand": "01.12.2026",
            "hinweis": "Kaufbar: iShares USD Sukuk. Smartbroker+, Wertpapier-Schnittstelle je ISIN abgefragt am 01.12.2026: handelbar. Deutsche Plattform, die Kunden aus Österreich aufnimmt. " + AT_SUKUK_UNIVERSUM
          },
          "halalEdelmetalle": {
            "url": "https://www.smartbrokerplus.de/api/data/tradeable-assets/?q=IE00B579F325",
            "stand": "01.12.2026",
            "hinweis": "Kaufbar: Invesco Physical Gold, Invesco Physical Silver, WisdomTree Physical Gold, WisdomTree Core Physical Gold, WisdomTree Physical Swiss Gold, WisdomTree Physical Silver, WisdomTree Core Physical Silver, Royal Mint Physical Gold ETC. Smartbroker+, Wertpapier-Schnittstelle je ISIN abgefragt am 01.12.2026: Alle acht sind handelbar. Deutsche Plattform, die Kunden aus Österreich aufnimmt. " + AT_METALL_UNIVERSUM
          }
        },
        "finanzPunkte": {
          "depotgebuehr": 16,
          "etfSparplanProzent": 6,
          "etfSparplanPauschal": 4,
          "orderProzent": 3,
          "orderPauschal": 6,
          "mindestsparrate": 3,
          "maximalsparrate": 0.667,
          "intervalle": 2.5,
          "handelsplaetze": 2,
          "kapest": 0,
          "kundenservice": 5,
          "app": 5,
          "abzug": 0
        },
        "halalAnlagenPunkte": {
          "halalEtfsFonds": 6,
          "halalSukuk": 1,
          "halalEdelmetalle": 8
        }
      },
      {
        "id": "trade-republic-depot-at",
        "name": "Trade Republic",
        "produkt": "Depot",
        "domain": "traderepublic.com",
        "haus": "trade-republic",
        "werte": {
          "zinsfreiAbStart": "gut",
          "halalEtfsFonds": "4 von 6",
          "halalSukuk": "1 von 1",
          "halalEdelmetalle": "8 von 8",
          "depotgebuehr": "0 €",
          "orderkosten": "1 € (Wiener Börse 2 €)",
          "etfSparplanKosten": "0 €",
          "sparrate": "1 € bis 10.000 €",
          "intervalle": "Woche, Zweiwöchentlich, Monat, Quartal",
          "handelsplaetze": "AT, Europa (ex-AT), USA, Sonstige, OTC",
          "kapest": true,
          "appIos": "4,4 / 5",
          "kundenservice": "Telefon, Chat"
        },
        "quellen": {
          "depotgebuehr": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 23.11.2026"
          },
          "orderkosten": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 23.11.2026"
          },
          "etfSparplanKosten": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 23.11.2026"
          },
          "sparrate": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 23.11.2026"
          },
          "intervalle": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 23.11.2026"
          },
          "handelsplaetze": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 23.11.2026"
          },
          "kapest": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 23.11.2026"
          },
          "appIos": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 23.11.2026"
          },
          "kundenservice": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 23.11.2026"
          },
          "zinsfreiAbStart": {
            "url": "https://traderepublic.com/de-at/zinsen",
            "stand": "23.11.2026",
            "hinweis": "Trade Republic Österreich, Zinsseite: „Aktiviere die Zinsfunktion in der App und erhalte Zinsen auf dein gesamtes Cash.“ und „Ja, du kannst die Zinsen in der App deaktivieren“. Zinsen laufen also erst nach eigener Aktivierung. Anbieter: „Trade Republic Bank GmbH, Branch Austria, Kärntner Ring 5-7, 1010 Wien“."
          },
          "halalEtfsFonds": {
            "url": "https://assets.traderepublic.com/assets/files/AT/Instrument_Universe_AT_de.pdf",
            "stand": "01.12.2026",
            "hinweis": "Kaufbar: iShares MSCI World Islamic, Invesco Dow Jones Islamic Global Developed Markets, Invesco MSCI ACWI Islamic, HANetf Saturna Al-Kawthar Global Focused Equity. Nicht im Angebot: Comgest Growth Europe S, Franklin Shariah Technology Fund. Trade Republic, eigene Liste „Handelsuniversum Österreich“ (PDF, abgerufen am 01.12.2026), jede ISIN in der Liste gesucht. Comgest Growth Europe S und Franklin Shariah Technology Fund stehen nicht darin. " + AT_ETF_UNIVERSUM
          },
          "halalSukuk": {
            "url": "https://assets.traderepublic.com/assets/files/AT/Instrument_Universe_AT_de.pdf",
            "stand": "01.12.2026",
            "hinweis": "Kaufbar: iShares USD Sukuk. Trade Republic, eigene Liste „Handelsuniversum Österreich“ (PDF, abgerufen am 01.12.2026), jede ISIN in der Liste gesucht. Comgest Growth Europe S und Franklin Shariah Technology Fund stehen nicht darin. " + AT_SUKUK_UNIVERSUM
          },
          "halalEdelmetalle": {
            "url": "https://assets.traderepublic.com/assets/files/AT/Instrument_Universe_AT_de.pdf",
            "stand": "01.12.2026",
            "hinweis": "Kaufbar: Invesco Physical Gold, Invesco Physical Silver, WisdomTree Physical Gold, WisdomTree Core Physical Gold, WisdomTree Physical Swiss Gold, WisdomTree Physical Silver, WisdomTree Core Physical Silver, Royal Mint Physical Gold ETC. Trade Republic, eigene Liste „Handelsuniversum Österreich“ (PDF, abgerufen am 01.12.2026), jede ISIN in der Liste gesucht. Comgest Growth Europe S und Franklin Shariah Technology Fund stehen nicht darin. " + AT_METALL_UNIVERSUM
          }
        },
        "finanzPunkte": {
          "depotgebuehr": 16,
          "etfSparplanProzent": 6,
          "etfSparplanPauschal": 4,
          "orderProzent": 3,
          "orderPauschal": 4,
          "mindestsparrate": 3,
          "maximalsparrate": 0.667,
          "intervalle": 2.0,
          "handelsplaetze": 2,
          "kapest": 9,
          "kundenservice": 3,
          "app": 5,
          "abzug": 0
        },
        "halalAnlagenPunkte": {
          "halalEtfsFonds": 4,
          "halalSukuk": 1,
          "halalEdelmetalle": 8
        }
      },
      {
        "id": "dkb-depot-at",
        "name": "DKB",
        "produkt": "Depot",
        "domain": "dkb.de",
        "haus": "dkb",
        "werte": {
          "zinsfreiAbStart": "gut",
          "halalEtfsFonds": "3 von 6",
          "halalSukuk": null,
          "halalEdelmetalle": "7 von 8",
          "depotgebuehr": "0€",
          "orderkosten": "10€",
          "etfSparplanKosten": "1,50€",
          "sparrate": "25€ bis 5.000€",
          "intervalle": "Monat, Zweimonatlich, Quartal, Halbjahr, Jahr",
          "kundenservice": "E-Mail, Telefon, Chat",
          "handelsplaetze": "DE, Europa (ex-DE), USA, Sonstige, OTC",
          "kapest": false,
          "appIos": "4,6 / 5"
        },
        "quellen": {
          "kapest": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 23.11.2026: „Der Nachteil ist allerdings, dass ein deutscher Depotanbieter die Kapitalertragsteuer nicht automatisch an das Finanzamt abführt.“ Als deutsche Broker mit steuereinfachem Depot nennt die Seite nur Trade Republic und Flatex. Die DKB hat keine Niederlassung in Österreich, die KESt führst du über die Steuererklärung selbst ab."
          },
          "zinsfreiAbStart": {
            "url": "https://dok.dkb.de/pdf/plv_pk_konten.pdf",
            "stand": "20.09.2026",
            "hinweis": "Beleg aus dem deutschen Vergleich, dasselbe Produkt für Kunden in Österreich: Preis- und Leistungsverzeichnis Konten, Stand 15. September 2026: „Guthabenzinsen (variabel) für Guthaben auf dem Girokonto, Girokonto u18 und Basiskonto 0,00% p. a.“ Kunden mit Wohnsitz in Österreich können das Depot laut Programmbeschreibung der DKB bei FinanceQuality eröffnen (Kampagne DKB-Broker, gelesen 23.11.2026). Verzinst werden bei der DKB nur die getrennten Tagesgeld- und Sparkonten, nicht das Girokonto selbst; eine eigene Fassung für Österreich haben wir nicht gefunden."
          },
          "appIos": {
            "url": "https://www.finanzfluss.de/vergleich/depot/",
            "stand": "14.09.2026",
            "hinweis": "Finanzfluss Depot-Vergleich (Deutschland), App-Bewertung iOS und Android je 4,6 / 5; DKB steht nicht im Österreich-Vergleich von Finanzfluss."
          },
          "halalEtfsFonds": {
            "url": "https://www.finanzfluss.de/informer/etf/ie00b27ycn58/",
            "stand": "07.11.2026",
            "hinweis": "Kaufbar: iShares MSCI World Islamic, Invesco Dow Jones Islamic Global Developed Markets, HANetf Saturna Al-Kawthar Global Focused Equity. Offen: Invesco MSCI ACWI Islamic, Comgest Growth Europe S, Franklin Shariah Technology Fund. Finanzfluss Informer je ISIN, gelesen am 07.11.2026 (Portal-Beleg, deutscher Vergleich, dasselbe Depot; DKB nimmt laut Programmbeschreibung Kunden mit Wohnsitz Österreich). Invesco MSCI ACWI Islamic, Comgest und Franklin nennt der Informer nicht, ein Beleg der DKB fehlt, deshalb offen. " + AT_ETF_UNIVERSUM
          },
          "halalSukuk": {
            "url": "https://www.finanzfluss.de/informer/etf/ie000929u2u9/",
            "stand": "07.11.2026",
            "hinweis": "Offen: iShares USD Sukuk. Finanzfluss Informer nennt die DKB beim iShares USD Sukuk nicht, ein Beleg der DKB fehlt, deshalb offen. " + AT_SUKUK_UNIVERSUM
          },
          "halalEdelmetalle": {
            "url": "https://www.finanzfluss.de/informer/etf/ie00b43vdt70/",
            "stand": "07.11.2026",
            "hinweis": "Kaufbar: Invesco Physical Silver, WisdomTree Physical Gold, WisdomTree Core Physical Gold, WisdomTree Physical Swiss Gold, WisdomTree Physical Silver, WisdomTree Core Physical Silver, Royal Mint Physical Gold ETC. Offen: Invesco Physical Gold. Finanzfluss Informer je ISIN, gelesen am 07.11.2026 (Portal-Beleg, deutscher Vergleich, dasselbe Depot). Invesco Physical Gold nennt der Informer bei der DKB nicht, ein Beleg der DKB fehlt, deshalb offen. " + AT_METALL_UNIVERSUM
          }
        },
        "finanzPunkte": {
          "depotgebuehr": 16,
          "etfSparplanProzent": 6,
          "etfSparplanPauschal": 1.333,
          "orderProzent": 3,
          "orderPauschal": 0,
          "mindestsparrate": 1,
          "maximalsparrate": 0.667,
          "intervalle": 2.5,
          "handelsplaetze": 2,
          "kapest": 0,
          "kundenservice": 5,
          "app": 5,
          "abzug": 0
        },
        "halalAnlagenPunkte": {
          "halalEtfsFonds": 3,
          "halalEdelmetalle": 7
        },
        "link": "/out/dkb-depot-at"
      },
      {
        "id": "scalable-capital-depot-at",
        "name": "Scalable Capital",
        "produkt": "Free Broker",
        "domain": "scalable.capital",
        "haus": "scalable-at",
        "link": "/out/scalable-at",
        "werte": {
          "zinsfreiAbStart": "gut",
          "halalEtfsFonds": "6 von 6",
          "halalSukuk": "1 von 1",
          "halalEdelmetalle": "8 von 8",
          "depotgebuehr": "0 €",
          "orderkosten": "0,99 € (gettex), Xetra 1,99 €",
          "etfSparplanKosten": "0 €",
          "sparrate": "1 € bis 5.000 €",
          "intervalle": "Monat, Zweimonatlich, Quartal, Halbjahr, Jahr",
          "handelsplaetze": "Europa (ex-AT)",
          "kapest": true,
          "appIos": "4,6 / 5",
          "kundenservice": "E-Mail, Telefon, Chat"
        },
        "quellen": {
          "depotgebuehr": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 23.11.2026"
          },
          "etfSparplanKosten": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 23.11.2026"
          },
          "sparrate": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 23.11.2026"
          },
          "intervalle": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 23.11.2026"
          },
          "handelsplaetze": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 23.11.2026"
          },
          "appIos": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 23.11.2026"
          },
          "kundenservice": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 23.11.2026"
          },
          "kapest": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 23.11.2026: „Steuereinfach für Neukunden“."
          },
          "orderkosten": {
            "url": "https://at.scalable.capital/trading-gebuehren",
            "stand": "23.11.2026",
            "hinweis": "Scalable Capital Österreich, Trading-Gebühren: 0,99 € je Order über gettex, Xetra 1,99 €."
          },
          "zinsfreiAbStart": {
            "url": "https://at.scalable.capital/country-annex-austria",
            "stand": "25.11.2026",
            "hinweis": "Länderanhang Österreich der Scalable Capital Bank GmbH Zweigniederlassung Österreich (Kundendokumente ab 20.11.2026), Preis- und Leistungsverzeichnis Österreich, Verzinsung von Guthaben: „Verrechnungskonten: 0,00 % p.a.“ Zinsübersicht Österreich (at.scalable.capital/zinsuebersicht, gelesen 25.11.2026): Verrechnungskonten „0 % p.a.“, mit und ohne PRIME+. Zinsen gibt es nur auf dem Tagesgeld, einem eigenen Konto (Hilfe Österreich, help.scalable.capital/de-AT, „Wie eröffne ich das Tagesgeldkonto?“): „Nach der Eröffnung erhält Ihr Tagesgeldkonto eine eigene IBAN.“ und für den Zins „müssen Sie Guthaben aktiv auf dieses Konto einzahlen“. Scalable Affiliate-Team, Mail vom 26.11.2026 auf unsere Frage zum Verrechnungskonto in Österreich: „der Mechanismus ist in allen Ländern gleich: Zinsen gibt es nur im separaten Tagesgeldkonto.“ Beleg ~/rebrand/data/vergleiche/belege/scalable/2026-11-26-2a27dea4.txt."
          },
          "halalEtfsFonds": {
            "url": "https://www.justetf.com/at/scalable-capital-etp-universe.html",
            "stand": "23.12.2026",
            "hinweis": "Kaufbar: alle sechs. iShares MSCI World Islamic, Invesco MSCI ACWI Islamic, HANetf Saturna Al-Kawthar Global Focused Equity nach justETF Österreich, „Scalable Capital ETF Universum“ (Stand der Liste 30.11.2026, abgerufen am 01.12.2026). Invesco Dow Jones Islamic Global Developed Markets, Comgest Growth Europe S und Franklin Shariah Technology Fund schriftlich vom Scalable Affiliate-Team für Kunden mit Wohnsitz in Österreich (Mail vom 23.12.2026): „ISIN 1: Einmalkauf und Sparplan möglich“, ISIN 2 und 3 „Einmalkauf möglich, Sparplan nicht möglich“. Den Ausgabeaufschlag der beiden Fonds belegt Scalable nicht, sie zählen darum in der Note wie bei vollem Aufschlag halb. " + AT_ETF_UNIVERSUM
          },
          "halalSukuk": {
            "url": "https://www.justetf.com/at/scalable-capital-etp-universe.html",
            "stand": "01.12.2026",
            "hinweis": "Kaufbar: iShares USD Sukuk. justETF Österreich, „Scalable Capital ETF Universum“ (Stand der Liste 30.11.2026, abgerufen am 01.12.2026). " + AT_SUKUK_UNIVERSUM
          },
          "halalEdelmetalle": {
            "url": "https://www.justetf.com/at/scalable-capital-etp-universe.html",
            "stand": "01.12.2026",
            "hinweis": "Kaufbar: Invesco Physical Gold, Invesco Physical Silver, WisdomTree Physical Gold, WisdomTree Core Physical Gold, WisdomTree Physical Swiss Gold, WisdomTree Physical Silver, WisdomTree Core Physical Silver, Royal Mint Physical Gold ETC. justETF Österreich, „Scalable Capital ETF Universum“ (Stand der Liste 30.11.2026, abgerufen am 01.12.2026): alle acht in der Liste. " + AT_METALL_UNIVERSUM
          }
        },
        "finanzPunkte": {
          "depotgebuehr": 16,
          "etfSparplanProzent": 6,
          "etfSparplanPauschal": 4,
          "orderProzent": 3,
          "orderPauschal": 4,
          "mindestsparrate": 3,
          "maximalsparrate": 0.667,
          "intervalle": 2.5,
          "handelsplaetze": 1,
          "kapest": 9,
          "kundenservice": 5,
          "app": 5,
          "abzug": 0
        },
        "halalAnlagenPunkte": {
          "halalEtfsFonds": 5,
          "halalSukuk": 1,
          "halalEdelmetalle": 8
        }
      },
      {
        "id": "dadat-depot-at",
        "name": "DADAT",
        "produkt": "Depot",
        "domain": "dad.at",
        "haus": "dadat",
        "werte": {
          "zinsfreiAbStart": "gut",
          "halalEtfsFonds": "1 von 6",
          "halalSukuk": "0 von 1",
          "halalEdelmetalle": "1 von 8",
          "depotgebuehr": "0 €",
          "orderkosten": "1,90 € + 0,1 % (Wiener Börse 3,90 € + 0,13 %)",
          "etfSparplanKosten": "0,75 €",
          "sparrate": "10 € bis unbegrenzt",
          "intervalle": "Monat, Quartal",
          "handelsplaetze": "AT, Europa (ex-AT), USA, Sonstige, OTC",
          "kapest": true,
          "appIos": "4,5 / 5",
          "kundenservice": "E-Mail, Telefon, Chat"
        },
        "quellen": {
          "depotgebuehr": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 23.11.2026"
          },
          "orderkosten": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 23.11.2026"
          },
          "etfSparplanKosten": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 23.11.2026"
          },
          "sparrate": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 23.11.2026"
          },
          "intervalle": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 23.11.2026"
          },
          "handelsplaetze": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 23.11.2026"
          },
          "kapest": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 23.11.2026"
          },
          "appIos": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 23.11.2026"
          },
          "kundenservice": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 23.11.2026"
          },
          "zinsfreiAbStart": {
            "url": "https://www.dad.at/service/service/konditionen",
            "stand": "23.11.2026",
            "hinweis": "DADAT Konditionen, Verrechnungskonto: „Habenzinssatz 0,00%“. DADAT Marketing- & Presse-Team, Mail vom 27.11.2026 (Ticket 2026112574002762): „Konto ohne Habenzins: Ja, unser normales Girokonto wird ohne Habenzins geführt.“ und „Stille Überziehung am Verrechnungskonto: Ja, diese kann bei Eröffnung ausgeschlossen werden. Wir möchten jedoch darauf hinweisen, dass wir uns vorbehalten, dies jederzeit wieder zurückzunehmen.“ Beleg ~/rebrand/data/vergleiche/belege/dadat-bank/2026-11-27-b71cdfb4.txt."
          },
          "halalEtfsFonds": {
            "url": "https://www.dad.at/",
            "stand": "27.11.2026",
            "hinweis": "Kaufbar: iShares MSCI World Islamic. Nicht im Angebot: Invesco MSCI ACWI Islamic. Offen: Invesco Dow Jones Islamic Global Developed Markets, HANetf Saturna Al-Kawthar Global Focused Equity, Comgest Growth Europe S, Franklin Shariah Technology Fund. DADAT Marketing- & Presse-Team, Mail vom 27.11.2026 (Ticket 2026112574002762): iShares MSCI World Islamic „Ja“, Invesco MSCI ACWI Islamic „Nein“. Die Mail fragte nur vier ISIN, die übrigen Papiere sind offen. Die öffentliche Sparplanliste (dad.at, abgerufen am 01.12.2026, 326 ISIN) enthält keines unserer Papiere: als Sparplan nein. " + AT_ETF_UNIVERSUM
          },
          "halalSukuk": {
            "url": "https://www.dad.at/",
            "stand": "27.11.2026",
            "hinweis": "Nicht im Angebot: iShares USD Sukuk. DADAT Marketing- & Presse-Team, Mail vom 27.11.2026 (Ticket 2026112574002762): „IE000929U2U9 – iShares USD Sukuk UCITS ETF: Nein“. " + AT_SUKUK_UNIVERSUM
          },
          "halalEdelmetalle": {
            "url": "https://www.dad.at/",
            "stand": "27.11.2026",
            "hinweis": "Kaufbar: Royal Mint Physical Gold ETC. Offen: Invesco Physical Gold, Invesco Physical Silver, WisdomTree Physical Gold, WisdomTree Core Physical Gold, WisdomTree Physical Swiss Gold, WisdomTree Physical Silver, WisdomTree Core Physical Silver. DADAT Marketing- & Presse-Team, Mail vom 27.11.2026 (Ticket 2026112574002762): „XS2115336336 – Royal Mint Responsibly Sourced Physical Gold ETC: Ja“. Die Mail fragte nur diese vier ISIN, die sieben Invesco- und WisdomTree-ETCs sind offen. " + AT_METALL_UNIVERSUM
          }
        },
        "finanzPunkte": {
          "depotgebuehr": 16,
          "etfSparplanProzent": 6,
          "etfSparplanPauschal": 2.667,
          "orderProzent": 1.5,
          "orderPauschal": 2,
          "mindestsparrate": 2,
          "maximalsparrate": 1,
          "intervalle": 1.0,
          "handelsplaetze": 2,
          "kapest": 9,
          "kundenservice": 5,
          "app": 5,
          "abzug": 0
        },
        "halalAnlagenPunkte": {
          "halalEtfsFonds": 1,
          "halalSukuk": 0,
          "halalEdelmetalle": 1
        }
      },
      {
        "id": "easybank-depot-at",
        "name": "easybank",
        "produkt": "easy Wertpapierdepot",
        "domain": "easybank.at",
        "haus": "easybank",
        "werte": {
          "zinsfreiAbStart": "gut",
          "halalEtfsFonds": null,
          "halalSukuk": null,
          "halalEdelmetalle": null,
          "depotgebuehr": "0,12 % (mindestens 5,40 € je Position und 15 € je Depot), dazu 18 € im Jahr fürs Verrechnungskonto",
          "orderkosten": "4,95 €",
          "etfSparplanKosten": "1,25 €",
          "sparrate": "50 € bis unbegrenzt",
          "intervalle": "Monat",
          "handelsplaetze": "AT, Europa (ex-AT), USA, Sonstige, OTC",
          "kapest": true,
          "appIos": "4,6 / 5",
          "kundenservice": "Telefon, Chat"
        },
        "quellen": {
          "depotgebuehr": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 23.11.2026"
          },
          "orderkosten": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 23.11.2026"
          },
          "etfSparplanKosten": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 23.11.2026"
          },
          "sparrate": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 23.11.2026"
          },
          "intervalle": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 23.11.2026"
          },
          "handelsplaetze": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 23.11.2026"
          },
          "kapest": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 23.11.2026"
          },
          "appIos": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 23.11.2026"
          },
          "kundenservice": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 23.11.2026"
          },
          "zinsfreiAbStart": {
            "url": "https://www.easybank.at/resource/blob/85454/c7d4ef0b47283c7f966292c3c97d9f22/easy-flat-wertpapierdepot-data.pdf",
            "stand": "23.11.2026",
            "hinweis": "easybank Konditionen easy Wertpapierdepot, gültig ab 10.11.2026: „easy Verrechnungskonto EUR (obligatorisch zum Depot) Grundzinssatz 0,00 % p.a., fix“."
          },
          "halalEtfsFonds": {
            "url": "https://www.easybank.at/easybank/anlegen/sparplaene/etf-sparplan",
            "stand": "01.12.2026",
            "hinweis": "Offen: alle 6 Papiere. Sparplan: nein, belegt. easybank, ETF-Sparplanseite (abgerufen am 01.12.2026, 144 ISIN) enthält keines dieser Papiere, easybank Markets zeigt bei allen das eigene Feld „Sparplan: Nein“. Einmalkauf: easybank nennt keine Instrumentenliste, Antwort der Bank offen. " + AT_ETF_UNIVERSUM
          },
          "halalSukuk": {
            "url": "https://www.easybank.at/easybank/anlegen/sparplaene/etf-sparplan",
            "stand": "01.12.2026",
            "hinweis": "Offen: iShares USD Sukuk. Sparplan: nein, belegt. easybank, ETF-Sparplanseite (abgerufen am 01.12.2026, 144 ISIN) enthält keines dieser Papiere, easybank Markets zeigt bei allen das eigene Feld „Sparplan: Nein“. Einmalkauf: easybank nennt keine Instrumentenliste, Antwort der Bank offen. " + AT_SUKUK_UNIVERSUM
          },
          "halalEdelmetalle": {
            "url": "https://www.easybank.at/easybank/anlegen/sparplaene/etf-sparplan",
            "stand": "01.12.2026",
            "hinweis": "Offen: alle 8 Papiere. Sparplan: nein, belegt. easybank, ETF-Sparplanseite (abgerufen am 01.12.2026, 144 ISIN) enthält keines dieser Papiere, easybank Markets zeigt bei allen das eigene Feld „Sparplan: Nein“. Einmalkauf: easybank nennt keine Instrumentenliste, Antwort der Bank offen. " + AT_METALL_UNIVERSUM
          }
        },
        "finanzPunkte": {
          "depotgebuehr": 0,
          "etfSparplanProzent": 6,
          "etfSparplanPauschal": 1.333,
          "orderProzent": 3,
          "orderPauschal": 2,
          "mindestsparrate": 0,
          "maximalsparrate": 1,
          "intervalle": 0.5,
          "handelsplaetze": 2,
          "kapest": 9,
          "kundenservice": 3,
          "app": 5,
          "abzug": 0
        },
        "halalAnlagenPunkte": {}
      },
      {
        "id": "trading-212-depot-at",
        "name": "Trading 212",
        "produkt": "Depot",
        "domain": "trading212.com",
        "haus": "trading212",
        "werte": {
          "zinsfreiAbStart": "gut",
          "halalEtfsFonds": "4 von 6",
          "halalSukuk": "1 von 1",
          "halalEdelmetalle": "8 von 8",
          "depotgebuehr": "0 €",
          "orderkosten": "0 € (Wiener Börse 0 €)",
          "etfSparplanKosten": "0 €",
          "sparrate": "1 € bis unbegrenzt",
          "intervalle": "Monat, Halbjahr, Tag, Woche",
          "handelsplaetze": "AT, Europa (ex-AT), USA, Sonstige, OTC",
          "kapest": false,
          "appIos": "4,6 / 5",
          "kundenservice": "E-Mail, Chat"
        },
        "quellen": {
          "depotgebuehr": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "25.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 25.11.2026: Zeile „Trading 212 Depot“, Depotgebühr (p.a.): „0€“"
          },
          "etfSparplanKosten": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "25.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 25.11.2026: Zeile „Trading 212 Depot“, Ausführungskosten ETF-Sparplan: „0€“"
          },
          "sparrate": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "25.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 25.11.2026: Zeile „Trading 212 Depot“, Sparrate: „1€ bis unbegrenzt“"
          },
          "intervalle": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "25.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 25.11.2026: Zeile „Trading 212 Depot“, Ausführungsintervalle: angehakt: Monat, Halbjahr, Tag, Woche"
          },
          "handelsplaetze": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "25.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 25.11.2026: Zeile „Trading 212 Depot“, Handelsplätze: angehakt: AUT, Europa (ex-AUT), USA, Sonstige, OTC"
          },
          "kapest": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "25.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 25.11.2026: Zeile „Trading 212 Depot“, Steuereinfach in Österreich: Kreuz (nicht steuereinfach)"
          },
          "appIos": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "25.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 25.11.2026: Zeile „Trading 212 Depot“, App-Bewertung: „4,6 / 5“"
          },
          "kundenservice": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "25.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 25.11.2026: Zeile „Trading 212 Depot“, Kundenservice: Kanäle laut Symbolen: E-Mail, Chat"
          },
          "orderkosten": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "25.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 25.11.2026: Zeile „Trading 212 Depot“, Kosten pro Order: „0€“, Kosten Wien-Order „0€“"
          },
          "zinsfreiAbStart": {
            "url": "https://helpcentre.trading212.com/hc/en-us/articles/15475153380637-What-is-interest-on-cash",
            "stand": "25.11.2026",
            "hinweis": "Trading 212 Help Centre, „What is interest on cash“, gelesen am 25.11.2026: „You can disable it at any time via the 'Interest on cash' dashboard in your app“ und für das Einschalten „Tap the 'Enable' button.“ Für Trading 212 EU GmbH gilt „interest is paid on EUR balances up to €100,000 per account“. Zinsseite trading212.com/de/interest-on-cash, gelesen am 24.09.2026: „Wenn du Zinsen aktivierst, halten wir dein Guthaben bei unseren Partnerbanken und in qualifizierten Geldmarktfonds. Andernfalls halten wir es ausschließlich bei unseren Partnerbanken.“ Zinsen laufen also erst nach eigener Aktivierung."
          },
          "halalEtfsFonds": {
            "url": "https://www.trading212.com/de/trading-instruments/invest",
            "stand": "01.12.2026",
            "hinweis": "Kaufbar: iShares MSCI World Islamic, Invesco Dow Jones Islamic Global Developed Markets, Invesco MSCI ACWI Islamic, HANetf Saturna Al-Kawthar Global Focused Equity. Nicht im Angebot: Comgest Growth Europe S, Franklin Shariah Technology Fund. Trading 212, Liste „Alle Trading-Instrumente“, jede ISIN im Browser gesucht am 01.12.2026. Comgest Growth Europe S und Franklin Shariah Technology Fund stehen nicht in der Liste. Die Liste gilt für alle Trading-212-Gesellschaften, eine Länderspalte gibt es nicht. " + AT_ETF_UNIVERSUM
          },
          "halalSukuk": {
            "url": "https://www.trading212.com/de/trading-instruments/invest",
            "stand": "01.12.2026",
            "hinweis": "Kaufbar: iShares USD Sukuk. Trading 212, Liste „Alle Trading-Instrumente“, jede ISIN im Browser gesucht am 01.12.2026. Comgest Growth Europe S und Franklin Shariah Technology Fund stehen nicht in der Liste. Die Liste gilt für alle Trading-212-Gesellschaften, eine Länderspalte gibt es nicht. " + AT_SUKUK_UNIVERSUM
          },
          "halalEdelmetalle": {
            "url": "https://www.trading212.com/de/trading-instruments/invest",
            "stand": "01.12.2026",
            "hinweis": "Kaufbar: Invesco Physical Gold, Invesco Physical Silver, WisdomTree Physical Gold, WisdomTree Core Physical Gold, WisdomTree Physical Swiss Gold, WisdomTree Physical Silver, WisdomTree Core Physical Silver, Royal Mint Physical Gold ETC. Trading 212, Liste „Alle Trading-Instrumente“, jede ISIN im Browser gesucht am 01.12.2026. Comgest Growth Europe S und Franklin Shariah Technology Fund stehen nicht in der Liste. Die Liste gilt für alle Trading-212-Gesellschaften, eine Länderspalte gibt es nicht. " + AT_METALL_UNIVERSUM
          }
        },
        "finanzPunkte": {
          "depotgebuehr": 16,
          "etfSparplanProzent": 6,
          "etfSparplanPauschal": 4,
          "orderProzent": 3,
          "orderPauschal": 6,
          "mindestsparrate": 3,
          "maximalsparrate": 1,
          "intervalle": 2.0,
          "handelsplaetze": 2,
          "kapest": 0,
          "kundenservice": 3,
          "app": 5,
          "abzug": 0
        },
        "halalAnlagenPunkte": {
          "halalEtfsFonds": 4,
          "halalSukuk": 1,
          "halalEdelmetalle": 8
        }
      },
      {
        "id": "bitpanda-depot-at",
        "name": "Bitpanda",
        "produkt": "Depot",
        "domain": "bitpanda.com",
        "haus": "bitpanda",
        "werte": {
          "zinsfreiAbStart": "gut",
          "halalEtfsFonds": "3 von 6",
          "halalSukuk": "0 von 1",
          "halalEdelmetalle": "8 von 8",
          "depotgebuehr": "0 €",
          "orderkosten": "1 €",
          "etfSparplanKosten": "0 €",
          "sparrate": "2 € bis unbegrenzt",
          "intervalle": "Monat, Wöchentlich, Zweiwöchentlich",
          "handelsplaetze": "DE",
          "kapest": true,
          "appIos": "4,6 / 5",
          "kundenservice": "Chat"
        },
        "quellen": {
          "depotgebuehr": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "25.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 25.11.2026: Zeile „Bitpanda“, Depotgebühr (p.a.): „0€“"
          },
          "etfSparplanKosten": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "25.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 25.11.2026: Zeile „Bitpanda“, Ausführungskosten ETF-Sparplan: „0€“"
          },
          "sparrate": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "25.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 25.11.2026: Zeile „Bitpanda“, Sparrate: „2€ bis unbegrenzt“"
          },
          "intervalle": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "25.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 25.11.2026: Zeile „Bitpanda“, Ausführungsintervalle: angehakt: Monat, Wöchentlich, Zweiwöchentlich"
          },
          "handelsplaetze": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "25.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 25.11.2026: Zeile „Bitpanda“, Handelsplätze: angehakt: DE"
          },
          "kapest": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "25.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 25.11.2026: Zeile „Bitpanda“, Steuereinfach in Österreich: Haken (steuereinfach). Bitpanda führt Aktien und ETFs seit Ende Januar 2026 als echte Wertpapiere (bitpanda.com/en/stocks: „No, you trade real physical stocks and ETFs with full economic rights.“)"
          },
          "appIos": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "25.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 25.11.2026: Zeile „Bitpanda“, App-Bewertung: „4,6 / 5“"
          },
          "kundenservice": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "25.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 25.11.2026: Zeile „Bitpanda“, Kundenservice: Kanäle laut Symbolen: Chat"
          },
          "orderkosten": {
            "url": "https://www.bitpanda.com/en/stocks",
            "stand": "25.11.2026",
            "hinweis": "Bitpanda Stocks, FAQ, gelesen am 25.11.2026: „There's a flat trade fee of €1 per trade (or equivalent currency value) when buying or selling.“ und „Holding your stocks or ETFs is free and there are no custody fees.“ Finanzfluss Österreich: Kosten Wien-Order „Nicht möglich“."
          },
          "zinsfreiAbStart": {
            "url": "https://www.bitpanda.com/en/bitpanda-cash-plus",
            "stand": "25.11.2026",
            "hinweis": "Bitpanda Cash Plus, gelesen am 25.11.2026: Ertrag auf Guthaben gibt es erst nach Einschalten: „By switching the toggles you accept the derivative contract and start earning a yield.“ Ohne diesen Schritt läuft kein Zins. Ob Cash Plus für Kunden in Österreich angeboten wird, nennt die Seite nicht."
          },
          "halalEtfsFonds": {
            "url": "https://www.justetf.com/at/etf-profile.html?isin=IE00B27YCN58",
            "stand": "01.12.2026",
            "hinweis": "Kaufbar: iShares MSCI World Islamic, Invesco Dow Jones Islamic Global Developed Markets, HANetf Saturna Al-Kawthar Global Focused Equity. Nicht im Angebot: Comgest Growth Europe S, Franklin Shariah Technology Fund. Offen: Invesco MSCI ACWI Islamic. justETF Österreich, Sparplan-Angebote für Österreich (Tabelle „Alle Angebote anzeigen“), abgerufen am 01.12.2026; ein Portal-Beleg, Bitpanda veröffentlicht keine eigene Liste (Hilfeseite: Suche in der App), Fonds führt Bitpanda laut broker-test.at nicht. Invesco MSCI ACWI Islamic steht in keiner Liste, offen. " + AT_ETF_UNIVERSUM
          },
          "halalSukuk": {
            "url": "https://www.justetf.com/at/etf-profile.html?isin=IE00B27YCN58",
            "stand": "01.12.2026",
            "hinweis": "Nicht im Angebot belegt: iShares USD Sukuk (IE000929U2U9). Finanzfluss (gelesen am 01.12.2026) nennt Bitpanda für diesen Fonds nicht, sondern N26, Scalable Capital, Trade Republic und finanzen.net zero; im Vault-Register steht Bitpanda für diese ISIN unter „nicht im Angebot“ (07.11.2026). justETF Österreich führt Bitpanda dort im Sparplan-Block, widerspricht also; solange Bitpanda selbst nichts belegt, zählt der Sukuk nicht (Elias: keine Widersprüche online). Bitpanda veröffentlicht keine eigene Liste (Hilfeseite: Suche in der App). " + AT_SUKUK_UNIVERSUM
          },
          "halalEdelmetalle": {
            "url": "https://www.justetf.com/at/etf-profile.html?isin=IE00B27YCN58",
            "stand": "01.12.2026",
            "hinweis": "Kaufbar: Invesco Physical Gold, Invesco Physical Silver, WisdomTree Physical Gold, WisdomTree Core Physical Gold, WisdomTree Physical Swiss Gold, WisdomTree Physical Silver, WisdomTree Core Physical Silver, Royal Mint Physical Gold ETC. justETF Österreich, Sparplan-Angebote für Österreich (Tabelle „Alle Angebote anzeigen“), abgerufen am 01.12.2026; ein Portal-Beleg, Bitpanda veröffentlicht keine eigene Liste (Hilfeseite: Suche in der App), Fonds führt Bitpanda laut broker-test.at nicht. Invesco MSCI ACWI Islamic steht in keiner Liste, offen. " + AT_METALL_UNIVERSUM
          }
        },
        "finanzPunkte": {
          "depotgebuehr": 16,
          "etfSparplanProzent": 6,
          "etfSparplanPauschal": 4,
          "orderProzent": 3,
          "orderPauschal": 4,
          "mindestsparrate": 2,
          "maximalsparrate": 1,
          "intervalle": 1.5,
          "handelsplaetze": 1,
          "kapest": 9,
          "kundenservice": 1,
          "app": 5,
          "abzug": 0
        },
        "halalAnlagenPunkte": {
          "halalEtfsFonds": 3,
          "halalSukuk": 0,
          "halalEdelmetalle": 8
        }
      },
      {
        "id": "n26-depot-at",
        "name": "N26",
        "produkt": "Aktien und ETFs",
        "domain": "n26.com",
        "haus": "n26",
        "werte": {
          "zinsfreiAbStart": "gut",
          "halalEtfsFonds": "3 von 6",
          "halalSukuk": "1 von 1",
          "halalEdelmetalle": "3 von 8",
          "depotgebuehr": "0 €",
          "orderkosten": "0,90 €",
          "etfSparplanKosten": "0 €",
          "sparrate": "1 € bis unbegrenzt",
          "intervalle": "Monat, Quartal, Halbjahr, Jahr",
          "handelsplaetze": "DE",
          "kapest": false,
          "appIos": "4,6 / 5",
          "kundenservice": "Chat"
        },
        "quellen": {
          "depotgebuehr": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "25.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 25.11.2026: Zeile „N26 Standard Depot“, Depotgebühr (p.a.): „0€“"
          },
          "etfSparplanKosten": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "25.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 25.11.2026: Zeile „N26 Standard Depot“, Ausführungskosten ETF-Sparplan: „0€“"
          },
          "sparrate": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "25.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 25.11.2026: Zeile „N26 Standard Depot“, Sparrate: „1€ bis unbegrenzt“"
          },
          "intervalle": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "25.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 25.11.2026: Zeile „N26 Standard Depot“, Ausführungsintervalle: angehakt: Monat, Quartal, Halbjahr, Jahr"
          },
          "handelsplaetze": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "25.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 25.11.2026: Zeile „N26 Standard Depot“, Handelsplätze: angehakt: DE"
          },
          "kapest": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "25.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 25.11.2026: Zeile „N26 Standard Depot“, Steuereinfach in Österreich: Kreuz (nicht steuereinfach)"
          },
          "appIos": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "25.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 25.11.2026: Zeile „N26 Standard Depot“, App-Bewertung: „4,6 / 5“"
          },
          "kundenservice": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "25.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 25.11.2026: Zeile „N26 Standard Depot“, Kundenservice: Kanäle laut Symbolen: Chat"
          },
          "orderkosten": {
            "url": "https://n26.com/de-at/aktien-und-etfs",
            "stand": "25.11.2026",
            "hinweis": "N26 Aktien und ETFs, gelesen am 25.11.2026: „Für den Kauf oder Verkauf von Aktien, ETFs und ETCs fällt eine pauschale Ordergebühr von 0,90 € an.“ Kosten Wien-Order laut Finanzfluss „nicht möglich“."
          },
          "zinsfreiAbStart": {
            "url": "https://n26.com/de-at/sparkonto",
            "stand": "25.11.2026",
            "hinweis": "N26 Sparkonto-Seite, gelesen am 25.11.2026: „Dein Hauptkonto nutzt du für alltägliche Transaktionen und Zahlungen, dein Geld wird jedoch nicht verzinst.“ und „Die Zinsen werden nur auf dein Guthaben auf diesem separaten Tagesgeldkonto gezahlt.“ Das Anlagekonto für Aktien und ETFs steht in der App neben dem Hauptkonto (n26.com/de-at/aktien-und-etfs: „Finanzkonten für das Hauptkonto, Aktien und ETFs und Kryptowährungen“)."
          },
          "halalEtfsFonds": {
            "url": "https://n26.com/de-de/aktien-und-etfs",
            "stand": "21.10.2026",
            "hinweis": "Kaufbar: iShares MSCI World Islamic, Invesco Dow Jones Islamic Global Developed Markets, HANetf Saturna Al-Kawthar Global Focused Equity. Nicht im Angebot: Invesco MSCI ACWI Islamic, Comgest Growth Europe S, Franklin Shariah Technology Fund. N26 Aktien und ETFs (deutsche Seite, dasselbe Produkt), Beleg vom 21.10.2026; die Österreich-Seite lädt per Skript und war am 01.12.2026 nicht lesbar. Laut diesem Beleg stehen die genannten Papiere nicht im Angebot. " + AT_ETF_UNIVERSUM
          },
          "halalSukuk": {
            "url": "https://n26.com/de-de/aktien-und-etfs",
            "stand": "21.10.2026",
            "hinweis": "Kaufbar: iShares USD Sukuk. N26 Aktien und ETFs (deutsche Seite, dasselbe Produkt), Beleg vom 21.10.2026. " + AT_SUKUK_UNIVERSUM
          },
          "halalEdelmetalle": {
            "url": "https://www.finanzfluss.de/informer/etf/xs2115336336/",
            "stand": "07.11.2026",
            "hinweis": "Kaufbar: Invesco Physical Gold, Invesco Physical Silver, Royal Mint Physical Gold ETC. Nicht im Angebot: WisdomTree Physical Gold, WisdomTree Core Physical Gold, WisdomTree Physical Swiss Gold, WisdomTree Physical Silver, WisdomTree Core Physical Silver. Invesco Physical Gold und Silver: N26 Aktien und ETFs (deutsche Seite), Beleg vom 21.10.2026. Royal Mint: Finanzfluss Informer, gelesen am 07.11.2026. Die fünf WisdomTree-ETCs stehen laut Beleg vom 21.10.2026 nicht im Angebot. " + AT_METALL_UNIVERSUM
          }
        },
        "finanzPunkte": {
          "depotgebuehr": 16,
          "etfSparplanProzent": 6,
          "etfSparplanPauschal": 4,
          "orderProzent": 3,
          "orderPauschal": 4,
          "mindestsparrate": 3,
          "maximalsparrate": 1,
          "intervalle": 2.0,
          "handelsplaetze": 1,
          "kapest": 0,
          "kundenservice": 1,
          "app": 5,
          "abzug": 0
        },
        "halalAnlagenPunkte": {
          "halalEtfsFonds": 3,
          "halalSukuk": 1,
          "halalEdelmetalle": 3
        }
      },
      {
        "id": "erste-bank-selfinvest-depot-at",
        "name": "Erste Bank",
        "produkt": "Selfinvest Depot",
        "domain": "sparkasse.at",
        "haus": "erste-bank",
        "werte": {
          "zinsfreiAbStart": null,
          "halalEtfsFonds": null,
          "halalSukuk": null,
          "halalEdelmetalle": null,
          "depotgebuehr": "0 € bis 50.000 € Depotvolumen",
          "orderkosten": "3,99 € + 0,19 %",
          "etfSparplanKosten": "1 € je Wertpapier",
          "sparrate": "10 € bis unbegrenzt",
          "intervalle": "Monat, Zweimonatlich, Quartal, Halbjahr, Jahr",
          "handelsplaetze": "AT, Europa (ex-AT), USA, Sonstige, OTC",
          "kapest": true,
          "appIos": "4,8 / 5",
          "kundenservice": "E-Mail, Telefon"
        },
        "quellen": {
          "depotgebuehr": {
            "url": "https://cdn.erstegroup.com/content/dam/at/spk-erstebank/konditionenaushang/2.006-2.009-SE2.pdf",
            "stand": "25.11.2026",
            "hinweis": "Erste Bank, Konditionenaushang Selfinvest Depot ab 04.05.2026 (Ausgabe 05.05.2026), Depotführungsentgelt: „Bis maximal € 50.000,00 Depotvolumen Kein Entgelt“, für den übersteigenden Betrag „0,015 % per Monat zuzüglich 20 % USt.“"
          },
          "etfSparplanKosten": {
            "url": "https://cdn.erstegroup.com/content/dam/at/spk-erstebank/konditionenaushang/2.006-2.009-SE2.pdf",
            "stand": "25.11.2026",
            "hinweis": "Erste Bank, Konditionenaushang Selfinvest Depot ab 04.05.2026 (Ausgabe 05.05.2026): „Kauf im Rahmen des Wertpapier-Sparplans für … ETFs … 1 € je ISIN (=Wertpapier)“."
          },
          "sparrate": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "25.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 25.11.2026: Zeile „Erste Bank Selfinvest Depot“, Sparrate: „10€ bis unbegrenzt“"
          },
          "intervalle": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "25.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 25.11.2026: Zeile „Erste Bank Selfinvest Depot“, Ausführungsintervalle: angehakt: Monat, Quartal, Halbjahr, Jahr, Zweimonatlich"
          },
          "handelsplaetze": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "25.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 25.11.2026: Zeile „Erste Bank Selfinvest Depot“, Handelsplätze: angehakt: AUT, Europa (ex-AUT), USA, Sonstige, OTC"
          },
          "kapest": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "25.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 25.11.2026: Zeile „Erste Bank Selfinvest Depot“, Steuereinfach in Österreich: Haken (steuereinfach)"
          },
          "appIos": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "25.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 25.11.2026: Zeile „Erste Bank Selfinvest Depot“, App-Bewertung: „4,8 / 5“"
          },
          "kundenservice": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "25.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 25.11.2026: Zeile „Erste Bank Selfinvest Depot“, Kundenservice: Kanäle laut Symbolen: E-Mail, Telefon"
          },
          "orderkosten": {
            "url": "https://cdn.erstegroup.com/content/dam/at/spk-erstebank/konditionenaushang/2.006-2.009-SE2.pdf",
            "stand": "25.11.2026",
            "hinweis": "Erste Bank, Konditionenaushang Selfinvest Depot ab 04.05.2026 (Ausgabe 05.05.2026), Kauf / Verkauf börslicher Handel, ETFs: „€ 3,99 + 0,19 % vom Kurswert“ (Vieltrader ab 15 Transaktionen im Monat: „€ 3,99 + 0,15 % vom Kurswert“)."
          },
          "zinsfreiAbStart": {
            "url": "https://cdn.erstegroup.com/content/dam/at/spk-erstebank/konditionenaushang/2.050.pdf",
            "stand": "25.11.2026",
            "hinweis": "Habenzins automatisch: Erste Bank, Konditionenaushang Wertpapier-Verrechnungskonto zu legitimiertem Wertpapierdepot in Euro (Ausgabe 07.04.2025), Verzinsung: „Habenzinssatz 0,010 % p.a.“ Das Verrechnungskonto wird also automatisch verzinst, ein Abschalten oder ein Konto ohne Habenzins ist nicht belegt. Automatisch verzinste Anbieter stehen nicht im Vergleich."
          },
          "halalEtfsFonds": {
            "url": "https://www.justetf.com/at/etf-profile.html?isin=IE00B27YCN58",
            "stand": "25.11.2026",
            "hinweis": "Offen: iShares MSCI World Islamic (IE00B27YCN58). justETF Österreich, Sparplan-Angebote für Österreich, gelesen am 25.11.2026: Die Erste Bank steht in der Tabelle nicht. Eine Liste der sparplanfähigen ETFs der Erste Bank mit ISIN liegt öffentlich nicht vor (Einmalkauf an der Börse offen). Frage an die Erste Bank."
          },
          "halalSukuk": {
            "url": "https://www.justetf.com/at/etf-profile.html?isin=IE000929U2U9",
            "stand": "25.11.2026",
            "hinweis": "Offen: iShares USD Sukuk (IE000929U2U9). justETF Österreich, Sparplan-Angebote für Österreich, gelesen am 25.11.2026: Die Erste Bank steht in der Tabelle nicht. Eine Liste der sparplanfähigen ETFs der Erste Bank mit ISIN liegt öffentlich nicht vor (Einmalkauf an der Börse offen). Frage an die Erste Bank."
          },
          "halalEdelmetalle": {
            "url": "https://www.justetf.com/at/etf-profile.html?isin=XS2115336336",
            "stand": "25.11.2026",
            "hinweis": "Offen: Royal Mint Physical Gold ETC (XS2115336336). justETF Österreich, Sparplan-Angebote für Österreich, gelesen am 25.11.2026: Die Erste Bank steht in der Tabelle nicht. Eine Liste der sparplanfähigen ETFs der Erste Bank mit ISIN liegt öffentlich nicht vor (Einmalkauf an der Börse offen). Frage an die Erste Bank."
          }
        },
        "finanzPunkte": {
          "depotgebuehr": 16,
          "etfSparplanProzent": 6,
          "etfSparplanPauschal": 2.667,
          "orderProzent": 1.5,
          "orderPauschal": 2,
          "mindestsparrate": 2,
          "maximalsparrate": 1,
          "intervalle": 2.5,
          "handelsplaetze": 2,
          "kapest": 9,
          "kundenservice": 4,
          "app": 5,
          "abzug": 0
        },
        "halalAnlagenPunkte": {}
      },
      {
        "id": "bank-direkt-depot-at",
        "name": "Bank Direkt",
        "produkt": "Wertpapierdepot",
        "domain": "bankdirekt.at",
        "haus": "bank-direkt",
        "werte": {
          "zinsfreiAbStart": "gut",
          "halalEtfsFonds": null,
          "halalSukuk": null,
          "halalEdelmetalle": null,
          "depotgebuehr": "0,12 % (mindestens 5,93 € je Position)",
          "orderkosten": "5,95 € + 0,155 %",
          "etfSparplanKosten": "1,9 %",
          "sparrate": "ab 25 €",
          "intervalle": "Monat, Quartal, Halbjahr, Jahr",
          "handelsplaetze": "AT, Europa (ex-AT), USA, Sonstige, OTC",
          "kapest": true,
          "appIos": "3,6 / 5",
          "kundenservice": "Telefon, Chat"
        },
        "quellen": {
          "depotgebuehr": {
            "url": "https://www.bankdirekt.at/de/service/konditionen.html",
            "stand": "25.11.2026",
            "hinweis": "Bank Direkt, Konditionen, Wertpapierdepot, gelesen am 25.11.2026: „Depotgebühr für im In- und Ausland verwahrte Wertpapiere 0,10 % p.a. zuzüglich 20 % USt.“, „Mindestdepotgebühr pro Position EUR 4,94 p.a. zuzüglich 20 % USt.“ Das sind 0,12 % und 5,93 € mit Umsatzsteuer (Finanzfluss: „0,12% (min. 5,93€/Position)“)."
          },
          "etfSparplanKosten": {
            "url": "https://www.bankdirekt.at/de/service/konditionen.html",
            "stand": "25.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich (Stand 01.10.2026, gelesen am 25.11.2026): Zeile „Bank Direkt Depot“, Ausführungskosten ETF-Sparplan „1,9%“. Auf bankdirekt.at steht der Satz nicht; die gleiche Bank (Raiffeisenlandesbank Oberösterreich) nennt in ihrem Leistungs- und Preisblatt Depot Classic „ETF/ETC Sparplan 1,90 % Serviceentgelt“."
          },
          "sparrate": {
            "url": "https://www.bankdirekt.at/de/produkte/vorsorgen/ETF-sparplan.html",
            "stand": "25.11.2026",
            "hinweis": "Bank Direkt, ETF-Sparplan, gelesen am 25.11.2026: „Mindestbetrag 25 Euro monatlich“. Eine Obergrenze steht dort nicht."
          },
          "intervalle": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "25.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 25.11.2026: Zeile „Bank Direkt Depot“, Ausführungsintervalle: angehakt: Monat, Quartal, Halbjahr, Jahr"
          },
          "handelsplaetze": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "25.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 25.11.2026: Zeile „Bank Direkt Depot“, Handelsplätze: angehakt: AUT, Europa (ex-AUT), USA, Sonstige, OTC"
          },
          "kapest": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "25.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 25.11.2026: Zeile „Bank Direkt Depot“, Steuereinfach in Österreich: Haken (steuereinfach)"
          },
          "appIos": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "25.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 25.11.2026: Zeile „Bank Direkt Depot“, App-Bewertung: „3,6 / 5“"
          },
          "kundenservice": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "25.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 25.11.2026: Zeile „Bank Direkt Depot“, Kundenservice: Kanäle laut Symbolen: Telefon, Chat"
          },
          "orderkosten": {
            "url": "https://www.bankdirekt.at/de/service/konditionen.html",
            "stand": "25.11.2026",
            "hinweis": "Bank Direkt, Konditionen, Wertpapierhandel, gelesen am 25.11.2026: Börsenhandel Inland bis EUR 30.000 „0,155 %“ plus „Basisgebühr pro Auftrag EUR 5,95“ (Ausland EUR 9,95 plus Handelsortentgelt inkl. Fremdspesen)."
          },
          "zinsfreiAbStart": {
            "url": "https://www.bankdirekt.at/de/service/konditionen.html",
            "stand": "25.11.2026",
            "hinweis": "Bank Direkt, Konditionen, gelesen am 25.11.2026: „Wertpapierverrechnungskonto (obligatorisch zum Wertpapierdepot): Girokonto der Bank Direkt“ und für das Girokonto „Habenzinssatz p.a. 0,000 %“."
          },
          "halalEtfsFonds": {
            "url": "https://www.bankdirekt.at/de/produkte/vorsorgen/ETF-sparplan.html",
            "stand": "01.12.2026",
            "hinweis": "Offen: alle 6 Papiere. Bank Direkt, ETF-Sparplan, abgerufen am 01.12.2026: Die Liste nennt 17 ETFs, keines unserer Papiere; eine öffentliche Wertpapiersuche für den Einmalkauf gibt es nicht. Antwort der Raiffeisenlandesbank Oberösterreich offen (Eingang bestätigt 26.11.2026). " + AT_ETF_UNIVERSUM
          },
          "halalSukuk": {
            "url": "https://www.bankdirekt.at/de/produkte/vorsorgen/ETF-sparplan.html",
            "stand": "01.12.2026",
            "hinweis": "Offen: iShares USD Sukuk. Bank Direkt, ETF-Sparplan, abgerufen am 01.12.2026: Die Liste nennt 17 ETFs, keines unserer Papiere; eine öffentliche Wertpapiersuche für den Einmalkauf gibt es nicht. Antwort der Raiffeisenlandesbank Oberösterreich offen (Eingang bestätigt 26.11.2026). " + AT_SUKUK_UNIVERSUM
          },
          "halalEdelmetalle": {
            "url": "https://www.bankdirekt.at/de/produkte/vorsorgen/ETF-sparplan.html",
            "stand": "01.12.2026",
            "hinweis": "Offen: alle 8 Papiere. Bank Direkt, ETF-Sparplan, abgerufen am 01.12.2026: Die Liste nennt 17 ETFs, keines unserer Papiere; eine öffentliche Wertpapiersuche für den Einmalkauf gibt es nicht. Antwort der Raiffeisenlandesbank Oberösterreich offen (Eingang bestätigt 26.11.2026). " + AT_METALL_UNIVERSUM
          }
        },
        "finanzPunkte": {
          "depotgebuehr": 0,
          "etfSparplanProzent": 0,
          "etfSparplanPauschal": 4,
          "orderProzent": 1.5,
          "orderPauschal": 0,
          "mindestsparrate": 1,
          "maximalsparrate": 0,
          "intervalle": 2.0,
          "handelsplaetze": 2,
          "kapest": 9,
          "kundenservice": 3,
          "app": 1.667,
          "abzug": 0
        },
        "halalAnlagenPunkte": {}
      },
      {
        "id": "boerse-live-depot-at",
        "name": "Börse Live",
        "produkt": "Depot Classic",
        "domain": "boerse-live.at",
        "haus": "boerse-live",
        "werte": {
          "zinsfreiAbStart": null,
          "halalEtfsFonds": null,
          "halalSukuk": null,
          "halalEdelmetalle": null,
          "depotgebuehr": "0,25 % Inland, 0,50 % Ausland (mindestens 5 bis 8 € je Position)",
          "orderkosten": "0,40 % (mindestens 19 €) plus 3 € Orderleitgebühr",
          "etfSparplanKosten": "1,90 %",
          "sparrate": "ab 25 €",
          "intervalle": "Monat",
          "handelsplaetze": "AT, Europa (ex-AT), USA, Sonstige",
          "kapest": true,
          "appIos": null,
          "kundenservice": null
        },
        "quellen": {
          "depotgebuehr": {
            "url": "https://www.boerse-live.at/de/handeln/konditionen/depot.html",
            "stand": "25.11.2026",
            "hinweis": "Börse Live (Raiffeisenlandesbank Oberösterreich), Konditionen Depot, Stand Oktober 2026, Depotmodell CLASSIC: „Sammelverwahrung 0,25 % vom Kurswert p.a. (mind. EUR 5,00) zzgl. USt.“ und „Wertpapierrechnung 0,50 % vom Kurswert p.a. (mind. EUR 8,00) zzgl. USt.“ Das Depotmodell NOW (Altersgrenze 30) ist bis 50.000 € Depotwert gebührenfrei; hier steht das Standardmodell CLASSIC."
          },
          "orderkosten": {
            "url": "https://www.boerse-live.at/de/handeln/konditionen/aktien-anleihen-etf-zertifikate-optionsscheine-und-aehnliche-wertpapiere.html",
            "stand": "25.11.2026",
            "hinweis": "Börse Live, Konditionen Handelsgebühren, Stand Oktober 2026, Depotmodell CLASSIC, Auftrag über Mein ELBA: „bis EUR 20.000,00 0,40 % vom Kurswert (mind. EUR 19,00)“ und „Orderleitgebühr von EUR 3,00“. Bei Auslandsaufträgen zusätzlich Handelsortentgelt inkl. Fremdspesen."
          },
          "etfSparplanKosten": {
            "url": "https://www.boerse-live.at/de/handeln/konditionen/sparplaene.html",
            "stand": "25.11.2026",
            "hinweis": "Börse Live, Konditionen Sparpläne, Stand Oktober 2026, Depotmodell CLASSIC: „ETF/ETC Sparplan 1,90 % Serviceentgelt (ohne Mindestgebühren) + *Handelsortentgelt inkl. Fremdspesen“. Depotmodell NOW: „EUR 25 – 500: EUR 1,00 Flat-Fee“."
          },
          "sparrate": {
            "url": "https://www.boerse-live.at/de/anlegen-und-vorsorgen/sparplaene/ETF-sparplan.html",
            "stand": "25.11.2026",
            "hinweis": "Börse Live, ETF-Sparplan, gelesen am 25.11.2026: „Ansparung in verschiedene ETFs ab 25 Euro im Monat möglich.“ Eine Obergrenze steht dort nicht."
          },
          "intervalle": {
            "url": "https://www.boerse-live.at/de/anlegen-und-vorsorgen/sparplaene/ETF-sparplan.html",
            "stand": "25.11.2026",
            "hinweis": "Börse Live, ETF-Sparplan, gelesen am 25.11.2026: „Eine Ansparung in einen ETF ist ab 25 Euro im Monat möglich.“ Andere Intervalle nennt die Seite nicht."
          },
          "handelsplaetze": {
            "url": "https://www.boerse-live.at/resources/boerse-live/boerse-live/handeln/konditionen/downloads/RB%20CLASSIC.pdf",
            "stand": "25.11.2026",
            "hinweis": "Börse Live, Leistungs- und Preisblatt Depot Classic (Stand Juni 2025), Handelsortentgelt inkl. Fremdspesen: „Frankfurt Xetra“, „Deutschland Parkett“, „USA“, „Börsen Euro-Länder“, „Börsen Nicht-Euro-Länder und Schweiz“, „Restliche Börsen“; Inland: „Mindestgebühren im Inland/Ausland“."
          },
          "kapest": {
            "url": "https://www.boerse-live.at/de/wissen-und-blog/steuern.html",
            "stand": "25.11.2026",
            "hinweis": "Börse Live, Steuern, gelesen am 25.11.2026: „Der automatische KESt-Abzug auf Kursgewinne wird nur für realisierte Kursgewinne aus (Wertpapier-) Neubestand abgezogen.“"
          },
          "zinsfreiAbStart": {
            "url": "https://www.boerse-live.at/resources/boerse-live/boerse-live/handeln/konditionen/downloads/RB%20CLASSIC.pdf",
            "stand": "25.11.2026",
            "hinweis": "Offen: Börse Live, Leistungs- und Preisblatt Depot Classic (Stand Juni 2025): „ein Wertpapierdepot nur in Verbindung mit einem Verrechnungskonto möglich … Über die Kosten des Verrechnungskontos werden Sie bei Abschluss mit einem gesonderten Leistungs- und Preisblatt informiert.“ Ein Habenzins steht auf boerse-live.at nirgends. Frage an Börse Live."
          },
          "halalEtfsFonds": {
            "url": "https://www.boerse-live.at/de/anlegen-und-vorsorgen/sparplaene/ETF-sparplan.html",
            "stand": "01.12.2026",
            "hinweis": "Offen: alle 6 Papiere. Börse Live, ETF-Sparplan, abgerufen am 01.12.2026: Die Liste nennt 17 ETFs, keines unserer Papiere; eine öffentliche Wertpapiersuche für den Einmalkauf gibt es nicht. Antwort der Raiffeisenlandesbank Oberösterreich offen (Eingang bestätigt 26.11.2026). " + AT_ETF_UNIVERSUM
          },
          "halalSukuk": {
            "url": "https://www.boerse-live.at/de/anlegen-und-vorsorgen/sparplaene/ETF-sparplan.html",
            "stand": "01.12.2026",
            "hinweis": "Offen: iShares USD Sukuk. Börse Live, ETF-Sparplan, abgerufen am 01.12.2026: Die Liste nennt 17 ETFs, keines unserer Papiere; eine öffentliche Wertpapiersuche für den Einmalkauf gibt es nicht. Antwort der Raiffeisenlandesbank Oberösterreich offen (Eingang bestätigt 26.11.2026). " + AT_SUKUK_UNIVERSUM
          },
          "halalEdelmetalle": {
            "url": "https://www.boerse-live.at/de/anlegen-und-vorsorgen/sparplaene/ETF-sparplan.html",
            "stand": "01.12.2026",
            "hinweis": "Offen: alle 8 Papiere. Börse Live, ETF-Sparplan, abgerufen am 01.12.2026: Die Liste nennt 17 ETFs, keines unserer Papiere; eine öffentliche Wertpapiersuche für den Einmalkauf gibt es nicht. Antwort der Raiffeisenlandesbank Oberösterreich offen (Eingang bestätigt 26.11.2026). " + AT_METALL_UNIVERSUM
          }
        },
        "finanzPunkte": {
          "depotgebuehr": 0,
          "etfSparplanProzent": 0,
          "etfSparplanPauschal": 4,
          "orderProzent": 1.5,
          "orderPauschal": 0,
          "mindestsparrate": 1,
          "maximalsparrate": 0,
          "intervalle": 0.5,
          "handelsplaetze": 2,
          "kapest": 9,
          "kundenservice": 0,
          "app": 0,
          "abzug": 0
        },
        "halalAnlagenPunkte": {}
      }
    ],
  },
  "girokonto": {
    entwurf: false,
    stand: "06.12.2026",
    quellenHinweis: "Basis: Preisblätter und Entgeltinformationen der Banken für Österreich, gelesen am 23.11.2026; DKB mit den Belegen des deutschen Vergleichs. Auswahl angelehnt an den Capitalo Girokonto-Vergleich, Stand 12.11.2026. DADAT, Bank Austria, Raiffeisenlandesbank NÖ-Wien und Bank Direkt: Preisblätter, Entgeltinformationen und Konditionenseiten der Banken, gelesen am 30.11.2026; bei DADAT dazu die Mail vom 27.11.2026 zum Verrechnungskonto des Depots. easybank, bank99 und BAWAG: Preisblätter und Entgeltinformationen, gelesen am 23.11.2026. Weitere 15 Konten (VG21-03, 02.12.2026): Hypo Tirol, Bank Burgenland, VKB-Bank, HYPO Oberösterreich, BTV, Schelhammer Capital Bank und Raiffeisen-Landesbank Kärnten aus den Entgeltinformationen, Preisblättern und Produktseiten der Banken; bunq, Revolut und Vivid aus ihren Entgeltinformationen, AGB und Hilfeseiten (Revolut: Fassung Österreich der Gebühren, des Fee Information Document und der AGB auf cdn.revolut.com); Zins bei RLB Kärnten aus dem eigenen Preisblatt der Bank (Habenzinssatz 0,000 % fix). Die fehlenden Notenzeilen der 15 Konten (Karte, Abheben, Einzahlen, Mobil bezahlen, Überweisung, Support, App, Ausland) sind aus denselben Preisblättern, Hilfeseiten und dem App Store Österreich (iTunes-Suche, 02.12.2026) gefüllt; was die Bank nicht belegt, bleibt offen. Bei den neuen Konten steht, wo die Bank Konten führt (Filialen oder online). Überziehung wie in Deutschland (Elias VG20-01, 01.12.2026): Steht im Preisblatt „Eingeräumte Kontoüberziehung Dienst nicht verfügbar“ oder nur auf Vereinbarung, steht „Überziehung ab Start“ auf grün; eine Überschreitung ist dort nur eine Preisposition, keine eingeräumte Überziehung. Bank Direkt bleibt gelb, bis die Bank sagt, ob der Rahmen ab Start gilt. Eigene Halal-Prüfung mit Anbieter-Belegen.",
    einleitung: ["Über dein Girokonto kommt das Gehalt und geht die Miete. Ich habe {anzahl} Konten für Wohnsitz in Österreich verglichen, vor allem danach, ob dein Geld ohne Zinsen liegt, ob dein Konto nicht ins Minus gehen kann und ob die Karte ohne Kreditrahmen kommt."],
    /* VG22 (SEO99, vg22/seo-vergleiche.md 5.3): kein Markenzusatz, sonst über 60 Zeichen. */
    seoTitel: "Girokonto Vergleich Österreich 2026 für Muslime",
    titel: "Girokonto Vergleich Österreich 2026",
    seoText: "Girokonto Vergleich Österreich 2026 für Muslime: {anzahl} Konten geprüft, ohne Zinsen und ohne Überziehungsrahmen ab Start. Gratis Konto finden, auch DKB und N26.",
    kriterien: [{"titel": "Ohne Zinsen nutzbar", "text": "Kein Guthabenzins und kein verzinstes Unterkonto, oder lässt sich beides abschalten?"}, {"titel": "Keine Überziehung möglich", "text": "Kann dein Konto nicht ins Minus gehen? Grün steht nur, wenn die Bank das belegt; ein Rahmen ab Start ist rot."}, {"titel": "Karte ohne Kredit", "text": "Ist die Standardkarte ohne Kreditrahmen und ohne Teilzahlung?"}],
    /* VG21-03 (02.12.2026): 25 Konten. Platz 1 DKB und Platz 2 N26 (beide mit Link), ab Platz 3 nach angezeigter Note (Regel 1), die Note steigt in der Reihe nie
       (Regel 7). Die 15 neuen Konten haben keinen Link; alle Zeilen, die in die Note zählen (Karte, Abheben, Einzahlen, Mobil bezahlen, Überweisung,
       Support, App, Ausland), sind aus den Unterlagen der Banken gefüllt; was die Bank nicht belegt, steht auf Offen oder Strich und zählt 0.
       RLB Kärnten: Zins jetzt aus dem eigenen Preisblatt der Bank (0,000 % fix), nicht mehr nur vom Bankenrechner. Reihenfolge = Ergebnis von rangfolge(). */
    reihenfolge: ["dkb-girokonto-at", "n26-standard-at", "trade-republic-girokonto-at", "revolut-standard-at", "bunq-free-at", "bank-austria-online-konto-at", "raiffeisen-girokonto-smart-at", "bunq-core-at", "bunq-pro-at", "bunq-elite-at", "rlb-kaernten-smart-konto-at", "easybank-easy-gratis-at", "bank-direkt-gehaltskonto-at", "bank-burgenland-active-at", "vkb-kontopaket-smart-at", "bank99-smartkonto99-at", "bawag-kontobox-small-at", "hypo-ooe-konto-smart-at", "hypo-tirol-konto-pur-at", "btv-btvkonto-at", "vivid-plus-at", "vivid-prime-at", "schelhammer-kontopaket-basis-at", "dadat-girokonto-at", "vivid-standard-at"],
    anbieter: [
      {
        "id": "n26-standard-at",
        "name": "N26",
        "produkt": "Standard",
        "domain": "n26.com",
        "haus": "n26",
        "link": "/out/n26-at",
        "werte": {
          "zinsfreiAbStart": "gut",
          "keinDispoAbStart": "gut",
          "karteOhneKredit": "gut",
          "kontofuehrung": "0 €",
          "debitkarte": "Mastercard, 0 €",
          "applePay": true,
          "abhebungen": "Unbegrenzt",
          "bargeldEinzahlen": "1,5 % über CASH26 bei Handelspartnern",
          "auslandAbheben": "0 €",
          "auslandFremdAbheben": "1,7 %",
          "auslandFremdZahlen": "0 €",
          "sepaKostenlos": true,
          "kundenservice": "Chat",
          "filialen": false,
          "appIos": "4,8 / 5 (iOS), 4,3 / 5 (Android)"
        },
        "quellen": {
          "zinsfreiAbStart": {
            "url": "https://n26.com/de-at/sparkonto",
            "stand": "23.11.2026",
            "hinweis": "N26 Österreich, Tagesgeldkonto: „Die Zinsen werden nur auf dein Guthaben auf diesem separaten Tagesgeldkonto gezahlt.“ Das Hauptkonto wird nicht verzinst."
          },
          "keinDispoAbStart": {
            "url": "https://n26.com/de-at/ueberziehungsrahmen",
            "stand": "23.11.2026",
            "hinweis": "N26 Österreich, Überziehungsrahmen: „Akzeptiere die AGB – nach einer kurzen Überprüfung kannst du deinen Überziehungsrahmen aktivieren.“ Er wird also erst auf eigenen Wunsch eingeräumt. Dazu N26 Allgemeine Geschäftsbedingungen Girokonto, Version 3.0 vom 19.06.2026, Ziffer 11.2 (docs.n26.com/legal/06+EU/01+Account/en/03account-terms-and-conditions-en.pdf, gelesen 06.12.2026): „If no overdraft credit contract has been concluded, we have agreed upon a variable borrowing rate (“account overdraft borrowing rate”) for the overdrawn amount“, und Ziffer 2.3: „Please note the overdraft facility on the basis of staggered synchronisation processes (Clause 11).“ Ein Rahmen wird nicht eingeräumt, ein Minus schließt N26 aber nicht aus. Grün (Elias VG20-01, 01.12.2026, und DR33-02, 22.12.2026; LG3e): Ab Start wird kein Rahmen eingeräumt, ein Dispo nur auf Antrag oder ein Zins für ein ungeplantes Minus allein macht nicht gelb, wie bei Trade Republic."
          },
          "karteOhneKredit": {
            "url": "https://n26.com/de-at/konten-vergleichen",
            "stand": "23.11.2026",
            "hinweis": "N26 Österreich, Konten vergleichen, Standard: „Kostenlose virtuelle Debitkarte“."
          },
          "kontofuehrung": {
            "url": "https://docs.n26.com/legal/02+AT/01+Account/de/13account-pricelist-de.pdf",
            "stand": "23.11.2026",
            "hinweis": "N26 Preisliste für Kunden mit Lieferadresse in Österreich, Version 3.7 vom 26.06.2026: „N26 Girokonto Kostenlos“."
          },
          "debitkarte": {
            "url": "https://n26.com/de-at/kostenloses-girokonto",
            "stand": "23.11.2026",
            "hinweis": "N26 Österreich: „Für die Ausstellung der physischen Mastercard Debitkarte fällt eine einmalige Gebühr von 10 € an.“"
          },
          "applePay": {
            "url": "https://n26.com/de-at/kostenloses-girokonto",
            "stand": "23.11.2026",
            "hinweis": "N26 Österreich: „Verknüpfe sie mit Apple Pay, Google Pay oder Garmin Pay“."
          },
          "abhebungen": {
            "url": "https://docs.n26.com/legal/02+AT/01+Account/de/13account-pricelist-de.pdf",
            "stand": "23.11.2026",
            "hinweis": "N26 Preisliste für Kunden mit Lieferadresse in Österreich, Version 3.7 vom 26.06.2026: „Mastercard Abhebungen an Geldautomaten in € … N26 Girokonto Kostenlos“, „Fair Use policy trifft nicht zu auf Kunden mit ursprünglicher Lieferadresse in Österreich“."
          },
          "bargeldEinzahlen": {
            "url": "https://docs.n26.com/legal/02+AT/01+Account/de/13account-pricelist-de.pdf",
            "stand": "23.11.2026",
            "hinweis": "N26 Preisliste für Kunden mit Lieferadresse in Österreich, Version 3.7 vom 26.06.2026: „CASH26 Einzahlungen … 1,5% des Betrags“."
          },
          "auslandAbheben": {
            "url": "https://docs.n26.com/legal/02+AT/01+Account/de/13account-pricelist-de.pdf",
            "stand": "23.11.2026",
            "hinweis": "N26 Preisliste für Kunden mit Lieferadresse in Österreich, Version 3.7 vom 26.06.2026: Abhebungen in € kostenlos."
          },
          "auslandFremdAbheben": {
            "url": "https://docs.n26.com/legal/02+AT/01+Account/de/13account-pricelist-de.pdf",
            "stand": "23.11.2026",
            "hinweis": "N26 Preisliste für Kunden mit Lieferadresse in Österreich, Version 3.7 vom 26.06.2026: „Mastercard Abhebungen an Geldautomaten in sonstigen Währungen … Für Business- und Girokonto … 1,7% vom Umsatzes“."
          },
          "auslandFremdZahlen": {
            "url": "https://docs.n26.com/legal/02+AT/01+Account/de/13account-pricelist-de.pdf",
            "stand": "23.11.2026",
            "hinweis": "N26 Preisliste für Kunden mit Lieferadresse in Österreich, Version 3.7 vom 26.06.2026: „Bargeldlose Zahlungen mit Mastercard & Maestro Karte weltweit und in allen Währungen Kostenlos … ohne Fremdwährungszuschlag“."
          },
          "sepaKostenlos": {
            "url": "https://docs.n26.com/legal/02+AT/01+Account/de/13account-pricelist-de.pdf",
            "stand": "23.11.2026",
            "hinweis": "N26 Preisliste für Kunden mit Lieferadresse in Österreich, Version 3.7 vom 26.06.2026: „Ausgehende Überweisungen innerhalb und zwischen Staaten … Kostenlos“."
          },
          "filialen": {
            "url": "https://n26.com/de-at/kostenloses-girokonto",
            "stand": "23.11.2026",
            "hinweis": "N26 Österreich: „N26 Standard ist ein kostenloses, 100 % mobiles Online-Konto“."
          },
          "kundenservice": {
            "url": "https://n26.com/de-at/kostenloses-girokonto",
            "stand": "23.11.2026",
            "hinweis": "N26 Österreich: „24/7 Chat-Support“."
          },
          "appIos": {
            "url": "https://www.finanzfluss.de/vergleich/girokonto/",
            "stand": "14.09.2026",
            "hinweis": "Finanzfluss Girokonto-Vergleich (Deutschland), dieselbe App."
          }
        },
        "finanzPunkte": {
          "kontofuehrung": 15,
          "bankkarte": 10,
          "girocard": 0,
          "debitkarte": 5,
          "abheben": 5,
          "einzahlen": 1.5,
          "mobilesBezahlen": 8,
          "sepa": 10,
          "support": 2.5,
          "kontowechsel": 0,
          "app": 2,
          "ident": 0,
          "ohneBedingung": 4,
          "ausland": 8.0,
          "abzug": 0
        }
      },
      {
        "id": "easybank-easy-gratis-at",
        "name": "easybank",
        "produkt": "easy gratis",
        "domain": "easybank.at",
        "haus": "easybank",
        "link": "/out/easybank-girokonto-at",
        "werte": {
          "zinsfreiAbStart": "gut",
          "keinDispoAbStart": "gut",
          "karteOhneKredit": "gut",
          "kontofuehrung": "0 € ab 400 € Gehaltseingang oder unter 27, sonst 14,70 € im Quartal",
          "debitkarte": "easy karte, 0 €",
          "applePay": null,
          "abhebungen": "12 Automaten-Transaktionen im Quartal gratis, danach 1 €",
          "bargeldEinzahlen": "am BAWAG-Automaten im Kontingent, am Schalter 4,90 €",
          "auslandAbheben": null,
          "auslandFremdAbheben": "1,82 € + 0,75 %",
          "auslandFremdZahlen": "1,09 € + 0,75 %",
          "sepaKostenlos": true,
          "kundenservice": null,
          "filialen": null,
          "appIos": "4,7 / 5"
        },
        "quellen": {
          "keinDispoAbStart": {
            "url": "https://www.easybank.at/resource/blob/49910/fb63393bb3e31ba9322dd3a9f9a11377/rechtliche-bedingungen-konditionen-und-informationen-easy-gratis-data.pdf",
            "stand": "23.11.2026",
            "hinweis": "easybank, Preisblatt easy gratis, Stand 14. Oktober 2026: „Eingeräumte Kontoüberziehung Dienst nicht verfügbar“ und „Zinsen bei Überschreitung 12,50% p.a.“ Die Überschreitung steht mit Sollzins als Preisposition im Preisblatt. Grün (Elias VG20-01, 01.12.2026, und DR33-02, 22.12.2026; LG3e): Ab Start wird kein Rahmen eingeräumt, ein Dispo nur auf Antrag oder ein Zins für ein ungeplantes Minus allein macht nicht gelb, wie bei Trade Republic."
          },
          "zinsfreiAbStart": {
            "url": "https://www.easybank.at/resource/blob/49330/58e8bb9ab6f54f0bcdc2bd68ba7df2ca/easy-gratis-data.pdf",
            "stand": "23.11.2026",
            "hinweis": "easybank Konditionen easy gratis, Stand 14.10.2026: „Zinsen bei Guthaben 0% p.a.“."
          },
          "karteOhneKredit": {
            "url": "https://www.easybank.at/resource/blob/49330/58e8bb9ab6f54f0bcdc2bd68ba7df2ca/easy-gratis-data.pdf",
            "stand": "23.11.2026",
            "hinweis": "easybank Konditionen easy gratis: „easy karte (Debitkarte) … GRATIS“. Eine Kreditkarte gibt es nur auf Wunsch."
          },
          "kontofuehrung": {
            "url": "https://www.easybank.at/resource/blob/49330/58e8bb9ab6f54f0bcdc2bd68ba7df2ca/easy-gratis-data.pdf",
            "stand": "23.11.2026",
            "hinweis": "easybank Konditionen easy gratis: kostenlos ab 400 € Gehaltseingang im Monat, unter 27 Jahren ohne Mindesteingang, sonst 14,70 € je Quartal. Voraussetzung: „Hauptwohnsitz in Österreich“."
          },
          "debitkarte": {
            "url": "https://www.easybank.at/resource/blob/49330/58e8bb9ab6f54f0bcdc2bd68ba7df2ca/easy-gratis-data.pdf",
            "stand": "23.11.2026",
            "hinweis": "easybank Konditionen easy gratis: „easy karte (Debitkarte) … GRATIS“."
          },
          "abhebungen": {
            "url": "https://www.easybank.at/resource/blob/49330/58e8bb9ab6f54f0bcdc2bd68ba7df2ca/easy-gratis-data.pdf",
            "stand": "25.11.2026",
            "hinweis": "easybank Preisblatt easy gratis, Stand 14.10.2026: „12 Automaten Transaktionen im Quartal, z.B. Bargeldbehebung am Geldausgabeautomat GRATIS“, „Ab der 13. Automaten Transaktion im Quartal € 1,00“."
          },
          "bargeldEinzahlen": {
            "url": "https://www.easybank.at/resource/blob/49330/58e8bb9ab6f54f0bcdc2bd68ba7df2ca/easy-gratis-data.pdf",
            "stand": "25.11.2026",
            "hinweis": "easybank Preisblatt easy gratis, Stand 14.10.2026: Automaten-Transaktionen umfassen „Bareinzahlungen auf das eigene Konto“ (BAWAG Selbstbedienungszone und BAWAG Geldautomaten); „Bareinzahlung und Barauszahlung in BAWAG P.S.K. Geschäftsstellen € 4,90“."
          },
          "auslandFremdAbheben": {
            "url": "https://www.easybank.at/resource/blob/49330/58e8bb9ab6f54f0bcdc2bd68ba7df2ca/easy-gratis-data.pdf",
            "stand": "25.11.2026",
            "hinweis": "easybank Preisblatt easy gratis, Stand 14.10.2026: „Bargeldbehebung mit easy karte (Debitkarte) außerhalb des Euroraums € 1,82 + 0,75% vom Behebungsbetrag“."
          },
          "auslandFremdZahlen": {
            "url": "https://www.easybank.at/resource/blob/49330/58e8bb9ab6f54f0bcdc2bd68ba7df2ca/easy-gratis-data.pdf",
            "stand": "25.11.2026",
            "hinweis": "easybank Preisblatt easy gratis, Stand 14.10.2026: „Handelskasse und Online Shop Transaktion außerhalb des Euroraums € 1,09 + 0,75% vom Umsatzbetrag“."
          },
          "sepaKostenlos": {
            "url": "https://www.easybank.at/resource/blob/49330/58e8bb9ab6f54f0bcdc2bd68ba7df2ca/easy-gratis-data.pdf",
            "stand": "25.11.2026",
            "hinweis": "easybank Preisblatt easy gratis, Stand 14.10.2026: „alle elektronischen Transaktionen GRATIS“, Fußnote: „Gut- und Lastschriften im eBanking und Zahlungen mit Konto-/Debitkarte oder Kreditkarte“."
          },
          "appIos": {
            "url": "https://apps.apple.com/at/app/easybank-%C3%B6sterreich/id1468066542",
            "stand": "25.11.2026",
            "hinweis": "App Store Österreich, App „easybank Österreich“ (easybank AG), Bewertung 4,65 von 5 aus 5.295 Bewertungen, abgerufen am 25.11.2026 über die öffentliche iTunes-Suche von Apple."
          }
        },
        "finanzPunkte": {
          "kontofuehrung": 15,
          "bankkarte": 10,
          "girocard": 0,
          "debitkarte": 5,
          "abheben": 2.5,
          "einzahlen": 1.5,
          "mobilesBezahlen": 0,
          "sepa": 10,
          "support": 0,
          "kontowechsel": 0,
          "app": 2,
          "ident": 0,
          "ohneBedingung": 0,
          "ausland": 0.0,
          "abzug": 0
        }
      },
      {
        "id": "dkb-girokonto-at",
        "name": "DKB",
        "produkt": "Girokonto",
        "domain": "dkb.de",
        "haus": "dkb",
        "link": "/out/dkb-girokonto-at",
        "werte": {
          "zinsfreiAbStart": "gut",
          "keinDispoAbStart": "gut",
          "karteOhneKredit": "gut",
          "kontofuehrung": "0 € ab 700 € Geldeingang oder unter 28, sonst 4,50 €",
          "debitkarte": "VISA, 0€",
          "applePay": true,
          "abhebungen": "Unbegrenzt",
          "bargeldEinzahlen": "1,5% per Cash im Shop",
          "auslandAbheben": "0 €",
          "auslandFremdAbheben": "0 €",
          "auslandFremdZahlen": "0 €",
          "sepaKostenlos": true,
          "kundenservice": "E-Mail, Chat",
          "filialen": false,
          "appIos": "4,6 / 5"
        },
        "quellen": {
          "zinsfreiAbStart": {
            "url": "https://dok.dkb.de/pdf/plv_pk_konten.pdf",
            "stand": "20.09.2026",
            "hinweis": "Beleg aus dem deutschen Vergleich, dasselbe Produkt für Kunden in Österreich: 2 Einlagen auf Konten - Guthabenzinsen (variabel) für Guthaben auf dem Girokonto, Girokonto u18 und Basiskonto 0,00% p. a. Für Wohnsitz Österreich: Programm „DKB Girokonto Österreich“ bei FinanceQuality, laut Beschreibung der DKB abschließbar, Legitimation nur per VideoIdent (gelesen 23.11.2026). Verzinst werden bei der DKB nur die getrennten Tagesgeld- und Sparkonten, nicht das Girokonto selbst; eine eigene Fassung für Österreich haben wir nicht gefunden."
          },
          "keinDispoAbStart": {
            "url": "https://www.dkb.de/privatkunden/girokonto",
            "stand": "01.12.2026",
            "hinweis": "Beleg aus dem deutschen Vergleich, dasselbe Produkt für Kunden in Österreich. DKB auf der Girokonto-Seite, abgerufen 01.12.2026: „Dein Girokonto startet ohne Dispokredit.“ und am 23.11.2026: „Starte sicher als Guthabenkonto. Dein neues Girokonto startet auf Guthabenbasis – für volle Transparenz und Kontrolle ab dem ersten Tag. Aktuell kannst du noch keinen Dispokredit beantragen.“ Ein Kredit nur auf eigenen Antrag zählt als erfüllt (wie in Deutschland). Die DKB nennt keinen eigenen Satz für Wohnsitz Österreich; Elias (VG20-01, 01.12.2026): Überziehung in Österreich wie in Deutschland."
          },
          "karteOhneKredit": {
            "url": "https://www.dkb.de/fragen-antworten/was-muss-ich-zum-girokonto-wissen",
            "stand": "27.09.2026",
            "hinweis": "Beleg aus dem deutschen Vergleich, dasselbe Produkt für Kunden in Österreich: DKB Fragen und Antworten „Wann ist mein Girokonto kostenlos?“, abgerufen 27.09.2026; dazu Entgeltinformation Girokonto, Stand 15.09.2026: „Visa Debitkarte“. Ersetzt am 27.09.2026 den Finanzfluss-Vergleich als Quelle."
          },
          "kontofuehrung": {
            "url": "https://www.dkb.de/fragen-antworten/was-muss-ich-zum-girokonto-wissen",
            "stand": "27.09.2026",
            "hinweis": "Beleg aus dem deutschen Vergleich, dasselbe Produkt für Kunden in Österreich: DKB Fragen und Antworten „Wann ist mein Girokonto kostenlos?“, abgerufen 27.09.2026; dazu Entgeltinformation Girokonto, Stand 15.09.2026: „Gehen auf einem Girokonto (als Erstkonto) mindestens 700 Euro pro Monat ein, bleibt dieses Girokonto kostenlos.“ … „Bis zu deinem 28. Geburtstag ist dein Girokonto (als Erstkonto) auch ohne monatlichen Geldeingang von 700 Euro kostenlos.“ … „Erstkonten, wenn keine der o.g. Bedingungen erfüllt ist: 4,50 Euro im Monat.“"
          },
          "auslandAbheben": {
            "url": "https://www.finanzfluss.de/vergleich/girokonto/",
            "stand": "19.09.2026",
            "hinweis": "Beleg aus dem deutschen Vergleich, dasselbe Produkt für Kunden in Österreich: Finanzfluss-Vergleich, Stand 19.09.2026"
          },
          "auslandFremdAbheben": {
            "url": "https://www.finanzfluss.de/vergleich/girokonto/",
            "stand": "19.09.2026",
            "hinweis": "Beleg aus dem deutschen Vergleich, dasselbe Produkt für Kunden in Österreich: Finanzfluss-Vergleich, Stand 19.09.2026"
          },
          "auslandFremdZahlen": {
            "url": "https://www.finanzfluss.de/vergleich/girokonto/",
            "stand": "19.09.2026",
            "hinweis": "Beleg aus dem deutschen Vergleich, dasselbe Produkt für Kunden in Österreich: Finanzfluss-Vergleich, Stand 19.09.2026"
          },
          "appIos": {
            "url": "https://www.finanzfluss.de/vergleich/girokonto/",
            "stand": "14.09.2026",
            "hinweis": "Finanzfluss Girokonto-Vergleich (Deutschland), iOS und Android je 4,6 / 5."
          }
        },
        "finanzPunkte": {
          "kontofuehrung": 15,
          "bankkarte": 10,
          "girocard": 0,
          "debitkarte": 5,
          "abheben": 5,
          "einzahlen": 1.5,
          "mobilesBezahlen": 8,
          "sepa": 10,
          "support": 2.5,
          "kontowechsel": 2,
          "app": 2,
          "ident": 2,
          "abzug": 0,
          "ohneBedingung": 0,
          "ausland": 12
        }
      },
      {
        "id": "trade-republic-girokonto-at",
        "name": "Trade Republic",
        "produkt": "Girokonto",
        "domain": "traderepublic.com",
        "haus": "trade-republic",
        "werte": {
          "zinsfreiAbStart": "gut",
          "keinDispoAbStart": "gut",
          "karteOhneKredit": "gut",
          "kontofuehrung": "0 €",
          "debitkarte": "Debitkarte, 0 €",
          "applePay": true,
          "abhebungen": "ab 100 € kostenlos, darunter 1 €",
          "bargeldEinzahlen": "nicht möglich",
          "auslandAbheben": "ab 100 € 0 €, darunter 1 €",
          "auslandFremdAbheben": "ab 100 € 0 €, darunter 1 €",
          "auslandFremdZahlen": "0 €",
          "sepaKostenlos": true,
          "kundenservice": "Telefon, Chat",
          "filialen": false,
          "appIos": "4,4 / 5"
        },
        "quellen": {
          "filialen": {
            "url": "https://assets.traderepublic.com/assets/files/CA_AT-de.pdf",
            "stand": "26.11.2026",
            "hinweis": "Trade Republic Kundenvereinbarung für Österreich, Version 07.05.01 AT-de, Stand 9/2026: „Die Applikation bildet den vollständigen vertraglichen Hauptleistungsumfang ab.“ und „Die von Trade Republic angebotenen Dienstleistungen können ausschließlich über diese Applikation … in Anspruch genommen werden.“"
          },
          "applePay": {
            "url": "https://traderepublic.com/de-at/apple-pay",
            "stand": "26.11.2026",
            "hinweis": "Trade Republic Österreich, Apple Pay: „Einfache, schnelle und sichere Zahlungen mit Apple Pay“ und „Mit Apple Pay kannst du mit deiner Karte direkt von deinem Gerät aus bezahlen.“"
          },
          "zinsfreiAbStart": {
            "url": "https://traderepublic.com/de-at/zinsen",
            "stand": "23.11.2026",
            "hinweis": "Trade Republic Österreich: „Aktiviere die Zinsfunktion in der App und erhalte Zinsen auf dein gesamtes Cash.“ und „Ja, du kannst die Zinsen in der App deaktivieren“. Zinsen laufen erst nach eigener Aktivierung."
          },
          "keinDispoAbStart": {
            "url": "https://assets.traderepublic.com/assets/files/FeeInformation_PaymentAccount_at.pdf",
            "stand": "23.11.2026",
            "hinweis": "Entgeltinformation Trade Republic Bank GmbH, Girokonto, Fassung für Österreich, Datum April 2025: „Eingeräumte Kontoüberziehung Dienst nicht verfügbar“, „Geduldete Kontoüberziehung Dienst nicht verfügbar“."
          },
          "karteOhneKredit": {
            "url": "https://assets.traderepublic.com/assets/files/FeeInformation_PaymentAccount_at.pdf",
            "stand": "23.11.2026",
            "hinweis": "Entgeltinformation Trade Republic Bank GmbH, Girokonto, Fassung für Österreich, Datum April 2025: „Ausgabe einer Debitkarte … virtuelle Debitkarte 0€“, „Ausgabe einer Kreditkarte Dienst nicht verfügbar“."
          },
          "kontofuehrung": {
            "url": "https://assets.traderepublic.com/assets/files/FeeInformation_PaymentAccount_at.pdf",
            "stand": "23.11.2026",
            "hinweis": "Entgeltinformation Trade Republic Bank GmbH, Girokonto, Fassung für Österreich, Datum April 2025: „Kontoführung 0€“."
          },
          "debitkarte": {
            "url": "https://assets.traderepublic.com/assets/files/FeeInformation_PaymentAccount_at.pdf",
            "stand": "23.11.2026",
            "hinweis": "Entgeltinformation Trade Republic Bank GmbH, Girokonto, Fassung für Österreich, Datum April 2025: „virtuelle Debitkarte 0€ … physische Debitkarte Classic (einmalig) 5€“."
          },
          "abhebungen": {
            "url": "https://assets.traderepublic.com/assets/files/FeeInformation_PaymentAccount_at.pdf",
            "stand": "23.11.2026",
            "hinweis": "Entgeltinformation Trade Republic Bank GmbH, Girokonto, Fassung für Österreich, Datum April 2025: „Bargeldauszahlung mit der Debitkarte am Geldautomaten Abhebungen unter 100€ 1€, Abhebungen ab 100€ 0€“."
          },
          "bargeldEinzahlen": {
            "url": "https://assets.traderepublic.com/assets/files/FeeInformation_PaymentAccount_at.pdf",
            "stand": "23.11.2026",
            "hinweis": "Entgeltinformation Trade Republic Bank GmbH, Girokonto, Fassung für Österreich, Datum April 2025: „Bargeldeinzahlung Dienst nicht verfügbar“."
          },
          "auslandAbheben": {
            "url": "https://assets.traderepublic.com/assets/files/FeeInformation_PaymentAccount_at.pdf",
            "stand": "23.11.2026",
            "hinweis": "Entgeltinformation Trade Republic Bank GmbH, Girokonto, Fassung für Österreich, Datum April 2025: Abhebungen unter 100 € 1 €, ab 100 € 0 €."
          },
          "auslandFremdAbheben": {
            "url": "https://assets.traderepublic.com/assets/files/FeeInformation_PaymentAccount_at.pdf",
            "stand": "23.11.2026",
            "hinweis": "Entgeltinformation Trade Republic Bank GmbH, Girokonto, Fassung für Österreich, Datum April 2025: „an fremden Geldautomaten in Fremdwährung Abhebungen unter 100€ 1€, Abhebungen ab 100€ 0€, Fremdwährungsumrechnung 0€“."
          },
          "auslandFremdZahlen": {
            "url": "https://assets.traderepublic.com/assets/files/FeeInformation_PaymentAccount_at.pdf",
            "stand": "23.11.2026",
            "hinweis": "Entgeltinformation Trade Republic Bank GmbH, Girokonto, Fassung für Österreich, Datum April 2025: „Einsatz der Debitkarte zum Bezahlen in Fremdwährung 0€ … Fremdwährungsumrechnung 0€“."
          },
          "sepaKostenlos": {
            "url": "https://assets.traderepublic.com/assets/files/FeeInformation_PaymentAccount_at.pdf",
            "stand": "23.11.2026",
            "hinweis": "Entgeltinformation Trade Republic Bank GmbH, Girokonto, Fassung für Österreich, Datum April 2025: „Überweisung 0€“."
          },
          "kundenservice": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 23.11.2026: Kundenservice Telefon und Chat."
          },
          "appIos": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 23.11.2026"
          }
        },
        "finanzPunkte": {
          "kontofuehrung": 15,
          "bankkarte": 10,
          "girocard": 0,
          "debitkarte": 5,
          "abheben": 2.5,
          "einzahlen": 0,
          "mobilesBezahlen": 8,
          "sepa": 10,
          "support": 5,
          "kontowechsel": 0,
          "app": 2,
          "ident": 0,
          "ohneBedingung": 4,
          "ausland": 4.0,
          "abzug": 0
        }
      },
      {
        "id": "bank99-smartkonto99-at",
        "name": "bank99",
        "produkt": "smartkonto99",
        "domain": "bank99.at",
        "haus": "bank99",
        "werte": {
          "zinsfreiAbStart": "gut",
          "keinDispoAbStart": "gut",
          "karteOhneKredit": "gut",
          "kontofuehrung": "1,99 €",
          "debitkarte": "Debitkarte, 0 €",
          "applePay": null,
          "abhebungen": "1 Automaten-Leistung im Monat gratis, danach 0,80 €",
          "bargeldEinzahlen": "am Automaten im Kontingent, danach 0,80 €; am Schalter 2 im Jahr gratis, danach 4,79 €",
          "auslandAbheben": "im Euro-Raum 1 im Monat gratis, danach 0,80 €",
          "auslandFremdAbheben": null,
          "auslandFremdZahlen": null,
          "sepaKostenlos": true,
          "kundenservice": null,
          "filialen": null,
          "appIos": "1,5 / 5"
        },
        "quellen": {
          "keinDispoAbStart": {
            "url": "https://assets.bank99.at/documents/b99-entgeltinfo/w214_entgeltinfo_smartkonto99.pdf",
            "stand": "23.11.2026",
            "hinweis": "bank99, Entgeltinformation smartkonto99, Stand 1.2.2026: „Eingeräumte Kontoüberziehung Dienst nicht verfügbar“, „Überschreitung 9,99% p.a. (fix)“ und „Überschreitung des Überziehungsrahmens 4,5% p.a. (fix)“. Die Überschreitung steht mit Sollzins als Preisposition im Preisblatt. Grün (Elias VG20-01, 01.12.2026, und DR33-02, 22.12.2026; LG3e): Ab Start wird kein Rahmen eingeräumt, ein Dispo nur auf Antrag oder ein Zins für ein ungeplantes Minus allein macht nicht gelb, wie bei Trade Republic."
          },
          "zinsfreiAbStart": {
            "url": "https://assets.bank99.at/documents/w225-konditionen_konto99.pdf",
            "stand": "23.11.2026",
            "hinweis": "bank99 Konditionen konto99, Stand Februar 2026: „Guthabenzins (fix) p. a. 0,00 %“."
          },
          "karteOhneKredit": {
            "url": "https://assets.bank99.at/documents/w225-konditionen_konto99.pdf",
            "stand": "23.11.2026",
            "hinweis": "bank99 Konditionen konto99: „Debitkarte Inkludiert“."
          },
          "kontofuehrung": {
            "url": "https://assets.bank99.at/documents/w225-konditionen_konto99.pdf",
            "stand": "23.11.2026",
            "hinweis": "bank99 Konditionen konto99: smartkonto99 1,99 € im Monat. Voraussetzung: „Hauptwohnsitz in Österreich“."
          },
          "debitkarte": {
            "url": "https://assets.bank99.at/documents/w225-konditionen_konto99.pdf",
            "stand": "23.11.2026",
            "hinweis": "bank99 Konditionen konto99: „Debitkarte Inkludiert“."
          },
          "abhebungen": {
            "url": "https://assets.bank99.at/documents/w225-konditionen_konto99.pdf",
            "stand": "25.11.2026",
            "hinweis": "bank99 Konditionenübersicht konto99, Stand Februar 2026, smartkonto99: Selbstbedienungsgeräte (im Foyer und Geldautomaten) „1x/Monat kostenlos, jede weitere Leistung € 0,80“ für „Bargeldbehebung im Euro-Raum“ und „Bargeldeinzahlungen auf eigenes Konto“."
          },
          "bargeldEinzahlen": {
            "url": "https://assets.bank99.at/documents/w225-konditionen_konto99.pdf",
            "stand": "25.11.2026",
            "hinweis": "bank99 Konditionenübersicht konto99, Stand Februar 2026, smartkonto99: am Selbstbedienungsgerät „1x/Monat kostenlos, jede weitere Leistung € 0,80“; am Schalter Bargeldeinzahlung „2x/Jahr kostenlos, jede weitere € 4,79“."
          },
          "auslandAbheben": {
            "url": "https://assets.bank99.at/documents/w225-konditionen_konto99.pdf",
            "stand": "25.11.2026",
            "hinweis": "bank99 Konditionenübersicht konto99, Stand Februar 2026, smartkonto99: „Bargeldbehebung im Euro-Raum“ an Selbstbedienungsgeräten „1x/Monat kostenlos, jede weitere Leistung € 0,80“."
          },
          "sepaKostenlos": {
            "url": "https://assets.bank99.at/documents/w225-konditionen_konto99.pdf",
            "stand": "25.11.2026",
            "hinweis": "bank99 Konditionenübersicht konto99, Stand Februar 2026: „Online-Banking (Internetbanking) und App: Zugang inkl. alle Funktionen kostenlos“. SEPA-Überweisung am Selbstbedienungsgerät 0,80 €, am Schalter 4,79 €."
          },
          "appIos": {
            "url": "https://apps.apple.com/at/app/meine99-online-banking/id1497542355",
            "stand": "25.11.2026",
            "hinweis": "App Store Österreich, App „meine99 | Online Banking“ (bank99 AG), Bewertung 1,5 von 5 aus 754 Bewertungen, abgerufen am 25.11.2026 über die öffentliche iTunes-Suche von Apple."
          }
        },
        "finanzPunkte": {
          "kontofuehrung": 5,
          "bankkarte": 10,
          "girocard": 0,
          "debitkarte": 5,
          "abheben": 2.5,
          "einzahlen": 1.5,
          "mobilesBezahlen": 0,
          "sepa": 10,
          "support": 0,
          "kontowechsel": 0,
          "app": 0,
          "ident": 0,
          "ohneBedingung": 0,
          "ausland": 0.0,
          "abzug": 0
        }
      },
      {
        "id": "bawag-kontobox-small-at",
        "name": "BAWAG",
        "produkt": "KontoBox Small",
        "domain": "bawag.at",
        "haus": "bawag",
        "link": "/out/bawag-kontobox-small-at",
        "werte": {
          "zinsfreiAbStart": "gut",
          "keinDispoAbStart": "gut",
          "karteOhneKredit": "gut",
          "kontofuehrung": "6,08 €, die ersten 6 Monate 0 €",
          "debitkarte": "Kontokarte (Debitkarte), inkludiert",
          "applePay": null,
          "abhebungen": "1 Automaten-Transaktion im Monat inkludiert, danach 0,51 €",
          "bargeldEinzahlen": "am BAWAG-Automaten im Kontingent, danach 0,51 €; am Schalter 4,12 €",
          "auslandAbheben": null,
          "auslandFremdAbheben": "1,82 € + 0,75 %",
          "auslandFremdZahlen": "1,09 € + 0,75 %",
          "sepaKostenlos": true,
          "kundenservice": null,
          "filialen": true,
          "appIos": "4,7 / 5"
        },
        "quellen": {
          "keinDispoAbStart": {
            "url": "https://www.bawag.at/resource/blob/82726/cd91c392da56dc2f8335da4c2e9e3023/for-kontobox-small-data.pdf",
            "stand": "23.11.2026",
            "hinweis": "BAWAG, Entgeltinformation KontoBox Small, Stand 01.07.2025: „Eingeräumte Kontoüberziehung Dienst nicht verfügbar“. Konditionenübersicht, Stand 23.9.2026: Sollzinssatz 12,50 %. Die Überschreitung steht mit Sollzins als Preisposition im Preisblatt. Grün (Elias VG20-01, 01.12.2026, und DR33-02, 22.12.2026; LG3e): Ab Start wird kein Rahmen eingeräumt, ein Dispo nur auf Antrag oder ein Zins für ein ungeplantes Minus allein macht nicht gelb, wie bei Trade Republic."
          },
          "zinsfreiAbStart": {
            "url": "https://www.bawag.at/resource/blob/17844/fc3015a250213d6d43c8e3e32ce4f36a/giro-preisblatt-kontoboxen-neukunden-data.pdf",
            "stand": "23.11.2026",
            "hinweis": "BAWAG Preisblatt KontoBoxen für Neukunden, Stand 23.09.2026: „Habenzinssatz 0,00% p.a.“."
          },
          "kontofuehrung": {
            "url": "https://www.bawag.at/resource/blob/17844/fc3015a250213d6d43c8e3e32ce4f36a/giro-preisblatt-kontoboxen-neukunden-data.pdf",
            "stand": "23.11.2026",
            "hinweis": "BAWAG Preisblatt KontoBoxen für Neukunden: KontoBox Small 6,08 € im Monat, die ersten 6 Monate gratis."
          },
          "karteOhneKredit": {
            "url": "https://www.bawag.at/resource/blob/17844/fc3015a250213d6d43c8e3e32ce4f36a/giro-preisblatt-kontoboxen-neukunden-data.pdf",
            "stand": "25.11.2026",
            "hinweis": "BAWAG Konditionenübersicht Giroprodukte, Stand 23.9.2026: KontoBox Small „Inkludiert: alle elektronischen Transaktionen, eBanking, PDF-Auszug, eine Automaten Transaktion, eine Kontokarte“; die Kontokarte steht unter „Debitkarte/Kontokarte“. Eine Kreditkarte gibt es nur in der KontoBox Large oder gegen Entgelt, „Vorbehaltlich einer positiven Bonitätsprüfung durch die BAWAG“."
          },
          "debitkarte": {
            "url": "https://www.bawag.at/resource/blob/17844/fc3015a250213d6d43c8e3e32ce4f36a/giro-preisblatt-kontoboxen-neukunden-data.pdf",
            "stand": "25.11.2026",
            "hinweis": "BAWAG Konditionenübersicht Giroprodukte, Stand 23.9.2026: KontoBox Small „Inkludiert: … eine Kontokarte“, Abschnitt „Debitkarte/Kontokarte“."
          },
          "abhebungen": {
            "url": "https://www.bawag.at/resource/blob/17844/fc3015a250213d6d43c8e3e32ce4f36a/giro-preisblatt-kontoboxen-neukunden-data.pdf",
            "stand": "25.11.2026",
            "hinweis": "BAWAG Konditionenübersicht Giroprodukte, Stand 23.9.2026: KontoBox Small inkludiert „eine Automaten Transaktion“; Postenentgelt „Automaten Transaktionen € 0,51“. Automaten Transaktionen sind Barauszahlungen und Bareinzahlungen an BAWAG Geldautomaten."
          },
          "bargeldEinzahlen": {
            "url": "https://www.bawag.at/resource/blob/17844/fc3015a250213d6d43c8e3e32ce4f36a/giro-preisblatt-kontoboxen-neukunden-data.pdf",
            "stand": "25.11.2026",
            "hinweis": "BAWAG Konditionenübersicht Giroprodukte, Stand 23.9.2026: Automaten Transaktionen umfassen „Bareinzahlungen auf das eigene Konto“, je € 0,51 nach der inkludierten; „Manuelle Buchungen und Schaltertransaktionen € 4,12“."
          },
          "auslandFremdAbheben": {
            "url": "https://www.bawag.at/resource/blob/17844/fc3015a250213d6d43c8e3e32ce4f36a/giro-preisblatt-kontoboxen-neukunden-data.pdf",
            "stand": "25.11.2026",
            "hinweis": "BAWAG Konditionenübersicht Giroprodukte, Stand 23.9.2026, Debitkarte/Kontokarte: „Manipulationsentgelt für Kartentransaktionen 0,75%“ „zuzüglich an Geldautomaten € 1,82“ für Umsätze in Nicht-EUR-Währungen; dazu „Allfällige Fremdspesen“."
          },
          "auslandFremdZahlen": {
            "url": "https://www.bawag.at/resource/blob/17844/fc3015a250213d6d43c8e3e32ce4f36a/giro-preisblatt-kontoboxen-neukunden-data.pdf",
            "stand": "25.11.2026",
            "hinweis": "BAWAG Konditionenübersicht Giroprodukte, Stand 23.9.2026, Debitkarte/Kontokarte: „Manipulationsentgelt für Kartentransaktionen 0,75%“ „an Handelskassen und Online Shops € 1,09“ für Umsätze in Nicht-EUR-Währungen."
          },
          "sepaKostenlos": {
            "url": "https://www.bawag.at/resource/blob/17844/fc3015a250213d6d43c8e3e32ce4f36a/giro-preisblatt-kontoboxen-neukunden-data.pdf",
            "stand": "25.11.2026",
            "hinweis": "BAWAG Konditionenübersicht Giroprodukte, Stand 23.9.2026: KontoBox Small „Inkludiert: alle elektronischen Transaktionen“, Fußnote „Gut- und Lastschriften im eBanking und Zahlungen mit Kontokarte oder Kreditkarte“."
          },
          "filialen": {
            "url": "https://www.bawag.at/resource/blob/17844/fc3015a250213d6d43c8e3e32ce4f36a/giro-preisblatt-kontoboxen-neukunden-data.pdf",
            "stand": "25.11.2026",
            "hinweis": "BAWAG Konditionenübersicht Giroprodukte, Stand 23.9.2026: „Manuelle Buchungen und Schaltertransaktionen € 4,12“, die Bank hat also Schalter."
          },
          "appIos": {
            "url": "https://apps.apple.com/at/app/bawag-banking-app/id1444730051",
            "stand": "25.11.2026",
            "hinweis": "App Store Österreich, App „BAWAG Banking App“ (BAWAG P.S.K.), Bewertung 4,74 von 5 aus 14.796 Bewertungen, abgerufen am 25.11.2026 über die öffentliche iTunes-Suche von Apple."
          }
        },
        "finanzPunkte": {
          "kontofuehrung": 0,
          "bankkarte": 10,
          "girocard": 0,
          "debitkarte": 5,
          "abheben": 2.5,
          "einzahlen": 1.5,
          "mobilesBezahlen": 0,
          "sepa": 10,
          "support": 0,
          "kontowechsel": 0,
          "app": 2,
          "ident": 0,
          "ohneBedingung": 0,
          "ausland": 0.0,
          "abzug": 0
        }
      },
      {
        "id": "dadat-girokonto-at",
        "name": "DADAT Bank",
        "produkt": "Girokonto (ohne Gehaltseingang)",
        "domain": "dad.at",
        "haus": "dadat",
        "werte": {
          "zinsfreiAbStart": "gut",
          "keinDispoAbStart": null,
          "karteOhneKredit": "gut",
          "kontofuehrung": "5,38 €",
          "debitkarte": "Mastercard, 15,18 € im Jahr",
          "applePay": true,
          "abhebungen": "Unbegrenzt",
          "bargeldEinzahlen": "nur an einem Automaten in Wien (Bank Burgenland), dort 0 €",
          "auslandAbheben": "0 €",
          "auslandFremdAbheben": "3,04 € + 0,75 %",
          "auslandFremdZahlen": "1,82 € + 0,75 %",
          "sepaKostenlos": true,
          "kundenservice": "Telefon",
          "filialen": null,
          "appIos": "2,6 / 5"
        },
        "quellen": {
          "zinsfreiAbStart": {
            "url": "https://www.dad.at/medien/dateien/pdf/konditionenblatt-konditionen",
            "stand": "30.11.2026",
            "hinweis": "DADAT Konditionenblatt, Stand November 2026, abgerufen 30.11.2026, Punkt 4.3 „GIROKONTO (ohne Eingang)“: „HABENZINSSATZ 0 % p.a. variabel“. Girokonto-Seite dad.at/konto-karte/girokonto/girokonto: „Habenzinssatz 0% p.a. variabel“. DADAT Marketing- & Presse-Team, Mail vom 27.11.2026 (Ticket 2026112574002762): „Konto ohne Habenzins: Ja, unser normales Girokonto wird ohne Habenzins geführt.“ Nicht gemeint ist das Gehaltskonto: Es hat „0 % p.a. variabel zzgl. 0,01 % Bonuszins p.a. bis auf Weiteres“ (Konditionenblatt 4.1)."
          },
          "keinDispoAbStart": {
            "url": "https://www.dad.at/medien/dateien/pdf/dadat-vzkg-entgeltinfo-girokonto.pdf",
            "stand": "10.06.2026",
            "hinweis": "Entgeltinformation Girokonto der Schelhammer Capital Bank AG (DADAT), Datum 10.06.2026, abgerufen 30.11.2026: „Eingeräumte Kontoüberziehung Sollzinsen p.a. variabel 6,8%“ und „Überschreitung des Überziehungsrahmens Sollzinsen p.a. variabel Dienst nicht verfügbar“. Ob ein Rahmen ab Start eingeräumt wird, steht dort nicht. Die Mail der DADAT vom 27.11.2026 (Ticket 2026112574002762) betraf die stille Überziehung am Verrechnungskonto des Depots, nicht das Girokonto: „Ja, diese kann bei Eröffnung ausgeschlossen werden. Wir möchten jedoch darauf hinweisen, dass wir uns vorbehalten, dies jederzeit wieder zurückzunehmen.“ Für das Girokonto offen."
          },
          "karteOhneKredit": {
            "url": "https://www.dad.at/konto-karte/karte/debit-mastercard",
            "stand": "30.11.2026",
            "hinweis": "DADAT Seite Debit Mastercard, abgerufen 30.11.2026: „Die Beträge werden direkt von Ihrem Girokonto abgebucht, sodass Sie jederzeit den Überblick über Ihre Ausgaben behalten.“ Entgeltinformation Girokonto, 10.06.2026: „Bereitstellung einer Debitkarte Jährlich EUR 15,18“. Eine Kreditkarte ist ein getrenntes Zusatzprodukt (Visa von card complete)."
          },
          "kontofuehrung": {
            "url": "https://www.dad.at/medien/dateien/pdf/dadat-vzkg-entgeltinfo-girokonto.pdf",
            "stand": "10.06.2026",
            "hinweis": "Entgeltinformation Girokonto der Schelhammer Capital Bank AG (DADAT), Datum 10.06.2026, abgerufen 30.11.2026: „Kontoführung Monatlich; Beinhaltet Buchungsposten EUR 5,38“ und „Jährliche Gesamtentgelte EUR 64,56“. Konditionenblatt, Stand November 2026, 4.3: „KONTOFÜHRUNG € 5,38 pro Monat“. Mit Gehalts-, Lohn- oder Pensionseingang ab 1.000 € gilt das Gehaltskonto (kostenlos, aber mit 0,01 % Bonuszins); das ist ein anderes Konto und hier nicht gerechnet."
          },
          "debitkarte": {
            "url": "https://www.dad.at/medien/dateien/pdf/dadat-vzkg-entgeltinfo-girokonto.pdf",
            "stand": "10.06.2026",
            "hinweis": "Entgeltinformation Girokonto, Datum 10.06.2026, abgerufen 30.11.2026: „Bereitstellung einer Debitkarte Jährlich EUR 15,18“. Konditionenblatt, Stand November 2026, 4.3: „DEBIT MASTERCARD 1. INHABER € 15,18 p.a.“"
          },
          "applePay": {
            "url": "https://www.dad.at/konto-karte/digitales-bezahlen/apple-pay",
            "stand": "30.11.2026",
            "hinweis": "DADAT Seite Apple Pay, abgerufen 30.11.2026: „Apple Pay ist die einfache und komplett mobile Art mit Ihrer DADAT Bankomatkarte zu bezahlen.“ Girokonto-Seite: „Kontaktloses Bezahlen Per Apple Pay & Android-Smartphone“. Google Pay-Seite: „Verwenden Sie Ihre Debitkarte in Kombination mit Google Pay“."
          },
          "abhebungen": {
            "url": "https://www.dad.at/medien/dateien/pdf/konditionenblatt-konditionen",
            "stand": "30.11.2026",
            "hinweis": "DADAT Konditionenblatt, Stand November 2026, abgerufen 30.11.2026, 4.1: „GELDBEHEBUNGEN & KARTENZAHLUNGEN MIT DER DEBIT MASTERCARD IM EU-RAUM NUR IN EURO SEITENS DER DADAT kostenlos“. Entgeltinformation Girokonto, 10.06.2026: „Bargeldbehebung am Fremd-Geldausgabeautomat EUR 0,00“ mit Fußnote „Der Betrag kann, je nach Anbieter variieren.“ Eine Höchstzahl nennt DADAT nicht; Tageslimit am Bankomat 400 € (4.4)."
          },
          "bargeldEinzahlen": {
            "url": "https://www.dad.at/medien/dateien/pdf/konditionenblatt-konditionen",
            "stand": "30.11.2026",
            "hinweis": "DADAT Konditionenblatt, Stand November 2026, abgerufen 30.11.2026, 4.7: „HYPO-BANK BURGENLAND Aktiengesellschaft, Goldschmiedgasse 3-5, 1010 Wien (ausschließlich zu den Öffnungszeiten möglich) EIN- UND AUSZAHLUNGSAUTOMAT (BIS MAX. € 4.995,–) kostenlos“. Entgeltinformation Girokonto, 10.06.2026: „Bargeldeinzahlung am fremden Geldausgabeautomat Dienst nicht verfügbar“. Seite Debit Mastercard: Einzahlung „in der Bank Burgenland Filiale in Wien in der Goldschmiedgasse 3 (24h Foyer) kostenfrei bis zu € 4.995,- pro Transaktion“."
          },
          "auslandAbheben": {
            "url": "https://www.dad.at/medien/dateien/pdf/konditionenblatt-konditionen",
            "stand": "30.11.2026",
            "hinweis": "DADAT Konditionenblatt, Stand November 2026, abgerufen 30.11.2026, 4.1: Geldbehebungen mit der Debit Mastercard im EU-Raum in Euro „seitens der DADAT kostenlos“ (Entgelte fremder Betreiber nicht genannt)."
          },
          "auslandFremdAbheben": {
            "url": "https://www.dad.at/medien/dateien/pdf/konditionenblatt-konditionen",
            "stand": "30.11.2026",
            "hinweis": "DADAT Konditionenblatt, Stand November 2026, abgerufen 30.11.2026, 4.1: „TRANSAKTIONSENTGELT FÜR GELDBEHEBUNGEN MIT DER DEBIT MASTERCARD IM SONSTIGEN AUSLAND € 3,04 zzgl. 0,75% des behobenen Geldbetrages pro Transaktion“."
          },
          "auslandFremdZahlen": {
            "url": "https://www.dad.at/medien/dateien/pdf/konditionenblatt-konditionen",
            "stand": "30.11.2026",
            "hinweis": "DADAT Konditionenblatt, Stand November 2026, abgerufen 30.11.2026, 4.1: „TRANSAKTIONSENTGELT FÜR KARTENZAHLUNGEN MIT DER DEBIT MASTERCARD IM SONSTIGEN AUSLAND € 1,82 zzgl. 0,75% des Zahlungsbetrages pro Transaktion“."
          },
          "sepaKostenlos": {
            "url": "https://www.dad.at/medien/dateien/pdf/dadat-vzkg-entgeltinfo-girokonto.pdf",
            "stand": "10.06.2026",
            "hinweis": "Entgeltinformation Girokonto, Datum 10.06.2026, abgerufen 30.11.2026: „Überweisung elektronisch EUR 0,00“."
          },
          "kundenservice": {
            "url": "https://www.dad.at/konto-karte/girokonto/girokonto",
            "stand": "30.11.2026",
            "hinweis": "DADAT Girokonto-Seite, abgerufen 30.11.2026: „Service- & Orderhotline: 050 - 33 66 99“, „Öffnungszeiten Mo - Fr 8:00 - 16:30 Uhr“, „Rückruf anfordern“. Einen Chat nennt die Seite nicht."
          },
          "appIos": {
            "url": "https://apps.apple.com/at/app/dadat-banking/id1272801108",
            "stand": "30.11.2026",
            "hinweis": "App Store Österreich, App „DADAT Banking“ (Schelhammer Capital Bank AG), Bewertung 2,62 von 5 aus 55 Bewertungen, abgerufen am 30.11.2026 über die öffentliche iTunes-Suche von Apple. Die Bank verlinkt diese App selbst (dad.at/boerse-depot/features/apps): „Mit der DADAT Banking App haben Sie alle Funktionen des Bankings auch auf dem Smartphone und Tablet zur Verfügung“. Die Trading-App der Bank hat 4,5 von 5, gehört aber zum Depot."
          }
        },
        "finanzPunkte": {
          "kontofuehrung": 0,
          "bankkarte": 0,
          "girocard": 0,
          "debitkarte": 0,
          "abheben": 2.5,
          "einzahlen": 1.5,
          "mobilesBezahlen": 8,
          "sepa": 10,
          "support": 5,
          "kontowechsel": 2,
          "app": 0,
          "ident": 2,
          "ohneBedingung": 0,
          "ausland": 4.0,
          "abzug": 0
        }
      },
      {
        "id": "bank-austria-online-konto-at",
        "name": "UniCredit Bank Austria",
        "produkt": "Online-Konto",
        "domain": "bankaustria.at",
        "haus": "bank-austria",
        "werte": {
          "zinsfreiAbStart": "gut",
          "keinDispoAbStart": "gut",
          "karteOhneKredit": "gut",
          "kontofuehrung": "2,73 €",
          "debitkarte": "Mastercard, 0 €",
          "applePay": true,
          "abhebungen": "Unbegrenzt am Geldautomaten, an der Kassa 4,10 €",
          "bargeldEinzahlen": "Kostenlos am Bargeld-Manager, an der Kassa 4,10 €",
          "auslandAbheben": "0 €",
          "auslandFremdAbheben": "2,30 € + 0,80 %",
          "auslandFremdZahlen": "1,40 € + 0,80 %",
          "sepaKostenlos": true,
          "kundenservice": "Telefon",
          "filialen": true,
          "appIos": "4,4 / 5"
        },
        "quellen": {
          "zinsfreiAbStart": {
            "url": "https://www.bankaustria.at/files/Flugblatt_Kontopreise.pdf",
            "stand": "30.11.2026",
            "hinweis": "Bank Austria Flugblatt „Die Konten der Bank Austria“ (Stand: Juli 2026), abgerufen 30.11.2026, nach Online-Konto, GoGreen-Konto und Relax-Konto: „Zinssätze für Privatkonten der Bank Austria … Habenzinssatz 0,000 % p. a.“. Aushang Preise und Konditionen der Privatkonten, gültig ab 1. September 2026: „Habenzinssatz fix 0,000 % p. a.“ (Zeile bei den Gehalts- und Pensionskonten)."
          },
          "keinDispoAbStart": {
            "url": "https://www.bankaustria.at/files/Entgeltinformation_Online-Konto.pdf",
            "stand": "01.09.2026",
            "hinweis": "Bank Austria Entgeltinformation Online-Konto, Datum 01.09.2026, abgerufen 30.11.2026: „eingeräumte Kontoüberziehung Dienst nicht verfügbar“ und „Überschreitung des Überziehungsrahmens Sollzinssatz 11,625 % p.a. (variabel)“. Die Überschreitung steht mit Sollzins als Preisposition im Preisblatt. Grün (Elias VG20-01, 01.12.2026, und DR33-02, 22.12.2026; LG3e): Ab Start wird kein Rahmen eingeräumt, ein Dispo nur auf Antrag oder ein Zins für ein ungeplantes Minus allein macht nicht gelb, wie bei Trade Republic."
          },
          "karteOhneKredit": {
            "url": "https://www.bankaustria.at/files/Entgeltinformation_Online-Konto.pdf",
            "stand": "01.09.2026",
            "hinweis": "Bank Austria Entgeltinformation Online-Konto, Datum 01.09.2026, abgerufen 30.11.2026: „Bereitstellung einer Debitkarte (inkludiert im Dienstleistungspaket)“. Aushang Privatkonten, Online-Konto, Inkludiert: „1 BankCard (Debitkarte)“."
          },
          "kontofuehrung": {
            "url": "https://www.bankaustria.at/files/Entgeltinformation_Online-Konto.pdf",
            "stand": "01.09.2026",
            "hinweis": "Bank Austria Entgeltinformation Online-Konto, Datum 01.09.2026, abgerufen 30.11.2026: „Kontoführung [Online-Konto] pro Quartal EUR 8,19“ und „Jährliche Gesamtentgelte EUR 32,76“. Aushang Privatkonten, gültig ab 1. September 2026: „Kontoführungsentgelt pro Quartal 8,19, entspricht pro Monat 2,73“. Für Neukunden bis 31.12.2026 im ersten Jahr 0 € (Flugblatt, Stand Juli 2026); hier nicht gerechnet."
          },
          "debitkarte": {
            "url": "https://www.bankaustria.at/debitkarte.jsp",
            "stand": "30.11.2026",
            "hinweis": "Bank Austria Seite Debitkarte, abgerufen 30.11.2026: „Sie können mit Ihrer neuen Debitkarte (BankCard) zusätzlich überall zahlen, wo Mastercard akzeptiert wird“. Entgeltinformation Online-Konto, 01.09.2026: „Bereitstellung einer Debitkarte (inkludiert im Dienstleistungspaket)“."
          },
          "applePay": {
            "url": "https://www.bankaustria.at/apple-pay.jsp",
            "stand": "30.11.2026",
            "hinweis": "Bank Austria Seite Apple Pay, abgerufen 30.11.2026: „Nutzen Sie alle Vorteile Ihrer Debitkarte (BankCard) , Debitkarte (MegaCard) oder Bank Austria Kreditkarte mit Apple Pay.“ Seite Google Pay: „Nutzen Sie alle Vorteile Ihrer Debitkarte (BankCard) … mit Google Pay.“"
          },
          "abhebungen": {
            "url": "https://www.bankaustria.at/files/Entgeltinformation_Online-Konto.pdf",
            "stand": "01.09.2026",
            "hinweis": "Bank Austria Entgeltinformation Online-Konto, Datum 01.09.2026, abgerufen 30.11.2026: „Bargeldbehebung am Geldausgabeautomat der Bank Austria (inkludiert im Dienstleistungspaket)“ und „an der Kassa EUR 4,10“. Aushang Service- und Debitkarte, Stand 01. Juli 2026: „Bargeldbehebung im Rahmen des Debitkarten-Service - im Inland bzw. innerhalb der EU in EUR … kostenlos“. Eine Höchstzahl nennt die Bank nicht."
          },
          "bargeldEinzahlen": {
            "url": "https://www.bankaustria.at/files/Entgeltinformation_Online-Konto.pdf",
            "stand": "01.09.2026",
            "hinweis": "Bank Austria Entgeltinformation Online-Konto, Datum 01.09.2026, abgerufen 30.11.2026: „Bargeldeinzahlung am Bargeldmanager (inkludiert im Dienstleistungspaket)“ und „an der Kassa (wenn Bargeldmanager in der Filiale vorhanden ist) EUR 4,10“."
          },
          "auslandAbheben": {
            "url": "https://www.bankaustria.at/files/preise_konditionen_servicekarten_debitkarten_de.pdf",
            "stand": "01.07.2026",
            "hinweis": "Bank Austria Aushang Service- und Debitkarte, Stand 01. Juli 2026, abgerufen 30.11.2026: „Bargeldbehebung im Rahmen des Debitkarten-Service - im Inland bzw. innerhalb der EU in EUR und in Schweden in Schwedischen Kronen kostenlos“."
          },
          "auslandFremdAbheben": {
            "url": "https://www.bankaustria.at/files/preise_konditionen_servicekarten_debitkarten_de.pdf",
            "stand": "01.07.2026",
            "hinweis": "Bank Austria Aushang Service- und Debitkarte, Stand 01. Juli 2026, abgerufen 30.11.2026: „im Ausland in anderer Währung, oder in EUR außerhalb der EU 2,30 plus 0,80 % des behobenen Betrages / Transaktion“."
          },
          "auslandFremdZahlen": {
            "url": "https://www.bankaustria.at/files/preise_konditionen_servicekarten_debitkarten_de.pdf",
            "stand": "01.07.2026",
            "hinweis": "Bank Austria Aushang Service- und Debitkarte, Stand 01. Juli 2026, abgerufen 30.11.2026: „Unbare Zahlung im Rahmen des Debitkarten-Service … im Ausland in anderer Währung oder in EUR außerhalb der EU 1,40 plus 0,80 % des Zahlungsbetrages / Transaktion“."
          },
          "sepaKostenlos": {
            "url": "https://www.bankaustria.at/files/Entgeltinformation_Online-Konto.pdf",
            "stand": "01.09.2026",
            "hinweis": "Bank Austria Entgeltinformation Online-Konto, Datum 01.09.2026, abgerufen 30.11.2026: „Überweisung im Internetbanking (inkludiert im Dienstleistungspaket)“; am Schalter, mittels SmartBanking und am Konto-Manager „EUR 4,10“."
          },
          "kundenservice": {
            "url": "https://www.bankaustria.at/hilfe-kontakt.jsp",
            "stand": "30.11.2026",
            "hinweis": "Bank Austria Seite Hilfe und Kontakt, abgerufen 30.11.2026: „Telefonkontakt für Privatkund:innen 24h Serviceline Für allgemeine Anfragen zu unseren Produkten und Services Tel.: +43 (0) 50505-25“. Im Online-Konto inkludiert: „24h ServiceLine“ (Entgeltinformation)."
          },
          "filialen": {
            "url": "https://www.bankaustria.at/files/Entgeltinformation_Online-Konto.pdf",
            "stand": "01.09.2026",
            "hinweis": "Bank Austria Entgeltinformation Online-Konto, Datum 01.09.2026, abgerufen 30.11.2026: „Überweisung am Schalter EUR 4,10“ und „Bargeldbehebung an der Kassa EUR 4,10“, die Bank führt also Filialen mit Schalter und Kassa."
          },
          "appIos": {
            "url": "https://apps.apple.com/at/app/bank-austria-mobilebanking/id425126662",
            "stand": "30.11.2026",
            "hinweis": "App Store Österreich, App „Bank Austria MobileBanking“ (UniCredit Bank Austria AG), Bewertung 4,40 von 5 aus 103.909 Bewertungen, abgerufen am 30.11.2026 über die öffentliche iTunes-Suche von Apple. Die Bank verlinkt diese App selbst (bankaustria.at/mobilebanking-app.jsp)."
          }
        },
        "finanzPunkte": {
          "kontofuehrung": 5,
          "bankkarte": 10,
          "girocard": 0,
          "debitkarte": 5,
          "abheben": 2.5,
          "einzahlen": 3,
          "mobilesBezahlen": 8,
          "sepa": 10,
          "support": 5,
          "kontowechsel": 2,
          "app": 2,
          "ident": 2,
          "ohneBedingung": 0,
          "ausland": 4.0,
          "abzug": 0
        }
      },
      {
        "id": "raiffeisen-girokonto-smart-at",
        "name": "Raiffeisenlandesbank NÖ-Wien",
        "produkt": "Girokonto Bonus Smart (gilt für Raiffeisen Wien/NÖ-Wien, nicht für alle Raiffeisenbanken)",
        "domain": "raiffeisen.at",
        "haus": "raiffeisen-noe-wien",
        "werte": {
          "zinsfreiAbStart": "gut",
          "keinDispoAbStart": "gut",
          "karteOhneKredit": "gut",
          "kontofuehrung": "2,99 €",
          "debitkarte": "Debitkarte, 0 €",
          "applePay": true,
          "abhebungen": "Unbegrenzt am Geldautomaten, am Schalter 4,50 €",
          "bargeldEinzahlen": "Kostenlos am Selbstbedienungs-Gerät, am Schalter 4,50 €",
          "auslandAbheben": "0 €",
          "auslandFremdAbheben": "2 € + 1 %",
          "auslandFremdZahlen": "1,50 € + 1 %",
          "sepaKostenlos": true,
          "kundenservice": "Telefon",
          "filialen": true,
          "appIos": "4,2 / 5"
        },
        "quellen": {
          "zinsfreiAbStart": {
            "url": "https://www.raiffeisen.at/content/dam/rbg/retail/regional/noew/rlb/privatkunden/konto-karte/girokonto/Girokonto-smart-preisblatt.pdf.coredownload.inline.pdf",
            "stand": "10.11.2025",
            "hinweis": "Raiffeisenlandesbank Niederösterreich-Wien AG, Preisblatt „Mein Bonus Gehalts- & Pensionskonto SMART“ (so heißt das Girokonto Bonus Smart im Preisblatt), Datum 10.11.2025, abgerufen 30.11.2026: „Verzinsung von Guthaben Habenzinssatz p.a. fix 0,000 %“. Gilt für die Raiffeisenlandesbank NÖ-Wien, andere Raiffeisenbanken haben eigene Konditionen."
          },
          "keinDispoAbStart": {
            "url": "https://www.raiffeisen.at/content/dam/rbg/retail/regional/noew/rlb/privatkunden/konto-karte/girokonto/Girokonto-smart-preisblatt.pdf.coredownload.inline.pdf",
            "stand": "10.11.2025",
            "hinweis": "Raiffeisenlandesbank NÖ-Wien, Preisblatt Girokonto Bonus Smart, Datum 10.11.2025, abgerufen 30.11.2026: „Sollzinssatz p.a. fix, wenn ein Überziehungsrahmen ausdrücklich vereinbart wird, aktuell 9,990 %“ und „Es besteht kein Anspruch auf Überschreitungen.“ Zusatzblatt: „Der Kontoinhaber hat keinen Anspruch darauf, dass die Raiffeisenbank eine Überschreitung zulässt.“ Die Überschreitung steht mit Sollzins als Preisposition im Preisblatt. Grün (Elias VG20-01, 01.12.2026, und DR33-02, 22.12.2026; LG3e): Ab Start wird kein Rahmen eingeräumt, ein Dispo nur auf Antrag oder ein Zins für ein ungeplantes Minus allein macht nicht gelb, wie bei Trade Republic."
          },
          "karteOhneKredit": {
            "url": "https://www.raiffeisen.at/noew/rlb/de/privatkunden/konto-karten/girokonto/smart.html",
            "stand": "30.11.2026",
            "hinweis": "Raiffeisenlandesbank NÖ-Wien, Seite Girokonto Bonus Smart, abgerufen 30.11.2026: „Ihre Debitkarte ist kostenlos inkludiert - bequem und sicher weltweit bezahlen und Geld beheben.“ Preisblatt, Datum 10.11.2025: „1 Debitkarte inkludiert 0,00“."
          },
          "kontofuehrung": {
            "url": "https://www.raiffeisen.at/content/dam/rbg/retail/regional/noew/rlb/privatkunden/konto-karte/girokonto/rechtliches/EntgeltinformationBonusKontoSMART0926.pdf.coredownload.inline.pdf",
            "stand": "10.11.2025",
            "hinweis": "Raiffeisenlandesbank NÖ-Wien, Entgeltinformation „Mein Bonus Gehalts- & Pensionskonto SMART“, Datum 10.11.2025, abgerufen 30.11.2026: „Kontoführung monatlich EUR 2,99 *“ und „Jährliche Gesamtentgelte EUR 35,88 *“. Seite Girokonto Bonus Smart: „Im 1. Jahr ohne Kontoführungsgebühren“, „Danach nur 2,99€/ Monat“ (Neukundenjahr hier nicht gerechnet)."
          },
          "debitkarte": {
            "url": "https://www.raiffeisen.at/content/dam/rbg/retail/regional/noew/rlb/privatkunden/konto-karte/girokonto/Girokonto-smart-preisblatt.pdf.coredownload.inline.pdf",
            "stand": "10.11.2025",
            "hinweis": "Raiffeisenlandesbank NÖ-Wien, Preisblatt Girokonto Bonus Smart, Datum 10.11.2025, abgerufen 30.11.2026: „1 Debitkarte inkludiert 0,00“. Weitere Karten: „Bereitstellung einer Debitkarte Zweitkarte 36,77“ (jährlich)."
          },
          "applePay": {
            "url": "https://www.raiffeisen.at/noew/rlb/de/privatkunden/konto-karten/girokonto/smart.html",
            "stand": "30.11.2026",
            "hinweis": "Raiffeisenlandesbank NÖ-Wien, Seite Girokonto Bonus Smart, abgerufen 30.11.2026: „Ganz einfach und überall mit Debitkarte, Apple Pay oder Google Pay™ auf Ihrem Smartphone bezahlen.“"
          },
          "abhebungen": {
            "url": "https://www.raiffeisen.at/content/dam/rbg/retail/regional/noew/rlb/privatkunden/konto-karte/girokonto/Girokonto-smart-preisblatt.pdf.coredownload.inline.pdf",
            "stand": "10.11.2025",
            "hinweis": "Raiffeisenlandesbank NÖ-Wien, Preisblatt Girokonto Bonus Smart, Datum 10.11.2025, abgerufen 30.11.2026, SEPA-Zahlungen und Bargeldtransaktionen innerhalb des EU/EWR-Raums: „Bargeldbehebung am Raiffeisen GAA (Österreich) 0,00“, „Bargeldbehebung am Fremd-Geldausgabeautomat 0,00“, „Bargeldbehebung am Schalter 4,50“. Eine Höchstzahl nennt die Bank nicht."
          },
          "bargeldEinzahlen": {
            "url": "https://www.raiffeisen.at/content/dam/rbg/retail/regional/noew/rlb/privatkunden/konto-karte/girokonto/Girokonto-smart-preisblatt.pdf.coredownload.inline.pdf",
            "stand": "10.11.2025",
            "hinweis": "Raiffeisenlandesbank NÖ-Wien, Preisblatt Girokonto Bonus Smart, Datum 10.11.2025, abgerufen 30.11.2026: „Bargeldeinzahlung am Selbstbedienungs-Gerät 0,00“ und „Bargeldeinzahlung am Schalter 4,50“."
          },
          "auslandAbheben": {
            "url": "https://www.raiffeisen.at/content/dam/rbg/retail/regional/noew/rlb/privatkunden/konto-karte/girokonto/Girokonto-smart-preisblatt.pdf.coredownload.inline.pdf",
            "stand": "10.11.2025",
            "hinweis": "Raiffeisenlandesbank NÖ-Wien, Preisblatt Girokonto Bonus Smart, Datum 10.11.2025, abgerufen 30.11.2026, innerhalb des EU/EWR-Raums: „Bargeldbehebung am Fremd-Geldausgabeautomat 0,00“."
          },
          "auslandFremdAbheben": {
            "url": "https://www.raiffeisen.at/content/dam/rbg/retail/regional/noew/rlb/privatkunden/konto-karte/girokonto/rechtliches/ZusatzblattVerbraucher01012026.pdf.coredownload.inline.pdf",
            "stand": "30.11.2026",
            "hinweis": "Raiffeisenlandesbank NÖ-Wien, Erweitertes Preisblatt (Zusatzblatt Verbraucher, Datei 01012026), abgerufen 30.11.2026: „Bargeldbehebung mit Debitkarte … an Geldausgabeautomaten in EU aber nicht in EUR (ausgenommen SEK), übriges Ausland weltweit EUR 2,00 zuzüglich 1% des auf EUR umgerechneten Betrages“."
          },
          "auslandFremdZahlen": {
            "url": "https://www.raiffeisen.at/content/dam/rbg/retail/regional/noew/rlb/privatkunden/konto-karte/girokonto/rechtliches/ZusatzblattVerbraucher01012026.pdf.coredownload.inline.pdf",
            "stand": "30.11.2026",
            "hinweis": "Raiffeisenlandesbank NÖ-Wien, Erweitertes Preisblatt (Zusatzblatt Verbraucher, Datei 01012026), abgerufen 30.11.2026: „Zahlung mit Debitkarte (POS) … in EU aber nicht in EUR (ausgenommen SEK), übriges Ausland weltweit EUR 1,50 zzgl. 1% des auf EUR umgerechneten Betrages“."
          },
          "sepaKostenlos": {
            "url": "https://www.raiffeisen.at/content/dam/rbg/retail/regional/noew/rlb/privatkunden/konto-karte/girokonto/Girokonto-smart-preisblatt.pdf.coredownload.inline.pdf",
            "stand": "10.11.2025",
            "hinweis": "Raiffeisenlandesbank NÖ-Wien, Preisblatt Girokonto Bonus Smart, Datum 10.11.2025, abgerufen 30.11.2026: „Überweisung elektronisch 0,00“."
          },
          "kundenservice": {
            "url": "https://www.raiffeisen.at/noew/rlb/de/privatkunden/konto-karten/girokonto/smart.html",
            "stand": "30.11.2026",
            "hinweis": "Raiffeisenlandesbank NÖ-Wien, Seite Girokonto Bonus Smart, abgerufen 30.11.2026: „Unser Raiffeisen Kundenservice ist telefonisch für Sie da. Mo – Fr 7:00 – 21:00 Uhr“."
          },
          "filialen": {
            "url": "https://www.raiffeisen.at/noew/rlb/de/privatkunden/konto-karten/girokonto/smart.html",
            "stand": "30.11.2026",
            "hinweis": "Raiffeisenlandesbank NÖ-Wien, Seite Girokonto Bonus Smart, abgerufen 30.11.2026: „Besuchen Sie uns in einer unserer zahlreichen Filialen in Wien.“"
          },
          "appIos": {
            "url": "https://apps.apple.com/at/app/mein-elba-app/id1370298530",
            "stand": "30.11.2026",
            "hinweis": "App Store Österreich, App „Mein ELBA-App“ (Raiffeisen e-force GmbH), Bewertung 4,18 von 5 aus 23.030 Bewertungen, abgerufen am 30.11.2026 über die öffentliche iTunes-Suche von Apple. Die Bank verlinkt diese App auf der Seite Girokonto Bonus Smart („Mobiles Banking rund um die Uhr mit der Mein ELBA-App“); sie gilt für alle Raiffeisenbanken."
          }
        },
        "finanzPunkte": {
          "kontofuehrung": 5,
          "bankkarte": 10,
          "girocard": 0,
          "debitkarte": 5,
          "abheben": 2.5,
          "einzahlen": 3,
          "mobilesBezahlen": 8,
          "sepa": 10,
          "support": 5,
          "kontowechsel": 2,
          "app": 2,
          "ident": 2,
          "ohneBedingung": 0,
          "ausland": 4.0,
          "abzug": 0
        }
      },
      {
        "id": "bank-direkt-gehaltskonto-at",
        "name": "Bank Direkt",
        "produkt": "Gehaltskonto",
        "domain": "bankdirekt.at",
        "haus": "bank-direkt",
        "werte": {
          "zinsfreiAbStart": "gut",
          "keinDispoAbStart": "teils",
          "karteOhneKredit": "gut",
          "kontofuehrung": "10,05 €, 0 € ab 1.500 € Gehalts- oder Pensionseingang",
          "debitkarte": "Visa, 0 €",
          "applePay": true,
          "abhebungen": "Unbegrenzt",
          "bargeldEinzahlen": "am Schalter 3,91 €",
          "auslandAbheben": "0 €",
          "auslandFremdAbheben": "1,82 € + 0,75 %",
          "auslandFremdZahlen": "1,09 € + 0,75 %",
          "sepaKostenlos": true,
          "kundenservice": "Telefon",
          "filialen": null,
          "appIos": "4,3 / 5"
        },
        "quellen": {
          "zinsfreiAbStart": {
            "url": "https://www.bankdirekt.at/de/service/konditionen.html",
            "stand": "30.11.2026",
            "hinweis": "Bank Direkt (Raiffeisenlandesbank OÖ), Seite Konditionen, Reiter Girokonto & Karten, abgerufen 30.11.2026, Zinssätze: „Habenzinssatz p.a. 0,000 %“."
          },
          "keinDispoAbStart": {
            "url": "https://www.bankdirekt.at/de/service/konditionen.html",
            "stand": "30.11.2026",
            "hinweis": "Bank Direkt, Seite Konditionen, abgerufen 30.11.2026, Zinssätze: „Sollzinssatz p.a. 6,900 %“ und „Überschreitungszinssatz p.a. 3,800 %“. Seite Giro & Karten, Gehaltskonto: „Flexibler Kontorahmen“, Zeile „Kontorahmen“ beim Gehaltskonto „Ausgewählt“. Ob der Rahmen ab Start eingeräumt wird oder nur auf Antrag, nennen die gelesenen Seiten nicht. Gelb, weil ein Rahmen und eine Überschreitung vorgesehen sind."
          },
          "karteOhneKredit": {
            "url": "https://www.bankdirekt.at/de/produkte/giro-und-karten/bankomatkarte.html",
            "stand": "30.11.2026",
            "hinweis": "Bank Direkt, Seite Bankomatkarte, abgerufen 30.11.2026: „Eine Debitkarte ist bei unserem Girokonto (Gehaltskonto, Pensionskonto oder Studentenkonto) kostenlos inkludiert.“ Die Kreditkarten (Classic, Gold, Platinum) sind getrennte Zusatzprodukte."
          },
          "kontofuehrung": {
            "url": "https://www.bankdirekt.at/de/produkte/giro-und-karten/kostenloses-gehaltskonto.html",
            "stand": "30.11.2026",
            "hinweis": "Bank Direkt, Seite Kostenloses Gehaltskonto, abgerufen 30.11.2026: „Gratis Kontoführung für Privatpersonen mit Hauptwohnsitz und Lebensmittelpunkt in Österreich bei monatlichem Gehaltseingang von mind. 1.500,00 EUR, ansonsten werden 10,05 EUR/Monat verrechnet.“ Seite Konditionen: „Kontoführung monatlich … bei monatlichem Gehalts- oder Pensionseingang von mind. EUR 1.500,-- pro Monat oder für StudentInnen bis zum 27. Geburtstag oder bei Führung eines Wertpapierdepots … kostenlos ansonsten pro Monat EUR 10,05“. Bei 1.000 € Geldeingang ist die Bedingung nicht erfüllt."
          },
          "debitkarte": {
            "url": "https://www.bankdirekt.at/de/produkte/giro-und-karten/kostenloses-gehaltskonto.html",
            "stand": "30.11.2026",
            "hinweis": "Bank Direkt, Seite Kostenloses Gehaltskonto, abgerufen 30.11.2026: „Gratis Debitkarte“. Seite Bankomatkarte: „überall dort einkaufen, wo Visa akzeptiert wird“."
          },
          "applePay": {
            "url": "https://www.bankdirekt.at/de/online-und-mobile-banking/mobile-payment/apple-pay.html",
            "stand": "30.11.2026",
            "hinweis": "Bank Direkt, Seite Apple Pay, abgerufen 30.11.2026: „Bezahlen Sie mit Ihrer Debitkarte und Apple Pay“. Seite Google Pay, Titel: „Raiffeisen Karte mit Google Pay™ nutzen“."
          },
          "abhebungen": {
            "url": "https://www.bankdirekt.at/de/service/konditionen.html",
            "stand": "30.11.2026",
            "hinweis": "Bank Direkt, Seite Konditionen, Debitkarten, abgerufen 30.11.2026: „Bargeldbehebung in EUR am Bankomat im EWR-Raum kostenlos“. Eine Höchstzahl nennt die Bank nicht."
          },
          "bargeldEinzahlen": {
            "url": "https://www.bankdirekt.at/de/service/konditionen.html",
            "stand": "30.11.2026",
            "hinweis": "Bank Direkt, Seite Konditionen, Buchungsentgelte, abgerufen 30.11.2026: „Manuelle Buchung am Schalter (Überweisung, Bargeldbehebung, Bargeldeinzahlung) EUR 3,91“. Einen Einzahlautomaten nennt die Seite nicht."
          },
          "auslandAbheben": {
            "url": "https://www.bankdirekt.at/de/service/konditionen.html",
            "stand": "30.11.2026",
            "hinweis": "Bank Direkt, Seite Konditionen, abgerufen 30.11.2026: „Bargeldbehebung in EUR am Bankomat im EWR-Raum kostenlos“."
          },
          "auslandFremdAbheben": {
            "url": "https://www.bankdirekt.at/de/service/konditionen.html",
            "stand": "30.11.2026",
            "hinweis": "Bank Direkt, Seite Konditionen, abgerufen 30.11.2026: „Bargeldbehebung am Bankomat außerhalb der Europäischen Währungsunion … EUR 1,82 + 0,75 % vom Betrag“."
          },
          "auslandFremdZahlen": {
            "url": "https://www.bankdirekt.at/de/service/konditionen.html",
            "stand": "30.11.2026",
            "hinweis": "Bank Direkt, Seite Konditionen, abgerufen 30.11.2026: „Zahlungen mit Debitkarte außerhalb der Europäischen Währungsunion … EUR 1,09 + 0,75 % vom Betrag“."
          },
          "sepaKostenlos": {
            "url": "https://www.bankdirekt.at/de/service/konditionen.html",
            "stand": "30.11.2026",
            "hinweis": "Bank Direkt, Seite Konditionen, Buchungsentgelte, abgerufen 30.11.2026: „Elektronische Überweisung über das Internetbanking im Inland / SEPA-Raum (Überweisung elektronisch, Dauerauftrag, Gutschrift, Lastschrift, Zahlung mitDebitkarte, P2P-Senden, P2P-Eingang) kostenlos“."
          },
          "kundenservice": {
            "url": "https://www.bankdirekt.at/de/ueber-uns/kontakt.html",
            "stand": "30.11.2026",
            "hinweis": "Bank Direkt, Seite Kontakt, abgerufen 30.11.2026: „Telefonische Erreichbarkeit Tel: +43 (0) 599 34000 075 … Bankwerktage 7:00 - 21:00 Uhr, Samstags 9:00 - 17:00 Uhr“."
          },
          "appIos": {
            "url": "https://apps.apple.com/at/app/bank-direkt-mein-elba-app/id445570122",
            "stand": "30.11.2026",
            "hinweis": "App Store Österreich, App „Bank Direkt Mein ELBA-App“ (bankdirekt.at AG), Bewertung 4,28 von 5 aus 130 Bewertungen, abgerufen am 30.11.2026 über die öffentliche iTunes-Suche von Apple. Die Bank verlinkt diese App selbst (bankdirekt.at, „Die Bank Direkt App für iOS und Android“)."
          }
        },
        "finanzPunkte": {
          "kontofuehrung": -1,
          "bankkarte": 10,
          "girocard": 0,
          "debitkarte": 5,
          "abheben": 2.5,
          "einzahlen": 1.5,
          "mobilesBezahlen": 8,
          "sepa": 10,
          "support": 5,
          "kontowechsel": 2,
          "app": 2,
          "ident": 0,
          "ohneBedingung": 0,
          "ausland": 4.0,
          "abzug": 0
        }
      },
      {
        "id": "hypo-tirol-konto-pur-at",
        "name": "Hypo Tirol",
        "produkt": "Konto PUR (online österreichweit, Filialen in Tirol und Wien)",
        "domain": "hypotirol.com",
        "haus": "hypo-tirol",
        "werte": {
          "zinsfreiAbStart": "gut",
          "keinDispoAbStart": "gut",
          "karteOhneKredit": "gut",
          "kontofuehrung": "5,20 € im Monat",
          "debitkarte": "Mastercard Debitkarte, inklusive",
          "applePay": true,
          "abhebungen": "Am eigenen Geldautomaten 0,38 € je Behebung, Fremdbank 0,81 €",
          "bargeldEinzahlen": "Am Selbstbedienungs-Gerät 0,81 €, an der Kassa 1,32 €",
          "auslandAbheben": null,
          "auslandFremdAbheben": "1,82 € + 0,75 %",
          "auslandFremdZahlen": "1,09 € + 0,75 %",
          "sepaKostenlos": false,
          "kundenservice": "Telefon",
          "appIos": "3,6 / 5"
        },
        "quellen": {
          "zinsfreiAbStart": {
            "url": "https://assets.hypotirol.com/2024/08/hypo_tirol_Produktinformationsblatt_PUR.pdf",
            "stand": "02.12.2026",
            "hinweis": "Hypo Tirol, Produktinformationsblatt Konto PUR (Datei 08/2024, Zeile unter dem Konditionsblatt): „Habenzinssatz 0,00%“. Bankenrechner der Arbeiterkammer, Eintrag Hypo Tirol Konto Pur: „Habenzinsen: 0,000 %“ (bank-gemeldet)."
          },
          "keinDispoAbStart": {
            "url": "https://assets.hypotirol.com/uploads/VZKG_Entgeltinformation_Pur.pdf",
            "stand": "02.12.2026",
            "hinweis": "Hypo Tirol, Entgeltinformation Pur, Datum 01.04.2026: „Eingeräumte Kontoüberziehung Dienst nicht verfügbar“; Die Überschreitung steht mit Überziehungszinsen von 3,80 % als Preisposition in der Entgeltinformation. Grün (Elias VG20-01, 01.12.2026, und DR33-02, 22.12.2026; LG3e): Ab Start wird kein Rahmen eingeräumt, ein Dispo nur auf Antrag oder ein Zins für ein ungeplantes Minus allein macht nicht gelb, wie bei Trade Republic."
          },
          "karteOhneKredit": {
            "url": "https://www.hypotirol.com/konto-eroeffnen/konto-fuer-privatpersonen/konto-pur",
            "stand": "02.12.2026",
            "hinweis": "Hypo Tirol, Seite Konto PUR: „Debitkarte“ im Paket; Produktinformationsblatt: „1 Debitkarte (Mastercard) / 1 Smartcard (digitale Debitkarte)“ enthalten."
          },
          "kontofuehrung": {
            "url": "https://www.hypotirol.com/konto-eroeffnen/konto-fuer-privatpersonen/konto-pur",
            "stand": "02.12.2026",
            "hinweis": "Hypo Tirol, Seite Konto PUR: „€ 5,20 pro Monat“; Entgeltinformation Pur 01.04.2026: Kontoführungsgebühr monatlich 5,20."
          },
          "debitkarte": {
            "url": "https://assets.hypotirol.com/uploads/VZKG_Entgeltinformation_Pur.pdf",
            "stand": "02.12.2026",
            "hinweis": "Entgeltinformation Pur 01.04.2026: Debitkarte im Dienstleistungspaket enthalten; Behebung bei Hypo Tirol 0,38 €, bei Fremdbank 0,81 €."
          },
          "applePay": {
            "url": "https://assets.hypotirol.com/uploads/VZKG_Entgeltinformation_Pur.pdf",
            "stand": "02.12.2026",
            "hinweis": "Entgeltinformation Pur 01.04.2026, im Dienstleistungspaket des Kontos enthalten: „Apple Pay, Google Pay, Garmin Pay“. Seite Konto PUR ebenso: „Internetbanking – Apple Pay®, Google Pay™ und Garmin Pay™“ (Produktinformationsblatt: „Apple Pay, Google Pay, Garmin Pay™ ✓“)."
          },
          "abhebungen": {
            "url": "https://assets.hypotirol.com/uploads/VZKG_Entgeltinformation_Pur.pdf",
            "stand": "02.12.2026",
            "hinweis": "Hypo Tirol, Entgeltinformation Pur, Datum 01.04.2026, Zeile Bargeldbehebung: „bei Hypo Tirol 0,38“, „bei Fremdbank 0,81“, „Kassa 2,03“. Jede Behebung kostet."
          },
          "bargeldEinzahlen": {
            "url": "https://assets.hypotirol.com/uploads/VZKG_Entgeltinformation_Pur.pdf",
            "stand": "02.12.2026",
            "hinweis": "Entgeltinformation Pur 01.04.2026, Zeile Bargeldeinzahlung: „SB 0,81“, „Kassa 1,32“. Möglich nur gegen Entgelt."
          },
          "auslandFremdAbheben": {
            "url": "https://assets.hypotirol.com/2024/08/hypo_tirol_Produktinformationsblatt_PUR.pdf",
            "stand": "02.12.2026",
            "hinweis": "Hypo Tirol, Produktinformationsblatt Konto PUR, Stand 29.09.2025 (Konditionsblatt, jüngstes gefundenes Blatt mit Fremdwährungssätzen): Debitkarte Behebung „in fremder Währung € 1,82 + 0,75%“. Die Entgeltinformation 01.04.2026 nennt diese Zeile nicht."
          },
          "auslandFremdZahlen": {
            "url": "https://assets.hypotirol.com/2024/08/hypo_tirol_Produktinformationsblatt_PUR.pdf",
            "stand": "02.12.2026",
            "hinweis": "Produktinformationsblatt Konto PUR, Stand 29.09.2025: Debitkarte Zahlung am POS-Terminal „in fremder Währung € 1,09 + 0,75%“ (in Euro € 0,38)."
          },
          "sepaKostenlos": {
            "url": "https://assets.hypotirol.com/uploads/VZKG_Entgeltinformation_Pur.pdf",
            "stand": "02.12.2026",
            "hinweis": "Entgeltinformation Pur 01.04.2026, Zeile Überweisung: „online 0,34“, „SB 0,81“, „Schalter 3,23“. Online-Überweisung kostet."
          },
          "kundenservice": {
            "url": "https://www.hypotirol.com/konto-eroeffnen/konto-fuer-privatpersonen/konto-pur",
            "stand": "02.12.2026",
            "hinweis": "Seite Konto PUR: „oder nutzen Sie unsere Service Hotline +43 50 700“ (zusätzlich Chatbot „Karl“, ein Bot, daher nicht als Chat gezählt)."
          },
          "appIos": {
            "url": "https://apps.apple.com/at/app/hypo-mobile/id646382549",
            "stand": "02.12.2026",
            "hinweis": "Apple App Store Österreich, Abruf 02.12.2026 (Apple-Such-Schnittstelle itunes.apple.com/lookup): App hypo@mobile (Hypo Tirol Bank AG), Durchschnitt 3,62 von 5 bei 126 Bewertungen, gerundet 3,6. Banking-App der Bank; hypoPAY (4,7) ist eine Zahl-App und nicht gewertet."
          },
          "kontowechsel": {
            "url": "https://www.hypotirol.com/konto-eroeffnen/konto-fuer-privatpersonen/konto-pur",
            "stand": "02.12.2026",
            "hinweis": "Seite Konto PUR: „Ihren Kontowechsel gestalten wir völlig unkompliziert“, Abschnitt „Kontowechsel-Service: Sie kümmern sich um nichts, wir übernehmen alles für Sie“, Knopf „Konto wechseln“."
          },
          "ident": {
            "url": "https://www.hypotirol.com/konto-eroeffnen/konto-fuer-privatpersonen/konto-pur",
            "stand": "02.12.2026",
            "hinweis": "Seite Konto PUR: „Online geht’s in wenigen Minuten“, „ID-Austria (nur für österr. Staatsbürger)“ oder „Foto-Identifikation: Smartphone mit NFC-Funktionalität und gültiges Ausweisdokument“; Knopf „Online Konto abschließen“."
          },
          "onlineEroeffnung": {
            "url": "https://www.hypotirol.com/konto-eroeffnen/konto-fuer-privatpersonen/konto-pur",
            "stand": "02.12.2026",
            "hinweis": "„Was brauchen Sie für die Kontoeröffnung? Hauptwohnsitz in Österreich. Online geht’s in wenigen Minuten.“"
          }
        },
        "finanzPunkte": {
          "kontofuehrung": 0,
          "bankkarte": 10,
          "girocard": 0,
          "debitkarte": 5,
          "abheben": 0,
          "einzahlen": 1.5,
          "mobilesBezahlen": 8,
          "sepa": 0,
          "support": 5,
          "kontowechsel": 2,
          "app": 0.667,
          "ident": 2,
          "ohneBedingung": 0,
          "ausland": 0,
          "abzug": 0
        }
      },
      {
        "id": "bank-burgenland-active-at",
        "name": "Bank Burgenland",
        "produkt": "Konto active (Filialen im Burgenland, in Kärnten, in der Steiermark und in Wien)",
        "domain": "bank-bgld.at",
        "haus": "bank-burgenland",
        "werte": {
          "zinsfreiAbStart": "gut",
          "keinDispoAbStart": "gut",
          "karteOhneKredit": "gut",
          "kontofuehrung": "6,89 € im Monat",
          "debitkarte": "Debit Mastercard, 1 Karte inklusive",
          "applePay": true,
          "abhebungen": "Unbegrenzt am Geldautomaten, auch an fremden Bankomaten, ohne Entgelt der Bank (fremde Bankspesen werden zusätzlich verrechnet)",
          "bargeldEinzahlen": "Kostenlos am Selbstbedienungs-Gerät, Kassa 2,11 €",
          "auslandAbheben": null,
          "auslandFremdAbheben": "2,98 € + 0,75 %",
          "auslandFremdZahlen": "1,79 € + 0,75 %",
          "sepaKostenlos": true,
          "kundenservice": "Telefon",
          "appIos": "1,2 / 5"
        },
        "quellen": {
          "zinsfreiAbStart": {
            "url": "https://www.bank-bgld.at/uploads/documents/Konditionen%20Privatkonten.pdf",
            "stand": "02.12.2026",
            "hinweis": "Bank Burgenland, Konditionen Privatkonten, Stand 20.11.2026, PRIVATKONTO ACTIVE: „Zinsen für Guthaben* 0,00 % p.a.“. Fußnote: bei 3-Monats-Euribor größer gleich 0 beträgt die Habenverzinsung 0 %, bei negativem Euribor 0 % bis 100.000 €, darüber -0,5 %. Es gibt also nie einen positiven Zins."
          },
          "keinDispoAbStart": {
            "url": "https://www.bank-bgld.at/uploads/documents/Active%20-%20Entgeltinformation%20nach%20dem%20VZKG.pdf",
            "stand": "02.12.2026",
            "hinweis": "HYPO-BANK BURGENLAND AG, Entgeltinformation Active, Datum 23.04.2026: „Eingeräumte Kontoüberziehung Dienst nicht verfügbar“; Die Überschreitung steht mit Mahnspesen und Zinsen als Preisposition in der Entgeltinformation. Grün (Elias VG20-01, 01.12.2026, und DR33-02, 22.12.2026; LG3e): Ab Start wird kein Rahmen eingeräumt, ein Dispo nur auf Antrag oder ein Zins für ein ungeplantes Minus allein macht nicht gelb, wie bei Trade Republic."
          },
          "karteOhneKredit": {
            "url": "https://www.bank-bgld.at/de/privatkunden/konto-karte/kontomodelle/active-konto",
            "stand": "02.12.2026",
            "hinweis": "Bank Burgenland, Seite Konto active: „Gratis Debitkarte (1 Karte)“; Konditionen Privatkonten: „Debit Mastercard 1 inklusive“."
          },
          "kontofuehrung": {
            "url": "https://www.bank-bgld.at/de/privatkunden/konto-karte/kontomodelle/active-konto",
            "stand": "02.12.2026",
            "hinweis": "Seite Konto active: „Kontoführungsgebühr 6,89 € / Monat“ (Preise gültig ab 1.4.2026); Konditionen Privatkonten 20.11.2026: „Grundpreis 6,89 pro Monat“; Entgeltinformation 23.04.2026: 6,88."
          },
          "debitkarte": {
            "url": "https://www.bank-bgld.at/uploads/documents/Konditionen%20Privatkonten.pdf",
            "stand": "02.12.2026",
            "hinweis": "PRIVATKONTO ACTIVE: „Debit Mastercard 1 inklusive“, „Nachbestellung Debit Mastercard inklusive“."
          },
          "applePay": {
            "url": "https://www.bank-bgld.at/de/privatkunden/konto-karte/kontomodelle/active-konto",
            "stand": "02.12.2026",
            "hinweis": "Seite Konto active, Abschnitt Mobiles Bezahlen: „Bezahlen Sie bequem digital mit Apple Pay, Google Pay oder Smartwatch“; Apple Pay „mit Ihrer Bank Burgenland Debit Mastercard“, Google Pay „Verwenden Sie Ihre Bank Burgenland Debitkarte in Kombination mit Google Pay“; Kontovorteile: „Google Pay, Apple Pay, Garmin Pay“."
          },
          "abhebungen": {
            "url": "https://www.bank-bgld.at/uploads/documents/Konditionen%20Privatkonten.pdf",
            "stand": "02.12.2026",
            "hinweis": "Bank Burgenland, Konditionen Privatkonten, Stand 20.11.2026, PRIVATKONTO ACTIVE: „Ein-/Auszahlungen Geldautomat inklusive – Bargeldtransaktionen an eigenen und fremden Bankomaten und Geldautomaten“, keine Mengengrenze genannt. Hinweis im Blatt: „Allfällig FREMDE BANKSPESEN werden zusätzlich verrechnet!“ (Betreiberentgelt Dritter, nicht Entgelt der Bank). Entgeltinformation Active 23.04.2026: „Ein-/Auszahlungen SB kostenlos“."
          },
          "bargeldEinzahlen": {
            "url": "https://www.bank-bgld.at/uploads/documents/Active%20-%20Entgeltinformation%20nach%20dem%20VZKG.pdf",
            "stand": "02.12.2026",
            "hinweis": "Entgeltinformation Active, Datum 23.04.2026: „Ein-/Auszahlungen SB kostenlos“, „Ein-/Auszahlungen Kassa 2,11“. Konditionen Privatkonten 20.11.2026: „Ein-/Auszahlungen Geldautomat inklusive“."
          },
          "auslandFremdAbheben": {
            "url": "https://www.bank-bgld.at/uploads/documents/Konditionen%20Karten.pdf",
            "stand": "02.12.2026",
            "hinweis": "Bank Burgenland, Konditionen für Debit Mastercard und Kreditkarten, Stand 01.04.2026: „Gebühr für Bankomatbehebungen im Ausland in Fremdwährung 2,98 + 0,75% vom Behebungsbetrag“."
          },
          "auslandFremdZahlen": {
            "url": "https://www.bank-bgld.at/uploads/documents/Konditionen%20Karten.pdf",
            "stand": "02.12.2026",
            "hinweis": "Konditionen Karten, Stand 01.04.2026: „POS-Transaktionen in Fremdwährung 1,79 + 0,75% der Einkaufssumme“."
          },
          "sepaKostenlos": {
            "url": "https://www.bank-bgld.at/uploads/documents/Active%20-%20Entgeltinformation%20nach%20dem%20VZKG.pdf",
            "stand": "02.12.2026",
            "hinweis": "Entgeltinformation Active, Datum 23.04.2026, Zeile Überweisung: „Elektronische Buchungen kostenlos“ (beleghafte Buchungen 2,11). Konditionen Privatkonten 20.11.2026 ACTIVE: „Elektronische Buchungen inklusive“."
          },
          "kundenservice": {
            "url": "https://www.bank-bgld.at/de/privatkunden/service/kontakt-privat",
            "stand": "02.12.2026",
            "hinweis": "Seite Kontakt Privatkunden: Zentrale „T: +43-2682-605-0“, Kontaktformular „Bitte kontaktieren Sie mich telefonisch / per E-Mail“. Eine eigene Kunden-Hotline wird nicht benannt, nur die Zentralnummer; als Telefon gewertet."
          },
          "appIos": {
            "url": "https://apps.apple.com/at/app/bank-burgenland-banking/id1072065196",
            "stand": "02.12.2026",
            "hinweis": "Apple App Store Österreich, Abruf 02.12.2026 (itunes.apple.com/lookup): App Bank Burgenland Banking (Hypo-Bank Burgenland AG), Durchschnitt 1,2 von 5 bei 20 Bewertungen. Die Zahl-App Bank Burgenland Wallet Pay (4,9, 15 Bewertungen) ist keine Banking-App und nicht gewertet."
          },
          "kontowechsel": {
            "url": "https://www.bank-bgld.at/de/privatkunden/konto-karte/kontomodelle/active-konto",
            "stand": "02.12.2026",
            "hinweis": "Seite Konto active: „Gratis Kontowechsel-Service“, „Nutzen Sie unseren Gratis Kontowechsel-Service und wechseln Sie zum active Konto.“"
          },
          "onlineEroeffnung": {
            "url": "https://www.bank-bgld.at/de/privatkunden/konto-karte/kontomodelle/active-konto",
            "stand": "02.12.2026",
            "hinweis": "„Wie eröffne ich ein active Konto? 1. Termin in Wunschfiliale vereinbaren“."
          }
        },
        "finanzPunkte": {
          "kontofuehrung": 0,
          "bankkarte": 10,
          "girocard": 0,
          "debitkarte": 5,
          "abheben": 2.5,
          "einzahlen": 3,
          "mobilesBezahlen": 8,
          "sepa": 10,
          "support": 5,
          "kontowechsel": 2,
          "app": 0,
          "ident": 0,
          "ohneBedingung": 0,
          "ausland": 0,
          "abzug": 0
        }
      },
      {
        "id": "vkb-kontopaket-smart-at",
        "name": "VKB-Bank",
        "produkt": "Kontopaket VKB-SMART (Filialen in Oberösterreich, Salzburg und Wien)",
        "domain": "vkb-bank.at",
        "haus": "vkb",
        "werte": {
          "zinsfreiAbStart": "gut",
          "keinDispoAbStart": "gut",
          "karteOhneKredit": "gut",
          "kontofuehrung": "26,82 € im Quartal (8,94 € im Monat)",
          "debitkarte": "Debitkarte, 1 Karte 0,00 €",
          "applePay": null,
          "abhebungen": "Im Paket enthalten bis 90 automatisierte Buchungen pro Quartal (inkl. SB-Behebung), danach 0,32 € je Behebung; Entgelte fremder Betreiber werden weiterverrechnet",
          "bargeldEinzahlen": "Am Selbstbedienungs-Gerät im Paket enthalten (bis 90 Buchungen pro Quartal, danach 0,32 €), im bedienten Servicebereich 2,58 €",
          "auslandAbheben": "im Paket enthalten bis 90 Buchungen pro Quartal, danach 0,32 €",
          "auslandFremdAbheben": "1,82 € + 0,75 %",
          "auslandFremdZahlen": "1,09 € + 0,75 %",
          "sepaKostenlos": true,
          "kundenservice": "Telefon",
          "appIos": "4,6 / 5"
        },
        "quellen": {
          "zinsfreiAbStart": {
            "url": "https://www.vkb-bank.at/fileadmin/media/PDF-JPG-XLS_Dokumente/2.18._Preisblatt_Smart_20260401_BF.pdf",
            "stand": "02.12.2026",
            "hinweis": "VKB, Entgelte für Kontoführung, Kontopaket VKB-Smart, Stand 1. April 2026: „Habenzinsen für Guthaben im Privatkundengeschäft 0,000 %“. Bankenrechner: Habenzinsen 0,000 % fix."
          },
          "keinDispoAbStart": {
            "url": "https://www.vkb-bank.at/fileadmin/media/PDF-JPG-XLS_Dokumente/2.18._Entgeltinfo_SMART_2026_10_01_BF.pdf",
            "stand": "02.12.2026",
            "hinweis": "VKB (Volkskreditbank AG), Entgeltinformation Kontopaket VKB-SMART, 1. Oktober 2026: „Eingeräumte Kontoüberziehung (wenn vereinbart) Sollzinsen p.a. 12,125 %“ und „Überschreitung des Überziehungsrahmens (ohne Anspruch)“. Der Rahmen besteht nur, wenn er vereinbart wird, eine Überschreitung ist als Preisposition vorgesehen. Grün (Elias VG20-01, 01.12.2026, und DR33-02, 22.12.2026; LG3e): Ab Start wird kein Rahmen eingeräumt, ein Dispo nur auf Antrag oder ein Zins für ein ungeplantes Minus allein macht nicht gelb, wie bei Trade Republic."
          },
          "karteOhneKredit": {
            "url": "https://www.vkb-bank.at/fileadmin/media/PDF-JPG-XLS_Dokumente/2.18._Preisblatt_Smart_20260401_BF.pdf",
            "stand": "02.12.2026",
            "hinweis": "VKB Preisblatt Smart: „1 Debitkarte 0,00“, „alle Bankomatkassenzahlungen 0,00“."
          },
          "kontofuehrung": {
            "url": "https://www.vkb-bank.at/fileadmin/media/PDF-JPG-XLS_Dokumente/2.18._Entgeltinfo_SMART_2026_10_01_BF.pdf",
            "stand": "02.12.2026",
            "hinweis": "Entgeltinformation 1. Oktober 2026: Kontoführung ohne Nutzung Überziehung/Überschreitung pro Quartal 26,82, jährliche Gesamtentgelte 107,28; mit Nutzung 29,43."
          },
          "debitkarte": {
            "url": "https://www.vkb-bank.at/fileadmin/media/PDF-JPG-XLS_Dokumente/2.18._Preisblatt_Smart_20260401_BF.pdf",
            "stand": "02.12.2026",
            "hinweis": "1 Debitkarte 0,00; ab zweiter Debitkarte 9,17 € pro Quartal, digitale Debitkarte 3,93 € pro Quartal."
          },
          "abhebungen": {
            "url": "https://www.vkb-bank.at/fileadmin/media/PDF-JPG-XLS_Dokumente/2.18._Preisblatt_Smart_20260401_BF.pdf",
            "stand": "02.12.2026",
            "hinweis": "VKB Preisblatt Smart, Stand 1. April 2026: „90 automatisierte Buchungen pro Quartal 0,00 – zB Electronic Banking-Auftrag, … SB-Behebung, SB-Einzahlung, SB-Überweisung“; „Automatisierte Buchung (ab 91. Buchung) 0,32“. Mengengrenze. „… von Dritten in Rechnung gestellte Kosten für Bankomatbehebungen … werden in gleicher Höhe an den Kunden weiterverrechnet.“"
          },
          "bargeldEinzahlen": {
            "url": "https://www.vkb-bank.at/fileadmin/media/PDF-JPG-XLS_Dokumente/2.18._Entgeltinfo_SMART_2026_10_01_BF.pdf",
            "stand": "02.12.2026",
            "hinweis": "Entgeltinformation VKB-SMART, 1. Oktober 2026: Paket „Pro Quartal: 90 automatisierte Buchungen (… Bargeldeinzahlung Karte, Bargeldbehebung Karte …)“; „Bargeldeinzahlung Karte 0,32“, „im bedienten Servicebereich 2,58“. Kostenlos im Rahmen der 90 Freibuchungen."
          },
          "auslandAbheben": {
            "url": "https://www.vkb-bank.at/fileadmin/media/PDF-JPG-XLS_Dokumente/2.18._Entgeltinfo_SMART_2026_10_01_BF.pdf",
            "stand": "02.12.2026",
            "hinweis": "Entgeltinformation 1. Oktober 2026: „Bargeldbehebung Karte 0,32“ (in den 90 Buchungen enthalten) und nur „Außerhalb der Euro-Zone 0,75 % vom behobenen Betrag + 1,82“ als Zusatz; für das Euro-Ausland steht kein eigenes Entgelt, es gilt also der Inlandssatz. Nicht „genau 0 €“ (Mengengrenze)."
          },
          "auslandFremdAbheben": {
            "url": "https://www.vkb-bank.at/fileadmin/media/PDF-JPG-XLS_Dokumente/2.18._Preisblatt_Smart_20260401_BF.pdf",
            "stand": "02.12.2026",
            "hinweis": "VKB Preisblatt Smart, Stand 1. April 2026: „Internationale Bankomatbehebung außerhalb der Euro-Zone 0,750 % vom behobenen Betrag + 1,82“."
          },
          "auslandFremdZahlen": {
            "url": "https://www.vkb-bank.at/fileadmin/media/PDF-JPG-XLS_Dokumente/2.18._Preisblatt_Smart_20260401_BF.pdf",
            "stand": "02.12.2026",
            "hinweis": "VKB Preisblatt Smart, Stand 1. April 2026: „Internationale Bankomatkassenzahlung außerhalb der Euro-Zone 0,750 % vom bezahlten Betrag + 1,09“."
          },
          "sepaKostenlos": {
            "url": "https://www.vkb-bank.at/fileadmin/media/PDF-JPG-XLS_Dokumente/2.18._Preisblatt_Smart_20260401_BF.pdf",
            "stand": "02.12.2026",
            "hinweis": "VKB Preisblatt Smart, Stand 1. April 2026: „90 automatisierte Buchungen pro Quartal 0,00 – zB Electronic Banking-Auftrag, Express-Überweisung elektronisch, Gutschrift, Lastschrift, Dauerauftrag“. Seite VKB-SMART: „Mit 90 automatisierten Freibuchungen pro Quartal“. Ab der 91. Buchung 0,32. Mengengrenze (rund 30 Buchungen im Monat über alle Arten)."
          },
          "kundenservice": {
            "url": "https://www.vkb-bank.at/konten-karten/konten/kontopaket-vkb-smart/",
            "stand": "02.12.2026",
            "hinweis": "Seite VKB Privatkunden: „Telefonischer Sofort-Service durch das VKB Team Digital: Unter +43 732 7637-0 werden Sie von kompetenten Kundenbetreuern beraten“, Montag bis Donnerstag 07:30 bis 17:00 Uhr, Freitag 07:30 bis 16:00 Uhr."
          },
          "appIos": {
            "url": "https://apps.apple.com/at/app/vkb-connect/id908715660",
            "stand": "02.12.2026",
            "hinweis": "Apple App Store Österreich, Abruf 02.12.2026 (itunes.apple.com/lookup): App VKB CONNECT (Volkskreditbank AG), Durchschnitt 4,58 von 5 bei 1084 Bewertungen, gerundet 4,6."
          },
          "kontowechsel": {
            "url": "https://www.vkb-bank.at/konten-karten/konten/kontopaket-vkb-smart/",
            "stand": "02.12.2026",
            "hinweis": "Seite VKB-Konten: „Kontowechselservice – Mit dem Online-Kontowechselservice der VKB können Sie Ihren Kontowechsel schnell und unkompliziert durchführen“, „Einfach, bequem und kostenlos zur VKB wechseln“ (Partner Qwist)."
          },
          "onlineEroeffnung": {
            "url": "https://www.vkb-bank.at/konten-karten/konten/kontopaket-vkb-smart/",
            "stand": "02.12.2026",
            "hinweis": "„Eröffnen Sie in Ihrer Wunschfiliale Ihr neues privates Gehalts- oder Pensionskonto.“"
          }
        },
        "finanzPunkte": {
          "kontofuehrung": 0,
          "bankkarte": 10,
          "girocard": 0,
          "debitkarte": 5,
          "abheben": 2.5,
          "einzahlen": 3,
          "mobilesBezahlen": 0,
          "sepa": 10,
          "support": 5,
          "kontowechsel": 2,
          "app": 2,
          "ident": 0,
          "ohneBedingung": 0,
          "ausland": 0,
          "abzug": 0
        }
      },
      {
        "id": "hypo-ooe-konto-smart-at",
        "name": "HYPO Oberösterreich",
        "produkt": "hypo_blue Konto smart (Filialen in Oberösterreich und Wien)",
        "domain": "hypo.at",
        "haus": "hypo-ooe",
        "werte": {
          "zinsfreiAbStart": "gut",
          "keinDispoAbStart": "gut",
          "karteOhneKredit": "gut",
          "kontofuehrung": "5,55 € im Monat",
          "debitkarte": "Debitkarte, inklusive",
          "applePay": true,
          "abhebungen": "Am eigenen und am fremden Geldautomaten je 0,37 €, am Schalter 3,09 €",
          "bargeldEinzahlen": "Am Selbstbedienungs-Gerät 0,37 €, am Schalter 3,09 €",
          "auslandAbheben": null,
          "auslandFremdAbheben": "1,82 € + 0,75 %",
          "auslandFremdZahlen": "1,09 € + 0,75 %",
          "sepaKostenlos": false,
          "kundenservice": "Telefon",
          "appIos": "4,6 / 5"
        },
        "quellen": {
          "zinsfreiAbStart": {
            "url": "https://www.hypo.at/de/governance/kunden--und-preisaushang/_jcr_content/root/responsivegrid/tabaccordioncontaine_403496558/tabAccordionElements/tabaccordionelement__774105084/items/downloadlist_copy_co.download.html/20/hypo_blue%20Konto%20s",
            "stand": "02.12.2026",
            "hinweis": "HYPO Oberösterreich, Konditionen hypo_blue Konto smart, gültig ab 01.10.2026 (PDF unter Kunden- und Preisaushang, in der Bankenrechner-Detailseite verlinkt): „Habenzinssatz 0,000 %“. Gleiches Blatt für Komfortkonto (0,000 %)."
          },
          "keinDispoAbStart": {
            "url": "https://www.hypo.at/de/konto-karten/girokonto.html",
            "stand": "02.12.2026",
            "hinweis": "HYPO Oberösterreich, Seite Girokonto: „Individuell einen Überziehungsrahmen vereinbaren“. Konditionen 01.10.2026: „Sollzinssatz (eingeräumte Kontoüberziehung) 9,125 %“, „Überschreitungszinssatz 12,925 %“. Ein Rahmen besteht nur nach Vereinbarung, eine Überschreitung hat einen eigenen Zinssatz. Grün (Elias VG20-01, 01.12.2026, und DR33-02, 22.12.2026; LG3e): Ab Start wird kein Rahmen eingeräumt, ein Dispo nur auf Antrag oder ein Zins für ein ungeplantes Minus allein macht nicht gelb, wie bei Trade Republic."
          },
          "karteOhneKredit": {
            "url": "https://www.hypo.at/de/konto-karten/girokonto.html",
            "stand": "02.12.2026",
            "hinweis": "Seite Girokonto, hypo_blue Konto smart: „Kostenlose Debitkarte“; Konditionen 01.10.2026: „Bereitstellung einer Debitkarte inkludiert“."
          },
          "kontofuehrung": {
            "url": "https://www.hypo.at/de/konto-karten/girokonto.html",
            "stand": "02.12.2026",
            "hinweis": "hypo_blue Konto smart: „Kontoführung 5,55 € mtl.“ (Konditionen 01.10.2026: Kontoführung monatlich 5,55). Günstiger: Konto small 3,71 € mtl., Komfortkonto 24,18 € im Quartal."
          },
          "debitkarte": {
            "url": "https://www.hypo.at/de/konto-karten/girokonto.html",
            "stand": "02.12.2026",
            "hinweis": "„Kostenlose Debitkarte“; weitere Debitkarte 35,92 € im Jahr (Konditionen 01.10.2026)."
          },
          "applePay": {
            "url": "https://www.hypo.at/de/konto-karten/debitkarte.html",
            "stand": "02.12.2026",
            "hinweis": "HYPO Oberösterreich, Seite Debitkarte: „Dank unserer innovativen Bezahllösungen, wie Apple Pay und Garmin Pay wird Ihr Smartphone oder Ihre Smartwatch zur mobilen Geldbörse“; „Google Pay: … Sie können Ihre Debit- oder Kreditkarte direkt auf Ihrem Android-Gerät in Google Wallet hinterlegen“. Seite Mobile Apps nennt ebenfalls Apple Pay und Google Pay."
          },
          "abhebungen": {
            "url": "https://www.hypo.at/resources/hypo-oberoesterreich/hypo-oberoesterreich/kundenaushang/preisaushang/entgeltinformationen/EI%20hypo_blue%20Konto%20smart.pdf",
            "stand": "02.12.2026",
            "hinweis": "HYPO Oberösterreich, Entgeltinformation hypo_blue Konto smart, 01.10.2026: Bargeldbehebung „am eigenen Geldausgabeautomat EUR 0,37“, „am Fremd-Geldausgabeautomat EUR 0,37“, „am Schalter EUR 3,09“. Konditionen: „Sonstige automatisierte Buchungen 0,37 – Bargeldbehebung/-einzahlung am Selbstbedienungs-Gerät“. Jede Behebung kostet."
          },
          "bargeldEinzahlen": {
            "url": "https://www.hypo.at/resources/hypo-oberoesterreich/hypo-oberoesterreich/kundenaushang/preisaushang/entgeltinformationen/EI%20hypo_blue%20Konto%20smart.pdf",
            "stand": "02.12.2026",
            "hinweis": "Entgeltinformation 01.10.2026: Bargeldeinzahlung „am Schalter EUR 3,09“, „am Selbstbedienungs-Gerät EUR 0,37“. Möglich nur gegen Entgelt."
          },
          "auslandFremdAbheben": {
            "url": "https://www.hypo.at/de/governance/kunden--und-preisaushang/_jcr_content/root/responsivegrid/tabaccordioncontaine_403496558/tabAccordionElements/tabaccordionelement_/items/downloadlist_copy_co.download.html/2/Auslandszahlungsverkehr%20Bar-_Unbargeschaefte_%20sonstige%20Dienstleistungen.pdf",
            "stand": "02.12.2026",
            "hinweis": "Auslandszahlungen Bargeschäft, gültig ab 01.01.2026, Debitkarte: „Andere Währung oder außerhalb der EU – ATM: 0,75% + 1,82“."
          },
          "auslandFremdZahlen": {
            "url": "https://www.hypo.at/de/governance/kunden--und-preisaushang/_jcr_content/root/responsivegrid/tabaccordioncontaine_403496558/tabAccordionElements/tabaccordionelement_/items/downloadlist_copy_co.download.html/2/Auslandszahlungsverkehr%20Bar-_Unbargeschaefte_%20sonstige%20Dienstleistungen.pdf",
            "stand": "02.12.2026",
            "hinweis": "Auslandszahlungen Bargeschäft, gültig ab 01.01.2026, Debitkarte: „Andere Währung oder außerhalb der EU – POS: 0,75% + 1,09“."
          },
          "sepaKostenlos": {
            "url": "https://www.hypo.at/resources/hypo-oberoesterreich/hypo-oberoesterreich/kundenaushang/preisaushang/entgeltinformationen/EI%20hypo_blue%20Konto%20smart.pdf",
            "stand": "02.12.2026",
            "hinweis": "Entgeltinformation 01.10.2026, Zeile Überweisung: „elektronisch EUR 0,37“ (Konditionen: nur Gut-/Lastschriften bis 10 im Monat inklusive; „Überweisung elektronisch“ zählt zu den „Sonstigen automatisierten Buchungen 0,37“). Kostet."
          },
          "kundenservice": {
            "url": "https://www.hypo.at/de/home/kontakt.html",
            "stand": "02.12.2026",
            "hinweis": "HYPO Oberösterreich, Seite Kontakt: „Sie erreichen uns direkt unter Telefon 0732 7639-0“; „ELBA Hotline: Sie haben Probleme beim Umgang mit Mein ELBA unter Telefon 0599 54000 992“ (Mo bis Fr 07:00 bis 21:00 Uhr, Sa 09:00 bis 17:00 Uhr laut Seite Mein ELBA); Sperrhotline 0599 54054 rund um die Uhr."
          },
          "appIos": {
            "url": "https://apps.apple.com/at/app/hypo-mein-elba-app/id521993618",
            "stand": "02.12.2026",
            "hinweis": "Apple App Store Österreich, Abruf 02.12.2026 (itunes.apple.com/lookup): HYPO Mein ELBA-App (Beschreibung: „… mit pushTAN für die HYPO Oberösterreich und die HYPO Salzburg“), Durchschnitt 4,55 von 5 bei 992 Bewertungen, gerundet 4,6. Die App wird auf hypo.at/de/digital-banking/mobile-apps als „HYPO Mein ELBA-App“ der Bank genannt."
          },
          "kontowechsel": {
            "url": "https://www.hypo.at/de/konto-karten/kontowechsel.html",
            "stand": "02.12.2026",
            "hinweis": "HYPO Oberösterreich, Seite Kontowechsel: „Nutzen Sie den vollautomatischen Kontowechselservice von fino run GmbH, um bequem von zu Hause aus Ihren Kontowechsel durchzuführen“; Girokonto-Seite: „Der Kontowechsel erfolgt für Sie unkompliziert, schnell und ohne Kosten“."
          },
          "onlineEroeffnung": {
            "url": "https://www.hypo.at/de/konto-karten/girokonto.html",
            "stand": "02.12.2026",
            "hinweis": "Auf der Girokonto-Seite nur „Termin vereinbaren“."
          }
        },
        "finanzPunkte": {
          "kontofuehrung": 0,
          "bankkarte": 10,
          "girocard": 0,
          "debitkarte": 5,
          "abheben": 0,
          "einzahlen": 1.5,
          "mobilesBezahlen": 8,
          "sepa": 0,
          "support": 5,
          "kontowechsel": 2,
          "app": 2,
          "ident": 0,
          "ohneBedingung": 0,
          "ausland": 0,
          "abzug": 0
        }
      },
      {
        "id": "btv-btvkonto-at",
        "name": "BTV",
        "produkt": "BTVkonto (online österreichweit, Filialen in Tirol, Vorarlberg und Wien)",
        "domain": "btv.at",
        "haus": "btv",
        "werte": {
          "zinsfreiAbStart": "gut",
          "keinDispoAbStart": null,
          "karteOhneKredit": "gut",
          "kontofuehrung": "8,24 € im Monat",
          "debitkarte": "BTV Debitkarte, inklusive",
          "applePay": true,
          "abhebungen": "Am Geldautomaten: 1 Behebung am Fremdbankomaten pro Monat inklusive, ab der 2. Behebung 1,35 € (oder Pauschale 1,55 € im Monat für alle); am Schalter 3,77 €",
          "bargeldEinzahlen": "Nur am Schalter, 3,77 € je Einzahlung",
          "auslandAbheben": null,
          "auslandFremdAbheben": null,
          "auslandFremdZahlen": null,
          "sepaKostenlos": true,
          "kundenservice": "Telefon",
          "appIos": "4,5 / 5"
        },
        "quellen": {
          "zinsfreiAbStart": {
            "url": "https://btv.at/privatkunden/konto-karte/btvkonto/",
            "stand": "02.12.2026",
            "hinweis": "BTV, Seite BTVkonto, Abschnitt Zinsen: „Habenzinsen 0,00 % p. a.“, „Sollzinsen 8,15 % p. a.“."
          },
          "keinDispoAbStart": {
            "url": "https://btv.at/app/uploads/2022/03/Entgeltinformation_BTVkonto_01_01_2026.pdf",
            "stand": "02.12.2026",
            "hinweis": "BTV Vier Länder Bank AG, Entgeltinformation BTVkonto, Datum 01.01.2026: „Eingeräumte Kontoüberziehung EUR 0,00“. Nicht eindeutig, deshalb offen."
          },
          "karteOhneKredit": {
            "url": "https://btv.at/app/uploads/2022/03/Entgeltinformation_BTVkonto_01_01_2026.pdf",
            "stand": "02.12.2026",
            "hinweis": "Entgeltinformation 01.01.2026, Dienstleistungspaket: „Bereitstellung einer BTV Debitkarte“."
          },
          "kontofuehrung": {
            "url": "https://btv.at/app/uploads/2022/03/Entgeltinformation_BTVkonto_01_01_2026.pdf",
            "stand": "02.12.2026",
            "hinweis": "„Kontoführung [BTVkonto Hauptkonto] p. m. EUR 8,24, jährliche Gesamtentgelte EUR 98,88“; Zweitkonto 5,00 € im Monat."
          },
          "debitkarte": {
            "url": "https://btv.at/app/uploads/2022/03/Entgeltinformation_BTVkonto_01_01_2026.pdf",
            "stand": "02.12.2026",
            "hinweis": "Debitkarte im Paket; zusätzliche BTV Debitkarte 37,70 € im Jahr; Upgrade BTV Black 5,33 € im Monat."
          },
          "applePay": {
            "url": "https://btv.at/privatkunden/konto-karte/btvkonto/",
            "stand": "02.12.2026",
            "hinweis": "BTV, Seite BTVkonto, Abschnitt Smartes Bezahlen: „Apple Pay: Nutzen Sie alle Vorteile Ihrer BTV Debitkarte und Apple Pay auf Ihrem iPhone, iPad, Mac und auf Ihrer Apple Watch.“ und „Google Pay: Bezahlen Sie bequem und sicher mit Ihrem Android-Gerät – im Geschäft und bei Online-Händlern.“"
          },
          "abhebungen": {
            "url": "https://btv.at/app/uploads/2022/03/Entgeltinformation_BTVkonto_01_01_2026.pdf",
            "stand": "02.12.2026",
            "hinweis": "BTV Vier Länder Bank AG, Entgeltinformation BTVkonto, Datum 01.01.2026: Dienstleistungspaket enthält „1 Bargeldbehebung am Fremdbankomaten pro Monat“; „Bargeldbehebung … ab der 2. Bargeldbehebung an Fremdbankomaten EUR 1,35 ODER sämtliche Bargeldbehebungen an Fremdbankomaten p. M. EUR 1,55“; „am Schalter EUR 3,77“. Mengengrenze. Behebung am eigenen BTV-Automaten steht nicht gesondert im Blatt."
          },
          "bargeldEinzahlen": {
            "url": "https://btv.at/app/uploads/2022/03/Entgeltinformation_BTVkonto_01_01_2026.pdf",
            "stand": "02.12.2026",
            "hinweis": "Entgeltinformation BTVkonto 01.01.2026: „Bargeldeinzahlung am Schalter EUR 3,77“. Ein Einzahlautomat der Bank ist in den gelesenen Unterlagen nicht genannt, deshalb nur Einzahlung gegen Entgelt."
          },
          "sepaKostenlos": {
            "url": "https://btv.at/app/uploads/2022/03/Entgeltinformation_BTVkonto_01_01_2026.pdf",
            "stand": "02.12.2026",
            "hinweis": "Entgeltinformation BTVkonto 01.01.2026: Paket „Kontoführung inklusive aller elektronischen Buchungen“; Entgelt für Überweisung nur „am Schalter EUR 3,77“. Auch BTV-Seite Karten (https://btv.at/privatkunden/konto-karte/karten): „Alle elektronischen Kontotransaktionen inklusive“. Instant Payment kostet laut Allgemeine Informationen Zahlungsdienste extra, die normale SEPA-Überweisung nicht."
          },
          "kundenservice": {
            "url": "https://btv.at/kontakte/",
            "stand": "02.12.2026",
            "hinweis": "BTV, Seite Kontakte: „Unser Kundenservice ist Montag bis Freitag von (07.30 – 18.00 Uhr) unter +43 505 333 oder per E-Mail an info@btv.at erreichbar.“ Kein Chat genannt."
          },
          "appIos": {
            "url": "https://apps.apple.com/at/app/btv-banking/id665072903",
            "stand": "02.12.2026",
            "hinweis": "Apple App Store (iTunes-Suche AT, abgerufen 02.12.2026), App „BTV Banking“ der BTV Vier Länder Bank AG: Durchschnittsbewertung 4,507 aus 3160 Bewertungen, gerundet 4,5. BTVkonto-Seite verweist auf die BTV Banking App (Services)."
          },
          "kontowechsel": {
            "url": "https://btv.at/services/btv-kontowechsel-service/",
            "stand": "02.12.2026",
            "hinweis": "BTV, Seite BTV Kontowechsel-Service: „Mit unserem kostenlosen BTV Kontowechsel-Service übersiedeln Sie Ihre Daueraufträge und Buchungen auf Ihr neues BTVkonto.“"
          },
          "ident": {
            "url": "https://btv.at/privatkunden/konto-karte/btvkonto/",
            "stand": "02.12.2026",
            "hinweis": "BTV, Seite BTVkonto: „Eröffnen Sie Ihr neues BTVkonto ganz einfach online in nur wenigen Schritten.“; Voraussetzungen: „Amtlicher Lichtbildausweis … Zugangsdaten zum Internetbanking Ihres bisherigen Kontos für die EPS-Legitimierung“; FAQ: ohne Internetbanking „können Sie sich … mit unserer modernen eLegitimation BTVsign im persönlichen Beratungsgespräch online legitimieren (Video-Beratung)“. Wohnsitz in Österreich nötig."
          },
          "onlineEroeffnung": {
            "url": "https://btv.at/privatkunden/konto-karte/btvkonto/",
            "stand": "02.12.2026",
            "hinweis": "„Ein Wohnsitz in Österreich ist Voraussetzung, um das Konto online zu eröffnen.“"
          }
        },
        "finanzPunkte": {
          "kontofuehrung": 0,
          "bankkarte": 10,
          "girocard": 0,
          "debitkarte": 5,
          "abheben": 2.5,
          "einzahlen": 1.5,
          "mobilesBezahlen": 8,
          "sepa": 10,
          "support": 5,
          "kontowechsel": 2,
          "app": 2,
          "ident": 2,
          "ohneBedingung": 0,
          "ausland": 0,
          "abzug": 0
        }
      },
      {
        "id": "schelhammer-kontopaket-basis-at",
        "name": "Schelhammer Capital Bank",
        "produkt": "Kontopaket BASIS (Privatbank in Wien)",
        "domain": "schelhammer.at",
        "haus": "schelhammer",
        "werte": {
          "zinsfreiAbStart": "gut",
          "keinDispoAbStart": null,
          "karteOhneKredit": "gut",
          "kontofuehrung": "40,94 € im Quartal (13,65 € im Monat)",
          "debitkarte": "Debit-Mastercard, 1 Karte im Paket",
          "applePay": true,
          "abhebungen": "Transaktionsentgelt der Bank im Inland und im EU-Raum in EUR 0 €; Behebung zählt als Buchung im Paket (10 Buchungen im Monat inklusive, jede weitere 0,45 €); fremde Spesen zusätzlich; Schalter 0,93 € je Transaktion",
          "bargeldEinzahlen": "Nur am Schalter, 0,93 € je Transaktion",
          "auslandAbheben": "0 €",
          "auslandFremdAbheben": "3,04 € + 0,75 %",
          "auslandFremdZahlen": "1,82 € + 0,75 %",
          "sepaKostenlos": false,
          "kundenservice": "Telefon",
          "appIos": null
        },
        "quellen": {
          "zinsfreiAbStart": {
            "url": "https://schelhammer.at/assets/documents/Entgelte-ab-01-10-2026/Kontopakete_01102026.pdf",
            "stand": "02.12.2026",
            "hinweis": "Schelhammer Capital Bank, Kontopakete, Stand 01.10.2026: „Habenzinssatz bei neuen Girokonten (Zahlungskonten) 0,000 % p.a.“."
          },
          "keinDispoAbStart": {
            "url": "https://schelhammer.at/assets/documents/Entgelte-ab-01-10-2026/Kontopakete_01102026.pdf",
            "stand": "02.12.2026",
            "hinweis": "„Überziehungs-/Überschreitungskosten: Sollzinsen vom aushaftenden Gesamtsaldo, derzeit 9,500 % p.a.“. Keine Aussage zu „nicht verfügbar“ oder „auf Vereinbarung“, deshalb offen."
          },
          "karteOhneKredit": {
            "url": "https://schelhammer.at/assets/documents/Entgelte-ab-01-10-2026/Kontopakete_01102026.pdf",
            "stand": "02.12.2026",
            "hinweis": "BASIS beinhaltet „1 Debit-Mastercard und Internet-Banking-Zugang“."
          },
          "kontofuehrung": {
            "url": "https://schelhammer.at/assets/documents/Entgelte-ab-01-10-2026/Kontopakete_01102026.pdf",
            "stand": "02.12.2026",
            "hinweis": "„BASIS je Quartal 40,94“, 10 Buchungen pro Monat inklusive, weitere 0,45 € je Buchung."
          },
          "debitkarte": {
            "url": "https://schelhammer.at/assets/documents/Entgelte-ab-01-10-2026/Kontopakete_01102026.pdf",
            "stand": "02.12.2026",
            "hinweis": "1 Debit-Mastercard im Paket BASIS."
          },
          "applePay": {
            "url": "https://schelhammer.at/service/online-services-2/",
            "stand": "02.12.2026",
            "hinweis": "Schelhammer Capital, Seite Online Services, Abschnitt Banking Apps: „Apple Pay: Bezahlen Sie mit Ihrer Bankomatkarte und Apple Pay.“ und „Google Pay: Google Pay ermöglicht es mit ihren Android-Geräten kontaktlos in Geschäften, online und in Apps zu bezahlen.“ Die Bank schreibt „Bankomatkarte“, das Paket enthält „1 Debit-Mastercard“; gleiche Karte nach Bankangabe nicht ausdrücklich bestätigt."
          },
          "abhebungen": {
            "url": "https://schelhammer.at/assets/documents/Entgelte-ab-01-10-2026/Kartenservice_01102026.pdf",
            "stand": "02.12.2026",
            "hinweis": "Schelhammer Capital Bank, Karten-Service, Stand 01.10.2026: „Transaktionsentgelt für Bargeldbehebungen – im Inland und im EU-Raum soweit in EUR 0,00“; unter „Allfällige FREMDE SPESEN werden zusätzlich verrechnet“. Kontopakete, Stand 01.10.2026, BASIS: „10 Buchungen pro Monat (30 pro Quartal)“, „über vorgenannte Anzahl hinausgehende Buchungen pro Buchung 0,45“; „Ein-/Auszahlungen am Schalter pro Transaktion 0,93“. Behebungen sind Buchungen und fallen unter die Mengengrenze. Tageslimit 400,00 € je Standard-Karte."
          },
          "bargeldEinzahlen": {
            "url": "https://schelhammer.at/assets/documents/Entgelte-ab-01-10-2026/Kontopakete_01102026.pdf",
            "stand": "02.12.2026",
            "hinweis": "Kontopakete, Stand 01.10.2026, BASIS: „Ein-/Auszahlungen am Schalter pro Transaktion 0,93“. Ein Einzahlautomat ist nicht genannt."
          },
          "auslandAbheben": {
            "url": "https://schelhammer.at/assets/documents/Entgelte-ab-01-10-2026/Kartenservice_01102026.pdf",
            "stand": "02.12.2026",
            "hinweis": "Karten-Service, Stand 01.10.2026: „Transaktionsentgelt für Bargeldbehebungen – im Inland und im EU-Raum soweit in EUR 0,00“. Fremde Betreiber/Banken können eigene Spesen verrechnen („Allfällige FREMDE SPESEN werden zusätzlich verrechnet“)."
          },
          "auslandFremdAbheben": {
            "url": "https://schelhammer.at/assets/documents/Entgelte-ab-01-10-2026/Kartenservice_01102026.pdf",
            "stand": "02.12.2026",
            "hinweis": "Karten-Service, Stand 01.10.2026: „im sonstigen Ausland 3,04 zzgl. 0,75 % des behobenen Geldbetrages pro Transaktion“."
          },
          "auslandFremdZahlen": {
            "url": "https://schelhammer.at/assets/documents/Entgelte-ab-01-10-2026/Kartenservice_01102026.pdf",
            "stand": "02.12.2026",
            "hinweis": "Karten-Service, Stand 01.10.2026: „Transaktionsentgelt für Kartenzahlungen – im sonstigen Ausland 1,82 zzgl. 0,75 % des Zahlungsbetrages pro Transaktion“; im Inland und EU-Raum in EUR 0,00."
          },
          "sepaKostenlos": {
            "url": "https://schelhammer.at/assets/documents/Entgelte-ab-01-10-2026/Kontopakete_01102026.pdf",
            "stand": "02.12.2026",
            "hinweis": "Kontopakete, Stand 01.10.2026, BASIS: nur „10 Buchungen pro Monat (30 pro Quartal)“ inklusive, „über vorgenannte Anzahl hinausgehende Buchungen pro Buchung 0,45“; Dauerauftrag im Internet Banking „pro Auftrag 2,47“. Eine Online-Überweisung kostet also über der Freigrenze 0,45 €, deshalb nicht dauerhaft kostenlos. Nur das Basiskonto-Blatt (Inlandszahlungsverkehr) führt „SEPA Überweisung inklusive“, das ist ein anderes Produkt."
          },
          "kundenservice": {
            "url": "https://schelhammer.at/die-privatbank/ansprechpartner-2/wien/",
            "stand": "02.12.2026",
            "hinweis": "Schelhammer Capital Bank, Seite Ansprechpartner Wien (Fußzeile): „Private Banking Hotline: +43 1 534 34 2056“; Zentrale „Telefon: +43 1 534 34 0“. Kein Chat genannt. Eine allgemeine Kundenhotline mit Servicezeiten wird nicht genannt, es ist die Hotline der Privatbank."
          },
          "kontowechsel": {
            "url": "https://schelhammer.at/assets/documents/SHC-VZKG-Informationsblatt-Kontowechsel.pdf",
            "stand": "02.12.2026",
            "hinweis": "Schelhammer Capital Bank AG, Informationen zum Kontowechsel-Service gemäß § 15 VZKG (Downloads-Seite): „Die Schelhammer Capital Bank AG … bietet einem Verbraucher … einen Kontowechsel-Service zwischen Zahlungskonten … an.“ Das ist der gesetzliche Kontowechsel-Service (§ 14 VZKG), kein eigenes Marketingangebot."
          }
        },
        "finanzPunkte": {
          "kontofuehrung": -1,
          "bankkarte": 10,
          "girocard": 0,
          "debitkarte": 5,
          "abheben": 2.5,
          "einzahlen": 1.5,
          "mobilesBezahlen": 8,
          "sepa": 0,
          "support": 5,
          "kontowechsel": 2,
          "app": 0,
          "ident": 0,
          "ohneBedingung": 0,
          "ausland": 4,
          "abzug": 0
        }
      },
      {
        "id": "rlb-kaernten-smart-konto-at",
        "name": "Raiffeisen-Landesbank Kärnten",
        "produkt": "Smart Konto (Filialen in Kärnten)",
        "domain": "raiffeisen.at",
        "haus": "raiffeisen-kaernten",
        "werte": {
          "zinsfreiAbStart": "gut",
          "keinDispoAbStart": "gut",
          "karteOhneKredit": "gut",
          "kontofuehrung": "23,97 € im Quartal (7,99 € im Monat)",
          "debitkarte": "Debitkarte, 0 € im Jahr",
          "applePay": true,
          "abhebungen": "Unbegrenzt kostenlos: am Raiffeisen-Geldautomaten, am Automaten der eigenen Bank und am Fremd-Geldautomaten 0 €; am Schalter 4,50 €",
          "bargeldEinzahlen": "Kostenlos am Selbstbedienungs-Gerät, am Schalter 4,50 €",
          "auslandAbheben": "0 €",
          "auslandFremdAbheben": "1,82 € + 0,75 %",
          "auslandFremdZahlen": "1,09 € + 0,75 %",
          "sepaKostenlos": true,
          "kundenservice": "Telefon",
          "appIos": "4,2 / 5"
        },
        "quellen": {
          "zinsfreiAbStart": {
            "url": "https://www.raiffeisen.at/ktn/rlb/de/privatkunden/konto/girokonto.html",
            "stand": "02.12.2026",
            "hinweis": "Raiffeisen Landesbank Kärnten und Revisionsverband eGen, Preisblatt „Smart Gehaltekonto“ (Datum 02.12.2026), Abschnitt „Verzinsung von Guthaben“: „Habenzinssatz p.a. fix 0,000 %“ (Berechnung „auf Basis der tatsächlichen Anzahl der Tage der Zinsperiode und einem Jahr von 365 Tagen“). Eigenes Preisblatt der Bank, kein Bankenrechner. So gefunden: Die Seite lädt die Kontomodelle per Skript (product-component); das Skript fragt mit anonymem Token der Seite (https://www.raiffeisen.at/cachableservlets/dynamicToken.json?blz=39000) die Produktliste (…/rest/products?blz=39000&bankstelle=0&kategorie=HPGIRO) ab; das Produkt „Smart Gehaltekonto“ (detailProduktId 13468, Version 7, Kontoführung 23,97 € vierteljährlich) entspricht dem Smart Konto. Das Preisblatt ist der PDF-Download dieses Produkts auf der Seite (Endpunkt https://rwm.prd.pi.r-itservices.at/api/rwm-products/products-ui-services/rest/documents?blz=39000&bankstelle=0&kategorie=HPGIRO&detailProduktId=13468&detailProduktVersion=7&dokumentArt=PREISBLATT, Header Authorization: Bearer <Token> und Content-Type: application/json). Dasselbe Blatt: „Eingeräumte Kontoüberziehung (Überziehungsrahmen) Sollzinssatz und Überschreitungszinssatz gesondert zu vereinbaren (mittels Kreditvertrag)“, Überschreitung ohne Rahmen „13,583 %“ p. a. Dazu der Bankenrechner der Arbeiterkammer, Eintrag Raiffeisen Landesbank Kärnten, Smart Konto: „Habenzinsen: 0,000 % Art des Zinssatzes: fix“, Stand 22.10.2026 (bank-gemeldet, gleicher Wert)."
          },
          "keinDispoAbStart": {
            "url": "https://www.raiffeisen.at/ktn/rlb/de/privatkunden/konto/girokonto.html",
            "stand": "02.12.2026",
            "hinweis": "Raiffeisen Landesbank Kärnten, Girokonto-FAQ: „Wie viel Sie mit Ihrem Girokonto ins Minus können, hängt von Ihrem Kontorahmen ab … Kontaktieren Sie Ihre:n Berater:in bezüglich eines möglichen Kontorahmens.“ Rahmen also nur auf Vereinbarung. Mittlere Sicherheit. Preisblatt „Smart Gehaltekonto“ der Bank (02.12.2026): „Eingeräumte Kontoüberziehung (Überziehungsrahmen) … gesondert zu vereinbaren (mittels Kreditvertrag)“. Ein Minus ist über einen Kontorahmen möglich und wird von der Bank nicht ausgeschlossen. Grün (Elias VG20-01, 01.12.2026, und DR33-02, 22.12.2026; LG3e): Ab Start wird kein Rahmen eingeräumt, ein Dispo nur auf Antrag oder ein Zins für ein ungeplantes Minus allein macht nicht gelb, wie bei Trade Republic."
          },
          "karteOhneKredit": {
            "url": "https://www.bankenrechner.at/girokontoDetail?idgirokonto=182566&idbank=10695&opt_ueberziehen=-1&opt_nutzer=280&opt_kreditkarte_erw=-1&action=giroDetailSubmit",
            "stand": "02.12.2026",
            "hinweis": "Bankenrechner: „Kosten der Debitkarte (Bankomatkarte) pro Jahr: € 0,00“, „Keine Kreditkarte enthalten“."
          },
          "kontofuehrung": {
            "url": "https://www.bankenrechner.at/girokontoDetail?idgirokonto=182566&idbank=10695&opt_ueberziehen=-1&opt_nutzer=280&opt_kreditkarte_erw=-1&action=giroDetailSubmit",
            "stand": "02.12.2026",
            "hinweis": "Bankenrechner: „Kontoführungsgebühr / Quartal (ohne Überziehung): € 23,97“, Stand 22.10.2026."
          },
          "debitkarte": {
            "url": "https://www.bankenrechner.at/girokontoDetail?idgirokonto=182566&idbank=10695&opt_ueberziehen=-1&opt_nutzer=280&opt_kreditkarte_erw=-1&action=giroDetailSubmit",
            "stand": "02.12.2026",
            "hinweis": "Bankenrechner: Debitkarte pro Jahr € 0,00."
          },
          "applePay": {
            "url": "https://www.raiffeisen.at/ktn/rlb/de/privatkunden/karte/debitkarte.html",
            "stand": "02.12.2026",
            "hinweis": "Raiffeisen Landesbank Kärnten, Seite Debitkarte: „Digitalisieren Sie dafür Ihre neue Raiffeisen Debitkarte in Google Pay™, RaiPay oder Apple Pay.“; „Apple Pay: … Aktivieren Sie Ihre Raiffeisen Debit‑ oder Kreditkarte …“; „Google Pay™: … Verknüpfen Sie Ihre Raiffeisen Debit‑ oder Kreditkarte …“."
          },
          "abhebungen": {
            "url": "https://www.raiffeisen.at/ktn/rlb/de/privatkunden/konto/girokonto.html",
            "stand": "02.12.2026",
            "hinweis": "Raiffeisen Landesbank Kärnten und Revisionsverband eGen, Preisblatt „Smart Gehaltekonto“ (Datum 02.12.2026): „Bargeldbehebung am Raiffeisen Geldausgabeautomat 0,00“, „am Geldausgabeautomat eigene Bank 0,00“, „am Fremd-Geldautomat 0,00“ (Abschnitt SEPA-Raum), „am Schalter 4,50“. Gleiche Werte in der Entgeltinformation „Smart Gehaltekonto“ (Datum 02.12.2026). Keine Mengengrenze im Blatt genannt. Dokument über den Preisblatt-/Entgeltinformation-Download der Seite (technisch https://rwm.prd.pi.r-itservices.at/api/rwm-products/products-ui-services/rest/documents?blz=39000&bankstelle=0&kategorie=HPGIRO&detailProduktId=13468&detailProduktVersion=7&dokumentArt=PREISBLATT)."
          },
          "bargeldEinzahlen": {
            "url": "https://www.raiffeisen.at/ktn/rlb/de/privatkunden/konto/girokonto.html",
            "stand": "02.12.2026",
            "hinweis": "Entgeltinformation „Smart Gehaltekonto“ (Datum 02.12.2026): „Bargeldeinzahlung am Selbstbedienungs-Gerät EUR 0,00“, „am Schalter EUR 4,50“. Preisblatt: „Bargeldeinzahlung am Selbstbedienungs-Gerät 0,00“, „am Schalter 4,50“."
          },
          "auslandAbheben": {
            "url": "https://www.raiffeisen.at/ktn/rlb/de/privatkunden/konto/girokonto.html",
            "stand": "02.12.2026",
            "hinweis": "Raiffeisen Landesbank Kärnten und Revisionsverband eGen, Preisblatt „Smart Gehaltekonto“ (Datum 02.12.2026), Abschnitt SEPA-Raum: „Bargeldbehebung am Fremd-Geldausgabeautomat 0,00“; Entgelt für Behebung außerhalb der Währungsunion gesondert (siehe auslandFremdAbheben). Fremde Betreiber können eigene Entgelte verlangen, im Blatt nicht geregelt."
          },
          "auslandFremdAbheben": {
            "url": "https://www.raiffeisen.at/ktn/rlb/de/privatkunden/konto/girokonto.html",
            "stand": "02.12.2026",
            "hinweis": "Raiffeisen Landesbank Kärnten und Revisionsverband eGen, Preisblatt „Smart Gehaltekonto“ (Datum 02.12.2026), Abschnitt Karten: „Bargeldbehebung am Geldausgabeautomat außerhalb EWU 1,82 + 0,75%“."
          },
          "auslandFremdZahlen": {
            "url": "https://www.raiffeisen.at/ktn/rlb/de/privatkunden/konto/girokonto.html",
            "stand": "02.12.2026",
            "hinweis": "Raiffeisen Landesbank Kärnten und Revisionsverband eGen, Preisblatt „Smart Gehaltekonto“ (Datum 02.12.2026), Abschnitt Karten: „Zahlung mit Debitkarte außerhalb EWU 1,09 + 0,75%“; „Zahlung mit Debitkarte 0,00“ im SEPA-Raum."
          },
          "sepaKostenlos": {
            "url": "https://www.raiffeisen.at/ktn/rlb/de/privatkunden/konto/girokonto.html",
            "stand": "02.12.2026",
            "hinweis": "Entgeltinformation „Smart Gehaltekonto“ (Datum 02.12.2026): „Überweisung elektronisch EUR 0,00“; Preisblatt: „Überweisung elektronisch 0,00“, „Dauerauftrag 0,00“, „Internetbanking Mein ELBA Basis 0,00“. Eilüberweisung elektronisch 14,22 € ist eine andere Leistung."
          },
          "kundenservice": {
            "url": "https://www.raiffeisen.at/ktn/rlb/de/meine-bank/kundenservice.html",
            "stand": "02.12.2026",
            "hinweis": "Raiffeisen Landesbank Kärnten, Seite Kund:innenservice: „Unsere Raiffeisenberater:innen helfen Ihnen gerne persönlich oder telefonisch.“; „Mein ELBA-Hotline … telefonisch oder per Kontaktformular erreichbar, Tel. 0599 39000 992, Montag bis Freitag 07:30 – 21:00 Uhr, Samstag 09:00 – 17:00 Uhr“; Zentrale +43 463 993 00. Kein Chat genannt. Die Hotline ist der technische Support für Mein ELBA."
          },
          "appIos": {
            "url": "https://apps.apple.com/at/app/mein-elba-app/id1370298530",
            "stand": "02.12.2026",
            "hinweis": "Apple App Store (iTunes-Suche AT, abgerufen 02.12.2026), „Mein ELBA-App“ (Raiffeisen e-force GmbH): Durchschnittsbewertung 4,180 aus 23041 Bewertungen, gerundet 4,2. Die App ist die gemeinsame Raiffeisen-Banking-App; die RLB-Seite nennt „Mein ELBA App“ als Banking-App zum Konto."
          },
          "kontowechsel": {
            "url": "https://www.raiffeisen.at/ktn/rlb/de/privatkunden/konto/konto-wechseln.html",
            "stand": "02.12.2026",
            "hinweis": "Raiffeisen Landesbank Kärnten, Seite Kontowechsel: „Nutzen Sie unseren kostenlosen Kontoumzugsservice und lehnen Sie sich zurück. Wir erledigen alles für Sie.“; „Wenn Sie es lieber persönlich haben, kümmern sich unsere Raiffeisenberater:innen ebenfalls gerne und kostenlos um den Wechsel Ihres Kontos.“"
          },
          "ident": {
            "url": "https://www.raiffeisen.at/ktn/rlb/de/privatkunden/konto/girokonto.html",
            "stand": "02.12.2026",
            "hinweis": "Raiffeisen Landesbank Kärnten, Seite Girokonto: „Raiffeisen Girokonto eröffnen - in 10 Minuten“; „Alles was Sie dazu benötigen: Einen gültigen Lichtbildausweis, Internetzugang sowie 10 Minuten Zeit!“; „Starten Sie die digitale Kontoeröffnung … Online eröffnen“; FAQ: „Oder aber Ihr Konto ganz bequem jederzeit online eröffnen.“ Das genaue Legitimationsverfahren (Video-Ident, ID Austria) nennt die Seite nicht; der Online-Abschluss-Link für das Smart Gehaltekonto (online.raiffeisen.at/e2e-onlinekonto-ui) verlangt eine Sitzung (HTTP 401) und wurde nicht weiter gelesen."
          }
        },
        "finanzPunkte": {
          "kontofuehrung": 0,
          "bankkarte": 10,
          "girocard": 0,
          "debitkarte": 5,
          "abheben": 2.5,
          "einzahlen": 3,
          "mobilesBezahlen": 8,
          "sepa": 10,
          "support": 5,
          "kontowechsel": 2,
          "app": 2,
          "ident": 2,
          "ohneBedingung": 0,
          "ausland": 4,
          "abzug": 0
        }
      },
      {
        "id": "revolut-standard-at",
        "name": "Revolut",
        "produkt": "Standard",
        "domain": "revolut.com",
        "haus": "revolut",
        "werte": {
          "zinsfreiAbStart": "gut",
          "keinDispoAbStart": "gut",
          "karteOhneKredit": "gut",
          "kontofuehrung": "0 €",
          "debitkarte": "Mastercard oder Visa, 0 €",
          "applePay": true,
          "abhebungen": "Bis 5 Behebungen oder 200 € im Monat kostenlos, danach 2 % (mind. 1 €)",
          "bargeldEinzahlen": "nicht möglich",
          "auslandAbheben": "0 € bis 5 Behebungen bzw. 200 € im Monat, danach 2 % (mind. 1 €)",
          "auslandFremdAbheben": "0 € bis 5 Behebungen bzw. 200 € im Monat, danach 2 % (mind. 1 €); Umtausch Mo bis Fr 0 % bis 1.000 € im Monat, Wochenende und darüber 1 %",
          "auslandFremdZahlen": "Umtausch Mo bis Fr 0 % bis 1.000 € im Monat, Wochenende und darüber 1 %",
          "sepaKostenlos": true,
          "kundenservice": "Chat",
          "appIos": "4,9 / 5"
        },
        "quellen": {
          "zinsfreiAbStart": {
            "url": "https://cdn.revolut.com/terms_and_conditions/pdf/gesch_ftsbedingungen_f_r_privatkunden_81b0d2c4_3.6.0_1751611716_de.pdf",
            "stand": "02.12.2026",
            "hinweis": "Revolut Bank UAB, Geschäftsbedingungen für Privatkunden, Fassung Österreich Version 3.6.0 (gilt ab 05.09.2025; Zuordnung zur AT-Seite revolut.com/de-AT/legal/terms/ laut Web-Archiv-Schnappschuss vom 17.10.2025, die Seite selbst ist für Server gesperrt, HTTP 403): „Auf die Einlagen auf deinem Girokonto zahlen wir keine Zinsen. Du kannst Zinsen verdienen, indem du dein Geld in eines unserer Zinsprodukte einzahlst, die wir von Zeit zu Zeit anbieten können.“ Die Zinsprodukte sind freiwillig und getrennt vom Girokonto."
          },
          "keinDispoAbStart": {
            "url": "https://cdn.revolut.com/terms_and_conditions/pdf/gesch_ftsbedingungen_f_r_privatkunden_81b0d2c4_3.6.0_1751611716_de.pdf",
            "stand": "02.12.2026",
            "hinweis": "Revolut Bank UAB, Geschäftsbedingungen für Privatkunden, Fassung Österreich Version 3.6.0 (gilt ab 05.09.2025; Zuordnung zur AT-Seite revolut.com/de-AT/legal/terms/ laut Web-Archiv-Schnappschuss vom 17.10.2025, die Seite selbst ist für Server gesperrt, HTTP 403): „Sie können kein Geld von Ihrem Konto ausleihen, es sei denn, Sie nutzen eines unserer Kreditprodukte. Ihr Konto verfügt über keine Überziehungsmöglichkeit.“ Dasselbe sagt die Entgeltinformation der Zweigniederlassung Deutschland: „Eingeräumte Kontoüberziehung Nicht verfügbar“."
          },
          "karteOhneKredit": {
            "url": "https://cdn.revolut.com/terms_and_conditions/pdf/fee_information_document_c829a8bb_1.4.0_1750685978_en.pdf",
            "stand": "02.12.2026",
            "hinweis": "Revolut Bank UAB, Fee Information Document (Revolut Current Account), Fassung Österreich Version 1.4.0, gilt ab 24.06.2025 (verlinkt auf die AT-Seite revolut.com/en-AT/legal/fee-information-document/, für Server gesperrt; neuere AT-Version nicht auffindbar): „Providing a debit card €0“ und „Providing a credit card Not available“. Die Karte ist eine Debitkarte ohne Kreditrahmen."
          },
          "kontofuehrung": {
            "url": "https://cdn.revolut.com/terms_and_conditions/pdf/fee_information_document_c829a8bb_1.4.0_1750685978_en.pdf",
            "stand": "02.12.2026",
            "hinweis": "Revolut Bank UAB, Fee Information Document (Revolut Current Account), Fassung Österreich Version 1.4.0, gilt ab 24.06.2025 (verlinkt auf die AT-Seite revolut.com/en-AT/legal/fee-information-document/, für Server gesperrt; neuere AT-Version nicht auffindbar): „Standard Account Monthly payments: Free“, „Maintaining the account Free“. Dazu „Persönliche Gebühren (Standard)“, Fassung Österreich Version 1.4.1 (gilt ab 09.07.2026): „Abonnement Abonnementgebühr Kostenlos.“"
          },
          "debitkarte": {
            "url": "https://cdn.revolut.com/terms_and_conditions/pdf/fee_information_document_c829a8bb_1.4.0_1750685978_en.pdf",
            "stand": "02.12.2026",
            "hinweis": "Revolut Bank UAB, Fee Information Document (Revolut Current Account), Fassung Österreich Version 1.4.0, gilt ab 24.06.2025 (verlinkt auf die AT-Seite revolut.com/en-AT/legal/fee-information-document/, für Server gesperrt; neuere AT-Version nicht auffindbar): „Providing a debit card €0“, „Providing one debit card per account“. Persönliche Gebühren (Standard), Fassung Österreich: „Kostenlos (es fällt jedoch eine Liefergebühr an …)“ für die erste physische Karte; virtuelle Karten kostenlos."
          },
          "applePay": {
            "url": "https://cdn.revolut.com/terms_and_conditions/pdf/gesch_ftsbedingungen_f_r_privatkunden_81b0d2c4_3.6.0_1751611716_de.pdf",
            "stand": "02.12.2026",
            "hinweis": "Revolut Bank UAB, Geschäftsbedingungen für Privatkunden, Fassung der Seite revolut.com/de-AT/legal/terms/ (Datei 81b0d2c4, Version 3.6.0, gilt ab 05.09.2025, laut Web-Archiv-Schnappschuss der AT-Seite vom 17.10.2025; Fassung Österreich, spätere AT-Fassung nicht lesbar): „Wenn wir zum Beispiel über Revolut-Kartenzahlungen sprechen, meinen wir Zahlungen mit einer physischen Karte, aber auch mit einer virtuellen Karte oder einer Karte, die Apple Pay oder Google Pay hinzugefügt wird.“ Nennt beide."
          },
          "abhebungen": {
            "url": "https://cdn.revolut.com/terms_and_conditions/pdf/pers_nliche_geb_hren_standard_73e796d2_1.4.1_1778143842_de.pdf",
            "stand": "02.12.2026",
            "hinweis": "Revolut Bank UAB, Persönliche Gebühren (Standard), Österreich-Fassung (PDF der Seite revolut.com/de-AT/legal/standard-fees/, verlinkt auf en-AT/de-AT-Seiten), Version 1.4.1 vom 07.05.2026, gilt ab 09.07.2026 (Version 1.5.0 ab 19.12.2026, https://cdn.revolut.com/terms_and_conditions/pdf/pers_nliche_geb_hren_standard_73e796d2_1.5.0_1791974897_de.pdf, hat dieselben Abhebungs- und Umtauschregeln). Fassung Österreich. Fundstelle Abschnitt Ausgaben, Abhebungen: „Kostenlose Bargeldabhebungen bis zu 5 Abhebungen oder 200 € pro laufendem Monat (je nachdem, was zuerst eintritt), danach fällt eine Gebühr an. Diese Gebühr beträgt 2 % des abgehobenen Betrags bei einer Mindestgebühr von 1 € pro Abhebung.“ Standard-Abo, also Mengengrenze und Betragsgrenze, nicht unbegrenzt; nach Grenze Entgelt je Behebung. Kostenlos mit Mengengrenze. Entgelte fremder Geldautomatenbetreiber nicht geregelt (nicht belegt). Gleiche Zahl im FID: „Standard Account: Up to 5 free ATM withdrawals or the first €200 fee free per rolling month, 2% fee after that, at a €1 minimum fee per withdrawal“ (https://cdn.revolut.com/terms_and_conditions/pdf/fee_information_document_c829a8bb_1.4.0_1750685978_en.pdf, Revolut Current Account FID 1.4.0, gilt ab 24.06.2025, verlinkt auf en-AT)."
          },
          "bargeldEinzahlen": {
            "url": "https://cdn.revolut.com/terms_and_conditions/pdf/fee_information_document_c829a8bb_1.4.0_1750685978_en.pdf",
            "stand": "02.12.2026",
            "hinweis": "Revolut Bank UAB, Fee Information Document (Revolut Current Account), Version 1.4.0, gilt ab 24.06.2025, verlinkt auf en-AT-Seiten (Fassung Österreich; neuere Version für AT nicht auffindbar, Seite revolut.com/en-AT/legal/fee-information-document/ gesperrt): „Cash deposit Not available“. Auch die Gebührenseite der AT-Fassung kennt nur Geld einzahlen per Karte oder Banküberweisung, keine Bareinzahlung."
          },
          "auslandAbheben": {
            "url": "https://cdn.revolut.com/terms_and_conditions/pdf/pers_nliche_geb_hren_standard_73e796d2_1.4.1_1778143842_de.pdf",
            "stand": "02.12.2026",
            "hinweis": "Revolut Bank UAB, Persönliche Gebühren (Standard), Österreich-Fassung (PDF der Seite revolut.com/de-AT/legal/standard-fees/, verlinkt auf en-AT/de-AT-Seiten), Version 1.4.1 vom 07.05.2026, gilt ab 09.07.2026 (Version 1.5.0 ab 19.12.2026, https://cdn.revolut.com/terms_and_conditions/pdf/pers_nliche_geb_hren_standard_73e796d2_1.5.0_1791974897_de.pdf, hat dieselben Abhebungs- und Umtauschregeln). Fassung Österreich. Das Dokument unterscheidet nicht nach Euro-Ausland oder Inland, es gilt eine Regel für alle Geldautomaten: „Kostenlose Bargeldabhebungen bis zu 5 Abhebungen oder 200 € pro laufendem Monat (je nachdem, was zuerst eintritt), danach fällt eine Gebühr an. Diese Gebühr beträgt 2 % des abgehobenen Betrags bei einer Mindestgebühr von 1 € pro Abhebung.“ Kein Entgelt nur bis zur Grenze, danach 2 % (min. 1 €), daher nicht „genau 0 €“, ausland-Teil 0. Entgelte fremder Betreiber nicht geregelt."
          },
          "auslandFremdAbheben": {
            "url": "https://cdn.revolut.com/terms_and_conditions/pdf/pers_nliche_geb_hren_standard_73e796d2_1.4.1_1778143842_de.pdf",
            "stand": "02.12.2026",
            "hinweis": "Revolut Bank UAB, Persönliche Gebühren (Standard), Österreich-Fassung (PDF der Seite revolut.com/de-AT/legal/standard-fees/, verlinkt auf en-AT/de-AT-Seiten), Version 1.4.1 vom 07.05.2026, gilt ab 09.07.2026 (Version 1.5.0 ab 19.12.2026, https://cdn.revolut.com/terms_and_conditions/pdf/pers_nliche_geb_hren_standard_73e796d2_1.5.0_1791974897_de.pdf, hat dieselben Abhebungs- und Umtauschregeln). Fassung Österreich. Bargeldgebühr wie im Euroraum (5 Abhebungen oder 200 € im Monat frei, danach 2 %, min. 1 €): „Kostenlose Bargeldabhebungen bis zu 5 Abhebungen oder 200 € pro laufendem Monat (je nachdem, was zuerst eintritt), danach fällt eine Gebühr an. Diese Gebühr beträgt 2 % des abgehobenen Betrags bei einer Mindestgebühr von 1 € pro Abhebung.“ Dazu Währungsumtausch (Revolut-Kurs): „Wenn du an Wochentagen (zwischen 18 Uhr New Yorker Zeit am Sonntag und 17 Uhr New Yorker Zeit am Freitag) innerhalb deines Abo-Limits Währungen umtauschst, fallen keine Umtauschgebühren an. Wenn du am Wochenende (zwischen 17 Uhr New Yorker Zeit am Freitag und 18 Uhr New Yorker Zeit am Sonntag) umtauschst, fällt eine Gebühr von 1 % an.“ Limit: „Standard: Wechsellimit von 1.000 EUR pro Monat. Für zusätzliche Währungsumrechnungen wird eine Gebühr für faire Nutzung von 1 % erhoben.“ Karte: „… wenn du einen Kartenkauf tätigst, der einen Umtausch in Echtzeit erfordert …“, „Egal, ob der Umtausch in der App, durch eine Überweisung oder im Rahmen einer Zahlung stattfindet, gelten die gleichen Wechselkurse.“ Entgelt daher nur unter Bedingungen 0, nicht „genau 0“, ausland-Teil 0."
          },
          "auslandFremdZahlen": {
            "url": "https://cdn.revolut.com/terms_and_conditions/pdf/pers_nliche_geb_hren_standard_73e796d2_1.4.1_1778143842_de.pdf",
            "stand": "02.12.2026",
            "hinweis": "Revolut Bank UAB, Persönliche Gebühren (Standard), Österreich-Fassung (PDF der Seite revolut.com/de-AT/legal/standard-fees/, verlinkt auf en-AT/de-AT-Seiten), Version 1.4.1 vom 07.05.2026, gilt ab 09.07.2026 (Version 1.5.0 ab 19.12.2026, https://cdn.revolut.com/terms_and_conditions/pdf/pers_nliche_geb_hren_standard_73e796d2_1.5.0_1791974897_de.pdf, hat dieselben Abhebungs- und Umtauschregeln). Fassung Österreich. Kartenzahlung in Fremdwährung (Umtausch zum Revolut-Kurs): „Wenn du an Wochentagen (zwischen 18 Uhr New Yorker Zeit am Sonntag und 17 Uhr New Yorker Zeit am Freitag) innerhalb deines Abo-Limits Währungen umtauschst, fallen keine Umtauschgebühren an. Wenn du am Wochenende (zwischen 17 Uhr New Yorker Zeit am Freitag und 18 Uhr New Yorker Zeit am Sonntag) umtauschst, fällt eine Gebühr von 1 % an.“ Limit: „Standard: Wechsellimit von 1.000 EUR pro Monat. Für zusätzliche Währungsumrechnungen wird eine Gebühr für faire Nutzung von 1 % erhoben.“ Karte: „… wenn du einen Kartenkauf tätigst, der einen Umtausch in Echtzeit erfordert …“, „Egal, ob der Umtausch in der App, durch eine Überweisung oder im Rahmen einer Zahlung stattfindet, gelten die gleichen Wechselkurse.“ Also 0 % nur Mo bis Fr (New Yorker Zeit) und innerhalb des Wechsellimits 1.000 € im Monat; am Wochenende 1 %, über dem Limit 1 %. Nicht „genau 0 %“, ausland-Teil 0."
          },
          "sepaKostenlos": {
            "url": "https://cdn.revolut.com/terms_and_conditions/pdf/pers_nliche_geb_hren_standard_73e796d2_1.4.1_1778143842_de.pdf",
            "stand": "02.12.2026",
            "hinweis": "Revolut Bank UAB, Persönliche Gebühren (Standard), Österreich-Fassung (PDF der Seite revolut.com/de-AT/legal/standard-fees/, verlinkt auf en-AT/de-AT-Seiten), Version 1.4.1 vom 07.05.2026, gilt ab 09.07.2026 (Version 1.5.0 ab 19.12.2026, https://cdn.revolut.com/terms_and_conditions/pdf/pers_nliche_geb_hren_standard_73e796d2_1.5.0_1791974897_de.pdf, hat dieselben Abhebungs- und Umtauschregeln). Fassung Österreich. Fundstelle Senden: „Lokale Zahlungen Kostenlos. Das gilt für Zahlungen in deiner Basiswährung, die an ein Konto in deinem Land gesendet werden.“ und „Zahlungen innerhalb des europäischen Zahlungsraums Kostenlos. Das gilt für Zahlungen in Euro, die an ein Konto außerhalb deines Landes, aber innerhalb des europäischen Zahlungsraums (bekannt als „SEPA-Raum“) gesendet werden.“ FID (Fassung Österreich, 1.4.0): „SEPA credit transfer €0“ (https://cdn.revolut.com/terms_and_conditions/pdf/fee_information_document_c829a8bb_1.4.0_1750685978_en.pdf)."
          },
          "kundenservice": {
            "url": "https://cdn.revolut.com/terms_and_conditions/pdf/gesch_ftsbedingungen_f_r_privatkunden_81b0d2c4_3.6.0_1751611716_de.pdf",
            "stand": "02.12.2026",
            "hinweis": "Revolut Bank UAB, Geschäftsbedingungen für Privatkunden, AT-Fassung Version 3.6.0 (gilt ab 05.09.2025; Fassung Österreich laut Archiv-Schnappschuss, spätere AT-Fassung nicht lesbar): „Der In-App-Chat ist unser Kundenservice-Tool“. Telefon nur automatisch: „+370 5 214 3608 … Dies ist eine automatisierte Telefonleitung, die dich nicht mit einem oder einer menschlichen Mitarbeiter*in verbinden kann. Sie kann nur dazu verwendet werden, deine Revolut Karte zu sperren oder allgemeine automatische Antworten zu geben.“ Daher nur Chat."
          },
          "appIos": {
            "url": "https://apps.apple.com/at/app/revolut-mehr-als-eine-bank/id932493382",
            "stand": "02.12.2026",
            "hinweis": "App Store Österreich, „Revolut — Mehr als eine Bank“ (Anbieter Revolut Ltd), iTunes-Lookup mit country=at am 02.12.2026: averageUserRating 4,8731 bei 29.213 Bewertungen, gerundet 4,9 / 5. Die App ist die Bank-App für das Konto, keine Trading-App."
          },
          "kontowechsel": {
            "url": "https://help.revolut.com/de-AT/help/more/legal-topics/which-revolut-companies-provide-me-with-services/",
            "stand": "02.12.2026",
            "hinweis": "Revolut Hilfe Österreich, „Welche Revolut Unternehmen bieten mir Dienstleistungen an?“ (live für Server gesperrt, gelesen im Web-Archiv-Schnappschuss vom 17.09.2026, Fassung Österreich): „Die österreichische Zweigniederlassung der Revolut Bank UAB bietet: Standard-, Plus-, Premium-, Metal- und Ultra-Abos, Aktionen, Konten Kids & Teens, Tagesgeld, Kontowechselservice …“. Ablauf und Bedingungen für Österreich nicht gelesen; die ausführliche Kontowechselhilfe (cdn.revolut.com kontowechsel_1fb91c5a) gilt laut Wortlaut nur für Wechsel „von einer anderen deutschen Bank“ zur deutschen Zweigniederlassung (Zweigniederlassung Deutschland, AT-Fassung nicht lesbar)."
          },
          "ident": {
            "url": "https://help.revolut.com/de-AT/help/profile-and-plan/getting-started-with-revolut/",
            "stand": "02.12.2026",
            "hinweis": "Revolut Hilfe Österreich, „Erste Schritte bei Revolut“ (live für Server gesperrt, gelesen im Web-Archiv-Schnappschuss vom 20.02.2026, Fassung Österreich): „Um ein Revolut Konto zu eröffnen und zu nutzen, musst du die folgenden Informationen angeben: … Ein gültiges, von der Regierung ausgestelltes Dokument zur Identitätsverifizierung, Ein Selfie für die Kontosicherheit“. Eröffnung vollständig in der App (Registrieren, Dokument, Selfie), keine Filiale."
          }
        },
        "finanzPunkte": {
          "kontofuehrung": 15,
          "bankkarte": 10,
          "girocard": 0,
          "debitkarte": 5,
          "abheben": 2.5,
          "einzahlen": 0,
          "mobilesBezahlen": 8,
          "sepa": 10,
          "support": 2.5,
          "kontowechsel": 2,
          "app": 2,
          "ident": 2,
          "ohneBedingung": 4,
          "ausland": 0,
          "abzug": 0
        }
      },
      {
        "id": "bunq-free-at",
        "name": "bunq",
        "produkt": "Free",
        "domain": "bunq.com",
        "haus": "bunq",
        "werte": {
          "zinsfreiAbStart": "gut",
          "keinDispoAbStart": "gut",
          "karteOhneKredit": "gut",
          "kontofuehrung": "0 €",
          "debitkarte": "Digitale Debitkarte, 0 €",
          "applePay": true,
          "abhebungen": "Jede Behebung 2,99 € (nur digitale Karte, Behebung per Apple Pay/Google Pay am Geldautomaten)",
          "bargeldEinzahlen": "nicht möglich (Tarif Free)",
          "auslandAbheben": "2,99 €",
          "auslandFremdAbheben": "2,99 € + 0,5 %",
          "auslandFremdZahlen": "0,5 % (danach 1,5 %)",
          "sepaKostenlos": true,
          "kundenservice": "Chat",
          "appIos": "4,6 / 5"
        },
        "quellen": {
          "zinsfreiAbStart": {
            "url": "https://help.bunq.com/ (Mail-Antwort)",
            "stand": "25.11.2026 (gelesen 02.12.2026)",
            "hinweis": "bunq support, Mail vom 25.11.2026: „Nein, Guthaben auf dem regulären Bankkonto wird nicht automatisch verzinst. Zinsen gibt es ausschließlich auf einem separaten Sparkonto (Savings Account), das der Kunde selbst eröffnen muss.“ (Mail bunq support an finanzmuslim.com vom 25.11.2026 (Vault ~/rebrand/data/vergleiche/belege/bunq/2026-11-25-7094dc9f.txt), am 02.12.2026 gelesen)"
          },
          "keinDispoAbStart": {
            "url": "https://static.bunq.com/website/documents/bunq-information-sheet-fee-information-personal-de.pdf",
            "stand": "02.12.2026",
            "hinweis": "bunq B.V., Entgeltinformation Free Personal, Datum 16/11/2026: „Eingeräumte Kontoüberziehung Dienst nicht verfügbar“, „Geduldete Kontoüberziehung Dienst nicht verfügbar“. Dazu AGB V30 (16/12/2025): „bieten wir keine Dispokredite oder generelle Kredite.“ (https://static.bunq.com/framer/documents/Terms-Conditions-Personal-Account-DE.pdf)"
          },
          "karteOhneKredit": {
            "url": "https://static.bunq.com/framer/documents/Terms-Conditions-Personal-Account-DE.pdf",
            "stand": "02.12.2026",
            "hinweis": "bunq Privatkonto AGB V30: „Um deine Karte sicher zu halten, bieten wir keine Dispokredite oder generelle Kredite.“ Dazu bunq-Mail 25.11.2026: Die einzige Kreditoption sei ein optionales Kreditlimit auf der bunq Credit Card, „das nicht automatisch eingeräumt wird“ (Warteliste). Die Debitkarte hat keinen Kreditrahmen."
          },
          "kontofuehrung": {
            "url": "https://static.bunq.com/website/documents/bunq-information-sheet-fee-information-personal-de.pdf",
            "stand": "02.12.2026",
            "hinweis": "bunq B.V., Entgeltinformation, Datum 16/11/2026: „Kontoführung [bunq Free Personal] 0 € pro Monat“"
          },
          "debitkarte": {
            "url": "https://static.bunq.com/website/documents/bunq-information-sheet-fee-information-personal-de.pdf",
            "stand": "02.12.2026",
            "hinweis": "bunq B.V., Entgeltinformation [bunq Free Personal], Datum 16/11/2026: „Ausgabe einer Debitkarte Digitale Karte: Im Dienstleistungspaket enthalten (1 Karte inklusive) … Physische Karte: Dienst nicht verfügbar“. Karte ist im Paket enthalten, kein Einzelentgelt. Bei Free gibt es nur die digitale Karte (physische Karte „Dienst nicht verfügbar“)."
          },
          "applePay": {
            "url": "https://static.bunq.com/website/documents/bunq-information-sheet-pricing-de-de.pdf",
            "stand": "02.12.2026",
            "hinweis": "bunq Entgeltinformationen Privatkunden und Geschäftskunden (Preisübersicht), Datum 16/11/2026, Zeile Karten: „Apple Pay, Google Pay, FitBit Pay kostenlos“ (Spalten bunq Elite, Pro, Core, Free). Beide Wallets genannt."
          },
          "abhebungen": {
            "url": "https://static.bunq.com/website/documents/bunq-information-sheet-fee-information-personal-de.pdf",
            "stand": "02.12.2026",
            "hinweis": "bunq B.V., Entgeltinformation [bunq Free Personal], Datum 16/11/2026, ergänzt durch bunq Entgeltinformationen Privatkunden und Geschäftskunden (Preisübersicht), Datum 16/11/2026. „Bargeldauszahlung je 2,99 €“, „Bargeldauszahlung mit der Debitkarte am Geldautomaten je 2,99 €“. bunq-Seite Geldautomaten: „On Free, international and local withdrawals at Apple Pay and Google Pay ATMs cost €2.99 per transaction.“ Keine kostenlose Behebung."
          },
          "bargeldEinzahlen": {
            "url": "https://static.bunq.com/website/documents/bunq-information-sheet-fee-information-personal-de.pdf",
            "stand": "02.12.2026",
            "hinweis": "bunq B.V., Entgeltinformation [bunq Free Personal], Datum 16/11/2026 und Preisübersicht https://static.bunq.com/website/documents/bunq-information-sheet-pricing-de-de.pdf. Entgeltinformation: „Bargeldeinzahlung Nicht im Dienstleistungspaket enthalten“; Preisübersicht, Zeile Bargeldeinzahlungen: „N/A“ für bunq Free; Hilfeartikel Barzahlen/viacash: Nutzung nur mit „bunq Core, Pro, or Elite plan“."
          },
          "auslandAbheben": {
            "url": "https://static.bunq.com/website/documents/bunq-information-sheet-fee-information-personal-de.pdf",
            "stand": "02.12.2026",
            "hinweis": "Entgeltinformation Free: „Bargeldauszahlung mit der Debitkarte am Geldautomaten je 2,99 €“; Preisübersicht Fußnote 8: dasselbe gelte für Abhebungen in anderen Währungen, wenn die Kontowährung gleich der abgehobenen Währung ist. Das Entgelt von bunq ist das der Euro-Behebung, fremde Betreiber nicht berücksichtigt."
          },
          "auslandFremdAbheben": {
            "url": "https://static.bunq.com/website/documents/bunq-information-sheet-fee-information-personal-de.pdf",
            "stand": "02.12.2026",
            "hinweis": "Entgeltinformation Free: „Bargeldauszahlung mit der Debitkarte an fremden Geldautomaten in Fremdwährung je 2,99 € + 0,5 % Schutz vor Wechselkursschwankungen“."
          },
          "auslandFremdZahlen": {
            "url": "https://static.bunq.com/website/documents/bunq-information-sheet-fee-information-personal-de.pdf",
            "stand": "02.12.2026",
            "hinweis": "Entgeltinformation Free: „Einsatz der Debitkarte zum Bezahlen in Fremdwährung Die ersten 1.000 € pro Jahr: 0,5 % Schutz vor Wechselkursschwankungen; danach beträgt das Entgelt 1,5 %“."
          },
          "sepaKostenlos": {
            "url": "https://static.bunq.com/website/documents/bunq-information-sheet-fee-information-personal-de.pdf",
            "stand": "02.12.2026",
            "hinweis": "bunq B.V., Entgeltinformation [bunq Free Personal], Datum 16/11/2026: „Überweisung Echtzeitüberweisung: Im Dienstleistungspaket enthalten“, „Dauerauftrag Im Dienstleistungspaket enthalten“, „Lastschrift Im Dienstleistungspaket enthalten“. Preisübersicht Zeile „Echtzeit-Überweisung … kostenlos“. Die 0,70 € der Preisübersicht (Tabelle Transaktionsgebühren) gelten laut deren Fußnote 9 für Fremdwährungskonten, nicht für das Euro-Konto."
          },
          "kundenservice": {
            "url": "https://static.bunq.com/website/documents/bunq-information-sheet-pricing-de-de.pdf",
            "stand": "02.12.2026",
            "hinweis": "Preisübersicht: „24/7 SOS-Hotline für schnellen Support … N/A“ für bunq Free, „SOS Support-Chat kostenlos“, „24/7 Online-Support kostenlos“. Entgeltinformation Free: „24/7-Online-Support und SOS-Support-Chat“ im Paket, keine Hotline. Nur Chat. Weiterer Beleg https://help.bunq.com/de-de/articles/how-do-i-contact-support."
          },
          "appIos": {
            "url": "https://apps.apple.com/at/app/bunq/id1021178150",
            "stand": "02.12.2026",
            "hinweis": "Apple App Store Österreich, bunq (id1021178150), abgerufen 02.12.2026: Bewertung 4,59826 von 5 bei 575 Bewertungen (iTunes-Lookup country=at und Seitenmarkup „ratingValue“: 4.6), gerundet 4,6 / 5."
          },
          "kontowechsel": {
            "url": "https://help.bunq.com/en/articles/bank-switch-service-what-is-it-and-how-do-i-enable-it",
            "stand": "02.12.2026",
            "hinweis": "bunq Hilfeartikel Bank Switch Service, abgerufen 02.12.2026: Der Dienst gilt nur für Kunden mit Wohnsitz in „France, Germany, Ireland or the Netherlands“ und Wechsel „within the same country“; auch bunq.com/de-de/personal/features/switch-service: „verfügbar in Frankreich, Deutschland, Irland und den Niederlanden“. Österreich fehlt."
          },
          "ident": {
            "url": "https://help.bunq.com/en/articles/how-to-open-an-account-in-5-minutes",
            "stand": "02.12.2026",
            "hinweis": "bunq Hilfeartikel How do I open a bunq account?, abgerufen 02.12.2026: „You can open a bunq account in just 5 minutes directly from your phone.“ und „Tap Start Verification to verify your identity: scan your ID and take a selfie“. Online-Eröffnung in der App; die AGB V30 nennen Österreich als Tätigkeitsland."
          }
        },
        "finanzPunkte": {
          "kontofuehrung": 15,
          "bankkarte": 10,
          "girocard": 0,
          "debitkarte": 5,
          "abheben": 0,
          "einzahlen": 0,
          "mobilesBezahlen": 8,
          "sepa": 10,
          "support": 2.5,
          "kontowechsel": 0,
          "app": 2,
          "ident": 2,
          "ohneBedingung": 4,
          "ausland": 0,
          "abzug": 0
        }
      },
      {
        "id": "bunq-core-at",
        "name": "bunq",
        "produkt": "Core",
        "domain": "bunq.com",
        "haus": "bunq",
        "werte": {
          "zinsfreiAbStart": "gut",
          "keinDispoAbStart": "gut",
          "karteOhneKredit": "gut",
          "kontofuehrung": "3,99 €",
          "debitkarte": "Digitale und physische Debitkarte, 0 €",
          "applePay": true,
          "abhebungen": "Die ersten 5 pro Monat je 0,99 €, danach je 2,99 €",
          "bargeldEinzahlen": "Nur über Barzahlen/viacash in Partnergeschäften (z. B. BILLA, BIPA, NKD), die ersten 100 € pro Monat kostenlos, darüber 2,5 %; kein Einzahlautomat",
          "auslandAbheben": "0,99 € (ersten 5 pro Monat), danach 2,99 €",
          "auslandFremdAbheben": "0,99 € (ersten 5 pro Monat), danach 2,99 €",
          "auslandFremdZahlen": "0,5 %",
          "sepaKostenlos": true,
          "kundenservice": "Telefon, Chat",
          "appIos": "4,6 / 5"
        },
        "quellen": {
          "zinsfreiAbStart": {
            "url": "https://help.bunq.com/ (Mail-Antwort)",
            "stand": "25.11.2026 (gelesen 02.12.2026)",
            "hinweis": "bunq support, Mail vom 25.11.2026: „Nein, Guthaben auf dem regulären Bankkonto wird nicht automatisch verzinst. Zinsen gibt es ausschließlich auf einem separaten Sparkonto (Savings Account), das der Kunde selbst eröffnen muss.“ (Mail bunq support an finanzmuslim.com vom 25.11.2026 (Vault ~/rebrand/data/vergleiche/belege/bunq/2026-11-25-7094dc9f.txt), am 02.12.2026 gelesen)"
          },
          "keinDispoAbStart": {
            "url": "https://static.bunq.com/website/documents/bunq-information-sheet-fee-information-personal-de.pdf",
            "stand": "02.12.2026",
            "hinweis": "bunq B.V., Entgeltinformation Core Personal, Datum 16/11/2026: „Eingeräumte Kontoüberziehung Dienst nicht verfügbar“, „Geduldete Kontoüberziehung Dienst nicht verfügbar“. Dazu AGB V30 (16/12/2025): „bieten wir keine Dispokredite oder generelle Kredite.“ (https://static.bunq.com/framer/documents/Terms-Conditions-Personal-Account-DE.pdf)"
          },
          "karteOhneKredit": {
            "url": "https://static.bunq.com/framer/documents/Terms-Conditions-Personal-Account-DE.pdf",
            "stand": "02.12.2026",
            "hinweis": "bunq Privatkonto AGB V30: „Um deine Karte sicher zu halten, bieten wir keine Dispokredite oder generelle Kredite.“ Dazu bunq-Mail 25.11.2026: Die einzige Kreditoption sei ein optionales Kreditlimit auf der bunq Credit Card, „das nicht automatisch eingeräumt wird“ (Warteliste). Die Debitkarte hat keinen Kreditrahmen."
          },
          "kontofuehrung": {
            "url": "https://static.bunq.com/website/documents/bunq-information-sheet-fee-information-personal-de.pdf",
            "stand": "02.12.2026",
            "hinweis": "bunq B.V., Entgeltinformation, Datum 16/11/2026: „Kontoführung [bunq Core Personal] 3,99 € pro Monat“"
          },
          "debitkarte": {
            "url": "https://static.bunq.com/website/documents/bunq-information-sheet-fee-information-personal-de.pdf",
            "stand": "02.12.2026",
            "hinweis": "bunq B.V., Entgeltinformation [bunq Core Personal], Datum 16/11/2026: „Ausgabe einer Debitkarte Digitale Karte: Im Dienstleistungspaket enthalten (1 Karte inklusive) … Physische Karte: Im Dienstleistungspaket enthalten (1 Karte inklusive)“. Karte ist im Paket enthalten, kein Einzelentgelt."
          },
          "applePay": {
            "url": "https://static.bunq.com/website/documents/bunq-information-sheet-pricing-de-de.pdf",
            "stand": "02.12.2026",
            "hinweis": "bunq Entgeltinformationen Privatkunden und Geschäftskunden (Preisübersicht), Datum 16/11/2026, Zeile Karten: „Apple Pay, Google Pay, FitBit Pay kostenlos“ (Spalten bunq Elite, Pro, Core, Free). Beide Wallets genannt."
          },
          "abhebungen": {
            "url": "https://static.bunq.com/website/documents/bunq-information-sheet-fee-information-personal-de.pdf",
            "stand": "02.12.2026",
            "hinweis": "bunq B.V., Entgeltinformation [bunq Core Personal], Datum 16/11/2026, ergänzt durch bunq Entgeltinformationen Privatkunden und Geschäftskunden (Preisübersicht), Datum 16/11/2026. „Bargeldauszahlung Die ersten 5 pro Monat je 0,99 €; danach je 2,99 €“; auch Preisübersicht: „Die ersten 5 Abhebungen pro Monat kosten jeweils 0,99 €. Danach 2,99 € pro Abhebung“. Jede Behebung kostet."
          },
          "bargeldEinzahlen": {
            "url": "https://help.bunq.com/en/articles/how-to-make-cash-deposits-and-withdrawals-with-barzahlenviacash",
            "stand": "02.12.2026",
            "hinweis": "bunq B.V., Entgeltinformation [bunq Core Personal], Datum 16/11/2026 und Preisübersicht https://static.bunq.com/website/documents/bunq-information-sheet-pricing-de-de.pdf. Entgeltinformation: „Bargeldeinzahlung 2,5 % des Einzahlungsbetrags (100 € gratis pro Monat)“. Hilfeartikel Barzahlen/viacash: „deposit and withdraw cash at more than 10.000 stores across Germany and Austria“, „The first €100 deposited each (billing) month is free, then there’s a 2,5% fee on the total amount above that“, je Einzahlung mindestens 50 €, höchstens 900 €. Nur mit Entgelt und stark eingeschränkt."
          },
          "auslandAbheben": {
            "url": "https://static.bunq.com/website/documents/bunq-information-sheet-fee-information-personal-de.pdf",
            "stand": "02.12.2026",
            "hinweis": "Entgeltinformation Core: „Bargeldauszahlung mit der Debitkarte am Geldautomaten Die ersten 5 pro Monat je 0,99 €; danach je 2,99 €“. Das Entgelt von bunq ist das der Euro-Behebung, fremde Betreiber nicht berücksichtigt."
          },
          "auslandFremdAbheben": {
            "url": "https://static.bunq.com/website/documents/bunq-information-sheet-fee-information-personal-de.pdf",
            "stand": "02.12.2026",
            "hinweis": "Entgeltinformation Core: „Bargeldauszahlung mit der Debitkarte an fremden Geldautomaten in Fremdwährung Die ersten 5 pro Monat je 0,99 €; danach je 2,99 €“; Preisübersicht Fußnote 8: bei nötiger Umrechnung komme „ein Schutz vor Wechselkursschwankungen von 0,5 % hinzu“."
          },
          "auslandFremdZahlen": {
            "url": "https://static.bunq.com/website/documents/bunq-information-sheet-fee-information-personal-de.pdf",
            "stand": "02.12.2026",
            "hinweis": "Entgeltinformation Core: „Einsatz der Debitkarte zum Bezahlen in Fremdwährung 0,5 % Schutz vor Wechselkursschwankungen“."
          },
          "sepaKostenlos": {
            "url": "https://static.bunq.com/website/documents/bunq-information-sheet-fee-information-personal-de.pdf",
            "stand": "02.12.2026",
            "hinweis": "bunq B.V., Entgeltinformation [bunq Core Personal], Datum 16/11/2026: „Überweisung Echtzeitüberweisung: Im Dienstleistungspaket enthalten“, „Dauerauftrag Im Dienstleistungspaket enthalten“, „Lastschrift Im Dienstleistungspaket enthalten“. Preisübersicht Zeile „Echtzeit-Überweisung … kostenlos“. Die 0,70 € der Preisübersicht (Tabelle Transaktionsgebühren) gelten laut deren Fußnote 9 für Fremdwährungskonten, nicht für das Euro-Konto."
          },
          "kundenservice": {
            "url": "https://static.bunq.com/website/documents/bunq-information-sheet-pricing-de-de.pdf",
            "stand": "02.12.2026",
            "hinweis": "Preisübersicht: „24/7 SOS-Hotline für schnellen Support kostenlos“ bei bunq Core, „SOS Support-Chat kostenlos“, „24/7 Online-Support kostenlos“. Hilfeartikel Support: „Für 24/7 Notfall-Support können bunq Core, Pro oder Elite Nutzer:innen die bunq App nutzen, um direkt mit einem/r bunq Mitarbeiter:in zu sprechen.“ Die Hotline läuft als Anruf in der App. Weiterer Beleg https://help.bunq.com/de-de/articles/how-do-i-contact-support."
          },
          "appIos": {
            "url": "https://apps.apple.com/at/app/bunq/id1021178150",
            "stand": "02.12.2026",
            "hinweis": "Apple App Store Österreich, bunq (id1021178150), abgerufen 02.12.2026: Bewertung 4,59826 von 5 bei 575 Bewertungen (iTunes-Lookup country=at und Seitenmarkup „ratingValue“: 4.6), gerundet 4,6 / 5."
          },
          "kontowechsel": {
            "url": "https://help.bunq.com/en/articles/bank-switch-service-what-is-it-and-how-do-i-enable-it",
            "stand": "02.12.2026",
            "hinweis": "bunq Hilfeartikel Bank Switch Service, abgerufen 02.12.2026: Der Dienst gilt nur für Kunden mit Wohnsitz in „France, Germany, Ireland or the Netherlands“ und Wechsel „within the same country“; auch bunq.com/de-de/personal/features/switch-service: „verfügbar in Frankreich, Deutschland, Irland und den Niederlanden“. Österreich fehlt."
          },
          "ident": {
            "url": "https://help.bunq.com/en/articles/how-to-open-an-account-in-5-minutes",
            "stand": "02.12.2026",
            "hinweis": "bunq Hilfeartikel How do I open a bunq account?, abgerufen 02.12.2026: „You can open a bunq account in just 5 minutes directly from your phone.“ und „Tap Start Verification to verify your identity: scan your ID and take a selfie“. Online-Eröffnung in der App; die AGB V30 nennen Österreich als Tätigkeitsland."
          }
        },
        "finanzPunkte": {
          "kontofuehrung": 3,
          "bankkarte": 10,
          "girocard": 0,
          "debitkarte": 5,
          "abheben": 0,
          "einzahlen": 1.5,
          "mobilesBezahlen": 8,
          "sepa": 10,
          "support": 5,
          "kontowechsel": 0,
          "app": 2,
          "ident": 2,
          "ohneBedingung": 0,
          "ausland": 0,
          "abzug": 0
        }
      },
      {
        "id": "bunq-pro-at",
        "name": "bunq",
        "produkt": "Pro",
        "domain": "bunq.com",
        "haus": "bunq",
        "werte": {
          "zinsfreiAbStart": "gut",
          "keinDispoAbStart": "gut",
          "karteOhneKredit": "gut",
          "kontofuehrung": "9,99 €",
          "debitkarte": "Digitale und physische Debitkarte, 0 €",
          "applePay": true,
          "abhebungen": "Die ersten 6 pro Monat 0 €, die nächsten 5 je 0,99 €, danach je 2,99 €",
          "bargeldEinzahlen": "Nur über Barzahlen/viacash in Partnergeschäften (z. B. BILLA, BIPA, NKD), die ersten 100 € pro Monat kostenlos, darüber 2,5 %; kein Einzahlautomat",
          "auslandAbheben": "Die ersten 6 pro Monat 0 €, danach 0,99 € bzw. 2,99 €",
          "auslandFremdAbheben": "Die ersten 6 pro Monat 0 €, danach 0,99 € bzw. 2,99 € + 0,5 %",
          "auslandFremdZahlen": "0,5 %",
          "sepaKostenlos": true,
          "kundenservice": "Telefon, Chat",
          "appIos": "4,6 / 5"
        },
        "quellen": {
          "zinsfreiAbStart": {
            "url": "https://help.bunq.com/ (Mail-Antwort)",
            "stand": "25.11.2026 (gelesen 02.12.2026)",
            "hinweis": "bunq support, Mail vom 25.11.2026: „Nein, Guthaben auf dem regulären Bankkonto wird nicht automatisch verzinst. Zinsen gibt es ausschließlich auf einem separaten Sparkonto (Savings Account), das der Kunde selbst eröffnen muss.“ (Mail bunq support an finanzmuslim.com vom 25.11.2026 (Vault ~/rebrand/data/vergleiche/belege/bunq/2026-11-25-7094dc9f.txt), am 02.12.2026 gelesen)"
          },
          "keinDispoAbStart": {
            "url": "https://static.bunq.com/website/documents/bunq-information-sheet-fee-information-personal-de.pdf",
            "stand": "02.12.2026",
            "hinweis": "bunq B.V., Entgeltinformation Pro Personal, Datum 16/11/2026: „Eingeräumte Kontoüberziehung Dienst nicht verfügbar“, „Geduldete Kontoüberziehung Dienst nicht verfügbar“. Dazu AGB V30 (16/12/2025): „bieten wir keine Dispokredite oder generelle Kredite.“ (https://static.bunq.com/framer/documents/Terms-Conditions-Personal-Account-DE.pdf)"
          },
          "karteOhneKredit": {
            "url": "https://static.bunq.com/framer/documents/Terms-Conditions-Personal-Account-DE.pdf",
            "stand": "02.12.2026",
            "hinweis": "bunq Privatkonto AGB V30: „Um deine Karte sicher zu halten, bieten wir keine Dispokredite oder generelle Kredite.“ Dazu bunq-Mail 25.11.2026: Die einzige Kreditoption sei ein optionales Kreditlimit auf der bunq Credit Card, „das nicht automatisch eingeräumt wird“ (Warteliste). Die Debitkarte hat keinen Kreditrahmen."
          },
          "kontofuehrung": {
            "url": "https://static.bunq.com/website/documents/bunq-information-sheet-fee-information-personal-de.pdf",
            "stand": "02.12.2026",
            "hinweis": "bunq B.V., Entgeltinformation, Datum 16/11/2026: „Kontoführung [bunq Pro Personal] 9,99 € pro Monat“"
          },
          "debitkarte": {
            "url": "https://static.bunq.com/website/documents/bunq-information-sheet-fee-information-personal-de.pdf",
            "stand": "02.12.2026",
            "hinweis": "bunq B.V., Entgeltinformation [bunq Pro Personal], Datum 16/11/2026: „Ausgabe einer Debitkarte Digitale Karte: Im Dienstleistungspaket enthalten (25 Karten inklusive) … Physische Karte: Im Dienstleistungspaket enthalten (3 Karten inklusive)“. Karte ist im Paket enthalten, kein Einzelentgelt."
          },
          "applePay": {
            "url": "https://static.bunq.com/website/documents/bunq-information-sheet-pricing-de-de.pdf",
            "stand": "02.12.2026",
            "hinweis": "bunq Entgeltinformationen Privatkunden und Geschäftskunden (Preisübersicht), Datum 16/11/2026, Zeile Karten: „Apple Pay, Google Pay, FitBit Pay kostenlos“ (Spalten bunq Elite, Pro, Core, Free). Beide Wallets genannt."
          },
          "abhebungen": {
            "url": "https://static.bunq.com/website/documents/bunq-information-sheet-fee-information-personal-de.pdf",
            "stand": "02.12.2026",
            "hinweis": "bunq B.V., Entgeltinformation [bunq Pro Personal], Datum 16/11/2026, ergänzt durch bunq Entgeltinformationen Privatkunden und Geschäftskunden (Preisübersicht), Datum 16/11/2026. „Bargeldauszahlung: die ersten 6 pro Monat kostenfrei“, „Bargeldauszahlung Die ersten 6 pro Monat 0 €; die nächsten 5 pro Monat je 0,99 €; danach je 2,99 €“. Kostenlos nur mit Mengengrenze. bunq-Seite Geldautomaten: „bunq Pro and Elite include 6 free ATM withdrawals per month.“ Zu Entgelten fremder Betreiber steht in den Dokumenten nichts."
          },
          "bargeldEinzahlen": {
            "url": "https://help.bunq.com/en/articles/how-to-make-cash-deposits-and-withdrawals-with-barzahlenviacash",
            "stand": "02.12.2026",
            "hinweis": "bunq B.V., Entgeltinformation [bunq Pro Personal], Datum 16/11/2026 und Preisübersicht https://static.bunq.com/website/documents/bunq-information-sheet-pricing-de-de.pdf. Entgeltinformation: „Bargeldeinzahlung 2,5 % des Einzahlungsbetrags (100 € gratis pro Monat)“. Hilfeartikel Barzahlen/viacash: „deposit and withdraw cash at more than 10.000 stores across Germany and Austria“, „The first €100 deposited each (billing) month is free, then there’s a 2,5% fee on the total amount above that“, je Einzahlung mindestens 50 €, höchstens 900 €. Nur mit Entgelt und stark eingeschränkt."
          },
          "auslandAbheben": {
            "url": "https://static.bunq.com/website/documents/bunq-information-sheet-fee-information-personal-de.pdf",
            "stand": "02.12.2026",
            "hinweis": "Entgeltinformation Pro: „Bargeldauszahlung mit der Debitkarte am Geldautomaten Die ersten 6 pro Monat 0 €; die nächsten 5 pro Monat je 0,99 €; danach je 2,99 €“. Nicht immer 0 € (Mengengrenze). Das Entgelt von bunq ist das der Euro-Behebung, fremde Betreiber nicht berücksichtigt."
          },
          "auslandFremdAbheben": {
            "url": "https://static.bunq.com/website/documents/bunq-information-sheet-fee-information-personal-de.pdf",
            "stand": "02.12.2026",
            "hinweis": "Entgeltinformation Pro: „Bargeldauszahlung mit der Debitkarte an fremden Geldautomaten in Fremdwährung Die ersten 6 pro Monat 0 €; die nächsten 5 pro Monat je 0,99 €; danach je 2,99 € + 0,5 % Schutz vor Wechselkursschwankungen“."
          },
          "auslandFremdZahlen": {
            "url": "https://static.bunq.com/website/documents/bunq-information-sheet-fee-information-personal-de.pdf",
            "stand": "02.12.2026",
            "hinweis": "Entgeltinformation Pro: „Einsatz der Debitkarte zum Bezahlen in Fremdwährung 0,5 % Schutz vor Wechselkursschwankungen“."
          },
          "sepaKostenlos": {
            "url": "https://static.bunq.com/website/documents/bunq-information-sheet-fee-information-personal-de.pdf",
            "stand": "02.12.2026",
            "hinweis": "bunq B.V., Entgeltinformation [bunq Pro Personal], Datum 16/11/2026: „Überweisung Echtzeitüberweisung: Im Dienstleistungspaket enthalten“, „Dauerauftrag Im Dienstleistungspaket enthalten“, „Lastschrift Im Dienstleistungspaket enthalten“. Preisübersicht Zeile „Echtzeit-Überweisung … kostenlos“. Die 0,70 € der Preisübersicht (Tabelle Transaktionsgebühren) gelten laut deren Fußnote 9 für Fremdwährungskonten, nicht für das Euro-Konto."
          },
          "kundenservice": {
            "url": "https://static.bunq.com/website/documents/bunq-information-sheet-pricing-de-de.pdf",
            "stand": "02.12.2026",
            "hinweis": "Preisübersicht: „24/7 SOS-Hotline für schnellen Support kostenlos (priority)“ bei bunq Pro, „SOS Support-Chat kostenlos“, „24/7 Online-Support kostenlos (priority)“. Hilfeartikel Support: „Für 24/7 Notfall-Support können bunq Core, Pro oder Elite Nutzer:innen die bunq App nutzen, um direkt mit einem/r bunq Mitarbeiter:in zu sprechen.“ Die Hotline läuft als Anruf in der App. Weiterer Beleg https://help.bunq.com/de-de/articles/how-do-i-contact-support."
          },
          "appIos": {
            "url": "https://apps.apple.com/at/app/bunq/id1021178150",
            "stand": "02.12.2026",
            "hinweis": "Apple App Store Österreich, bunq (id1021178150), abgerufen 02.12.2026: Bewertung 4,59826 von 5 bei 575 Bewertungen (iTunes-Lookup country=at und Seitenmarkup „ratingValue“: 4.6), gerundet 4,6 / 5."
          },
          "kontowechsel": {
            "url": "https://help.bunq.com/en/articles/bank-switch-service-what-is-it-and-how-do-i-enable-it",
            "stand": "02.12.2026",
            "hinweis": "bunq Hilfeartikel Bank Switch Service, abgerufen 02.12.2026: Der Dienst gilt nur für Kunden mit Wohnsitz in „France, Germany, Ireland or the Netherlands“ und Wechsel „within the same country“; auch bunq.com/de-de/personal/features/switch-service: „verfügbar in Frankreich, Deutschland, Irland und den Niederlanden“. Österreich fehlt."
          },
          "ident": {
            "url": "https://help.bunq.com/en/articles/how-to-open-an-account-in-5-minutes",
            "stand": "02.12.2026",
            "hinweis": "bunq Hilfeartikel How do I open a bunq account?, abgerufen 02.12.2026: „You can open a bunq account in just 5 minutes directly from your phone.“ und „Tap Start Verification to verify your identity: scan your ID and take a selfie“. Online-Eröffnung in der App; die AGB V30 nennen Österreich als Tätigkeitsland."
          }
        },
        "finanzPunkte": {
          "kontofuehrung": 0,
          "bankkarte": 10,
          "girocard": 0,
          "debitkarte": 5,
          "abheben": 2.5,
          "einzahlen": 1.5,
          "mobilesBezahlen": 8,
          "sepa": 10,
          "support": 5,
          "kontowechsel": 0,
          "app": 2,
          "ident": 2,
          "ohneBedingung": 0,
          "ausland": 0,
          "abzug": 0
        }
      },
      {
        "id": "bunq-elite-at",
        "name": "bunq",
        "produkt": "Elite",
        "domain": "bunq.com",
        "haus": "bunq",
        "werte": {
          "zinsfreiAbStart": "gut",
          "keinDispoAbStart": "gut",
          "karteOhneKredit": "gut",
          "kontofuehrung": "18,99 €",
          "debitkarte": "Digitale und physische Debitkarte, 0 €",
          "applePay": true,
          "abhebungen": "Die ersten 6 pro Monat 0 €, die nächsten 5 je 0,99 €, danach je 2,99 €",
          "bargeldEinzahlen": "Nur über Barzahlen/viacash in Partnergeschäften (z. B. BILLA, BIPA, NKD), die ersten 100 € pro Monat kostenlos, darüber 2,5 %; kein Einzahlautomat",
          "auslandAbheben": "Die ersten 6 pro Monat 0 €, danach 0,99 € bzw. 2,99 €",
          "auslandFremdAbheben": "Die ersten 6 pro Monat 0 €, danach 0,99 € bzw. 2,99 € + 0,5 %",
          "auslandFremdZahlen": "0,5 %",
          "sepaKostenlos": true,
          "kundenservice": "Telefon, Chat",
          "appIos": "4,6 / 5"
        },
        "quellen": {
          "zinsfreiAbStart": {
            "url": "https://help.bunq.com/ (Mail-Antwort)",
            "stand": "25.11.2026 (gelesen 02.12.2026)",
            "hinweis": "bunq support, Mail vom 25.11.2026: „Nein, Guthaben auf dem regulären Bankkonto wird nicht automatisch verzinst. Zinsen gibt es ausschließlich auf einem separaten Sparkonto (Savings Account), das der Kunde selbst eröffnen muss.“ (Mail bunq support an finanzmuslim.com vom 25.11.2026 (Vault ~/rebrand/data/vergleiche/belege/bunq/2026-11-25-7094dc9f.txt), am 02.12.2026 gelesen)"
          },
          "keinDispoAbStart": {
            "url": "https://static.bunq.com/website/documents/bunq-information-sheet-fee-information-personal-de.pdf",
            "stand": "02.12.2026",
            "hinweis": "bunq B.V., Entgeltinformation Elite Personal, Datum 16/11/2026: „Eingeräumte Kontoüberziehung Dienst nicht verfügbar“, „Geduldete Kontoüberziehung Dienst nicht verfügbar“. Dazu AGB V30 (16/12/2025): „bieten wir keine Dispokredite oder generelle Kredite.“ (https://static.bunq.com/framer/documents/Terms-Conditions-Personal-Account-DE.pdf)"
          },
          "karteOhneKredit": {
            "url": "https://static.bunq.com/framer/documents/Terms-Conditions-Personal-Account-DE.pdf",
            "stand": "02.12.2026",
            "hinweis": "bunq Privatkonto AGB V30: „Um deine Karte sicher zu halten, bieten wir keine Dispokredite oder generelle Kredite.“ Dazu bunq-Mail 25.11.2026: Die einzige Kreditoption sei ein optionales Kreditlimit auf der bunq Credit Card, „das nicht automatisch eingeräumt wird“ (Warteliste). Die Debitkarte hat keinen Kreditrahmen."
          },
          "kontofuehrung": {
            "url": "https://static.bunq.com/website/documents/bunq-information-sheet-fee-information-personal-de.pdf",
            "stand": "02.12.2026",
            "hinweis": "bunq B.V., Entgeltinformation, Datum 16/11/2026: „Kontoführung [bunq Elite Personal] 18,99 € pro Monat“"
          },
          "debitkarte": {
            "url": "https://static.bunq.com/website/documents/bunq-information-sheet-fee-information-personal-de.pdf",
            "stand": "02.12.2026",
            "hinweis": "bunq B.V., Entgeltinformation [bunq Elite Personal], Datum 16/11/2026: „Ausgabe einer Debitkarte Digitale Karte: Im Dienstleistungspaket enthalten (25 Karten inklusive) … Physische Karte: Im Dienstleistungspaket enthalten (3 Karten inklusive)“. Karte ist im Paket enthalten, kein Einzelentgelt."
          },
          "applePay": {
            "url": "https://static.bunq.com/website/documents/bunq-information-sheet-pricing-de-de.pdf",
            "stand": "02.12.2026",
            "hinweis": "bunq Entgeltinformationen Privatkunden und Geschäftskunden (Preisübersicht), Datum 16/11/2026, Zeile Karten: „Apple Pay, Google Pay, FitBit Pay kostenlos“ (Spalten bunq Elite, Pro, Core, Free). Beide Wallets genannt."
          },
          "abhebungen": {
            "url": "https://static.bunq.com/website/documents/bunq-information-sheet-fee-information-personal-de.pdf",
            "stand": "02.12.2026",
            "hinweis": "bunq B.V., Entgeltinformation [bunq Elite Personal], Datum 16/11/2026, ergänzt durch bunq Entgeltinformationen Privatkunden und Geschäftskunden (Preisübersicht), Datum 16/11/2026. „Bargeldauszahlung: die ersten 6 pro Monat kostenfrei“, „Bargeldauszahlung Die ersten 6 pro Monat 0 €; die nächsten 5 pro Monat je 0,99 €; danach je 2,99 €“. Kostenlos nur mit Mengengrenze. bunq-Seite Geldautomaten: „bunq Pro and Elite include 6 free ATM withdrawals per month.“ Zu Entgelten fremder Betreiber steht in den Dokumenten nichts."
          },
          "bargeldEinzahlen": {
            "url": "https://help.bunq.com/en/articles/how-to-make-cash-deposits-and-withdrawals-with-barzahlenviacash",
            "stand": "02.12.2026",
            "hinweis": "bunq B.V., Entgeltinformation [bunq Elite Personal], Datum 16/11/2026 und Preisübersicht https://static.bunq.com/website/documents/bunq-information-sheet-pricing-de-de.pdf. Entgeltinformation: „Bargeldeinzahlung 2,5 % des Einzahlungsbetrags (100 € gratis pro Monat)“. Hilfeartikel Barzahlen/viacash: „deposit and withdraw cash at more than 10.000 stores across Germany and Austria“, „The first €100 deposited each (billing) month is free, then there’s a 2,5% fee on the total amount above that“, je Einzahlung mindestens 50 €, höchstens 900 €. Nur mit Entgelt und stark eingeschränkt."
          },
          "auslandAbheben": {
            "url": "https://static.bunq.com/website/documents/bunq-information-sheet-fee-information-personal-de.pdf",
            "stand": "02.12.2026",
            "hinweis": "Entgeltinformation Elite: „Bargeldauszahlung mit der Debitkarte am Geldautomaten Die ersten 6 pro Monat 0 €; die nächsten 5 pro Monat je 0,99 €; danach je 2,99 €“. Nicht immer 0 € (Mengengrenze). Das Entgelt von bunq ist das der Euro-Behebung, fremde Betreiber nicht berücksichtigt."
          },
          "auslandFremdAbheben": {
            "url": "https://static.bunq.com/website/documents/bunq-information-sheet-fee-information-personal-de.pdf",
            "stand": "02.12.2026",
            "hinweis": "Entgeltinformation Elite: „Bargeldauszahlung mit der Debitkarte an fremden Geldautomaten in Fremdwährung Die ersten 6 pro Monat 0 €; die nächsten 5 pro Monat je 0,99 €; danach je 2,99 € + 0,5 % Schutz vor Wechselkursschwankungen“."
          },
          "auslandFremdZahlen": {
            "url": "https://static.bunq.com/website/documents/bunq-information-sheet-fee-information-personal-de.pdf",
            "stand": "02.12.2026",
            "hinweis": "Entgeltinformation Elite: „Einsatz der Debitkarte zum Bezahlen in Fremdwährung 0,5 % Schutz vor Wechselkursschwankungen“."
          },
          "sepaKostenlos": {
            "url": "https://static.bunq.com/website/documents/bunq-information-sheet-fee-information-personal-de.pdf",
            "stand": "02.12.2026",
            "hinweis": "bunq B.V., Entgeltinformation [bunq Elite Personal], Datum 16/11/2026: „Überweisung Echtzeitüberweisung: Im Dienstleistungspaket enthalten“, „Dauerauftrag Im Dienstleistungspaket enthalten“, „Lastschrift Im Dienstleistungspaket enthalten“. Preisübersicht Zeile „Echtzeit-Überweisung … kostenlos“. Die 0,70 € der Preisübersicht (Tabelle Transaktionsgebühren) gelten laut deren Fußnote 9 für Fremdwährungskonten, nicht für das Euro-Konto."
          },
          "kundenservice": {
            "url": "https://static.bunq.com/website/documents/bunq-information-sheet-pricing-de-de.pdf",
            "stand": "02.12.2026",
            "hinweis": "Preisübersicht: „24/7 SOS-Hotline für schnellen Support kostenlos (priority)“ bei bunq Elite, „SOS Support-Chat kostenlos“, „24/7 Online-Support kostenlos (priority)“. Hilfeartikel Support: „Für 24/7 Notfall-Support können bunq Core, Pro oder Elite Nutzer:innen die bunq App nutzen, um direkt mit einem/r bunq Mitarbeiter:in zu sprechen.“ Die Hotline läuft als Anruf in der App. Weiterer Beleg https://help.bunq.com/de-de/articles/how-do-i-contact-support."
          },
          "appIos": {
            "url": "https://apps.apple.com/at/app/bunq/id1021178150",
            "stand": "02.12.2026",
            "hinweis": "Apple App Store Österreich, bunq (id1021178150), abgerufen 02.12.2026: Bewertung 4,59826 von 5 bei 575 Bewertungen (iTunes-Lookup country=at und Seitenmarkup „ratingValue“: 4.6), gerundet 4,6 / 5."
          },
          "kontowechsel": {
            "url": "https://help.bunq.com/en/articles/bank-switch-service-what-is-it-and-how-do-i-enable-it",
            "stand": "02.12.2026",
            "hinweis": "bunq Hilfeartikel Bank Switch Service, abgerufen 02.12.2026: Der Dienst gilt nur für Kunden mit Wohnsitz in „France, Germany, Ireland or the Netherlands“ und Wechsel „within the same country“; auch bunq.com/de-de/personal/features/switch-service: „verfügbar in Frankreich, Deutschland, Irland und den Niederlanden“. Österreich fehlt."
          },
          "ident": {
            "url": "https://help.bunq.com/en/articles/how-to-open-an-account-in-5-minutes",
            "stand": "02.12.2026",
            "hinweis": "bunq Hilfeartikel How do I open a bunq account?, abgerufen 02.12.2026: „You can open a bunq account in just 5 minutes directly from your phone.“ und „Tap Start Verification to verify your identity: scan your ID and take a selfie“. Online-Eröffnung in der App; die AGB V30 nennen Österreich als Tätigkeitsland."
          }
        },
        "finanzPunkte": {
          "kontofuehrung": -1,
          "bankkarte": 10,
          "girocard": 0,
          "debitkarte": 5,
          "abheben": 2.5,
          "einzahlen": 1.5,
          "mobilesBezahlen": 8,
          "sepa": 10,
          "support": 5,
          "kontowechsel": 0,
          "app": 2,
          "ident": 2,
          "ohneBedingung": 0,
          "ausland": 0,
          "abzug": 0
        }
      },
      {
        "id": "vivid-standard-at",
        "name": "Vivid Money",
        "produkt": "Standard",
        "domain": "vivid.money",
        "haus": "vivid",
        "werte": {
          "zinsfreiAbStart": "gut",
          "keinDispoAbStart": null,
          "karteOhneKredit": "gut",
          "kontofuehrung": "4,90 €",
          "debitkarte": "Virtuelle Debitkarte 1 €, physische Karte 19,90 €",
          "applePay": true,
          "abhebungen": "Bis 200 € pro Monat kostenlos (nur Behebungen ab 50 €), darüber und unter 50 € 3 % (mind. 1 €)",
          "bargeldEinzahlen": "nicht möglich",
          "auslandAbheben": "Bis 200 € pro Monat 0 € (nur ab 50 €), sonst 3 % (mind. 1 €)",
          "auslandFremdAbheben": "Bis 200 € pro Monat 0 € (nur ab 50 €), sonst 3 % (mind. 1 €), plus 1 % Wechselkursaufschlag",
          "auslandFremdZahlen": "1 %",
          "sepaKostenlos": true,
          "kundenservice": "Chat",
          "appIos": "3,3 / 5"
        },
        "quellen": {
          "zinsfreiAbStart": {
            "url": "https://website-static.vivid.money/static/legal-docs/de-de/terms-and-conditions-vivid-money-sa.pdf",
            "stand": "02.12.2026",
            "hinweis": "Vivid Money S.A., AGB (v.5, geändert 12.06.2025) Ziffer 3.10: „Ihr Guthaben auf dem Vivid-Konto berechtigt Sie nicht zu Zinsen.“ Das Zinskonto „Interest rate Pocket“ ist ein getrenntes, freiwilliges Produkt."
          },
          "karteOhneKredit": {
            "url": "https://website-static.vivid.money/static/legal-docs/de-at/fee-information-document-standard.pdf",
            "stand": "02.12.2026",
            "hinweis": "Vivid Money S.A., Entgeltinformation Österreich, Datum 08.2026: „Bereitstellung einer Debitkarte“ im Paket Standard-Konto; keine Kreditkarte, kein Kreditrahmen aufgeführt."
          },
          "kontofuehrung": {
            "url": "https://website-static.vivid.money/static/legal-docs/de-at/fee-information-document-standard.pdf",
            "stand": "02.12.2026",
            "hinweis": "Entgeltinformation Österreich 08.2026: „Kontoführung Monatlich: 4,90 €“. 0 € bei mindestens 3.000 € Guthaben am Monatsletzten oder 1.000 € Karteneinkäufen im Vormonat."
          },
          "debitkarte": {
            "url": "https://website-static.vivid.money/static/legal-docs/de-at/fee-information-document-standard.pdf",
            "stand": "02.12.2026",
            "hinweis": "Vivid Money S.A., Entgeltinformation Österreich, Vivid Money Standard-Konto, Datum 08.2026: „Ausgabe einer virtuellen Karte 1€“, „Ausgabe einer physischen Karte 19,90€“, „Wartungsgebühr für die erste Karte 0€“. Vivid Money S.A., Schedule 2 „Our Fees for Retail Users“ (deutsche Landesfassung Österreich, Effective date 18 August 2026, v.4): „Virtual card issuance €1“, „Physical card issuance €19.90“. Auch die virtuelle Debitkarte kostet beim Standard-Konto 1 €, daher nicht kostenlos im Paket."
          },
          "applePay": {
            "url": "https://support.vivid.money/en/articles/8866313-how-do-i-add-my-vivid-card-to-apple-pay-and-apple-wallet",
            "stand": "02.12.2026",
            "hinweis": "Vivid Hilfecenter, abgerufen 02.12.2026: „You have two easy ways to add your Vivid cards (whether virtual or physical) to Apple Pay: … Tap on the ‚Add to Apple Pay‘ button.“ Google Pay: https://support.vivid.money/en/articles/8460477-how-do-i-add-my-vivid-card-to-google-pay (Stand des Artikels 12.06.2026): „You have two easy ways to add your Vivid cards (whether virtual or physical) to Google Pay: … Tap on the ‚Add to G Pay‘ button.“ Beide Wallets genannt."
          },
          "abhebungen": {
            "url": "https://website-static.vivid.money/static/legal-docs/de-at/fee-information-document-standard.pdf",
            "stand": "02.12.2026",
            "hinweis": "Vivid Money S.A., Entgeltinformation Österreich, Vivid Money Standard-Konto, Datum 08.2026: „Bargeldbehebung 3 % des Abhebungsbetrags (mindestens 1 €). Das Entgelt fällt an, wenn der einzelne Abhebungsbetrag unter 50 € liegt oder der monatliche Freibetrag von 200 € überschritten wird.“ Kostenlos nur mit Mengengrenze und Mindestbetrag 50 €."
          },
          "bargeldEinzahlen": {
            "url": "https://website-static.vivid.money/static/legal-docs/de-at/fee-information-document-standard.pdf",
            "stand": "02.12.2026",
            "hinweis": "Vivid Money S.A., Entgeltinformation Österreich, Vivid Money Standard-Konto, Datum 08.2026: „Bargeldeinzahlung Dienst nicht verfügbar“."
          },
          "auslandAbheben": {
            "url": "https://website-static.vivid.money/static/legal-docs/de-at/fees-for-retail-users-vivid-money-sa.pdf",
            "stand": "02.12.2026",
            "hinweis": "Vivid Money S.A., Schedule 2 „Our Fees for Retail Users“ (deutsche Landesfassung Österreich, Effective date 18 August 2026, v.4), Cash withdrawal with Vivid Card (Standard): „200 € per month can be withdrawn for free at an ATM but only if the amount of withdrawal is no less than €50 … a fee of 3% of the withdrawal amount (but not less than €1)“. Keine Länderunterscheidung, gilt auch im Euro-Ausland; nicht immer 0 €."
          },
          "auslandFremdAbheben": {
            "url": "https://website-static.vivid.money/static/legal-docs/de-at/fees-for-retail-users-vivid-money-sa.pdf",
            "stand": "02.12.2026",
            "hinweis": "Vivid Money S.A., Schedule 2 „Our Fees for Retail Users“ (deutsche Landesfassung Österreich, Effective date 18 August 2026, v.4): dieselbe Behebungsregel (Freibetrag 200 € pro Monat, ab 50 € je Behebung, sonst 3 %, mind. 1 €) und „FX mark-up over the exchange rate for execution of non-EUR card transactions 1%“."
          },
          "auslandFremdZahlen": {
            "url": "https://website-static.vivid.money/static/legal-docs/de-at/fees-for-retail-users-vivid-money-sa.pdf",
            "stand": "02.12.2026",
            "hinweis": "Vivid Money S.A., Schedule 2 „Our Fees for Retail Users“ (deutsche Landesfassung Österreich, Effective date 18 August 2026, v.4): „FX mark-up over the exchange rate for execution of non-EUR card transactions 1%“ (Standard, Plus und Prime). Aufschlag ist nicht 0 %."
          },
          "sepaKostenlos": {
            "url": "https://website-static.vivid.money/static/legal-docs/de-at/fee-information-document-standard.pdf",
            "stand": "02.12.2026",
            "hinweis": "Vivid Money S.A., Entgeltinformation Österreich, Vivid Money Standard-Konto, Datum 08.2026: „Überweisung 0€“, „Dauerauftrag 0€“, „Lastschrift 0€“. Vivid Money S.A., Schedule 2 „Our Fees for Retail Users“ (deutsche Landesfassung Österreich, Effective date 18 August 2026, v.4): „Outgoing bank transfer €0“."
          },
          "kundenservice": {
            "url": "https://vivid.money/en-at/support/",
            "stand": "02.12.2026",
            "hinweis": "Vivid Support Österreich, abgerufen 02.12.2026: „For a swift response, please contact us in chat.“ Hilfecenter (https://support.vivid.money/en/articles/8675896-how-can-i-contact-vivid-as-a-customer, Stand 16.06.2026): „chat support, accessible 24/7“, dazu WhatsApp und Formular. Ein Telefon-Kundenservice besteht laut Vivid nicht: https://help-business.vivid.money/en/articles/8756844-do-you-provide-call-support-for-our-customers (21.04.2026, Business-Hilfecenter, gilt für alle Vivid-Kunden): „Currently, we're accessible through chats, WhatsApp and emails.“ Nur Chat."
          },
          "appIos": {
            "url": "https://apps.apple.com/at/app/vivid-business-und-personal/id1504417378",
            "stand": "02.12.2026",
            "hinweis": "Apple App Store Österreich, „Vivid Business und Personal“ (Vivid Money GmbH, id1504417378), abgerufen 02.12.2026: Bewertung 3,3 von 5 bei 70 Bewertungen (iTunes-Lookup country=at und Seitenmarkup „ratingValue“: 3.3). Eine gemeinsame App für Privat und Business."
          },
          "ident": {
            "url": "https://vivid.money/de-at/personal-account-for-you/",
            "stand": "02.12.2026",
            "hinweis": "Vivid Money Österreich, Privatkonto-Seite, abgerufen 02.12.2026: „Verifiziere dich, ohne Videoanruf. Die Registrierung läuft komplett online, wann immer du bereit bist.“"
          }
        },
        "finanzPunkte": {
          "kontofuehrung": 3,
          "bankkarte": 0,
          "girocard": 0,
          "debitkarte": 0,
          "abheben": 2.5,
          "einzahlen": 0,
          "mobilesBezahlen": 8,
          "sepa": 10,
          "support": 2.5,
          "kontowechsel": 0,
          "app": 0.667,
          "ident": 2,
          "ohneBedingung": 0,
          "ausland": 0,
          "abzug": 0
        }
      },
      {
        "id": "vivid-plus-at",
        "name": "Vivid Money",
        "produkt": "Plus",
        "domain": "vivid.money",
        "haus": "vivid",
        "werte": {
          "zinsfreiAbStart": "gut",
          "keinDispoAbStart": null,
          "karteOhneKredit": "gut",
          "kontofuehrung": "6,90 €",
          "debitkarte": "Virtuelle Debitkarte 0 € (erste Karte), physische Karte 19,90 €",
          "applePay": true,
          "abhebungen": "Bis 500 € pro Monat kostenlos (nur Behebungen ab 50 €), darüber und unter 50 € 3 % (mind. 1 €)",
          "bargeldEinzahlen": "nicht möglich",
          "auslandAbheben": "Bis 500 € pro Monat 0 € (nur ab 50 €), sonst 3 % (mind. 1 €)",
          "auslandFremdAbheben": "Bis 500 € pro Monat 0 € (nur ab 50 €), sonst 3 % (mind. 1 €), plus 1 % Wechselkursaufschlag",
          "auslandFremdZahlen": "1 %",
          "sepaKostenlos": true,
          "kundenservice": "Chat",
          "appIos": "3,3 / 5"
        },
        "quellen": {
          "zinsfreiAbStart": {
            "url": "https://website-static.vivid.money/static/legal-docs/de-de/terms-and-conditions-vivid-money-sa.pdf",
            "stand": "02.12.2026",
            "hinweis": "Vivid Money S.A., AGB (v.5, geändert 12.06.2025) Ziffer 3.10: „Ihr Guthaben auf dem Vivid-Konto berechtigt Sie nicht zu Zinsen.“ Das Zinskonto „Interest rate Pocket“ ist ein getrenntes, freiwilliges Produkt."
          },
          "karteOhneKredit": {
            "url": "https://website-static.vivid.money/static/legal-docs/de-at/fee-information-document-plus.pdf",
            "stand": "02.12.2026",
            "hinweis": "Vivid Money S.A., Entgeltinformation Österreich, Datum 08.2026: „Bereitstellung einer Debitkarte“ im Paket Plus-Konto; keine Kreditkarte, kein Kreditrahmen aufgeführt."
          },
          "kontofuehrung": {
            "url": "https://website-static.vivid.money/static/legal-docs/de-at/fee-information-document-plus.pdf",
            "stand": "02.12.2026",
            "hinweis": "Entgeltinformation Österreich 08.2026: „Kontoführung Monatlich: 6,90 €“. Jährliche Gesamtentgelte 82,80 €."
          },
          "debitkarte": {
            "url": "https://website-static.vivid.money/static/legal-docs/de-at/fee-information-document-plus.pdf",
            "stand": "02.12.2026",
            "hinweis": "Vivid Money S.A., Entgeltinformation Österreich, Vivid Money Plus-Konto, Datum 08.2026: „Ausgabe einer virtuellen Karte (erste Karte) 0€“, „Ausgabe einer physischen Karte 19,90€“, „Wartungsgebühr für die erste Karte 0€“; im Paket: „Ausstellung der ersten virtuellen Karte“. Vivid Money S.A., Schedule 2 „Our Fees for Retail Users“ (deutsche Landesfassung Österreich, Effective date 18 August 2026, v.4): „Virtual card issuance … €0 for the first card, €1 for each additional card“, „Physical card issuance €19.90“. Die erste virtuelle Debitkarte ist kostenlos im Paket, die physische kostet 19,90 € plus Versand."
          },
          "applePay": {
            "url": "https://support.vivid.money/en/articles/8866313-how-do-i-add-my-vivid-card-to-apple-pay-and-apple-wallet",
            "stand": "02.12.2026",
            "hinweis": "Vivid Hilfecenter, abgerufen 02.12.2026: „You have two easy ways to add your Vivid cards (whether virtual or physical) to Apple Pay: … Tap on the ‚Add to Apple Pay‘ button.“ Google Pay: https://support.vivid.money/en/articles/8460477-how-do-i-add-my-vivid-card-to-google-pay (Stand des Artikels 12.06.2026): „You have two easy ways to add your Vivid cards (whether virtual or physical) to Google Pay: … Tap on the ‚Add to G Pay‘ button.“ Beide Wallets genannt."
          },
          "abhebungen": {
            "url": "https://website-static.vivid.money/static/legal-docs/de-at/fee-information-document-plus.pdf",
            "stand": "02.12.2026",
            "hinweis": "Vivid Money S.A., Entgeltinformation Österreich, Vivid Money Plus-Konto, Datum 08.2026: „Bargeldbehebung 3 % des Abhebungsbetrags (mindestens 1 €). Das Entgelt fällt an, wenn der einzelne Abhebungsbetrag unter 50 € liegt oder der monatliche Freibetrag von 500 € überschritten wird.“ Kostenlos nur mit Mengengrenze und Mindestbetrag 50 €."
          },
          "bargeldEinzahlen": {
            "url": "https://website-static.vivid.money/static/legal-docs/de-at/fee-information-document-plus.pdf",
            "stand": "02.12.2026",
            "hinweis": "Vivid Money S.A., Entgeltinformation Österreich, Vivid Money Plus-Konto, Datum 08.2026: „Bargeldeinzahlung Dienst nicht verfügbar“."
          },
          "auslandAbheben": {
            "url": "https://website-static.vivid.money/static/legal-docs/de-at/fees-for-retail-users-vivid-money-sa.pdf",
            "stand": "02.12.2026",
            "hinweis": "Vivid Money S.A., Schedule 2 „Our Fees for Retail Users“ (deutsche Landesfassung Österreich, Effective date 18 August 2026, v.4), Cash withdrawal with Vivid Card (Plus): „500 € per month can be withdrawn for free at an ATM but only if the amount of withdrawal is no less than €50 … a fee of 3% of the withdrawal amount (but not less than €1)“. Keine Länderunterscheidung, gilt auch im Euro-Ausland; nicht immer 0 €."
          },
          "auslandFremdAbheben": {
            "url": "https://website-static.vivid.money/static/legal-docs/de-at/fees-for-retail-users-vivid-money-sa.pdf",
            "stand": "02.12.2026",
            "hinweis": "Vivid Money S.A., Schedule 2 „Our Fees for Retail Users“ (deutsche Landesfassung Österreich, Effective date 18 August 2026, v.4): dieselbe Behebungsregel (Freibetrag 500 € pro Monat, ab 50 € je Behebung, sonst 3 %, mind. 1 €) und „FX mark-up over the exchange rate for execution of non-EUR card transactions 1%“."
          },
          "auslandFremdZahlen": {
            "url": "https://website-static.vivid.money/static/legal-docs/de-at/fees-for-retail-users-vivid-money-sa.pdf",
            "stand": "02.12.2026",
            "hinweis": "Vivid Money S.A., Schedule 2 „Our Fees for Retail Users“ (deutsche Landesfassung Österreich, Effective date 18 August 2026, v.4): „FX mark-up over the exchange rate for execution of non-EUR card transactions 1%“ (Standard, Plus und Prime). Aufschlag ist nicht 0 %."
          },
          "sepaKostenlos": {
            "url": "https://website-static.vivid.money/static/legal-docs/de-at/fee-information-document-plus.pdf",
            "stand": "02.12.2026",
            "hinweis": "Vivid Money S.A., Entgeltinformation Österreich, Vivid Money Plus-Konto, Datum 08.2026: „Überweisung 0€“, „Dauerauftrag 0€“, „Lastschrift 0€“. Vivid Money S.A., Schedule 2 „Our Fees for Retail Users“ (deutsche Landesfassung Österreich, Effective date 18 August 2026, v.4): „Outgoing bank transfer €0“."
          },
          "kundenservice": {
            "url": "https://vivid.money/en-at/support/",
            "stand": "02.12.2026",
            "hinweis": "Vivid Support Österreich, abgerufen 02.12.2026: „For a swift response, please contact us in chat.“ Hilfecenter (https://support.vivid.money/en/articles/8675896-how-can-i-contact-vivid-as-a-customer, Stand 16.06.2026): „chat support, accessible 24/7“, dazu WhatsApp und Formular. Ein Telefon-Kundenservice besteht laut Vivid nicht: https://help-business.vivid.money/en/articles/8756844-do-you-provide-call-support-for-our-customers (21.04.2026, Business-Hilfecenter, gilt für alle Vivid-Kunden): „Currently, we're accessible through chats, WhatsApp and emails.“ Nur Chat."
          },
          "appIos": {
            "url": "https://apps.apple.com/at/app/vivid-business-und-personal/id1504417378",
            "stand": "02.12.2026",
            "hinweis": "Apple App Store Österreich, „Vivid Business und Personal“ (Vivid Money GmbH, id1504417378), abgerufen 02.12.2026: Bewertung 3,3 von 5 bei 70 Bewertungen (iTunes-Lookup country=at und Seitenmarkup „ratingValue“: 3.3). Eine gemeinsame App für Privat und Business."
          },
          "ident": {
            "url": "https://vivid.money/de-at/personal-account-for-you/",
            "stand": "02.12.2026",
            "hinweis": "Vivid Money Österreich, Privatkonto-Seite, abgerufen 02.12.2026: „Verifiziere dich, ohne Videoanruf. Die Registrierung läuft komplett online, wann immer du bereit bist.“"
          }
        },
        "finanzPunkte": {
          "kontofuehrung": 0,
          "bankkarte": 10,
          "girocard": 0,
          "debitkarte": 5,
          "abheben": 2.5,
          "einzahlen": 0,
          "mobilesBezahlen": 8,
          "sepa": 10,
          "support": 2.5,
          "kontowechsel": 0,
          "app": 0.667,
          "ident": 2,
          "ohneBedingung": 0,
          "ausland": 0,
          "abzug": 0
        }
      },
      {
        "id": "vivid-prime-at",
        "name": "Vivid Money",
        "produkt": "Prime",
        "domain": "vivid.money",
        "haus": "vivid",
        "werte": {
          "zinsfreiAbStart": "gut",
          "keinDispoAbStart": null,
          "karteOhneKredit": "gut",
          "kontofuehrung": "9,90 €",
          "debitkarte": "Virtuelle Debitkarte 0 € (erste Karte), physische Karte 19,90 €",
          "applePay": true,
          "abhebungen": "Bis 1.000 € pro Monat kostenlos (nur Behebungen ab 50 €), darüber und unter 50 € 3 % (mind. 1 €)",
          "bargeldEinzahlen": "nicht möglich",
          "auslandAbheben": "Bis 1.000 € pro Monat 0 € (nur ab 50 €), sonst 3 % (mind. 1 €)",
          "auslandFremdAbheben": "Bis 1.000 € pro Monat 0 € (nur ab 50 €), sonst 3 % (mind. 1 €), plus 1 % Wechselkursaufschlag",
          "auslandFremdZahlen": "1 %",
          "sepaKostenlos": true,
          "kundenservice": "Chat",
          "appIos": "3,3 / 5"
        },
        "quellen": {
          "zinsfreiAbStart": {
            "url": "https://website-static.vivid.money/static/legal-docs/de-de/terms-and-conditions-vivid-money-sa.pdf",
            "stand": "02.12.2026",
            "hinweis": "Vivid Money S.A., AGB (v.5, geändert 12.06.2025) Ziffer 3.10: „Ihr Guthaben auf dem Vivid-Konto berechtigt Sie nicht zu Zinsen.“ Das Zinskonto „Interest rate Pocket“ ist ein getrenntes, freiwilliges Produkt."
          },
          "karteOhneKredit": {
            "url": "https://website-static.vivid.money/static/legal-docs/de-at/fee-information-document-prime.pdf",
            "stand": "02.12.2026",
            "hinweis": "Vivid Money S.A., Entgeltinformation Österreich, Datum 08.2026: „Bereitstellung einer Debitkarte“ im Paket Prime-Konto; keine Kreditkarte, kein Kreditrahmen aufgeführt."
          },
          "kontofuehrung": {
            "url": "https://website-static.vivid.money/static/legal-docs/de-at/fee-information-document-prime.pdf",
            "stand": "02.12.2026",
            "hinweis": "Entgeltinformation Österreich 08.2026: „Kontoführung Monatlich: 9,90 €“. Jährliche Gesamtentgelte 118,80 €."
          },
          "debitkarte": {
            "url": "https://website-static.vivid.money/static/legal-docs/de-at/fee-information-document-prime.pdf",
            "stand": "02.12.2026",
            "hinweis": "Vivid Money S.A., Entgeltinformation Österreich, Vivid Money Prime-Konto, Datum 08.2026: „Ausgabe einer virtuellen Karte (erste Karte) 0€“, „Ausgabe einer physischen Karte 19,90€“, „Wartungsgebühr für die erste Karte 0€“; im Paket: „Ausstellung der ersten virtuellen Karte“. Vivid Money S.A., Schedule 2 „Our Fees for Retail Users“ (deutsche Landesfassung Österreich, Effective date 18 August 2026, v.4): „Virtual card issuance … €0 for the first card, €1 for each additional card“, „Physical card issuance €19.90“. Die erste virtuelle Debitkarte ist kostenlos im Paket, die physische kostet 19,90 € plus Versand."
          },
          "applePay": {
            "url": "https://support.vivid.money/en/articles/8866313-how-do-i-add-my-vivid-card-to-apple-pay-and-apple-wallet",
            "stand": "02.12.2026",
            "hinweis": "Vivid Hilfecenter, abgerufen 02.12.2026: „You have two easy ways to add your Vivid cards (whether virtual or physical) to Apple Pay: … Tap on the ‚Add to Apple Pay‘ button.“ Google Pay: https://support.vivid.money/en/articles/8460477-how-do-i-add-my-vivid-card-to-google-pay (Stand des Artikels 12.06.2026): „You have two easy ways to add your Vivid cards (whether virtual or physical) to Google Pay: … Tap on the ‚Add to G Pay‘ button.“ Beide Wallets genannt."
          },
          "abhebungen": {
            "url": "https://website-static.vivid.money/static/legal-docs/de-at/fee-information-document-prime.pdf",
            "stand": "02.12.2026",
            "hinweis": "Vivid Money S.A., Entgeltinformation Österreich, Vivid Money Prime-Konto, Datum 08.2026: „Bargeldbehebung 3 % des Abhebungsbetrags (mindestens 1 €). Das Entgelt fällt an, wenn der einzelne Abhebungsbetrag unter 50 € liegt oder der monatliche Freibetrag von 1000 € überschritten wird.“ Kostenlos nur mit Mengengrenze und Mindestbetrag 50 €."
          },
          "bargeldEinzahlen": {
            "url": "https://website-static.vivid.money/static/legal-docs/de-at/fee-information-document-prime.pdf",
            "stand": "02.12.2026",
            "hinweis": "Vivid Money S.A., Entgeltinformation Österreich, Vivid Money Prime-Konto, Datum 08.2026: „Bargeldeinzahlung Dienst nicht verfügbar“."
          },
          "auslandAbheben": {
            "url": "https://website-static.vivid.money/static/legal-docs/de-at/fees-for-retail-users-vivid-money-sa.pdf",
            "stand": "02.12.2026",
            "hinweis": "Vivid Money S.A., Schedule 2 „Our Fees for Retail Users“ (deutsche Landesfassung Österreich, Effective date 18 August 2026, v.4), Cash withdrawal with Vivid Card (Prime): „1,000 € per month can be withdrawn for free at an ATM but only if the amount of withdrawal is no less than €50 … a fee of 3% of the withdrawal amount (but not less than €1)“. Keine Länderunterscheidung, gilt auch im Euro-Ausland; nicht immer 0 €."
          },
          "auslandFremdAbheben": {
            "url": "https://website-static.vivid.money/static/legal-docs/de-at/fees-for-retail-users-vivid-money-sa.pdf",
            "stand": "02.12.2026",
            "hinweis": "Vivid Money S.A., Schedule 2 „Our Fees for Retail Users“ (deutsche Landesfassung Österreich, Effective date 18 August 2026, v.4): dieselbe Behebungsregel (Freibetrag 1.000 € pro Monat, ab 50 € je Behebung, sonst 3 %, mind. 1 €) und „FX mark-up over the exchange rate for execution of non-EUR card transactions 1%“."
          },
          "auslandFremdZahlen": {
            "url": "https://website-static.vivid.money/static/legal-docs/de-at/fees-for-retail-users-vivid-money-sa.pdf",
            "stand": "02.12.2026",
            "hinweis": "Vivid Money S.A., Schedule 2 „Our Fees for Retail Users“ (deutsche Landesfassung Österreich, Effective date 18 August 2026, v.4): „FX mark-up over the exchange rate for execution of non-EUR card transactions 1%“ (Standard, Plus und Prime). Aufschlag ist nicht 0 %."
          },
          "sepaKostenlos": {
            "url": "https://website-static.vivid.money/static/legal-docs/de-at/fee-information-document-prime.pdf",
            "stand": "02.12.2026",
            "hinweis": "Vivid Money S.A., Entgeltinformation Österreich, Vivid Money Prime-Konto, Datum 08.2026: „Überweisung 0€“, „Dauerauftrag 0€“, „Lastschrift 0€“. Vivid Money S.A., Schedule 2 „Our Fees for Retail Users“ (deutsche Landesfassung Österreich, Effective date 18 August 2026, v.4): „Outgoing bank transfer €0“."
          },
          "kundenservice": {
            "url": "https://vivid.money/en-at/support/",
            "stand": "02.12.2026",
            "hinweis": "Vivid Support Österreich, abgerufen 02.12.2026: „For a swift response, please contact us in chat.“ Hilfecenter (https://support.vivid.money/en/articles/8675896-how-can-i-contact-vivid-as-a-customer, Stand 16.06.2026): „chat support, accessible 24/7“, dazu WhatsApp und Formular. Ein Telefon-Kundenservice besteht laut Vivid nicht: https://help-business.vivid.money/en/articles/8756844-do-you-provide-call-support-for-our-customers (21.04.2026, Business-Hilfecenter, gilt für alle Vivid-Kunden): „Currently, we're accessible through chats, WhatsApp and emails.“ Nur Chat."
          },
          "appIos": {
            "url": "https://apps.apple.com/at/app/vivid-business-und-personal/id1504417378",
            "stand": "02.12.2026",
            "hinweis": "Apple App Store Österreich, „Vivid Business und Personal“ (Vivid Money GmbH, id1504417378), abgerufen 02.12.2026: Bewertung 3,3 von 5 bei 70 Bewertungen (iTunes-Lookup country=at und Seitenmarkup „ratingValue“: 3.3). Eine gemeinsame App für Privat und Business."
          },
          "ident": {
            "url": "https://vivid.money/de-at/personal-account-for-you/",
            "stand": "02.12.2026",
            "hinweis": "Vivid Money Österreich, Privatkonto-Seite, abgerufen 02.12.2026: „Verifiziere dich, ohne Videoanruf. Die Registrierung läuft komplett online, wann immer du bereit bist.“"
          }
        },
        "finanzPunkte": {
          "kontofuehrung": 0,
          "bankkarte": 10,
          "girocard": 0,
          "debitkarte": 5,
          "abheben": 2.5,
          "einzahlen": 0,
          "mobilesBezahlen": 8,
          "sepa": 10,
          "support": 2.5,
          "kontowechsel": 0,
          "app": 0.667,
          "ident": 2,
          "ohneBedingung": 0,
          "ausland": 0,
          "abzug": 0
        }
      }
    ],
  },
  "krypto": {
    entwurf: false,
    stand: "30.11.2026",
    // SEO106: eigene Meta, weil die geerbte mit „Für Österreich.“ über 160 Zeichen lag (169); 150 bis 160 Zeichen.
    seoText: "Krypto Börsen Vergleich 2026 für Muslime in Österreich: {anzahl} Angebote ohne Zinsen nutzbar. Sieh, wo du echte Coins bekommst und sie auf die eigene Wallet holst.",
    quellenHinweis: "Basis: Finanzfluss Krypto-Börsen-Vergleich (Deutschland), Stand 14.09.2026, für Anbieter mit demselben Angebot in Österreich; Trade Republic mit Belegen für Österreich. Eigene Halal-Prüfung mit Anbieter-Belegen.",
    einleitung: ["Eine Krypto-Börse ist der Ort, an dem du Bitcoin und andere Coins kaufst. Ich habe {anzahl} Anbieter verglichen, die du mit Wohnsitz in Österreich nutzen kannst, vor allem danach, ob du echte Coins bekommst, sie auf deine eigene Wallet holen kannst und ob dein Guthaben ab Start ohne Zinsen und ohne Staking liegt."],
    reihenfolge: ["bitvavo-standard-at", "finst-standard-at", "bitpanda-standard-at", "trade-republic-krypto-at"],
    anbieter: [
      {
        "id": "bitpanda-standard-at",
        "name": "Bitpanda",
        "produkt": "Standard",
        "domain": "bitpanda.com",
        "haus": "bitpanda",
        "werte": {
          "zinsfreiAbStart": "teils",
          "echteCoins": "gut",
          "eigeneWallet": "gut",
          "zinsfreiesModell": "gut",
          "anzahlCoins": "650+",
          "gesamtkosten": "7,95€",
          "transparenteKosten": "nein",
          "auszahlungBitcoin": "0,40 €",
          "sparplan": true,
          "regulierung": "MiCA-Lizenz (Österreich)",
          "sicherheit": "2FA mit TOTP",
          "einzahlung": "SEPA-Echtzeitüberweisung, Kreditkarte, PayPal",
          "mindestbetrag": "1€"
        },
        "quellen": {
          "zinsfreiAbStart": {
            "url": "https://support.bitpanda.com/hc/de/articles/24873644625820-Bitpanda-Passive-Earn",
            "stand": "20.09.2026",
            "hinweis": "Beleg aus dem deutschen Vergleich, dasselbe Produkt für Kunden in Österreich: Mit der Annahme unserer neuesten AGB nimmst du automatisch an Passive Earn teil. ... Solange deine Assets die Voraussetzungen erfüllen, erhältst du automatisch Rewards - allein durch das Halten deiner Assets. Ein manuelles Staking ist nicht erforderlich. ... Du kannst Passive Earn jederzeit deaktivieren, indem du unseren Kundensupport kontaktierst."
          },
          "echteCoins": {
            "url": "https://support.bitpanda.com/hc/de/articles/360000902845-Kryptow%C3%A4hrungen-auszahlen",
            "stand": "27.09.2026",
            "hinweis": "Beleg aus dem deutschen Vergleich, dasselbe Produkt für Kunden in Österreich: Auszahlung auf eine eigene Wallet ist laut Anbieter möglich, das geht nur mit echten Coins: „Finde heraus, wie Kryptowährungen von Bitpanda an externe Wallets gesendet werden können und was dabei zu beachten ist.“ Ersetzt am 27.09.2026 den Finanzfluss-Vergleich als Quelle."
          },
          "eigeneWallet": {
            "url": "https://support.bitpanda.com/hc/de/articles/360000902845-Kryptow%C3%A4hrungen-auszahlen",
            "stand": "27.09.2026",
            "hinweis": "Beleg aus dem deutschen Vergleich, dasselbe Produkt für Kunden in Österreich: „Finde heraus, wie Kryptowährungen von Bitpanda an externe Wallets gesendet werden können und was dabei zu beachten ist.“ Ersetzt am 27.09.2026 den Finanzfluss-Vergleich als Quelle."
          },
          "zinsfreiesModell": {
            "url": "https://www.bitpanda.com/de/bitpanda-club",
            "stand": "23.09.2026",
            "hinweis": "Beleg aus dem deutschen Vergleich, dasselbe Produkt für Kunden in Österreich: Wie werde ich ein Gold Member? Unser Premium-Service basiert auf deinem Trade-Volumen, d. h. 100k in einem der letzten 6 Monate, Assets + Fiat-Guthaben über 400 € und mindestens 5 Trades."
          },
          "anzahlCoins": {
            "url": "https://www.finanzfluss.de/vergleich/krypto-boersen/",
            "stand": "14.09.2026",
            "hinweis": "Finanzfluss Krypto-Börsen-Vergleich (Deutschland), dasselbe Angebot für Kunden in Österreich."
          },
          "gesamtkosten": {
            "url": "https://www.finanzfluss.de/vergleich/krypto-boersen/",
            "stand": "14.09.2026",
            "hinweis": "Finanzfluss Krypto-Börsen-Vergleich (Deutschland), dasselbe Angebot für Kunden in Österreich."
          },
          "transparenteKosten": {
            "url": "https://www.finanzfluss.de/vergleich/krypto-boersen/",
            "stand": "14.09.2026",
            "hinweis": "Finanzfluss Krypto-Börsen-Vergleich (Deutschland), dasselbe Angebot für Kunden in Österreich."
          },
          "auszahlungBitcoin": {
            "url": "https://www.finanzfluss.de/vergleich/krypto-boersen/",
            "stand": "14.09.2026",
            "hinweis": "Finanzfluss Krypto-Börsen-Vergleich (Deutschland), dasselbe Angebot für Kunden in Österreich."
          },
          "sparplan": {
            "url": "https://www.finanzfluss.de/vergleich/krypto-boersen/",
            "stand": "14.09.2026",
            "hinweis": "Finanzfluss Krypto-Börsen-Vergleich (Deutschland), dasselbe Angebot für Kunden in Österreich."
          },
          "regulierung": {
            "url": "https://www.finanzfluss.de/vergleich/krypto-boersen/",
            "stand": "14.09.2026",
            "hinweis": "Finanzfluss Krypto-Börsen-Vergleich (Deutschland), dasselbe Angebot für Kunden in Österreich."
          },
          "sicherheit": {
            "url": "https://www.finanzfluss.de/vergleich/krypto-boersen/",
            "stand": "14.09.2026",
            "hinweis": "Finanzfluss Krypto-Börsen-Vergleich (Deutschland), dasselbe Angebot für Kunden in Österreich."
          },
          "einzahlung": {
            "url": "https://www.finanzfluss.de/vergleich/krypto-boersen/",
            "stand": "14.09.2026",
            "hinweis": "Finanzfluss Krypto-Börsen-Vergleich (Deutschland), dasselbe Angebot für Kunden in Österreich."
          },
          "mindestbetrag": {
            "url": "https://www.finanzfluss.de/vergleich/krypto-boersen/",
            "stand": "14.09.2026",
            "hinweis": "Finanzfluss Krypto-Börsen-Vergleich (Deutschland), dasselbe Angebot für Kunden in Österreich."
          }
        },
        "finanzPunkte": {
          "gebuehren": 30,
          "transparenz": 0,
          "transferkosten": 40,
          "sicherheit": 50,
          "verifizierung": 40,
          "bezahlmethoden": 50,
          "mica": 30,
          "sparplan": 20,
          "mindestbetrag": 20,
          "abzug": 0
        }
      },
      {
        "id": "finst-standard-at",
        "name": "Finst",
        "produkt": "Standard",
        "domain": "finst.com",
        "haus": "finst",
        "werte": {
          "zinsfreiAbStart": "gut",
          "echteCoins": "gut",
          "eigeneWallet": "gut",
          "zinsfreiesModell": "gut",
          "anzahlCoins": "400+",
          "gesamtkosten": "0,75€",
          "transparenteKosten": "ja",
          "auszahlungBitcoin": "2,61 €",
          "sparplan": true,
          "regulierung": "MiCA-Lizenz (Niederlande)",
          "sicherheit": "2FA mit gekoppelter App (Gerätebindung)",
          "einzahlung": "SEPA-Echtzeitüberweisung",
          "mindestbetrag": "0,05€"
        },
        "quellen": {
          "zinsfreiAbStart": {
            "url": "https://finst.com/de/staking",
            "stand": "25.11.2026",
            "hinweis": "Schriftlich bestätigt vom Finst-Team am 25.11.2026: „Nein. Der Kontostand auf Ihrem Konto ist nicht zinsbringend. Wir bieten Staking an, das es Kunden ermöglicht, Belohnungen für ihre Kryptowährungen zu erhalten, dies ist jedoch standardmäßig deaktiviert und muss vom Kunden aktiviert werden“ und „Nein. Wir bieten keine Überziehungsmöglichkeit oder Kreditlinie an.“ Beleg aus dem deutschen Vergleich, dasselbe Produkt für Kunden in Österreich: Wie starte ich mit dem Staking bei Finst? Das Staking von Kryptowährungen bei Finst ist ganz einfach. Sobald du deine Lieblingskryptowährung gekauft hast, kannst du das Staking mit einem Klick direkt in deinem Finst-Konto aktivieren. Ab dann erhältst du automatisch wöchentlich Staking-Rewards."
          },
          "echteCoins": {
            "url": "https://help.finst.com/de/article/wie-kann-ich-kryptowahrungen-an-eine-externe-wallet-auszahlen-abheben-1x588wu/",
            "stand": "27.09.2026",
            "hinweis": "Beleg aus dem deutschen Vergleich, dasselbe Produkt für Kunden in Österreich: Auszahlung auf eine eigene Wallet ist laut Anbieter möglich, das geht nur mit echten Coins: „Es ist möglich, deine Krypto an verschiedene Exchanges oder persönliche Wallets zu senden.“ Ersetzt am 27.09.2026 den Finanzfluss-Vergleich als Quelle."
          },
          "eigeneWallet": {
            "url": "https://help.finst.com/de/article/wie-kann-ich-kryptowahrungen-an-eine-externe-wallet-auszahlen-abheben-1x588wu/",
            "stand": "27.09.2026",
            "hinweis": "Beleg aus dem deutschen Vergleich, dasselbe Produkt für Kunden in Österreich: „Es ist möglich, deine Krypto an verschiedene Exchanges oder persönliche Wallets zu senden.“ Einschränkung laut Anbieter: „Abhebungen auf selbst gehostete Wallets (z. B. Ledger, MetaMask usw.) sind weiterhin möglich.“ Ersetzt am 27.09.2026 den Finanzfluss-Vergleich als Quelle."
          },
          "zinsfreiesModell": {
            "url": "https://finst.com/de/fees",
            "stand": "20.09.2026",
            "hinweis": "Beleg aus dem deutschen Vergleich, dasselbe Produkt für Kunden in Österreich: Gebühr (%) 0,15% ... Kein extra Spread. Kostenlose Ein- und Auszahlungen. Keine Inaktivitätsgebühren. Keine Verwahrgebühren. Kein Mindesthandelsbetrag."
          },
          "anzahlCoins": {
            "url": "https://www.finanzfluss.de/vergleich/krypto-boersen/",
            "stand": "14.09.2026",
            "hinweis": "Finanzfluss Krypto-Börsen-Vergleich (Deutschland), dasselbe Angebot für Kunden in Österreich."
          },
          "gesamtkosten": {
            "url": "https://www.finanzfluss.de/vergleich/krypto-boersen/",
            "stand": "14.09.2026",
            "hinweis": "Finanzfluss Krypto-Börsen-Vergleich (Deutschland), dasselbe Angebot für Kunden in Österreich."
          },
          "transparenteKosten": {
            "url": "https://www.finanzfluss.de/vergleich/krypto-boersen/",
            "stand": "14.09.2026",
            "hinweis": "Finanzfluss Krypto-Börsen-Vergleich (Deutschland), dasselbe Angebot für Kunden in Österreich."
          },
          "auszahlungBitcoin": {
            "url": "https://www.finanzfluss.de/vergleich/krypto-boersen/",
            "stand": "14.09.2026",
            "hinweis": "Finanzfluss Krypto-Börsen-Vergleich (Deutschland), dasselbe Angebot für Kunden in Österreich."
          },
          "sparplan": {
            "url": "https://www.finanzfluss.de/vergleich/krypto-boersen/",
            "stand": "14.09.2026",
            "hinweis": "Finanzfluss Krypto-Börsen-Vergleich (Deutschland), dasselbe Angebot für Kunden in Österreich."
          },
          "regulierung": {
            "url": "https://www.finanzfluss.de/vergleich/krypto-boersen/",
            "stand": "14.09.2026",
            "hinweis": "Finanzfluss Krypto-Börsen-Vergleich (Deutschland), dasselbe Angebot für Kunden in Österreich."
          },
          "sicherheit": {
            "url": "https://finst.com/en/security",
            "stand": "07.12.2026",
            "hinweis": "Beleg aus dem deutschen Vergleich, dasselbe Produkt für Kunden in Österreich. Finst-Sicherheitsseite, abgerufen am 07.12.2026 (englisch): „2-Factor Authentication (2FA) is enabled by default to protect you and your assets“ und „Pair your account with trusted devices, ensuring that only you have access to your account and assets.“ Finst-Hilfe „Does Finst offer Two-Factor Authentication (2FA)?“ (Stand der Seite 26.03.2023): „you’ll need either a confirmation from a paired device (App) or an SMS code“; auf dem gekoppelten Gerät zählen Sicherheitszertifikat und PIN, Fingerabdruck oder Gesichtserkennung, im Web-Login wird ein QR-Code mit der App gescannt („only the owner of the phone can ever access the account“), der SMS-Code ist der Ersatz. Finst-Ratgeber vom 27.08.2025: „Link your account to trusted devices so that only you have access to your account and assets.“ Ersetzt „2FA per SMS“ aus dem Finanzfluss-Vergleich (Stand 14.09.2026)."
          },
          "einzahlung": {
            "url": "https://www.finanzfluss.de/vergleich/krypto-boersen/",
            "stand": "14.09.2026",
            "hinweis": "Finanzfluss Krypto-Börsen-Vergleich (Deutschland), dasselbe Angebot für Kunden in Österreich."
          },
          "mindestbetrag": {
            "url": "https://www.finanzfluss.de/vergleich/krypto-boersen/",
            "stand": "14.09.2026",
            "hinweis": "Finanzfluss Krypto-Börsen-Vergleich (Deutschland), dasselbe Angebot für Kunden in Österreich."
          }
        },
        "finanzPunkte": {
          "gebuehren": 100,
          "transparenz": 100,
          "transferkosten": 40,
          "sicherheit": 50,
          "verifizierung": 40,
          "bezahlmethoden": 50,
          "mica": 30,
          "sparplan": 20,
          "mindestbetrag": 20,
          "abzug": 0
        },
        "link": "/out/finst-at"
      },
      {
        "id": "trade-republic-krypto-at",
        "name": "Trade Republic",
        "produkt": "Krypto",
        "domain": "traderepublic.com",
        "haus": "trade-republic",
        "werte": {
          "zinsfreiAbStart": "gut",
          "echteCoins": null,
          "eigeneWallet": null,
          "zinsfreiesModell": null,
          "anzahlCoins": "50+",
          "gesamtkosten": "4,90€",
          "transparenteKosten": "nein",
          "auszahlungBitcoin": "0,13 €",
          "sparplan": true,
          "regulierung": "MiCA-Lizenz (Deutschland)",
          "sicherheit": "2FA mit TOTP",
          "einzahlung": "SEPA-Echtzeitüberweisung, Kreditkarte",
          "mindestbetrag": "1€"
        },
        "quellen": {
          "zinsfreiAbStart": {
            "url": "https://traderepublic.com/de-at/zinsen",
            "stand": "23.11.2026",
            "hinweis": "Trade Republic Österreich: „Aktiviere die Zinsfunktion in der App und erhalte Zinsen auf dein gesamtes Cash.“ Zinsen laufen erst nach eigener Aktivierung."
          },
          "anzahlCoins": {
            "url": "https://www.finanzfluss.de/vergleich/krypto-boersen/",
            "stand": "14.09.2026",
            "hinweis": "Finanzfluss Krypto-Börsen-Vergleich (Deutschland), dasselbe Angebot für Kunden in Österreich."
          },
          "gesamtkosten": {
            "url": "https://www.finanzfluss.de/vergleich/krypto-boersen/",
            "stand": "14.09.2026",
            "hinweis": "Finanzfluss Krypto-Börsen-Vergleich (Deutschland), dasselbe Angebot für Kunden in Österreich."
          },
          "transparenteKosten": {
            "url": "https://www.finanzfluss.de/vergleich/krypto-boersen/",
            "stand": "14.09.2026",
            "hinweis": "Finanzfluss Krypto-Börsen-Vergleich (Deutschland), dasselbe Angebot für Kunden in Österreich."
          },
          "auszahlungBitcoin": {
            "url": "https://www.finanzfluss.de/vergleich/krypto-boersen/",
            "stand": "14.09.2026",
            "hinweis": "Finanzfluss Krypto-Börsen-Vergleich (Deutschland), dasselbe Angebot für Kunden in Österreich."
          },
          "sparplan": {
            "url": "https://www.finanzfluss.de/vergleich/krypto-boersen/",
            "stand": "14.09.2026",
            "hinweis": "Finanzfluss Krypto-Börsen-Vergleich (Deutschland), dasselbe Angebot für Kunden in Österreich."
          },
          "regulierung": {
            "url": "https://www.finanzfluss.de/vergleich/krypto-boersen/",
            "stand": "14.09.2026",
            "hinweis": "Finanzfluss Krypto-Börsen-Vergleich (Deutschland), dasselbe Angebot für Kunden in Österreich."
          },
          "sicherheit": {
            "url": "https://www.finanzfluss.de/vergleich/krypto-boersen/",
            "stand": "14.09.2026",
            "hinweis": "Finanzfluss Krypto-Börsen-Vergleich (Deutschland), dasselbe Angebot für Kunden in Österreich."
          },
          "einzahlung": {
            "url": "https://www.finanzfluss.de/vergleich/krypto-boersen/",
            "stand": "14.09.2026",
            "hinweis": "Finanzfluss Krypto-Börsen-Vergleich (Deutschland), dasselbe Angebot für Kunden in Österreich."
          },
          "mindestbetrag": {
            "url": "https://www.finanzfluss.de/vergleich/krypto-boersen/",
            "stand": "14.09.2026",
            "hinweis": "Finanzfluss Krypto-Börsen-Vergleich (Deutschland), dasselbe Angebot für Kunden in Österreich."
          }
        },
        "finanzPunkte": {
          "gebuehren": 50,
          "transparenz": 0,
          "transferkosten": 40,
          "sicherheit": 50,
          "verifizierung": 40,
          "bezahlmethoden": 50,
          "mica": 30,
          "sparplan": 20,
          "mindestbetrag": 20,
          "abzug": 0
        }
      },
      {
        "id": "bitvavo-standard-at",
        "name": "Bitvavo",
        "produkt": "Standard",
        "domain": "bitvavo.com",
        "haus": "bitvavo",
        "werte": {
          "zinsfreiAbStart": "gut",
          "echteCoins": "gut",
          "eigeneWallet": "gut",
          "zinsfreiesModell": "gut",
          "anzahlCoins": "400+",
          "gesamtkosten": "1,30€",
          "transparenteKosten": "ja",
          "auszahlungBitcoin": "1,27 €",
          "sparplan": true,
          "regulierung": "MiCA-Lizenz (Niederlande)",
          "sicherheit": "2FA mit TOTP, Anti-Phishing Code",
          "einzahlung": "SEPA-Echtzeitüberweisung, Kreditkarte, PayPal",
          "mindestbetrag": "5€"
        },
        "quellen": {
          "zinsfreiAbStart": {
            "url": "https://bitvavo.com/de/earn",
            "stand": "24.09.2026",
            "hinweis": "Beleg aus dem deutschen Vergleich, dasselbe Produkt für Kunden in Österreich: Bitvavo auf der eigenen Earn-Seite: „Einmalige Aktivierung — Aktiviere Auto Earn im Earn Hub vom Account-Menü aus, um automatisch mit über 65 berechtigten Kryptowährungen zu verdienen.“ Der Knopf heißt „Staking aktivieren“. Ohne diese Aktivierung läuft kein Ertrag. Deckt sich mit der schriftlichen Antwort von Bitvavo vom 18.09.2026 (Ticket #1934199)."
          },
          "echteCoins": {
            "url": "https://support.bitvavo.com/hc/de/articles/4405186610193-Wie-kann-ich-Kryptow%C3%A4hrungen-von-meinem-Bitvavo-Account-auf-meine-externe-Wallet-auszahlen-senden",
            "stand": "27.09.2026",
            "hinweis": "Beleg aus dem deutschen Vergleich, dasselbe Produkt für Kunden in Österreich: Auszahlung auf eine eigene Wallet ist laut Anbieter möglich, das geht nur mit echten Coins: „Sobald diese beiden Schritte erledigt sind, kannst du deine Kryptowährung an deine externe Wallet senden, indem du die unten beschriebenen Schritte befolgst.“ Ersetzt am 27.09.2026 den Finanzfluss-Vergleich als Quelle."
          },
          "eigeneWallet": {
            "url": "https://support.bitvavo.com/hc/de/articles/4405186610193-Wie-kann-ich-Kryptow%C3%A4hrungen-von-meinem-Bitvavo-Account-auf-meine-externe-Wallet-auszahlen-senden",
            "stand": "27.09.2026",
            "hinweis": "Beleg aus dem deutschen Vergleich, dasselbe Produkt für Kunden in Österreich: „Sobald diese beiden Schritte erledigt sind, kannst du deine Kryptowährung an deine externe Wallet senden, indem du die unten beschriebenen Schritte befolgst.“ Ersetzt am 27.09.2026 den Finanzfluss-Vergleich als Quelle."
          },
          "zinsfreiesModell": {
            "url": "https://support.bitvavo.com/hc/de/articles/4405243949841-Staking-at-Bitvavo",
            "stand": "21.09.2026",
            "hinweis": "Beleg aus dem deutschen Vergleich, dasselbe Produkt für Kunden in Österreich: Schriftlich bestätigt vom Bitvavo-Kundenservice am 18.09.2026 (Ticket #1934199): „es gibt bei uns kein Kontomodell, das automatisch Zinsen auf ungenutztes Euro-Guthaben generiert“. „Auto Earn“ ist „nicht automatisch aktiv“, Margin- und Hebelhandel sind „bei Kontoeröffnung nicht aktiviert“."
          },
          "anzahlCoins": {
            "url": "https://www.finanzfluss.de/vergleich/krypto-boersen/",
            "stand": "14.09.2026",
            "hinweis": "Finanzfluss Krypto-Börsen-Vergleich (Deutschland), dasselbe Angebot für Kunden in Österreich."
          },
          "gesamtkosten": {
            "url": "https://www.finanzfluss.de/vergleich/krypto-boersen/",
            "stand": "14.09.2026",
            "hinweis": "Finanzfluss Krypto-Börsen-Vergleich (Deutschland), dasselbe Angebot für Kunden in Österreich."
          },
          "transparenteKosten": {
            "url": "https://www.finanzfluss.de/vergleich/krypto-boersen/",
            "stand": "14.09.2026",
            "hinweis": "Finanzfluss Krypto-Börsen-Vergleich (Deutschland), dasselbe Angebot für Kunden in Österreich."
          },
          "auszahlungBitcoin": {
            "url": "https://www.finanzfluss.de/vergleich/krypto-boersen/",
            "stand": "14.09.2026",
            "hinweis": "Finanzfluss Krypto-Börsen-Vergleich (Deutschland), dasselbe Angebot für Kunden in Österreich."
          },
          "sparplan": {
            "url": "https://www.finanzfluss.de/vergleich/krypto-boersen/",
            "stand": "14.09.2026",
            "hinweis": "Finanzfluss Krypto-Börsen-Vergleich (Deutschland), dasselbe Angebot für Kunden in Österreich."
          },
          "regulierung": {
            "url": "https://www.finanzfluss.de/vergleich/krypto-boersen/",
            "stand": "14.09.2026",
            "hinweis": "Finanzfluss Krypto-Börsen-Vergleich (Deutschland), dasselbe Angebot für Kunden in Österreich."
          },
          "sicherheit": {
            "url": "https://www.finanzfluss.de/vergleich/krypto-boersen/",
            "stand": "14.09.2026",
            "hinweis": "Finanzfluss Krypto-Börsen-Vergleich (Deutschland), dasselbe Angebot für Kunden in Österreich."
          },
          "einzahlung": {
            "url": "https://www.finanzfluss.de/vergleich/krypto-boersen/",
            "stand": "14.09.2026",
            "hinweis": "Finanzfluss Krypto-Börsen-Vergleich (Deutschland), dasselbe Angebot für Kunden in Österreich."
          },
          "mindestbetrag": {
            "url": "https://www.finanzfluss.de/vergleich/krypto-boersen/",
            "stand": "14.09.2026",
            "hinweis": "Finanzfluss Krypto-Börsen-Vergleich (Deutschland), dasselbe Angebot für Kunden in Österreich."
          }
        },
        "finanzPunkte": {
          "gebuehren": 100,
          "transparenz": 100,
          "transferkosten": 40,
          "sicherheit": 50,
          "verifizierung": 40,
          "bezahlmethoden": 50,
          "mica": 30,
          "sparplan": 20,
          "mindestbetrag": 15,
          "abzug": 0
        }
      }
    ],
  },
  "edelmetalle": {
    entwurf: false,
    stand: "01.12.2026",
    quellenHinweis: "Basis: Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026. Royal Mint Gold-ETC: in Österreich registriert nach der Liste von HANetf, kaufbar nach der Liste des Anbieters, justETF Österreich oder dem deutschen Vergleich bei demselben Depot. Die sieben Edelmetall-ETCs von Invesco und WisdomTree: Österreich genannt in den Prospekten der Emittenten (04.06.2026 und 06.03.2026). Halal-ETFs und Fonds: Zulassung im FMA-Register, abgefragt am 01.12.2026. Eigene Halal-Prüfung mit Anbieter-Belegen.",
    einleitung: ["Gold kaufst du im Depot als Wertpapier, hinter jedem Anteil liegt echtes Gold im Tresor. Ich habe {anzahl} Depots verglichen, in denen du mit Wohnsitz in Österreich den Royal Mint Gold-ETC kaufen kannst. Wie Gewinne daraus in Österreich besteuert werden, klärst du am besten mit einem Steuerberater."],
    reihenfolge: ["traders-place-depot-gold-at", "trade-republic-depot-gold-at", "smartbroker-plus-depot-gold-at", "flatex-depot-gold-at", "scalable-capital-depot-gold-at", "bitpanda-depot-gold-at", "trading-212-depot-gold-at", "dkb-depot-gold-at", "dadat-depot-gold-at"],
    /* SEO106 K-Titel: die deutsche H1 „Edelmetalle kaufen 2026: Gold und Silber im Depot“ nennt Silber; in Österreich zählt nur Gold (DACH1 Prüfung 2, S-8). */
    titel: "Edelmetalle kaufen 2026: Gold im Depot",
    untertitel: "Welcher Broker passt, wenn du Gold islamkonform kaufen willst",
    seoText: "Wo kannst du Gold halal kaufen? {anzahl} Depots für Österreich im Vergleich: ohne Zinsen nutzbar, mit dem Royal Mint Gold-ETC und den Kosten pro Kauf in Euro.",
    anteilN: {"halalEtfsFonds": 6, "halalSukuk": 1, "halalEdelmetalle": 8},
    kriterien: [{"titel": "Ohne Zinsen nutzbar", "text": "Liegt dein Guthaben ohne Zins, oder lassen sich die Zinsen abschalten? Nur solche Depots stehen in diesem Vergleich."}, {"titel": "Royal Mint kaufbar", "text": "Kannst du dort den Royal Mint Gold-ETC kaufen? Er ist in Österreich registriert, nur solche Depots stehen hier."}, {"titel": "Halal-Anlagen im selben Depot", "text": "Bekommst du im selben Depot auch Halal-ETFs und Fonds, den Sukuk-ETF und die weiteren Edelmetall-ETCs, die in Österreich zugelassen sind? Gold gehört zum Anlegen, du brauchst dafür kein zweites Depot."}, {"titel": "Kosten pro Kauf", "text": "Was kostet dich ein Kauf? Es zählen Depotgebühr, Orderkosten, Steuerabführung, Handelsplätze, Kundenservice-Wege und der Sitz der depotführenden Bank in Deutschland oder Österreich, die letzten drei nur mit Beleg vom Anbieter. Bei den Handelsplätzen reicht ein Handelsplatz im Inland."}],
    anbieter: [
      {
        "id": "traders-place-depot-gold-at",
        "name": "Traders Place",
        "produkt": "Depot",
        "domain": "tradersplace.de",
        "haus": "traders-place",
        "werte": {
          "zinsfreiAbStart": "gut",
          "halalEtfsFonds": "6 von 6",
          "halalSukuk": "1 von 1",
          "halalEdelmetalle": "8 von 8",
          "depotgebuehr": "0€",
          "orderkosten": "0,95€ je Order unter 500€, ab 500€: 0€",
          "etfSparplanKosten": "0€",
          "sparrate": "1€ bis 7.500€",
          "intervalle": "Woche, Zweiwöchentlich, Monat, Zweimonatlich, Quartal, Halbjahr, Jahr",
          "kundenservice": "E-Mail, Telefon, Chat",
          "handelsplaetze": "AT, Europa (ex-AT), USA, Sonstige, OTC",
          "kapest": false,
          "appIos": "4,3 / 5",
          "royalMint": "ja"
        },
        "quellen": {
          "zinsfreiAbStart": {
            "url": "https://tradersplace.de/konditionen",
            "stand": "09.12.2026",
            "hinweis": "Beleg aus dem deutschen Vergleich, dasselbe Produkt für Kunden in Österreich: Reiter Kontokonditionen, „Zinssätze Verrechnungskonto … EUR-Verrechnungskonto Guthabenzinssatz 0% p.a. … Fremdwährungs-Verrechnungskonto (USD, CHF, GBP) Guthabenzinssatz 0% p.a.“ / Zinskonto (tradersplace.de/angebot/uebersicht/zinskonto): „Um das Zinskonto zu eröffnen, benötigst du ein Traders Place Depot. Einzahlungen auf das Zinskonto können nur von deinem bestehenden Traders Place Verrechnungskonto erfolgen“"
          },
          "orderkosten": {
            "url": "https://tradersplace.de/konditionen",
            "stand": "09.12.2026",
            "hinweis": "Beleg aus dem deutschen Vergleich, dasselbe Produkt für Kunden in Österreich: Handelsplatz gettex: „Gebühr je Order bei Aktien, ETFs, Fonds und Anleihen“ „€ 0,00“, „Gebühr bei Orders unter € 500,- Kurswert“ „€ 0,95“."
          },
          "etfSparplanKosten": {
            "url": "https://tradersplace.de/konditionen",
            "stand": "09.12.2026",
            "hinweis": "Beleg aus dem deutschen Vergleich, dasselbe Produkt für Kunden in Österreich: „Sparpläne in ETFs und Fonds unserer Premium Partner Amundi, DWS, DJE, DWS xtrackers, iShares und Vanguard“ „€ 0,00“, „Sonstige Sparpläne in ETFs und Fonds“ „€ 0,50“."
          },
          "kapest": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 23.11.2026: „Steuereinfach in Österreich“ nein. Die KESt führst du über die Steuererklärung selbst ab."
          },
          "appIos": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 23.11.2026"
          },
          "handelsplaetze": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 23.11.2026"
          },
          "royalMint": {
            "url": "https://www.tradersplace.de/wertpapiersuche",
            "stand": "04.11.2026",
            "hinweis": "Kaufbar: Royal Mint Physical Gold ETC (XS2115336336). Traders Place Wertpapiersuche (deutscher Vergleich, dasselbe Depot). In Österreich registriert laut HANetf (Registrations: Austria). Die übrigen Edelmetall-ETCs zählen in Österreich erst mit Beleg der Zulassung."
          },
          "halalEtfsFonds": {
            "url": "https://www.tradersplace.de/wertpapiersuche",
            "stand": "22.12.2026",
            "hinweis": "Kaufbar: alle sechs. Traders Place Wertpapiersuche (tradersplace.de/wertpapiersuche, deutscher Vergleich, dasselbe Depot), Beleg vom 16.10.2026 für iShares MSCI World Islamic, Invesco Dow Jones Islamic Global Developed Markets, Invesco MSCI ACWI Islamic, HANetf Saturna Al-Kawthar Global Focused Equity und Comgest Growth Europe S. Neu am 22.12.2026, 09:12: Die Wertpapiersuche findet den Franklin Shariah Technology Fund (ISIN LU2458330086), „Franklin Shariah Technology Fund - A (acc) USD, Fonds, USD 18,25“, dazu gettex EUR 16,97; am 16.10.2026 stand er dort noch nicht im Angebot. Die Suche zeigt auch Börsenplätze, ein Kaufauftrag wurde nicht getestet (derselbe Maßstab wie beim Beleg vom 16.10.). Den Ausgabeaufschlag des Franklin belegt Traders Place nicht, er zählt darum in der Note wie bei vollem Aufschlag halb (Elias, 15.09.2026, wie bei flatex): 5,5 von 6 Punkten. " + AT_ETF_UNIVERSUM
          },
          "halalSukuk": {
            "url": "https://www.tradersplace.de/wertpapiersuche",
            "stand": "16.10.2026",
            "hinweis": "Kaufbar: iShares USD Sukuk. Traders Place Wertpapiersuche (deutscher Vergleich, dasselbe Depot), Beleg vom 16.10.2026. " + AT_SUKUK_UNIVERSUM
          },
          "halalEdelmetalle": {
            "url": "https://www.tradersplace.de/wertpapiersuche",
            "stand": "04.11.2026",
            "hinweis": "Kaufbar: Invesco Physical Gold, Invesco Physical Silver, WisdomTree Physical Gold, WisdomTree Core Physical Gold, WisdomTree Physical Swiss Gold, WisdomTree Physical Silver, WisdomTree Core Physical Silver, Royal Mint Physical Gold ETC. Traders Place Wertpapiersuche (deutscher Vergleich, dasselbe Depot), Belege vom 16.10.2026 und, für den Royal Mint, vom 04.11.2026. " + AT_METALL_UNIVERSUM
          }
        },
        "finanzPunkte": {
          "depotgebuehr": 16,
          "etfSparplanProzent": 6,
          "etfSparplanPauschal": 4,
          "orderProzent": 3,
          "orderPauschal": 6,
          "mindestsparrate": 3,
          "maximalsparrate": 0.667,
          "intervalle": 2.5,
          "handelsplaetze": 2,
          "kapest": 0,
          "kundenservice": 5,
          "app": 5,
          "abzug": 0
        },
        "halalAnlagenPunkte": {
          "halalEtfsFonds": 5.5,
          "halalSukuk": 1,
          "halalEdelmetalle": 8
        },
        "link": "/out/traders-place-at"
      },
      {
        "id": "smartbroker-plus-depot-gold-at",
        "name": "Smartbroker+",
        "produkt": "Depot",
        "domain": "smartbrokerplus.de",
        "haus": "smartbroker",
        "link": "/out/smartbroker-at",
        "werte": {
          "zinsfreiAbStart": "gut",
          "halalEtfsFonds": "6 von 6",
          "halalSukuk": "1 von 1",
          "halalEdelmetalle": "8 von 8",
          "depotgebuehr": "0€",
          "orderkosten": "1€ je Order unter 500€, ab 500€: 0€",
          "etfSparplanKosten": "0€",
          "sparrate": "1€ bis 5.000€",
          "intervalle": "Monat, Zweimonatlich, Quartal, Halbjahr, Jahr",
          "kundenservice": "E-Mail, Telefon, Chat",
          "handelsplaetze": "AT, Europa (ex-AT), USA, Sonstige, OTC",
          "kapest": false,
          "appIos": "4,2 / 5",
          "royalMint": "ja"
        },
        "quellen": {
          "zinsfreiAbStart": {
            "url": "https://www.smartbrokerplus.de/de-de/konditionen/",
            "stand": "25.11.2026",
            "hinweis": "Beleg aus dem deutschen Vergleich, dasselbe Produkt für Kunden in Österreich: Konditionen: „Wertpapierverwahrung und Kontoführung (Baader): Depotführung inklusive Nebendepots kostenlos, Kontoführung inklusive Währungskonten kostenlos“; Guthabenzinsen werden nur unter „Zinskonto (Baader)“ genannt: „Zinssatz für Guthaben auf dem Zinskonto 2,25 % p.a.“ / Zinskonto-Seite: „auf das Guthaben auf einem separat zu eröffnendem Zinskonto“ Für Kunden in Österreich schriftlich bestätigt vom Smartbroker-Kundenservice am 25.11.2026: „Ein Wertpapierkredit wird nicht automatisch eingerichtet. Diesen müssen Sie bei Bedarf eigenständig beantragen.“"
          },
          "orderkosten": {
            "url": "https://www.smartbrokerplus.de/de-de/konditionen/",
            "stand": "06.10.2026",
            "hinweis": "Beleg aus dem deutschen Vergleich, dasselbe Produkt für Kunden in Österreich: Transaktionspreise, gettex (Aktien, Anleihen, ETFs/ETPs, Fonds): „0 EUR (ab 500 EUR Ordervolumen)“, „1 EUR (bis 499,99 EUR Ordervolumen)“."
          },
          "kapest": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 23.11.2026: „Steuereinfach in Österreich“ nein. Die KESt führst du über die Steuererklärung selbst ab."
          },
          "appIos": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 23.11.2026"
          },
          "handelsplaetze": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 23.11.2026"
          },
          "royalMint": {
            "url": "https://www.smartbrokerplus.de/api/data/tradeable-assets/?q=XS2115336336",
            "stand": "04.11.2026",
            "hinweis": "Kaufbar: Royal Mint Physical Gold ETC (XS2115336336). Smartbroker+ Wertpapierliste (deutscher Vergleich, dasselbe Depot). In Österreich registriert laut HANetf (Registrations: Austria). Die übrigen Edelmetall-ETCs zählen in Österreich erst mit Beleg der Zulassung."
          },
          "halalEtfsFonds": {
            "url": "https://www.smartbrokerplus.de/api/data/tradeable-assets/?q=IE00B27YCN58",
            "stand": "01.12.2026",
            "hinweis": "Kaufbar: iShares MSCI World Islamic, Invesco Dow Jones Islamic Global Developed Markets, Invesco MSCI ACWI Islamic, HANetf Saturna Al-Kawthar Global Focused Equity, Comgest Growth Europe S, Franklin Shariah Technology Fund. Smartbroker+, Wertpapier-Schnittstelle je ISIN abgefragt am 01.12.2026: Alle sechs sind handelbar. Smartbroker+ führt keine eigene Österreich-Liste, es gilt die deutsche Plattform, die Kunden aus Österreich aufnimmt. " + AT_ETF_UNIVERSUM
          },
          "halalSukuk": {
            "url": "https://www.smartbrokerplus.de/api/data/tradeable-assets/?q=IE000929U2U9",
            "stand": "01.12.2026",
            "hinweis": "Kaufbar: iShares USD Sukuk. Smartbroker+, Wertpapier-Schnittstelle je ISIN abgefragt am 01.12.2026: handelbar. Deutsche Plattform, die Kunden aus Österreich aufnimmt. " + AT_SUKUK_UNIVERSUM
          },
          "halalEdelmetalle": {
            "url": "https://www.smartbrokerplus.de/api/data/tradeable-assets/?q=IE00B579F325",
            "stand": "01.12.2026",
            "hinweis": "Kaufbar: Invesco Physical Gold, Invesco Physical Silver, WisdomTree Physical Gold, WisdomTree Core Physical Gold, WisdomTree Physical Swiss Gold, WisdomTree Physical Silver, WisdomTree Core Physical Silver, Royal Mint Physical Gold ETC. Smartbroker+, Wertpapier-Schnittstelle je ISIN abgefragt am 01.12.2026: Alle acht sind handelbar. Deutsche Plattform, die Kunden aus Österreich aufnimmt. " + AT_METALL_UNIVERSUM
          }
        },
        "finanzPunkte": {
          "depotgebuehr": 16,
          "etfSparplanProzent": 6,
          "etfSparplanPauschal": 4,
          "orderProzent": 3,
          "orderPauschal": 6,
          "mindestsparrate": 3,
          "maximalsparrate": 0.667,
          "intervalle": 2.5,
          "handelsplaetze": 2,
          "kapest": 0,
          "kundenservice": 5,
          "app": 5,
          "abzug": 0
        },
        "halalAnlagenPunkte": {
          "halalEtfsFonds": 6,
          "halalSukuk": 1,
          "halalEdelmetalle": 8
        }
      },
      {
        "id": "trade-republic-depot-gold-at",
        "name": "Trade Republic",
        "produkt": "Depot",
        "domain": "traderepublic.com",
        "haus": "trade-republic",
        "werte": {
          "zinsfreiAbStart": "gut",
          "halalEtfsFonds": "4 von 6",
          "halalSukuk": "1 von 1",
          "halalEdelmetalle": "8 von 8",
          "depotgebuehr": "0 €",
          "orderkosten": "1 € (Wiener Börse 2 €)",
          "etfSparplanKosten": "0 €",
          "sparrate": "1 € bis 10.000 €",
          "intervalle": "Woche, Zweiwöchentlich, Monat, Quartal",
          "handelsplaetze": "AT, Europa (ex-AT), USA, Sonstige, OTC",
          "kapest": true,
          "appIos": "4,4 / 5",
          "kundenservice": "Telefon, Chat",
          "royalMint": "ja"
        },
        "quellen": {
          "depotgebuehr": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 23.11.2026"
          },
          "orderkosten": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 23.11.2026"
          },
          "etfSparplanKosten": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 23.11.2026"
          },
          "sparrate": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 23.11.2026"
          },
          "intervalle": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 23.11.2026"
          },
          "handelsplaetze": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 23.11.2026"
          },
          "kapest": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 23.11.2026"
          },
          "appIos": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 23.11.2026"
          },
          "kundenservice": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 23.11.2026"
          },
          "zinsfreiAbStart": {
            "url": "https://traderepublic.com/de-at/zinsen",
            "stand": "23.11.2026",
            "hinweis": "Trade Republic Österreich, Zinsseite: „Aktiviere die Zinsfunktion in der App und erhalte Zinsen auf dein gesamtes Cash.“ und „Ja, du kannst die Zinsen in der App deaktivieren“. Zinsen laufen also erst nach eigener Aktivierung. Anbieter: „Trade Republic Bank GmbH, Branch Austria, Kärntner Ring 5-7, 1010 Wien“."
          },
          "royalMint": {
            "url": "https://www.justetf.com/at/etf-profile.html?isin=XS2115336336",
            "stand": "23.11.2026",
            "hinweis": "Kaufbar: Royal Mint Physical Gold ETC (XS2115336336). justETF Österreich, Sparplan-Angebote für Österreich, Stand 11/2026: Trade Republic. In Österreich registriert laut HANetf (Registrations: Austria). Die übrigen Edelmetall-ETCs zählen in Österreich erst mit Beleg der Zulassung."
          },
          "halalEtfsFonds": {
            "url": "https://assets.traderepublic.com/assets/files/AT/Instrument_Universe_AT_de.pdf",
            "stand": "01.12.2026",
            "hinweis": "Kaufbar: iShares MSCI World Islamic, Invesco Dow Jones Islamic Global Developed Markets, Invesco MSCI ACWI Islamic, HANetf Saturna Al-Kawthar Global Focused Equity. Nicht im Angebot: Comgest Growth Europe S, Franklin Shariah Technology Fund. Trade Republic, eigene Liste „Handelsuniversum Österreich“ (PDF, abgerufen am 01.12.2026), jede ISIN in der Liste gesucht. Comgest Growth Europe S und Franklin Shariah Technology Fund stehen nicht darin. " + AT_ETF_UNIVERSUM
          },
          "halalSukuk": {
            "url": "https://assets.traderepublic.com/assets/files/AT/Instrument_Universe_AT_de.pdf",
            "stand": "01.12.2026",
            "hinweis": "Kaufbar: iShares USD Sukuk. Trade Republic, eigene Liste „Handelsuniversum Österreich“ (PDF, abgerufen am 01.12.2026), jede ISIN in der Liste gesucht. Comgest Growth Europe S und Franklin Shariah Technology Fund stehen nicht darin. " + AT_SUKUK_UNIVERSUM
          },
          "halalEdelmetalle": {
            "url": "https://assets.traderepublic.com/assets/files/AT/Instrument_Universe_AT_de.pdf",
            "stand": "01.12.2026",
            "hinweis": "Kaufbar: Invesco Physical Gold, Invesco Physical Silver, WisdomTree Physical Gold, WisdomTree Core Physical Gold, WisdomTree Physical Swiss Gold, WisdomTree Physical Silver, WisdomTree Core Physical Silver, Royal Mint Physical Gold ETC. Trade Republic, eigene Liste „Handelsuniversum Österreich“ (PDF, abgerufen am 01.12.2026), jede ISIN in der Liste gesucht. Comgest Growth Europe S und Franklin Shariah Technology Fund stehen nicht darin. " + AT_METALL_UNIVERSUM
          }
        },
        "finanzPunkte": {
          "depotgebuehr": 16,
          "etfSparplanProzent": 6,
          "etfSparplanPauschal": 4,
          "orderProzent": 3,
          "orderPauschal": 4,
          "mindestsparrate": 3,
          "maximalsparrate": 0.667,
          "intervalle": 2.0,
          "handelsplaetze": 2,
          "kapest": 9,
          "kundenservice": 3,
          "app": 5,
          "abzug": 0
        },
        "halalAnlagenPunkte": {
          "halalEtfsFonds": 4,
          "halalSukuk": 1,
          "halalEdelmetalle": 8
        }
      },
      {
        "id": "dkb-depot-gold-at",
        "name": "DKB",
        "produkt": "Depot",
        "domain": "dkb.de",
        "haus": "dkb",
        "werte": {
          "zinsfreiAbStart": "gut",
          "halalEtfsFonds": "3 von 6",
          "halalSukuk": null,
          "halalEdelmetalle": "7 von 8",
          "depotgebuehr": "0€",
          "orderkosten": "10€",
          "etfSparplanKosten": "1,50€",
          "sparrate": "25€ bis 5.000€",
          "intervalle": "Monat, Zweimonatlich, Quartal, Halbjahr, Jahr",
          "kundenservice": "E-Mail, Telefon, Chat",
          "handelsplaetze": "DE, Europa (ex-DE), USA, Sonstige, OTC",
          "kapest": false,
          "appIos": "4,6 / 5",
          "royalMint": "ja"
        },
        "quellen": {
          "kapest": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 23.11.2026: „Der Nachteil ist allerdings, dass ein deutscher Depotanbieter die Kapitalertragsteuer nicht automatisch an das Finanzamt abführt.“ Als deutsche Broker mit steuereinfachem Depot nennt die Seite nur Trade Republic und Flatex. Die DKB hat keine Niederlassung in Österreich, die KESt führst du über die Steuererklärung selbst ab."
          },
          "zinsfreiAbStart": {
            "url": "https://dok.dkb.de/pdf/plv_pk_konten.pdf",
            "stand": "20.09.2026",
            "hinweis": "Beleg aus dem deutschen Vergleich, dasselbe Produkt für Kunden in Österreich: Preis- und Leistungsverzeichnis Konten, Stand 15. September 2026: „Guthabenzinsen (variabel) für Guthaben auf dem Girokonto, Girokonto u18 und Basiskonto 0,00% p. a.“ Kunden mit Wohnsitz in Österreich können das Depot laut Programmbeschreibung der DKB bei FinanceQuality eröffnen (Kampagne DKB-Broker, gelesen 23.11.2026). Verzinst werden bei der DKB nur die getrennten Tagesgeld- und Sparkonten, nicht das Girokonto selbst; eine eigene Fassung für Österreich haben wir nicht gefunden."
          },
          "appIos": {
            "url": "https://www.finanzfluss.de/vergleich/depot/",
            "stand": "14.09.2026",
            "hinweis": "Finanzfluss Depot-Vergleich (Deutschland), App-Bewertung iOS und Android je 4,6 / 5; DKB steht nicht im Österreich-Vergleich von Finanzfluss."
          },
          "royalMint": {
            "url": "https://www.finanzfluss.de/informer/etf/xs2115336336/",
            "stand": "07.11.2026",
            "hinweis": "Kaufbar: Royal Mint Physical Gold ETC (XS2115336336). Finanzfluss Informer nennt die DKB (deutscher Vergleich, dasselbe Depot). In Österreich registriert laut HANetf (Registrations: Austria). Die übrigen Edelmetall-ETCs zählen in Österreich erst mit Beleg der Zulassung."
          },
          "halalEtfsFonds": {
            "url": "https://www.finanzfluss.de/informer/etf/ie00b27ycn58/",
            "stand": "07.11.2026",
            "hinweis": "Kaufbar: iShares MSCI World Islamic, Invesco Dow Jones Islamic Global Developed Markets, HANetf Saturna Al-Kawthar Global Focused Equity. Offen: Invesco MSCI ACWI Islamic, Comgest Growth Europe S, Franklin Shariah Technology Fund. Finanzfluss Informer je ISIN, gelesen am 07.11.2026 (Portal-Beleg, deutscher Vergleich, dasselbe Depot; DKB nimmt laut Programmbeschreibung Kunden mit Wohnsitz Österreich). Invesco MSCI ACWI Islamic, Comgest und Franklin nennt der Informer nicht, ein Beleg der DKB fehlt, deshalb offen. " + AT_ETF_UNIVERSUM
          },
          "halalSukuk": {
            "url": "https://www.finanzfluss.de/informer/etf/ie000929u2u9/",
            "stand": "07.11.2026",
            "hinweis": "Offen: iShares USD Sukuk. Finanzfluss Informer nennt die DKB beim iShares USD Sukuk nicht, ein Beleg der DKB fehlt, deshalb offen. " + AT_SUKUK_UNIVERSUM
          },
          "halalEdelmetalle": {
            "url": "https://www.finanzfluss.de/informer/etf/ie00b43vdt70/",
            "stand": "07.11.2026",
            "hinweis": "Kaufbar: Invesco Physical Silver, WisdomTree Physical Gold, WisdomTree Core Physical Gold, WisdomTree Physical Swiss Gold, WisdomTree Physical Silver, WisdomTree Core Physical Silver, Royal Mint Physical Gold ETC. Offen: Invesco Physical Gold. Finanzfluss Informer je ISIN, gelesen am 07.11.2026 (Portal-Beleg, deutscher Vergleich, dasselbe Depot). Invesco Physical Gold nennt der Informer bei der DKB nicht, ein Beleg der DKB fehlt, deshalb offen. " + AT_METALL_UNIVERSUM
          }
        },
        "finanzPunkte": {
          "depotgebuehr": 16,
          "etfSparplanProzent": 6,
          "etfSparplanPauschal": 1.333,
          "orderProzent": 3,
          "orderPauschal": 0,
          "mindestsparrate": 1,
          "maximalsparrate": 0.667,
          "intervalle": 2.5,
          "handelsplaetze": 2,
          "kapest": 0,
          "kundenservice": 5,
          "app": 5,
          "abzug": 0
        },
        "halalAnlagenPunkte": {
          "halalEtfsFonds": 3,
          "halalEdelmetalle": 7
        },
        "link": "/out/dkb-depot-at"
      },
      {
        "id": "flatex-depot-gold-at",
        "name": "flatex",
        "produkt": "Depot",
        "domain": "flatex.de",
        "haus": "flatex-at",
        "link": "/out/flatex-at",
        "werte": {
          "zinsfreiAbStart": "gut",
          "halalEtfsFonds": "6 von 6",
          "halalSukuk": "1 von 1",
          "halalEdelmetalle": "8 von 8",
          "depotgebuehr": "0 €, exkl. Verwahrgebühr für Xetra-Gold, ADRs, GDRs",
          "orderkosten": "5,90 € bis 3.500 € Ordervolumen (Wien und Deutschland)",
          "etfSparplanKosten": "1,50 € je Ausführung, über 700 Premium-Sparpläne 0 € zzgl. marktüblicher Spreads, Zuwendungen und Produktkosten",
          "sparrate": "25 € bis unbegrenzt",
          "intervalle": "Monat, Quartal, Halbjahr, Jahr",
          "handelsplaetze": "AT, Europa (ex-AT), USA, Sonstige, OTC",
          "kapest": true,
          "appIos": "4,6 / 5",
          "kundenservice": "E-Mail, Telefon",
          "royalMint": "ja"
        },
        "quellen": {
          "depotgebuehr": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 23.11.2026"
          },
          "sparrate": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 23.11.2026"
          },
          "intervalle": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 23.11.2026"
          },
          "handelsplaetze": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 23.11.2026"
          },
          "kapest": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 23.11.2026"
          },
          "appIos": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 23.11.2026"
          },
          "kundenservice": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 23.11.2026"
          },
          "zinsfreiAbStart": {
            "url": "https://konto.flatex.de/formularcenter_at_bank/public/5100100.pdf",
            "stand": "23.11.2026",
            "hinweis": "Preis- und Leistungsverzeichnis der flatexDEGIRO Bank SE Niederlassung Österreich, gültig ab 20.11.2026: „Guthabenzins (freibleibend) 0,00 % p.a.“"
          },
          "orderkosten": {
            "url": "https://www.flatex.at/preise/",
            "stand": "23.11.2026",
            "hinweis": "flatex.at, Preise: 5,90 € je Order bis 3.500 € Ordervolumen an den Börsen Wien und Deutschland."
          },
          "etfSparplanKosten": {
            "url": "https://www.flatex.at/preise/",
            "stand": "23.11.2026",
            "hinweis": "flatex.at, Preise: Sparplan 1,50 € je Ausführung, über 700 Premium-Sparpläne ohne Ausführungsgebühr."
          },
          "royalMint": {
            "url": "https://www.finanzfluss.de/informer/etf/xs2115336336/",
            "stand": "25.11.2026",
            "hinweis": "Kaufbar: Royal Mint Physical Gold ETC (XS2115336336). Finanzfluss Informer, gelesen am 25.11.2026: „Den HANetf The Royal Mint Physical Gold ETC Securities kannst du bei 1822direkt, Bitpanda, Consorsbank, DKB, Flatex, Flatex AT, Freedom24, N26, S Broker, Scalable Capital, Trade Republic, Trading 212 und comdirect mit einem Sparplan besparen.“ Flatex AT steht dort als eigener Broker neben Flatex. Wer das Papier im Sparplan führt, verkauft es auch einzeln. In Österreich registriert laut HANetf (Registrations: Austria). Alle acht ETCs stehen laut flatex.at-Seite Edelmetalle (01.12.2026) zum Kauf, siehe Zelle Edelmetalle."
          },
          "halalEtfsFonds": {
            "url": "https://www.flatex.at/produkte-handel/produkte/etfs/ergebnisse/?tx_ftfondssearch_search%5Bisin%5D=IE00B27YCN58&tx_ftfondssearch_search%5Bcategory%5D=-1",
            "stand": "01.12.2026",
            "hinweis": "Kaufbar: alle sechs. flatex.at Fondsfinder, je ISIN abgefragt am 01.12.2026: iShares MSCI World Islamic, Invesco Dow Jones Islamic, Saturna, Comgest und Franklin mit „Sparplanfähig: Ja“. Invesco MSCI ACWI Islamic (IE000LFC57H7): kein Ergebnis im Fondsfinder, der nur sparplanfähige Produkte führt; Beleg ist die Antwort von flatex Deutschland vom 07.10.2026 (Mail, info@flatex.de): „diese aktuell bei flatex handelbar … Die Produkte können regulär online gekauft werden“. flatex Österreich ist dieselbe Bank (flatexDEGIRO Bank SE, Niederlassung Österreich); Elias wertet sie wie Deutschland (01.12.2026). Den Ausgabeaufschlag der beiden Fonds belegt flatex für Österreich nicht, sie zählen darum in der Note wie bei vollem Aufschlag halb. " + AT_ETF_UNIVERSUM
          },
          "halalSukuk": {
            "url": "https://www.flatex.de/",
            "stand": "07.10.2026",
            "hinweis": "Kaufbar: iShares USD Sukuk (IE000929U2U9). Beleg: Antwort von flatex Deutschland vom 07.10.2026 (Mail, info@flatex.de): „diese aktuell bei flatex handelbar … Die Produkte können regulär online gekauft werden“. Der flatex.at Fondsfinder führt den Fonds nicht, er listet nur sparplanfähige Produkte. flatex Österreich ist dieselbe Bank (flatexDEGIRO Bank SE, Niederlassung Österreich); Elias wertet sie wie Deutschland (01.12.2026). " + AT_SUKUK_UNIVERSUM
          },
          "halalEdelmetalle": {
            "url": "https://www.flatex.at/produkte-handel/produkte/edelmetalle/",
            "stand": "01.12.2026",
            "hinweis": "Kaufbar: alle acht Edelmetall-ETCs. flatex.at, Seite Edelmetalle, Tabellen Gold ETCs und Silber ETCs, abgerufen am 01.12.2026: Invesco Physical Gold (IE00B579F325), Invesco Physical Silver (IE00B43VDT70), WisdomTree Physical Gold (JE00B1VS3770), Core Physical Gold (JE00BN2CJ301), Physical Swiss Gold (JE00B588CD74), Physical Silver (JE00B1VS3333), Core Physical Silver (JE00BQRFDY49), Royal Mint (XS2115336336). " + AT_METALL_UNIVERSUM
          }
        },
        "finanzPunkte": {
          "depotgebuehr": 16,
          "etfSparplanProzent": 6,
          "etfSparplanPauschal": 1.333,
          "orderProzent": 3,
          "orderPauschal": 0,
          "mindestsparrate": 1,
          "maximalsparrate": 1,
          "intervalle": 2.0,
          "handelsplaetze": 2,
          "kapest": 9,
          "kundenservice": 4,
          "app": 5,
          "abzug": 0
        },
        "halalAnlagenPunkte": {
          "halalEtfsFonds": 5,
          "halalSukuk": 1,
          "halalEdelmetalle": 8
        }
      },
      {
        "id": "scalable-capital-depot-gold-at",
        "name": "Scalable Capital",
        "produkt": "Free Broker",
        "domain": "scalable.capital",
        "haus": "scalable-at",
        "link": "/out/scalable-at",
        "werte": {
          "zinsfreiAbStart": "gut",
          "halalEtfsFonds": "3 von 6",
          "halalSukuk": "1 von 1",
          "halalEdelmetalle": "8 von 8",
          "depotgebuehr": "0 €",
          "orderkosten": "0,99 € (gettex), Xetra 1,99 €",
          "etfSparplanKosten": "0 €",
          "sparrate": "1 € bis 5.000 €",
          "intervalle": "Monat, Zweimonatlich, Quartal, Halbjahr, Jahr",
          "handelsplaetze": "Europa (ex-AT)",
          "kapest": true,
          "appIos": "4,6 / 5",
          "kundenservice": "E-Mail, Telefon, Chat",
          "royalMint": "ja"
        },
        "quellen": {
          "depotgebuehr": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 23.11.2026"
          },
          "etfSparplanKosten": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 23.11.2026"
          },
          "sparrate": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 23.11.2026"
          },
          "intervalle": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 23.11.2026"
          },
          "handelsplaetze": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 23.11.2026"
          },
          "appIos": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 23.11.2026"
          },
          "kundenservice": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 23.11.2026"
          },
          "kapest": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 23.11.2026: „Steuereinfach für Neukunden“."
          },
          "orderkosten": {
            "url": "https://at.scalable.capital/trading-gebuehren",
            "stand": "23.11.2026",
            "hinweis": "Scalable Capital Österreich, Trading-Gebühren: 0,99 € je Order über gettex, Xetra 1,99 €."
          },
          "royalMint": {
            "url": "https://www.justetf.com/at/etf-profile.html?isin=XS2115336336",
            "stand": "23.11.2026",
            "hinweis": "Kaufbar: Royal Mint Physical Gold ETC (XS2115336336). justETF Österreich, Sparplan-Angebote für Österreich, Stand 11/2026: Scalable Capital. In Österreich registriert laut HANetf (Registrations: Austria). Die übrigen Edelmetall-ETCs zählen in Österreich erst mit Beleg der Zulassung."
          },
          "zinsfreiAbStart": {
            "url": "https://at.scalable.capital/country-annex-austria",
            "stand": "25.11.2026",
            "hinweis": "Länderanhang Österreich der Scalable Capital Bank GmbH Zweigniederlassung Österreich (Kundendokumente ab 20.11.2026), Preis- und Leistungsverzeichnis Österreich, Verzinsung von Guthaben: „Verrechnungskonten: 0,00 % p.a.“ Zinsübersicht Österreich (at.scalable.capital/zinsuebersicht, gelesen 25.11.2026): Verrechnungskonten „0 % p.a.“, mit und ohne PRIME+. Zinsen gibt es nur auf dem Tagesgeld, einem eigenen Konto (Hilfe Österreich, help.scalable.capital/de-AT, „Wie eröffne ich das Tagesgeldkonto?“): „Nach der Eröffnung erhält Ihr Tagesgeldkonto eine eigene IBAN.“ und für den Zins „müssen Sie Guthaben aktiv auf dieses Konto einzahlen“. Scalable Affiliate-Team, Mail vom 26.11.2026 auf unsere Frage zum Verrechnungskonto in Österreich: „der Mechanismus ist in allen Ländern gleich: Zinsen gibt es nur im separaten Tagesgeldkonto.“ Beleg ~/rebrand/data/vergleiche/belege/scalable/2026-11-26-2a27dea4.txt."
          },
          "halalEtfsFonds": {
            "url": "https://www.justetf.com/at/scalable-capital-etp-universe.html",
            "stand": "01.12.2026",
            "hinweis": "Kaufbar: iShares MSCI World Islamic, Invesco MSCI ACWI Islamic, HANetf Saturna Al-Kawthar Global Focused Equity. Offen: Invesco Dow Jones Islamic Global Developed Markets, Comgest Growth Europe S, Franklin Shariah Technology Fund. justETF Österreich, „Scalable Capital ETF Universum“ (Stand der Liste 30.11.2026, abgerufen am 01.12.2026). Invesco Dow Jones Islamic: Die deutsche Seite von Scalable nennt ihn (Beleg vom 15.09.2026), das Universum nicht, deshalb offen. Comgest und Franklin: Das Universum führt keine Fonds, ein Beleg von Scalable für Österreich fehlt. " + AT_ETF_UNIVERSUM
          },
          "halalSukuk": {
            "url": "https://www.justetf.com/at/scalable-capital-etp-universe.html",
            "stand": "01.12.2026",
            "hinweis": "Kaufbar: iShares USD Sukuk. justETF Österreich, „Scalable Capital ETF Universum“ (Stand der Liste 30.11.2026, abgerufen am 01.12.2026). " + AT_SUKUK_UNIVERSUM
          },
          "halalEdelmetalle": {
            "url": "https://www.justetf.com/at/scalable-capital-etp-universe.html",
            "stand": "01.12.2026",
            "hinweis": "Kaufbar: Invesco Physical Gold, Invesco Physical Silver, WisdomTree Physical Gold, WisdomTree Core Physical Gold, WisdomTree Physical Swiss Gold, WisdomTree Physical Silver, WisdomTree Core Physical Silver, Royal Mint Physical Gold ETC. justETF Österreich, „Scalable Capital ETF Universum“ (Stand der Liste 30.11.2026, abgerufen am 01.12.2026): alle acht in der Liste. " + AT_METALL_UNIVERSUM
          }
        },
        "finanzPunkte": {
          "depotgebuehr": 16,
          "etfSparplanProzent": 6,
          "etfSparplanPauschal": 4,
          "orderProzent": 3,
          "orderPauschal": 4,
          "mindestsparrate": 3,
          "maximalsparrate": 0.667,
          "intervalle": 2.5,
          "handelsplaetze": 1,
          "kapest": 9,
          "kundenservice": 5,
          "app": 5,
          "abzug": 0
        },
        "halalAnlagenPunkte": {
          "halalEtfsFonds": 3,
          "halalSukuk": 1,
          "halalEdelmetalle": 8
        }
      },
      {
        "id": "trading-212-depot-gold-at",
        "name": "Trading 212",
        "produkt": "Depot",
        "domain": "trading212.com",
        "haus": "trading212",
        "werte": {
          "zinsfreiAbStart": "gut",
          "halalEtfsFonds": "4 von 6",
          "halalSukuk": "1 von 1",
          "halalEdelmetalle": "8 von 8",
          "depotgebuehr": "0 €",
          "orderkosten": "0 € (Wiener Börse 0 €)",
          "etfSparplanKosten": "0 €",
          "sparrate": "1 € bis unbegrenzt",
          "intervalle": "Monat, Halbjahr, Tag, Woche",
          "handelsplaetze": "AT, Europa (ex-AT), USA, Sonstige, OTC",
          "kapest": false,
          "appIos": "4,6 / 5",
          "kundenservice": "E-Mail, Chat",
          "royalMint": "ja"
        },
        "quellen": {
          "depotgebuehr": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "25.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 25.11.2026: Zeile „Trading 212 Depot“, Depotgebühr (p.a.): „0€“"
          },
          "etfSparplanKosten": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "25.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 25.11.2026: Zeile „Trading 212 Depot“, Ausführungskosten ETF-Sparplan: „0€“"
          },
          "sparrate": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "25.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 25.11.2026: Zeile „Trading 212 Depot“, Sparrate: „1€ bis unbegrenzt“"
          },
          "intervalle": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "25.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 25.11.2026: Zeile „Trading 212 Depot“, Ausführungsintervalle: angehakt: Monat, Halbjahr, Tag, Woche"
          },
          "handelsplaetze": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "25.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 25.11.2026: Zeile „Trading 212 Depot“, Handelsplätze: angehakt: AUT, Europa (ex-AUT), USA, Sonstige, OTC"
          },
          "kapest": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "25.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 25.11.2026: Zeile „Trading 212 Depot“, Steuereinfach in Österreich: Kreuz (nicht steuereinfach)"
          },
          "appIos": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "25.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 25.11.2026: Zeile „Trading 212 Depot“, App-Bewertung: „4,6 / 5“"
          },
          "kundenservice": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "25.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 25.11.2026: Zeile „Trading 212 Depot“, Kundenservice: Kanäle laut Symbolen: E-Mail, Chat"
          },
          "orderkosten": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "25.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 25.11.2026: Zeile „Trading 212 Depot“, Kosten pro Order: „0€“, Kosten Wien-Order „0€“"
          },
          "royalMint": {
            "url": "https://www.justetf.com/at/etf-profile.html?isin=XS2115336336",
            "stand": "25.11.2026",
            "hinweis": "Kaufbar: Royal Mint Physical Gold ETC (XS2115336336). justETF Österreich, Sparplan-Angebote für Österreich (Tabelle „Alle Angebote anzeigen“), Stand 11/2026, gelesen am 25.11.2026: Trading 212 neben Scalable Capital, Trade Republic und Bitpanda. In Österreich registriert laut HANetf (Registrations: Austria). Die übrigen Edelmetall-ETCs zählen in Österreich erst mit Beleg der Zulassung."
          },
          "zinsfreiAbStart": {
            "url": "https://helpcentre.trading212.com/hc/en-us/articles/15475153380637-What-is-interest-on-cash",
            "stand": "25.11.2026",
            "hinweis": "Trading 212 Help Centre, „What is interest on cash“, gelesen am 25.11.2026: „You can disable it at any time via the 'Interest on cash' dashboard in your app“ und für das Einschalten „Tap the 'Enable' button.“ Für Trading 212 EU GmbH gilt „interest is paid on EUR balances up to €100,000 per account“. Zinsseite trading212.com/de/interest-on-cash, gelesen am 24.09.2026: „Wenn du Zinsen aktivierst, halten wir dein Guthaben bei unseren Partnerbanken und in qualifizierten Geldmarktfonds. Andernfalls halten wir es ausschließlich bei unseren Partnerbanken.“ Zinsen laufen also erst nach eigener Aktivierung."
          },
          "halalEtfsFonds": {
            "url": "https://www.trading212.com/de/trading-instruments/invest",
            "stand": "01.12.2026",
            "hinweis": "Kaufbar: iShares MSCI World Islamic, Invesco Dow Jones Islamic Global Developed Markets, Invesco MSCI ACWI Islamic, HANetf Saturna Al-Kawthar Global Focused Equity. Nicht im Angebot: Comgest Growth Europe S, Franklin Shariah Technology Fund. Trading 212, Liste „Alle Trading-Instrumente“, jede ISIN im Browser gesucht am 01.12.2026. Comgest Growth Europe S und Franklin Shariah Technology Fund stehen nicht in der Liste. Die Liste gilt für alle Trading-212-Gesellschaften, eine Länderspalte gibt es nicht. " + AT_ETF_UNIVERSUM
          },
          "halalSukuk": {
            "url": "https://www.trading212.com/de/trading-instruments/invest",
            "stand": "01.12.2026",
            "hinweis": "Kaufbar: iShares USD Sukuk. Trading 212, Liste „Alle Trading-Instrumente“, jede ISIN im Browser gesucht am 01.12.2026. Comgest Growth Europe S und Franklin Shariah Technology Fund stehen nicht in der Liste. Die Liste gilt für alle Trading-212-Gesellschaften, eine Länderspalte gibt es nicht. " + AT_SUKUK_UNIVERSUM
          },
          "halalEdelmetalle": {
            "url": "https://www.trading212.com/de/trading-instruments/invest",
            "stand": "01.12.2026",
            "hinweis": "Kaufbar: Invesco Physical Gold, Invesco Physical Silver, WisdomTree Physical Gold, WisdomTree Core Physical Gold, WisdomTree Physical Swiss Gold, WisdomTree Physical Silver, WisdomTree Core Physical Silver, Royal Mint Physical Gold ETC. Trading 212, Liste „Alle Trading-Instrumente“, jede ISIN im Browser gesucht am 01.12.2026. Comgest Growth Europe S und Franklin Shariah Technology Fund stehen nicht in der Liste. Die Liste gilt für alle Trading-212-Gesellschaften, eine Länderspalte gibt es nicht. " + AT_METALL_UNIVERSUM
          }
        },
        "finanzPunkte": {
          "depotgebuehr": 16,
          "etfSparplanProzent": 6,
          "etfSparplanPauschal": 4,
          "orderProzent": 3,
          "orderPauschal": 6,
          "mindestsparrate": 3,
          "maximalsparrate": 1,
          "intervalle": 2.0,
          "handelsplaetze": 2,
          "kapest": 0,
          "kundenservice": 3,
          "app": 5,
          "abzug": 0
        },
        "halalAnlagenPunkte": {
          "halalEtfsFonds": 4,
          "halalSukuk": 1,
          "halalEdelmetalle": 8
        }
      },
      {
        "id": "bitpanda-depot-gold-at",
        "name": "Bitpanda",
        "produkt": "Depot",
        "domain": "bitpanda.com",
        "haus": "bitpanda",
        "werte": {
          "zinsfreiAbStart": "gut",
          "halalEtfsFonds": "3 von 6",
          "halalSukuk": "0 von 1",
          "halalEdelmetalle": "8 von 8",
          "depotgebuehr": "0 €",
          "orderkosten": "1 €",
          "etfSparplanKosten": "0 €",
          "sparrate": "2 € bis unbegrenzt",
          "intervalle": "Monat, Wöchentlich, Zweiwöchentlich",
          "handelsplaetze": "DE",
          "kapest": true,
          "appIos": "4,6 / 5",
          "kundenservice": "Chat",
          "royalMint": "ja"
        },
        "quellen": {
          "depotgebuehr": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "25.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 25.11.2026: Zeile „Bitpanda“, Depotgebühr (p.a.): „0€“"
          },
          "etfSparplanKosten": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "25.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 25.11.2026: Zeile „Bitpanda“, Ausführungskosten ETF-Sparplan: „0€“"
          },
          "sparrate": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "25.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 25.11.2026: Zeile „Bitpanda“, Sparrate: „2€ bis unbegrenzt“"
          },
          "intervalle": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "25.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 25.11.2026: Zeile „Bitpanda“, Ausführungsintervalle: angehakt: Monat, Wöchentlich, Zweiwöchentlich"
          },
          "handelsplaetze": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "25.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 25.11.2026: Zeile „Bitpanda“, Handelsplätze: angehakt: DE"
          },
          "kapest": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "25.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 25.11.2026: Zeile „Bitpanda“, Steuereinfach in Österreich: Haken (steuereinfach). Bitpanda führt Aktien und ETFs seit Ende Januar 2026 als echte Wertpapiere (bitpanda.com/en/stocks: „No, you trade real physical stocks and ETFs with full economic rights.“)"
          },
          "appIos": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "25.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 25.11.2026: Zeile „Bitpanda“, App-Bewertung: „4,6 / 5“"
          },
          "kundenservice": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "25.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 25.11.2026: Zeile „Bitpanda“, Kundenservice: Kanäle laut Symbolen: Chat"
          },
          "orderkosten": {
            "url": "https://www.bitpanda.com/en/stocks",
            "stand": "25.11.2026",
            "hinweis": "Bitpanda Stocks, FAQ, gelesen am 25.11.2026: „There's a flat trade fee of €1 per trade (or equivalent currency value) when buying or selling.“ und „Holding your stocks or ETFs is free and there are no custody fees.“ Finanzfluss Österreich: Kosten Wien-Order „Nicht möglich“."
          },
          "royalMint": {
            "url": "https://www.justetf.com/at/etf-profile.html?isin=XS2115336336",
            "stand": "25.11.2026",
            "hinweis": "Kaufbar: Royal Mint Physical Gold ETC (XS2115336336): justETF Österreich, Sparplan-Angebote für Österreich (Tabelle „Alle Angebote anzeigen“), Stand 11/2026, gelesen am 25.11.2026: Bitpanda neben Scalable Capital, Trade Republic und Trading 212. Bitpanda führt Aktien und ETFs als echte Wertpapiere (bitpanda.com/en/stocks: „No, you trade real physical stocks and ETFs with full economic rights.“). In Österreich registriert laut HANetf (Registrations: Austria)."
          },
          "zinsfreiAbStart": {
            "url": "https://www.bitpanda.com/en/bitpanda-cash-plus",
            "stand": "25.11.2026",
            "hinweis": "Bitpanda Cash Plus, gelesen am 25.11.2026: Ertrag auf Guthaben gibt es erst nach Einschalten: „By switching the toggles you accept the derivative contract and start earning a yield.“ Ohne diesen Schritt läuft kein Zins. Ob Cash Plus für Kunden in Österreich angeboten wird, nennt die Seite nicht."
          },
          "halalEtfsFonds": {
            "url": "https://www.justetf.com/at/etf-profile.html?isin=IE00B27YCN58",
            "stand": "01.12.2026",
            "hinweis": "Kaufbar: iShares MSCI World Islamic, Invesco Dow Jones Islamic Global Developed Markets, HANetf Saturna Al-Kawthar Global Focused Equity. Nicht im Angebot: Comgest Growth Europe S, Franklin Shariah Technology Fund. Offen: Invesco MSCI ACWI Islamic. justETF Österreich, Sparplan-Angebote für Österreich (Tabelle „Alle Angebote anzeigen“), abgerufen am 01.12.2026; ein Portal-Beleg, Bitpanda veröffentlicht keine eigene Liste (Hilfeseite: Suche in der App), Fonds führt Bitpanda laut broker-test.at nicht. Invesco MSCI ACWI Islamic steht in keiner Liste, offen. " + AT_ETF_UNIVERSUM
          },
          "halalSukuk": {
            "url": "https://www.justetf.com/at/etf-profile.html?isin=IE00B27YCN58",
            "stand": "01.12.2026",
            "hinweis": "Nicht im Angebot belegt: iShares USD Sukuk (IE000929U2U9). Finanzfluss (gelesen am 01.12.2026) nennt Bitpanda für diesen Fonds nicht, sondern N26, Scalable Capital, Trade Republic und finanzen.net zero; im Vault-Register steht Bitpanda für diese ISIN unter „nicht im Angebot“ (07.11.2026). justETF Österreich führt Bitpanda dort im Sparplan-Block, widerspricht also; solange Bitpanda selbst nichts belegt, zählt der Sukuk nicht (Elias: keine Widersprüche online). Bitpanda veröffentlicht keine eigene Liste (Hilfeseite: Suche in der App). " + AT_SUKUK_UNIVERSUM
          },
          "halalEdelmetalle": {
            "url": "https://www.justetf.com/at/etf-profile.html?isin=IE00B27YCN58",
            "stand": "01.12.2026",
            "hinweis": "Kaufbar: Invesco Physical Gold, Invesco Physical Silver, WisdomTree Physical Gold, WisdomTree Core Physical Gold, WisdomTree Physical Swiss Gold, WisdomTree Physical Silver, WisdomTree Core Physical Silver, Royal Mint Physical Gold ETC. justETF Österreich, Sparplan-Angebote für Österreich (Tabelle „Alle Angebote anzeigen“), abgerufen am 01.12.2026; ein Portal-Beleg, Bitpanda veröffentlicht keine eigene Liste (Hilfeseite: Suche in der App), Fonds führt Bitpanda laut broker-test.at nicht. Invesco MSCI ACWI Islamic steht in keiner Liste, offen. " + AT_METALL_UNIVERSUM
          }
        },
        "finanzPunkte": {
          "depotgebuehr": 16,
          "etfSparplanProzent": 6,
          "etfSparplanPauschal": 4,
          "orderProzent": 3,
          "orderPauschal": 4,
          "mindestsparrate": 2,
          "maximalsparrate": 1,
          "intervalle": 1.5,
          "handelsplaetze": 1,
          "kapest": 9,
          "kundenservice": 1,
          "app": 5,
          "abzug": 0
        },
        "halalAnlagenPunkte": {
          "halalEtfsFonds": 3,
          "halalSukuk": 0,
          "halalEdelmetalle": 8
        }
      },
      {
        "id": "dadat-depot-gold-at",
        "name": "DADAT",
        "produkt": "Depot",
        "domain": "dad.at",
        "haus": "dadat",
        "werte": {
          "zinsfreiAbStart": "gut",
          "halalEtfsFonds": "1 von 6",
          "halalSukuk": "0 von 1",
          "halalEdelmetalle": "1 von 8",
          "depotgebuehr": "0 €",
          "orderkosten": "1,90 € + 0,1 % (Wiener Börse 3,90 € + 0,13 %)",
          "etfSparplanKosten": "0,75 €",
          "sparrate": "10 € bis unbegrenzt",
          "intervalle": "Monat, Quartal",
          "handelsplaetze": "AT, Europa (ex-AT), USA, Sonstige, OTC",
          "kapest": true,
          "appIos": "4,5 / 5",
          "kundenservice": "E-Mail, Telefon, Chat",
          "royalMint": "ja"
        },
        "quellen": {
          "depotgebuehr": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 23.11.2026"
          },
          "orderkosten": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 23.11.2026"
          },
          "etfSparplanKosten": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 23.11.2026"
          },
          "sparrate": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 23.11.2026"
          },
          "intervalle": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 23.11.2026"
          },
          "handelsplaetze": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 23.11.2026"
          },
          "kapest": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 23.11.2026"
          },
          "appIos": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 23.11.2026"
          },
          "kundenservice": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 23.11.2026"
          },
          "zinsfreiAbStart": {
            "url": "https://www.dad.at/service/service/konditionen",
            "stand": "23.11.2026",
            "hinweis": "DADAT Konditionen, Verrechnungskonto: „Habenzinssatz 0,00%“. DADAT Marketing- & Presse-Team, Mail vom 27.11.2026 (Ticket 2026112574002762): „Konto ohne Habenzins: Ja, unser normales Girokonto wird ohne Habenzins geführt.“ und „Stille Überziehung am Verrechnungskonto: Ja, diese kann bei Eröffnung ausgeschlossen werden. Wir möchten jedoch darauf hinweisen, dass wir uns vorbehalten, dies jederzeit wieder zurückzunehmen.“ Beleg ~/rebrand/data/vergleiche/belege/dadat-bank/2026-11-27-b71cdfb4.txt."
          },
          "royalMint": {
            "url": "https://www.dad.at/",
            "stand": "27.11.2026",
            "hinweis": "Kaufbar: Royal Mint Physical Gold ETC (XS2115336336). DADAT Marketing- & Presse-Team, Mail vom 27.11.2026 (Ticket 2026112574002762): „XS2115336336 – Royal Mint Responsibly Sourced Physical Gold ETC: Ja“. In Österreich registriert laut HANetf (Registrations: Austria)."
          },
          "halalEtfsFonds": {
            "url": "https://www.dad.at/",
            "stand": "27.11.2026",
            "hinweis": "Kaufbar: iShares MSCI World Islamic. Nicht im Angebot: Invesco MSCI ACWI Islamic. Offen: Invesco Dow Jones Islamic Global Developed Markets, HANetf Saturna Al-Kawthar Global Focused Equity, Comgest Growth Europe S, Franklin Shariah Technology Fund. DADAT Marketing- & Presse-Team, Mail vom 27.11.2026 (Ticket 2026112574002762): iShares MSCI World Islamic „Ja“, Invesco MSCI ACWI Islamic „Nein“. Die Mail fragte nur vier ISIN, die übrigen Papiere sind offen. Die öffentliche Sparplanliste (dad.at, abgerufen am 01.12.2026, 326 ISIN) enthält keines unserer Papiere: als Sparplan nein. " + AT_ETF_UNIVERSUM
          },
          "halalSukuk": {
            "url": "https://www.dad.at/",
            "stand": "27.11.2026",
            "hinweis": "Nicht im Angebot: iShares USD Sukuk. DADAT Marketing- & Presse-Team, Mail vom 27.11.2026 (Ticket 2026112574002762): „IE000929U2U9 – iShares USD Sukuk UCITS ETF: Nein“. " + AT_SUKUK_UNIVERSUM
          },
          "halalEdelmetalle": {
            "url": "https://www.dad.at/",
            "stand": "27.11.2026",
            "hinweis": "Kaufbar: Royal Mint Physical Gold ETC. Offen: Invesco Physical Gold, Invesco Physical Silver, WisdomTree Physical Gold, WisdomTree Core Physical Gold, WisdomTree Physical Swiss Gold, WisdomTree Physical Silver, WisdomTree Core Physical Silver. DADAT Marketing- & Presse-Team, Mail vom 27.11.2026 (Ticket 2026112574002762): „XS2115336336 – Royal Mint Responsibly Sourced Physical Gold ETC: Ja“. Die Mail fragte nur diese vier ISIN, die sieben Invesco- und WisdomTree-ETCs sind offen. " + AT_METALL_UNIVERSUM
          }
        },
        "finanzPunkte": {
          "depotgebuehr": 16,
          "etfSparplanProzent": 6,
          "etfSparplanPauschal": 2.667,
          "orderProzent": 1.5,
          "orderPauschal": 2,
          "mindestsparrate": 2,
          "maximalsparrate": 1,
          "intervalle": 1.0,
          "handelsplaetze": 2,
          "kapest": 9,
          "kundenservice": 5,
          "app": 5,
          "abzug": 0
        },
        "halalAnlagenPunkte": {
          "halalEtfsFonds": 1,
          "halalSukuk": 0,
          "halalEdelmetalle": 1
        }
      }
    ],
  },
  "etf-sparplan": {
    entwurf: false,
    stand: "01.12.2026",
    // SEO106: eigene Meta, weil die geerbte mit „Für Österreich.“ über 160 Zeichen lag (173) und „ab 1 €“ nur für Deutschland belegt ist.
    seoText: "ETF Sparplan Vergleich 2026 in Österreich: {anzahl} Depots mit kostenlosem ETF-Sparplan, ohne Zinsen nutzbar und mit Halal-ETFs, die in Österreich zugelassen sind.",
    quellenHinweis: "Basis: Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026; Sparplan-Angebote für Österreich von justETF, Stand 11/2026. Halal-ETFs und Fonds: Zulassung im FMA-Register, abgefragt am 01.12.2026; kaufbar nach den Listen der Anbieter (Stand 01.12.2026). Eigene Halal-Prüfung mit Anbieter-Belegen.",
    einleitung: ["Jeden Monat ein fester Betrag, automatisch angelegt: So bauen die meisten ihr Vermögen auf. Ich habe {anzahl} Depots verglichen, in denen der ETF-Sparplan für Kunden in Österreich nichts kostet und die sechs in Österreich zugelassenen Halal-ETFs und Fonds kaufbar sind."],
    kriterien: [{"titel": "Sparplan kostenlos", "text": "Die Ausführung des ETF-Sparplans kostet 0 €, ganz oder bei den großen Fondsgesellschaften. Nur solche Depots stehen hier."}, {"titel": "Ohne Zinsen nutzbar", "text": "Liegt dein Guthaben ohne Zins, oder lassen sich die Zinsen abschalten? Nur mit Beleg des Anbieters steht ein Depot hier."}, {"titel": "Halal-ETF für Österreich", "text": "Kannst du dort den iShares MSCI World Islamic besparen? Für ihn bestätigt BlackRock die Zulassung in Österreich. Gezählt werden alle sechs Halal-ETFs und Fonds mit Zulassung für Österreich."}, {"titel": "Kosten", "text": "Es zählen Depotgebühr, Orderkosten, Sparplankosten, Steuerabführung, Handelsplätze, Kundenservice-Wege und der Sitz der depotführenden Bank in Deutschland oder Österreich, die letzten drei nur mit Beleg vom Anbieter. Bei den Handelsplätzen reicht ein Handelsplatz im Inland. Halal und Kosten zählen je zur Hälfte."}],
    reihenfolge: ["traders-place-sparplan-at", "smartbroker-plus-sparplan-at", "trade-republic-sparplan-at", "scalable-capital-sparplan-at", "trading-212-sparplan-at", "bitpanda-sparplan-at", "n26-sparplan-at"],
    anteilN: {"halalEtfsFonds": 6, "halalSukuk": 1, "halalEdelmetalle": 8},
    anbieter: [
      {
        "id": "traders-place-sparplan-at",
        "name": "Traders Place",
        "produkt": "Depot",
        "domain": "tradersplace.de",
        "haus": "traders-place",
        "werte": {
          "zinsfreiAbStart": "gut",
          "halalEtfsFonds": "6 von 6",
          "halalSukuk": "1 von 1",
          "halalEdelmetalle": "8 von 8",
          "depotgebuehr": "0€",
          "orderkosten": "0,95€ je Order unter 500€, ab 500€: 0€",
          "etfSparplanKosten": "0€",
          "sparrate": "1€ bis 7.500€",
          "intervalle": "Woche, Zweiwöchentlich, Monat, Zweimonatlich, Quartal, Halbjahr, Jahr",
          "kundenservice": "E-Mail, Telefon, Chat",
          "handelsplaetze": "AT, Europa (ex-AT), USA, Sonstige, OTC",
          "kapest": false,
          "appIos": "4,3 / 5"
        },
        "quellen": {
          "zinsfreiAbStart": {
            "url": "https://tradersplace.de/konditionen",
            "stand": "09.12.2026",
            "hinweis": "Beleg aus dem deutschen Vergleich, dasselbe Produkt für Kunden in Österreich: Reiter Kontokonditionen, „Zinssätze Verrechnungskonto … EUR-Verrechnungskonto Guthabenzinssatz 0% p.a. … Fremdwährungs-Verrechnungskonto (USD, CHF, GBP) Guthabenzinssatz 0% p.a.“ / Zinskonto (tradersplace.de/angebot/uebersicht/zinskonto): „Um das Zinskonto zu eröffnen, benötigst du ein Traders Place Depot. Einzahlungen auf das Zinskonto können nur von deinem bestehenden Traders Place Verrechnungskonto erfolgen“"
          },
          "orderkosten": {
            "url": "https://tradersplace.de/konditionen",
            "stand": "09.12.2026",
            "hinweis": "Beleg aus dem deutschen Vergleich, dasselbe Produkt für Kunden in Österreich: Handelsplatz gettex: „Gebühr je Order bei Aktien, ETFs, Fonds und Anleihen“ „€ 0,00“, „Gebühr bei Orders unter € 500,- Kurswert“ „€ 0,95“."
          },
          "etfSparplanKosten": {
            "url": "https://tradersplace.de/konditionen",
            "stand": "09.12.2026",
            "hinweis": "Beleg aus dem deutschen Vergleich, dasselbe Produkt für Kunden in Österreich: „Sparpläne in ETFs und Fonds unserer Premium Partner Amundi, DWS, DJE, DWS xtrackers, iShares und Vanguard“ „€ 0,00“, „Sonstige Sparpläne in ETFs und Fonds“ „€ 0,50“."
          },
          "kapest": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 23.11.2026: „Steuereinfach in Österreich“ nein. Die KESt führst du über die Steuererklärung selbst ab."
          },
          "appIos": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 23.11.2026"
          },
          "handelsplaetze": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 23.11.2026"
          },
          "halalEtfsFonds": {
            "url": "https://www.tradersplace.de/wertpapiersuche",
            "stand": "22.12.2026",
            "hinweis": "Kaufbar: alle sechs. Traders Place Wertpapiersuche (tradersplace.de/wertpapiersuche, deutscher Vergleich, dasselbe Depot), Beleg vom 16.10.2026 für iShares MSCI World Islamic, Invesco Dow Jones Islamic Global Developed Markets, Invesco MSCI ACWI Islamic, HANetf Saturna Al-Kawthar Global Focused Equity und Comgest Growth Europe S. Neu am 22.12.2026, 09:12: Die Wertpapiersuche findet den Franklin Shariah Technology Fund (ISIN LU2458330086), „Franklin Shariah Technology Fund - A (acc) USD, Fonds, USD 18,25“, dazu gettex EUR 16,97; am 16.10.2026 stand er dort noch nicht im Angebot. Die Suche zeigt auch Börsenplätze, ein Kaufauftrag wurde nicht getestet (derselbe Maßstab wie beim Beleg vom 16.10.). Den Ausgabeaufschlag des Franklin belegt Traders Place nicht, er zählt darum in der Note wie bei vollem Aufschlag halb (Elias, 15.09.2026, wie bei flatex): 5,5 von 6 Punkten. " + AT_ETF_UNIVERSUM
          },
          "halalSukuk": {
            "url": "https://www.tradersplace.de/wertpapiersuche",
            "stand": "16.10.2026",
            "hinweis": "Kaufbar: iShares USD Sukuk. Traders Place Wertpapiersuche (deutscher Vergleich, dasselbe Depot), Beleg vom 16.10.2026. " + AT_SUKUK_UNIVERSUM
          },
          "halalEdelmetalle": {
            "url": "https://www.tradersplace.de/wertpapiersuche",
            "stand": "04.11.2026",
            "hinweis": "Kaufbar: Invesco Physical Gold, Invesco Physical Silver, WisdomTree Physical Gold, WisdomTree Core Physical Gold, WisdomTree Physical Swiss Gold, WisdomTree Physical Silver, WisdomTree Core Physical Silver, Royal Mint Physical Gold ETC. Traders Place Wertpapiersuche (deutscher Vergleich, dasselbe Depot), Belege vom 16.10.2026 und, für den Royal Mint, vom 04.11.2026. " + AT_METALL_UNIVERSUM
          }
        },
        "finanzPunkte": {
          "depotgebuehr": 16,
          "etfSparplanProzent": 6,
          "etfSparplanPauschal": 4,
          "orderProzent": 3,
          "orderPauschal": 6,
          "mindestsparrate": 3,
          "maximalsparrate": 0.667,
          "intervalle": 2.5,
          "handelsplaetze": 2,
          "kapest": 0,
          "kundenservice": 5,
          "app": 5,
          "abzug": 0
        },
        "halalAnlagenPunkte": {
          "halalEtfsFonds": 5.5,
          "halalSukuk": 1,
          "halalEdelmetalle": 8
        },
        "link": "/out/traders-place-at"
      },
      {
        "id": "smartbroker-plus-sparplan-at",
        "name": "Smartbroker+",
        "produkt": "Depot",
        "domain": "smartbrokerplus.de",
        "haus": "smartbroker",
        "link": "/out/smartbroker-at",
        "werte": {
          "zinsfreiAbStart": "gut",
          "halalEtfsFonds": "6 von 6",
          "halalSukuk": "1 von 1",
          "halalEdelmetalle": "8 von 8",
          "depotgebuehr": "0€",
          "orderkosten": "1€ je Order unter 500€, ab 500€: 0€",
          "etfSparplanKosten": "0€",
          "sparrate": "1€ bis 5.000€",
          "intervalle": "Monat, Zweimonatlich, Quartal, Halbjahr, Jahr",
          "kundenservice": "E-Mail, Telefon, Chat",
          "handelsplaetze": "AT, Europa (ex-AT), USA, Sonstige, OTC",
          "kapest": false,
          "appIos": "4,2 / 5"
        },
        "quellen": {
          "zinsfreiAbStart": {
            "url": "https://www.smartbrokerplus.de/de-de/konditionen/",
            "stand": "25.11.2026",
            "hinweis": "Beleg aus dem deutschen Vergleich, dasselbe Produkt für Kunden in Österreich: Konditionen: „Wertpapierverwahrung und Kontoführung (Baader): Depotführung inklusive Nebendepots kostenlos, Kontoführung inklusive Währungskonten kostenlos“; Guthabenzinsen werden nur unter „Zinskonto (Baader)“ genannt: „Zinssatz für Guthaben auf dem Zinskonto 2,25 % p.a.“ / Zinskonto-Seite: „auf das Guthaben auf einem separat zu eröffnendem Zinskonto“ Für Kunden in Österreich schriftlich bestätigt vom Smartbroker-Kundenservice am 25.11.2026: „Ein Wertpapierkredit wird nicht automatisch eingerichtet. Diesen müssen Sie bei Bedarf eigenständig beantragen.“"
          },
          "orderkosten": {
            "url": "https://www.smartbrokerplus.de/de-de/konditionen/",
            "stand": "06.10.2026",
            "hinweis": "Beleg aus dem deutschen Vergleich, dasselbe Produkt für Kunden in Österreich: Transaktionspreise, gettex (Aktien, Anleihen, ETFs/ETPs, Fonds): „0 EUR (ab 500 EUR Ordervolumen)“, „1 EUR (bis 499,99 EUR Ordervolumen)“."
          },
          "kapest": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 23.11.2026: „Steuereinfach in Österreich“ nein. Die KESt führst du über die Steuererklärung selbst ab."
          },
          "appIos": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 23.11.2026"
          },
          "handelsplaetze": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 23.11.2026"
          },
          "halalEtfsFonds": {
            "url": "https://www.smartbrokerplus.de/api/data/tradeable-assets/?q=IE00B27YCN58",
            "stand": "01.12.2026",
            "hinweis": "Kaufbar: iShares MSCI World Islamic, Invesco Dow Jones Islamic Global Developed Markets, Invesco MSCI ACWI Islamic, HANetf Saturna Al-Kawthar Global Focused Equity, Comgest Growth Europe S, Franklin Shariah Technology Fund. Smartbroker+, Wertpapier-Schnittstelle je ISIN abgefragt am 01.12.2026: Alle sechs sind handelbar. Smartbroker+ führt keine eigene Österreich-Liste, es gilt die deutsche Plattform, die Kunden aus Österreich aufnimmt. " + AT_ETF_UNIVERSUM
          },
          "halalSukuk": {
            "url": "https://www.smartbrokerplus.de/api/data/tradeable-assets/?q=IE000929U2U9",
            "stand": "01.12.2026",
            "hinweis": "Kaufbar: iShares USD Sukuk. Smartbroker+, Wertpapier-Schnittstelle je ISIN abgefragt am 01.12.2026: handelbar. Deutsche Plattform, die Kunden aus Österreich aufnimmt. " + AT_SUKUK_UNIVERSUM
          },
          "halalEdelmetalle": {
            "url": "https://www.smartbrokerplus.de/api/data/tradeable-assets/?q=IE00B579F325",
            "stand": "01.12.2026",
            "hinweis": "Kaufbar: Invesco Physical Gold, Invesco Physical Silver, WisdomTree Physical Gold, WisdomTree Core Physical Gold, WisdomTree Physical Swiss Gold, WisdomTree Physical Silver, WisdomTree Core Physical Silver, Royal Mint Physical Gold ETC. Smartbroker+, Wertpapier-Schnittstelle je ISIN abgefragt am 01.12.2026: Alle acht sind handelbar. Deutsche Plattform, die Kunden aus Österreich aufnimmt. " + AT_METALL_UNIVERSUM
          }
        },
        "finanzPunkte": {
          "depotgebuehr": 16,
          "etfSparplanProzent": 6,
          "etfSparplanPauschal": 4,
          "orderProzent": 3,
          "orderPauschal": 6,
          "mindestsparrate": 3,
          "maximalsparrate": 0.667,
          "intervalle": 2.5,
          "handelsplaetze": 2,
          "kapest": 0,
          "kundenservice": 5,
          "app": 5,
          "abzug": 0
        },
        "halalAnlagenPunkte": {
          "halalEtfsFonds": 6,
          "halalSukuk": 1,
          "halalEdelmetalle": 8
        }
      },
      {
        "id": "trade-republic-sparplan-at",
        "name": "Trade Republic",
        "produkt": "Depot",
        "domain": "traderepublic.com",
        "haus": "trade-republic",
        "werte": {
          "zinsfreiAbStart": "gut",
          "halalEtfsFonds": "4 von 6",
          "halalSukuk": "1 von 1",
          "halalEdelmetalle": "8 von 8",
          "depotgebuehr": "0 €",
          "orderkosten": "1 € (Wiener Börse 2 €)",
          "etfSparplanKosten": "0 €",
          "sparrate": "1 € bis 10.000 €",
          "intervalle": "Woche, Zweiwöchentlich, Monat, Quartal",
          "handelsplaetze": "AT, Europa (ex-AT), USA, Sonstige, OTC",
          "kapest": true,
          "appIos": "4,4 / 5",
          "kundenservice": "Telefon, Chat"
        },
        "quellen": {
          "depotgebuehr": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 23.11.2026"
          },
          "orderkosten": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 23.11.2026"
          },
          "etfSparplanKosten": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 23.11.2026"
          },
          "sparrate": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 23.11.2026"
          },
          "intervalle": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 23.11.2026"
          },
          "handelsplaetze": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 23.11.2026"
          },
          "kapest": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 23.11.2026"
          },
          "appIos": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 23.11.2026"
          },
          "kundenservice": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 23.11.2026"
          },
          "zinsfreiAbStart": {
            "url": "https://traderepublic.com/de-at/zinsen",
            "stand": "23.11.2026",
            "hinweis": "Trade Republic Österreich, Zinsseite: „Aktiviere die Zinsfunktion in der App und erhalte Zinsen auf dein gesamtes Cash.“ und „Ja, du kannst die Zinsen in der App deaktivieren“. Zinsen laufen also erst nach eigener Aktivierung. Anbieter: „Trade Republic Bank GmbH, Branch Austria, Kärntner Ring 5-7, 1010 Wien“."
          },
          "halalEtfsFonds": {
            "url": "https://assets.traderepublic.com/assets/files/AT/Instrument_Universe_AT_de.pdf",
            "stand": "01.12.2026",
            "hinweis": "Kaufbar: iShares MSCI World Islamic, Invesco Dow Jones Islamic Global Developed Markets, Invesco MSCI ACWI Islamic, HANetf Saturna Al-Kawthar Global Focused Equity. Nicht im Angebot: Comgest Growth Europe S, Franklin Shariah Technology Fund. Trade Republic, eigene Liste „Handelsuniversum Österreich“ (PDF, abgerufen am 01.12.2026), jede ISIN in der Liste gesucht. Comgest Growth Europe S und Franklin Shariah Technology Fund stehen nicht darin. " + AT_ETF_UNIVERSUM
          },
          "halalSukuk": {
            "url": "https://assets.traderepublic.com/assets/files/AT/Instrument_Universe_AT_de.pdf",
            "stand": "01.12.2026",
            "hinweis": "Kaufbar: iShares USD Sukuk. Trade Republic, eigene Liste „Handelsuniversum Österreich“ (PDF, abgerufen am 01.12.2026), jede ISIN in der Liste gesucht. Comgest Growth Europe S und Franklin Shariah Technology Fund stehen nicht darin. " + AT_SUKUK_UNIVERSUM
          },
          "halalEdelmetalle": {
            "url": "https://assets.traderepublic.com/assets/files/AT/Instrument_Universe_AT_de.pdf",
            "stand": "01.12.2026",
            "hinweis": "Kaufbar: Invesco Physical Gold, Invesco Physical Silver, WisdomTree Physical Gold, WisdomTree Core Physical Gold, WisdomTree Physical Swiss Gold, WisdomTree Physical Silver, WisdomTree Core Physical Silver, Royal Mint Physical Gold ETC. Trade Republic, eigene Liste „Handelsuniversum Österreich“ (PDF, abgerufen am 01.12.2026), jede ISIN in der Liste gesucht. Comgest Growth Europe S und Franklin Shariah Technology Fund stehen nicht darin. " + AT_METALL_UNIVERSUM
          }
        },
        "finanzPunkte": {
          "depotgebuehr": 16,
          "etfSparplanProzent": 6,
          "etfSparplanPauschal": 4,
          "orderProzent": 3,
          "orderPauschal": 4,
          "mindestsparrate": 3,
          "maximalsparrate": 0.667,
          "intervalle": 2.0,
          "handelsplaetze": 2,
          "kapest": 9,
          "kundenservice": 3,
          "app": 5,
          "abzug": 0
        },
        "halalAnlagenPunkte": {
          "halalEtfsFonds": 4,
          "halalSukuk": 1,
          "halalEdelmetalle": 8
        }
      },
      {
        "id": "scalable-capital-sparplan-at",
        "name": "Scalable Capital",
        "produkt": "Free Broker",
        "domain": "scalable.capital",
        "haus": "scalable-at",
        "link": "/out/scalable-at",
        "werte": {
          "zinsfreiAbStart": "gut",
          "halalEtfsFonds": "4 von 6",
          "halalSukuk": "1 von 1",
          "halalEdelmetalle": "8 von 8",
          "depotgebuehr": "0 €",
          "orderkosten": "0,99 € (gettex), Xetra 1,99 €",
          "etfSparplanKosten": "0 €",
          "sparrate": "1 € bis 5.000 €",
          "intervalle": "Monat, Zweimonatlich, Quartal, Halbjahr, Jahr",
          "handelsplaetze": "Europa (ex-AT)",
          "kapest": true,
          "appIos": "4,6 / 5",
          "kundenservice": "E-Mail, Telefon, Chat"
        },
        "quellen": {
          "depotgebuehr": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 23.11.2026"
          },
          "etfSparplanKosten": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 23.11.2026"
          },
          "sparrate": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 23.11.2026"
          },
          "intervalle": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 23.11.2026"
          },
          "handelsplaetze": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 23.11.2026"
          },
          "appIos": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 23.11.2026"
          },
          "kundenservice": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 23.11.2026"
          },
          "kapest": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 23.11.2026: „Steuereinfach für Neukunden“."
          },
          "orderkosten": {
            "url": "https://at.scalable.capital/trading-gebuehren",
            "stand": "23.11.2026",
            "hinweis": "Scalable Capital Österreich, Trading-Gebühren: 0,99 € je Order über gettex, Xetra 1,99 €."
          },
          "zinsfreiAbStart": {
            "url": "https://at.scalable.capital/country-annex-austria",
            "stand": "25.11.2026",
            "hinweis": "Länderanhang Österreich der Scalable Capital Bank GmbH Zweigniederlassung Österreich (Kundendokumente ab 20.11.2026), Preis- und Leistungsverzeichnis Österreich, Verzinsung von Guthaben: „Verrechnungskonten: 0,00 % p.a.“ Zinsübersicht Österreich (at.scalable.capital/zinsuebersicht, gelesen 25.11.2026): Verrechnungskonten „0 % p.a.“, mit und ohne PRIME+. Zinsen gibt es nur auf dem Tagesgeld, einem eigenen Konto (Hilfe Österreich, help.scalable.capital/de-AT, „Wie eröffne ich das Tagesgeldkonto?“): „Nach der Eröffnung erhält Ihr Tagesgeldkonto eine eigene IBAN.“ und für den Zins „müssen Sie Guthaben aktiv auf dieses Konto einzahlen“. Scalable Affiliate-Team, Mail vom 26.11.2026 auf unsere Frage zum Verrechnungskonto in Österreich: „der Mechanismus ist in allen Ländern gleich: Zinsen gibt es nur im separaten Tagesgeldkonto.“ Beleg ~/rebrand/data/vergleiche/belege/scalable/2026-11-26-2a27dea4.txt."
          },
          "halalEtfsFonds": {
            "url": "https://www.justetf.com/at/scalable-capital-etp-universe.html",
            "stand": "23.12.2026",
            "hinweis": "Als Sparplan kaufbar: iShares MSCI World Islamic, Invesco MSCI ACWI Islamic, HANetf Saturna Al-Kawthar Global Focused Equity nach justETF Österreich, „Scalable Capital ETF Universum“ (Stand der Liste 30.11.2026, abgerufen am 01.12.2026), dazu Invesco Dow Jones Islamic Global Developed Markets schriftlich vom Scalable Affiliate-Team für Kunden mit Wohnsitz in Österreich (Mail vom 23.12.2026): „ISIN 1: Einmalkauf und Sparplan möglich“. Nicht als Sparplan: Comgest Growth Europe S, Franklin Shariah Technology Fund (ebd., „Einmalkauf möglich, Sparplan nicht möglich“). " + AT_ETF_UNIVERSUM
          },
          "halalSukuk": {
            "url": "https://www.justetf.com/at/scalable-capital-etp-universe.html",
            "stand": "01.12.2026",
            "hinweis": "Kaufbar: iShares USD Sukuk. justETF Österreich, „Scalable Capital ETF Universum“ (Stand der Liste 30.11.2026, abgerufen am 01.12.2026). " + AT_SUKUK_UNIVERSUM
          },
          "halalEdelmetalle": {
            "url": "https://www.justetf.com/at/scalable-capital-etp-universe.html",
            "stand": "01.12.2026",
            "hinweis": "Kaufbar: Invesco Physical Gold, Invesco Physical Silver, WisdomTree Physical Gold, WisdomTree Core Physical Gold, WisdomTree Physical Swiss Gold, WisdomTree Physical Silver, WisdomTree Core Physical Silver, Royal Mint Physical Gold ETC. justETF Österreich, „Scalable Capital ETF Universum“ (Stand der Liste 30.11.2026, abgerufen am 01.12.2026): alle acht in der Liste. " + AT_METALL_UNIVERSUM
          }
        },
        "finanzPunkte": {
          "depotgebuehr": 16,
          "etfSparplanProzent": 6,
          "etfSparplanPauschal": 4,
          "orderProzent": 3,
          "orderPauschal": 4,
          "mindestsparrate": 3,
          "maximalsparrate": 0.667,
          "intervalle": 2.5,
          "handelsplaetze": 1,
          "kapest": 9,
          "kundenservice": 5,
          "app": 5,
          "abzug": 0
        },
        "halalAnlagenPunkte": {
          "halalEtfsFonds": 4,
          "halalSukuk": 1,
          "halalEdelmetalle": 8
        }
      },
      {
        "id": "trading-212-sparplan-at",
        "name": "Trading 212",
        "produkt": "Depot",
        "domain": "trading212.com",
        "haus": "trading212",
        "werte": {
          "zinsfreiAbStart": "gut",
          "halalEtfsFonds": "4 von 6",
          "halalSukuk": "1 von 1",
          "halalEdelmetalle": "8 von 8",
          "depotgebuehr": "0 €",
          "orderkosten": "0 € (Wiener Börse 0 €)",
          "etfSparplanKosten": "0 €",
          "sparrate": "1 € bis unbegrenzt",
          "intervalle": "Monat, Halbjahr, Tag, Woche",
          "handelsplaetze": "AT, Europa (ex-AT), USA, Sonstige, OTC",
          "kapest": false,
          "appIos": "4,6 / 5",
          "kundenservice": "E-Mail, Chat"
        },
        "quellen": {
          "depotgebuehr": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "25.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 25.11.2026: Zeile „Trading 212 Depot“, Depotgebühr (p.a.): „0€“"
          },
          "etfSparplanKosten": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "25.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 25.11.2026: Zeile „Trading 212 Depot“, Ausführungskosten ETF-Sparplan: „0€“"
          },
          "sparrate": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "25.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 25.11.2026: Zeile „Trading 212 Depot“, Sparrate: „1€ bis unbegrenzt“"
          },
          "intervalle": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "25.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 25.11.2026: Zeile „Trading 212 Depot“, Ausführungsintervalle: angehakt: Monat, Halbjahr, Tag, Woche"
          },
          "handelsplaetze": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "25.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 25.11.2026: Zeile „Trading 212 Depot“, Handelsplätze: angehakt: AUT, Europa (ex-AUT), USA, Sonstige, OTC"
          },
          "kapest": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "25.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 25.11.2026: Zeile „Trading 212 Depot“, Steuereinfach in Österreich: Kreuz (nicht steuereinfach)"
          },
          "appIos": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "25.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 25.11.2026: Zeile „Trading 212 Depot“, App-Bewertung: „4,6 / 5“"
          },
          "kundenservice": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "25.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 25.11.2026: Zeile „Trading 212 Depot“, Kundenservice: Kanäle laut Symbolen: E-Mail, Chat"
          },
          "orderkosten": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "25.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 25.11.2026: Zeile „Trading 212 Depot“, Kosten pro Order: „0€“, Kosten Wien-Order „0€“"
          },
          "zinsfreiAbStart": {
            "url": "https://helpcentre.trading212.com/hc/en-us/articles/15475153380637-What-is-interest-on-cash",
            "stand": "25.11.2026",
            "hinweis": "Trading 212 Help Centre, „What is interest on cash“, gelesen am 25.11.2026: „You can disable it at any time via the 'Interest on cash' dashboard in your app“ und für das Einschalten „Tap the 'Enable' button.“ Für Trading 212 EU GmbH gilt „interest is paid on EUR balances up to €100,000 per account“. Zinsseite trading212.com/de/interest-on-cash, gelesen am 24.09.2026: „Wenn du Zinsen aktivierst, halten wir dein Guthaben bei unseren Partnerbanken und in qualifizierten Geldmarktfonds. Andernfalls halten wir es ausschließlich bei unseren Partnerbanken.“ Zinsen laufen also erst nach eigener Aktivierung."
          },
          "halalEtfsFonds": {
            "url": "https://www.trading212.com/de/trading-instruments/invest",
            "stand": "01.12.2026",
            "hinweis": "Kaufbar: iShares MSCI World Islamic, Invesco Dow Jones Islamic Global Developed Markets, Invesco MSCI ACWI Islamic, HANetf Saturna Al-Kawthar Global Focused Equity. Nicht im Angebot: Comgest Growth Europe S, Franklin Shariah Technology Fund. Trading 212, Liste „Alle Trading-Instrumente“, jede ISIN im Browser gesucht am 01.12.2026. Comgest Growth Europe S und Franklin Shariah Technology Fund stehen nicht in der Liste. Die Liste gilt für alle Trading-212-Gesellschaften, eine Länderspalte gibt es nicht. " + AT_ETF_UNIVERSUM
          },
          "halalSukuk": {
            "url": "https://www.trading212.com/de/trading-instruments/invest",
            "stand": "01.12.2026",
            "hinweis": "Kaufbar: iShares USD Sukuk. Trading 212, Liste „Alle Trading-Instrumente“, jede ISIN im Browser gesucht am 01.12.2026. Comgest Growth Europe S und Franklin Shariah Technology Fund stehen nicht in der Liste. Die Liste gilt für alle Trading-212-Gesellschaften, eine Länderspalte gibt es nicht. " + AT_SUKUK_UNIVERSUM
          },
          "halalEdelmetalle": {
            "url": "https://www.trading212.com/de/trading-instruments/invest",
            "stand": "01.12.2026",
            "hinweis": "Kaufbar: Invesco Physical Gold, Invesco Physical Silver, WisdomTree Physical Gold, WisdomTree Core Physical Gold, WisdomTree Physical Swiss Gold, WisdomTree Physical Silver, WisdomTree Core Physical Silver, Royal Mint Physical Gold ETC. Trading 212, Liste „Alle Trading-Instrumente“, jede ISIN im Browser gesucht am 01.12.2026. Comgest Growth Europe S und Franklin Shariah Technology Fund stehen nicht in der Liste. Die Liste gilt für alle Trading-212-Gesellschaften, eine Länderspalte gibt es nicht. " + AT_METALL_UNIVERSUM
          }
        },
        "finanzPunkte": {
          "depotgebuehr": 16,
          "etfSparplanProzent": 6,
          "etfSparplanPauschal": 4,
          "orderProzent": 3,
          "orderPauschal": 6,
          "mindestsparrate": 3,
          "maximalsparrate": 1,
          "intervalle": 2.0,
          "handelsplaetze": 2,
          "kapest": 0,
          "kundenservice": 3,
          "app": 5,
          "abzug": 0
        },
        "halalAnlagenPunkte": {
          "halalEtfsFonds": 4,
          "halalSukuk": 1,
          "halalEdelmetalle": 8
        }
      },
      {
        "id": "bitpanda-sparplan-at",
        "name": "Bitpanda",
        "produkt": "Depot",
        "domain": "bitpanda.com",
        "haus": "bitpanda",
        "werte": {
          "zinsfreiAbStart": "gut",
          "halalEtfsFonds": "3 von 6",
          "halalSukuk": "0 von 1",
          "halalEdelmetalle": "8 von 8",
          "depotgebuehr": "0 €",
          "orderkosten": "1 €",
          "etfSparplanKosten": "0 €",
          "sparrate": "2 € bis unbegrenzt",
          "intervalle": "Monat, Wöchentlich, Zweiwöchentlich",
          "handelsplaetze": "DE",
          "kapest": true,
          "appIos": "4,6 / 5",
          "kundenservice": "Chat"
        },
        "quellen": {
          "depotgebuehr": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "25.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 25.11.2026: Zeile „Bitpanda“, Depotgebühr (p.a.): „0€“"
          },
          "etfSparplanKosten": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "25.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 25.11.2026: Zeile „Bitpanda“, Ausführungskosten ETF-Sparplan: „0€“"
          },
          "sparrate": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "25.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 25.11.2026: Zeile „Bitpanda“, Sparrate: „2€ bis unbegrenzt“"
          },
          "intervalle": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "25.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 25.11.2026: Zeile „Bitpanda“, Ausführungsintervalle: angehakt: Monat, Wöchentlich, Zweiwöchentlich"
          },
          "handelsplaetze": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "25.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 25.11.2026: Zeile „Bitpanda“, Handelsplätze: angehakt: DE"
          },
          "kapest": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "25.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 25.11.2026: Zeile „Bitpanda“, Steuereinfach in Österreich: Haken (steuereinfach). Bitpanda führt Aktien und ETFs seit Ende Januar 2026 als echte Wertpapiere (bitpanda.com/en/stocks: „No, you trade real physical stocks and ETFs with full economic rights.“)"
          },
          "appIos": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "25.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 25.11.2026: Zeile „Bitpanda“, App-Bewertung: „4,6 / 5“"
          },
          "kundenservice": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "25.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 25.11.2026: Zeile „Bitpanda“, Kundenservice: Kanäle laut Symbolen: Chat"
          },
          "orderkosten": {
            "url": "https://www.bitpanda.com/en/stocks",
            "stand": "25.11.2026",
            "hinweis": "Bitpanda Stocks, FAQ, gelesen am 25.11.2026: „There's a flat trade fee of €1 per trade (or equivalent currency value) when buying or selling.“ und „Holding your stocks or ETFs is free and there are no custody fees.“ Finanzfluss Österreich: Kosten Wien-Order „Nicht möglich“."
          },
          "zinsfreiAbStart": {
            "url": "https://www.bitpanda.com/en/bitpanda-cash-plus",
            "stand": "25.11.2026",
            "hinweis": "Bitpanda Cash Plus, gelesen am 25.11.2026: Ertrag auf Guthaben gibt es erst nach Einschalten: „By switching the toggles you accept the derivative contract and start earning a yield.“ Ohne diesen Schritt läuft kein Zins. Ob Cash Plus für Kunden in Österreich angeboten wird, nennt die Seite nicht."
          },
          "halalEtfsFonds": {
            "url": "https://www.justetf.com/at/etf-profile.html?isin=IE00B27YCN58",
            "stand": "01.12.2026",
            "hinweis": "Kaufbar: iShares MSCI World Islamic, Invesco Dow Jones Islamic Global Developed Markets, HANetf Saturna Al-Kawthar Global Focused Equity. Nicht im Angebot: Comgest Growth Europe S, Franklin Shariah Technology Fund. Offen: Invesco MSCI ACWI Islamic. justETF Österreich, Sparplan-Angebote für Österreich (Tabelle „Alle Angebote anzeigen“), abgerufen am 01.12.2026; ein Portal-Beleg, Bitpanda veröffentlicht keine eigene Liste (Hilfeseite: Suche in der App), Fonds führt Bitpanda laut broker-test.at nicht. Invesco MSCI ACWI Islamic steht in keiner Liste, offen. " + AT_ETF_UNIVERSUM
          },
          "halalSukuk": {
            "url": "https://www.justetf.com/at/etf-profile.html?isin=IE00B27YCN58",
            "stand": "01.12.2026",
            "hinweis": "Nicht im Angebot belegt: iShares USD Sukuk (IE000929U2U9). Finanzfluss (gelesen am 01.12.2026) nennt Bitpanda für diesen Fonds nicht, sondern N26, Scalable Capital, Trade Republic und finanzen.net zero; im Vault-Register steht Bitpanda für diese ISIN unter „nicht im Angebot“ (07.11.2026). justETF Österreich führt Bitpanda dort im Sparplan-Block, widerspricht also; solange Bitpanda selbst nichts belegt, zählt der Sukuk nicht (Elias: keine Widersprüche online). Bitpanda veröffentlicht keine eigene Liste (Hilfeseite: Suche in der App). " + AT_SUKUK_UNIVERSUM
          },
          "halalEdelmetalle": {
            "url": "https://www.justetf.com/at/etf-profile.html?isin=IE00B27YCN58",
            "stand": "01.12.2026",
            "hinweis": "Kaufbar: Invesco Physical Gold, Invesco Physical Silver, WisdomTree Physical Gold, WisdomTree Core Physical Gold, WisdomTree Physical Swiss Gold, WisdomTree Physical Silver, WisdomTree Core Physical Silver, Royal Mint Physical Gold ETC. justETF Österreich, Sparplan-Angebote für Österreich (Tabelle „Alle Angebote anzeigen“), abgerufen am 01.12.2026; ein Portal-Beleg, Bitpanda veröffentlicht keine eigene Liste (Hilfeseite: Suche in der App), Fonds führt Bitpanda laut broker-test.at nicht. Invesco MSCI ACWI Islamic steht in keiner Liste, offen. " + AT_METALL_UNIVERSUM
          }
        },
        "finanzPunkte": {
          "depotgebuehr": 16,
          "etfSparplanProzent": 6,
          "etfSparplanPauschal": 4,
          "orderProzent": 3,
          "orderPauschal": 4,
          "mindestsparrate": 2,
          "maximalsparrate": 1,
          "intervalle": 1.5,
          "handelsplaetze": 1,
          "kapest": 9,
          "kundenservice": 1,
          "app": 5,
          "abzug": 0
        },
        "halalAnlagenPunkte": {
          "halalEtfsFonds": 3,
          "halalSukuk": 0,
          "halalEdelmetalle": 8
        }
      },
      {
        "id": "n26-sparplan-at",
        "name": "N26",
        "produkt": "Aktien und ETFs",
        "domain": "n26.com",
        "haus": "n26",
        "werte": {
          "zinsfreiAbStart": "gut",
          "halalEtfsFonds": "3 von 6",
          "halalSukuk": "1 von 1",
          "halalEdelmetalle": "3 von 8",
          "depotgebuehr": "0 €",
          "orderkosten": "0,90 €",
          "etfSparplanKosten": "0 €",
          "sparrate": "1 € bis unbegrenzt",
          "intervalle": "Monat, Quartal, Halbjahr, Jahr",
          "handelsplaetze": "DE",
          "kapest": false,
          "appIos": "4,6 / 5",
          "kundenservice": "Chat"
        },
        "quellen": {
          "depotgebuehr": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "25.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 25.11.2026: Zeile „N26 Standard Depot“, Depotgebühr (p.a.): „0€“"
          },
          "etfSparplanKosten": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "25.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 25.11.2026: Zeile „N26 Standard Depot“, Ausführungskosten ETF-Sparplan: „0€“"
          },
          "sparrate": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "25.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 25.11.2026: Zeile „N26 Standard Depot“, Sparrate: „1€ bis unbegrenzt“"
          },
          "intervalle": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "25.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 25.11.2026: Zeile „N26 Standard Depot“, Ausführungsintervalle: angehakt: Monat, Quartal, Halbjahr, Jahr"
          },
          "handelsplaetze": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "25.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 25.11.2026: Zeile „N26 Standard Depot“, Handelsplätze: angehakt: DE"
          },
          "kapest": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "25.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 25.11.2026: Zeile „N26 Standard Depot“, Steuereinfach in Österreich: Kreuz (nicht steuereinfach)"
          },
          "appIos": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "25.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 25.11.2026: Zeile „N26 Standard Depot“, App-Bewertung: „4,6 / 5“"
          },
          "kundenservice": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "25.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 25.11.2026: Zeile „N26 Standard Depot“, Kundenservice: Kanäle laut Symbolen: Chat"
          },
          "orderkosten": {
            "url": "https://n26.com/de-at/aktien-und-etfs",
            "stand": "25.11.2026",
            "hinweis": "N26 Aktien und ETFs, gelesen am 25.11.2026: „Für den Kauf oder Verkauf von Aktien, ETFs und ETCs fällt eine pauschale Ordergebühr von 0,90 € an.“ Kosten Wien-Order laut Finanzfluss „nicht möglich“."
          },
          "zinsfreiAbStart": {
            "url": "https://n26.com/de-at/sparkonto",
            "stand": "25.11.2026",
            "hinweis": "N26 Sparkonto-Seite, gelesen am 25.11.2026: „Dein Hauptkonto nutzt du für alltägliche Transaktionen und Zahlungen, dein Geld wird jedoch nicht verzinst.“ und „Die Zinsen werden nur auf dein Guthaben auf diesem separaten Tagesgeldkonto gezahlt.“ Das Anlagekonto für Aktien und ETFs steht in der App neben dem Hauptkonto (n26.com/de-at/aktien-und-etfs: „Finanzkonten für das Hauptkonto, Aktien und ETFs und Kryptowährungen“)."
          },
          "halalEtfsFonds": {
            "url": "https://n26.com/de-de/aktien-und-etfs",
            "stand": "21.10.2026",
            "hinweis": "Kaufbar: iShares MSCI World Islamic, Invesco Dow Jones Islamic Global Developed Markets, HANetf Saturna Al-Kawthar Global Focused Equity. Nicht im Angebot: Invesco MSCI ACWI Islamic, Comgest Growth Europe S, Franklin Shariah Technology Fund. N26 Aktien und ETFs (deutsche Seite, dasselbe Produkt), Beleg vom 21.10.2026; die Österreich-Seite lädt per Skript und war am 01.12.2026 nicht lesbar. Laut diesem Beleg stehen die genannten Papiere nicht im Angebot. " + AT_ETF_UNIVERSUM
          },
          "halalSukuk": {
            "url": "https://n26.com/de-de/aktien-und-etfs",
            "stand": "21.10.2026",
            "hinweis": "Kaufbar: iShares USD Sukuk. N26 Aktien und ETFs (deutsche Seite, dasselbe Produkt), Beleg vom 21.10.2026. " + AT_SUKUK_UNIVERSUM
          },
          "halalEdelmetalle": {
            "url": "https://www.finanzfluss.de/informer/etf/xs2115336336/",
            "stand": "07.11.2026",
            "hinweis": "Kaufbar: Invesco Physical Gold, Invesco Physical Silver, Royal Mint Physical Gold ETC. Nicht im Angebot: WisdomTree Physical Gold, WisdomTree Core Physical Gold, WisdomTree Physical Swiss Gold, WisdomTree Physical Silver, WisdomTree Core Physical Silver. Invesco Physical Gold und Silver: N26 Aktien und ETFs (deutsche Seite), Beleg vom 21.10.2026. Royal Mint: Finanzfluss Informer, gelesen am 07.11.2026. Die fünf WisdomTree-ETCs stehen laut Beleg vom 21.10.2026 nicht im Angebot. " + AT_METALL_UNIVERSUM
          }
        },
        "finanzPunkte": {
          "depotgebuehr": 16,
          "etfSparplanProzent": 6,
          "etfSparplanPauschal": 4,
          "orderProzent": 3,
          "orderPauschal": 4,
          "mindestsparrate": 3,
          "maximalsparrate": 1,
          "intervalle": 2.0,
          "handelsplaetze": 1,
          "kapest": 0,
          "kundenservice": 1,
          "app": 5,
          "abzug": 0
        },
        "halalAnlagenPunkte": {
          "halalEtfsFonds": 3,
          "halalSukuk": 1,
          "halalEdelmetalle": 3
        }
      }
    ],
  },
};
