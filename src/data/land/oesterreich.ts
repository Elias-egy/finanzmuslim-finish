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
 *    Zins nur nach Aktivierung (Trade Republic, Trading 212) zählen als ohne Zinsen.
 */
export const OESTERREICH: LandDaten = {
  "depot": {
    entwurf: false,
    stand: "01.12.2026",
    quellenHinweis: "Basis: Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026; eigene Halal-Prüfung mit Anbieter-Belegen. Traders Place, Smartbroker+ und DKB: Belege des deutschen Vergleichs, dasselbe Depot. Zulassung der Halal-Anlagen in Österreich: FMA-Register (Fondssuche ausländische OGAW, abgefragt am 01.12.2026) und die Prospekte der ETC-Emittenten Invesco und WisdomTree, Royal Mint laut HANetf. Kaufbar: Trade Republic nach seiner Liste „Handelsuniversum Österreich“, Trading 212 nach seiner Instrumentenliste, Smartbroker+ nach seiner Wertpapier-Schnittstelle, flatex nach dem flatex.at Fondsfinder (alle 01.12.2026), Bitpanda, Scalable und die DKB nach justETF und Finanzfluss (Portal-Belege), N26 und Traders Place nach den Belegen des deutschen Vergleichs. Trading 212, Bitpanda, N26 und easybank: Zeilen aus dem Finanzfluss-Vergleich Österreich, Preise von N26 und easybank aus ihren eigenen Preisblättern. Bank Direkt und Börse Live (beide Raiffeisenlandesbank Oberösterreich): Konditionen der Bank, Stand Oktober 2026. DADAT: Zins und Papiere schriftlich von der Bank (Mail vom 27.11.2026). Was ein Anbieter nicht belegt, steht als offen.",
    /* Prüfung 2 (S-2): ein Satz, er steht am Handy unter der Liste. */
    einleitung: ["Hier stehen Depots, die du mit Wohnsitz in Österreich eröffnen kannst. Steuereinfach heißt: Die Bank führt die KESt für dich ab."],
    kriterien: [{"titel": "Ohne Zinsen nutzbar", "text": "Liegt dein Guthaben ohne Zins, oder lassen sich die Zinsen abschalten? Ein Ja steht nur mit Beleg des Anbieters. Fehlt der Beleg, steht Offen und wir fragen nach."}, {"titel": "Halal-Anlagen für Österreich", "text": "Kannst du dort die sechs Halal-ETFs und Fonds, den Sukuk-ETF und die acht Edelmetall-ETCs kaufen, die in Österreich zugelassen sind? Gezählt wird nur, was in Österreich zum Vertrieb zugelassen ist."}],
    reihenfolge: ["traders-place-depot-at", "smartbroker-plus-depot-at", "trade-republic-depot-at", "flatex-depot-at", "scalable-capital-depot-at", "trading-212-depot-at", "bitpanda-depot-at", "dkb-depot-at", "n26-depot-at", "dadat-depot-at", "easybank-depot-at", "bank-direkt-depot-at", "boerse-live-depot-at", "erste-bank-selfinvest-depot-at"],
    anteilN: {"halalEtfsFonds": 6, "halalSukuk": 1, "halalEdelmetalle": 8},
    seoText: "Welches Depot ist halal? {anzahl} Depots für Österreich im Vergleich: ohne Zinsen nutzbar, steuereinfach mit KESt, und welche Halal-ETFs, Sukuk und Gold-ETCs dort kaufbar sind.",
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
          "halalEtfsFonds": "5 von 6",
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
            "url": "https://tradersplace.de/konditionen/deine-konditionen",
            "stand": "19.09.2026",
            "hinweis": "Beleg aus dem deutschen Vergleich, dasselbe Produkt für Kunden in Österreich: Reiter Kontokonditionen, „Zinssätze Verrechnungskonto … EUR-Verrechnungskonto Guthabenzinssatz 0% p.a. … Fremdwährungs-Verrechnungskonto (USD, CHF, GBP) Guthabenzinssatz 0% p.a.“ / Zinskonto (tradersplace.de/angebot/uebersicht/zinskonto): „Um das Zinskonto zu eröffnen, benötigst du ein Traders Place Depot. Einzahlungen auf das Zinskonto können nur von deinem bestehenden Traders Place Verrechnungskonto erfolgen“"
          },
          "orderkosten": {
            "url": "https://tradersplace.de/konditionen/deine-konditionen",
            "stand": "06.10.2026",
            "hinweis": "Beleg aus dem deutschen Vergleich, dasselbe Produkt für Kunden in Österreich: Handelsplatz gettex: „Gebühr je Order bei Aktien, ETFs, Fonds und Anleihen“ „€ 0,00“, „Gebühr bei Orders unter € 500,- Kurswert“ „€ 0,95“."
          },
          "etfSparplanKosten": {
            "url": "https://tradersplace.de/konditionen/deine-konditionen",
            "stand": "06.10.2026",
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
            "stand": "16.10.2026",
            "hinweis": "Kaufbar: iShares MSCI World Islamic, Invesco Dow Jones Islamic Global Developed Markets, Invesco MSCI ACWI Islamic, HANetf Saturna Al-Kawthar Global Focused Equity, Comgest Growth Europe S. Nicht im Angebot: Franklin Shariah Technology Fund. Traders Place Wertpapiersuche (deutscher Vergleich, dasselbe Depot), Beleg vom 16.10.2026. Der Franklin Shariah Technology Fund steht dort nicht im Angebot. Die Suche am 01.12.2026 lädt ihre Ergebnisse per Skript und konnte deshalb nicht neu abgefragt werden. " + AT_ETF_UNIVERSUM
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
          "halalEtfsFonds": 5,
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
    stand: "02.12.2026",
    quellenHinweis: "Basis: Preisblätter und Entgeltinformationen der Banken für Österreich, gelesen am 23.11.2026; DKB mit den Belegen des deutschen Vergleichs. Auswahl angelehnt an den Capitalo Girokonto-Vergleich, Stand 12.11.2026. DADAT, Bank Austria, Raiffeisenlandesbank NÖ-Wien und Bank Direkt: Preisblätter, Entgeltinformationen und Konditionenseiten der Banken, gelesen am 30.11.2026; bei DADAT dazu die Mail vom 27.11.2026 zum Verrechnungskonto des Depots. easybank, bank99 und BAWAG: Preisblätter und Entgeltinformationen, gelesen am 23.11.2026. Weitere 15 Konten (VG21-03, 02.12.2026): Hypo Tirol, Bank Burgenland, VKB-Bank, HYPO Oberösterreich, BTV, Schelhammer Capital Bank und Raiffeisen-Landesbank Kärnten aus den Entgeltinformationen, Preisblättern und Produktseiten der Banken; bunq, Revolut und Vivid aus ihren Entgeltinformationen, AGB und Hilfeseiten; Zins bei RLB Kärnten nur über den Bankenrechner der Arbeiterkammer, darum offen. Bei den neuen Konten steht, wo die Bank Konten führt (Filialen oder online). Überziehung wie in Deutschland (Elias VG20-01, 01.12.2026): Steht im Preisblatt „Eingeräumte Kontoüberziehung Dienst nicht verfügbar“ oder nur auf Vereinbarung, steht „Überziehung ab Start“ auf grün; eine Überschreitung ist dort nur eine Preisposition, keine eingeräumte Überziehung. Bank Direkt bleibt gelb, bis die Bank sagt, ob der Rahmen ab Start gilt. Eigene Halal-Prüfung mit Anbieter-Belegen.",
    einleitung: ["Hier stehen Girokonten für Wohnsitz in Österreich: ohne Zinsen, ohne Überziehungsrahmen ab Start und mit Karte ohne Kreditrahmen."],
    kriterien: [{"titel": "Ohne Zinsen nutzbar", "text": "Kein Guthabenzins und kein verzinstes Unterkonto, oder lässt sich beides abschalten?"}, {"titel": "Keine Überziehung ab Start", "text": "Wird dir nach der Eröffnung kein Überziehungsrahmen eingeräumt?"}, {"titel": "Karte ohne Kredit", "text": "Ist die Standardkarte ohne Kreditrahmen und ohne Teilzahlung?"}],
    /* VG21-03 (02.12.2026): 25 Konten. Platz 1 DKB und Platz 2 N26 (beide mit Link), ab Platz 3 nach angezeigter Note (Regel 1). Die 15 neuen
       Konten haben keinen Link; ihre Note rechnet nur aus dem, was belegt ist (Kontoführung, Halal-Merkmale), der Rest steht auf Offen oder Strich.
       RLB Kärnten (Zins offen) steht nach Note in der Gruppe 2,5 und zuletzt darin, sonst stiege die Note am Ende der Liste (Regel 7). */
    reihenfolge: ["dkb-girokonto-at", "n26-standard-at", "trade-republic-girokonto-at", "bank-austria-online-konto-at", "raiffeisen-girokonto-smart-at", "easybank-easy-gratis-at", "bank-direkt-gehaltskonto-at", "bank99-smartkonto99-at", "bawag-kontobox-small-at", "bunq-free-at", "revolut-standard-at", "bunq-core-at", "bank-burgenland-active-at", "bunq-elite-at", "bunq-pro-at", "hypo-ooe-konto-smart-at", "hypo-tirol-konto-pur-at", "vkb-kontopaket-smart-at", "rlb-kaernten-smart-konto-at", "dadat-girokonto-at", "vivid-standard-at", "btv-btvkonto-at", "schelhammer-kontopaket-basis-at", "vivid-plus-at", "vivid-prime-at"],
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
            "hinweis": "N26 Österreich, Überziehungsrahmen: „Akzeptiere die AGB – nach einer kurzen Überprüfung kannst du deinen Überziehungsrahmen aktivieren.“ Er wird also erst auf eigenen Wunsch eingeräumt."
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
            "hinweis": "easybank, Preisblatt easy gratis, Stand 14. Oktober 2026: „Eingeräumte Kontoüberziehung Dienst nicht verfügbar“ und „Zinsen bei Überschreitung 12,50% p.a.“ Überschreitung nur als Preisposition, keine eingeräumte Überziehung."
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
            "hinweis": "bank99, Entgeltinformation smartkonto99, Stand 1.2.2026: „Eingeräumte Kontoüberziehung Dienst nicht verfügbar“, „Überschreitung 9,99% p.a. (fix)“ und „Überschreitung des Überziehungsrahmens 4,5% p.a. (fix)“. Überschreitung nur als Preisposition, keine eingeräumte Überziehung."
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
            "hinweis": "BAWAG, Entgeltinformation KontoBox Small, Stand 01.07.2025: „Eingeräumte Kontoüberziehung Dienst nicht verfügbar“. Konditionenübersicht, Stand 23.9.2026: Sollzinssatz 12,50 %. Überschreitung nur als Preisposition, keine eingeräumte Überziehung."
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
            "hinweis": "Bank Austria Entgeltinformation Online-Konto, Datum 01.09.2026, abgerufen 30.11.2026: „eingeräumte Kontoüberziehung Dienst nicht verfügbar“ und „Überschreitung des Überziehungsrahmens Sollzinssatz 11,625 % p.a. (variabel)“. Überschreitung nur als Preisposition, keine eingeräumte Überziehung."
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
            "hinweis": "Raiffeisenlandesbank NÖ-Wien, Preisblatt Girokonto Bonus Smart, Datum 10.11.2025, abgerufen 30.11.2026: „Sollzinssatz p.a. fix, wenn ein Überziehungsrahmen ausdrücklich vereinbart wird, aktuell 9,990 %“ und „Es besteht kein Anspruch auf Überschreitungen.“ Zusatzblatt: „Der Kontoinhaber hat keinen Anspruch darauf, dass die Raiffeisenbank eine Überschreitung zulässt.“ Überschreitung nur als Preisposition, keine eingeräumte Überziehung."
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
          "debitkarte": "Mastercard Debitkarte, inklusive"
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
            "hinweis": "Hypo Tirol, Entgeltinformation Pur, Datum 01.04.2026: „Eingeräumte Kontoüberziehung Dienst nicht verfügbar“; Überschreitung nur als Preisposition (Überziehungszinsen 3,80 %)."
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
          "onlineEroeffnung": {
            "url": "https://www.hypotirol.com/konto-eroeffnen/konto-fuer-privatpersonen/konto-pur",
            "stand": "02.12.2026",
            "hinweis": "„Was brauchen Sie für die Kontoeröffnung? Hauptwohnsitz in Österreich. Online geht’s in wenigen Minuten.“"
          }
        },
        "finanzPunkte": {
          "kontofuehrung": 0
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
          "debitkarte": "Debit Mastercard, 1 Karte inklusive"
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
            "hinweis": "HYPO-BANK BURGENLAND AG, Entgeltinformation Active, Datum 23.04.2026: „Eingeräumte Kontoüberziehung Dienst nicht verfügbar“; Überschreitung nur mit Mahnspesen und Zinsen als Preisposition."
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
          "onlineEroeffnung": {
            "url": "https://www.bank-bgld.at/de/privatkunden/konto-karte/kontomodelle/active-konto",
            "stand": "02.12.2026",
            "hinweis": "„Wie eröffne ich ein active Konto? 1. Termin in Wunschfiliale vereinbaren“."
          }
        },
        "finanzPunkte": {
          "kontofuehrung": 0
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
          "debitkarte": "Debitkarte, 1 Karte 0,00 €"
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
            "hinweis": "VKB (Volkskreditbank AG), Entgeltinformation Kontopaket VKB-SMART, 1. Oktober 2026: „Eingeräumte Kontoüberziehung (wenn vereinbart) Sollzinsen p.a. 12,125 %“ und „Überschreitung des Überziehungsrahmens (ohne Anspruch)“. Der Rahmen besteht also nur, wenn er vereinbart wird (Regel Überziehung Österreich wie Deutschland vom 01.12.2026)."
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
          "onlineEroeffnung": {
            "url": "https://www.vkb-bank.at/konten-karten/konten/kontopaket-vkb-smart/",
            "stand": "02.12.2026",
            "hinweis": "„Eröffnen Sie in Ihrer Wunschfiliale Ihr neues privates Gehalts- oder Pensionskonto.“"
          }
        },
        "finanzPunkte": {
          "kontofuehrung": 0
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
          "debitkarte": "Debitkarte, inklusive"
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
            "hinweis": "HYPO Oberösterreich, Seite Girokonto: „Individuell einen Überziehungsrahmen vereinbaren“. Konditionen 01.10.2026: „Sollzinssatz (eingeräumte Kontoüberziehung) 9,125 %“, „Überschreitungszinssatz 12,925 %“."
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
          "onlineEroeffnung": {
            "url": "https://www.hypo.at/de/konto-karten/girokonto.html",
            "stand": "02.12.2026",
            "hinweis": "Auf der Girokonto-Seite nur „Termin vereinbaren“."
          }
        },
        "finanzPunkte": {
          "kontofuehrung": 0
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
          "debitkarte": "BTV Debitkarte, inklusive"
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
          "onlineEroeffnung": {
            "url": "https://btv.at/privatkunden/konto-karte/btvkonto/",
            "stand": "02.12.2026",
            "hinweis": "„Ein Wohnsitz in Österreich ist Voraussetzung, um das Konto online zu eröffnen.“"
          }
        },
        "finanzPunkte": {
          "kontofuehrung": 0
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
          "debitkarte": "Debit-Mastercard, 1 Karte im Paket"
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
          }
        },
        "finanzPunkte": {
          "kontofuehrung": -1
        }
      },
      {
        "id": "rlb-kaernten-smart-konto-at",
        "name": "Raiffeisen-Landesbank Kärnten",
        "produkt": "Smart Konto (Filialen in Kärnten)",
        "domain": "raiffeisen.at",
        "haus": "raiffeisen-kaernten",
        "werte": {
          "zinsfreiAbStart": null,
          "keinDispoAbStart": "gut",
          "karteOhneKredit": "gut",
          "kontofuehrung": "23,97 € im Quartal (7,99 € im Monat)",
          "debitkarte": "Debitkarte, 0 € im Jahr"
        },
        "quellen": {
          "zinsfreiAbStart": {
            "url": "https://www.bankenrechner.at/girokontoDetail?idgirokonto=182566&idbank=10695&opt_ueberziehen=-1&opt_nutzer=280&opt_kreditkarte_erw=-1&action=giroDetailSubmit",
            "stand": "02.12.2026",
            "hinweis": "Bankenrechner der Arbeiterkammer (offizielle VZKG-Seite, von der Bank selbst gepflegt), Raiffeisen Landesbank Kärnten, Smart Konto: „Habenzinsen: 0,000 % Art des Zinssatzes: fix“, Letzte Aktualisierung 22.10.2026. Nur Beleg zweiter Hand."
          },
          "keinDispoAbStart": {
            "url": "https://www.raiffeisen.at/ktn/rlb/de/privatkunden/konto/girokonto.html",
            "stand": "02.12.2026",
            "hinweis": "Raiffeisen Landesbank Kärnten, Girokonto-FAQ: „Wie viel Sie mit Ihrem Girokonto ins Minus können, hängt von Ihrem Kontorahmen ab … Kontaktieren Sie Ihre:n Berater:in bezüglich eines möglichen Kontorahmens.“ Rahmen also nur auf Vereinbarung. Mittlere Sicherheit."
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
          }
        },
        "finanzPunkte": {
          "kontofuehrung": 0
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
          "debitkarte": "Mastercard oder Visa, 0 €"
        },
        "quellen": {
          "zinsfreiAbStart": {
            "url": "https://cdn.revolut.com/terms_and_conditions/pdf/gesch_ftsbedingungen_f_r_privatkunden_b48e9f7d_3.3.0_1724848527_de.pdf",
            "stand": "02.12.2026",
            "hinweis": "Revolut Bank UAB, Geschäftsbedingungen für Privatkunden, Teil II (für alle Kunden außer Deutschland-Zweigniederlassung, gültig ab 30.10.2024): „Auf die Einlagen auf deinem Girokonto zahlen wir keine Zinsen. Du kannst Zinsen verdienen, indem du dein Geld in eines unserer Zinsprodukte einzahlst, die wir von Zeit zu Zeit anbieten können.“ Die aktuelle AT-Fassung auf revolut.com/de-AT/legal/terms/ ist für Server und Browser gesperrt (HTTP 403), deshalb ist die PDF-Fassung vom Anbieter-CDN die Quelle."
          },
          "keinDispoAbStart": {
            "url": "https://cdn.revolut.com/terms_and_conditions/pdf/entgeltinformation_revolut_bank_uab_zweigniederlassung_deutschland_6d6dd2df_1.1.1_1762355972_de.pdf",
            "stand": "02.12.2026",
            "hinweis": "Revolut Bank UAB, Entgeltinformation Girokonto (Zweigniederlassung Deutschland, gültig ab 05.11.2025): „Eingeräumte Kontoüberziehung Nicht verfügbar“, „Geduldete Kontoüberziehung Nicht verfügbar“. Dazu AGB Teil II (Datei gesch_ftsbedingungen_f_r_privatkunden_b48e9f7d_3.3.0_1724848527_de.pdf): „Du kannst dir kein Geld auf deinem Konto leihen, es sei denn, du nimmst eines unserer Kreditprodukte in Anspruch.“ Eine eigene Entgeltinformation für Österreich war nicht lesbar (revolut.com/de-AT/legal/standard-fees/ gesperrt); Beleg aus dem deutschen Dokument derselben Bank, Produkt gleich."
          },
          "karteOhneKredit": {
            "url": "https://cdn.revolut.com/terms_and_conditions/pdf/entgeltinformation_revolut_bank_uab_zweigniederlassung_deutschland_6d6dd2df_1.1.1_1762355972_de.pdf",
            "stand": "02.12.2026",
            "hinweis": "Entgeltinformation: „Ausgabe und Verwaltung einer Debitkarte 0 €“; „Virtuelle Debitkarten sind kostenlos. Die erste physische Debitkarte ist kostenlos.“ Debitkarte, kein Kreditrahmen."
          },
          "kontofuehrung": {
            "url": "https://cdn.revolut.com/terms_and_conditions/pdf/entgeltinformation_revolut_bank_uab_zweigniederlassung_deutschland_6d6dd2df_1.1.1_1762355972_de.pdf",
            "stand": "02.12.2026",
            "hinweis": "Entgeltinformation: „Kontoführung 0 €“ und „Standard Konto Kostenlos“ (Dokument der Zweigniederlassung Deutschland; Österreich-Seite gesperrt)."
          },
          "debitkarte": {
            "url": "https://cdn.revolut.com/terms_and_conditions/pdf/entgeltinformation_revolut_bank_uab_zweigniederlassung_deutschland_6d6dd2df_1.1.1_1762355972_de.pdf",
            "stand": "02.12.2026",
            "hinweis": "Entgeltinformation: erste physische Debitkarte kostenlos, jede weitere Standard-Karte 6 €."
          }
        },
        "finanzPunkte": {
          "kontofuehrung": 15,
          "ohneBedingung": 4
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
          "kontofuehrung": "0 €"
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
          }
        },
        "finanzPunkte": {
          "kontofuehrung": 15,
          "ohneBedingung": 4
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
          "kontofuehrung": "3,99 €"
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
          }
        },
        "finanzPunkte": {
          "kontofuehrung": 3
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
          "kontofuehrung": "9,99 €"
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
          }
        },
        "finanzPunkte": {
          "kontofuehrung": 0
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
          "kontofuehrung": "18,99 €"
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
          }
        },
        "finanzPunkte": {
          "kontofuehrung": -1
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
          "kontofuehrung": "4,90 €"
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
          }
        },
        "finanzPunkte": {
          "kontofuehrung": 3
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
          "kontofuehrung": "6,90 €"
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
          }
        },
        "finanzPunkte": {
          "kontofuehrung": 0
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
          "kontofuehrung": "9,90 €"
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
          }
        },
        "finanzPunkte": {
          "kontofuehrung": 0
        }
      }
    ],
  },
  "krypto": {
    entwurf: false,
    stand: "30.11.2026",
    quellenHinweis: "Basis: Finanzfluss Krypto-Börsen-Vergleich (Deutschland), Stand 14.09.2026, für Anbieter mit demselben Angebot in Österreich; Trade Republic mit Belegen für Österreich. Eigene Halal-Prüfung mit Anbieter-Belegen.",
    einleitung: ["Hier stehen Krypto-Anbieter, die du mit Wohnsitz in Österreich nutzen kannst.", "Entscheidend sind echte Coins, die Auszahlung auf deine eigene Wallet und ein Guthaben ohne Zinsen oder Staking ab Start."],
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
          "sicherheit": "2FA per SMS",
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
          "sicherheit": 25,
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
    quellenHinweis: "Basis: Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026. Royal Mint Gold-ETC: in Österreich registriert laut HANetf, kaufbar laut Liste des Anbieters, justETF Österreich oder laut deutschem Vergleich bei demselben Depot. Die sieben Edelmetall-ETCs von Invesco und WisdomTree: Österreich genannt in den Prospekten der Emittenten (04.06.2026 und 06.03.2026). Halal-ETFs und Fonds: Zulassung laut FMA-Register, abgefragt am 01.12.2026. Eigene Halal-Prüfung mit Anbieter-Belegen.",
    einleitung: ["Hier stehen Depots, in denen du mit Wohnsitz in Österreich den Royal Mint Gold-ETC kaufen kannst. Hinter jedem Anteil liegt echtes Gold, Barren und Münzen lassen sich ausliefern.", "Wie Gewinne aus dem Gold-ETC in Österreich besteuert werden, klärst du am besten mit einem Steuerberater."],
    reihenfolge: ["traders-place-depot-gold-at", "trade-republic-depot-gold-at", "smartbroker-plus-depot-gold-at", "flatex-depot-gold-at", "scalable-capital-depot-gold-at", "bitpanda-depot-gold-at", "trading-212-depot-gold-at", "dkb-depot-gold-at", "dadat-depot-gold-at"],
    untertitel: "Welcher Broker passt, wenn du Gold islamkonform kaufen willst",
    seoText: "Wo kannst du Gold halal kaufen? {anzahl} Depots für Österreich im Vergleich: ohne Zinsen nutzbar, mit dem Royal Mint Gold-ETC und den Kosten pro Kauf.",
    anteilN: {"halalEtfsFonds": 6, "halalSukuk": 1, "halalEdelmetalle": 8},
    kriterien: [{"titel": "Ohne Zinsen nutzbar", "text": "Liegt dein Guthaben ohne Zins, oder lassen sich die Zinsen abschalten? Nur solche Depots stehen in diesem Vergleich."}, {"titel": "Royal Mint kaufbar", "text": "Kannst du dort den Royal Mint Gold-ETC kaufen? Er ist in Österreich registriert, nur solche Depots stehen hier."}, {"titel": "Halal-Anlagen im selben Depot", "text": "Bekommst du im selben Depot auch Halal-ETFs und Fonds, den Sukuk-ETF und die weiteren Edelmetall-ETCs, die in Österreich zugelassen sind? Gold gehört zum Anlegen, du brauchst dafür kein zweites Depot."}, {"titel": "Kosten pro Kauf", "text": "Was kostet dich ein Kauf? Es zählen Depotgebühr, Orderkosten, Handelsplätze, Steuerabführung, Service und App."}],
    anbieter: [
      {
        "id": "traders-place-depot-gold-at",
        "name": "Traders Place",
        "produkt": "Depot",
        "domain": "tradersplace.de",
        "haus": "traders-place",
        "werte": {
          "zinsfreiAbStart": "gut",
          "halalEtfsFonds": "5 von 6",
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
            "url": "https://tradersplace.de/konditionen/deine-konditionen",
            "stand": "19.09.2026",
            "hinweis": "Beleg aus dem deutschen Vergleich, dasselbe Produkt für Kunden in Österreich: Reiter Kontokonditionen, „Zinssätze Verrechnungskonto … EUR-Verrechnungskonto Guthabenzinssatz 0% p.a. … Fremdwährungs-Verrechnungskonto (USD, CHF, GBP) Guthabenzinssatz 0% p.a.“ / Zinskonto (tradersplace.de/angebot/uebersicht/zinskonto): „Um das Zinskonto zu eröffnen, benötigst du ein Traders Place Depot. Einzahlungen auf das Zinskonto können nur von deinem bestehenden Traders Place Verrechnungskonto erfolgen“"
          },
          "orderkosten": {
            "url": "https://tradersplace.de/konditionen/deine-konditionen",
            "stand": "06.10.2026",
            "hinweis": "Beleg aus dem deutschen Vergleich, dasselbe Produkt für Kunden in Österreich: Handelsplatz gettex: „Gebühr je Order bei Aktien, ETFs, Fonds und Anleihen“ „€ 0,00“, „Gebühr bei Orders unter € 500,- Kurswert“ „€ 0,95“."
          },
          "etfSparplanKosten": {
            "url": "https://tradersplace.de/konditionen/deine-konditionen",
            "stand": "06.10.2026",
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
            "stand": "16.10.2026",
            "hinweis": "Kaufbar: iShares MSCI World Islamic, Invesco Dow Jones Islamic Global Developed Markets, Invesco MSCI ACWI Islamic, HANetf Saturna Al-Kawthar Global Focused Equity, Comgest Growth Europe S. Nicht im Angebot: Franklin Shariah Technology Fund. Traders Place Wertpapiersuche (deutscher Vergleich, dasselbe Depot), Beleg vom 16.10.2026. Der Franklin Shariah Technology Fund steht dort nicht im Angebot. Die Suche am 01.12.2026 lädt ihre Ergebnisse per Skript und konnte deshalb nicht neu abgefragt werden. " + AT_ETF_UNIVERSUM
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
          "halalEtfsFonds": 5,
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
    quellenHinweis: "Basis: Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026; Sparplan-Angebote für Österreich laut justETF, Stand 11/2026. Halal-ETFs und Fonds: Zulassung laut FMA-Register, abgefragt am 01.12.2026; kaufbar nach den Listen der Anbieter (Stand 01.12.2026). Eigene Halal-Prüfung mit Anbieter-Belegen.",
    einleitung: ["Hier stehen Depots, in denen der ETF-Sparplan für Kunden in Österreich nichts kostet und Halal-ETFs kaufbar sind.", "Gezählt werden die sechs Halal-ETFs und Fonds, die in Österreich zugelassen sind."],
    kriterien: [{"titel": "Sparplan kostenlos", "text": "Die Ausführung des ETF-Sparplans kostet 0 €, ganz oder bei den großen Fondsgesellschaften. Nur solche Depots stehen hier."}, {"titel": "Ohne Zinsen nutzbar", "text": "Liegt dein Guthaben ohne Zins, oder lassen sich die Zinsen abschalten? Nur mit Beleg des Anbieters steht ein Depot hier."}, {"titel": "Halal-ETF für Österreich", "text": "Kannst du dort den iShares MSCI World Islamic besparen? Für ihn bestätigt BlackRock die Zulassung in Österreich. Gezählt werden alle sechs Halal-ETFs und Fonds mit Zulassung für Österreich."}],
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
          "halalEtfsFonds": "5 von 6",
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
            "url": "https://tradersplace.de/konditionen/deine-konditionen",
            "stand": "19.09.2026",
            "hinweis": "Beleg aus dem deutschen Vergleich, dasselbe Produkt für Kunden in Österreich: Reiter Kontokonditionen, „Zinssätze Verrechnungskonto … EUR-Verrechnungskonto Guthabenzinssatz 0% p.a. … Fremdwährungs-Verrechnungskonto (USD, CHF, GBP) Guthabenzinssatz 0% p.a.“ / Zinskonto (tradersplace.de/angebot/uebersicht/zinskonto): „Um das Zinskonto zu eröffnen, benötigst du ein Traders Place Depot. Einzahlungen auf das Zinskonto können nur von deinem bestehenden Traders Place Verrechnungskonto erfolgen“"
          },
          "orderkosten": {
            "url": "https://tradersplace.de/konditionen/deine-konditionen",
            "stand": "06.10.2026",
            "hinweis": "Beleg aus dem deutschen Vergleich, dasselbe Produkt für Kunden in Österreich: Handelsplatz gettex: „Gebühr je Order bei Aktien, ETFs, Fonds und Anleihen“ „€ 0,00“, „Gebühr bei Orders unter € 500,- Kurswert“ „€ 0,95“."
          },
          "etfSparplanKosten": {
            "url": "https://tradersplace.de/konditionen/deine-konditionen",
            "stand": "06.10.2026",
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
            "stand": "16.10.2026",
            "hinweis": "Kaufbar: iShares MSCI World Islamic, Invesco Dow Jones Islamic Global Developed Markets, Invesco MSCI ACWI Islamic, HANetf Saturna Al-Kawthar Global Focused Equity, Comgest Growth Europe S. Nicht im Angebot: Franklin Shariah Technology Fund. Traders Place Wertpapiersuche (deutscher Vergleich, dasselbe Depot), Beleg vom 16.10.2026. Der Franklin Shariah Technology Fund steht dort nicht im Angebot. Die Suche am 01.12.2026 lädt ihre Ergebnisse per Skript und konnte deshalb nicht neu abgefragt werden. " + AT_ETF_UNIVERSUM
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
          "halalEtfsFonds": 5,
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
