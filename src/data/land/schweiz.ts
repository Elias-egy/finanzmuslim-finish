/**
 * Schweiz-Version der Vergleiche (DACH1, 23.11.2026). HANDGEPFLEGT, Stand 06.12.2026 (VG27-01: Privatkonto 23 mit drei roten, Depot 9, VG17: Rangfolge geprüft,
 * Edelmetalle 2). Seit VW6 (16.12.2026, Elias: „Schweiz online“) sind Depot und Privatkonto öffentlich, Edelmetalle, Krypto und ETF-Sparplan bleiben Entwurf. Seit VG18 (01.12.2026, Elias) war nur das Privatkonto öffentlich; seit VG20 (01.12.2026, Elias: „Schweiz an sich mal draußen lassen“) ist die Schweiz ganz draußen: alle Listen `entwurf: true`, keine Sitemap, noindex, keine Umstellung. Beträge in CHF direkt im Wert, wo die Quelle CHF nennt (Finanzfluss Broker-Vergleich
 * Schweiz, Stand 01.10.2026; Preislisten der Banken). flatex trägt die Halal-Belege des deutschen Vergleichs (dasselbe Depot, Wohnsitz
 * außerhalb Deutschlands laut flatex möglich).
 *
 * Reihenfolge (VG17, Elias 30.11.2026): Jede Liste steht in der Reihenfolge, die `rangfolge()` aus den belegten Kriterien errechnet
 * (erst Zins-Stufe, dann Note absteigend, bei gleicher Note Link, Halal-Teil, Kosten, Service). Ein Test hält das fest: Wer eine Zelle
 * belegt, rückt nach derselben Regel, nie nach Bauchgefühl. Wer das Guthaben automatisch verzinst (Bank Linth, Bank CIC, Zak), steht seit
 * VG27-01 (Elias 06.12.2026: „rot sichtbar lassen“) ganz unten und rot in der Liste. Saxo (Zins laut eigener Seite) steht nicht in den Listen,
 * weil Saxo den CHF-Satz nicht nennt. Cornèrtrader ist raus (Elias 06.12.2026: vor allem CFDs; `zurueckgestellt.ts`). Trade Republic ist nicht
 * drin: Der Beleg, dass Kunden mit Wohnsitz Schweiz ein Konto eröffnen können, fehlt. 0,000 % im Preisblatt gilt als ohne Zinsen (Elias 06.12.2026).
 * Zählung: zehn Halal-ETFs (HSBC USA laut HSBC-Factsheet Art. 120 KAG, die übrigen neun mit Schweizer Vertreter laut justETF), der
 * iShares USD Sukuk (BlackRock Schweiz) und der Royal Mint Gold-ETC (HANetf: Schweiz zugelassen).
 * Überzug-Maßstab seit LG3e (22.12.2026, wie Deutschland und Österreich: Elias VG20-01 vom 01.12.2026 „ein Zins für die Überschreitung allein macht nicht
 * gelb“, DR33-02 vom 22.12.2026 „Dispo nur auf Antrag zählt bei allen Banken gleich“): „gut“, wenn bei der Eröffnung kein Rahmen eingeräumt wird, auch wenn
 * ein Sollzins für ein ungeplantes Minus als Preisposition steht oder ein Überzug nur auf Antrag geht; „teils“, wenn ab Start ein Rahmen eingeräumt wird,
 * der sich abschalten lässt; „schlecht“, wenn bei der Eröffnung ein Rahmen eingeräumt wird; sonst offen (null). Vorher (VG27-01, 06.12.2026) stand der
 * Sollzins-Fall auf „teils“.
 * Krypto und ETF-Sparplan bleiben „in Vorbereitung“, bis mehr als ein Anbieter belegt ist.
 * VW6-05 (16.12.2026): Girokonten um zehn Banken ergänzt, Überzug bei SGKB, Valiant, BLKB, AKB belegt (data/vergleiche-ausbau/vw6d/schweiz-girokonten-ergaenzung.md).
 */
import { leereListe, type LandDaten } from "./typen";

export const SCHWEIZ: LandDaten = {

  "depot": {
    /* VW6 (16.12.2026, Elias: „Schweiz online“): Depot ist öffentlich. */
    entwurf: false,
    stand: "21.12.2026",
    quellenHinweis: "Basis: Finanzfluss Broker-Vergleich Schweiz, Stand 01.10.2026, Preise in CHF; eigene Halal-Prüfung mit Anbieter-Belegen, gelesen am 21.12.2026. flatex: Zins, Kredit und Preise wie im deutschen Vergleich, dasselbe Depot; Halal-ETFs und Sukuk wie im deutschen Vergleich (flatex.de, ETF-Ergebnisse), das Royal Mint Gold von der flatex.de-Seite Edelmetalle. DEGIRO: Preise aus dem Finanzfluss Broker-Vergleich Schweiz und der Preisliste, Zins, Kredit und Papiere aus Seiten und einer Mail des Anbieters, gelesen am 30.11. und 02.12.2026. Interactive Brokers: Papiere aus der öffentlichen Produktsuche des Anbieters, Zins aus der Zinsseite und dem FAQ, Kontotyp aus dem FAQ, Provisionen aus der Preisseite von Interactive Brokers U.K. Gezählt werden die zehn Halal-ETFs, der iShares USD Sukuk und der Royal Mint Gold-ETC, die in der Schweiz zugelassen sind (HSBC, BlackRock, HANetf, justETF Schweiz). Wer eine dieser Angaben nicht belegt, steht nicht in der Liste.",
    einleitung: ["Hier stehen Depots, die du mit Wohnsitz in der Schweiz eröffnen kannst. Die Preise stehen in CHF, wo der Anbieter sie so nennt.", "Für Muslime entscheiden zwei Punkte: Liegt dein Geld ohne Zinsen, und welche Halal-ETFs und welches Gold kannst du dort kaufen?"],
    /* LG3d (21.12.2026): Die Beschreibung für Suchmaschinen kommt aus der Schweizer Liste, nicht aus dem deutschen Text: richtige Zahl, CHF, keine deutschen Kennzahlen. */
    seoText: "Halal Depot Vergleich 2026 für die Schweiz: {anzahl} Depots geprüft, mit Halal-ETFs, Sukuk und Gold, Zinsen und Kredit je Anbieter belegt. Alle Kosten in CHF.",
    kriterien: [{"titel": "Ohne Zinsen nutzbar", "text": "Liegt dein Guthaben ohne Zins, oder lassen sich die Zinsen abschalten? Ein Ja steht nur mit Beleg des Anbieters."}, {"titel": "Halal-Anlagen für die Schweiz", "text": "Kannst du dort die zehn Halal-ETFs kaufen, dazu den iShares USD Sukuk und den Royal Mint Gold-ETC? Gezählt wird nur, was in der Schweiz zugelassen ist."}],
    reihenfolge: ["trading-212-depot-ch", "flatex-depot-ch", "degiro-depot-ch", "zkb-depot-ch", "interactive-brokers-depot-ch", "yuh-depot-ch", "neon-invest-depot-ch", "swissquote-depot-ch", "postfinance-etrading-depot-ch", "migros-bank-depot-ch"],
    anteilN: {"halalEtfsFonds": 10, "halalSukuk": 1, "halalEdelmetalle": 1},
    anzeige: {"halalEtfsFonds": {"10 von 10": "Alle 10 Halal-ETFs"}, "halalSukuk": {"1 von 1": "✓", "0 von 1": "nicht belegt"}, "halalEdelmetalle": {"1 von 1": "✓", "0 von 1": "nicht kaufbar"}},
    anbieter: [
      {
        "id": "flatex-depot-ch",
        "name": "flatex",
        "produkt": "Depot",
        "domain": "flatex.de",
        "haus": "flatex",
        "werte": {
          "zinsfreiAbStart": "gut",
          "halalEtfsFonds": "10 von 10",
          "halalSukuk": "1 von 1",
          "kreditAbStart": "gut",
          "depotgebuehr": "0 CHF",
          "orderkosten": "5,90 CHF an der SIX",
          "etfSparplanKosten": "0 %",
          "sparrate": "ab 25 CHF",
          "intervalle": "Monat, Quartal, Halbjahr, Jahr",
          "handelsplaetze": "CH, EU, USA, OTC",
          "appIos": "4,4 / 5",
          "kundenservice": "Telefon, Chat",
          "halalEdelmetalle": "1 von 1"
        },
        "quellen": {
          "zinsfreiAbStart": {
            "url": "https://konto.flatex.de/formularcenter_bank/public/1300100.pdf",
            "stand": "20.09.2026",
            "hinweis": "Beleg aus dem deutschen Vergleich, dasselbe Produkt für Kunden in der Schweiz: Preis- und Leistungsverzeichnis gültig ab 24.08.2026, „Cash-Konto Zinssätze … Guthabenzins 0,00 % p. a. (freibleibend)“ / Fremdwährungskonto (flatex.de FAQ): „Die Eröffnung geht ganz einfach über Ihre flatex classic unter Service > Service > Fremdwährungskonto anlegen.“"
          },
          "halalEtfsFonds": {
            "url": "https://www.flatex.de/produkte-handel/produkte/etfs/ergebnisse/",
            "stand": "07.10.2026",
            "hinweis": "Beleg aus dem deutschen Vergleich, dasselbe Depot: alle zehn Halal-ETFs der Liste kaufbar (flatex.de ETF-Suche). Alle zehn Halal-ETFs unserer Liste sind in der Schweiz zum Vertrieb zugelassen: Der HSBC MSCI USA Islamic (IE000I5NV504) laut HSBC-Factsheet vom 31.10.2026: „The ETF is authorized for distribution in Switzerland within the meaning of Article 120 of the Federal Collective Investment Schemes Act (CISA).“ (SIX-Notierung HIUA SW, assetmanagement.hsbc.ch, gelesen 30.11.2026). Für die übrigen neun nennt justETF Schweiz (Profilseite je ISIN, gelesen 30.11.2026) einen Schweizer Vertreter und eine Zahlstelle: iShares MSCI World Islamic (IE00B27YCN58), iShares MSCI USA Islamic (IE00B296QM64), iShares MSCI EM Islamic (IE00B27YCP72), Invesco Dow Jones Islamic Global Developed Markets (IE000UOXRAM8), Invesco MSCI ACWI Islamic (IE000LFC57H7), HSBC MSCI World Islamic (IE000X9FTI22), HSBC MSCI Europe Islamic (IE000AGFZM58), HSBC MSCI Emerging Markets Islamic (IE0009BC6K22) und Saturna Al-Kawthar (IE00BMYMHS24). Comgest und Franklin sind Fonds und zählen hier nicht."
          },
          "halalSukuk": {
            "url": "https://www.flatex.de/",
            "stand": "07.10.2026",
            "hinweis": "Beleg aus dem deutschen Vergleich, dasselbe Depot: iShares USD Sukuk (IE000929U2U9) kaufbar. iShares USD Sukuk (IE000929U2U9): In der Schweiz zugelassen laut BlackRock, Produktseite (ishares.com/ch/individual/en/products/333903, gelesen 30.11.2026): „BlackRock Asset Management Schweiz AG, Bahnhofstrasse 39, CH-8001 Zurich, is the Swiss Representative“, SIX-Notierung SKUK seit 30.04.2024."
          },
          "kreditAbStart": {
            "url": "https://www.flatex.de/produkte-handel/produkte/wertpapierkredite/",
            "stand": "03.12.2026",
            "hinweis": "Mail von flatexDEGIRO Affiliates (Thomas Meier) vom 03.12.2026, Beleg vervollstaendiger/ausgang/runde/belege/flatexdegiro/2026-12-03-964a4aea.txt: „It is possible to open an account or securities account with flatex from Switzerland. A securities loan is no longer automatically set up when opening an account with flatex DE or flatex AT. If needed, it can be requested at a later date.“ Bis dahin flatex.de, Wertpapierkredite (gelesen 12.10.2026): „Kreditvergabe: Für Neukunden mit Kontoeröffnung automatisch“."
          },
          "depotgebuehr": {
            "url": "https://www.finanzfluss.de/vergleich/broker-schweiz/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Broker-Vergleich Schweiz, Stand 01.10.2026, gelesen am 23.11.2026, Preise in CHF"
          },
          "orderkosten": {
            "url": "https://www.finanzfluss.de/vergleich/broker-schweiz/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Broker-Vergleich Schweiz, Stand 01.10.2026, gelesen am 23.11.2026, Preise in CHF"
          },
          "etfSparplanKosten": {
            "url": "https://www.finanzfluss.de/vergleich/broker-schweiz/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Broker-Vergleich Schweiz, Stand 01.10.2026, gelesen am 23.11.2026, Preise in CHF"
          },
          "sparrate": {
            "url": "https://www.finanzfluss.de/vergleich/broker-schweiz/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Broker-Vergleich Schweiz, Stand 01.10.2026, gelesen am 23.11.2026, Preise in CHF"
          },
          "intervalle": {
            "url": "https://www.finanzfluss.de/vergleich/broker-schweiz/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Broker-Vergleich Schweiz, Stand 01.10.2026, gelesen am 23.11.2026, Preise in CHF"
          },
          "handelsplaetze": {
            "url": "https://www.finanzfluss.de/vergleich/broker-schweiz/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Broker-Vergleich Schweiz, Stand 01.10.2026, gelesen am 23.11.2026, Preise in CHF"
          },
          "appIos": {
            "url": "https://www.finanzfluss.de/vergleich/broker-schweiz/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Broker-Vergleich Schweiz, Stand 01.10.2026, gelesen am 23.11.2026, Preise in CHF"
          },
          "kundenservice": {
            "url": "https://www.finanzfluss.de/vergleich/broker-schweiz/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Broker-Vergleich Schweiz, Stand 01.10.2026, gelesen am 23.11.2026, Preise in CHF"
          },
          "halalEdelmetalle": {
            "url": "https://www.flatex.de/produkte-handel/produkte/edelmetalle/",
            "stand": "21.12.2026",
            "hinweis": "Kaufbar: Royal Mint Responsibly Sourced Physical Gold ETC (XS2115336336). flatex.de, Edelmetalle (gelesen 21.12.2026): „The Royal Mint Responsibly Sourced Physical Gold ETC HANetf / The Royal Mint XS2115336336 0,25 % USD The Royal Mint übernimmt die Verwahrung des Goldes hinter diesem ETC.“ Dazu Finanzfluss Informer (finanzfluss.de/informer/etf/xs2115336336/, gelesen am 25.11.2026): „Den HANetf The Royal Mint Physical Gold ETC Securities kannst du bei 1822direkt, Bitpanda, Consorsbank, DKB, Flatex, Flatex AT, Freedom24, N26, S Broker, Scalable Capital, Trade Republic, Trading 212 und comdirect mit einem Sparplan besparen.“ In der Schweiz zugelassen: HANetf nennt die Schweiz bei den Registrierungen und die SIX-Notierung RMAU SW seit 30.04.2026 (hanetf.com/fund/rmau-physical-gold-etc/, gelesen 30.11.2026)."
          }
        },
        "finanzPunkte": {
          "depotgebuehr": 16,
          "etfSparplanProzent": 6,
          "etfSparplanPauschal": 4,
          "orderProzent": 3,
          "orderPauschal": 0,
          "mindestsparrate": 1,
          "maximalsparrate": 0,
          "intervalle": 2.0,
          "handelsplaetze": 2,
          "kapest": 0,
          "kundenservice": 3,
          "app": 5,
          "abzug": 0
        },
        "halalAnlagenPunkte": {
          "halalEtfsFonds": 10,
          "halalSukuk": 1,
          "halalEdelmetalle": 1
        }
      },
      {
        "id": "swissquote-depot-ch",
        "name": "Swissquote",
        "produkt": "Trading-Konto",
        "domain": "swissquote.com",
        "haus": "swissquote",
        "werte": {
          "zinsfreiAbStart": "gut",
          "halalEtfsFonds": null,
          "halalSukuk": null,
          "depotgebuehr": "86 CHF",
          "orderkosten": "5 CHF an der SIX",
          "etfSparplanKosten": "0 %",
          "sparrate": "ab 50 CHF",
          "intervalle": "Tag, Woche, Zweiwöchentlich, Monat",
          "handelsplaetze": "CH, EU, USA, Sonstige",
          "appIos": "4,3 / 5",
          "kundenservice": "Telefon, Chat",
          "halalEdelmetalle": null
        },
        "quellen": {
          "depotgebuehr": {
            "url": "https://www.finanzfluss.de/vergleich/broker-schweiz/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Broker-Vergleich Schweiz, Stand 01.10.2026, gelesen am 23.11.2026, Preise in CHF"
          },
          "orderkosten": {
            "url": "https://www.finanzfluss.de/vergleich/broker-schweiz/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Broker-Vergleich Schweiz, Stand 01.10.2026, gelesen am 23.11.2026, Preise in CHF"
          },
          "etfSparplanKosten": {
            "url": "https://www.finanzfluss.de/vergleich/broker-schweiz/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Broker-Vergleich Schweiz, Stand 01.10.2026, gelesen am 23.11.2026, Preise in CHF"
          },
          "sparrate": {
            "url": "https://www.finanzfluss.de/vergleich/broker-schweiz/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Broker-Vergleich Schweiz, Stand 01.10.2026, gelesen am 23.11.2026, Preise in CHF"
          },
          "intervalle": {
            "url": "https://www.finanzfluss.de/vergleich/broker-schweiz/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Broker-Vergleich Schweiz, Stand 01.10.2026, gelesen am 23.11.2026, Preise in CHF"
          },
          "handelsplaetze": {
            "url": "https://www.finanzfluss.de/vergleich/broker-schweiz/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Broker-Vergleich Schweiz, Stand 01.10.2026, gelesen am 23.11.2026, Preise in CHF"
          },
          "appIos": {
            "url": "https://www.finanzfluss.de/vergleich/broker-schweiz/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Broker-Vergleich Schweiz, Stand 01.10.2026, gelesen am 23.11.2026, Preise in CHF"
          },
          "kundenservice": {
            "url": "https://www.finanzfluss.de/vergleich/broker-schweiz/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Broker-Vergleich Schweiz, Stand 01.10.2026, gelesen am 23.11.2026, Preise in CHF"
          },
          "zinsfreiAbStart": {
            "url": "https://www.swissquote.com/de-ch/private/bank/pricing/interest-rates",
            "stand": "23.11.2026",
            "hinweis": "Swissquote, Zinssätze: Bareinlagen in CHF, EUR und USD in allen Stufen „0%“."
          }
        },
        "finanzPunkte": {
          "depotgebuehr": 0,
          "etfSparplanProzent": 6,
          "etfSparplanPauschal": 4,
          "orderProzent": 3,
          "orderPauschal": 2,
          "mindestsparrate": 0,
          "maximalsparrate": 0,
          "intervalle": 2.0,
          "handelsplaetze": 2,
          "kapest": 0,
          "kundenservice": 3,
          "app": 5,
          "abzug": 0
        },
        "halalAnlagenPunkte": {}
      },
      {
        "id": "neon-invest-depot-ch",
        "name": "neon",
        "produkt": "invest",
        "domain": "neon-free.ch",
        "haus": "neon",
        "werte": {
          "zinsfreiAbStart": "gut",
          "halalEtfsFonds": "0 von 10",
          "halalSukuk": "0 von 1",
          "kreditAbStart": "gut",
          "depotgebuehr": "0 CHF",
          "orderkosten": "0,5 %, mindestens 1 CHF",
          "etfSparplanKosten": "0 %",
          "sparrate": "ab 1 CHF",
          "intervalle": "Monat",
          "handelsplaetze": "CH",
          "appIos": "4,5 / 5",
          "kundenservice": "Chat",
          "halalEdelmetalle": "0 von 1"
        },
        "quellen": {
          "zinsfreiAbStart": {
            "url": "https://static-assets.neon-free.ch/legal/Prices/neon_services_and_prices_DE.pdf",
            "stand": "01.10.2026",
            "hinweis": "neon Dienstleistungspreise (PDF, „Stand: 1. Oktober 2026“, gelesen 30.11.2026), Tabelle neon-Konto: „Zins auf Guthaben 0% 0% 0% 0%“ (free, plus, global, metal). neon FAQ (https://www.neon-free.ch/en/faq/do-i-receive-interest-with-neon, gelesen 30.11.2026): „Since 01.12.2024, there is no longer any interest on Spaces balances.“"
          },
          "halalEtfsFonds": {
            "url": "https://static-assets.neon-free.ch/website/asset_list.json",
            "stand": "30.11.2026",
            "hinweis": "Öffentliche Asset-Liste von neon (529 Einträge, ISIN-genau, am 30.11.2026 geladen): keine der zehn Halal-ETFs unserer Liste ist enthalten (IE00B27YCN58, IE00B27YCP72, IE00B296QM64, IE000UOXRAM8, IE000LFC57H7, IE000X9FTI22, IE000I5NV504, IE000AGFZM58, IE0009BC6K22, IE00BMYMHS24). Schriftlich von neon (Julia Hagenbuch, Senior Growth Manager, Mail vom 27.11.2026) auf die Frage nach Einmalkauf in der Schweiz: „IE00B27YCN58: Nein“."
          },
          "halalSukuk": {
            "url": "https://static-assets.neon-free.ch/website/asset_list.json",
            "stand": "30.11.2026",
            "hinweis": "Öffentliche Asset-Liste von neon (529 Einträge, am 30.11.2026 geladen): iShares USD Sukuk (IE000929U2U9) ist nicht enthalten. Nicht gesondert angefragt."
          },
          "kreditAbStart": {
            "url": "https://www.neon-free.ch/",
            "stand": "27.11.2026",
            "hinweis": "neon, Mail von Julia Hagenbuch (Senior Growth Manager) vom 27.11.2026: neon verneint einen Kredit und schreibt (wörtlich, gekürzt): „Man kann ausschliesslich so viel ausgeben, wie als Guthaben auf dem Konto vorhanden ist.“ Beleg ~/rebrand/data/vergleiche/belege/neon/2026-11-27-8f265e54.txt."
          },
          "depotgebuehr": {
            "url": "https://www.neon-free.ch/en/faq/what-fees-do-i-pay-when-i-invest",
            "stand": "30.11.2026",
            "hinweis": "neon FAQ, gelesen 30.11.2026: „There are no custody fees with us“. Dienstleistungspreise Stand 1. Oktober 2026, neon invest: Depotgebühr „-“."
          },
          "orderkosten": {
            "url": "https://www.finanzfluss.de/vergleich/broker-schweiz/",
            "stand": "30.11.2026",
            "hinweis": "Finanzfluss Broker-Vergleich Schweiz, Stand 01.10.2026, gelesen am 30.11.2026, Preise in CHF. neon: 0,5 % je Transaktion für Schweizer Aktien und alle ETFs, Mindestgebühr 1 CHF außerhalb des Sparplans (neon FAQ, gelesen 30.11.2026: „For all ETFs and Swiss shares, you pay 0.5% of the purchase or sale price per transaction“), dazu Schweizer Stempelsteuer"
          },
          "etfSparplanKosten": {
            "url": "https://www.finanzfluss.de/vergleich/broker-schweiz/",
            "stand": "30.11.2026",
            "hinweis": "Finanzfluss Broker-Vergleich Schweiz, Stand 01.10.2026, gelesen am 30.11.2026, Preise in CHF. Finanzfluss: ausgewählte ETFs (11 Stück) sind kostenlos besparbar, die Gebühr wird zunächst abgebucht und nach 2 Tagen von neon zurückerstattet; Sparpläne auf 240 Aktien (Gebühr 1 %) und 59 weitere ETFs (Gebühr 0,5 %) kosten"
          },
          "sparrate": {
            "url": "https://www.finanzfluss.de/vergleich/broker-schweiz/",
            "stand": "30.11.2026",
            "hinweis": "Finanzfluss Broker-Vergleich Schweiz, Stand 01.10.2026, gelesen am 30.11.2026, Preise in CHF"
          },
          "intervalle": {
            "url": "https://www.finanzfluss.de/vergleich/broker-schweiz/",
            "stand": "30.11.2026",
            "hinweis": "Finanzfluss Broker-Vergleich Schweiz, Stand 01.10.2026, gelesen am 30.11.2026, Preise in CHF"
          },
          "handelsplaetze": {
            "url": "https://www.finanzfluss.de/vergleich/broker-schweiz/",
            "stand": "30.11.2026",
            "hinweis": "Finanzfluss Broker-Vergleich Schweiz, Stand 01.10.2026, gelesen am 30.11.2026, Preise in CHF. Finanzfluss: 1 Handelsplatz (BX Swiss)"
          },
          "appIos": {
            "url": "https://www.finanzfluss.de/vergleich/broker-schweiz/",
            "stand": "30.11.2026",
            "hinweis": "Finanzfluss Broker-Vergleich Schweiz, Stand 01.10.2026, gelesen am 30.11.2026, Preise in CHF"
          },
          "kundenservice": {
            "url": "https://www.finanzfluss.de/vergleich/broker-schweiz/",
            "stand": "30.11.2026",
            "hinweis": "Finanzfluss Broker-Vergleich Schweiz, Stand 01.10.2026, gelesen am 30.11.2026, Preise in CHF"
          },
          "halalEdelmetalle": {
            "url": "https://www.neon-free.ch/",
            "stand": "30.11.2026",
            "hinweis": "Schriftlich von neon (Julia Hagenbuch, Senior Growth Manager, Mail vom 27.11.2026) auf die Frage nach dem Einmalkauf in der Schweiz: „XS2115336336: Nein“. Kaufbar ist bei neon invest nur der Invesco Physical Gold ETC (IE00B579F325), er zählt hier nicht."
          }
        },
        "finanzPunkte": {
          "depotgebuehr": 16,
          "etfSparplanProzent": 6,
          "etfSparplanPauschal": 4,
          "orderProzent": 1.5,
          "orderPauschal": 6,
          "mindestsparrate": 3,
          "maximalsparrate": 0,
          "intervalle": 0.5,
          "handelsplaetze": 1,
          "kapest": 0,
          "kundenservice": 1,
          "app": 5,
          "abzug": 0
        },
        "halalAnlagenPunkte": {
          "halalEtfsFonds": 0,
          "halalSukuk": 0,
          "halalEdelmetalle": 0
        }
      },
      {
        "id": "yuh-depot-ch",
        "name": "Yuh",
        "produkt": "Invest",
        "domain": "yuh.com",
        "haus": "yuh",
        "werte": {
          "zinsfreiAbStart": "gut",
          "halalEtfsFonds": null,
          "halalSukuk": null,
          "kreditAbStart": "gut",
          "depotgebuehr": "0 CHF",
          "orderkosten": "0,5 %, mindestens 1 CHF",
          "etfSparplanKosten": "0 %",
          "sparrate": "ab 10 CHF",
          "intervalle": "Woche, Monat",
          "handelsplaetze": "CH",
          "appIos": "4,5 / 5",
          "kundenservice": "Telefon, Chat",
          "halalEdelmetalle": null
        },
        "quellen": {
          "zinsfreiAbStart": {
            "url": "https://www.yuh.com/de/pricing/",
            "stand": "17.12.2026",
            "hinweis": "Yuh Preisseite, Abschnitt Sparen (gelesen 17.12.2026): Zinsen nur „für Barvermögen in den Sparprojekten“, „0%“. Schriftlich von Yuh (Mail der Yuh Crew vom 17.12.2026) auf die Frage, ob Guthaben auf dem Hauptkonto verzinst wird: „Guthaben werden nicht verzinst.“"
          },
          "kreditAbStart": {
            "url": "https://www.yuh.com/de/app/invest/",
            "stand": "30.11.2026",
            "hinweis": "Yuh, Seite Invest (gelesen 30.11.2026): „Keine kreditgestützten oder komplexen Produkte. So kannst du nicht mehr verlieren, als du investiert hast“. Yuh, Seite Sparen (https://www.yuh.com/de/app/save/, gelesen 30.11.2026): „Kontoüberzug? Kennen wir nicht. Du kannst nur so viel ausgeben, wie du effektiv auf dem Konto hast.“"
          },
          "depotgebuehr": {
            "url": "https://www.yuh.com/en/pricing/",
            "stand": "30.11.2026",
            "hinweis": "Yuh Preise, Bereich Invest (gelesen 30.11.2026): „Custody fees“ „Free“."
          },
          "orderkosten": {
            "url": "https://www.finanzfluss.de/vergleich/broker-schweiz/",
            "stand": "30.11.2026",
            "hinweis": "Finanzfluss Broker-Vergleich Schweiz, Stand 01.10.2026, gelesen am 30.11.2026, Preise in CHF. Yuh Preise (gelesen 30.11.2026): „Securities (up to 10’000 CHF)“ „Minimum fee of 1 CHF“ „0.50%“"
          },
          "etfSparplanKosten": {
            "url": "https://www.finanzfluss.de/vergleich/broker-schweiz/",
            "stand": "30.11.2026",
            "hinweis": "Finanzfluss Broker-Vergleich Schweiz, Stand 01.10.2026, gelesen am 30.11.2026, Preise in CHF. Finanzfluss: ausgewählte ETFs (15 Stück) sind kostenlos besparbar, für andere ETFs fällt eine Gebühr von 0,5 % an; Yuh: „Recurring «buy» orders on eligible ETFs“ „Free“, Liste der zulässigen ETFs im AGB-Anhang"
          },
          "sparrate": {
            "url": "https://www.finanzfluss.de/vergleich/broker-schweiz/",
            "stand": "30.11.2026",
            "hinweis": "Finanzfluss Broker-Vergleich Schweiz, Stand 01.10.2026, gelesen am 30.11.2026, Preise in CHF"
          },
          "intervalle": {
            "url": "https://www.finanzfluss.de/vergleich/broker-schweiz/",
            "stand": "30.11.2026",
            "hinweis": "Finanzfluss Broker-Vergleich Schweiz, Stand 01.10.2026, gelesen am 30.11.2026, Preise in CHF"
          },
          "handelsplaetze": {
            "url": "https://www.finanzfluss.de/vergleich/broker-schweiz/",
            "stand": "30.11.2026",
            "hinweis": "Finanzfluss Broker-Vergleich Schweiz, Stand 01.10.2026, gelesen am 30.11.2026, Preise in CHF. Finanzfluss: 1 Handelsplatz (CH)"
          },
          "appIos": {
            "url": "https://www.finanzfluss.de/vergleich/broker-schweiz/",
            "stand": "30.11.2026",
            "hinweis": "Finanzfluss Broker-Vergleich Schweiz, Stand 01.10.2026, gelesen am 30.11.2026, Preise in CHF"
          },
          "kundenservice": {
            "url": "https://www.finanzfluss.de/vergleich/broker-schweiz/",
            "stand": "30.11.2026",
            "hinweis": "Finanzfluss Broker-Vergleich Schweiz, Stand 01.10.2026, gelesen am 30.11.2026, Preise in CHF"
          }
        },
        "finanzPunkte": {
          "depotgebuehr": 16,
          "etfSparplanProzent": 6,
          "etfSparplanPauschal": 4,
          "orderProzent": 1.5,
          "orderPauschal": 6,
          "mindestsparrate": 2,
          "maximalsparrate": 0,
          "intervalle": 1.0,
          "handelsplaetze": 1,
          "kapest": 0,
          "kundenservice": 3,
          "app": 5,
          "abzug": 0
        },
        "halalAnlagenPunkte": {}
      },
      {
        "id": "degiro-depot-ch",
        "name": "DEGIRO",
        "produkt": "Schweiz",
        "domain": "degiro.ch",
        "haus": "degiro-ch",
        "werte": {
          "zinsfreiAbStart": "gut",
          "halalEtfsFonds": "9 von 10 bestätigt",
          "halalSukuk": "1 von 1",
          "kreditAbStart": "gut",
          "depotgebuehr": "0 CHF",
          "orderkosten": "6 CHF an der SIX",
          "etfSparplanKosten": "nicht möglich",
          "sparrate": "kein Sparplan",
          "intervalle": "kein Sparplan",
          "handelsplaetze": "CH, EU, USA, Sonstige",
          "appIos": "4,3 / 5",
          "kundenservice": "E-Mail, Telefon",
          "halalEdelmetalle": "0 von 1"
        },
        "quellen": {
          "zinsfreiAbStart": {
            "url": "https://www.degiro.ch/helpdesk/de/ueberweisungen-und-geld/zahlt-degiro-zinsen-auf-nicht-investiertes-bargeld",
            "stand": "30.11.2026",
            "hinweis": "DEGIRO Schweiz, Helpdesk (gelesen 30.11.2026): „Derzeit zahlen wir keine Zinsen auf nicht investiertes Bargeld, das auf Ihrem Geldkonto gehalten wird.“ Schriftlich, Mail von flatexDEGIRO Affiliates (Thomas Meier) vom 02.12.2026 an Elias, Belege vervollstaendiger/ausgang/runde/belege/flatexdegiro/2026-12-02-0bded4ae.txt und -3b104b56.txt, auf die Frage, ob nicht investiertes Geld bei DEGIRO für Kunden in der Schweiz ohne Zins bleibt: „DEGIRO does not pay interest on uninvested cash.“"
          },
          "kreditAbStart": {
            "url": "https://www.degiro.ch/anlegen/wertpapierkredit",
            "stand": "30.11.2026",
            "hinweis": "DEGIRO Schweiz, Wertpapierkredit (gelesen 30.11.2026): „Du kannst einen Wertpapierkredit in deinem Konto aktivieren, nachdem du die vorvertraglichen Informationen geprüft, den Eignungstest bestanden und die Bedingungen akzeptiert hast“. Der Kredit entsteht also nicht mit der Kontoeröffnung. Schriftlich, Mail von flatexDEGIRO Affiliates (Thomas Meier) vom 02.12.2026 an Elias, Belege vervollstaendiger/ausgang/runde/belege/flatexdegiro/2026-12-02-0bded4ae.txt und -3b104b56.txt, auf die Frage, ob bei der Eröffnung automatisch Margin oder ein Kredit eingeräumt wird: „No, new clients open the 'Basic' account type which does not allow margin trading.“"
          },
          "halalEtfsFonds": {
            "url": "https://www.degiro.ch/preise/etf-core-selection",
            "stand": "30.11.2026",
            "hinweis": "DEGIRO Schweiz, Liste „ETF Kernauswahl“ (die handelbaren ETFs mit 0 € Provision, ISIN-genau, gelesen 30.11.2026) führt sechs der zehn Halal-ETFs; dazu bestätigt DEGIRO schriftlich am 02.12.2026 (Mail von flatexDEGIRO Affiliates (Thomas Meier) vom 02.12.2026) drei weitere für Schweizer DEGIRO-Konten: „IE00B27YCP72 iShares MSCI Emerging Markets Islamic --> Available for CH & DE DEGIRO accounts“, „IE000LFC57H7 Invesco MSCI ACWI Islamic M-Series --> Available for CH & DE & AT DEGIRO accounts“ und „IE00BMYMHS24 HANetf Saturna Al-Kawthar Global Focused Equity UCITS ETF --> Yes, available for Swiss DEGIRO accounts“. Damit sind neun der zehn bestätigt; IE0009BC6K22 ist offen. Die sechs aus der Kernauswahl: IE00B27YCN58 (iShares MSCI World Islamic), IE00B296QM64 (iShares MSCI USA Islamic), IE000UOXRAM8 (Invesco Dow Jones Islamic Global Developed Markets), IE000X9FTI22 (HSBC MSCI World Islamic), IE000I5NV504 (HSBC MSCI USA Islamic), IE000AGFZM58 (HSBC MSCI Europe Islamic). Nicht in der Kernauswahl, aber schriftlich bestätigt: IE00B27YCP72, IE000LFC57H7, IE00BMYMHS24; offen: IE0009BC6K22. Alle zehn Halal-ETFs unserer Liste sind in der Schweiz zum Vertrieb zugelassen: Der HSBC MSCI USA Islamic (IE000I5NV504) laut HSBC-Factsheet vom 31.10.2026: „The ETF is authorized for distribution in Switzerland within the meaning of Article 120 of the Federal Collective Investment Schemes Act (CISA).“ (SIX-Notierung HIUA SW, assetmanagement.hsbc.ch, gelesen 30.11.2026). Für die übrigen neun nennt justETF Schweiz (Profilseite je ISIN, gelesen 30.11.2026) einen Schweizer Vertreter und eine Zahlstelle: iShares MSCI World Islamic (IE00B27YCN58), iShares MSCI USA Islamic (IE00B296QM64), iShares MSCI EM Islamic (IE00B27YCP72), Invesco Dow Jones Islamic Global Developed Markets (IE000UOXRAM8), Invesco MSCI ACWI Islamic (IE000LFC57H7), HSBC MSCI World Islamic (IE000X9FTI22), HSBC MSCI Europe Islamic (IE000AGFZM58), HSBC MSCI Emerging Markets Islamic (IE0009BC6K22) und Saturna Al-Kawthar (IE00BMYMHS24). Comgest und Franklin sind Fonds und zählen hier nicht."
          },
          "halalSukuk": {
            "url": "https://www.degiro.ch/preise/etf-core-selection",
            "stand": "30.11.2026",
            "hinweis": "DEGIRO Schweiz, Liste „ETF Kernauswahl“ (gelesen 30.11.2026): „iShares USD Sukuk UCITS ETF USD (Dist)“, IE000929U2U9. iShares USD Sukuk (IE000929U2U9): In der Schweiz zugelassen laut BlackRock, Produktseite (ishares.com/ch/individual/en/products/333903, gelesen 30.11.2026): „BlackRock Asset Management Schweiz AG, Bahnhofstrasse 39, CH-8001 Zurich, is the Swiss Representative“, SIX-Notierung SKUK seit 30.04.2024."
          },
          "halalEdelmetalle": {
            "url": "https://www.degiro.ch/anlegen/etf",
            "stand": "02.12.2026",
            "hinweis": "Schriftlich, Mail von flatexDEGIRO Affiliates (Thomas Meier) vom 02.12.2026 an Elias, Belege vervollstaendiger/ausgang/runde/belege/flatexdegiro/2026-12-02-0bded4ae.txt und -3b104b56.txt, auf die Frage, ob Kunden in der Schweiz das Papier kaufen können: „XS2115336336 Royal Mint Responsibly Sourced Physical Gold ETC --> No, not available for Swiss DEGIRO accounts. However, available for German DEGIRO accounts.“"
          },
          "depotgebuehr": {
            "url": "https://www.degiro.ch/preise",
            "stand": "01.10.2025",
            "hinweis": "DEGIRO Schweiz, Preise (gelesen 30.11.2026, „Letztes Update: 01-10-2025“): „Depotgebühren GEBÜHR € 0“."
          },
          "orderkosten": {
            "url": "https://www.finanzfluss.de/vergleich/broker-schweiz/",
            "stand": "30.11.2026",
            "hinweis": "Finanzfluss Broker-Vergleich Schweiz, Stand 01.10.2026, gelesen am 30.11.2026, Preise in CHF. DEGIRO Schweiz, Preise: SIX Swiss Exchange „PROVISION CHF 5 + BEARBEITUNG CHF 1“"
          },
          "etfSparplanKosten": {
            "url": "https://www.degiro.ch/helpdesk/de/ueberweisungen-und-geld/kann-ich-automatische-investitionen-oder-automatische-monatliche",
            "stand": "30.11.2026",
            "hinweis": "Finanzfluss Broker-Vergleich Schweiz, Stand 01.10.2026, gelesen am 30.11.2026, Preise in CHF. Finanzfluss: „nicht möglich“. DEGIRO Schweiz, Helpdesk (gelesen 17.12.2026): „Aus diesem Grund bieten wir keine automatischen Investitionen an; Sie müssen Orders zum Kauf oder Verkauf von Finanzprodukten manuell eingeben.“"
          },
          "sparrate": {
            "url": "https://www.finanzfluss.de/vergleich/broker-schweiz/",
            "stand": "30.11.2026",
            "hinweis": "Finanzfluss Broker-Vergleich Schweiz, Stand 01.10.2026, gelesen am 30.11.2026, Preise in CHF. Finanzfluss: kein Sparplan"
          },
          "intervalle": {
            "url": "https://www.finanzfluss.de/vergleich/broker-schweiz/",
            "stand": "30.11.2026",
            "hinweis": "Finanzfluss Broker-Vergleich Schweiz, Stand 01.10.2026, gelesen am 30.11.2026, Preise in CHF. Finanzfluss: kein Sparplan"
          },
          "handelsplaetze": {
            "url": "https://www.finanzfluss.de/vergleich/broker-schweiz/",
            "stand": "30.11.2026",
            "hinweis": "Finanzfluss Broker-Vergleich Schweiz, Stand 01.10.2026, gelesen am 30.11.2026, Preise in CHF"
          },
          "appIos": {
            "url": "https://www.finanzfluss.de/vergleich/broker-schweiz/",
            "stand": "30.11.2026",
            "hinweis": "Finanzfluss Broker-Vergleich Schweiz, Stand 01.10.2026, gelesen am 30.11.2026, Preise in CHF"
          },
          "kundenservice": {
            "url": "https://www.degiro.ch/helpdesk/de/node/4",
            "stand": "17.12.2026",
            "hinweis": "DEGIRO Schweiz, Helpdesk „Kontaktieren Sie uns“ (gelesen 17.12.2026): E-Mail „Sie können uns Ihre Frage oder Ihren Kommentar 24 Stunden am Tag, 7 Tage die Woche schicken. clients@degiro.ch“; Telefon „Sie erreichen unseren Kundenservice und Orderdesk von Montag bis Freitag zwischen 08:00 und 17:30 Uhr unter +41 435 086 329“. Kein Chat genannt."
          }
        },
        "finanzPunkte": {
          "depotgebuehr": 16,
          "etfSparplanProzent": 0,
          "etfSparplanPauschal": 0,
          "orderProzent": 3,
          "orderPauschal": 0,
          "mindestsparrate": 0,
          "maximalsparrate": 0,
          "intervalle": 0.0,
          "handelsplaetze": 2,
          "kapest": 0,
          "kundenservice": 3,
          "app": 5,
          "abzug": 0
        },
        "halalAnlagenPunkte": {
          "halalEtfsFonds": 9,
          "halalSukuk": 1,
        "halalEdelmetalle": 0
        }
      },
      {
        "id": "postfinance-etrading-depot-ch",
        "name": "PostFinance",
        "produkt": "E-Trading",
        "domain": "postfinance.ch",
        "haus": "postfinance",
        "werte": {
          "zinsfreiAbStart": "gut",
          "halalEtfsFonds": null,
          "halalSukuk": null,
          "kreditAbStart": null,
          "depotgebuehr": "72 CHF",
          "orderkosten": "12 CHF an der SIX",
          "etfSparplanKosten": "1 %, mindestens 1 CHF",
          "sparrate": "ab 1 CHF",
          "intervalle": "Woche, Zweiwöchentlich, Monat, Zweimonatlich, Quartal",
          "handelsplaetze": "CH, EU, USA",
          "appIos": "4,4 / 5",
          "kundenservice": "Telefon, Chat",
          "halalEdelmetalle": null
        },
        "quellen": {
          "zinsfreiAbStart": {
            "url": "https://www.postfinance.ch/en/private/investing/solutions/online-trading/e-trading/brokerage-fees-and-other-charges.html",
            "stand": "30.11.2026",
            "hinweis": "PostFinance E-Trading, Courtagen und weitere Gebühren (gelesen 30.11.2026): „Interest rates for e-trading accounts: Credit interest all currencies: No interest“. Preisliste „Prices and conditions for e-trading, As at 1 January 2026, Subject to price changes“ (https://www.postfinance.ch/content/dam/pfch/doc/480_499/482_22_en.pdf): „Credit interest (all currencies) No interest“."
          },
          "depotgebuehr": {
            "url": "https://www.postfinance.ch/content/dam/pfch/doc/480_499/482_22_en.pdf",
            "stand": "01.01.2026",
            "hinweis": "PostFinance, Preisliste E-Trading, „As at 1 January 2026“ (gelesen 30.11.2026): „Custody account fee CHF 18 per quarter“ und „Free trades CHF 18 trading credits per quarter“ („Unused credits will expire at the end of the quarter.“). Macht 72 CHF im Jahr, als Handelsguthaben verrechenbar."
          },
          "orderkosten": {
            "url": "https://www.finanzfluss.de/vergleich/broker-schweiz/",
            "stand": "30.11.2026",
            "hinweis": "Finanzfluss Broker-Vergleich Schweiz, Stand 01.10.2026, gelesen am 30.11.2026, Preise in CHF. Finanzfluss: je nach Volumen 6 bis 300 CHF an der SIX; PostFinance Preisliste: 1.000 CHF = 12 CHF"
          },
          "etfSparplanKosten": {
            "url": "https://www.finanzfluss.de/vergleich/broker-schweiz/",
            "stand": "30.11.2026",
            "hinweis": "Finanzfluss Broker-Vergleich Schweiz, Stand 01.10.2026, gelesen am 30.11.2026, Preise in CHF. PostFinance, ETF-Sparplan (https://www.postfinance.ch/en/private/investing/investments/etf/etf-saving-plan.html, gelesen 30.11.2026): „A saving plan costs 1% on the investment amount to execute (minimum fees CHF 1).“ Die Depotgebühr bleibt"
          },
          "sparrate": {
            "url": "https://www.finanzfluss.de/vergleich/broker-schweiz/",
            "stand": "30.11.2026",
            "hinweis": "Finanzfluss Broker-Vergleich Schweiz, Stand 01.10.2026, gelesen am 30.11.2026, Preise in CHF"
          },
          "intervalle": {
            "url": "https://www.finanzfluss.de/vergleich/broker-schweiz/",
            "stand": "30.11.2026",
            "hinweis": "Finanzfluss Broker-Vergleich Schweiz, Stand 01.10.2026, gelesen am 30.11.2026, Preise in CHF"
          },
          "handelsplaetze": {
            "url": "https://www.finanzfluss.de/vergleich/broker-schweiz/",
            "stand": "30.11.2026",
            "hinweis": "Finanzfluss Broker-Vergleich Schweiz, Stand 01.10.2026, gelesen am 30.11.2026, Preise in CHF. Finanzfluss: CH 3, EU 12, USA 3 Handelsplätze"
          },
          "appIos": {
            "url": "https://www.finanzfluss.de/vergleich/broker-schweiz/",
            "stand": "30.11.2026",
            "hinweis": "Finanzfluss Broker-Vergleich Schweiz, Stand 01.10.2026, gelesen am 30.11.2026, Preise in CHF"
          },
          "kundenservice": {
            "url": "https://www.finanzfluss.de/vergleich/broker-schweiz/",
            "stand": "30.11.2026",
            "hinweis": "Finanzfluss Broker-Vergleich Schweiz, Stand 01.10.2026, gelesen am 30.11.2026, Preise in CHF"
          }
        },
        "finanzPunkte": {
          "depotgebuehr": 0,
          "etfSparplanProzent": 4,
          "etfSparplanPauschal": 4,
          "orderProzent": 3,
          "orderPauschal": 0,
          "mindestsparrate": 3,
          "maximalsparrate": 0,
          "intervalle": 2.5,
          "handelsplaetze": 2,
          "kapest": 0,
          "kundenservice": 3,
          "app": 5,
          "abzug": 0
        },
        "halalAnlagenPunkte": {}
      },
      {
        "id": "migros-bank-depot-ch",
        "name": "Migros Bank",
        "produkt": "E-Banking-Depot",
        "domain": "migrosbank.ch",
        "haus": "migros-bank",
        "werte": {
          "zinsfreiAbStart": "gut",
          "halalEtfsFonds": null,
          "halalSukuk": null,
          "kreditAbStart": null,
          "depotgebuehr": "0,23 % im Jahr, mindestens 50 CHF",
          "orderkosten": "40 CHF an der SIX",
          "etfSparplanKosten": "0 %",
          "sparrate": "ab 50 CHF",
          "intervalle": "Monat, Quartal, Jahr",
          "handelsplaetze": "CH, EU, USA, Sonstige",
          "appIos": "4,5 / 5",
          "kundenservice": "Telefon, Chat",
          "halalEdelmetalle": null
        },
        "quellen": {
          "zinsfreiAbStart": {
            "url": "https://www.migrosbank.ch/de/privatpersonen/zinssaetze.html",
            "stand": "16.12.2026",
            "hinweis": "Migros Bank, Aktuelle Zinssätze (Seite „Letzte Aktualisierung“ 16.12.2026): „Privatkonto CHF 0,00 % Verzinsungslimite keine“, „Kontokorrent CHF 0,00 % keine“, „Premiumkonto CHF 0,00 % keine“. Preisbroschüre „Preise für Dienstleistungen“ (PDF vom 05.11.2026): „Als Verbindungskonto zu Depot: ja“ bei Privatkonto, Premiumkonto und Kontokorrent; Sparkonten „nur Gutschriften“."
          },
          "depotgebuehr": {
            "url": "https://www.migrosbank.ch/de/dam/downloads/de/broschuere/preis-broschuere.pdf",
            "stand": "30.11.2026",
            "hinweis": "Migros Bank, Broschüre „Preise für Dienstleistungen“ (gelesen 30.11.2026), Kapitalmarktanlagen, Aktien und andere Anlagen: „Verwahrung … Volumen unter CHF 750’000, jährlich 0,230%“, „Mindestens jährlich CHF 50 je Depot“, „Die Preise sind zuzüglich Mehrwertsteuer.“ Finanzfluss zeigt 0,25 %, mindestens 54 CHF (mit Mehrwertsteuer)."
          },
          "orderkosten": {
            "url": "https://www.finanzfluss.de/vergleich/broker-schweiz/",
            "stand": "30.11.2026",
            "hinweis": "Finanzfluss Broker-Vergleich Schweiz, Stand 01.10.2026, gelesen am 30.11.2026, Preise in CHF. Migros Bank (gleiche Broschüre): „Kauf/Verkauf über E-Banking (wenn verfügbar) CHF 40“, ab 01.01.2027 flexibles Preismodell (Inland 0 bis 1.000 CHF = CHF 5)"
          },
          "etfSparplanKosten": {
            "url": "https://www.finanzfluss.de/vergleich/broker-schweiz/",
            "stand": "30.11.2026",
            "hinweis": "Finanzfluss Broker-Vergleich Schweiz, Stand 01.10.2026, gelesen am 30.11.2026, Preise in CHF. Finanzfluss: Sparplan nur mit Migros-Bank-Fonds, kein ETF-Sparplan („auf Migros Bank Fonds beschränkt“)"
          },
          "sparrate": {
            "url": "https://www.finanzfluss.de/vergleich/broker-schweiz/",
            "stand": "30.11.2026",
            "hinweis": "Finanzfluss Broker-Vergleich Schweiz, Stand 01.10.2026, gelesen am 30.11.2026, Preise in CHF"
          },
          "intervalle": {
            "url": "https://www.finanzfluss.de/vergleich/broker-schweiz/",
            "stand": "30.11.2026",
            "hinweis": "Finanzfluss Broker-Vergleich Schweiz, Stand 01.10.2026, gelesen am 30.11.2026, Preise in CHF"
          },
          "handelsplaetze": {
            "url": "https://www.finanzfluss.de/vergleich/broker-schweiz/",
            "stand": "30.11.2026",
            "hinweis": "Finanzfluss Broker-Vergleich Schweiz, Stand 01.10.2026, gelesen am 30.11.2026, Preise in CHF"
          },
          "appIos": {
            "url": "https://www.finanzfluss.de/vergleich/broker-schweiz/",
            "stand": "30.11.2026",
            "hinweis": "Finanzfluss Broker-Vergleich Schweiz, Stand 01.10.2026, gelesen am 30.11.2026, Preise in CHF"
          },
          "kundenservice": {
            "url": "https://www.finanzfluss.de/vergleich/broker-schweiz/",
            "stand": "30.11.2026",
            "hinweis": "Finanzfluss Broker-Vergleich Schweiz, Stand 01.10.2026, gelesen am 30.11.2026, Preise in CHF"
          }
        },
        "finanzPunkte": {
          "depotgebuehr": 0,
          "etfSparplanProzent": 6,
          "etfSparplanPauschal": 4,
          "orderProzent": 3,
          "orderPauschal": 0,
          "mindestsparrate": 0,
          "maximalsparrate": 0,
          "intervalle": 1.5,
          "handelsplaetze": 2,
          "kapest": 0,
          "kundenservice": 3,
          "app": 5,
          "abzug": 0
        },
        "halalAnlagenPunkte": {}
      },
      {
        "id": "zkb-depot-ch",
        "name": "Zürcher Kantonalbank",
        "produkt": "eTrading",
        "domain": "zkb.ch",
        "haus": "zkb",
        "werte": {
          "zinsfreiAbStart": "gut",
          "halalEtfsFonds": "10 von 10",
          "halalSukuk": "1 von 1",
          "kreditAbStart": null,
          "depotgebuehr": "0,30 % im Jahr je Position (Ausland 0,40 %), mindestens 50 CHF je Depot",
          "orderkosten": "0,5 %, mindestens 50 CHF",
          "etfSparplanKosten": "nicht möglich",
          "sparrate": "kein Sparplan",
          "intervalle": "kein Sparplan",
          "handelsplaetze": "CH, EU, USA, Sonstige",
          "appIos": "4,8 / 5",
          "kundenservice": "Telefon",
          "halalEdelmetalle": "1 von 1"
        },
        "quellen": {
          "zinsfreiAbStart": {
            "url": "https://www.zkb.ch/de/private/zinsen-preise.html",
            "stand": "16.12.2026",
            "hinweis": "ZKB, Zinsen und Preise für Privatkunden (Letzte Aktualisierung August 2025): „ZKB Privatkonto 0,000% unbeschränkt“ (Zinsstufe seit 16.02.2015). Privatkonto-Seite: „Das Privatkonto ist Ihr Konto für den Lohn, Zahlungen und Wertschriften-Transaktionen.“ Dass das eTrading-Depot über das Privatkonto abrechnet, sagt keine ZKB-Seite wörtlich."
          },
          "depotgebuehr": {
            "url": "https://www.zkb.ch/media/zkb/dokumente/legal/preisuebersichten/preisuebersicht-anlagegeschaeft.pdf",
            "stand": "01.10.2025",
            "hinweis": "Zürcher Kantonalbank, „Preisübersicht Anlagegeschäft, Preise ab Oktober 2025“ (gelesen 30.11.2026): „Im Inland verwahrte Wertschriften 0,30% p.a. (mind. CHF 3.– / Monat)“, „Im Ausland verwahrte Wertschriften 0,40% p.a. (mind. CHF 4.– / Monat)“, „Pro Depot CHF 50.– p.a.“ (Mindestpreis); „Kunden mit Domizil Schweiz … wird darauf die Mehrwertsteuer … belastet“. Finanzfluss zeigt 1,3 %, mindestens 54 CHF und weicht damit ab."
          },
          "orderkosten": {
            "url": "https://www.finanzfluss.de/vergleich/broker-schweiz/",
            "stand": "30.11.2026",
            "hinweis": "Finanzfluss Broker-Vergleich Schweiz, Stand 01.10.2026, gelesen am 30.11.2026, Preise in CHF. ZKB Preisübersicht Anlagegeschäft: Aktien und andere börsengehandelte Papiere Schweiz, digitale Kanäle, bis CHF 100’000: „0,50%“, „Mindestgebühr CHF 50.–“"
          },
          "etfSparplanKosten": {
            "url": "https://www.finanzfluss.de/vergleich/broker-schweiz/",
            "stand": "30.11.2026",
            "hinweis": "Finanzfluss Broker-Vergleich Schweiz, Stand 01.10.2026, gelesen am 30.11.2026, Preise in CHF. Finanzfluss: „nicht möglich“"
          },
          "sparrate": {
            "url": "https://www.finanzfluss.de/vergleich/broker-schweiz/",
            "stand": "30.11.2026",
            "hinweis": "Finanzfluss Broker-Vergleich Schweiz, Stand 01.10.2026, gelesen am 30.11.2026, Preise in CHF. Finanzfluss: kein Sparplan"
          },
          "intervalle": {
            "url": "https://www.finanzfluss.de/vergleich/broker-schweiz/",
            "stand": "30.11.2026",
            "hinweis": "Finanzfluss Broker-Vergleich Schweiz, Stand 01.10.2026, gelesen am 30.11.2026, Preise in CHF. Finanzfluss: kein Sparplan"
          },
          "handelsplaetze": {
            "url": "https://www.finanzfluss.de/vergleich/broker-schweiz/",
            "stand": "30.11.2026",
            "hinweis": "Finanzfluss Broker-Vergleich Schweiz, Stand 01.10.2026, gelesen am 30.11.2026, Preise in CHF"
          },
          "appIos": {
            "url": "https://www.finanzfluss.de/vergleich/broker-schweiz/",
            "stand": "30.11.2026",
            "hinweis": "Finanzfluss Broker-Vergleich Schweiz, Stand 01.10.2026, gelesen am 30.11.2026, Preise in CHF"
          },
          "kundenservice": {
            "url": "https://www.finanzfluss.de/vergleich/broker-schweiz/",
            "stand": "30.11.2026",
            "hinweis": "Finanzfluss Broker-Vergleich Schweiz, Stand 01.10.2026, gelesen am 30.11.2026, Preise in CHF"
          },
          "halalEtfsFonds": {
            "url": "https://www.zkb.ch/finanzinformationen",
            "stand": "16.12.2026",
            "hinweis": "ZKB Finanzinformationen, Titelsuche „Valor, ISIN, Symbol“, je ISIN gesucht (16.12.2026), alle zehn mit „Kaufen Verkaufen“ auf der Seite: IE00B27YCN58 „iShsII-MSCI Wld Islamic U.ETF …“, IE00B296QM64 „iShsII-MSCI USA Islamic U.ETF …“, IE00B27YCP72 „iShsII-MSCI EM Islamic U.ETF …“, IE000X9FTI22 „HSBC ETF-MSCI Wld Isl.ESG ETF …“, IE000LFC57H7 „I.M.II-MSCI ACWI Isl.M-Ser.ETF …“, IE000UOXRAM8 „I.M.II-Inv.DJ Isl.Gl Dev.Mkts …“, IE00BMYMHS24 „HANetf-Sat.Al-Kawth.Gl.Foc.Eq. …“, IE000I5NV504 „HSBC ETFs-MSCI USA Isl.ESG ETF …“, IE000AGFZM58 „HSBC ETFs-MSCI Eur.Isl.ESG …“, IE0009BC6K22 „HSBC ETFs-MSCI Em.Mkts Isl.ESG …“."
          },
          "halalSukuk": {
            "url": "https://www.zkb.ch/finanzinformationen",
            "stand": "16.12.2026",
            "hinweis": "ZKB Finanzinformationen (16.12.2026): IE000929U2U9 „iShs II-iShs$Sukuk ETF Reg.Shs USD Dis. oN“, SWX USD 4.8982, mit „Kaufen Verkaufen“ auf der Seite."
          },
          "halalEdelmetalle": {
            "url": "https://www.zkb.ch/finanzinformationen",
            "stand": "16.12.2026",
            "hinweis": "Kaufbar: Royal Mint Physical Gold ETC (XS2115336336). ZKB Finanzinformationen (16.12.2026): „HANETF EXCHANGE TRADED COMMODITY SU GOLD SPOT“, Handelsplatz SIX Swiss Exchange, Briefkurs 31.04 CHF, mit „Kaufen Verkaufen“ auf der Seite. In der Schweiz zugelassen: HANetf nennt die Schweiz bei den Registrierungen und die SIX-Notierung RMAU SW seit 30.04.2026 (hanetf.com/fund/rmau-physical-gold-etc/, gelesen 30.11.2026)."
          }
        },
        "finanzPunkte": {
          "depotgebuehr": 0,
          "etfSparplanProzent": 0,
          "etfSparplanPauschal": 0,
          "orderProzent": 1.5,
          "orderPauschal": 6,
          "mindestsparrate": 0,
          "maximalsparrate": 0,
          "intervalle": 0.0,
          "handelsplaetze": 2,
          "kapest": 0,
          "kundenservice": 2,
          "app": 5,
          "abzug": 0
        },
        "halalAnlagenPunkte": {
          "halalEtfsFonds": 10,
          "halalSukuk": 1,
          "halalEdelmetalle": 1
        }
      },
      {
        "id": "trading-212-depot-ch",
        "name": "Trading 212",
        "produkt": "Depot",
        "domain": "trading212.com",
        "haus": "trading212",
        "werte": {
          "zinsfreiAbStart": "gut",
          "halalEtfsFonds": "10 von 10",
          "halalSukuk": "1 von 1",
          "depotgebuehr": "0 CHF",
          "orderkosten": "0,15 % an der SIX",
          "etfSparplanKosten": "0 %",
          "sparrate": "ab 1 CHF",
          "intervalle": "Tag, Woche, Monat, Halbjahr",
          "handelsplaetze": "CH, EU, USA",
          "appIos": "4,7 / 5",
          "kundenservice": "E-Mail, Chat",
          "halalEdelmetalle": "1 von 1"
        },
        "quellen": {
          "zinsfreiAbStart": {
            "url": "https://helpcentre.trading212.com/hc/en-us/articles/15475153380637-How-can-I-start-earning-interest-on-my-cash",
            "stand": "30.11.2026",
            "hinweis": "Trading 212 Help Centre, „How can I start earning interest on my cash“ (gelesen 23.11.2026): „Tap the 'Enable' button.“ Der Zins läuft also erst, wenn du ihn selbst einschaltest. Help Centre, „What is interest on cash“ (gelesen 25.11.2026): „You can disable it at any time via the 'Interest on cash' dashboard in your app“. Kunden mit Wohnsitz Schweiz führt Trading 212 bei derselben Gesellschaft wie Kunden in Deutschland und Österreich, der Trading 212 EU GmbH (Help Centre, „What are the supported countries?“, helpcentre.trading212.com/hc/en-us/articles/12933782261917, gelesen 30.11.2026: „Based on your country of residence, your newly created account would be under one of our four entities“, unter „Trading 212 EU GmbH“ steht „Switzerland“). Elias 06.12.2026 (VG27-01): Trading 212 darf in der Schweiz empfohlen werden, auch weil der Zins nur nach eigener Aktivierung läuft (wie in Österreich und Deutschland)."
          },
          "halalEtfsFonds": {
            "url": "https://www.trading212.com/de/trading-instruments/invest",
            "stand": "30.11.2026",
            "hinweis": "Kaufbar: iShares MSCI World Islamic, iShares MSCI EM Islamic, iShares MSCI USA Islamic, Invesco Dow Jones Islamic Global Developed Markets, Invesco MSCI ACWI Islamic, HSBC MSCI World Islamic, HSBC MSCI USA Islamic, HSBC MSCI Europe Islamic, HSBC MSCI Emerging Markets Islamic und Saturna Al-Kawthar. Trading 212, öffentliche Instrumentenliste „Alle Trading-Instrumente“ (ISIN-genau, in Chrome gelesen am 14.09.2026), Gesellschaft Trading 212 EU GmbH. Für Kunden mit Wohnsitz Schweiz bestätigt justETF Schweiz den Sparplan für IE00B27YCN58: „Trading 212 … 0,00 CHF“ je Sparrate und 0,00 CHF Depotgebühr (gelesen 30.11.2026). Alle zehn Halal-ETFs unserer Liste sind in der Schweiz zum Vertrieb zugelassen: Der HSBC MSCI USA Islamic (IE000I5NV504) laut HSBC-Factsheet vom 31.10.2026: „The ETF is authorized for distribution in Switzerland within the meaning of Article 120 of the Federal Collective Investment Schemes Act (CISA).“ (SIX-Notierung HIUA SW, assetmanagement.hsbc.ch, gelesen 30.11.2026). Für die übrigen neun nennt justETF Schweiz (Profilseite je ISIN, gelesen 30.11.2026) einen Schweizer Vertreter und eine Zahlstelle: iShares MSCI World Islamic (IE00B27YCN58), iShares MSCI USA Islamic (IE00B296QM64), iShares MSCI EM Islamic (IE00B27YCP72), Invesco Dow Jones Islamic Global Developed Markets (IE000UOXRAM8), Invesco MSCI ACWI Islamic (IE000LFC57H7), HSBC MSCI World Islamic (IE000X9FTI22), HSBC MSCI Europe Islamic (IE000AGFZM58), HSBC MSCI Emerging Markets Islamic (IE0009BC6K22) und Saturna Al-Kawthar (IE00BMYMHS24). Comgest und Franklin sind Fonds und zählen hier nicht."
          },
          "halalSukuk": {
            "url": "https://www.trading212.com/de/trading-instruments/invest",
            "stand": "30.11.2026",
            "hinweis": "Kaufbar: iShares USD Sukuk (IE000929U2U9). Trading 212, öffentliche Instrumentenliste „Alle Trading-Instrumente“ (ISIN-genau, in Chrome gelesen am 14.09.2026), Gesellschaft Trading 212 EU GmbH. iShares USD Sukuk (IE000929U2U9): In der Schweiz zugelassen laut BlackRock, Produktseite (ishares.com/ch/individual/en/products/333903, gelesen 30.11.2026): „BlackRock Asset Management Schweiz AG, Bahnhofstrasse 39, CH-8001 Zurich, is the Swiss Representative“, SIX-Notierung SKUK seit 30.04.2024."
          },
          "halalEdelmetalle": {
            "url": "https://www.justetf.com/ch/etf-profile.html?isin=XS2115336336",
            "stand": "30.11.2026",
            "hinweis": "Kaufbar: Royal Mint Physical Gold ETC (XS2115336336). justETF Schweiz, Sparplan-Angebote (gelesen 30.11.2026): Trading 212 mit 0,00 CHF je Sparrate und 0,00 CHF Depotgebühr, neben Bitpanda. Finanzfluss Informer (finanzfluss.de/informer/etf/xs2115336336/, gelesen am 25.11.2026): „Den HANetf The Royal Mint Physical Gold ETC Securities kannst du bei 1822direkt, Bitpanda, Consorsbank, DKB, Flatex, Flatex AT, Freedom24, N26, S Broker, Scalable Capital, Trade Republic, Trading 212 und comdirect mit einem Sparplan besparen.“ Wer das Papier im Sparplan führt, verkauft es auch einzeln. In der Schweiz zugelassen: HANetf nennt die Schweiz bei den Registrierungen und die SIX-Notierung RMAU SW seit 30.04.2026 (hanetf.com/fund/rmau-physical-gold-etc/, gelesen 30.11.2026)."
          },
          "depotgebuehr": {
            "url": "https://www.finanzfluss.de/vergleich/broker-schweiz/",
            "stand": "30.11.2026",
            "hinweis": "Finanzfluss Broker-Vergleich Schweiz, Stand 01.10.2026, gelesen am 30.11.2026, Zeile „Trading 212“, Depotgebühr (p.a.): „0 CHF“"
          },
          "orderkosten": {
            "url": "https://www.finanzfluss.de/vergleich/broker-schweiz/",
            "stand": "30.11.2026",
            "hinweis": "Finanzfluss Broker-Vergleich Schweiz, Stand 01.10.2026, gelesen am 30.11.2026, Zeile „Trading 212“, Kosten pro Order (Einmalanlage): Schweiz „0,15%“, Europa „1€“, USA „0,15%“"
          },
          "etfSparplanKosten": {
            "url": "https://www.finanzfluss.de/vergleich/broker-schweiz/",
            "stand": "30.11.2026",
            "hinweis": "Finanzfluss Broker-Vergleich Schweiz, Stand 01.10.2026, gelesen am 30.11.2026, Zeile „Trading 212“, Ausführungskosten ETF-Sparplan: „0%“"
          },
          "sparrate": {
            "url": "https://www.finanzfluss.de/vergleich/broker-schweiz/",
            "stand": "30.11.2026",
            "hinweis": "Finanzfluss Broker-Vergleich Schweiz, Stand 01.10.2026, gelesen am 30.11.2026, Zeile „Trading 212“, Sparrate (Mindestsparrate): „1 CHF“"
          },
          "intervalle": {
            "url": "https://www.finanzfluss.de/vergleich/broker-schweiz/",
            "stand": "30.11.2026",
            "hinweis": "Finanzfluss Broker-Vergleich Schweiz, Stand 01.10.2026, gelesen am 30.11.2026, Zeile „Trading 212“, Ausführungsintervalle: Tag, Woche, Monat, Halbjahr (jeweils „enthalten“)"
          },
          "handelsplaetze": {
            "url": "https://www.finanzfluss.de/vergleich/broker-schweiz/",
            "stand": "30.11.2026",
            "hinweis": "Finanzfluss Broker-Vergleich Schweiz, Stand 01.10.2026, gelesen am 30.11.2026, Zeile „Trading 212“, Handelsplätze: Schweiz, Europa, USA (jeweils „enthalten“)"
          },
          "appIos": {
            "url": "https://www.finanzfluss.de/vergleich/broker-schweiz/",
            "stand": "30.11.2026",
            "hinweis": "Finanzfluss Broker-Vergleich Schweiz, Stand 01.10.2026, gelesen am 30.11.2026, Zeile „Trading 212“, App-Bewertung: „4,7 / 5“"
          },
          "kundenservice": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "25.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 25.11.2026, Zeile „Trading 212 Depot“ (dieselbe Gesellschaft und dieselbe App), Kundenservice: Kanäle laut Symbolen: E-Mail, Chat"
          }
        },
        "finanzPunkte": {
          "depotgebuehr": 16,
          "etfSparplanProzent": 6,
          "etfSparplanPauschal": 4,
          "orderProzent": 1.5,
          "orderPauschal": 6,
          "mindestsparrate": 3,
          "maximalsparrate": 0,
          "intervalle": 2.0,
          "handelsplaetze": 2,
          "kapest": 0,
          "kundenservice": 3,
          "app": 5,
          "abzug": 0
        },
        "halalAnlagenPunkte": {
          "halalEtfsFonds": 10,
          "halalSukuk": 1,
          "halalEdelmetalle": 1
        }
      },
      {
        "id": "interactive-brokers-depot-ch",
        "name": "Interactive Brokers",
        "produkt": "Depot",
        "domain": "interactivebrokers.com",
        "haus": "interactive-brokers",
        "werte": {
          "zinsfreiAbStart": "teils",
          "halalEtfsFonds": "10 von 10",
          "halalSukuk": "1 von 1",
          "kreditAbStart": "gut",
          "depotgebuehr": "0 CHF",
          "orderkosten": "0,05 %, mindestens 1,50 CHF (Tiered) oder 5 CHF (Fixed) an der SIX",
          "etfSparplanKosten": null,
          "sparrate": null,
          "intervalle": "Tag, Woche, Monat",
          "handelsplaetze": "CH, EU, USA, Sonstige",
          "appIos": "4,4 / 5",
          "kundenservice": "Telefon, Chat, E-Mail",
          "halalEdelmetalle": "1 von 1"
        },
        "quellen": {
          "zinsfreiAbStart": {
            "url": "https://www.interactivebrokers.com/support/faq/content/disable-interest-earnings-cash-balances-688472378",
            "stand": "21.12.2026",
            "hinweis": "Interactive Brokers FAQ „How can I disable interest earnings on cash balances in my Interactive Brokers account?“ (gelesen 21.12.2026): „A client can request to disable interest earnings on positive settled cash balances in their Interactive Brokers account.“ Ablauf: Ticket im Secure Message Center des Client Portal, „You will no longer receive credit interest on positive settled cash balances in your account.“ Zinsseite von Interactive Brokers U.K. Limited, bei der Kunden mit Wohnsitz Schweiz ihr Konto eröffnen (interactivebrokers.co.uk/en/accounts/fees/pricing-interest-rates.php, gelesen 21.12.2026): „Clients may earn interest on positive settled cash balances“, CHF „0 ≤ 100,000 0%“, darüber „-0.420% (BM - 0.25%)“, USD „0 ≤ 10,000 0%“, darüber „3.640% (BM - 0.5%)“. Der Zins läuft also nicht von allein auf CHF unter 100.000, auf USD und EUR über 10.000 schon; er lässt sich per Ticket abschalten (gelb)."
          },
          "kreditAbStart": {
            "url": "https://www.interactivebrokers.com/support/faq/content/difference-between-cash-margin-34498610",
            "stand": "21.12.2026",
            "hinweis": "Interactive Brokers FAQ „What is the difference between a Cash account and a Margin account?“ (gelesen 21.12.2026): „Unlike a margin account, a cash account cannot borrow money from Interactive Brokers to purchase assets.“ FAQ „How can I open a cash account?“: „In order to open a cash account, you must choose Cash Account as your Account Type during the application process.“ Der Kontotyp wird bei der Eröffnung gewählt, ein Kredit entsteht mit dem Cash-Konto nicht."
          },
          "halalEtfsFonds": {
            "url": "https://www.interactivebrokers.com/en/trading/products-exchanges.php",
            "stand": "21.12.2026",
            "hinweis": "Interactive Brokers, öffentliche Produktsuche „Products, Exchanges and Contracts Search“ (interactivebrokers.com, Suche mit der ISIN, gelesen 21.12.2026), alle zehn Halal-ETFs mit Kursseite („Quote Details“, Börse LSEETF) gefunden: IE00B27YCN58 ISWD „ISHARES MSCI WORLD ISLAMIC LSEETF“, IE00B296QM64 ISUS „ISHARES MSCI USA ISLAMIC LSEETF“, IE00B27YCP72 ISDE „ISHARES MSCI EM ISLAMIC LSEETF“, IE000X9FTI22 HIWS „HSBC MSCI WD ISLAMIC SCD ETF LSEETF“, IE000LFC57H7 MWIM „INVSCO ACWI ISLMC M SERS ETF LSEETF“, IE000UOXRAM8 IGDA „INVESCO DJ ISLAMIC GBL DEV LSEETF“, IE00BMYMHS24 AMAL „SATURNA AL-KAWTHAR GLB FOCUS LSEETF“, IE000I5NV504 HIUA „HSBC MSCI US ISLAMIC SCD ETF LSEETF“, IE000AGFZM58 HIEU „HSBC MSCI EU ISLAMIC SCD ETF LSEETF“, IE0009BC6K22 HIEM „HSBC MSCI EM ISLAMIC SCD ETF LSEETF“. Für IE00B27YCP72, IE000LFC57H7, IE000UOXRAM8, IE00BMYMHS24, IE000I5NV504, IE000AGFZM58 und IE0009BC6K22 listet die Suche zusätzlich die SIX (EBS). Alle zehn Halal-ETFs unserer Liste sind in der Schweiz zum Vertrieb zugelassen: Der HSBC MSCI USA Islamic (IE000I5NV504) laut HSBC-Factsheet vom 31.10.2026: „The ETF is authorized for distribution in Switzerland within the meaning of Article 120 of the Federal Collective Investment Schemes Act (CISA).“ (SIX-Notierung HIUA SW, assetmanagement.hsbc.ch, gelesen 30.11.2026). Für die übrigen neun nennt justETF Schweiz (Profilseite je ISIN, gelesen 30.11.2026) einen Schweizer Vertreter und eine Zahlstelle."
          },
          "halalSukuk": {
            "url": "https://www.interactivebrokers.com/en/trading/products-exchanges.php",
            "stand": "21.12.2026",
            "hinweis": "Interactive Brokers, öffentliche Produktsuche (Suche mit der ISIN, gelesen 21.12.2026): IE000929U2U9 SKUK „ISHARES USD SUKUK UCITS ETF“ mit Kursseite („Quote Details“), Börsen laut Suche unter anderem EBS (SIX) und AEB. iShares USD Sukuk (IE000929U2U9): In der Schweiz zugelassen laut BlackRock, Produktseite (ishares.com/ch/individual/en/products/333903, gelesen 30.11.2026): „BlackRock Asset Management Schweiz AG, Bahnhofstrasse 39, CH-8001 Zurich, is the Swiss Representative“, SIX-Notierung SKUK seit 30.04.2024."
          },
          "halalEdelmetalle": {
            "url": "https://www.interactivebrokers.com/en/trading/products-exchanges.php",
            "stand": "21.12.2026",
            "hinweis": "Kaufbar: Royal Mint Physical Gold ETC (XS2115336336). Interactive Brokers, öffentliche Produktsuche (Suche mit der ISIN, gelesen 21.12.2026): RMAU „TRM RSPNBY SRCD PHY GOLD ETC LSEETF“ mit Kursseite („Quote Details“), dazu RM8U an Tradegate, Frankfurt, Xetra und gettex sowie RMAU an der SIX (EBS). In der Schweiz zugelassen: HANetf nennt die Schweiz bei den Registrierungen und die SIX-Notierung RMAU SW seit 30.04.2026 (hanetf.com/fund/rmau-physical-gold-etc/, gelesen 30.11.2026)."
          },
          "depotgebuehr": {
            "url": "https://www.interactivebrokers.com/en/trading/products-exchanges.php",
            "stand": "21.12.2026",
            "hinweis": "Interactive Brokers (interactivebrokers.com, Fußzeile der Produktsuche, gelesen 21.12.2026): „IBKR charges no custody fees. Custody fees may be charged by third parties.“"
          },
          "orderkosten": {
            "url": "https://www.interactivebrokers.co.uk/en/pricing/commissions-stocks.php",
            "stand": "21.12.2026",
            "hinweis": "Interactive Brokers U.K. Limited, Provisionen Aktien und ETFs, Schweiz, CHF (gelesen 21.12.2026): Tiered „0.05% of Trade Value“, „Minimum per order (shares) CHF 1.50“, „Maximum per order (shares) CHF 49.00“; Fixed über IB SmartRouting „0.05% of Trade Value“, „CHF 5.00“. Dazu Gebühren der Börse und Dritter. Für 1.000 CHF an der SIX: 5 CHF (Fixed), 1,50 CHF (Tiered) plus Fremdgebühren."
          },
          "intervalle": {
            "url": "https://www.interactivebrokers.co.uk/en/trading/recurring-investments.php",
            "stand": "21.12.2026",
            "hinweis": "Interactive Brokers U.K. Limited, Recurring Investments (gelesen 21.12.2026): „Select from available US, Canadian and European shares, choose a start date and then select the schedule (daily, weekly or monthly) that you will use to invest.“ Eine Mindestrate und die Kosten je Sparplan-Order nennt die Seite nicht."
          },
          "handelsplaetze": {
            "url": "https://www.interactivebrokers.com/webrest/exchanges/",
            "stand": "16.12.2026",
            "hinweis": "Interactive Brokers, öffentliche Börsenliste der Produktsuche (gelesen 16.12.2026): „EBS Elektronische Boerse Schweiz“ (Land Switzerland), „LSE London Stock Exchange“, „IBIS Integriertes Boersenhandels- und Informations-System“ (Xetra), dazu NYSE und NASDAQ. Konten für Kunden mit Wohnsitz Schweiz führt Interactive Brokers (U.K.) Limited (interactivebrokers.com/support/faq/content/transfer-account-ib-switzerland-61914746, gelesen 16.12.2026)."
          },
          "appIos": {
            "url": "https://apps.apple.com/ch/app/ibkr-mobile/id454558592",
            "stand": "21.12.2026",
            "hinweis": "App Store Schweiz, App „IBKR Mobile“ (Interactive Brokers LLC), Bewertung 4,43 von 5 aus 911 Bewertungen, abgerufen am 21.12.2026 über die öffentliche iTunes-Suche von Apple (country=ch)."
          },
          "kundenservice": {
            "url": "https://www.interactivebrokers.co.uk/en/support/customer-service.php",
            "stand": "21.12.2026",
            "hinweis": "Interactive Brokers U.K. Limited, Customer Service (gelesen 21.12.2026): Die Seite führt die Wege „Phone“, „Chat“, „Email“ und „Upload/Post“. Der Chat steht laut Interactive Brokers (interactivebrokers.ie/en/support/customer-service.php, gelesen 08.12.2026) Bestandskunden offen: „IBKR offers online chat services to current clients.“"
          }
        },
        "finanzPunkte": {
          "depotgebuehr": 16,
          "etfSparplanProzent": 0,
          "etfSparplanPauschal": 0,
          "orderProzent": 1.5,
          "orderPauschal": 4,
          "mindestsparrate": 0,
          "maximalsparrate": 0,
          "intervalle": 1.0,
          "handelsplaetze": 2,
          "kapest": 0,
          "kundenservice": 5,
          "app": 5,
          "abzug": 0
        },
        "halalAnlagenPunkte": {
          "halalEtfsFonds": 10,
          "halalSukuk": 1,
          "halalEdelmetalle": 1
        }
      }
    ],
  },
  "girokonto": {
    /* VG18 (01.12.2026, Elias: „Nur Privatkonto“): das Schweizer Privatkonto geht mit dem Dezember-Update live, N26 mit Link auf Platz 1. Depot, Gold, Krypto und Sparplan bleiben Entwurf, bis es Links gibt. */
    entwurf: false, /* VW6 (16.12.2026, Elias: „Schweiz online“): Privatkonto öffentlich. */
    stand: "17.12.2026",
    quellenHinweis: "Basis: Preislisten und Bedingungen der Banken für die Schweiz, gelesen am 23.11.2026. Yuh, PostFinance, Raiffeisen, Zürcher, Berner, Luzerner, St. Galler, Waadtländer, Basler, Basellandschaftliche, Schaffhauser und Appenzeller Kantonalbank, Valiant, Alternative Bank Schweiz und BPS (Suisse): Preislisten, Zinsseiten und Konditionen der Banken, gelesen am 30.11.2026. Bei den meisten steht der Zins mit 0 % in der Zinsliste der Bank. Bank Linth, Bank CIC und Zak (rot, Zins läuft automatisch): Antwort der Bank vom 26.11.2026, Kontosortiment und Zinsseite der Banken, gelesen am 23.11.2026. Eigene Halal-Prüfung mit Anbieter-Belegen.",
    einleitung: ["Hier stehen Privatkonten, die du mit Wohnsitz in der Schweiz eröffnen kannst.", "Für Muslime entscheiden drei Punkte: Liegt dein Geld ohne Zinsen, kann dein Konto nicht ins Minus gehen (kein Überzug möglich), und kommt die Karte ohne Kreditrahmen?"],
    /* LG3d (21.12.2026): Beschreibung aus der Schweizer Liste: richtige Zahl, „Überzug“ statt „Dispo“ (neon, Mail 04.12.2026), CHF statt Euro. */
    seoText: "Halal Girokonto Vergleich 2026 für die Schweiz: {anzahl} Privatkonten geprüft, Zinsen, Überzug und Karte je Konto belegt. Dein Konto für den Alltag, Kosten in CHF.",
    kriterien: [{"titel": "Ohne Zinsen nutzbar", "text": "Kein Guthabenzins und kein verzinstes Unterkonto, oder lässt sich beides abschalten? Schreibt der Anbieter dazu nichts Ausdrückliches, steht „Offen“, das ist kein Urteil. Geht das nicht, steht das Konto ganz hinten."}, {"titel": "Kein Überzug möglich", "text": "Kann dein Konto nicht ins Minus gehen? Grün steht nur, wenn die Bank das belegt. Gelb heißt: Es wird kein Überzug eingeräumt, ein ungeplantes Minus ist aber möglich. Rot: Ein Überzug wird bei der Eröffnung eingeräumt."}, {"titel": "Karte ohne Kredit", "text": "Ist die Standardkarte ohne Kreditrahmen und ohne Teilzahlung?"}],
    reihenfolge: ["yuh-konto-ch", "neon-free-ch", "n26-standard-ch", "ubs-privatkonto-easy-ch", "zkb-privatkonto-ch", "migros-bank-privatkonto-ch", "bkb-privatkonto-ch", "sgkb-privatkonto-ch", "postfinance-privatkonto-ch", "clientis-sparcassa-1816-privatkonto-ch", "bank-wir-privatkonto-top-ch", "zugerkb-privatkonto-fix-ch", "akb-privatkonto-ch", "appkb-privatkonto-ch", "shkb-privatkonto-ch", "blkb-privatkonto-ch", "okb-privatkonto-basis-ch", "ukb-kontopaket-klassik-ch", "raiffeisen-privatkonto-ch", "bank-cler-privatkonto-ch", "bcj-compte-revenu-ch", "bekb-privatkonto-ch", "baloise-bank-soba-easy-ch", "bcv-privatkonto-ch", "sparkasse-schwyz-privatkonto-ch", "tkb-privatkonto-ch", "hbl-privatkonto-ch", "nkb-zahlen-click-ch", "lukb-privatkonto-ch", "glkb-servicekonto-privat-easy-ch", "szkb-privatkonto-ch", "ca-next-bank-extra-ch", "abs-privatkonto-ch", "revolut-standard-ch", "bps-suisse-privatkonto-ch", "bank-avera-privatkonto-ch", "fkb-privatkonto-ch", "bcge-privatkonto-ch", "bank-eki-privatkonto-ch", "bcvs-privatkonto-ch", "valiant-privatkonto-ch", "bancastato-prima-ch", "bcn-compte-prive-ch", "zak-privatkonto-ch", "cic-privatkonto-ch", "bank-linth-privatkonto-ch"],
    anbieter: [
      {
        "id": "n26-standard-ch",
        "name": "N26",
        "produkt": "Standard",
        "domain": "n26.com",
        "haus": "n26-ch",
        "link": "/out/n26-ch",
        "werte": {
          "zinsfreiAbStart": "gut",
          "keinDispoAbStart": "gut",
          "karteOhneKredit": "gut",
          "kontofuehrung": "0 € (Konto in Euro)",
          "debitkarte": "Mastercard, 0 €",
          "applePay": true,
          "abhebungen": "2 im Monat in Euro gratis, Bezug in Franken 1,7 %",
          "bargeldEinzahlen": "nicht über CASH26",
          "auslandAbheben": "2 frei im Monat, danach 2 €",
          "auslandFremdAbheben": "1,7 %",
          "auslandFremdZahlen": "0 €",
          "sepaKostenlos": true,
          "kundenservice": "Chat",
          "filialen": false,
          "appIos": "4,7 / 5"
        },
        "quellen": {
          "bargeldEinzahlen": {
                    "url": "https://support.n26.com/en-eu/app-and-features/cash26/what-is-cash26",
                    "stand": "26.11.2026",
                    "hinweis": "N26 Support, What is Cash26?: „Available for accounts opened in Spain, Germany, and Austria.“ AGB N26 current account, Version 3.0 vom 19.06.2026, 7.4: „CASH26 will be available to you only if you are registered as a customer of one of the supported countries.“ Eine andere Bareinzahlung für Kunden in der Schweiz nennt N26 nicht."
          },
          "zinsfreiAbStart": {
                    "url": "https://docs.n26.com/legal/06+EU/01+Account/en/03account-terms-and-conditions-en.pdf",
                    "stand": "23.11.2026",
                    "hinweis": "Allgemeine Geschäftsbedingungen „N26 current account“, Version 3.0 vom 19.06.2026, verlinkt auf n26.com/de-ch: „You will not receive any interest on the account balance.“"
          },
          "keinDispoAbStart": {
                    "url": "https://docs.n26.com/legal/06+EU/01+Account/en/03account-terms-and-conditions-en.pdf",
                    "stand": "23.11.2026",
                    "hinweis": "AGB N26 current account, 2.3: „The account is managed as credit account.“ und „an overdraft credit contract subject to your credit rating can also be concluded with us separately.“ Ziffer 11.2 derselben AGB (Version 3.0, 19.06.2026, gelesen 06.12.2026): „If no overdraft credit contract has been concluded, we have agreed upon a variable borrowing rate (“account overdraft borrowing rate”) for the overdrawn amount“, und Ziffer 2.3: „Please note the overdraft facility on the basis of staggered synchronisation processes (Clause 11).“ Ein Rahmen wird nur mit eigenem Vertrag eingeräumt, ein Minus schließt N26 aber nicht aus. Grün (Elias VG20-01, 01.12.2026, und DR33-02, 22.12.2026; LG3e): Ab Start wird kein Rahmen eingeräumt, ein Dispo nur auf Antrag oder ein Zins für ein ungeplantes Minus allein macht nicht gelb, wie bei Trade Republic."
          },
          "karteOhneKredit": {
                    "url": "https://docs.n26.com/legal/06+EU/01+Account/en/03account-terms-and-conditions-en.pdf",
                    "stand": "23.11.2026",
                    "hinweis": "AGB N26 current account, 2.1: „provision of a virtual N26 MasterCard“, die Karte bucht vom Guthaben ab."
          },
          "kontofuehrung": {
                    "url": "https://docs.n26.com/legal/06+EU/01+Account/en/13account-pricelist-en.pdf",
                    "stand": "23.11.2026",
                    "hinweis": "N26 Preisliste für Kunden mit Adresse unter anderem in der Schweiz, Version 4.0 vom 26.06.2026: „N26 Account Free“. Das Konto läuft in Euro (n26.com/de-ch: „Eröffne dein Eurokonto“)."
          },
          "debitkarte": {
                    "url": "https://docs.n26.com/legal/06+EU/01+Account/en/13account-pricelist-en.pdf",
                    "stand": "23.11.2026",
                    "hinweis": "N26 Preisliste Schweiz: Plastikkarte 10,00 €, virtuelle Karte im Konto enthalten."
          },
          "abhebungen": {
                    "url": "https://support.n26.com/en-eu/payments-transfers-and-withdrawals/withdrawals/how-often-can-i-withdraw-cash-for-free",
                    "stand": "24.12.2026",
                    "hinweis": "Bank, gelesen am 24.12.2026: Support Center, Abschnitt Switzerland: 'Standard & Business Standard: 2 free withdrawals in Euros per month ... Note: Local CHF withdrawals are treated as foreign currency (1.7% fee) and do not count toward your free withdrawals quota.'"
          },
          "auslandFremdZahlen": {
                    "url": "https://docs.n26.com/legal/06+EU/01+Account/en/13account-pricelist-en.pdf",
                    "stand": "23.11.2026",
                    "hinweis": "N26 Preisliste Schweiz: „Cashless payments with Mastercard & Maestro Card in all currencies around the world Free … without foreign currency surcharge“."
          },
          "sepaKostenlos": {
                    "url": "https://docs.n26.com/legal/06+EU/01+Account/en/13account-pricelist-en.pdf",
                    "stand": "23.11.2026",
                    "hinweis": "N26 Preisliste Schweiz: „Transfers within and among EEA states and to Switzerland in … Free“."
          },
          "filialen": {
                    "url": "https://n26.com/de-ch",
                    "stand": "23.11.2026",
                    "hinweis": "N26 Schweiz: „N26 ist die erste 100 % mobile Bank“."
          },
          "applePay": {
                    "url": "https://n26.com/de-ch/kostenloses-girokonto",
                    "stand": "25.11.2026",
                    "hinweis": "N26 Schweiz, Standard: „Verknüpfe sie mit Apple Pay, Google Pay oder Garmin Pay, um in Geschäften kontaktlos per Smartphone zu bezahlen.“"
          },
          "auslandAbheben": {
                    "url": "https://docs.n26.com/legal/06+EU/01+Account/en/13account-pricelist-en.pdf",
                    "stand": "25.11.2026",
                    "hinweis": "N26 Preisliste für Kunden mit Adresse unter anderem in der Schweiz, Version 4.0 vom 26.06.2026: „Mastercard withdrawals at ATMs in EUR … Customers with a N26 standard … account 2 free ATM withdrawals per calendar month, 2.00 € per additional withdrawal“."
          },
          "auslandFremdAbheben": {
                    "url": "https://docs.n26.com/legal/06+EU/01+Account/en/13account-pricelist-en.pdf",
                    "stand": "25.11.2026",
                    "hinweis": "N26 Preisliste Schweiz, Version 4.0 vom 26.06.2026: „Mastercard withdrawals at ATMs in other currencies: … For Business, Current Account, N26 Smart, N26 Business Smart 1.7% of amount drawn“."
          },
          "kundenservice": {
                    "url": "https://n26.com/de-ch/kostenloses-girokonto",
                    "stand": "25.11.2026",
                    "hinweis": "N26 Schweiz, Standard: „Erhalte rund um die Uhr Support via Chat“."
          },
          "appIos": {
                    "url": "https://apps.apple.com/ch/app/n26-love-your-bank/id956857223",
                    "stand": "25.11.2026",
                    "hinweis": "App Store Schweiz, App „N26: Love your bank“ (N26 SE), Bewertung 4,72 von 5 aus 4.784 Bewertungen, abgerufen am 25.11.2026 über die öffentliche iTunes-Suche von Apple."
          }
        },
        "finanzPunkte": {
          "kontofuehrung": 15,
          "bankkarte": 10,
          "girocard": 0,
          "debitkarte": 5,
          "abheben": 2,
          "einzahlen": 0,
          "mobilesBezahlen": 4,
          "sepa": 4,
          "support": 2,
          "kontowechsel": 0,
          "app": 6,
          "ident": 2,
          "ohneBedingung": 4,
          "ausland": 18,
          "abzug": 0
        }
      },
      {
        "id": "neon-free-ch",
        "name": "neon",
        "produkt": "free",
        "domain": "neon-free.ch",
        "haus": "neon",
        "gleichstandVor": "yuh-konto-ch",
        "werte": {
          "zinsfreiAbStart": "gut",
          "keinDispoAbStart": "gut",
          "karteOhneKredit": "gut",
          "kontofuehrung": "0 CHF",
          "debitkarte": "Debit Mastercard, einmalig 20 CHF",
          "applePay": true,
          "abhebungen": "kein Gratis-Bezug am Automaten, 2,50 CHF je Bezug; gratis nur Bargeld an der Kasse (Coop, ALDI, LIDL)",
          "bargeldEinzahlen": "nicht möglich",
          "auslandAbheben": "1,5 % des Betrags, dazu 0,35 % Wechselkurs",
          "auslandFremdAbheben": "1,5 % des Betrags, dazu 0,35 % Wechselkurs",
          "auslandFremdZahlen": "0,35 % Wechselkurs",
          "sepaKostenlos": true,
          "kundenservice": "E-Mail, Chat in der App (digitaler Assistent)",
          "filialen": false,
          "appIos": "4,5 / 5"
        },
        "quellen": {
          "keinDispoAbStart": {
                    "url": "https://www.neon-free.ch/",
                    "stand": "27.11.2026",
                    "hinweis": "neon, Mail von Julia Hagenbuch (Senior Growth Manager) vom 27.11.2026: neon verneint einen Kredit und schreibt (wörtlich, gekürzt): „Man kann ausschliesslich so viel ausgeben, wie als Guthaben auf dem Konto vorhanden ist.“ Beleg ~/rebrand/data/vergleiche/belege/neon/2026-11-27-8f265e54.txt."
          },
          "filialen": {
                    "url": "https://www.neon-free.ch/en/blog/the-neon-customer-service-completely-without-branch",
                    "stand": "26.11.2026",
                    "hinweis": "neon, Beitrag zum Kundenservice vom 26.08.2025: „our customer service is there for you … Without a branch.“ und „even without any branches“."
          },
          "kundenservice": {
                    "url": "https://www.neon-free.ch/en/faq/what-is-the-best-way-to-contact-you",
                    "stand": "24.12.2026",
                    "hinweis": "Bank, gelesen am 24.12.2026: The best way to reach us is by email at service@neon-free.ch – you will normally receive a reply within two working days. With a plus, global or metal plan, you can also contact us by phone. We are available by phone from Monday to Friday between 8 a.m. and 5 p.m. If you need to block your card, you can reach us at any time on +41 43 508 03 19 – regardless of your plan. // Our AI-powered in-app-support answers all your questions about neon."
          },
          "zinsfreiAbStart": {
                    "url": "https://www.neon-free.ch/media/neon_dienstleistungspreise_de.pdf",
                    "stand": "23.11.2026",
                    "hinweis": "neon Dienstleistungspreise, Stand 01.10.2026: „Zins auf Guthaben 0% 0% 0% 0%“ (alle Pläne)."
          },
          "karteOhneKredit": {
                    "url": "https://www.neon-free.ch/media/neon_dienstleistungspreise_de.pdf",
                    "stand": "23.11.2026",
                    "hinweis": "neon Dienstleistungspreise: Debit Mastercard."
          },
          "kontofuehrung": {
                    "url": "https://www.neon-free.ch/media/neon_dienstleistungspreise_de.pdf",
                    "stand": "23.11.2026",
                    "hinweis": "neon Dienstleistungspreise: neon free 0 CHF, Konto ab 15 Jahren mit Wohnsitz in der Schweiz."
          },
          "debitkarte": {
                    "url": "https://static-assets.neon-free.ch/legal/Prices/neon_services_and_prices_EN.pdf",
                    "stand": "24.12.2026",
                    "hinweis": "Bank, gelesen am 24.12.2026: First card | free 20 CHF | One-time payment for production and shipping. The card is mandatory. // Card replacement upon expiry date | free 10 CHF"
          },
          "applePay": {
                    "url": "https://www.neon-free.ch/media/neon_dienstleistungspreise_de.pdf",
                    "stand": "23.11.2026",
                    "hinweis": "neon: Apple Pay, Google Pay und Samsung Pay."
          },
          "abhebungen": {
                    "url": "https://static-assets.neon-free.ch/legal/Prices/neon_services_and_prices_EN.pdf",
                    "stand": "24.12.2026",
                    "hinweis": "Bank, gelesen am 24.12.2026: Withdrawals from Swiss ATMs in CHF | free 2.50 CHF | plus 2x per month free, then 2.50 CHF ... At all ATMs. Free cashback from supermarkets such as Coop, ALDI or LIDL (all with a minimum purchase of CHF 10)."
          },
          "bargeldEinzahlen": {
                    "url": "https://www.neon-free.ch/media/neon_dienstleistungspreise_de.pdf",
                    "stand": "25.11.2026",
                    "hinweis": "neon Dienstleistungspreise, Stand 1. Oktober 2026, Zahlungen: „Bargeldeinzahlung Nicht möglich“ (alle Pläne)."
          },
          "auslandAbheben": {
                    "url": "https://www.neon-free.ch/media/neon_dienstleistungspreise_de.pdf",
                    "stand": "25.11.2026",
                    "hinweis": "neon Dienstleistungspreise, Stand 1. Oktober 2026, neon Debit Mastercard, free: „Abhebung Ausland 1.5% auf den Betrag“, „Gebühr unabhängig von Währung. Für neon free: zusätzlich Wechselkursaufschlag.“ Wechselkurs free: „0.35%“."
          },
          "auslandFremdAbheben": {
                    "url": "https://www.neon-free.ch/media/neon_dienstleistungspreise_de.pdf",
                    "stand": "25.11.2026",
                    "hinweis": "neon Dienstleistungspreise, Stand 1. Oktober 2026, neon Debit Mastercard, free: „Abhebung Ausland 1.5% auf den Betrag“, dazu Wechselkurs „0.35%“."
          },
          "auslandFremdZahlen": {
                    "url": "https://www.neon-free.ch/media/neon_dienstleistungspreise_de.pdf",
                    "stand": "25.11.2026",
                    "hinweis": "neon Dienstleistungspreise, Stand 1. Oktober 2026, neon Debit Mastercard, free: „Einkauf Ausland“ ohne Gebühr, „Wechselkurs 0.35%“."
          },
          "sepaKostenlos": {
                    "url": "https://static-assets.neon-free.ch/legal/Prices/neon_services_and_prices_EN.pdf",
                    "stand": "25.12.2026",
                    "hinweis": "neon, gelesen am 25.12.2026: „IBAN transfers within Switzerland in CHF | 0 CHF 0 CHF 0 CHF 0 CHF“ Für die Schweiz zählt die Inlandzahlung in CHF."
          },
          "appIos": {
                    "url": "https://apps.apple.com/ch/app/neon-die-schweizer-finanz-app/id1387883068",
                    "stand": "25.11.2026",
                    "hinweis": "App Store Schweiz, App „neon: Die Schweizer Finanz-App“ (neon Switzerland AG), Bewertung 4,51 von 5 aus 7.925 Bewertungen, abgerufen am 25.11.2026 über die öffentliche iTunes-Suche von Apple."
          }
        },
        "finanzPunkte": {
          "kontofuehrung": 15,
          "bankkarte": 10,
          "girocard": 0,
          "debitkarte": 5,
          "abheben": 0,
          "einzahlen": 0.5,
          "mobilesBezahlen": 4,
          "sepa": 4,
          "support": 2,
          "kontowechsel": 0,
          "app": 6,
          "ident": 2,
          "ohneBedingung": 4,
          "ausland": 10.5,
          "abzug": 0
        }
      },
      {
        "id": "migros-bank-privatkonto-ch",
        "name": "Migros Bank",
        "produkt": "Privatkonto",
        "domain": "migrosbank.ch",
        "haus": "migros-bank",
        "werte": {
          "zinsfreiAbStart": "gut",
          "keinDispoAbStart": "gut",
          "karteOhneKredit": "gut",
          "kontofuehrung": "0 CHF (unter 25 Jahren gibt es das Gratiskonto Free25)",
          "debitkarte": "Visa Debit",
          "applePay": true,
          "abhebungen": "unbegrenzt gratis an Migros-Bank-Bancomaten und bei Migros und Denner",
          "bargeldEinzahlen": "an Automaten in Migros-Bank-Niederlassungen, Preis nicht genannt",
          "auslandAbheben": "5 CHF je Bezug",
          "auslandFremdAbheben": "5 CHF je Bezug",
          "auslandFremdZahlen": "1,50 CHF je Einkauf",
          "sepaKostenlos": true,
          "kundenservice": "Telefon",
          "filialen": true,
          "appIos": "4,5 / 5"
        },
        "quellen": {
          "bargeldEinzahlen": {"url": "https://www.migrosbank.ch/de/ratgeber/bezahlen/das-aendert-sich-mit-den-neuen-bancomaten.html", "stand": "25.12.2026", "hinweis": "Migros Bank, gelesen am 24.12.2026: „Bargeldeinzahlungen am Bancomaten: Dieser Service steht Ihnen als Kundin oder Kunde der Migros Bank weiterhin exklusiv in jeder Niederlassung der Migros Bank zur Verfügung.“ In der Preisbroschuere steht beim Privatkonto 'Buchung Eingang via Zahlungsverkehr kostenlos'; ein eigener Preis fuer Bareinzahlung ist dort nicht aufgefuehrt (nicht belegt, ob 0)."},
          "zinsfreiAbStart": {
                    "url": "https://www.migrosbank.ch/de/privatpersonen/konten-karten/konten/privatkonto.html",
                    "stand": "23.11.2026",
                    "hinweis": "Migros Bank, Privatkonto: „Privatkonto CHF: 0,000%“. Elias 06.12.2026 (VG27-01): 0,000 % zählt als ohne Zinsen."
          },
          "karteOhneKredit": {
                    "url": "https://www.migrosbank.ch/de/privatpersonen/konten-karten/konten/privatkonto.html",
                    "stand": "23.11.2026",
                    "hinweis": "Migros Bank, Privatkonto: Visa Debit als Standardkarte, eine Kreditkarte nur auf Wunsch."
          },
          "kontofuehrung": {
                    "url": "https://www.migrosbank.ch/de/privatpersonen/konten-karten/konten/privatkonto.html",
                    "stand": "24.12.2026",
                    "hinweis": "Bank, gelesen am 24.12.2026: Voraussetzung: Für Privatpersonen ab 25 Jahren. Für Personen unter 25 Jahren gibt es das Privatkonto Free25. // Kostenlose Kontoführung und Bargeldbezug an über 1'700 Standorten"
          },
          "debitkarte": {
                    "url": "https://www.migrosbank.ch/de/privatpersonen/konten-karten/konten/privatkonto.html",
                    "stand": "23.11.2026",
                    "hinweis": "Migros Bank, Privatkonto: Visa Debit."
          },
          "applePay": {
                    "url": "https://www.migrosbank.ch/de/privatpersonen/konten-karten/konten/privatkonto.html",
                    "stand": "23.11.2026",
                    "hinweis": "Migros Bank: Apple Pay, Google Pay, Samsung Pay und TWINT."
          },
          "abhebungen": {
                    "url": "https://www.migrosbank.ch/de/dam/jcr:f49f70eb-c052-49ff-92fc-a06630032018/preise_fuer_dienstleistungen_de.71175a10e17a48ad5565873983130261.pdf",
                    "stand": "24.12.2026",
                    "hinweis": "Bank, gelesen am 24.12.2026: Bancomat Migros Bank CHF und EUR | Visa Debit CHF kostenlos // Bancomat / Postomat Inland CHF, je Bezug | CHF 2 // Migros-Unternehmen (z.B. Migros, Denner) kostenlos (nur CHF)"
          },
          "auslandAbheben": {
                    "url": "https://www.migrosbank.ch/de/dam/jcr:f49f70eb-c052-49ff-92fc-a06630032018/preise_fuer_dienstleistungen_de.71175a10e17a48ad5565873983130261.pdf",
                    "stand": "25.11.2026",
                    "hinweis": "Migros Bank, Preise für Dienstleistungen, Karten, Visa Debit CHF: „Bancomat Fremdbank Ausland, je Bezug CHF 5“."
          },
          "auslandFremdAbheben": {
                    "url": "https://www.migrosbank.ch/de/dam/jcr:f49f70eb-c052-49ff-92fc-a06630032018/preise_fuer_dienstleistungen_de.71175a10e17a48ad5565873983130261.pdf",
                    "stand": "25.11.2026",
                    "hinweis": "Migros Bank, Preise für Dienstleistungen, Karten, Visa Debit CHF: „Bancomat Fremdbank Ausland, je Bezug CHF 5“."
          },
          "auslandFremdZahlen": {
                    "url": "https://www.migrosbank.ch/de/dam/jcr:f49f70eb-c052-49ff-92fc-a06630032018/preise_fuer_dienstleistungen_de.71175a10e17a48ad5565873983130261.pdf",
                    "stand": "25.11.2026",
                    "hinweis": "Migros Bank, Preise für Dienstleistungen, Karten, Visa Debit CHF, Einkauf: „Ausland in anderer Währung CHF 1.50“."
          },
          "sepaKostenlos": {
                    "url": "https://www.migrosbank.ch/de/dam/jcr:f49f70eb-c052-49ff-92fc-a06630032018/preise_fuer_dienstleistungen_de.71175a10e17a48ad5565873983130261.pdf",
                    "stand": "25.12.2026",
                    "hinweis": "Migros Bank, gelesen am 25.12.2026: „Zahlungsauftrag, Mit E-Banking: Einzelzahlung, je Zahlung: Inlandzahlungen in CHF und EUR kostenlos“ Für die Schweiz zählt die Inlandzahlung in CHF."
          },
          "kundenservice": {
                    "url": "https://www.migrosbank.ch/de/dam/jcr:f49f70eb-c052-49ff-92fc-a06630032018/preise_fuer_dienstleistungen_de.71175a10e17a48ad5565873983130261.pdf",
                    "stand": "25.11.2026",
                    "hinweis": "Migros Bank, Preise für Dienstleistungen, Weitere Preisangaben, Telefon: „Service Line 0848 845 400“."
          },
          "filialen": {
                    "url": "https://www.migrosbank.ch/de/privatpersonen/konten-karten/konten/privatkonto.html",
                    "stand": "25.11.2026",
                    "hinweis": "Migros Bank, Privatkonto: „von 70 Niederlassungen schweizweit“."
          },
          "appIos": {
                    "url": "https://apps.apple.com/ch/app/migros-bank-e-banking/id452805858",
                    "stand": "25.11.2026",
                    "hinweis": "App Store Schweiz, App „Migros Bank E-Banking“ (Migros Bank AG), Bewertung 4,52 von 5 aus 58.541 Bewertungen, abgerufen am 25.11.2026 über die öffentliche iTunes-Suche von Apple."
          },
          "keinDispoAbStart": {
                    "url": "https://www.migrosbank.ch/de/dam/downloads/de/broschuere/preis-broschuere.pdf",
                    "stand": "30.11.2026",
                    "hinweis": "Migros Bank, Preise für Dienstleistungen, gültig ab 1. Januar 2026: „Überzug und Verzug (wenn nicht separat vereinbart) Konto, Limite, Darlehen oder Leasing in CHF, jährlich 8,000%“. Grün (Elias VG20-01, 01.12.2026, und DR33-02, 22.12.2026; LG3e): Ab Start wird kein Rahmen eingeräumt, ein Dispo nur auf Antrag oder ein Zins für ein ungeplantes Minus allein macht nicht gelb, wie bei Trade Republic."
          }
        },
        "finanzPunkte": {
          "kontofuehrung": 15,
          "bankkarte": 10,
          "girocard": 0,
          "debitkarte": 5,
          "abheben": 4,
          "einzahlen": 0.5,
          "mobilesBezahlen": 4,
          "sepa": 4,
          "support": 4,
          "kontowechsel": 2,
          "app": 6,
          "ident": 2,
          "ohneBedingung": 4,
          "ausland": 3.5,
          "abzug": 0
        }
      },
      {
        "id": "ubs-privatkonto-easy-ch",
        "name": "UBS",
        "produkt": "Privatkonto Easy",
        "domain": "ubs.com",
        "haus": "ubs",
        "werte": {
          "zinsfreiAbStart": "gut",
          "keinDispoAbStart": "gut",
          "karteOhneKredit": "gut",
          "kontofuehrung": "0 CHF (Eröffnung nur in der App)",
          "debitkarte": "UBS Debitkarte, 0 CHF",
          "applePay": true,
          "abhebungen": "unbegrenzt gratis an UBS-Bancomaten in CHF",
          "bargeldEinzahlen": "kostenlos am UBS Bancomat Plus",
          "auslandAbheben": "5 CHF je Bezug",
          "auslandFremdAbheben": "5 CHF je Bezug",
          "auslandFremdZahlen": "2 %, mindestens 1 CHF",
          "sepaKostenlos": true,
          "kundenservice": "Telefon",
          "filialen": true,
          "appIos": "4,7 / 5"
        },
        "quellen": {
          "kundenservice": {
                    "url": "https://www.ubs.com/content/dam/assets/rc/private/accounts-and-cards/documents/services-prices-de.pdf",
                    "stand": "24.12.2026",
                    "hinweis": "Bank, gelesen am 24.12.2026: Preisliste: Sperrung 'Via UBS Helpline/Kundenberater'; Kontaktseite: 'Für 084x-Nummern können Gebühren von max. CHF 0.08/Min. anfallen.' Rückruf-Seite aktuell: 'Leider können wir Ihnen aktuell keinen Rückruf anbieten.'"
          },
          "zinsfreiAbStart": {
                    "url": "https://www.ubs.com/ch/de/services/accounts-and-cards/interest-rates-privates.html",
                    "stand": "23.11.2026",
                    "hinweis": "UBS Zinssätze für Privatkunden, gültig ab 24.06.2026: „UBS Privatkonto CHF 0,000%“, dazu „Je nach Zinssituation und Höhe der Guthaben kann eine Guthabengebühr anfallen (aktuell 0,000%).“ Wortlaut per WebFetch gelesen, ubs.com sperrt direkte Abrufe. Elias 06.12.2026 (VG27-01): 0,000 % zählt als ohne Zinsen."
          },
          "keinDispoAbStart": {
                    "url": "https://www.ubs.com/content/dam/ubs/ch/swissbank/private/zahlen-und-sparen/konten/dienstleistungen-und-preise.pdf",
                    "stand": "23.11.2026",
                    "hinweis": "UBS Dienstleistungen und Preise, gültig ab 23.09.2026: „Kontoüberziehung: mit Einverständnis der Bank möglich“. Ein Überzug wird also nicht von selbst eingeräumt, die Bank schließt ihn aber nicht aus. Grün (Elias VG20-01, 01.12.2026, und DR33-02, 22.12.2026; LG3e): Ab Start wird kein Rahmen eingeräumt, ein Dispo nur auf Antrag oder ein Zins für ein ungeplantes Minus allein macht nicht gelb, wie bei Trade Republic."
          },
          "karteOhneKredit": {
                    "url": "https://www.ubs.com/content/dam/ubs/ch/swissbank/private/zahlen-und-sparen/konten/dienstleistungen-und-preise.pdf",
                    "stand": "23.11.2026",
                    "hinweis": "UBS Dienstleistungen und Preise, gültig ab 23.09.2026: „UBS Debitkarte“, eine Kreditkarte nur separat dazubuchbar."
          },
          "kontofuehrung": {
                    "url": "https://www.ubs.com/content/dam/ubs/ch/swissbank/private/zahlen-und-sparen/konten/dienstleistungen-und-preise.pdf",
                    "stand": "23.11.2026",
                    "hinweis": "UBS Dienstleistungen und Preise, gültig ab 23.09.2026: „UBS Privatkonto Easy“ und Paket Easy „Kostenlos“, Eröffnung nur über die Mobile Banking App."
          },
          "debitkarte": {
                    "url": "https://www.ubs.com/content/dam/ubs/ch/swissbank/private/zahlen-und-sparen/konten/dienstleistungen-und-preise.pdf",
                    "stand": "23.11.2026",
                    "hinweis": "UBS Dienstleistungen und Preise, gültig ab 23.09.2026: UBS Debitkarte im Paket Easy kostenlos."
          },
          "abhebungen": {
                    "url": "https://www.ubs.com/content/dam/assets/rc/private/accounts-and-cards/documents/services-prices-de.pdf",
                    "stand": "24.12.2026",
                    "hinweis": "Bank, gelesen am 24.12.2026: Bargeldbezüge UBS Bancomaten in CHF: Kostenlos. Modul Schweiz/weltweit: 'In Kombination mit dem UBS Privatkonto Easy nicht erhältlich.' Ansonsten – In der Schweiz in CHF: CHF 2 pro Bezug"
          },
          "applePay": {
                    "url": "https://www.ubs.com/ch/de/help/debitcard/wallet.html",
                    "stand": "25.11.2026",
                    "hinweis": "UBS Hilfe, Debitkarten: „Alle UBS Debitkarten funktionieren mit Apple Pay, Google Pay, Samsung Pay und Smartwatches.“"
          },
          "bargeldEinzahlen": {
                    "url": "https://www.ubs.com/content/dam/ubs/ch/swissbank/private/zahlen-und-sparen/konten/dienstleistungen-und-preise.pdf",
                    "stand": "25.11.2026",
                    "hinweis": "UBS Dienstleistungen und Preise, gültig ab 23.09.2026, UBS Debitkarten: „Bargeldeinzahlungen am UBS Bancomat Plus – CHF Kostenlos“."
          },
          "auslandAbheben": {
                    "url": "https://www.ubs.com/content/dam/ubs/ch/swissbank/private/zahlen-und-sparen/konten/dienstleistungen-und-preise.pdf",
                    "stand": "25.11.2026",
                    "hinweis": "UBS Dienstleistungen und Preise, gültig ab 23.09.2026, Bargeldbezüge an Bancomaten und Automaten anderer Banken, ohne Modul: „Im Ausland in der jeweiligen Landeswährung CHF 5 pro Bezug, UBS-Devisenverkaufskurs“. Das Paket Easy enthält kein Modul weltweit."
          },
          "auslandFremdAbheben": {
                    "url": "https://www.ubs.com/content/dam/ubs/ch/swissbank/private/zahlen-und-sparen/konten/dienstleistungen-und-preise.pdf",
                    "stand": "25.11.2026",
                    "hinweis": "UBS Dienstleistungen und Preise, gültig ab 23.09.2026: „Im Ausland in der jeweiligen Landeswährung CHF 5 pro Bezug, UBS-Devisenverkaufskurs“."
          },
          "auslandFremdZahlen": {
                    "url": "https://www.ubs.com/content/dam/ubs/ch/swissbank/private/zahlen-und-sparen/konten/dienstleistungen-und-preise.pdf",
                    "stand": "25.11.2026",
                    "hinweis": "UBS Dienstleistungen und Preise, gültig ab 23.09.2026, UBS Debitkarten, Bargeldlos bezahlen: „Im Ausland 2% des Betrages, mindestens CHF 1, UBS-Devisenverkaufskurs“."
          },
          "sepaKostenlos": {
                    "url": "https://www.ubs.com/content/dam/ubs/ch/swissbank/private/zahlen-und-sparen/konten/dienstleistungen-und-preise.pdf",
                    "stand": "25.12.2026",
                    "hinweis": "UBS, gelesen am 25.12.2026: „Inlandzahlungen elektronisch CHF ✓ (Spalte Easy, 'Weitere Dienstleistungen inklusive'); Zahlungsausgang Inland, Elektronischer Auftrag UBS Digital Banking – Einzelauftrag, Dauerauftrag: Kostenlos (mit UBS Banking ...), übrige Fälle CHF 0.30“ Für die Schweiz zählt die Inlandzahlung in CHF."
          },
          "filialen": {
                    "url": "https://www.ubs.com/content/dam/ubs/ch/swissbank/private/zahlen-und-sparen/konten/dienstleistungen-und-preise.pdf",
                    "stand": "25.11.2026",
                    "hinweis": "UBS Dienstleistungen und Preise, gültig ab 23.09.2026: Preise für Einzahlungen und Bezüge am „UBS-Schalter“, etwa „CHF auf CHF-Konto Kostenlos“."
          },
          "appIos": {
                    "url": "https://apps.apple.com/ch/app/ubs-ubs-key4/id441068021",
                    "stand": "25.11.2026",
                    "hinweis": "App Store Schweiz, App „UBS & UBS key4“ (UBS AG), Bewertung 4,73 von 5 aus 214.409 Bewertungen, abgerufen am 25.11.2026 über die öffentliche iTunes-Suche von Apple."
          }
        },
        "finanzPunkte": {
          "kontofuehrung": 15,
          "bankkarte": 10,
          "girocard": 0,
          "debitkarte": 5,
          "abheben": 4,
          "einzahlen": 1,
          "mobilesBezahlen": 4,
          "sepa": 4,
          "support": 4,
          "kontowechsel": 2,
          "app": 6,
          "ident": 2,
          "ohneBedingung": 4,
          "ausland": 0,
          "abzug": 0
        }
      },
      {
        "id": "revolut-standard-ch",
        "name": "Revolut",
        "produkt": "Standard",
        "domain": "revolut.com",
        "haus": "revolut-ch",
        "werte": {
          "zinsfreiAbStart": "gut",
          "keinDispoAbStart": "gut",
          "karteOhneKredit": "gut",
          "kontofuehrung": "0 CHF",
          "debitkarte": "Visa oder Mastercard Debit, 0 CHF (Lieferung einmalig 5,99 CHF)",
          "applePay": true,
          "abhebungen": "5 Bezüge oder 200 CHF im Monat ohne Gebühr",
          "bargeldEinzahlen": "kein Bargeldweg genannt",
          "auslandAbheben": "5 Bezüge oder 200 CHF im Monat frei, danach 2 %, mindestens 1 CHF",
          "auslandFremdAbheben": "5 Bezüge oder 200 CHF im Monat frei, danach 2 %, mindestens 1 CHF",
          "auslandFremdZahlen": "werktags 0 % bis 1.250 CHF Wechsel im Monat, sonst 1 %",
          "sepaKostenlos": true,
          "kundenservice": "Chat",
          "filialen": false,
          "appIos": "4,8 / 5"
        },
        "quellen": {
          "debitkarte": {"url": "https://cdn.revolut.com/terms_and_conditions/pdf/geb_hren_f_r_privatkunden_standard_f_r_schweizer_kunden_der_revolut_bank_uab_59eb6320_2.0.0_1761212457_de.pdf", "stand": "25.12.2026", "hinweis": "Revolut, gelesen am 25.12.2026: „Erste Revolut-Karte ● Kostenlos (es fällt jedoch eine Liefergebühr an …); Revolut-Ersatzkarten ● CHF 5.99 pro Ersatzkarte; Virtuelle Revolut-Karten ● Kostenlos.“ Liefergebühren Standard-Abo: lokale Standardlieferung CHF 5.99, Express CHF 19.99. Bezeichnung der Karte laut Kartenbedingungen: „Revolut debit card“."},
          "bargeldEinzahlen": {"url": "https://cdn.revolut.com/terms_and_conditions/pdf/allgemeine_gesch_ftsbedingungen_f_r_privatkunden_f_r_schweizer_kunden_der_revolut_bank_uab_c4927da5_1.4.0_1790846276_de.pdf", "stand": "25.12.2026", "hinweis": "Revolut, gelesen am 25.12.2026: „Bareinzahlung. Manchmal bieten wir verschiedene Methoden an, um Geld auf dein Konto einzuzahlen. Diese Funktion ist nicht in allen Ländern verfügbar.“ Gebühren-PDF: „Geld hinzufügen: Gespeicherte Karte: kostenlos. … Banküberweisung: kostenlos.“ Keine Filiale, kein Einzahlungsautomat genannt."},
          "filialen": {"url": "https://cdn.revolut.com/terms_and_conditions/pdf/allgemeine_gesch_ftsbedingungen_f_r_privatkunden_f_r_schweizer_kunden_der_revolut_bank_uab_c4927da5_1.4.0_1790846276_de.pdf", "stand": "25.12.2026", "hinweis": "Revolut, gelesen am 25.12.2026: „Auf dem Postweg: Konstitucijos ave. 21B, 08130 Vilnius, Republik Litauen.“ Keine Filialen genannt. Kartenherausgeberin Revolut Switzerland Payments AG: Beethovenstrasse 48, 8001 Zürich (Kartenbedingungen), kein Schalter erwähnt."},
          "karteOhneKredit": {"url": "https://cdn.revolut.com/terms_and_conditions/pdf/revolut_card_terms_d08eea67_1.1.0_1758276309_en.pdf", "stand": "25.12.2026", "hinweis": "Revolut, gelesen am 25.12.2026: „This document sets out the terms and conditions for the issuance of your Revolut debit card (your “Revolut Card”).“ Revolut Card Terms (gültig ab 2 May 2025), Herausgeberin Revolut Switzerland Payments AG. Dieser Beleg fehlte im Eintrag; er ist heute da. Kreditkarte nicht Teil des Kontos."},
          "zinsfreiAbStart": {
            "url": "https://cdn.revolut.com/terms_and_conditions/pdf/allgemeine_gesch_ftsbedingungen_f_r_privatkunden_f_r_schweizer_kunden_der_revolut_bank_uab_c4927da5_1.4.0_1790846276_de.pdf",
            "stand": "23.11.2026",
            "hinweis": "Revolut AGB für Schweizer Kunden der Revolut Bank UAB: „Auf die Einlagen auf deinem Girokonto zahlen wir keine Zinsen.“ Einlagensicherung über Litauen."
          },
          "keinDispoAbStart": {
            "url": "https://cdn.revolut.com/terms_and_conditions/pdf/allgemeine_gesch_ftsbedingungen_f_r_privatkunden_f_r_schweizer_kunden_der_revolut_bank_uab_c4927da5_1.4.0_1790846276_de.pdf",
            "stand": "23.11.2026",
            "hinweis": "Revolut AGB für Schweizer Kunden: „Dein Konto verfügt über keine Überziehungsmöglichkeit.“"
          },
          "kontofuehrung": {
            "url": "https://cdn.revolut.com/terms_and_conditions/pdf/geb_hren_f_r_privatkunden_standard_f_r_schweizer_kunden_der_revolut_bank_uab_59eb6320_2.0.0_1761212457_de.pdf",
            "stand": "23.11.2026",
            "hinweis": "Revolut Gebühren für Schweizer Kunden, Standard: „Abonnementgebühr: Kostenlos.“"
          },
          "abhebungen": {
            "url": "https://cdn.revolut.com/terms_and_conditions/pdf/geb_hren_f_r_privatkunden_standard_f_r_schweizer_kunden_der_revolut_bank_uab_59eb6320_2.0.0_1761212457_de.pdf",
            "stand": "23.11.2026",
            "hinweis": "Revolut Gebühren für Schweizer Kunden, Standard: „bis zu 5 Abhebungen am Geldautomaten oder CHF 200“ ohne Gebühr, danach 2 %, mindestens CHF 1."
          },
          "applePay": {
            "url": "https://cdn.revolut.com/terms_and_conditions/pdf/allgemeine_gesch_ftsbedingungen_f_r_privatkunden_f_r_schweizer_kunden_der_revolut_bank_uab_c4927da5_1.4.0_1790846276_de.pdf",
            "stand": "25.11.2026",
            "hinweis": "Revolut AGB für Schweizer Kunden der Revolut Bank UAB (gültig ab 3. Dezember 2026): Zahlungen mit der Revolut-Karte umfassen eine „Karte, die zu Apple Pay oder Google Pay hinzugefügt wurde“."
          },
          "auslandAbheben": {
            "url": "https://cdn.revolut.com/terms_and_conditions/pdf/geb_hren_f_r_privatkunden_standard_f_r_schweizer_kunden_der_revolut_bank_uab_59eb6320_2.0.0_1761212457_de.pdf",
            "stand": "25.11.2026",
            "hinweis": "Revolut Gebühren für Schweizer Kunden, Standard: „Kostenlose Bargeldabhebungen: bis zu 5 Abhebungen am Geldautomaten oder CHF 200 pro laufendem Monat … Diese Gebühr beträgt 2 % des abgehobenen Betrags, mindestens aber CHF 1 pro Abhebung.“ Die Regel gilt ohne Unterschied nach Land."
          },
          "auslandFremdAbheben": {
            "url": "https://cdn.revolut.com/terms_and_conditions/pdf/geb_hren_f_r_privatkunden_standard_f_r_schweizer_kunden_der_revolut_bank_uab_59eb6320_2.0.0_1761212457_de.pdf",
            "stand": "25.11.2026",
            "hinweis": "Revolut Gebühren für Schweizer Kunden, Standard: bis zu 5 Abhebungen oder CHF 200 im Monat frei, danach 2 %, mindestens CHF 1; Währungswechsel im „Wechsellimit von CHF 1’250 pro Monat“ werktags ohne Gebühr, am Wochenende „eine Gebühr von 1 %“."
          },
          "auslandFremdZahlen": {
            "url": "https://cdn.revolut.com/terms_and_conditions/pdf/geb_hren_f_r_privatkunden_standard_f_r_schweizer_kunden_der_revolut_bank_uab_59eb6320_2.0.0_1761212457_de.pdf",
            "stand": "25.11.2026",
            "hinweis": "Revolut Gebühren für Schweizer Kunden, Standard: „Wechsellimit von CHF 1’250 pro Monat. Für jeden zusätzlichen Währungswechsel fällt eine faire Nutzungsgebühr in Höhe von 1 %“; werktags „fallen keine Wechselgebühren an“, am Wochenende „eine Gebühr von 1 %“."
          },
          "sepaKostenlos": {
            "url": "https://cdn.revolut.com/terms_and_conditions/pdf/geb_hren_f_r_privatkunden_standard_f_r_schweizer_kunden_der_revolut_bank_uab_59eb6320_2.0.0_1761212457_de.pdf",
            "stand": "25.11.2026",
            "hinweis": "Revolut Gebühren für Schweizer Kunden, Standard: „Lokale Zahlungen Kostenlos“ und „Zahlungen innerhalb des europäischen Zahlungsraums Kostenlos“."
          },
          "kundenservice": {
            "url": "https://cdn.revolut.com/terms_and_conditions/pdf/allgemeine_gesch_ftsbedingungen_f_r_privatkunden_f_r_schweizer_kunden_der_revolut_bank_uab_c4927da5_1.4.0_1790846276_de.pdf",
            "stand": "25.11.2026",
            "hinweis": "Revolut AGB für Schweizer Kunden: „Der In-App-Chat ist unser Kundenservice-Tool“."
          },
          "appIos": {
            "url": "https://apps.apple.com/ch/app/revolut-mehr-als-eine-bank/id932493382",
            "stand": "25.11.2026",
            "hinweis": "App Store Schweiz, App „Revolut: Mehr als eine Bank“ (Revolut Ltd), Bewertung 4,81 von 5 aus 80.114 Bewertungen, abgerufen am 25.11.2026 über die öffentliche iTunes-Suche von Apple."
          }
        },
        "finanzPunkte": {
          "kontofuehrung": 15,
          "bankkarte": 10,
          "girocard": 0,
          "debitkarte": 5,
          "abheben": 2,
          "einzahlen": 0,
          "mobilesBezahlen": 4,
          "sepa": 4,
          "support": 2,
          "kontowechsel": 0,
          "app": 6,
          "ident": 0,
          "ohneBedingung": 4,
          "ausland": 11,
          "abzug": 0
        }
      },
      {
        "id": "yuh-konto-ch",
        "name": "Yuh",
        "produkt": "Konto",
        "domain": "yuh.com",
        "haus": "yuh",
        "werte": {
          "zinsfreiAbStart": "gut",
          "keinDispoAbStart": "gut",
          "karteOhneKredit": "gut",
          "kontofuehrung": "0 CHF",
          "debitkarte": "Debit Mastercard, 0 CHF",
          "applePay": true,
          "abhebungen": "1 Bezug je Kalenderwoche gratis, danach 1,90 CHF",
          "bargeldEinzahlen": "nur über die Post (QR-Einzahlung), Gebühr der Post möglich",
          "auslandAbheben": "4,90 CHF je Bezug",
          "auslandFremdAbheben": "4,90 CHF je Bezug",
          "auslandFremdZahlen": "0 %, dazu 0,95 % Wechselkurs",
          "sepaKostenlos": true,
          "kundenservice": "Telefon, Chat",
          "filialen": false,
          "appIos": "4,7 / 5"
        },
        "quellen": {
          "filialen": {"url": "https://www.yuh.com/de/", "stand": "25.12.2026", "hinweis": "Yuh, gelesen am 25.12.2026: „Heute ist es die #1 Schweizer Finanz-App, abgesichert durch Swissquote.“ Yuh ist eine reine App-Bank; auf https://www.yuh.com/de/, https://www.yuh.com/de/pricing/ und https://www.yuh.com/en/help/faq/ werden keine Filialen oder Schalter genannt (Einzahlung nur über die Post per QR-Einzahlung)."},
          "zinsfreiAbStart": {
                    "url": "https://www.yuh.com/de/pricing/",
                    "stand": "17.12.2026",
                    "hinweis": "Yuh Preisseite, Abschnitt Sparen (gelesen 17.12.2026): Zinsen nur „für Barvermögen in den Sparprojekten“, „0%“. Schriftlich von Yuh (Mail der Yuh Crew vom 17.12.2026) auf die Frage, ob Guthaben auf dem Hauptkonto verzinst wird: „Guthaben werden nicht verzinst.“"
          },
          "karteOhneKredit": {
                    "url": "https://www.yuh.com/en/pricing/",
                    "stand": "30.11.2026",
                    "hinweis": "Yuh Preisseite, Abschnitt „Debit Mastercard“: „Physical card, delivered to your door – Free“, „Virtual card, available in your app – Free“. Die Bank nennt die Karte Debit Mastercard."
          },
          "kontofuehrung": {
                    "url": "https://www.yuh.com/en/pricing/",
                    "stand": "30.11.2026",
                    "hinweis": "Yuh Preisseite, „Fee-free bank account“: „Account with Swiss IBAN – Free“, „Account management – Free“."
          },
          "debitkarte": {
                    "url": "https://www.yuh.com/en/pricing/",
                    "stand": "30.11.2026",
                    "hinweis": "Yuh Preisseite: „Debit Mastercard“, „Physical card, delivered to your door – Free“."
          },
          "applePay": {
                    "url": "https://www.yuh.com/en/pay/",
                    "stand": "30.11.2026",
                    "hinweis": "Yuh, Seite Pay: „Make fast, private and secure payments with Apple Pay, Google Pay, Samsung Pay or Swatch Pay.“"
          },
          "abhebungen": {
                    "url": "https://www.yuh.com/en/pricing/",
                    "stand": "30.11.2026",
                    "hinweis": "Yuh Preisseite: „ATM withdrawal in Switzerland – 1 free withdrawal per week“, Fußnote: „One free withdrawal per calendar week starting on Monday. 1.90 CHF per subsequent withdrawal.“"
          },
          "auslandAbheben": {
                    "url": "https://www.yuh.com/en/pricing/",
                    "stand": "30.11.2026",
                    "hinweis": "Yuh Preisseite: „ATM withdrawal abroad … 4.90 CHF per withdrawal“."
          },
          "auslandFremdAbheben": {
                    "url": "https://www.yuh.com/en/pricing/",
                    "stand": "30.11.2026",
                    "hinweis": "Yuh Preisseite: „ATM withdrawal abroad … 4.90 CHF per withdrawal“ (Yuh hat keine eigenen Automaten, die Zeile gilt für jeden Automaten im Ausland)."
          },
          "auslandFremdZahlen": {
                    "url": "https://www.yuh.com/en/pricing/",
                    "stand": "30.11.2026",
                    "hinweis": "Yuh Preisseite: „Foreign transaction fee on card payments – 0%“, „Currency exchange fee, charged only when a currency is exchanged – 0.95%“."
          },
          "sepaKostenlos": {
                    "url": "https://www.yuh.com/en/pricing/",
                    "stand": "30.11.2026",
                    "hinweis": "Yuh Preisseite, Bank Transfers: „Bank transfers in Switzerland and Liechtenstein in 13 currencies – Free“, „SEPA transfers in EUR – Free“."
          },
          "kundenservice": {
                    "url": "https://www.yuh.com/en/pricing/",
                    "stand": "30.11.2026",
                    "hinweis": "Yuh Preisseite, Customer Care: „Phone support – Free“, „Message support – Free“, „In-app chat support – Free“."
          },
          "appIos": {
                    "url": "https://apps.apple.com/ch/app/yuh-deine-app-dein-geld/id1493935010",
                    "stand": "30.11.2026",
                    "hinweis": "App Store Schweiz, App „Yuh – Deine App. Dein Geld.“ (Swissquote), Bewertung 4,68 von 5 aus 23.484 Bewertungen, abgerufen am 30.11.2026 über die öffentliche iTunes-Suche von Apple (country=ch)."
          },
          "keinDispoAbStart": {
                    "url": "https://www.yuh.com/de/app/save/",
                    "stand": "30.11.2026",
                    "hinweis": "Yuh, Seite „Sparen ohne versteckte Gebühren“ (gelesen 30.11.2026): „Kontoüberzug? Kennen wir nicht. Du kannst nur so viel ausgeben, wie du effektiv auf dem Konto hast.“"
          },
          "bargeldEinzahlen": {
                    "url": "https://www.yuh.com/en/help/faq/",
                    "stand": "24.12.2026",
                    "hinweis": "Bank, gelesen am 24.12.2026: Via the PostFinance QR-Generator by going to your local Post office. ... The only fly in the ointment is that the Post may charge a small fee for this service. ... Pay > Add funds. The process usually takes one to three days."
          }
        },
        "finanzPunkte": {
          "kontofuehrung": 15,
          "bankkarte": 10,
          "girocard": 0,
          "debitkarte": 5,
          "abheben": 2,
          "einzahlen": 0.5,
          "mobilesBezahlen": 4,
          "sepa": 4,
          "support": 4,
          "kontowechsel": 0,
          "app": 6,
          "ident": 2,
          "ohneBedingung": 4,
          "ausland": 7,
          "abzug": 0
        }
      },
      {
        "id": "postfinance-privatkonto-ch",
        "name": "PostFinance",
        "produkt": "Privatkonto (Paket Smart)",
        "domain": "postfinance.ch",
        "haus": "postfinance",
        "werte": {
          "zinsfreiAbStart": "gut",
          "keinDispoAbStart": "gut",
          "karteOhneKredit": "gut",
          "kontofuehrung": "5 CHF im Monat (Paket Smart)",
          "debitkarte": "PostFinance Card (Debitkarte), im Paket enthalten",
          "applePay": true,
          "abhebungen": "unbegrenzt gratis an Postomaten",
          "bargeldEinzahlen": "20 Einzahlungen im Monat gratis",
          "auslandAbheben": "5 CHF je Bezug",
          "auslandFremdAbheben": "5 CHF je Bezug",
          "auslandFremdZahlen": "1,5 % Bearbeitungszuschlag",
          "sepaKostenlos": true,
          "kundenservice": "Telefon, Chat (digitaler Assistent)",
          "filialen": true,
          "appIos": "4,4 / 5"
        },
        "quellen": {
          "filialen": {"url": "https://www.postfinance.ch/en/support/locations-addresses.html", "stand": "25.12.2026", "hinweis": "PostFinance, gelesen am 25.12.2026: „Find your nearest Postomat, PostFinance branch or PostFinance Corner at selected Swiss Post branches. Get full details of locations and opening hours.“ Seite 'Locations and addresses'; die Standorte werden auf post.ch gesucht."},
          "zinsfreiAbStart": {
                    "url": "https://www.postfinance.ch/en/subject/current-interest-rates.html",
                    "stand": "30.11.2026",
                    "hinweis": "PostFinance, Zinsseite, Konten für den Zahlungsverkehr: „Private account in CHF … Interest in CHF 0.00%“, „Valid since 1 August 2025“. Paketseite: „The current interest rate for the private account in CHF is 0.00%.“"
          },
          "karteOhneKredit": {
                    "url": "https://www.postfinance.ch/en/private/paying-saving/accounts/personal-account-chf.html",
                    "stand": "30.11.2026",
                    "hinweis": "PostFinance, Privatkonto CHF: „wish to shop online without a credit card using a free debit card“, „The PostFinance Card in CHF is included free of charge.“, „The PostFinance Card combined with Debit Mastercard® enables you to withdraw cash worldwide“."
          },
          "kontofuehrung": {
                    "url": "https://www.postfinance.ch/en/private/paying-saving/banking-packages/banking-packages-for-adults.html",
                    "stand": "30.11.2026",
                    "hinweis": "PostFinance, Bankpakete: „Smart CHF 5/month“ mit „Private account in CHF, EUR or a foreign currency“ und „PostFinance Card“. Privatkonto Seite: „Private accounts are part of the Smart and SmartPlus banking packages.“ und „PostFinance only offers private and savings accounts and the PostFinance Card as part of one of the two banking packages.“ Ermäßigung: „If you combine Smart with a PostFinance mortgage, life insurance or invested assets, the banking package is free of charge.“ Für Wohnsitz im Ausland: „CHF 25/month per account“."
          },
          "debitkarte": {
                    "url": "https://www.postfinance.ch/en/private/paying-saving/accounts/personal-account-chf.html",
                    "stand": "30.11.2026",
                    "hinweis": "PostFinance, Privatkonto CHF: „The PostFinance Card in CHF is included free of charge.“ und „The PostFinance Card in Swiss francs is free of charge and comes with your private account in Swiss francs.“"
          },
          "applePay": {
                    "url": "https://www.postfinance.ch/en/private/paying-saving/banking-packages/banking-packages-for-adults.html",
                    "stand": "30.11.2026",
                    "hinweis": "PostFinance, Paket Smart, Mobile payment: „For example, PostFinance TWINT, Apple Pay and Google Pay.“"
          },
          "abhebungen": {
                    "url": "https://www.postfinance.ch/content/dam/pfch/doc/460_479/475_15_de.pdf",
                    "stand": "24.12.2026",
                    "hinweis": "Bank, gelesen am 24.12.2026: Bargeldbezug am Postomaten Kostenlos // CHF-Bezug am Bancomaten im Inland CHF 2.– // mit Bankpaket SmartPlus, SmartYoung, SmartStudents kostenlos"
          },
          "auslandAbheben": {
                    "url": "https://www.postfinance.ch/en/private/paying-saving/banking-packages/banking-packages-for-adults.html",
                    "stand": "30.11.2026",
                    "hinweis": "PostFinance, Paket Smart: „At banks abroad (CHF 5/withdrawal)“."
          },
          "auslandFremdAbheben": {
                    "url": "https://www.postfinance.ch/en/private/paying-saving/banking-packages/banking-packages-for-adults.html",
                    "stand": "30.11.2026",
                    "hinweis": "PostFinance, Paket Smart: „At banks abroad (CHF 5/withdrawal)“."
          },
          "sepaKostenlos": {
                    "url": "https://www.postfinance.ch/en/private/paying-saving/accounts/personal-account-chf.html",
                    "stand": "30.11.2026",
                    "hinweis": "PostFinance, Privatkonto CHF, FAQ: „Electronic payments and standing orders (via e-finance/PostFinance App) and setting up standing orders online (in e-finance/PostFinance App) are free of charge within Switzerland.“"
          },
          "appIos": {
                    "url": "https://apps.apple.com/ch/app/postfinance-app/id386766642",
                    "stand": "30.11.2026",
                    "hinweis": "App Store Schweiz, App „PostFinance App“ (Die Schweizerische Post), Bewertung 4,37 von 5 aus 49.321 Bewertungen, abgerufen am 30.11.2026 über die öffentliche iTunes-Suche von Apple (country=ch)."
          },
          "keinDispoAbStart": {
                    "url": "https://www.postfinance.ch/en/private/paying-saving/accounts/personal-account-chf.html",
                    "stand": "30.11.2026",
                    "hinweis": "PostFinance, Privatkonto CHF (gelesen 30.11.2026): „The account must not be overdrawn.“ Eine Limite von 1.000 CHF räumt PostFinance nur Kunden ein, die eine Bonitätsprüfung bestehen und regelmäßige Gutschriften haben, also nicht mit der Eröffnung."
          },
          "bargeldEinzahlen": {
                    "url": "https://www.postfinance.ch/content/dam/pfch/doc/460_479/475_15_de.pdf",
                    "stand": "24.12.2026",
                    "hinweis": "Bank, gelesen am 24.12.2026: Einzahlungen auf das eigene Konto 1 | Bis 20 Einzahlungen pro Monat Kostenlos | Ab 21. Einzahlung pro Monat Kostenpflichtig 2 // 1 Einzahlungen mittels Bargeld, durch Kontoinhaber:in mit PostFinance Card oder Kontokarte."
          },
          "auslandFremdZahlen": {
                    "url": "https://www.postfinance.ch/content/dam/pfch/doc/460_479/475_15_de.pdf",
                    "stand": "24.12.2026",
                    "hinweis": "Bank, gelesen am 24.12.2026: Einkäufe im Ausland (Waren-/Dienstleistungsbezug) | Bearbeitungszuschlag 1,5% 5 // 5 Währungsumrechnung zum Kurs für elektronische Zahlungen. ... Mastercard-Wechselkurs zuzüglich 1% verwendet."
          },
          "kundenservice": {
                    "url": "https://www.postfinance.ch/de/privat/zahlen-sparen/bankpakete/bankpakete-erwachsene.html",
                    "stand": "24.12.2026",
                    "hinweis": "Bank, gelesen am 24.12.2026: Chat | Stellen Sie mir Ihre Fragen | Persönliche Beratung | Termin vereinbaren | Hotline: +41 58 448 14 14 | Mo–Fr: 8.00–20.00 Uhr, Sa: 08.00–17.00 Uhr"
          }
        },
        "finanzPunkte": {
          "kontofuehrung": 3,
          "bankkarte": 10,
          "girocard": 0,
          "debitkarte": 5,
          "abheben": 4,
          "einzahlen": 1,
          "mobilesBezahlen": 4,
          "sepa": 4,
          "support": 4,
          "kontowechsel": 0,
          "app": 4,
          "ident": 2,
          "ohneBedingung": 0,
          "ausland": 3.5,
          "abzug": 0
        }
      },
      {
        "id": "raiffeisen-privatkonto-ch",
        "name": "Raiffeisen (Raiffeisenbank Zürich)",
        "produkt": "Privatkonto",
        "domain": "raiffeisen.ch",
        "haus": "raiffeisen",
        "werte": {
          "zinsfreiAbStart": "gut",
          "keinDispoAbStart": "gut",
          "karteOhneKredit": "gut",
          "kontofuehrung": "60 CHF im Jahr (5 CHF im Monat)",
          "debitkarte": "Visa Debit Card, 48 CHF im Jahr",
          "applePay": true,
          "abhebungen": "unbegrenzt gratis an Raiffeisen-Geldautomaten",
          "bargeldEinzahlen": "kostenlos am Schalter",
          "auslandAbheben": "4,50 CHF je Bezug",
          "auslandFremdAbheben": "4,50 CHF je Bezug",
          "auslandFremdZahlen": "1,25 %, mindestens 1,50 CHF",
          "sepaKostenlos": true,
          "kundenservice": "Telefon",
          "filialen": true,
          "appIos": "4,7 / 5"
        },
        "quellen": {
          "auslandFremdZahlen": {"url": "https://www.raiffeisen.ch/content/dam/www/seeruecken/dokumente/dl-preise/2026/dienstleistungspreise/Dienstleistungspreise_Privatkunden_012026.pdf", "stand": "25.12.2026", "hinweis": "Raiffeisen (Raiffeisenbank Zürich), gelesen am 24.12.2026: „Bargeldlos bezahlen vor Ort oder online im Ausland: 1,25% auf den Betrag, mind. CHF 1.50. Fussnote: «Umrechnung zum Kartenkurs.»“"},
          "filialen": {"url": "https://www.raiffeisen.ch/zuerich/de/ueber-uns/standorte-bancomaten.html", "stand": "25.12.2026", "hinweis": "Raiffeisen (Raiffeisenbank Zürich), gelesen am 25.12.2026: „Standorte & Bancomaten Raiffeisenbank Zürich | Standorte ... Zürich Limmatquai 68 8001 Zürich“ Raiffeisenbank Zürich (eine von mehreren selbständigen Raiffeisenbanken)."},
          "zinsfreiAbStart": {
                    "url": "https://www.raiffeisen.ch/content/dam/www/zuerich/pdf-neu/zinsen-preise/konto-zinsen-pk-2026-ab-01-01-2026-de.pdf",
                    "stand": "30.11.2026",
                    "hinweis": "Raiffeisenbank Zürich, Konten und Zinssätze Privatkunden, „Gültig ab 1. November 2025 (Änderungen vorbehalten)“: Privatkonto „zinslos“. Produktseite (raiffeisen.ch/zuerich/…/privatkonto.html): „Zinssatz 0,000%“ und „Die Guthabenverzinsung kann sich verändern, der Zinssatz richtet sich nach dem Geld- und Kapitalmarkt“. Gilt für die Raiffeisenbank Zürich, andere Raiffeisenbanken setzen eigene Sätze."
          },
          "karteOhneKredit": {
                    "url": "https://www.raiffeisen.ch/rch/de/privatkunden/konten-und-bezahlen/visa-debit.html",
                    "stand": "30.11.2026",
                    "hinweis": "Raiffeisen, Visa Debit Card: „Im Gegensatz zur Kreditkarte wird das Bankkonto bei Zahlungen mit der Visa Debit Card direkt belastet.“"
          },
          "kontofuehrung": {
                    "url": "https://www.raiffeisen.ch/content/dam/www/zuerich/pdf-neu/zinsen-preise/dienstleistungspreise-privatkunden-ab-01-2026-de.pdf",
                    "stand": "30.11.2026",
                    "hinweis": "Raiffeisenbank Zürich, Dienstleistungspreise Privatkunden, gültig ab 1. Januar 2026: Spalte Privatkonto CHF/EUR, „Kontoführungsgebühr pro Jahr: CHF 60.–“. Produktseite: „Kontoführungsgebühr CHF 60.– pro Jahr“. Für Mitglieder: „kostenlos/CHF 60.–“ unter Bedingung (Mitgliedschaft)."
          },
          "debitkarte": {
                    "url": "https://www.raiffeisen.ch/content/dam/www/zuerich/pdf-neu/zinsen-preise/dienstleistungspreise-privatkunden-ab-01-2026-de.pdf",
                    "stand": "30.11.2026",
                    "hinweis": "Raiffeisenbank Zürich, Dienstleistungspreise Privatkunden, gültig ab 1. Januar 2026: „Kartengebühr pro Jahr Visa Debit Card: CHF 48.–“ (Spalte Privatkonto CHF/EUR); für Mitglieder im 1. Jahr kostenlos."
          },
          "applePay": {
                    "url": "https://www.raiffeisen.ch/zuerich/de/privatkunden/konten-und-bezahlen/mobiles-bezahlen.html",
                    "stand": "30.11.2026",
                    "hinweis": "Raiffeisenbank Zürich, Mobiles Bezahlen: „Sie können Ihre Raiffeisen Debit-, Kredit- & Prepaidkarte ganz einfach bei mobilen Bezahllösungen wie Google Pay, Apple Pay und Samsung Pay hinterlegen.“"
          },
          "abhebungen": {
                    "url": "https://www.raiffeisen.ch/content/dam/www/seeruecken/dokumente/dl-preise/2026/dienstleistungspreise/Dienstleistungspreise_Privatkunden_012026.pdf",
                    "stand": "24.12.2026",
                    "hinweis": "Bank, gelesen am 24.12.2026: an Raiffeisen Geldautomaten in CHF und EUR in der Schweiz: kostenlos | an Fremdbank-Geldautomaten in CHF in der Schweiz: Mitglieder 12 Bezüge pro Jahr und Konto kostenlos, weitere: CHF 2.– | Privatkonto CHF 2.–"
          },
          "auslandAbheben": {
                    "url": "https://www.raiffeisen.ch/content/dam/www/zuerich/pdf-neu/zinsen-preise/dienstleistungspreise-privatkunden-ab-01-2026-de.pdf",
                    "stand": "30.11.2026",
                    "hinweis": "Raiffeisenbank Zürich, Dienstleistungspreise Privatkunden, Debitkarten: „an Geldautomaten im Ausland: CHF 4.50“."
          },
          "auslandFremdAbheben": {
                    "url": "https://www.raiffeisen.ch/content/dam/www/zuerich/pdf-neu/zinsen-preise/dienstleistungspreise-privatkunden-ab-01-2026-de.pdf",
                    "stand": "30.11.2026",
                    "hinweis": "Raiffeisenbank Zürich, Dienstleistungspreise Privatkunden, Debitkarten: „an Geldautomaten im Ausland: CHF 4.50“."
          },
          "sepaKostenlos": {
                    "url": "https://www.raiffeisen.ch/content/dam/www/zuerich/pdf-neu/zinsen-preise/dienstleistungspreise-privatkunden-ab-01-2026-de.pdf",
                    "stand": "25.12.2026",
                    "hinweis": "Raiffeisen, gelesen am 25.12.2026: „Zahlungen Inland, Zahlungen via E-Banking: Zahlung mit Kontonummer oder IBAN kostenlos“ Für die Schweiz zählt die Inlandzahlung in CHF."
          },
          "kundenservice": {
                    "url": "https://www.raiffeisen.ch/content/dam/www/zuerich/pdf-neu/zinsen-preise/dienstleistungspreise-privatkunden-ab-01-2026-de.pdf",
                    "stand": "30.11.2026",
                    "hinweis": "Raiffeisenbank Zürich, Kopfzeile der Dienstleistungspreise: „T 043 244 78 78“ (Telefon der Bank)."
          },
          "appIos": {
                    "url": "https://apps.apple.com/ch/app/raiffeisen/id1613493180",
                    "stand": "30.11.2026",
                    "hinweis": "App Store Schweiz, App „Raiffeisen“ (Raiffeisen Schweiz Genossenschaft), Bewertung 4,73 von 5 aus 23.458 Bewertungen, abgerufen am 30.11.2026 über die öffentliche iTunes-Suche von Apple (country=ch)."
          },
          "keinDispoAbStart": {
                    "url": "https://www.raiffeisen.ch/content/dam/www/zuerich/pdf-neu/zinsen-preise/konto-zinsen-pk-2026-ab-01-01-2026-de.pdf",
                    "stand": "30.11.2026",
                    "hinweis": "Raiffeisenbank Zürich, Konten und Zinssätze Privatkunden: „Bei kurzfristigen Kontoüberzügen belastet die Bank einen Sollzins, der sich nach dem Markt richtet und derzeit und bis auf weiteres 10% beträgt“. Grün (Elias VG20-01, 01.12.2026, und DR33-02, 22.12.2026; LG3e): Ab Start wird kein Rahmen eingeräumt, ein Dispo nur auf Antrag oder ein Zins für ein ungeplantes Minus allein macht nicht gelb, wie bei Trade Republic."
          },
          "bargeldEinzahlen": {
                    "url": "https://www.raiffeisen.ch/content/dam/www/seeruecken/dokumente/dl-preise/2026/dienstleistungspreise/Dienstleistungspreise_Privatkunden_012026.pdf",
                    "stand": "24.12.2026",
                    "hinweis": "Bank, gelesen am 24.12.2026: Ein- und Auszahlungen am Schalter: kostenlos (CHF-Konto; EUR-Konto 0,50%, mind. CHF 20.–). Visa-Debit-Seite: «An Raiffeisen Geldautomaten Kontostand abfragen und Einzahlungen erledigen»"
          }
        },
        "finanzPunkte": {
          "kontofuehrung": 3,
          "bankkarte": 0,
          "girocard": 0,
          "debitkarte": 0,
          "abheben": 4,
          "einzahlen": 1,
          "mobilesBezahlen": 4,
          "sepa": 4,
          "support": 4,
          "kontowechsel": 2,
          "app": 6,
          "ident": 2,
          "ohneBedingung": 0,
          "ausland": 3.5,
          "abzug": 0
        }
      },
      {
        "id": "zkb-privatkonto-ch",
        "name": "Zürcher Kantonalbank",
        "produkt": "Privatkonto",
        "domain": "zkb.ch",
        "haus": "zkb",
        "werte": {
          "zinsfreiAbStart": "gut",
          "keinDispoAbStart": "gut",
          "karteOhneKredit": "gut",
          "kontofuehrung": "0 CHF (bis zu 3 Privatkonten)",
          "debitkarte": "ZKB Visa Debit Card, bis zu 2 Karten 0 CHF",
          "applePay": true,
          "abhebungen": "unbegrenzt gratis an Geldautomaten aller Kantonalbanken in CHF",
          "bargeldEinzahlen": "kostenlos",
          "auslandAbheben": "5 CHF je Bezug",
          "auslandFremdAbheben": "5 CHF je Bezug",
          "auslandFremdZahlen": "1,25 %, höchstens 1,50 CHF",
          "sepaKostenlos": true,
          "kundenservice": "Telefon",
          "filialen": true,
          "appIos": "4,8 / 5"
        },
        "quellen": {
          "filialen": {"url": "https://www.zkb.ch/de/private/kontaktmoeglichkeiten.html", "stand": "25.12.2026", "hinweis": "Zürcher Kantonalbank, gelesen am 25.12.2026: „Finden Sie den nächsten Geldautomat oder eine Filiale in Ihrer Nähe. | Besuchen Sie uns in einer Filiale in Ihrer Nähe“"},
          "zinsfreiAbStart": {
                    "url": "https://www.zkb.ch/de/private/konten-karten/privatkonten/privatkonto.html",
                    "stand": "30.11.2026",
                    "hinweis": "ZKB, Zinsen und Preise für Privatkunden (zkb.ch, gelesen 30.11.2026), ZKB Privatkonto: „Zinssatz Zinsstufe 0,000% unbeschränkt“ (Zinsstufe seit 16.02.2015 unverändert). Preisübersicht ab 16.11.2026: Zinssätze „gemäss Zinsblatt «Unsere Zinssätze für Privatkunden»“."
          },
          "karteOhneKredit": {
                    "url": "https://www.zkb.ch/de/private/konten-karten/privatkonten/privatkonto.html",
                    "stand": "30.11.2026",
                    "hinweis": "ZKB, Privatkonto CHF, Zusatzleistungen: „Kostenlose Kontokarte sowie weitere gebührenpflichtige Karten der Zürcher Kantonalbank (ZKB Visa Debit Card, Kreditkarten)“. Die Bank nennt die Karte Visa Debit Card."
          },
          "kontofuehrung": {
                    "url": "https://www.zkb.ch/media/zkb/dokumente/legal/preisuebersichten/preisuebersicht-konditionen-privatkunden.pdf",
                    "stand": "30.11.2026",
                    "hinweis": "ZKB, Preisübersicht und Konditionen für Privatkunden, „Ab 16. November 2026“, Privatkonto: „Bis zu 3 ZKB Privatkonten kostenlos“, „Jedes weitere ZKB Privatkonto: CHF 1.– / Monat“."
          },
          "debitkarte": {
                    "url": "https://www.zkb.ch/media/zkb/dokumente/legal/preisuebersichten/preisuebersicht-konditionen-privatkunden.pdf",
                    "stand": "30.11.2026",
                    "hinweis": "ZKB, Preisübersicht ab 16.11.2026, ZKB Visa Debit Card, Monatsgebühr: „Bis zu 2 ZKB Visa Debit Cards kostenlos, wahlweise als virtuelle oder physische Karte“; „Bezahlen in CHF in der Schweiz kostenlos“."
          },
          "applePay": {
                    "url": "https://www.zkb.ch/de/private/digitales-banking/mobile-banking/mobiles-bezahlen.html",
                    "stand": "30.11.2026",
                    "hinweis": "ZKB, Mobiles Bezahlen: „Hinterlegen Sie Ihre Karte einfach in Ihrer digitalen Wallet wie Apple Pay, Google Pay oder Samsung Pay“ und „Das Einrichten von Apple Pay ist mit der ZKB Visa Debit Card und allen Kreditkarten möglich.“"
          },
          "appIos": {
                    "url": "https://apps.apple.com/ch/app/zkb-mobile-banking/id428937855",
                    "stand": "30.11.2026",
                    "hinweis": "App Store Schweiz, App „ZKB Mobile Banking“ (Zuercher Kantonalbank), Bewertung 4,76 von 5 aus 120.932 Bewertungen, abgerufen am 30.11.2026 über die öffentliche iTunes-Suche von Apple (country=ch)."
          },
          "keinDispoAbStart": {
                    "url": "https://www.zkb.ch/de/private/zinsen-preise.html",
                    "stand": "30.11.2026",
                    "hinweis": "ZKB, Zinsen und Preise für Privatkunden (gelesen 30.11.2026): „Bei kurzfristigen Kontoüberziehungen wird ein Sollzins verrechnet, der sich nach dem Markt richtet.“ Grün (Elias VG20-01, 01.12.2026, und DR33-02, 22.12.2026; LG3e): Ab Start wird kein Rahmen eingeräumt, ein Dispo nur auf Antrag oder ein Zins für ein ungeplantes Minus allein macht nicht gelb, wie bei Trade Republic."
          },
          "abhebungen": {
                    "url": "https://www.zkb.ch/de/private/konten-karten/debit-kreditkarten/visa-debit-card.html",
                    "stand": "24.12.2026",
                    "hinweis": "Bank, gelesen am 24.12.2026: Bargeldbezug in Schweizer Franken (CHF) in der Schweiz: an Geldautomaten aller Kantonalbanken: kostenlos; an Geldautomaten anderer Institute in der Schweiz: CHF 2.– pro Bezug"
          },
          "bargeldEinzahlen": {
                    "url": "https://www.zkb.ch/media/zkb/dokumente/legal/preisuebersichten/preisuebersicht-konditionen-privatkunden.pdf",
                    "stand": "30.11.2026",
                    "hinweis": "ZKB, Preisübersicht ab 16.11.2026, Privatkonto, Barverkehr: „Bareinzahlung: kostenlos“."
          },
          "auslandAbheben": {
                    "url": "https://www.zkb.ch/media/zkb/dokumente/legal/preisuebersichten/preisuebersicht-konditionen-privatkunden.pdf",
                    "stand": "30.11.2026",
                    "hinweis": "ZKB, Preisübersicht ab 16.11.2026: „Bargeldbezug im Ausland CHF 5.– pro Bezug“."
          },
          "auslandFremdAbheben": {
                    "url": "https://www.zkb.ch/media/zkb/dokumente/legal/preisuebersichten/preisuebersicht-konditionen-privatkunden.pdf",
                    "stand": "30.11.2026",
                    "hinweis": "ZKB, Preisübersicht ab 16.11.2026: „Bargeldbezug im Ausland CHF 5.– pro Bezug“."
          },
          "auslandFremdZahlen": {
                    "url": "https://www.zkb.ch/media/zkb/dokumente/legal/preisuebersichten/preisuebersicht-konditionen-privatkunden.pdf",
                    "stand": "30.11.2026",
                    "hinweis": "ZKB, Preisübersicht ab 16.11.2026, Visa Debit Card: „1,25% vom Transaktionsbetrag, maximal CHF 1.50 pro Transaktion“."
          },
          "sepaKostenlos": {
                    "url": "https://www.zkb.ch/media/zkb/dokumente/legal/preisuebersichten/preisuebersicht-konditionen-privatkunden.pdf",
                    "stand": "30.11.2026",
                    "hinweis": "ZKB, Preisübersicht ab 16.11.2026, Zahlungsausgang, Auftragserteilung elektronisch: Einzelzahlungen „SEPA-Zahlungen in EUR kostenlos“."
          },
          "kundenservice": {
                    "url": "https://www.zkb.ch/de/private/kontaktmoeglichkeiten.html",
                    "stand": "24.12.2026",
                    "hinweis": "Bank, gelesen am 24.12.2026: eBanking Support: Hilfe, Beratungen und Verträge aus dem Inland 0844 840 140; Servicezeiten Montag bis Freitag: 8.00 bis 22.00 Uhr, Samstag bis Sonntag: 9.00 bis 18.00 Uhr. 'Nehmen Sie schnell und einfach Kontakt via Online-Formular mit uns auf.'"
          }
        },
        "finanzPunkte": {
          "kontofuehrung": 15,
          "bankkarte": 10,
          "girocard": 0,
          "debitkarte": 5,
          "abheben": 4,
          "einzahlen": 1,
          "mobilesBezahlen": 4,
          "sepa": 4,
          "support": 4,
          "kontowechsel": 2,
          "app": 6,
          "ident": 2,
          "ohneBedingung": 4,
          "ausland": 3.5,
          "abzug": 0
        }
      },
      {
        "id": "bekb-privatkonto-ch",
        "name": "Berner Kantonalbank",
        "produkt": "Privatkonto",
        "domain": "bekb.ch",
        "haus": "bekb",
        "werte": {
          "zinsfreiAbStart": "gut",
          "keinDispoAbStart": "gut",
          "karteOhneKredit": "gut",
          "kontofuehrung": "30 CHF im Jahr (2,50 CHF im Monat)",
          "debitkarte": "Debit Mastercard, 50 CHF im Jahr",
          "applePay": true,
          "abhebungen": "gratis an Bancomaten von Kantonalbanken in CHF",
          "bargeldEinzahlen": null,
          "auslandAbheben": null,
          "auslandFremdAbheben": null,
          "auslandFremdZahlen": null,
          "sepaKostenlos": true,
          "kundenservice": null,
          "filialen": null,
          "appIos": "4,7 / 5"
        },
        "quellen": {
          "zinsfreiAbStart": {
            "url": "https://www.bekb.ch/services/zinsen-und-boerseninformationen/zinssaetze",
            "stand": "30.11.2026",
            "hinweis": "BEKB, Zinssätze, Zahlungskonten für Privatkunden: „Privatkonto Zinssatz Gültig bis Unverzinst Unbeschränkt Änderungen bleiben vorbehalten.“"
          },
          "keinDispoAbStart": {
            "url": "https://www.bekb.ch/privatkunden/konten-und-karten/zahlungskonten/privatkonto",
            "stand": "30.11.2026",
            "hinweis": "BEKB, Privatkonto: „Kreditmöglichkeiten Nicht vorgesehen, Kontoüberziehungszinssatz 9%“. Der Überziehungszinssatz steht als Preisposition, ein Minus wird nicht ausgeschlossen. Grün (Elias VG20-01, 01.12.2026, und DR33-02, 22.12.2026; LG3e): Ab Start wird kein Rahmen eingeräumt, ein Dispo nur auf Antrag oder ein Zins für ein ungeplantes Minus allein macht nicht gelb, wie bei Trade Republic."
          },
          "karteOhneKredit": {
            "url": "https://www.bekb.ch/de/privatkunden/konten-und-karten/bankkarten-und-kreditkarten/debit-mastercard",
            "stand": "30.11.2026",
            "hinweis": "BEKB, Debit Mastercard: „Sämtliche Zahlungen und Bargeldbezüge werden direkt von Ihrem BEKB-Konto abgebucht.“ Die Karte heißt Debit Mastercard. Privatkonto-Seite: „Das Privatkonto kann bei Bedarf mit weiteren Dienstleistungen wie Debit- und Kreditkarten oder Sparkonten ergänzt werden.“"
          },
          "kontofuehrung": {
            "url": "https://www.bekb.ch/privatkunden/konten-und-karten/zahlungskonten/privatkonto",
            "stand": "30.11.2026",
            "hinweis": "BEKB, Privatkonto: „Kontoführung CHF 30.–/Jahr“, „Kontoeröffnung/-saldierung Kostenlos“."
          },
          "debitkarte": {
            "url": "https://www.bekb.ch/privatkunden/konten-und-karten/zahlungskonten/privatkonto",
            "stand": "30.11.2026",
            "hinweis": "BEKB, Privatkonto, Karten: „Debit Mastercard CHF 50.–/Jahr“."
          },
          "applePay": {
            "url": "https://www.bekb.ch/de/privatkunden/e-banking-apps/mobiles-banking/apple-pay",
            "stand": "30.11.2026",
            "hinweis": "BEKB, Apple Pay: „Fügen Sie Ihre Karte zu Apple Pay hinzu.“ und „Unsere Debit Mastercard“. Google Pay ist auf der BEKB-Seite nicht genannt."
          },
          "abhebungen": {
            "url": "https://www.bekb.ch/de/privatkunden/konten-und-karten/bankkarten-und-kreditkarten/debit-mastercard",
            "stand": "30.11.2026",
            "hinweis": "BEKB, Debit Mastercard, Bargeldbezug an Bancomaten, Inland in CHF: „bei einer Kantonalbank kostenlos“, „übrige Banken CHF 2.–/Bezug“."
          },
          "sepaKostenlos": {
            "url": "https://www.bekb.ch/privatkunden/konten-und-karten/zahlungskonten/privatkonto",
            "stand": "30.11.2026",
            "hinweis": "BEKB, Privatkonto, Zahlungen: „Inland in CHF E-Banking: kostenlos“, „Dauerauftrag: kostenlos“; SEPA-Zahlungen im E-Banking „kostenlos oder gemäss Preisübersicht“."
          },
          "appIos": {
            "url": "https://apps.apple.com/ch/app/bekb-app-mobile-banking/id1055344866",
            "stand": "30.11.2026",
            "hinweis": "App Store Schweiz, App „BEKB App – Mobile Banking“ (BEKB | BCBE), Bewertung 4,73 von 5 aus 27.664 Bewertungen, abgerufen am 30.11.2026 über die öffentliche iTunes-Suche von Apple (country=ch)."
          }
        },
        "finanzPunkte": {
          "kontofuehrung": 5,
          "bankkarte": 0,
          "girocard": 0,
          "debitkarte": 0,
          "abheben": 2.5,
          "einzahlen": 0,
          "mobilesBezahlen": 4,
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
        "id": "lukb-privatkonto-ch",
        "name": "Luzerner Kantonalbank",
        "produkt": "Privatkonto",
        "domain": "lukb.ch",
        "haus": "lukb",
        "werte": {
          "zinsfreiAbStart": "gut",
          "keinDispoAbStart": "gut",
          "karteOhneKredit": "gut",
          "kontofuehrung": "3 CHF im Monat (ab 26 Jahren)",
          "debitkarte": "Visa Debit",
          "applePay": true,
          "abhebungen": "gratis an LUKB-Automaten und Automaten der Kantonalbanken in CHF",
          "bargeldEinzahlen": "kostenlos an LUKB-Automaten und am Schalter",
          "auslandAbheben": "5 CHF je Bezug",
          "auslandFremdAbheben": "5 CHF je Bezug",
          "auslandFremdZahlen": "0 CHF",
          "sepaKostenlos": true,
          "kundenservice": "Telefon",
          "filialen": true,
          "appIos": "4,7 / 5"
        },
        "quellen": {
          "abhebungen": {"url": "https://www.lukb.ch/private/zahlen-sparen/visa-debitkarten/visa-debit-classic", "stand": "25.12.2026", "hinweis": "Luzerner Kantonalbank, gelesen am 25.12.2026: „Bargeldbezug in CHF ab CHF-Konto an LUKB-Geldautomaten und anderer Kantonalbanken Kostenlos / Bargeldbezug in CHF ab CHF-Konto an Geldautomaten anderer Institute CHF 2.00“ Kein Monatslimit genannt. Preisliste: https://www.lukb.ch/.dam/7c03a81d-8b3a-4c39-95ab-406a118652f0/LUKB-Dienstleistungspreise-Privatkunden.pdf"},
          "bargeldEinzahlen": {"url": "https://www.lukb.ch/.dam/7c03a81d-8b3a-4c39-95ab-406a118652f0/LUKB-Dienstleistungspreise-Privatkunden.pdf", "stand": "25.12.2026", "hinweis": "Luzerner Kantonalbank, gelesen am 25.12.2026: „Bargeldeinzahlung an LUKB-Geldautomaten Noten / Münzen in CHF auf CHF-Konto kostenlos ... Ein- und Auszahlung in CHF auf CHF-Konto kostenlos“ Dienstleistungspreise Privatkunden Stand 10.2026, Seiten 8 und 9 (Bargeldverkehr am Bankschalter: CHF 10.00 für Kunden anderer Kantonalbanken). 23 Standorte, Automaten nur in Zentralschweiz."},
          "auslandAbheben": {"url": "https://www.lukb.ch/private/zahlen-sparen/visa-debitkarten/visa-debit-classic", "stand": "25.12.2026", "hinweis": "Luzerner Kantonalbank, gelesen am 25.12.2026: „Bargeldbezug im Ausland CHF 5.00 / Bei Einkäufen und Bargeldbezügen im Ausland gilt der Devisenkurs am Tag/Vortag der Buchung.“ Dienstleistungspreise Seite 8: Bargeldbezug in EUR ab CHF-Konto an LUKB-Geldautomaten kostenlos, an anderen Instituten CHF 5.00. Zzgl. allfälliger Gebühren des Automatenbetreibers."},
          "auslandFremdAbheben": {"url": "https://www.lukb.ch/private/zahlen-sparen/visa-debitkarten/visa-debit-classic", "stand": "25.12.2026", "hinweis": "Luzerner Kantonalbank, gelesen am 25.12.2026: „Bargeldbezug im Ausland CHF 5.00 / ... gilt der Devisenkurs am Tag/Vortag der Buchung.“ Gleiche Zeile für alle Währungen."},
          "auslandFremdZahlen": {"url": "https://www.lukb.ch/private/zahlen-sparen/visa-debitkarten/visa-debit-classic", "stand": "25.12.2026", "hinweis": "Luzerner Kantonalbank, gelesen am 25.12.2026: „Einkauf in der Schweiz und im Ausland Kostenlos / ... gilt der Devisenkurs am Tag/Vortag der Buchung.“ Die 1,75 % Bearbeitungsgebühr in der Preisliste gehört zu den Kreditkarten, nicht zur Visa Debit (Seite 8, rechte Tabelle). Gratis true, weil keine Gebühr und kein Zuschlag genannt, der Kurs ist der Visa-Devisenkurs."},
          "sepaKostenlos": {"url": "https://www.lukb.ch/.dam/7c03a81d-8b3a-4c39-95ab-406a118652f0/LUKB-Dienstleistungspreise-Privatkunden.pdf", "stand": "25.12.2026", "hinweis": "Luzerner Kantonalbank, gelesen am 25.12.2026: „Zahlungsausgang Inland CHF, Auftrag via E-Banking/App kostenlos“ Dienstleistungspreise Seite 6 (Spalte Privatkonto CHF/EUR/FW): Dauerauftrag ausführen und Dauerauftrag einrichten via E-Banking/App kostenlos; Einzahlungsschein (Papier) CHF 2.00; Vergütungsauftrag (Papier) CHF 20.00."},
          "filialen": {"url": "https://www.lukb.ch/ueber-uns/kontakt/standorte", "stand": "25.12.2026", "hinweis": "Luzerner Kantonalbank, gelesen am 25.12.2026: „Geschäftsstellen & Bancomaten: Unsere 23 Standorte sowie alle Bancomaten“"},
          "zinsfreiAbStart": {
            "url": "https://www.lukb.ch/.dam/c1efa61d-26cb-4e7d-9055-710245fc51dc/LUKB-Zinssaetze-im-Ueberblick-passiv.pdf",
            "stand": "30.11.2026",
            "hinweis": "LUKB, Zinssätze im Überblick, „Konten zum Zahlen (gültig ab 1. Juli 2025)“: „Privat- und Geschäftskonto CHF 0.000 %“. Produktübersicht (Stand 01.12.2024): „Privatkonto CHF: 0.000 %“ und „Die Zinssätze können von der LUKB jederzeit angepasst werden.“"
          },
          "karteOhneKredit": {
            "url": "https://www.lukb.ch/.dam/44c758a3-2f4f-4f93-bfd5-485575f5b452/LUKB-Privatkonto-Produktuebersicht.pdf",
            "stand": "30.11.2026",
            "hinweis": "LUKB, Privatkonto Produktübersicht, Ergänzende Produkte: „Visa-Debitkarte CHF/EUR“, getrennt von „Kreditkarte CHF/EUR/USD“."
          },
          "kontofuehrung": {
            "url": "https://www.lukb.ch/.dam/44c758a3-2f4f-4f93-bfd5-485575f5b452/LUKB-Privatkonto-Produktuebersicht.pdf",
            "stand": "30.11.2026",
            "hinweis": "LUKB, Privatkonto Produktübersicht (Stand 01.12.2024): „Privatpersonen (Privatkonto CHF ab 26 Jahren)“, „Kontoführung: CHF 3.00 pro Monat“, „CHF 2.00 pro Monat bei einem durchschnittlichen monatlichen Gesamtvermögen ab CHF 10'000.00“, „kostenlos für Kunden mit: einer LUKB-Hypothek …“."
          },
          "debitkarte": {
            "url": "https://www.lukb.ch/.dam/44c758a3-2f4f-4f93-bfd5-485575f5b452/LUKB-Privatkonto-Produktuebersicht.pdf",
            "stand": "30.11.2026",
            "hinweis": "LUKB, Privatkonto Produktübersicht: „Visa-Debitkarte CHF/EUR“ als ergänzendes Produkt. Der Preis steht im Dokument nicht."
          },
          "applePay": {
            "url": "https://www.lukb.ch/private/zahlen-sparen/mobile-payment",
            "stand": "30.11.2026",
            "hinweis": "LUKB, Mobile Payment: „Verwenden Sie Apple Pay mit unseren Visa Debit- und Kreditkarten.“ und „Verwenden Sie Google Pay mit unseren Visa Debit- und Kreditkarten.“"
          },
          "kundenservice": {
            "url": "https://www.lukb.ch/.dam/44c758a3-2f4f-4f93-bfd5-485575f5b452/LUKB-Privatkonto-Produktuebersicht.pdf",
            "stand": "30.11.2026",
            "hinweis": "LUKB, Produktübersicht, Fußzeile: „Beratungscenter: Tel. +41 (0) 844 822 811“."
          },
          "appIos": {
            "url": "https://apps.apple.com/ch/app/lukb-e-banking/id1263856292",
            "stand": "30.11.2026",
            "hinweis": "App Store Schweiz, App „LUKB E-Banking“ (Luzerner Kantonalbank AG), Bewertung 4,75 von 5 aus 7.462 Bewertungen, abgerufen am 30.11.2026 über die öffentliche iTunes-Suche von Apple (country=ch)."
          },
          "keinDispoAbStart": {
            "url": "https://www.lukb.ch/.dam/c1efa61d-26cb-4e7d-9055-710245fc51dc/LUKB-Zinssaetze-im-Ueberblick-passiv.pdf",
            "stand": "30.11.2026",
            "hinweis": "LUKB, Zinssätze im Überblick (gelesen 30.11.2026): „Allgemeiner Überzugszinssatz für Konten in CHF 9.750 %“. Grün (Elias VG20-01, 01.12.2026, und DR33-02, 22.12.2026; LG3e): Ab Start wird kein Rahmen eingeräumt, ein Dispo nur auf Antrag oder ein Zins für ein ungeplantes Minus allein macht nicht gelb, wie bei Trade Republic."
          }
        },
        "finanzPunkte": {
          "kontofuehrung": 5,
          "bankkarte": 0,
          "girocard": 0,
          "debitkarte": 0,
          "abheben": 4,
          "einzahlen": 1,
          "mobilesBezahlen": 4,
          "sepa": 4,
          "support": 4,
          "kontowechsel": 0,
          "app": 6,
          "ident": 0,
          "ohneBedingung": 0,
          "ausland": 14,
          "abzug": 0
        }
      },
      {
        "id": "sgkb-privatkonto-ch",
        "name": "St. Galler Kantonalbank",
        "produkt": "Privatkonto",
        "domain": "sgkb.ch",
        "haus": "sgkb",
        "werte": {
          "zinsfreiAbStart": "gut",
          "keinDispoAbStart": "gut",
          "karteOhneKredit": "gut",
          "kontofuehrung": "0 CHF",
          "debitkarte": "Debitkarte, 50 CHF im Jahr",
          "applePay": true,
          "abhebungen": "unbegrenzt gratis an Kantonalbank-Bancomaten in CHF",
          "bargeldEinzahlen": "kostenlos in CHF",
          "auslandAbheben": "5 CHF je Bezug",
          "auslandFremdAbheben": "5 CHF je Bezug",
          "auslandFremdZahlen": "1,25 %, höchstens 1,50 CHF",
          "sepaKostenlos": true,
          "kundenservice": "Telefon",
          "filialen": true,
          "appIos": "4,6 / 5"
        },
        "quellen": {
          "filialen": {"url": "https://www.sgkb.ch/de/ueber-uns/kontakt/niederlassungen", "stand": "25.12.2026", "hinweis": "St. Galler Kantonalbank, gelesen am 25.12.2026: „Finden Sie die Niederlassungen der SGKB in Ihrer Nähe“ Seite 'Niederlassungen' mit Telefon 'Unser Beratungszentrum ... 0844 811 811'; Anzahl der Standorte steht im Seitentext nicht."},
          "keinDispoAbStart": {
                    "url": "https://www.sgkb.ch/.dam/4ac8c467-63d1-438a-8c21-972c64fa81b4/Debit_Mastercard_Bedingungen_2023.pdf",
                    "stand": "16.12.2026",
                    "hinweis": "SGKB, Bedingungen Debit Mastercard („Version 2024“), Ziff. 7 Deckungspflicht: „Die Debit Mastercard darf nur verwendet werden, wenn auf dem Konto die erforderliche Deckung (Guthaben oder zugesprochene Kreditlimite) vorhanden ist.“ Ziff. 8: „Trotz der Überprüfung des aktuellen Kontosaldos zum Zeitpunkt der Zahlung kann es je nach Wechselkurs bei der definitiven Buchung dazu führen, dass der Kontosaldo ins Minus fällt. Ebenso kann bei einer Sammelbuchung der resultierende Gesamtbetrag den Kontosaldo im Zeitpunkt der Buchung des Gesamtbetrags übersteigen, sodass auf dem Konto ein Minussaldo resultiert.“ Kein Rahmen bei Eröffnung belegt. Grün (Elias VG20-01, 01.12.2026, und DR33-02, 22.12.2026; LG3e): Ab Start wird kein Rahmen eingeräumt, ein Dispo nur auf Antrag oder ein Zins für ein ungeplantes Minus allein macht nicht gelb, wie bei Trade Republic."
          },
          "zinsfreiAbStart": {
                    "url": "https://www.sgkb.ch/.dam/3fbaecf1-9e90-4be5-8c3a-9671a5cbdf26/sgkb-factsheet-privatkonto.pdf",
                    "stand": "30.11.2026",
                    "hinweis": "SGKB, Factsheet Privatkonto, „Stand: November 2025 | Änderungen vorbehalten“: „Zinssatz 0.000 % p.a.“."
          },
          "karteOhneKredit": {
                    "url": "https://www.sgkb.ch/.dam/4c4dedd0-3ce2-420b-bb95-700e1257b7b7/preise-sgkb-konten-karten-geldverkehr-finanzieren.pdf",
                    "stand": "30.11.2026",
                    "hinweis": "SGKB, Die Dienstleistungen und Preise für Bankgeschäfte, gültig ab 01. Juli 2026, Abschnitt „Debitkarten“: „Preisübersicht Debitkarten“, „Debitkarte … Jahresgebühr pro Karte CHF 50.–“, getrennt von „Kreditkarten“. Factsheet Privatkonto: „Konto für Debit- und Kreditkarten sowie TWINT“."
          },
          "kontofuehrung": {
                    "url": "https://www.sgkb.ch/.dam/4c4dedd0-3ce2-420b-bb95-700e1257b7b7/preise-sgkb-konten-karten-geldverkehr-finanzieren.pdf",
                    "stand": "30.11.2026",
                    "hinweis": "SGKB, Preise, gültig ab 01. Juli 2026, Konten zum Zahlen: „Privatkonto – Kostenlos“. Factsheet: „Kontoführung kostenlos“."
          },
          "debitkarte": {
                    "url": "https://www.sgkb.ch/.dam/4c4dedd0-3ce2-420b-bb95-700e1257b7b7/preise-sgkb-konten-karten-geldverkehr-finanzieren.pdf",
                    "stand": "30.11.2026",
                    "hinweis": "SGKB, Preise, gültig ab 01. Juli 2026, Debitkarten: „Jahresgebühr pro Karte CHF 50.–“ (Debitkarte Stu/You: kostenlos)."
          },
          "applePay": {
                    "url": "https://www.sgkb.ch/de/privatkunden/mobiles-bezahlen",
                    "stand": "30.11.2026",
                    "hinweis": "SGKB, Mobiles Bezahlen, Weitere Produkte für bargeldloses Bezahlen: Apple Pay mit „Visa Debit ✓“ und Google Pay mit „Visa Debit ✓“."
          },
          "abhebungen": {
                    "url": "https://www.sgkb.ch/.dam/4c4dedd0-3ce2-420b-bb95-700e1257b7b7/preise-sgkb-konten-karten-geldverkehr-finanzieren.pdf",
                    "stand": "24.12.2026",
                    "hinweis": "Bank, gelesen am 24.12.2026: CHF-Bezüge an Kantonalbank-Bancomaten Kostenlos // CHF-Bezüge an Fremd-Bancomaten CHF 2.–"
          },
          "bargeldEinzahlen": {
                    "url": "https://www.sgkb.ch/.dam/4c4dedd0-3ce2-420b-bb95-700e1257b7b7/preise-sgkb-konten-karten-geldverkehr-finanzieren.pdf",
                    "stand": "30.11.2026",
                    "hinweis": "SGKB, Preise, Debitkarten, Bargeldeinzahlungen: „CHF Kostenlos“, „EUR auf CHF-Konto Kostenlos“."
          },
          "auslandAbheben": {
                    "url": "https://www.sgkb.ch/.dam/4c4dedd0-3ce2-420b-bb95-700e1257b7b7/preise-sgkb-konten-karten-geldverkehr-finanzieren.pdf",
                    "stand": "30.11.2026",
                    "hinweis": "SGKB, Preise, Debitkarten, Bargeldbezüge im Ausland: „Bancomaten im Ausland CHF 5.–“."
          },
          "auslandFremdAbheben": {
                    "url": "https://www.sgkb.ch/.dam/4c4dedd0-3ce2-420b-bb95-700e1257b7b7/preise-sgkb-konten-karten-geldverkehr-finanzieren.pdf",
                    "stand": "30.11.2026",
                    "hinweis": "SGKB, Preise, Debitkarten, Bargeldbezüge im Ausland: „Bancomaten im Ausland CHF 5.–“."
          },
          "auslandFremdZahlen": {
                    "url": "https://www.sgkb.ch/.dam/4c4dedd0-3ce2-420b-bb95-700e1257b7b7/preise-sgkb-konten-karten-geldverkehr-finanzieren.pdf",
                    "stand": "30.11.2026",
                    "hinweis": "SGKB, Preise, Debitkarten, Einkäufe vor Ort: „im Ausland 1.25 %, max. CHF 1.50“."
          },
          "sepaKostenlos": {
                    "url": "https://www.sgkb.ch/.dam/4c4dedd0-3ce2-420b-bb95-700e1257b7b7/preise-sgkb-konten-karten-geldverkehr-finanzieren.pdf",
                    "stand": "30.11.2026",
                    "hinweis": "SGKB, Preise, Zahlungsverkehr: „Via E-Banking / eBill Kostenlos“, „Dauerauftrag via E-Banking Kostenlos“."
          },
          "kundenservice": {
                    "url": "https://www.sgkb.ch/.dam/3fbaecf1-9e90-4be5-8c3a-9671a5cbdf26/sgkb-factsheet-privatkonto.pdf",
                    "stand": "30.11.2026",
                    "hinweis": "SGKB, Factsheet Privatkonto: „Haben Sie Fragen? … 0844 811 811“."
          },
          "appIos": {
                    "url": "https://apps.apple.com/ch/app/sgkb-ihre-finanzbegleiterin/id417699737",
                    "stand": "30.11.2026",
                    "hinweis": "App Store Schweiz, App „SGKB – Ihre Finanzbegleiterin“ (St.Galler Kantonalbank AG), Bewertung 4,57 von 5 aus 11.676 Bewertungen, abgerufen am 30.11.2026 über die öffentliche iTunes-Suche von Apple (country=ch)."
          }
        },
        "finanzPunkte": {
          "kontofuehrung": 15,
          "bankkarte": 0,
          "girocard": 0,
          "debitkarte": 0,
          "abheben": 4,
          "einzahlen": 1,
          "mobilesBezahlen": 4,
          "sepa": 4,
          "support": 4,
          "kontowechsel": 0,
          "app": 6,
          "ident": 2,
          "ohneBedingung": 4,
          "ausland": 3.5,
          "abzug": 0
        }
      },
      {
        "id": "bcv-privatkonto-ch",
        "name": "Banque Cantonale Vaudoise",
        "produkt": "Privatkonto (Formule Directe)",
        "domain": "bcv.ch",
        "haus": "bcv",
        "werte": {
          "zinsfreiAbStart": "gut",
          "keinDispoAbStart": "gut",
          "karteOhneKredit": "gut",
          "kontofuehrung": "3,50 CHF im Monat",
          "debitkarte": "Visa Debit, im Monatspreis enthalten",
          "applePay": true,
          "abhebungen": "gratis an Bancomaten der BCV und anderer Kantonalbanken",
          "bargeldEinzahlen": "kostenlos am Schalter",
          "auslandAbheben": "5 CHF und 0,5 % je Bezug",
          "auslandFremdAbheben": "5 CHF und 0,5 % je Bezug",
          "auslandFremdZahlen": "2 CHF je Zahlung im Geschäft, 1 CHF online",
          "sepaKostenlos": true,
          "kundenservice": "Telefon, Chat, E-Mail",
          "filialen": true,
          "appIos": "4,6 / 5"
        },
        "quellen": {
          "applePay": {"url": "https://www.bcv.ch/en/home/personal-banking/products/e-banking/apple-pay.html", "stand": "25.12.2026", "hinweis": "Banque Cantonale Vaudoise, gelesen am 25.12.2026: „Apple Pay is an easy, secure and private way to purchase in-store, online or in apps. Now you can use your BCV Visa Debit card and your other BCV credit cards.“"},
          "bargeldEinzahlen": {"url": "https://www.bcv.ch/content/dam/bcv/brochure---flyer/42-558_Brochure-Tarifs-web.pdf", "stand": "25.12.2026", "hinweis": "Banque Cantonale Vaudoise, gelesen am 25.12.2026: „Versement en CHF: Offert“ Seite 15 'Opérations aux guichets: Versement en CHF Offert'. Retrait am Schalter in CHF: 'Selon conditions du compte. À défaut, CHF 5 par opération' (Directe: CHF 5 je Bezug). Einzahlung an Bancomaten/Versomat wurde im Tarif und auf https://www.bcv.ch/en/home/personal-banking/products/payment-cards/carte-visa-debit.html nicht gefunden."},
          "auslandAbheben": {"url": "https://www.bcv.ch/content/dam/bcv/brochure---flyer/42-558_Brochure-Tarifs-web.pdf", "stand": "25.12.2026", "hinweis": "Banque Cantonale Vaudoise, gelesen am 25.12.2026: „Retrait aux bancomats à l’étranger: CHF 5 +0,5% du montant (Conversion au cours BCV)“ Seite 12. In der Schweiz an fremden Automaten in EUR: CHF 5 je Bezug. Zzgl. Gebühren des Automatenbetreibers möglich (nicht im Tarif)."},
          "auslandFremdAbheben": {"url": "https://www.bcv.ch/content/dam/bcv/brochure---flyer/42-558_Brochure-Tarifs-web.pdf", "stand": "25.12.2026", "hinweis": "Banque Cantonale Vaudoise, gelesen am 25.12.2026: „Retrait aux bancomats à l’étranger: CHF 5 +0,5% du montant | 1 Conversion au cours BCV“ Gleiche Zeile für alle Währungen (Seite 12). Die 0,5 % sind eine Gebühr auf den Betrag, kein ausgewiesener Kurszuschlag."},
          "auslandFremdZahlen": {"url": "https://www.bcv.ch/content/dam/bcv/brochure---flyer/42-558_Brochure-Tarifs-web.pdf", "stand": "25.12.2026", "hinweis": "Banque Cantonale Vaudoise, gelesen am 25.12.2026: „Achat dans un commerce à l’étranger en monnaie étrangère: CHF 2 par opération | Achat en ligne sur un site étranger en monnaie étrangère: CHF 1 par opération | Conversion au cours BCV“ Seite 12. Visa Debit."},
          "sepaKostenlos": {"url": "https://www.bcv.ch/content/dam/bcv/brochure---flyer/42-558_Brochure-Tarifs-web.pdf", "stand": "25.12.2026", "hinweis": "Banque Cantonale Vaudoise, gelesen am 25.12.2026: „Trafic des paiements en Suisse en CHF | Paiement par BCV-net ou BCV Mobile: Ordre de paiement standard Offert | Ordre permanent Offert“ Seite 14. Am Schalter/Brief/Telefon CHF 30 je Auftrag; Papier-Einzahlungsschein (BCV-Top) CHF 1 je Bulletin, ausser laut Kontobedingungen."},
          "kundenservice": {"url": "https://www.bcv.ch/en/home/help-and-contact.html", "stand": "25.12.2026", "hinweis": "Banque Cantonale Vaudoise, gelesen am 25.12.2026: „Call us 0844 228 228. Our Customer Service Center is available Monday to Friday, from 7:30am to 7:30pm. | Chat now ... Our instant messaging chat service is available Monday to Friday from 8:30am to 5:30pm.“ Chat: Mensch oder Assistent nicht angegeben (die Seite spricht von 'advisors' im Callback und 'instant messaging chat service'). E-Mail/Nachricht: Abschnitt 'email' und 'secure messaging system' derselben Seite."},
          "filialen": {"url": "https://www.bcv.ch/en/home/personal-banking/products/our-banking-packs/direct-banking-pack2.html", "stand": "25.12.2026", "hinweis": "Banque Cantonale Vaudoise, gelesen am 25.12.2026: „The largest branch and ATM footprint in Vaud“ Ebenda 'Visit your nearest branch / Find a branch'."},
          "zinsfreiAbStart": {
            "url": "https://www.bcv.ch/content/dam/bcv/brochure---flyer/40-710-Affiche-Taux-Comptes-web.pdf",
            "stand": "30.11.2026",
            "hinweis": "BCV, Taux des comptes, „Dès le 1er mai 2026“: „Comptes privés … Formule Directe 0,00%“. Fußnote: „Les taux, conditions et prestations sont modifiables en tout temps et sans préavis.“"
          },
          "keinDispoAbStart": {
            "url": "https://www.bcv.ch/content/dam/bcv/brochure---flyer/40-710-Affiche-Taux-Comptes-web.pdf",
            "stand": "30.11.2026",
            "hinweis": "BCV, Taux des comptes, Fußnote: „Les dépassements autorisés par la Banque sont soumis à conditions et ils doivent faire l’objet d’un accord écrit particulier.“ (Übersetzung: Von der Bank bewilligte Überschreitungen unterliegen Bedingungen und brauchen eine besondere schriftliche Vereinbarung.) Dazu: „Tout découvert enregistré sur un compte de la gamme entraîne la perception d’un intérêt débiteur, calculé selon les taux du marché mais au maximum de 12%“. Bewilligte Überschreitungen und ein Sollzins stehen im Preisplan, ein Minus wird nicht ausgeschlossen. Grün (Elias VG20-01, 01.12.2026, und DR33-02, 22.12.2026; LG3e): Ab Start wird kein Rahmen eingeräumt, ein Dispo nur auf Antrag oder ein Zins für ein ungeplantes Minus allein macht nicht gelb, wie bei Trade Republic."
          },
          "karteOhneKredit": {
            "url": "https://www.bcv.ch/content/dam/bcv/brochure---flyer/42-558_Brochure-Tarifs-web.pdf",
            "stand": "30.11.2026",
            "hinweis": "BCV, Brochure Tarifs, „Valables dès le 1er juillet 2026“, Comptes privés, Formule Directe: „Cartes Visa Debit – Cotisation annuelle: Incluse dans le forfait“."
          },
          "kontofuehrung": {
            "url": "https://www.bcv.ch/content/dam/bcv/brochure---flyer/42-558_Brochure-Tarifs-web.pdf",
            "stand": "30.11.2026",
            "hinweis": "BCV, Brochure Tarifs, gültig ab 1. Juli 2026, Comptes privés Personnes individuelles, Formule Directe: „Forfait mensuel CHF 3,50“, „Offert dès CHF 10 000 d’avoirs globaux“, „6 premiers mois offerts“, „Salariés, particuliers et indépendants dès 30 ans“."
          },
          "debitkarte": {
            "url": "https://www.bcv.ch/content/dam/bcv/brochure---flyer/42-558_Brochure-Tarifs-web.pdf",
            "stand": "30.11.2026",
            "hinweis": "BCV, Brochure Tarifs, gültig ab 1. Juli 2026, Formule Directe: „Cartes Visa Debit – Cotisation annuelle: Incluse dans le forfait“, „Une carte par titulaire/mandataire, mais au maximum deux cartes par formule“."
          },
          "abhebungen": {
            "url": "https://www.bcv.ch/content/dam/bcv/brochure---flyer/42-558_Brochure-Tarifs-web.pdf",
            "stand": "30.11.2026",
            "hinweis": "BCV, Brochure Tarifs, Formule Directe: „Retrait CHF/EUR aux bancomats BCV et des banques cantonales: Inclus“; „Retrait CHF aux bancomats d’autres banques en Suisse: CHF 3 par retrait“."
          },
          "appIos": {
            "url": "https://apps.apple.com/ch/app/bcv/id483412167",
            "stand": "30.11.2026",
            "hinweis": "App Store Schweiz, App „BCV“ (Banque Cantonale Vaudoise), Bewertung 4,62 von 5 aus 62.427 Bewertungen, abgerufen am 30.11.2026 über die öffentliche iTunes-Suche von Apple (country=ch)."
          }
        },
        "finanzPunkte": {
          "kontofuehrung": 3,
          "bankkarte": 10,
          "girocard": 0,
          "debitkarte": 5,
          "abheben": 4,
          "einzahlen": 1,
          "mobilesBezahlen": 4,
          "sepa": 4,
          "support": 4,
          "kontowechsel": 0,
          "app": 6,
          "ident": 0,
          "ohneBedingung": 0,
          "ausland": 0,
          "abzug": 0
        }
      },
      {
        "id": "valiant-privatkonto-ch",
        "name": "Valiant",
        "produkt": "Privatkonto",
        "domain": "valiant.ch",
        "haus": "valiant",
        "werte": {
          "zinsfreiAbStart": "gut",
          "keinDispoAbStart": "gut",
          "karteOhneKredit": "gut",
          "kontofuehrung": "5 CHF im Monat (0 CHF im Lila Set), ab 28 Jahren gratis nur im Set",
          "debitkarte": "Debit Mastercard",
          "applePay": true,
          "abhebungen": "gratis bei Valiant und Entris-Banken (im Lila Set)",
          "bargeldEinzahlen": "an Valiant-Automaten möglich, Preis nicht genannt",
          "auslandAbheben": "5 CHF je Bezug",
          "auslandFremdAbheben": "5 CHF je Bezug",
          "auslandFremdZahlen": "0 CHF im Lila Set, sonst 1,5 %",
          "sepaKostenlos": true,
          "kundenservice": "Telefon, Chat, E-Mail",
          "filialen": true,
          "appIos": "4,6 / 5"
        },
        "quellen": {
          "applePay": {"url": "https://www.valiant.ch/en/privatkunden/zahlen-karten-debit-mastercard", "stand": "25.12.2026", "hinweis": "Valiant, gelesen am 25.12.2026: „Mobile Pay mit Apple Pay, Google Pay, Samsung Pay, SwatchPay! und den Sportuhren von Garmin und Fitbit“"},
          "abhebungen": {"url": "https://www.valiant.ch/documents/35003/44310/Preise+und+Dienstleistungen.pdf/fd48b6b7-d779-7a42-ebc2-19f46c6e1a7a?version=35.1&t=1795700517974&download=true", "stand": "25.12.2026", "hinweis": "Valiant, gelesen am 25.12.2026: „Bargeldbezug in der Schweiz • In CHF/EUR bei Valiant und allen Entris-Banken: gratis • In CHF bei allen anderen Banken: CHF/EUR 2.00 • In EUR bei allen anderen Banken: CHF/EUR 5.00“ Seite 8. Option Komfort (CHF 4.00 im Monat) macht Bezüge weltweit gebührenfrei, zählt hier nicht."},
          "bargeldEinzahlen": {"url": "https://www.valiant.ch/documents/35003/55564/Karten%C3%BCbersicht.pdf/19207070-06fa-3607-bffb-059e69dd64b4?t=1740407195456", "stand": "25.12.2026", "hinweis": "Valiant, gelesen am 25.12.2026: „rund um die Uhr an allen Valiant Bancomaten Geld einzahlen oder abheben (Valiant Karte)“ Kartenübersicht Stand 01.05.2026, Spalte 'Valiant Karte'. Für die Debit Mastercard steht die Einzahlung nicht eigens, Einzahlungspreise stehen in der Preisliste (Seite 7, 'Barverkehr') nicht; dort: 'Bezüge/Überträge am Schalter und mit QR-Code am Bancomat < CHF 2 000.00 CHF 5.00 pro Bezug'. Preisliste: https://www.valiant.ch/documents/35003/44310/Preise+und+Dienstleistungen.pdf/fd48b6b7-d779-7a42-ebc2-19f46c6e1a7a?version=35.1&t=1795700517974&download=true"},
          "auslandAbheben": {"url": "https://www.valiant.ch/documents/35003/44310/Preise+und+Dienstleistungen.pdf/fd48b6b7-d779-7a42-ebc2-19f46c6e1a7a?version=35.1&t=1795700517974&download=true", "stand": "25.12.2026", "hinweis": "Valiant, gelesen am 25.12.2026: „Bargeldbezug im Ausland: • CHF/EUR 5.00 pro Bezug • Gratis im Lila Set/Lila Set Young mit Option Komfort“ Seite 8. In der Schweiz an fremden Banken in EUR CHF/EUR 5.00."},
          "auslandFremdAbheben": {"url": "https://www.valiant.ch/documents/35003/44310/Preise+und+Dienstleistungen.pdf/fd48b6b7-d779-7a42-ebc2-19f46c6e1a7a?version=35.1&t=1795700517974&download=true", "stand": "25.12.2026", "hinweis": "Valiant, gelesen am 25.12.2026: „Bargeldbezug im Ausland: • CHF/EUR 5.00 pro Bezug“ Gleiche Zeile für alle Währungen."},
          "auslandFremdZahlen": {"url": "https://www.valiant.ch/documents/35003/44310/Preise+und+Dienstleistungen.pdf/fd48b6b7-d779-7a42-ebc2-19f46c6e1a7a?version=35.1&t=1795700517974&download=true", "stand": "25.12.2026", "hinweis": "Valiant, gelesen am 25.12.2026: „Bargeldlos bezahlen im Ausland: Belastung von 1,5% auf dem Buchungsbetrag ... Gratis im Lila Set/Lila Set Young“ Seite 8. Im Lila Set ('Einkäufe im Ausland und in ausländischen Online-Shops ohne Zusatzgebühren', Seite 3, ausgenommen Gebühren von Dritten) gratis; ohne Set 1,5 %. Gratis true gilt nur im Set; Der Wechselkurs ist nicht beziffert."},
          "sepaKostenlos": {"url": "https://www.valiant.ch/documents/35003/44310/Preise+und+Dienstleistungen.pdf/fd48b6b7-d779-7a42-ebc2-19f46c6e1a7a?version=35.1&t=1795700517974&download=true", "stand": "25.12.2026", "hinweis": "Valiant, gelesen am 25.12.2026: „Zahlungsverkehr E-Banking | Vergütung | In der Schweiz Gratis (Privatkonto) | Dauerauftrag In der Schweiz Gratis“ Seite 6. Papier: Blitz-Auftrag CHF 1.00, sonstige Aufträge CHF 15.00."},
          "kundenservice": {"url": "https://www.valiant.ch/hilfe", "stand": "25.12.2026", "hinweis": "Valiant, gelesen am 25.12.2026: „031 952 20 50 anrufen ... Geöffnet 24/7 ... Live-Support ... Chat öffnen“ Per WebFetch gelesen (die Seite lädt dynamisch, per curl nicht lesbar). Ob im Chat ein Mensch oder ein Assistent antwortet, steht nicht auf der Seite. E-Mail: https://www.valiant.ch/en/privatkunden/zahlen-bankenwechsel 'Kontaktieren Sie uns dazu per Telefon, E-Mail oder vereinbaren Sie einen Termin'."},
          "filialen": {"url": "https://www.valiant.ch/hilfe", "stand": "25.12.2026", "hinweis": "Valiant, gelesen am 25.12.2026: „Standorte & Öffnungszeiten ... Geschäftsstellen“ Link 'Standorte und Öffnungszeiten' auf der Hilfeseite; Bankwechsel-Seite: 'Konto einfach online eröffnen' oder Geschäftsstelle. Seite lädt dynamisch."},
          "keinDispoAbStart": {
            "url": "https://www.valiant.ch/zinssatz-barometer",
            "stand": "16.12.2026",
            "hinweis": "Valiant, Zinssatz-Barometer: „Der Sollzins beträgt 12% (Ausnahme Kontokorrent: 11% + ¼% Kommission pro Quartal). Änderungen der Bedingungen und Preise sind jederzeit möglich.“ Kein Rahmen bei Eröffnung belegt, Sollzins als Preisposition. Grün (Elias VG20-01, 01.12.2026, und DR33-02, 22.12.2026; LG3e): Ab Start wird kein Rahmen eingeräumt, ein Dispo nur auf Antrag oder ein Zins für ein ungeplantes Minus allein macht nicht gelb, wie bei Trade Republic."
          },
          "zinsfreiAbStart": {
            "url": "https://www.valiant.ch/en/privatkunden/zahlen-konten-privatkonto",
            "stand": "30.11.2026",
            "hinweis": "Valiant, Privatkonto, Zinsen: „Zinssatz von 0,000% bis CHF 25 000.00“, „Über CHF 25 000.00: 0,000%“, „Letzte Zinssatzänderung: 15 July 2026 – Änderungen vorbehalten.“"
          },
          "karteOhneKredit": {
            "url": "https://www.valiant.ch/en/privatkunden/zahlen-karten",
            "stand": "30.11.2026",
            "hinweis": "Valiant, Karten: „Debit Mastercard®: Möchten Sie rund um die Uhr bargeldlos zahlen oder Geld abheben? … Mit der Debit Mastercard bleiben Sie unabhängig und flexibel.“ Privatkonto-Seite: „Bargeldlos zahlen mit Debit Mastercard® und Kreditkarte oder TWINT“."
          },
          "kontofuehrung": {
            "url": "https://www.valiant.ch/en/privatkunden/zahlen-konten-privatkonto",
            "stand": "30.11.2026",
            "hinweis": "Valiant, Privatkonto, Konditionen: „Kostenlose Kontoführung im Lila Set ansonsten CHF 5.00/Monat“; „Zahlungskonto für alle Privatkundinnen und -kunden ab 28 Jahren jetzt gratis im Lila Set enthalten.“"
          },
          "debitkarte": {
            "url": "https://www.valiant.ch/en/privatkunden/zahlen-karten",
            "stand": "30.11.2026",
            "hinweis": "Valiant, Karten: „Debit Mastercard®“. Der Preis steht auf dieser Seite nicht."
          },
          "appIos": {
            "url": "https://apps.apple.com/ch/app/valiant/id1573392361",
            "stand": "30.11.2026",
            "hinweis": "App Store Schweiz, App „Valiant“ (Valiant Holding AG), Bewertung 4,56 von 5 aus 14.447 Bewertungen, abgerufen am 30.11.2026 über die öffentliche iTunes-Suche von Apple (country=ch)."
          }
        },
        "finanzPunkte": {
          "kontofuehrung": 3,
          "bankkarte": 0,
          "girocard": 0,
          "debitkarte": 0,
          "abheben": 4,
          "einzahlen": 0.5,
          "mobilesBezahlen": 4,
          "sepa": 4,
          "support": 4,
          "kontowechsel": 0,
          "app": 6,
          "ident": 0,
          "ohneBedingung": 0,
          "ausland": 14,
          "abzug": 0
        }
      },
      {
        "id": "bkb-privatkonto-ch",
        "name": "Basler Kantonalbank",
        "produkt": "Privatkonto",
        "domain": "bkb.ch",
        "haus": "bkb",
        "werte": {
          "zinsfreiAbStart": "gut",
          "keinDispoAbStart": "gut",
          "karteOhneKredit": "gut",
          "kontofuehrung": "0 CHF (ein Konto je Kundenbeziehung)",
          "debitkarte": "Visa Debit, 0 CHF (eine Karte je Kundenbeziehung)",
          "applePay": true,
          "abhebungen": "gratis an Bancomaten von Bank Cler und allen Kantonalbanken",
          "bargeldEinzahlen": "kostenlos an BKB-Automaten mit Einzahlfunktion",
          "auslandAbheben": "3,50 EUR je Bezug",
          "auslandFremdAbheben": "5 CHF je Bezug",
          "auslandFremdZahlen": "1,50 CHF je Zahlung",
          "sepaKostenlos": true,
          "kundenservice": "Telefon, E-Mail",
          "filialen": true,
          "appIos": "4,6 / 5"
        },
        "quellen": {
          "bargeldEinzahlen": {"url": "https://www.bkb.ch/de/privatkunden/konten-und-karten/konditionen-und-zinssaetze", "stand": "25.12.2026", "hinweis": "Basler Kantonalbank, gelesen am 25.12.2026: „Bargeldeinzahlungen pro Einzahlung an Bancomaten der BKB mit Einzahlfunktion: Einzahlung von CHF Noten: kostenlos ... Münzen: kostenlos bis CHF 500, danach 1%“ Bargeldeinzahlung mit QR-Code (am Schalter/Bancomat über QR) CHF 5 pro QR-Code. Registerkarte 'Diverse Dienstleistungen'."},
          "auslandAbheben": {"url": "https://www.bkb.ch/de/privatkunden/konten-und-karten/konditionen-und-zinssaetze", "stand": "25.12.2026", "hinweis": "Basler Kantonalbank, gelesen am 25.12.2026: „Bargeldbezug an Bancomaten im Ausland: Bezug von EUR: EUR 3.50* | * Umrechnung zum Tageskurs, sofern Transaktion nicht in Kartenwährung.“ Tabelle Gebühren Debitkarten (Visa Debit in CHF)."},
          "auslandFremdAbheben": {"url": "https://www.bkb.ch/de/privatkunden/konten-und-karten/konditionen-und-zinssaetze", "stand": "25.12.2026", "hinweis": "Basler Kantonalbank, gelesen am 25.12.2026: „Bezug von anderer Fremdwährung: CHF 5* | * Umrechnung zum Tageskurs, sofern Transaktion nicht in Kartenwährung.“ Tabelle Gebühren Debitkarten."},
          "auslandFremdZahlen": {"url": "https://www.bkb.ch/de/privatkunden/konten-und-karten/konditionen-und-zinssaetze", "stand": "25.12.2026", "hinweis": "Basler Kantonalbank, gelesen am 25.12.2026: „Einkäufe im Ausland: CHF 1.50 pro Transaktion | * Umrechnung zum Tageskurs, sofern Transaktion nicht in Kartenwährung.“ Tabelle Gebühren Debitkarten. Separat: 'Zahlung ins Ausland oder in Fremdwährung CHF 25 pro Monat' gilt für Überweisungen, nicht für Kartenzahlung, ausgenommen unter 25 Jahre/Hypothek/Depot."},
          "kundenservice": {"url": "https://www.bkb.ch/de/die-basler-kantonalbank/kontakt-services/hilfe-und-kontakt-kontaktieren", "stand": "25.12.2026", "hinweis": "Basler Kantonalbank, gelesen am 25.12.2026: „Wir sind gerne für Sie da von Mo – Fr: 08.00 – 18.00 Uhr ausser an Feiertagen. Unsere Beratungsnummern: 061 266 33 33 Beratungscenter ... Nachricht via Digital Banking senden ... Kontaktformular“ E-Mail: Kontaktformular und Nachricht im Digital Banking, keine E-Mail-Adresse genannt. Chat: auf https://www.bkb.ch/de/die-basler-kantonalbank/kontakt-services/hilfe-und-kontakt-kontaktieren und https://www.bkb.ch/de/privatkunden/konten-und-karten/privatkonten/privatkonto nicht gefunden."},
          "zinsfreiAbStart": {
            "url": "https://www.bkb.ch/de/privatkunden/konten-und-karten/konditionen-und-zinssaetze",
            "stand": "30.11.2026",
            "hinweis": "BKB, Konditionen und Zinssätze, Zahlen: „Privatkonto* 0,000 % Verzinsungslimite Keine“. Die Seite trägt kein Datum, die Bank schreibt: „Konditionenänderungen sind jederzeit möglich“."
          },
          "karteOhneKredit": {
            "url": "https://www.bkb.ch/de/privatkunden/konten-und-karten/privatkonten/privatkonto",
            "stand": "30.11.2026",
            "hinweis": "BKB, Privatkonto: „Mit dabei ist die gratis Visa Debit, mit der Sie im In- und Ausland bargeldlos und kontaktlos bezahlen.“ und „Visa Debit: 1 Visa Debit je Kundenbeziehung: kostenlose Jahresgebühr“."
          },
          "kontofuehrung": {
            "url": "https://www.bkb.ch/de/privatkunden/konten-und-karten/privatkonten/privatkonto",
            "stand": "30.11.2026",
            "hinweis": "BKB, Privatkonto: „Kostenlose Kontoführung bei einem Privatkonto“; „Kontoführung: 1 Konto je Kundenbeziehung kostenlos … Jedes weitere Konto CHF 1 pro Monat.“"
          },
          "debitkarte": {
            "url": "https://www.bkb.ch/de/privatkunden/konten-und-karten/privatkonten/privatkonto",
            "stand": "30.11.2026",
            "hinweis": "BKB, Privatkonto: „Eine kostenlose Visa Debit“; „1 Visa Debit je Kundenbeziehung: kostenlose Jahresgebühr. Jede weitere Karte: gebührenpflichtig“."
          },
          "applePay": {
            "url": "https://www.bkb.ch/de/digital-banking/mobile-payment",
            "stand": "30.11.2026",
            "hinweis": "BKB, Mobile Payment: „Apple Pay: Bezahlen Sie weltweit kontaktlos mit Ihren Apple-Geräten.“ „Google Pay™: Mit Google Pay können Sie an Millionen Orten schnell und einfach zahlen“."
          },
          "abhebungen": {
            "url": "https://www.bkb.ch/de/privatkunden/konten-und-karten/privatkonten/privatkonto",
            "stand": "30.11.2026",
            "hinweis": "BKB, Privatkonto, Bezüge an Geldautomaten in der Schweiz: „Kostenlose Bezüge an Bancomaten der Bank Cler und aller Kantonalbanken, an allen anderen Geldautomaten CHF 2“."
          },
          "sepaKostenlos": {
            "url": "https://www.bkb.ch/de/privatkunden/konten-und-karten/privatkonten/privatkonto",
            "stand": "30.11.2026",
            "hinweis": "BKB, Privatkonto: „Zahlungsaufträge Inland in CHF: Kostenlos per Digital Banking in CHF“; „Daueraufträge Inland in CHF: Alle Zahlungen kostenlos“."
          },
          "filialen": {
            "url": "https://www.bkb.ch/de/privatkunden/konten-und-karten/privatkonten/privatkonto",
            "stand": "30.11.2026",
            "hinweis": "BKB, Privatkonto, Seitenfuß: „Filialen und Bancomaten: Wir sind überall in Ihrer Nähe.“"
          },
          "appIos": {
            "url": "https://apps.apple.com/ch/app/bkb-digital-banking/id6445919680",
            "stand": "30.11.2026",
            "hinweis": "App Store Schweiz, App „BKB Digital Banking“ (Basler Kantonalbank), Bewertung 4,60 von 5 aus 5.361 Bewertungen, abgerufen am 30.11.2026 über die öffentliche iTunes-Suche von Apple (country=ch)."
          },
          "keinDispoAbStart": {
            "url": "https://www.bkb.ch/de/privatkunden/konten-und-karten/konditionen-und-zinssaetze",
            "stand": "30.11.2026",
            "hinweis": "BKB, Konditionen und Zinssätze (gelesen 30.11.2026): „Sollzins bei Überzügen auf CHF- und Euro-Konti: 12 % p.a.“ Grün (Elias VG20-01, 01.12.2026, und DR33-02, 22.12.2026; LG3e): Ab Start wird kein Rahmen eingeräumt, ein Dispo nur auf Antrag oder ein Zins für ein ungeplantes Minus allein macht nicht gelb, wie bei Trade Republic."
          }
        },
        "finanzPunkte": {
          "kontofuehrung": 15,
          "bankkarte": 10,
          "girocard": 0,
          "debitkarte": 5,
          "abheben": 4,
          "einzahlen": 1,
          "mobilesBezahlen": 4,
          "sepa": 4,
          "support": 4,
          "kontowechsel": 0,
          "app": 6,
          "ident": 0,
          "ohneBedingung": 4,
          "ausland": 3.5,
          "abzug": 0
        }
      },
      {
        "id": "blkb-privatkonto-ch",
        "name": "Basellandschaftliche Kantonalbank",
        "produkt": "Privatkonto",
        "domain": "blkb.ch",
        "haus": "blkb",
        "werte": {
          "zinsfreiAbStart": "gut",
          "keinDispoAbStart": "gut",
          "karteOhneKredit": "gut",
          "kontofuehrung": "5 CHF im Monat (0 CHF ab 10.000 CHF Vermögen, mit Hypothek oder bis 25 Jahre)",
          "debitkarte": "Visa Debit, 40 CHF im Jahr",
          "applePay": true,
          "abhebungen": "unbegrenzt gratis an Kantonalbank-Bancomaten in CHF",
          "bargeldEinzahlen": "kostenlos",
          "auslandAbheben": "5 CHF je Bezug",
          "auslandFremdAbheben": "5 CHF je Bezug",
          "auslandFremdZahlen": "0 CHF",
          "sepaKostenlos": true,
          "kundenservice": "Telefon",
          "filialen": true,
          "appIos": "4,6 / 5"
        },
        "quellen": {
          "filialen": {"url": "https://www.blkb.ch/kundencenter/kontakt/niederlassung-suchen", "stand": "25.12.2026", "hinweis": "Basellandschaftliche Kantonalbank, gelesen am 25.12.2026: „Niederlassungen und Bancomaten finden und anzeigen“ Seitentitel und Menüpunkt 'Niederlassung finden'; Hauptsitz Liestal wird laut Seite saniert."},
          "keinDispoAbStart": {
                    "url": "https://www.blkb.ch/zinssaetze",
                    "stand": "16.12.2026",
                    "hinweis": "BLKB, Konten: Zinsen, Sollzinsen: „Privatkonto & Sparkonto CHF 10.000%“, „Kontokorrent CHF 8.000% zzgl. Kreditkommission von 0.250% p. Q. auf dem höchsten Sollsaldo“. Kein Rahmen bei Eröffnung belegt. Grün (Elias VG20-01, 01.12.2026, und DR33-02, 22.12.2026; LG3e): Ab Start wird kein Rahmen eingeräumt, ein Dispo nur auf Antrag oder ein Zins für ein ungeplantes Minus allein macht nicht gelb, wie bei Trade Republic."
          },
          "zinsfreiAbStart": {
                    "url": "https://www.blkb.ch/dam/pdf/konto/Zinssaetze_Privatpersonen.pdf",
                    "stand": "30.11.2026",
                    "hinweis": "BLKB, Zinssätze CHF, „Ab 1. Mai 2026“: „Privatkonto 0,00%“. Zinsseite blkb.ch/kundencenter/zinssaetze-und-gebuehren/konten: „Privatkonto 0.000%“."
          },
          "karteOhneKredit": {
                    "url": "https://www.blkb.ch/dam/pdf/prospekte/de/preise-und-konditionen-private.pdf",
                    "stand": "30.11.2026",
                    "hinweis": "BLKB, Preise und Konditionen Private (9.26), Debitkarten: „Visa Debit … Jahresgebühr Hauptkarte CHF 40.–“; Apple Pay-Seite: „Jetzt mit Ihrer Visa Debit oder Kreditkarte der BLKB.“ Die Bank führt die Visa Debit als Debitkarte, getrennt von der Kreditkarte."
          },
          "kontofuehrung": {
                    "url": "https://www.blkb.ch/dam/pdf/prospekte/de/preise-und-konditionen-private.pdf",
                    "stand": "30.11.2026",
                    "hinweis": "BLKB, Preise und Konditionen Private (9.26), Privatkonto: „Kontoführung spesenfrei – wenn das Gesamtvermögen … jederzeit mehr als CHF 10 000.– beträgt – wenn BLKB-Hypothek oder BLKB-Baukredit vorhanden – für Personen, die maximal 25 Jahre alt sind – wenn Digifolio vorhanden. Sonst: Kontoführung CHF 5.– pro Monat“."
          },
          "debitkarte": {
                    "url": "https://www.blkb.ch/dam/pdf/prospekte/de/preise-und-konditionen-private.pdf",
                    "stand": "30.11.2026",
                    "hinweis": "BLKB, Preise und Konditionen Private (9.26), Debitkarten: „Visa Debit Jahresgebühr Hauptkarte CHF 40.–“ („bis 25 Jahre bzw. mit Privatkonto Studierende: kostenlos“)."
          },
          "applePay": {
                    "url": "https://www.blkb.ch/privatpersonen/konten/mobile-payment.html",
                    "stand": "30.11.2026",
                    "hinweis": "BLKB, Mobile Payment: „Entdecken Sie die vielfältigen mobilen Bezahllösungen wie BLKB TWINT oder Apple Pay.“ Auswahl: „Apple Pay“, „Google Pay“, „Samsung Pay“; „Mit Apple Pay bezahlen … Jetzt mit Ihrer Visa Debit oder Kreditkarte der BLKB.“"
          },
          "abhebungen": {
                    "url": "https://www.blkb.ch/privatpersonen/konten/karten/visa-debit",
                    "stand": "24.12.2026",
                    "hinweis": "Bank, gelesen am 24.12.2026: Gratis an Automaten der Kantonalbanken, sonst 2 CHF pro Bezug (3,50 EUR pro Bezug) // Bargeldbezug POS Coop (PwCB Purchase with Cashback) 1.50 CHF pro Bezug Mindesteinkauf 10 CHF"
          },
          "bargeldEinzahlen": {
                    "url": "https://www.blkb.ch/dam/pdf/prospekte/de/preise-und-konditionen-private.pdf",
                    "stand": "30.11.2026",
                    "hinweis": "BLKB, Preise und Konditionen Private (9.26), Privatkonto: „Barbezüge/Bareinzahlungen kostenlos“."
          },
          "auslandAbheben": {
                    "url": "https://www.blkb.ch/dam/pdf/prospekte/de/preise-und-konditionen-private.pdf",
                    "stand": "30.11.2026",
                    "hinweis": "BLKB, Preise und Konditionen Private (9.26), Debitkarten: „Bargeldbezug an Bancomaten im Ausland (Landeswährung) CHF 5.–“."
          },
          "auslandFremdAbheben": {
                    "url": "https://www.blkb.ch/dam/pdf/prospekte/de/preise-und-konditionen-private.pdf",
                    "stand": "30.11.2026",
                    "hinweis": "BLKB, Preise und Konditionen Private (9.26), Debitkarten: „Bargeldbezug an Bancomaten im Ausland (Landeswährung) CHF 5.–“."
          },
          "auslandFremdZahlen": {
                    "url": "https://www.blkb.ch/dam/pdf/prospekte/de/preise-und-konditionen-private.pdf",
                    "stand": "30.11.2026",
                    "hinweis": "BLKB, Preise und Konditionen Private (9.26), Debitkarten: „Einkauf in Fremdwährungen oder im Ausland kostenlos“."
          },
          "sepaKostenlos": {
                    "url": "https://www.blkb.ch/dam/pdf/prospekte/de/preise-und-konditionen-private.pdf",
                    "stand": "30.11.2026",
                    "hinweis": "BLKB, Preise und Konditionen Private (9.26), Zahlungsausgang, Zahlungen E-Banking: „Einzel-Zahlungsauftrag Inland kostenlos“; „Einzel-Zahlungsauftrag SEPA-Standard Ausland kostenlos“."
          },
          "kundenservice": {
                    "url": "https://www.blkb.ch/dam/pdf/prospekte/de/preise-und-konditionen-private.pdf",
                    "stand": "30.11.2026",
                    "hinweis": "BLKB, Preise und Konditionen Private (9.26), Kontakt: „+41 61 925 94 94 kundencenter@blkb.ch“."
          },
          "appIos": {
                    "url": "https://apps.apple.com/ch/app/blkb-banking/id644269055",
                    "stand": "30.11.2026",
                    "hinweis": "App Store Schweiz, App „BLKB Banking“ (Basellandschaftliche Kantonalbank), Bewertung 4,61 von 5 aus 16.178 Bewertungen, abgerufen am 30.11.2026 über die öffentliche iTunes-Suche von Apple (country=ch)."
          }
        },
        "finanzPunkte": {
          "kontofuehrung": 3,
          "bankkarte": 0,
          "girocard": 0,
          "debitkarte": 0,
          "abheben": 4,
          "einzahlen": 1,
          "mobilesBezahlen": 4,
          "sepa": 4,
          "support": 4,
          "kontowechsel": 0,
          "app": 6,
          "ident": 2,
          "ohneBedingung": 0,
          "ausland": 14,
          "abzug": 0
        }
      },
      {
        "id": "shkb-privatkonto-ch",
        "name": "Schaffhauser Kantonalbank",
        "produkt": "Privatkonto CHF",
        "domain": "shkb.ch",
        "haus": "shkb",
        "werte": {
          "zinsfreiAbStart": "gut",
          "keinDispoAbStart": "gut",
          "karteOhneKredit": "gut",
          "kontofuehrung": "0 CHF",
          "debitkarte": "Visa Debit-Karte CHF, 30 CHF im Jahr",
          "applePay": true,
          "abhebungen": "gratis an Kantonalbank-Bancomaten in CHF",
          "bargeldEinzahlen": null,
          "auslandAbheben": "5 CHF je Bezug",
          "auslandFremdAbheben": "5 CHF je Bezug",
          "auslandFremdZahlen": "1,75 %",
          "sepaKostenlos": true,
          "kundenservice": "Telefon",
          "filialen": true,
          "appIos": "3,4 / 5"
        },
        "quellen": {
          "applePay": {"url": "https://www.shkb.ch/645-mobile-payment", "stand": "25.12.2026", "hinweis": "Schaffhauser Kantonalbank, gelesen am 25.12.2026: „Apple Pay Smartphone & Smartwatch – So funktioniert's“ Seite 'Mobile Payment'; Factsheet: 'Aktivieren Sie einfach Ihre Visa Debit-Karte für Ihre Mobile Payment Services.' Eine zweite Seite https://www.shkb.ch/261-mobile-payment zeigt nur TWINT und one App."},
          "auslandAbheben": {"url": "https://image.shkb.ch/dynamic/noop/68473e23f5d307fcbb1011655d026ef8e29e0933/factsheet-visa-debit-karte-0.pdf", "stand": "25.12.2026", "hinweis": "Schaffhauser Kantonalbank, gelesen am 25.12.2026: „Bargeldbezug in EUR ... an Bancomaten anderer Institute CHF 5 | Bargeldbezug an Bancomaten im Ausland CHF 5 | 4 Währungsumrechnung: Notenverkaufskurs“ Gebühren anderer Bancomatbetreiber werden weiterbelastet."},
          "auslandFremdAbheben": {"url": "https://image.shkb.ch/dynamic/noop/68473e23f5d307fcbb1011655d026ef8e29e0933/factsheet-visa-debit-karte-0.pdf", "stand": "25.12.2026", "hinweis": "Schaffhauser Kantonalbank, gelesen am 25.12.2026: „Bargeldbezug an Bancomaten im Ausland CHF 5 | 4 Währungsumrechnung: Notenverkaufskurs“"},
          "auslandFremdZahlen": {"url": "https://image.shkb.ch/dynamic/noop/68473e23f5d307fcbb1011655d026ef8e29e0933/factsheet-visa-debit-karte-0.pdf", "stand": "25.12.2026", "hinweis": "Schaffhauser Kantonalbank, gelesen am 25.12.2026: „Einkauf im Ausland/in Fremdwährung 1.75 % | Ausländische Online-Shops 1.75 % | 2 Währungsumrechnung: Devisenverkaufskurs“"},
          "sepaKostenlos": {"url": "https://image.shkb.ch/dynamic/noop/a275acca00edf880dad51977c233876634c1ca10/shkb-zahlungsverkehr-privatkunden-0.pdf", "stand": "25.12.2026", "hinweis": "Schaffhauser Kantonalbank, gelesen am 25.12.2026: „Konditionen Zahlungen Inland | Zahlungen aus E-Banking/Mobile Banking | Zahlung in CHF kostenlos“ Zahlungsverkehr Private Kunden, Seite 2. Papier: schriftlicher Zahlungsauftrag CHF 25; Express-Zahlungsauftrag je QR-Rechnung CHF 0.20."},
          "zinsfreiAbStart": {
            "url": "https://www.shkb.ch/358-privatkonto-chf",
            "stand": "30.11.2026",
            "hinweis": "SHKB, Privatkonto CHF, Details und Konditionen: „Zinssatz pro Jahr 0.00%“."
          },
          "keinDispoAbStart": {
            "url": "https://www.shkb.ch/358-privatkonto-chf",
            "stand": "30.11.2026",
            "hinweis": "SHKB, Privatkonto CHF: „Kontoüberzug: Das Konto wird auf Guthabenbasis geführt – Überzüge sind nicht möglich“."
          },
          "karteOhneKredit": {
            "url": "https://www.shkb.ch/358-privatkonto-chf",
            "stand": "30.11.2026",
            "hinweis": "SHKB, Privatkonto CHF, Zusatzoptionen: „Visa Debit-Karte CHF 30/Jahr“; „haben Sie die Möglichkeit rund um die Uhr mit unserer Visa Debit-Karte an allen Kantonalbank-Bancomaten … gebührenfrei Schweizer Franken zu beziehen“."
          },
          "kontofuehrung": {
            "url": "https://www.shkb.ch/358-privatkonto-chf",
            "stand": "30.11.2026",
            "hinweis": "SHKB, Privatkonto CHF: „Kontoführung kostenlos“; „Privatkonto CHF kostenlos“. Hinweis: „Für Kunden mit Wohnsitz ausserhalb der Schweiz fallen zusätzliche Gebühren an“."
          },
          "debitkarte": {
            "url": "https://www.shkb.ch/358-privatkonto-chf",
            "stand": "30.11.2026",
            "hinweis": "SHKB, Privatkonto CHF, Zusatzoptionen: „Visa Debit-Karte CHF CHF 30/Jahr“."
          },
          "abhebungen": {
            "url": "https://www.shkb.ch/358-privatkonto-chf",
            "stand": "30.11.2026",
            "hinweis": "SHKB, Privatkonto CHF: „mit unserer Visa Debit-Karte an allen Kantonalbank-Bancomaten in Schaffhausen und der ganzen Schweiz gebührenfrei Schweizer Franken zu beziehen“."
          },
          "kundenservice": {
            "url": "https://www.shkb.ch/358-privatkonto-chf",
            "stand": "30.11.2026",
            "hinweis": "SHKB, Privatkonto CHF: „Für Kündigungen wenden Sie sich bitte an Ihren Kundenberater oder an das Contact Center unter der Nummer +41 52 635 22 22.“"
          },
          "filialen": {
            "url": "https://www.shkb.ch/358-privatkonto-chf",
            "stand": "30.11.2026",
            "hinweis": "SHKB, Privatkonto CHF: „Lieber persönlich vorbeikommen, um das erste Konto zu eröffnen, oder innert 10 Minuten online …? … Vor Ort eröffnen“."
          },
          "appIos": {
            "url": "https://apps.apple.com/ch/app/shkb-mobile-banking/id6749684419",
            "stand": "30.11.2026",
            "hinweis": "App Store Schweiz, App „SHKB Mobile Banking“ (Schaffhauser Kantonalbank), Bewertung 3,43 von 5 aus 28 Bewertungen, abgerufen am 30.11.2026 über die öffentliche iTunes-Suche von Apple (country=ch)."
          }
        },
        "finanzPunkte": {
          "kontofuehrung": 15,
          "bankkarte": 0,
          "girocard": 0,
          "debitkarte": 0,
          "abheben": 4,
          "einzahlen": 0,
          "mobilesBezahlen": 4,
          "sepa": 4,
          "support": 4,
          "kontowechsel": 2,
          "app": 2,
          "ident": 0,
          "ohneBedingung": 4,
          "ausland": 0,
          "abzug": 0
        }
      },
      {
        "id": "abs-privatkonto-ch",
        "name": "Alternative Bank Schweiz",
        "produkt": "Alltagskonto",
        "domain": "abs.ch",
        "haus": "abs",
        "werte": {
          "zinsfreiAbStart": "gut",
          "keinDispoAbStart": "gut",
          "karteOhneKredit": "gut",
          "kontofuehrung": "48 CHF im Jahr (4 CHF im Monat)",
          "debitkarte": "Debit Mastercard, 40 CHF im Jahr",
          "applePay": true,
          "abhebungen": "10 Bezüge im Monat gratis, danach 3 CHF",
          "bargeldEinzahlen": "am Postschalter mit Einzahlungsschein, Gebühr der Post",
          "auslandAbheben": "5 CHF je Bezug",
          "auslandFremdAbheben": "5 CHF je Bezug",
          "auslandFremdZahlen": "1,50 CHF je Einkauf",
          "sepaKostenlos": true,
          "kundenservice": "Rückruf auf Anfrage",
          "filialen": true,
          "appIos": "3,9 / 5"
        },
        "quellen": {
          "applePay": {"url": "https://www.abs.ch/de/mobiles-bezahlen", "stand": "25.12.2026", "hinweis": "Alternative Bank Schweiz, gelesen am 24.12.2026: „«Karteninhaberinnen und Karteninhaber von Viseca-Kreditkarten können mit Apple Pay bezahlen ... Debit Mastercard funktioniert analog.»“ Eher indirekt formuliert (Debit funktioniert 'analog')."},
          "kundenservice": {"url": "https://www.abs.ch/de/kontakt", "stand": "25.12.2026", "hinweis": "Alternative Bank Schweiz, gelesen am 24.12.2026: „Kontaktseite: «Kontaktformular und Rückruf anfordern», «Standorte und Öffnungszeiten»“"},
          "filialen": {"url": "https://www.abs.ch/de/abs-standorte", "stand": "25.12.2026", "hinweis": "Alternative Bank Schweiz, gelesen am 25.12.2026: „Standorte: Olten, Zürich, Lausanne, Genf ... Schalter Montag geschlossen, Dienstag bis Freitag, Beratungen nur auf Termin“ Wenige Standorte; Schalter nur auf Termin, Bargeldbezüge über CHF 5'000 eine Woche im Voraus bestellen."},
          "zinsfreiAbStart": {
                    "url": "https://www.abs.ch/de/download/konditionenundgebuehrenpdf",
                    "stand": "30.11.2026",
                    "hinweis": "ABS, Konditionen und Gebühren, „gültig ab 1. Oktober 2026“, Für den Alltag: Alltagskonto „Zinssatz 0%“ (Alltagskonto Plus 0,0125 % nur mit mindestens 10 ABS-Aktien, anderes Konto)."
          },
          "keinDispoAbStart": {
                    "url": "https://www.abs.ch/de/download/konditionenundgebuehrenpdf",
                    "stand": "30.11.2026",
                    "hinweis": "ABS, Konditionen und Gebühren, gültig ab 1. Oktober 2026, Alltagskonto: „Kontoüberzüge sind nicht erlaubt.“ Fußnote: „Es wird ein Überzugszins von 10 % erhoben.“"
          },
          "karteOhneKredit": {
                    "url": "https://www.abs.ch/de/download/konditionenundgebuehrenpdf",
                    "stand": "30.11.2026",
                    "hinweis": "ABS, Konditionen und Gebühren, gültig ab 1. Oktober 2026: „Optional: Debit Mastercard CHF 40.— pro Jahr“, Abschnitt „Debit Mastercard, E-Banking, weiteres“: „Karteneinsatz Inland Bargeldlos bezahlen: kostenlos“."
          },
          "kontofuehrung": {
                    "url": "https://www.abs.ch/de/download/konditionenundgebuehrenpdf",
                    "stand": "30.11.2026",
                    "hinweis": "ABS, Konditionen und Gebühren, gültig ab 1. Oktober 2026: Alltagskonto „Kontoführungsgebühren CHF 48.— pro Jahr“."
          },
          "debitkarte": {
                    "url": "https://www.abs.ch/de/download/konditionenundgebuehrenpdf",
                    "stand": "30.11.2026",
                    "hinweis": "ABS, Konditionen und Gebühren, gültig ab 1. Oktober 2026: Alltagskonto „Optional: Debit Mastercard CHF 40.— pro Jahr“."
          },
          "abhebungen": {
                    "url": "https://www.abs.ch/de/download/konditionenundgebuehrenpdf",
                    "stand": "30.11.2026",
                    "hinweis": "ABS, Konditionen und Gebühren, Debit Mastercard, Karteneinsatz Inland: „Bargeld beziehen 10 mal pro Monat: kostenlos, weitere Bezüge: CHF 3.— pro Bezug“."
          },
          "auslandAbheben": {
                    "url": "https://www.abs.ch/de/download/konditionenundgebuehrenpdf",
                    "stand": "30.11.2026",
                    "hinweis": "ABS, Konditionen und Gebühren, Debit Mastercard, Karteneinsatz Ausland: „Bargeld beziehen: CHF 5.— pro Bezug“."
          },
          "auslandFremdAbheben": {
                    "url": "https://www.abs.ch/de/download/konditionenundgebuehrenpdf",
                    "stand": "30.11.2026",
                    "hinweis": "ABS, Konditionen und Gebühren, Debit Mastercard, Karteneinsatz Ausland: „Bargeld beziehen: CHF 5.— pro Bezug“."
          },
          "auslandFremdZahlen": {
                    "url": "https://www.abs.ch/de/download/konditionenundgebuehrenpdf",
                    "stand": "30.11.2026",
                    "hinweis": "ABS, Konditionen und Gebühren, Debit Mastercard, Karteneinsatz Ausland: „Bargeldlos bezahlen: CHF 1.50 pro Einkauf“."
          },
          "sepaKostenlos": {
                    "url": "https://www.abs.ch/de/download/konditionenundgebuehrenpdf",
                    "stand": "25.12.2026",
                    "hinweis": "Alternative Bank Schweiz, gelesen am 25.12.2026: „Im E-Banking, pro Auftrag – Inland in CHF: kostenlos“ Für die Schweiz zählt die Inlandzahlung in CHF."
          },
          "appIos": {
                    "url": "https://apps.apple.com/ch/app/abs-banking/id6743162985",
                    "stand": "30.11.2026",
                    "hinweis": "App Store Schweiz, App „ABS Banking“ (Alternative Bank Schweiz AG), Bewertung 3,87 von 5 aus 15 Bewertungen, abgerufen am 30.11.2026 über die öffentliche iTunes-Suche von Apple (country=ch)."
          },
          "bargeldEinzahlen": {
                    "url": "https://www.abs.ch/de/gebuehren-fuer-privatpersonen",
                    "stand": "24.12.2026",
                    "hinweis": "Bank, gelesen am 24.12.2026: «Einzahlungen am Postschalter mit QR-Einzahlungsbelegen: Einzahlungsgebühren gemäss Post-Tarif»; «Postgebühren bei Einzahlungen am Postschalter und Gebühren von Drittbanken: gemäss deren Tarif»"
          }
        },
        "finanzPunkte": {
          "kontofuehrung": 3,
          "bankkarte": 0,
          "girocard": 0,
          "debitkarte": 0,
          "abheben": 2,
          "einzahlen": 0.5,
          "mobilesBezahlen": 2,
          "sepa": 4,
          "support": 2,
          "kontowechsel": 0,
          "app": 2,
          "ident": 2,
          "ohneBedingung": 0,
          "ausland": 3.5,
          "abzug": 0
        }
      },
      {
        "id": "bps-suisse-privatkonto-ch",
        "name": "BPS (Suisse)",
        "produkt": "Conto corrente per privati",
        "domain": "bps-suisse.ch",
        "haus": "bps-suisse",
        "werte": {
          "zinsfreiAbStart": "gut",
          "keinDispoAbStart": "gut",
          "karteOhneKredit": "gut",
          "kontofuehrung": "5 CHF im Monat",
          "debitkarte": "Debit Mastercard, 5 CHF im Monat",
          "applePay": true,
          "abhebungen": "gratis an Bancomaten in der Schweiz",
          "bargeldEinzahlen": "nur mit Einzahlkarte an BPS-Automaten (20 CHF im Jahr)",
          "auslandAbheben": "3 CHF je Vorgang",
          "auslandFremdAbheben": "3 CHF je Vorgang",
          "auslandFremdZahlen": "3 CHF je Vorgang",
          "sepaKostenlos": true,
          "kundenservice": "Telefon",
          "filialen": true,
          "appIos": "3,8 / 5"
        },
        "quellen": {
          "applePay": {"url": "https://www.bps-suisse.ch/pagamenti-mobili.php", "stand": "25.12.2026", "hinweis": "BPS (Suisse), gelesen am 25.12.2026: „Apple Pay Pagare è facile. E molto veloce.“ Seite 'Pagamenti mobili': TWINT, Apple Pay, Samsung Pay, Google Pay, Garmin Pay, SwatchPAY!. Die FAQ der Debit Mastercard (https://www.bps-suisse.ch/pdf/bps_debit_mastercard_1_it.pdf): 'La carta di debito digitale ... può essere collegata ai principali digital wallet.'"},
          "bargeldEinzahlen": {"url": "https://www.bps-suisse.ch/carta_versamento.shtml", "stand": "25.12.2026", "hinweis": "BPS (Suisse), gelesen am 25.12.2026: „La tassa annuale ammonta a CHF 20.-- per carta. Questo servizio è disponibile solo in CHF.“ Preisliste Seite 4: 'Carta Versamento Tassa annuale 20.-- per carta'. Die Preisliste nennt keine Gebühr für Einzahlungen am Schalter. 'Versate contanti ... presso uno dei bancomat BPS (SUISSE) adibiti a tale scopo'."},
          "sepaKostenlos": {"url": "https://www.bps-suisse.ch/pdf/bpsDoc_tariffario_traffico_pagamenti2_1.pdf", "stand": "25.12.2026", "hinweis": "BPS (Suisse), gelesen am 25.12.2026: „Bonifici in uscita ... in Svizzera CHF/EUR ... GoBanking Gratuito“ Tariffario traffico pagamenti dal 1° settembre 2026, Seite 2. Papier/Formular: CHF 10 je Einzelauftrag, CHF 1 je Dauerauftrag; QR-Rechnung per Formular CHF 1 je Beleg."},
          "filialen": {"url": "https://www.bps-suisse.ch/dovesiamo.php", "stand": "25.12.2026", "hinweis": "BPS (Suisse), gelesen am 25.12.2026: „BPS (SUISSE) conta 17 sportelli operativi in 8 Cantoni“"},
          "zinsfreiAbStart": {
            "url": "https://www.bps-suisse.ch/pdf/bpsDoc_tassi_interesse_1.pdf",
            "stand": "30.11.2026",
            "hinweis": "BPS (Suisse), Tassi di interesse, „dal 1° luglio 2025“: „Conto corrente per privati – Nessuna remunerazione“ (Übersetzung: keine Verzinsung)."
          },
          "keinDispoAbStart": {
            "url": "https://www.bps-suisse.ch/",
            "stand": "25.11.2026",
            "hinweis": "Schriftliche Antwort der BPS (Suisse), Call Center, vom 25.11.2026 auf die Frage, ob bei der Eröffnung automatisch ein Überzug, eine Überziehung oder ein Kredit eingeräumt wird: „Nein, es gibt keine Überziehung bei der Eröffnung eine Konto“. Die Antwort sagt nur, dass bei der Eröffnung nichts eingeräumt wird, nicht dass ein Minus unmöglich ist. Grün (Elias VG20-01, 01.12.2026, und DR33-02, 22.12.2026; LG3e): Ab Start wird kein Rahmen eingeräumt, ein Dispo nur auf Antrag oder ein Zins für ein ungeplantes Minus allein macht nicht gelb, wie bei Trade Republic."
          },
          "karteOhneKredit": {
            "url": "https://www.bps-suisse.ch/debit_mastercard.shtml",
            "stand": "30.11.2026",
            "hinweis": "BPS (Suisse), Debit Mastercard: „La nuova generazione di carte di debito consente di prelevare al Bancomat in qualsiasi momento, pagare gli acquisti senza contanti …“, „Addebiti diretti sul conto collegato“ (Übersetzung: Die neue Generation von Debitkarten …, direkte Belastung des verknüpften Kontos)."
          },
          "kontofuehrung": {
            "url": "https://www.bps-suisse.ch/conto_corrente_privati.shtml",
            "stand": "30.11.2026",
            "hinweis": "BPS (Suisse), Conto corrente per privati: „Spese di tenuta conto CHF 5.-- mensili“ (Übersetzung: Kontoführungsgebühr 5 CHF monatlich)."
          },
          "debitkarte": {
            "url": "https://www.bps-suisse.ch/debit_mastercard.shtml",
            "stand": "30.11.2026",
            "hinweis": "BPS (Suisse), Debit Mastercard, Costi e condizioni: „Costo mensile CHF 5.-- (inclusa nel Pacchetto PassparTu)“ (Übersetzung: monatlich 5 CHF, im Paket PassparTu enthalten)."
          },
          "abhebungen": {
            "url": "https://www.bps-suisse.ch/debit_mastercard.shtml",
            "stand": "30.11.2026",
            "hinweis": "BPS (Suisse), Debit Mastercard: „Prelevamenti gratuiti presso i Bancomat in Svizzera“, „Prelevamenti e acquisti in negozio gratuiti in Svizzera“ (Übersetzung: Bezüge an Bancomaten in der Schweiz gratis)."
          },
          "auslandAbheben": {
            "url": "https://www.bps-suisse.ch/debit_mastercard.shtml",
            "stand": "30.11.2026",
            "hinweis": "BPS (Suisse), Debit Mastercard: „Prelevamenti e acquisti in negozio gratuiti in Svizzera (all'estero: CHF 3.-- per operazione)“."
          },
          "auslandFremdAbheben": {
            "url": "https://www.bps-suisse.ch/debit_mastercard.shtml",
            "stand": "30.11.2026",
            "hinweis": "BPS (Suisse), Debit Mastercard: „(all'estero: CHF 3.-- per operazione)“."
          },
          "auslandFremdZahlen": {
            "url": "https://www.bps-suisse.ch/debit_mastercard.shtml",
            "stand": "30.11.2026",
            "hinweis": "BPS (Suisse), Debit Mastercard: „(all'estero: CHF 3.-- per operazione)“ für Bezüge und Einkäufe im Laden."
          },
          "kundenservice": {
            "url": "https://www.bps-suisse.ch/pdf/bpsDoc_tassi_interesse_1.pdf",
            "stand": "30.11.2026",
            "hinweis": "BPS (Suisse), Tassi di interesse, Call Center: „00800 800 767 76“; Direct Banking „Tel. +41 58 855 00 60“."
          },
          "appIos": {
            "url": "https://apps.apple.com/ch/app/gobanking/id1489753717",
            "stand": "30.11.2026",
            "hinweis": "App Store Schweiz, App „GoBanking“ (Banca Popolare di Sondrio (Suisse) SA), Bewertung 3,75 von 5 aus 8 Bewertungen, abgerufen am 30.11.2026 über die öffentliche iTunes-Suche von Apple (country=ch)."
          }
        },
        "finanzPunkte": {
          "kontofuehrung": 3,
          "bankkarte": 0,
          "girocard": 0,
          "debitkarte": 0,
          "abheben": 4,
          "einzahlen": 0.5,
          "mobilesBezahlen": 4,
          "sepa": 4,
          "support": 4,
          "kontowechsel": 0,
          "app": 2,
          "ident": 0,
          "ohneBedingung": 0,
          "ausland": 2,
          "abzug": 0
        }
      },
      {
        "id": "appkb-privatkonto-ch",
        "name": "Appenzeller Kantonalbank",
        "produkt": "Privatkonto",
        "domain": "appkb.ch",
        "haus": "appkb",
        "werte": {
          "zinsfreiAbStart": "gut",
          "keinDispoAbStart": "gut",
          "karteOhneKredit": "gut",
          "kontofuehrung": "12 CHF im Jahr (1 CHF im Monat)",
          "debitkarte": "Debit Mastercard, 40 CHF im Jahr",
          "applePay": true,
          "abhebungen": "unbegrenzt gratis an allen Bancomaten in der Schweiz",
          "bargeldEinzahlen": "kostenlos in CHF",
          "auslandAbheben": "5 CHF je Bezug",
          "auslandFremdAbheben": "5 CHF je Bezug",
          "auslandFremdZahlen": "1,50 CHF je Einkauf",
          "sepaKostenlos": true,
          "kundenservice": "Telefon",
          "filialen": true,
          "appIos": "4,5 / 5"
        },
        "quellen": {
          "sepaKostenlos": {"url": "https://www.appkb.ch/hilfe-kontakte/services/konditionen/konditionen-zahlen-sparen/private/konditionen-zahlungsverkehr-zahlen", "stand": "25.12.2026", "hinweis": "Appenzeller Kantonalbank, gelesen am 25.12.2026: „Zahlungsaufträge: Zahlungsauftrag (pro Zahlung) – Manuell (CHF) 1.50, E-Banking (CHF) kostenlos“ Konditionen Zahlungsverkehr Zahlen (Kontosortiment „Zahlen“). Manuell CHF 1.50, KB-direkt CHF 0.30. Inland in EUR im E-Banking auch kostenlos."},
          "filialen": {"url": "https://www.appkb.ch/ihre-appkb/services/standorte", "stand": "25.12.2026", "hinweis": "Appenzeller Kantonalbank, gelesen am 25.12.2026: „Hier finden Sie die Standorte und Öffnungszeiten der Appenzeller Kantonalbank. Informieren Sie sich über unsere Geschäftsstellen, Dienstleistungen vor Ort und Feiertage.“ Hauptsitz Appenzell (Bankgasse 2) und Niederlassung Oberegg auf der Seite."},
          "zinsfreiAbStart": {
                    "url": "https://www.appkb.ch/private/zahlen/private-zinssaetze-rueckzuege",
                    "stand": "30.11.2026",
                    "hinweis": "Appenzeller Kantonalbank, Zinssätze Private: „Privatkonto 0.000 %“ („Zur Abwicklung des Zahlungsverkehrs und für Wertschriftengeschäfte“). Die Seite trägt kein „gültig ab“-Datum."
          },
          "keinDispoAbStart": {
                    "url": "https://www.appkb.ch/",
                    "stand": "25.11.2026",
                    "hinweis": "Schriftliche Antwort der Appenzeller Kantonalbank (Sandro Meier, Stv. Leiter Privatkundenberatung) vom 25.11.2026 auf die Frage, ob bei der Eröffnung automatisch ein Überzug, eine Überziehung oder ein Kredit eingeräumt wird: „Nein, wir gewähren keine Überzüge.“"
          },
          "karteOhneKredit": {
                    "url": "https://www.appkb.ch/private/zahlen-sparen/karten/debit-mastercard",
                    "stand": "30.11.2026",
                    "hinweis": "Appenzeller Kantonalbank, Debit Mastercard: „Mit der Debitkarte der Appenzeller Kantonalbank können Sie weltweit bezahlen, Bargeld beziehen oder online einkaufen.“ Jahresgebühr „CHF 40.–“."
          },
          "kontofuehrung": {
                    "url": "https://www.appkb.ch/hilfe-kontakte/services/konditionen/konditionen-zahlen-sparen/private/konditionen-kontofuehrung-zahlen",
                    "stand": "30.11.2026",
                    "hinweis": "Appenzeller Kantonalbank, Konditionen Kontoführung Zahlen: „Kontoführung (jährlich) … Privatkonto CHF 12.00“, „Kontoeröffnung und Saldierungen alle Kontoarten kostenlos“."
          },
          "debitkarte": {
                    "url": "https://www.appkb.ch/private/zahlen-sparen/karten/debit-mastercard",
                    "stand": "30.11.2026",
                    "hinweis": "Appenzeller Kantonalbank, Debit Mastercard, Leistungen und Konditionen: „Jahresgebühr CHF 40.–“."
          },
          "applePay": {
                    "url": "https://www.appkb.ch/private/zahlen-sparen/zahlen/mobiles-bezahlen",
                    "stand": "30.11.2026",
                    "hinweis": "Appenzeller Kantonalbank, Mobiles Bezahlen: „Google Pay: Mit Google Pay bezahlen Sie schnell und einfach auf Websites, in Apps und in Geschäften.“ „Apple Pay: Mit Apple Pay bezahlen Sie bequem und sicher mit iPhone, iPad, Mac oder Apple Watch.“"
          },
          "abhebungen": {
                    "url": "https://www.appkb.ch/private/zahlen/debit-mastercard",
                    "stand": "24.12.2026",
                    "hinweis": "Bank, gelesen am 24.12.2026: «Kostenlose Bargeldbezüge an allen Bancomaten in der Schweiz»; «Bargeldbezug Inland Kostenlos»; «Bargeldbezug Inland EUR Kostenlos»"
          },
          "bargeldEinzahlen": {
                    "url": "https://www.appkb.ch/hilfe-kontakte/services/konditionen/konditionen-zahlen-sparen/private/konditionen-kontofuehrung-zahlen",
                    "stand": "30.11.2026",
                    "hinweis": "Appenzeller Kantonalbank, Konditionen Kontoführung Zahlen: „Ein- und Auszahlungen: Konten CHF kostenlos“; „Kunden anderer Kantonalbanken (nur CHF) 10.–“."
          },
          "auslandAbheben": {
                    "url": "https://www.appkb.ch/private/zahlen-sparen/karten/debit-mastercard",
                    "stand": "30.11.2026",
                    "hinweis": "Appenzeller Kantonalbank, Debit Mastercard: „Bargeldbezug Ausland CHF 5.– pro Bargeldbezug“."
          },
          "auslandFremdAbheben": {
                    "url": "https://www.appkb.ch/private/zahlen-sparen/karten/debit-mastercard",
                    "stand": "30.11.2026",
                    "hinweis": "Appenzeller Kantonalbank, Debit Mastercard: „Bargeldbezug Ausland CHF 5.– pro Bargeldbezug“."
          },
          "auslandFremdZahlen": {
                    "url": "https://www.appkb.ch/private/zahlen-sparen/karten/debit-mastercard",
                    "stand": "30.11.2026",
                    "hinweis": "Appenzeller Kantonalbank, Debit Mastercard: „Bargeldloses Bezahlen im Ausland CHF 1.50“."
          },
          "kundenservice": {
                    "url": "https://www.appkb.ch/hilfe-kontakte/services/konditionen/konditionen-zahlen-sparen/private/konditionen-kontofuehrung-zahlen",
                    "stand": "30.11.2026",
                    "hinweis": "Appenzeller Kantonalbank, Fußzeile: „Hauptsitz Bankgasse 2, 9050 Appenzell, 071 788 88 88, kantonalbank@appkb.ch“."
          },
          "appIos": {
                    "url": "https://apps.apple.com/ch/app/appkb-mobile-banking/id6736655866",
                    "stand": "30.11.2026",
                    "hinweis": "App Store Schweiz, App „APPKB - Mobile Banking“ (Appenzeller Kantonalbank), Bewertung 4,52 von 5 aus 981 Bewertungen, abgerufen am 30.11.2026 über die öffentliche iTunes-Suche von Apple (country=ch)."
          }
        },
        "finanzPunkte": {
          "kontofuehrung": 7.5,
          "bankkarte": 0,
          "girocard": 0,
          "debitkarte": 0,
          "abheben": 4,
          "einzahlen": 1,
          "mobilesBezahlen": 4,
          "sepa": 4,
          "support": 4,
          "kontowechsel": 0,
          "app": 6,
          "ident": 0,
          "ohneBedingung": 0,
          "ausland": 3.5,
          "abzug": 0
        }
      },
      {
        "id": "bank-linth-privatkonto-ch",
        "name": "Bank Linth",
        "produkt": "Privatkonto",
        "domain": "banklinth.ch",
        "haus": "bank-linth",
        "werte": {
          "zinsfreiAbStart": "schlecht",
          "keinDispoAbStart": "gut",
          "karteOhneKredit": null,
          "kontofuehrung": null,
          "debitkarte": null,
          "applePay": null,
          "abhebungen": null,
          "bargeldEinzahlen": null,
          "auslandAbheben": null,
          "auslandFremdAbheben": null,
          "auslandFremdZahlen": null,
          "sepaKostenlos": null,
          "kundenservice": null,
          "filialen": null,
          "appIos": null
        },
        "quellen": {
          "zinsfreiAbStart": {
            "url": "https://www.banklinth.ch/",
            "stand": "26.11.2026",
            "hinweis": "Schriftliche Antwort von Service Direkt LLB (Schweiz) AG (Bank Linth) vom 26.11.2026: „Guthaben auf Konten oder dem Verrechnungskonto eines Depots werden gemäss den jeweils gültigen Konditionen automatisch verzinst. Der Kunde muss hierfür keine separate Aktivierung oder Einschaltung vornehmen.“ Elias 06.12.2026 (VG27-01): Dieses Konto verzinst automatisch und bleibt rot sichtbar in der Liste."
          },
          "keinDispoAbStart": {
            "url": "https://www.banklinth.ch/",
            "stand": "26.11.2026",
            "hinweis": "Schriftliche Antwort von Service Direkt LLB (Schweiz) AG (Bank Linth) vom 26.11.2026: „Grundsätzlich werden mit der Konto- oder Depoteröffnung keine Kreditlimiten oder Überziehungsmöglichkeiten automatisch eingeräumt. Bei Vorliegen bestimmter Voraussetzungen kann jedoch im Zusammenhang mit einer Debitkarte eine Überziehungslimite von CHF 1'500.– gewährt werden.“ Grün (Elias VG20-01, 01.12.2026, und DR33-02, 22.12.2026; LG3e): Ab Start wird kein Rahmen eingeräumt, ein Dispo nur auf Antrag oder ein Zins für ein ungeplantes Minus allein macht nicht gelb, wie bei Trade Republic."
          }
        },
        "finanzPunkte": {
          "kontofuehrung": 0,
          "bankkarte": 0,
          "girocard": 0,
          "debitkarte": 0,
          "abheben": 0,
          "einzahlen": 0,
          "mobilesBezahlen": 0,
          "sepa": 0,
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
        "id": "cic-privatkonto-ch",
        "name": "Bank CIC (Schweiz)",
        "produkt": "Privatkonto",
        "domain": "cic.ch",
        "haus": "cic-ch",
        "werte": {
          "zinsfreiAbStart": "schlecht",
          "keinDispoAbStart": "gut",
          "karteOhneKredit": null,
          "kontofuehrung": null,
          "debitkarte": null,
          "applePay": null,
          "abhebungen": null,
          "bargeldEinzahlen": null,
          "auslandAbheben": null,
          "auslandFremdAbheben": null,
          "auslandFremdZahlen": null,
          "sepaKostenlos": null,
          "kundenservice": null,
          "filialen": null,
          "appIos": null
        },
        "quellen": {
          "zinsfreiAbStart": {
            "url": "https://www.cic.ch/dam/jcr:e7ef6f9f-103b-44f3-8988-ff3186b52e21/Kontosortiment_Privatpersonen.pdf",
            "stand": "23.11.2026",
            "hinweis": "Bank CIC (Schweiz), Kontosortiment Privatpersonen, „Letzte Aktualisierung 12.11.2025“: „Privatkonto ... Zinssatz CHF 0,03%  EUR 0,00%  USD 0,00%  GBP 0,00%“. Der Zins steht ohne Hinweis auf eine Aktivierung im Konto, er läuft also von selbst. Elias 06.12.2026 (VG27-01): Dieses Konto verzinst automatisch und bleibt rot sichtbar in der Liste."
          },
          "keinDispoAbStart": {
            "url": "https://www.cic.ch/dam/jcr:e7ef6f9f-103b-44f3-8988-ff3186b52e21/Kontosortiment_Privatpersonen.pdf",
            "stand": "23.11.2026",
            "hinweis": "Bank CIC (Schweiz), Kontosortiment Privatpersonen: „Kontoüberzüge: Nicht vorgesehen. Individuell freigegebene Überzüge werden mit einem Verzugszins verzinst.“ Fußnote: „Sollzins bei Kontoüberschreitungen p. a.: CHF 9,00%, EUR 8,50%, GBP und USD 8,00%.“ Grün (Elias VG20-01, 01.12.2026, und DR33-02, 22.12.2026; LG3e): Ab Start wird kein Rahmen eingeräumt, ein Dispo nur auf Antrag oder ein Zins für ein ungeplantes Minus allein macht nicht gelb, wie bei Trade Republic."
          }
        },
        "finanzPunkte": {
          "kontofuehrung": 0,
          "bankkarte": 0,
          "girocard": 0,
          "debitkarte": 0,
          "abheben": 0,
          "einzahlen": 0,
          "mobilesBezahlen": 0,
          "sepa": 0,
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
        "id": "zak-privatkonto-ch",
        "name": "Zak (Bank Cler)",
        "produkt": "Privatkonto Zak",
        "domain": "cler.ch",
        "haus": "bank-cler",
        "werte": {
          "zinsfreiAbStart": "schlecht",
          "keinDispoAbStart": "gut",
          "karteOhneKredit": null,
          "kontofuehrung": "0 CHF im Monat",
          "debitkarte": "Visa Debit, 0 CHF",
          "applePay": null,
          "abhebungen": null,
          "bargeldEinzahlen": null,
          "auslandAbheben": null,
          "auslandFremdAbheben": null,
          "auslandFremdZahlen": null,
          "sepaKostenlos": null,
          "kundenservice": null,
          "filialen": null,
          "appIos": null
        },
        "quellen": {
          "zinsfreiAbStart": {
            "url": "https://www.cler.ch/de/info/zinssatze-fur-privatkunden",
            "stand": "23.11.2026",
            "hinweis": "Bank Cler, Zinssätze für Privatkunden, Privatkonto Zak: „0,050%“ mit Fußnote „Gilt bis zu einem Kontoguthaben von 25'000 CHF. Ab 25'000 CHF 0,0% Zins.“ Der Zins steht ohne Hinweis auf eine Aktivierung im Konto, er läuft also von selbst. Elias 06.12.2026 (VG27-01): Dieses Konto verzinst automatisch und bleibt rot sichtbar in der Liste."
          },
          "keinDispoAbStart": {
            "url": "https://www.cler.ch/de/info/zinssatze-fur-privatkunden",
            "stand": "23.11.2026",
            "hinweis": "Bank Cler, Zinssätze für Privatkunden, Fußnote Privatkonto Zak: „Bei Überzügen auf dem Konto kommt ein Sollzins von 11,5% pro Jahr zur Anwendung.“ Ob ein Überzug ab Start eingeräumt wird, steht dort nicht. Grün (Elias VG20-01, 01.12.2026, und DR33-02, 22.12.2026; LG3e): Ab Start wird kein Rahmen eingeräumt, ein Dispo nur auf Antrag oder ein Zins für ein ungeplantes Minus allein macht nicht gelb, wie bei Trade Republic."
          },
          "kontofuehrung": {
            "url": "https://www.cler.ch/de/info/zak/preis",
            "stand": "23.11.2026",
            "hinweis": "Bank Cler, Zak Preise: Zak „Gratis Konto“, 0 CHF im Monat."
          },
          "debitkarte": {
            "url": "https://www.cler.ch/de/zak",
            "stand": "23.11.2026",
            "hinweis": "Bank Cler, Zak: „Gratis Visa Debitkarte mit Mobile Payment“."
          }
        },
        "finanzPunkte": {
          "kontofuehrung": 15,
          "bankkarte": 0,
          "girocard": 0,
          "debitkarte": 5,
          "abheben": 0,
          "einzahlen": 0,
          "mobilesBezahlen": 0,
          "sepa": 0,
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
        "id": "tkb-privatkonto-ch",
        "name": "Thurgauer Kantonalbank",
        "produkt": "Privatkonto",
        "domain": "tkb.ch",
        "haus": "tkb",
        "werte": {
          "zinsfreiAbStart": "gut",
          "keinDispoAbStart": "gut",
          "karteOhneKredit": "gut",
          "kontofuehrung": "0 CHF",
          "debitkarte": "Debit Mastercard, ab 1 CHF im Monat",
          "applePay": true,
          "abhebungen": "gratis an Bancomaten aller Kantonalbanken in CHF und EUR",
          "bargeldEinzahlen": "kostenlos am TKB-Automaten",
          "auslandAbheben": "5 CHF je Bezug",
          "auslandFremdAbheben": "5 CHF je Bezug",
          "auslandFremdZahlen": "1,50 CHF je Zahlung",
          "sepaKostenlos": true,
          "kundenservice": "Telefon, E-Mail",
          "filialen": true,
          "appIos": "4,7 / 5"
        },
        "quellen": {
          "applePay": {"url": "https://www.tkb.ch/private/produkte/zahlen/apple-pay", "stand": "25.12.2026", "hinweis": "Thurgauer Kantonalbank, gelesen am 25.12.2026: „Jetzt können Sie Apple Pay mit unseren TKB-Debit- und Kreditkarten verwenden.“"},
          "bargeldEinzahlen": {"url": "https://www.tkb.ch/.dam/c0eeea29-b2ad-4eaa-a0f7-005c514eada0/20170117_KOND0010_Einzelpreisliste_Basisdienstleitungen_Private_2.pdf", "stand": "25.12.2026", "hinweis": "Thurgauer Kantonalbank, gelesen am 25.12.2026: „Einzahlung am TKB Bancomat kostenlos | CHF auf ein CHF-Konto“ Preisliste Abschnitt 7. Münz-Ein-/Auszahlungen am Schalter für Kunden nicht bepreist, für Nicht-Kunden 3 %."},
          "auslandAbheben": {"url": "https://www.tkb.ch/.dam/c0eeea29-b2ad-4eaa-a0f7-005c514eada0/20170117_KOND0010_Einzelpreisliste_Basisdienstleitungen_Private_2.pdf", "stand": "25.12.2026", "hinweis": "Thurgauer Kantonalbank, gelesen am 25.12.2026: „Bargeldbezüge in Fremdwährungen an Nicht-Kantonalbanken im In- und Ausland CHF 5.–“ Preisliste Abschnitt 7. Bezüge in EUR ab CHF-Konto an Kantonal-Bancomaten in der Schweiz kostenlos. Zusatzleistung CHF 8/Monat macht Bezüge unlimitiert ohne TKB-Gebühren."},
          "auslandFremdAbheben": {"url": "https://www.tkb.ch/.dam/c0eeea29-b2ad-4eaa-a0f7-005c514eada0/20170117_KOND0010_Einzelpreisliste_Basisdienstleitungen_Private_2.pdf", "stand": "25.12.2026", "hinweis": "Thurgauer Kantonalbank, gelesen am 25.12.2026: „Bargeldbezüge in Fremdwährungen an Nicht-Kantonalbanken im In- und Ausland CHF 5.–“"},
          "auslandFremdZahlen": {"url": "https://www.tkb.ch/.dam/c0eeea29-b2ad-4eaa-a0f7-005c514eada0/20170117_KOND0010_Einzelpreisliste_Basisdienstleitungen_Private_2.pdf", "stand": "25.12.2026", "hinweis": "Thurgauer Kantonalbank, gelesen am 25.12.2026: „Bezahlen in der Schweiz kostenlos | im Ausland CHF 1.50 | im Internet kostenlos“ Zusatzleistung 'Unlimitiert kostenlose Zahlungen vor Ort im Ausland' CHF 6 im Monat. Das 'Factsheet Debit Mastercard Umrechnung' auf der Kartenseite wurde nicht gelesen."},
          "sepaKostenlos": {"url": "https://www.tkb.ch/.dam/c0eeea29-b2ad-4eaa-a0f7-005c514eada0/20170117_KOND0010_Einzelpreisliste_Basisdienstleitungen_Private_2.pdf", "stand": "25.12.2026", "hinweis": "Thurgauer Kantonalbank, gelesen am 25.12.2026: „2. Zahlungsverkehr Inland CHF/EUR | Privatkonten: TKB E-Banking Zahlungsauftrag kostenlos“ Dauerauftrag via E-Banking kostenlos; schriftliche Zahlungsaufträge CHF 20 je Posten; Instant-Zahlung CHF 3."},
          "kundenservice": {"url": "https://www.tkb.ch/hilfe-uebersicht/kontakt/wichtige-nummern", "stand": "25.12.2026", "hinweis": "Thurgauer Kantonalbank, gelesen am 25.12.2026: „Wir sind von Montag bis Freitag von 8 bis 18 Uhr für Sie erreichbar. (Inland max. CHF 0.08/Min.) Tel. 0848 111 444 ... Nachricht schreiben“ 'Nachricht schreiben' (Nachricht im Kundenportal/Formular), keine E-Mail-Adresse genannt. Chat: auf https://www.tkb.ch/hilfe-uebersicht/kontakt/wichtige-nummern und https://www.tkb.ch/private/produkte/konten-und-karten/konten-zum-zahlen/privatkonto nicht gefunden."},
          "filialen": {"url": "https://www.tkb.ch/private/services/bankwechselservice", "stand": "25.12.2026", "hinweis": "Thurgauer Kantonalbank, gelesen am 25.12.2026: „Geschäftsstellen und Beraterin/Berater finden ... Alle Geschäftsstellen“ Standortseite: https://www.tkb.ch/ueber-uns/die-tkb/standorte."},
          "appIos": {"url": "https://apps.apple.com/ch/app/olivia-mobile-banking-tkb/id533349239", "stand": "25.12.2026", "hinweis": "Thurgauer Kantonalbank, gelesen am 25.12.2026: „averageUserRating 4.675, userRatingCount 11836 (Apple-Suche, Land ch)“ Daneben 'TKB TWINT' 4,80 (13748) ist die Twint-App."},
          "zinsfreiAbStart": {
            "url": "https://www.tkb.ch/.dam/f6e83511-d1af-4faf-8ef0-4ce7d9578d5a/Konditionen_Konti_Sparen.pdf",
            "stand": "16.12.2026",
            "hinweis": "TKB, Konditionen Konti/Sparen, „Stand: 01.01.2026“, Servicekonti: „Privatkonto 0,000 %“."
          },
          "keinDispoAbStart": {
            "url": "https://www.tkb.ch/.dam/f6e83511-d1af-4faf-8ef0-4ce7d9578d5a/Konditionen_Konti_Sparen.pdf",
            "stand": "16.12.2026",
            "hinweis": "TKB, Konditionen Konti/Sparen, „Stand: 01.01.2026“: „Unsere Konti werden grundsätzlich auf der Basis von Guthaben geführt. Überzüge sind weder vorgesehen noch erwünscht. In besonderen Fällen setzt die Bank schriftlich vereinbarte Kreditlimiten aus.“ „Zinssätze für Schuldsaldi: … für Kontoüberzüge und Überschreitungen von Kreditlimiten 10,00 % pro Jahr (effektiver Jahreszins)“. Grün (Elias VG20-01, 01.12.2026, und DR33-02, 22.12.2026; LG3e): Ab Start wird kein Rahmen eingeräumt, ein Dispo nur auf Antrag oder ein Zins für ein ungeplantes Minus allein macht nicht gelb, wie bei Trade Republic."
          },
          "karteOhneKredit": {
            "url": "https://www.tkb.ch/private/produkte/konten-und-karten/konten-zum-zahlen/privatkonto",
            "stand": "16.12.2026",
            "hinweis": "TKB, Privatkonto, Produktdetails: „Debit Mastercard: Ja“, daneben getrennt „Kreditkarte: Ja“. Die Bank nennt die Karte Debit Mastercard."
          },
          "kontofuehrung": {
            "url": "https://www.tkb.ch/private/produkte/konten-und-karten/konten-zum-zahlen/privatkonto",
            "stand": "16.12.2026",
            "hinweis": "TKB, Privatkonto, Produktdetails: „Kontoführungsgebühr: kostenlos“. Zweite Seite (flexibel-kombinieren): „Alle TKB-Konten sind frei von Kontoführungsgebühren.“"
          },
          "debitkarte": {
            "url": "https://www.tkb.ch/private/produkte/konten-und-karten/konten-karten/flexibel-kombinieren",
            "stand": "16.12.2026",
            "hinweis": "TKB, Gratis Konto und Karten: „Karte: ab CHF 1.- pro Monat“; „Debit Mastercard ab CHF 1.– pro Monat“; „Weltweit gebührenfrei bezahlen: nur CHF 6.- pro Monat“."
          },
          "abhebungen": {
            "url": "https://www.tkb.ch/private/produkte/konten-und-karten/konten-karten/flexibel-kombinieren",
            "stand": "16.12.2026",
            "hinweis": "TKB, Gratis Konto und Karten: „Zahlungen im Inland und CHF- sowie EUR-Bargeldbezüge an Bancomaten aller Kantonalbanken sind gebührenfrei.“"
          }
        },
        "finanzPunkte": {
          "kontofuehrung": 15,
          "bankkarte": 0,
          "girocard": 0,
          "debitkarte": 0,
          "abheben": 4,
          "einzahlen": 1,
          "mobilesBezahlen": 4,
          "sepa": 4,
          "support": 4,
          "kontowechsel": 0,
          "app": 6,
          "ident": 0,
          "ohneBedingung": 4,
          "ausland": 3.5,
          "abzug": 0
        }
      },
      {
        "id": "akb-privatkonto-ch",
        "name": "Aargauische Kantonalbank",
        "produkt": "Privatkonto",
        "domain": "akb.ch",
        "haus": "akb",
        "werte": {
          "zinsfreiAbStart": "gut",
          "keinDispoAbStart": "gut",
          "karteOhneKredit": "gut",
          "kontofuehrung": "0 CHF",
          "debitkarte": "AKB Debit Mastercard, 0 CHF",
          "applePay": true,
          "abhebungen": "gratis an AKB-Automaten und Automaten aller Kantonalbanken in CHF und EUR",
          "bargeldEinzahlen": "kostenlos am Schalter",
          "auslandAbheben": "5 CHF je Bezug",
          "auslandFremdAbheben": "5 CHF je Bezug",
          "auslandFremdZahlen": "1,50 CHF je Zahlung",
          "sepaKostenlos": true,
          "kundenservice": "Telefon, Chat, E-Mail",
          "filialen": true,
          "appIos": "4,5 / 5"
        },
        "quellen": {
          "applePay": {"url": "https://www.akb.ch/private/bezahlen/debitkarten/debit-mastercard", "stand": "25.12.2026", "hinweis": "Aargauische Kantonalbank, gelesen am 25.12.2026: „Ihre Debit Mastercard ... lässt sich problemlos mit der entsprechenden Mobile-Payment-Lösung (Apple Pay, Samsung Pay, Google Pay etc.) verknüpfen.“"},
          "bargeldEinzahlen": {"url": "https://www.akb.ch/documents/30573/89695/leistungen-preise-privatkunden.pdf", "stand": "25.12.2026", "hinweis": "Aargauische Kantonalbank, gelesen am 25.12.2026: „Barverkehr CHF | Ein- und Auszahlung kostenlos“ Seite 9. Einzahlung am AKB-Automaten: Bancomat der AKB nimmt laut Preisliste nicht eigens genannt; 'Bargeldbezüge an AKB-Automaten kostenlos'. Wo man einzahlen kann, steht in der Preisliste nicht."},
          "sepaKostenlos": {"url": "https://www.akb.ch/documents/30573/89695/leistungen-preise-privatkunden.pdf", "stand": "25.12.2026", "hinweis": "Aargauische Kantonalbank, gelesen am 25.12.2026: „Zahlungsausgänge Inland in CHF und Fremdwährung: e-Banking Privatkonten kostenlos | Papierform CHF 25“ Seite 7. Instant-Zahlung CHF 2; Daueraufträge Inland e-Banking kostenlos."},
          "kundenservice": {"url": "https://www.akb.ch/kundencenter/kontakt", "stand": "25.12.2026", "hinweis": "Aargauische Kantonalbank, gelesen am 25.12.2026: „Telefonnummern für Beratung und Unterstützung e-Banking, Mobile Banking ... Montag bis Freitag: 7.30–20.00 Uhr* Samstag: 9.00–12.00, 13.00–16.00 Uhr* +41 62 835 77 99“ Kopfzeile der Seite: Telefon, Kontakt, Chat, Standorte, Termin, Notfall; Mensch oder Assistent im Chat nicht angegeben. E-Mail/Nachricht: 'Kontaktformulare ... Für allgemeine Anfragen und neue Anliegen Kontakt aufnehmen' und sicheres Postfach im e-Banking; keine E-Mail-Adresse genannt."},
          "filialen": {"url": "https://www.akb.ch/kundencenter/kontakt", "stand": "25.12.2026", "hinweis": "Aargauische Kantonalbank, gelesen am 25.12.2026: „Geschäftsstellen & Bancomaten“ Menüpunkt 'Geschäftsstellen & Bancomaten' und Seite https://www.akb.ch/kundencenter/kontakt/standorte; 'Termin anfragen'."},
          "appIos": {"url": "https://apps.apple.com/ch/app/akb-mobile-banking/id674020585", "stand": "25.12.2026", "hinweis": "Aargauische Kantonalbank, gelesen am 25.12.2026: „averageUserRating 4.521, userRatingCount 7694 (Apple-Suche, Land ch)“ Daneben 'AKB TWINT' 4,80 (12629) ist die Twint-App."},
          "keinDispoAbStart": {
            "url": "https://www.akb.ch/documents/30573/89695/basisdokumente.pdf",
            "stand": "16.12.2026",
            "hinweis": "AKB, Basisdokumente, Bedingungen AKB Debit Mastercard, Ziff. 7: „Die Karte darf nur verwendet werden, wenn auf dem Konto die erforderliche Deckung (Guthaben oder zugesprochene Kreditlimite) vorhanden ist.“ Ziff. 8: „Trotz der Überprüfung des aktuellen Kontosaldos zum Zeitpunkt bzw. bei der Reservierung der Zahlung kann es je nach Wechselkurs bei der definitiven Buchung dazu führen, dass der Kontosaldo ins Minus fällt. Ebenso kann bei einer Sammelbuchung der resultierende Gesamtbetrag den Kontosaldo zum Zeitpunkt der Buchung des Gesamtbetrags übersteigen, sodass auf dem Konto ein Minussaldo resultiert.“ Kein Rahmen bei Eröffnung belegt. Grün (Elias VG20-01, 01.12.2026, und DR33-02, 22.12.2026; LG3e): Ab Start wird kein Rahmen eingeräumt, ein Dispo nur auf Antrag oder ein Zins für ein ungeplantes Minus allein macht nicht gelb, wie bei Trade Republic."
          },
          "zinsfreiAbStart": {
            "url": "https://www.akb.ch/documents/30573/89699/zinssaetze-private.pdf",
            "stand": "16.12.2026",
            "hinweis": "AKB, Zinssätze Private, „Gültig ab 1. Juli 2025“: „Privatkonto CHF 0,00 %“. Produktseite (https://www.akb.ch/private/konten/privatkonten/chf): „Zinssatz: 0,00%“."
          },
          "karteOhneKredit": {
            "url": "https://www.akb.ch/documents/30573/89695/leistungen-preise-privatkunden.pdf",
            "stand": "16.12.2026",
            "hinweis": "AKB, Leistungen und Preise – Private (PDF, Stand Januar 2026), Abschnitt Kartendienstleistungen: „AKB Debit Mastercard … Privatkonten: Monatsgebühr kostenlos“. Die Bank nennt die Karte Debit Mastercard."
          },
          "kontofuehrung": {
            "url": "https://www.akb.ch/documents/30573/89695/leistungen-preise-privatkunden.pdf",
            "stand": "16.12.2026",
            "hinweis": "AKB, Leistungen und Preise – Private, „Kontoführung / -abschluss • Konto in CHF: kostenlos“ (Privatkonten). Produktseite: „Kontoführung und -abschluss kostenlos“."
          },
          "debitkarte": {
            "url": "https://www.akb.ch/documents/30573/89695/leistungen-preise-privatkunden.pdf",
            "stand": "16.12.2026",
            "hinweis": "AKB, Leistungen und Preise – Private: „AKB Debit Mastercard … Monatsgebühr kostenlos“, „Ersatzkarte kostenlos“, „Sperrung kostenlos“. Produktseite: „Kostenlose Debitkarte“."
          },
          "abhebungen": {
            "url": "https://www.akb.ch/documents/30573/89695/leistungen-preise-privatkunden.pdf",
            "stand": "16.12.2026",
            "hinweis": "AKB, Leistungen und Preise – Private, AKB Debit Mastercard: „Bargeldbezug an AKB-Automaten in CHF und EUR: kostenlos“, „Bargeldbezug an Automaten aller Kantonalbanken in CHF und EUR: kostenlos“, „Bargeldbezug in der Schweiz an Fremdautomaten in CHF und EUR: CHF 2“."
          },
          "auslandAbheben": {
            "url": "https://www.akb.ch/documents/30573/89695/leistungen-preise-privatkunden.pdf",
            "stand": "16.12.2026",
            "hinweis": "AKB, Leistungen und Preise – Private: „Bargeldbezug im Ausland: CHF 5“ (zuzüglich evtl. Fremdgebühren)."
          },
          "auslandFremdAbheben": {
            "url": "https://www.akb.ch/documents/30573/89695/leistungen-preise-privatkunden.pdf",
            "stand": "16.12.2026",
            "hinweis": "AKB, Leistungen und Preise – Private: „Bargeldbezug im Ausland: CHF 5“ (zuzüglich evtl. Fremdgebühren), AKB hat keine eigenen Automaten im Ausland."
          },
          "auslandFremdZahlen": {
            "url": "https://www.akb.ch/documents/30573/89695/leistungen-preise-privatkunden.pdf",
            "stand": "16.12.2026",
            "hinweis": "AKB, Leistungen und Preise – Private: „Bargeldlos zahlen im Ausland: CHF 1.50“ (zuzüglich evtl. Fremdgebühren)."
          }
        },
        "finanzPunkte": {
          "kontofuehrung": 15,
          "bankkarte": 10,
          "girocard": 0,
          "debitkarte": 5,
          "abheben": 4,
          "einzahlen": 1,
          "mobilesBezahlen": 4,
          "sepa": 4,
          "support": 4,
          "kontowechsel": 0,
          "app": 6,
          "ident": 0,
          "ohneBedingung": 4,
          "ausland": 3.5,
          "abzug": 0
        }
      },
      {
        "id": "zugerkb-privatkonto-fix-ch",
        "name": "Zuger Kantonalbank",
        "produkt": "Privatkonto fix.",
        "domain": "zugerkb.ch",
        "haus": "zugerkb",
        "werte": {
          "zinsfreiAbStart": "gut",
          "keinDispoAbStart": "gut",
          "karteOhneKredit": "gut",
          "kontofuehrung": "0 CHF (Konto-Set fix., komplett digital)",
          "debitkarte": "Debitkarte (virtuell), 0 CHF",
          "applePay": true,
          "abhebungen": "gratis an Kantonalbank-Automaten (virtuelle Karte nur an NFC-fähigen Automaten)",
          "bargeldEinzahlen": "an Automaten in der Selbstbedienung, Preis nicht genannt",
          "auslandAbheben": "5 CHF je Bezug",
          "auslandFremdAbheben": "5 CHF je Bezug",
          "auslandFremdZahlen": "1,50 CHF je Einkauf",
          "sepaKostenlos": true,
          "kundenservice": "Telefon, Chat, E-Mail",
          "filialen": true,
          "appIos": "4,5 / 5"
        },
        "quellen": {
          "applePay": {"url": "https://www.zugerkb.ch/private/zahlen-und-sparen/mobile-payment", "stand": "25.12.2026", "hinweis": "Zuger Kantonalbank, gelesen am 25.12.2026: „Jetzt können Sie Apple Pay mit ZugerKB Debit- und Kreditkarten verwenden.“ Das Konto-Set fix. nennt: 'Sie nutzen hauptsächlich mobile Bezahllösungen wie TWINT und Mobile Payment.'"},
          "bargeldEinzahlen": {"url": "https://www.zugerkb.ch/docs/default-source/broschueren/factsheet-konto-set-fix.pdf", "stand": "25.12.2026", "hinweis": "Zuger Kantonalbank, gelesen am 25.12.2026: „Bargeldservices in der Bank, wie zum Beispiel Einzahlungen oder der An- und Verkauf von Fremdwährungen, sind für Kundinnen und Kunden mit einem Konto-Set fix. nicht vorgesehen. Sofern möglich, können diese Services an Automaten in der Selbstbedienung oder online abgewickelt werden.“ Standardpricing (Brochure): 'Bargeldeinzahlungen an Zuger Kantonalbank Automaten kostenlos' (https://www.zugerkb.ch/docs/default-source/broschueren/konditionen-basisgeschaeft-fuer-privatkunden.pdf)."},
          "auslandFremdZahlen": {"url": "https://www.zugerkb.ch/docs/default-source/broschueren/konditionen-basisgeschaeft-fuer-privatkunden.pdf", "stand": "25.12.2026", "hinweis": "Zuger Kantonalbank, gelesen am 25.12.2026: „Einkauf in CHF in der Schweiz kostenlos | Einkauf im Ausland CHF 1.50“ Das Konto-Set fix.-Factsheet nennt diese Zeile nicht, es verweist auf das Standardpricing der Debitkarte ('Für alle hier nicht aufgeführten Dienstleistungen ... gilt das Standardpricing ... der Debitkarte in CHF gemäss der Broschüre')."},
          "kundenservice": {"url": "https://www.zugerkb.ch/service-kontakt/kontakt-und-geschaeftsstellen/telefon", "stand": "25.12.2026", "hinweis": "Zuger Kantonalbank, gelesen am 25.12.2026: „Unser Beratungsteam ist montags bis freitags von 08.00 bis 18.00 Uhr gerne für Sie da. ... Starten Sie einen Chat mit uns. Unsere virtuelle Assistenz Mona hilft Ihnen auch ausserhalb der Öffnungszeiten weiter. | Private: 041 709 11 11“ Chat: virtuelle Assistenz 'Mona' ausserhalb der Zeiten; Online-Geschäftsstelle bietet 'Chat, Audio- und Videoanruf' (https://www.zugerkb.ch/service-kontakt/kontakt-und-geschaeftsstellen/online-geschaeftsstelle). E-Mail: Kontaktformular (https://www.zugerkb.ch/service-kontakt/kontakt-und-geschaeftsstellen/kontaktformular), keine Adresse genannt."},
          "filialen": {"url": "https://www.zugerkb.ch/service-kontakt/kontakt-und-geschaeftsstellen/geschaeftsstellen", "stand": "25.12.2026", "hinweis": "Zuger Kantonalbank, gelesen am 25.12.2026: „Die Zuger Kantonalbank ... In ihren Geschäftsstellen im ganzen Kanton Zug bietet sie das gesamte Geschäftsspektrum einer Universalbank an. ... mit 50 Bancomaten und 15 Selbstbedienungszonen präsent.“ Das Konto-Set fix. nutzt keine Schalter-Dienstleistungen."},
          "appIos": {"url": "https://apps.apple.com/ch/app/zugerkb-banking/id6745021837", "stand": "25.12.2026", "hinweis": "Zuger Kantonalbank, gelesen am 25.12.2026: „averageUserRating 4.52, userRatingCount 1663 (Apple-Suche, Land ch)“ Daneben 'ZugerKB TWINT' 4,80 (9958) ist die Twint-App."},
          "zinsfreiAbStart": {
            "url": "https://www.zugerkb.ch/docs/default-source/broschueren/guthabenverzinsung-im-ueberblick.pdf",
            "stand": "16.12.2026",
            "hinweis": "Zuger Kantonalbank, Guthabenverzinsung im Überblick, „gültig ab 1. August 2026“: „Privatkonto in CHF / Privatkonto fix.: keine Verzinsung“. Produktseite Privatkonto fix.: „Zinssatz derzeit 0,00 %“."
          },
          "keinDispoAbStart": {
            "url": "https://www.zugerkb.ch/private/zahlen-und-sparen/konten/privatkonto-fix",
            "stand": "16.12.2026",
            "hinweis": "Zuger Kantonalbank, Privatkonto fix., Zinsen & Preise: „Überzugszins 10,00 %“. Fußnote Guthabenverzinsung: „Der Überzugszins beträgt 10 %.“ Es steht kein Rahmen bei Eröffnung da. Grün (Elias VG20-01, 01.12.2026, und DR33-02, 22.12.2026; LG3e): Ab Start wird kein Rahmen eingeräumt, ein Dispo nur auf Antrag oder ein Zins für ein ungeplantes Minus allein macht nicht gelb, wie bei Trade Republic."
          },
          "karteOhneKredit": {
            "url": "https://www.zugerkb.ch/docs/default-source/broschueren/factsheet-konto-set-fix.pdf",
            "stand": "16.12.2026",
            "hinweis": "Zuger Kantonalbank, Factsheet Konto-Set fix.: „Debitkarte (virtuell)“; „Ein Privatkonto und eine virtuelle Debitkarte decken Ihre Bedürfnisse ab.“"
          },
          "kontofuehrung": {
            "url": "https://www.zugerkb.ch/docs/default-source/broschueren/factsheet-konto-set-fix.pdf",
            "stand": "16.12.2026",
            "hinweis": "Zuger Kantonalbank, Factsheet Konto-Set fix.: „Kontoführung pro Monat: kostenlos“; „Preis Konto-Set pro Monat: kostenlos“. Konditionen im Basisgeschäft (gültig ab 1. Januar 2026): „Kontoführung: Kostenlos beim Privatkonto fix., übrige CHF 5.– pro Monat“."
          },
          "debitkarte": {
            "url": "https://www.zugerkb.ch/docs/default-source/broschueren/factsheet-konto-set-fix.pdf",
            "stand": "16.12.2026",
            "hinweis": "Zuger Kantonalbank, Factsheet Konto-Set fix.: „Debitkarte (virtuell): Jahresgebühr für 1 Hauptkarte: kostenlos“."
          },
          "abhebungen": {
            "url": "https://www.zugerkb.ch/docs/default-source/broschueren/factsheet-konto-set-fix.pdf",
            "stand": "16.12.2026",
            "hinweis": "Zuger Kantonalbank, Factsheet Konto-Set fix.: „Bezüge an Kantonalbank-Automaten: kostenlos“; „Bezüge an Automaten von Nicht-Kantonalbanken in der Schweiz: CHF 2.– pro Bezug“; Fußnote: „Bargeldtransaktionen an Automaten sind mit der virtuellen Karte nur möglich, wenn der Automat NFC-fähig ist.“ Bargeldservice in der Bank „nicht vorgesehen“."
          },
          "auslandAbheben": {
            "url": "https://www.zugerkb.ch/docs/default-source/broschueren/factsheet-konto-set-fix.pdf",
            "stand": "16.12.2026",
            "hinweis": "Zuger Kantonalbank, Factsheet Konto-Set fix.: „Bezüge an Automaten im Ausland: CHF 5.– pro Bezug“."
          },
          "auslandFremdAbheben": {
            "url": "https://www.zugerkb.ch/docs/default-source/broschueren/factsheet-konto-set-fix.pdf",
            "stand": "16.12.2026",
            "hinweis": "Zuger Kantonalbank, Factsheet Konto-Set fix.: „Bezüge an Automaten im Ausland: CHF 5.– pro Bezug“."
          },
          "sepaKostenlos": {
            "url": "https://www.zugerkb.ch/docs/default-source/broschueren/factsheet-konto-set-fix.pdf",
            "stand": "16.12.2026",
            "hinweis": "Zuger Kantonalbank, Factsheet Konto-Set fix., Zahlungsverkehr: „Vergütung über E-Banking: kostenlos“; „Erfassung/Mutation/Löschung Dauerauftrag Schweiz und Ausland über E-Banking: kostenlos“."
          }
        },
        "finanzPunkte": {
          "kontofuehrung": 15,
          "bankkarte": 10,
          "girocard": 0,
          "debitkarte": 5,
          "abheben": 2,
          "einzahlen": 0.5,
          "mobilesBezahlen": 4,
          "sepa": 4,
          "support": 4,
          "kontowechsel": 0,
          "app": 6,
          "ident": 0,
          "ohneBedingung": 0,
          "ausland": 3.5,
          "abzug": 0
        }
      },
      {
        "id": "bcge-privatkonto-ch",
        "name": "Banque Cantonale de Genève",
        "produkt": "Compte BCGE Privé",
        "domain": "bcge.ch",
        "haus": "bcge",
        "werte": {
          "zinsfreiAbStart": "gut",
          "keinDispoAbStart": "gut",
          "karteOhneKredit": "gut",
          "kontofuehrung": "4 CHF im Monat",
          "debitkarte": "Debit Mastercard BCGE, 50 CHF im Jahr",
          "applePay": true,
          "abhebungen": "gratis an BCGE-Bancomaten und im Netz der Kantonalbanken in CHF und EUR",
          "bargeldEinzahlen": "kostenlos an BCGE-Bancomaten",
          "auslandAbheben": "5 CHF je Bezug",
          "auslandFremdAbheben": "5 CHF je Bezug",
          "auslandFremdZahlen": "1,25 %, mindestens 1 CHF",
          "sepaKostenlos": true,
          "kundenservice": "Telefon, E-Mail",
          "filialen": true,
          "appIos": "4,8 / 5"
        },
        "quellen": {
          "applePay": {"url": "https://www.bcge.ch/en/dmc", "stand": "25.12.2026", "hinweis": "Banque Cantonale de Genève, gelesen am 25.12.2026: „Where can I save my card? ... Apple Pay : Yes“"},
          "auslandFremdZahlen": {"url": "https://www.bcge.ch/documents/395713/396740/BCGE_brochure_tarif_conditions_paiement.pdf", "stand": "25.12.2026", "hinweis": "Banque Cantonale de Genève, gelesen am 25.12.2026: „Paiement, A l'étranger: 1.25% du montant, min. CHF 1 (jusqu'à 25 ans révolus hors conditions particulières: 0.75% du montant, min. CHF 0.50)“ In der Schweiz: Gratuit. Kein getrennter Kurszuschlag im Tarif genannt. Gratis: false."},
          "sepaKostenlos": {"url": "https://www.bcge.ch/documents/395713/396740/BCGE_brochure_tarif_conditions_paiement.pdf", "stand": "25.12.2026", "hinweis": "Banque Cantonale de Genève, gelesen am 25.12.2026: „Paiement en Suisse en CHF | Ordre de paiement ... Netbanking et Mobile Netbanking: Gratuit“ Papierauftrag CHF 10 je Zahlung."},
          "kundenservice": {"url": "https://www.bcge.ch/en/contact", "stand": "25.12.2026", "hinweis": "Banque Cantonale de Genève, gelesen am 25.12.2026: „Telephone 058 211 21 00 We are available to assist you Monday to Friday from 7.30 am to 7.30 pm, Saturday from 9am to 4pm and Sunday from 9am to 1pm.“ E-Mail: Kontaktformular mit Feld 'e-mail' auf derselben Seite. Chat: auf Kontakt-, Konten- und Startseite nicht gefunden (https://www.bcge.ch/en/contact, /en/gestion-quotidien, /en/)."},
          "filialen": {"url": "https://www.bcge.ch/en/agences-et-bancomats-bcge", "stand": "25.12.2026", "hinweis": "Banque Cantonale de Genève, gelesen am 25.12.2026: „Stopping by? Find your nearest branch and meet with one of our client advisers. Find a branch“ Standortseite 'BCGE branches and ATMs'."},
          "appIos": {"url": "https://apps.apple.com/ch/app/bcge-mobile-netbanking/id6670398598", "stand": "25.12.2026", "hinweis": "Banque Cantonale de Genève, gelesen am 25.12.2026: „averageUserRating 4.76815, userRatingCount 1777 (Apple-Suche, Land ch)“ Daneben 'BCGE Twint' 4,82 (14190), das ist die Twint-App, nicht das Banking."},
          "zinsfreiAbStart": {
            "url": "https://www.bcge.ch/documents/395713/396740/BCGE_brochure_taux_comptes.pdf",
            "stand": "16.12.2026",
            "hinweis": "BCGE, Brochure des taux des comptes, „Taux en vigueur 01.11.2026“: „BCGE Privé CHF 0.00 %, Limite de rémunération illimitée“."
          },
          "keinDispoAbStart": {
            "url": "https://www.bcge.ch/documents/395713/396740/BCGE_brochure_taux_comptes.pdf",
            "stand": "16.12.2026",
            "hinweis": "BCGE, Brochure des taux des comptes (01.11.2026), Fußnote 3 zu „BCGE Privé CHF“: „Taux découvert: 11.5%“. Tarifbroschüre (https://www.bcge.ch/documents/395713/396740/BCGE_brochure_tarif_conditions_paiement.pdf, ab 01.01.2026): „Frais de régularisation CHF 20/incident“. Ein Rahmen bei Eröffnung steht nicht da. Grün (Elias VG20-01, 01.12.2026, und DR33-02, 22.12.2026; LG3e): Ab Start wird kein Rahmen eingeräumt, ein Dispo nur auf Antrag oder ein Zins für ein ungeplantes Minus allein macht nicht gelb, wie bei Trade Republic."
          },
          "karteOhneKredit": {
            "url": "https://www.bcge.ch/documents/395713/396740/BCGE_brochure_tarif_conditions_paiement.pdf",
            "stand": "16.12.2026",
            "hinweis": "BCGE, Tarife und Bedingungen ab 01.01.2026, Compte BCGE Privé: „Carte Debit Mastercard BCGE“, getrennt von „Carte de crédit ou carte prépayée“. Die Bank nennt die Karte Debit Mastercard."
          },
          "kontofuehrung": {
            "url": "https://www.bcge.ch/documents/395713/396740/BCGE_brochure_tarif_conditions_paiement.pdf",
            "stand": "16.12.2026",
            "hinweis": "BCGE, Tarife und Bedingungen ab 01.01.2026: „BCGE Privé: Forfait de tenue de compte CHF 4/mois“ (BCGE Privé 12-25: „Gratuit“ bis 25 Jahre)."
          },
          "debitkarte": {
            "url": "https://www.bcge.ch/documents/395713/396740/BCGE_brochure_tarif_conditions_paiement.pdf",
            "stand": "16.12.2026",
            "hinweis": "BCGE, Tarife und Bedingungen ab 01.01.2026, Cartes: „Carte Debit Mastercard BCGE/Stu: Cotisation annuelle CHF 50“; im Angebot Duo „gratuite la 1re année“."
          },
          "abhebungen": {
            "url": "https://www.bcge.ch/documents/395713/396740/BCGE_brochure_tarif_conditions_paiement.pdf",
            "stand": "16.12.2026",
            "hinweis": "BCGE, Tarife und Bedingungen ab 01.01.2026: „Retrait aux bancomats BCGE et réseau des banques cantonales (CHF, EUR): Gratuit“; „Retrait aux bancomats d’autres banques en Suisse: CHF 2“."
          },
          "bargeldEinzahlen": {
            "url": "https://www.bcge.ch/documents/395713/396740/BCGE_brochure_tarif_conditions_paiement.pdf",
            "stand": "16.12.2026",
            "hinweis": "BCGE, Tarife und Bedingungen ab 01.01.2026: „Versement aux bancomats BCGE (CHF, EUR): Gratuit“."
          },
          "auslandAbheben": {
            "url": "https://www.bcge.ch/documents/395713/396740/BCGE_brochure_tarif_conditions_paiement.pdf",
            "stand": "16.12.2026",
            "hinweis": "BCGE, Tarife und Bedingungen ab 01.01.2026: „A l’étranger: CHF 5/retrait“."
          },
          "auslandFremdAbheben": {
            "url": "https://www.bcge.ch/documents/395713/396740/BCGE_brochure_tarif_conditions_paiement.pdf",
            "stand": "16.12.2026",
            "hinweis": "BCGE, Tarife und Bedingungen ab 01.01.2026: „A l’étranger: CHF 5/retrait“."
          }
        },
        "finanzPunkte": {
          "kontofuehrung": 3,
          "bankkarte": 0,
          "girocard": 0,
          "debitkarte": 0,
          "abheben": 4,
          "einzahlen": 1,
          "mobilesBezahlen": 4,
          "sepa": 4,
          "support": 4,
          "kontowechsel": 0,
          "app": 6,
          "ident": 0,
          "ohneBedingung": 0,
          "ausland": 3.5,
          "abzug": 0
        }
      },
      {
        "id": "bcvs-privatkonto-ch",
        "name": "Banque Cantonale du Valais",
        "produkt": "Compte Privé",
        "domain": "bcvs.ch",
        "haus": "bcvs",
        "werte": {
          "zinsfreiAbStart": "gut",
          "keinDispoAbStart": "gut",
          "karteOhneKredit": "gut",
          "kontofuehrung": "4 CHF im Monat",
          "debitkarte": "Debit Mastercard, 50 CHF im Jahr",
          "applePay": true,
          "abhebungen": "gratis an Bancomaten der BCVs und der Kantonalbanken, 2 CHF an anderen",
          "bargeldEinzahlen": "kostenlos am Schalter",
          "auslandAbheben": "5 CHF je Bezug",
          "auslandFremdAbheben": "5 CHF je Bezug",
          "auslandFremdZahlen": "1,50 CHF je Zahlung",
          "sepaKostenlos": true,
          "kundenservice": "Telefon, Chat, E-Mail",
          "filialen": true,
          "appIos": "4,4 / 5"
        },
        "quellen": {
          "applePay": {"url": "https://www.bcvs.ch/prives/comptes-cartes/cartes-de-paiement/carte-debit-mastercard", "stand": "25.12.2026", "hinweis": "Banque Cantonale du Valais, gelesen am 25.12.2026: „Activez votre carte sur vos applications de paiements mobiles ... Disponible avec Apple Pay, Google Pay™, Samsung Pay, Fitbit Pay, Garmin Pay™ et Swatch Pay.“"},
          "bargeldEinzahlen": {"url": "https://www.bcvs.ch/fileadmin/user_upload/site/publications/brochures-bcvs/tarif-frais/FR/BCVs_Tarif_des_frais.pdf", "stand": "25.12.2026", "hinweis": "Banque Cantonale du Valais, gelesen am 25.12.2026: „Retrait / Versement au guichet en CHF: CHF 3.– / Gratuit“ Seite Karte: 'Dans plusieurs de nos succursales, vous pourrez effectuer des versements sur votre compte ... au moyen de nos appareils automatiques de versement, les Versomats.' Preis für Versomat nicht genannt. Schalterbezug CHF 3."},
          "auslandFremdZahlen": {"url": "https://www.bcvs.ch/prives/comptes-cartes/cartes-de-paiement/carte-debit-mastercard", "stand": "25.12.2026", "hinweis": "Banque Cantonale du Valais, gelesen am 25.12.2026: „Achats à l'étranger (en ligne ou point de vente): CHF 1.50.-/opération“ Tarif: 'Achat à l'étranger CHF 1.50'. Kein Kurszuschlag genannt. Gratis: false."},
          "sepaKostenlos": {"url": "https://www.bcvs.ch/fileadmin/user_upload/site/publications/brochures-bcvs/tarif-frais/FR/BCVs_Tarif_des_frais.pdf", "stand": "25.12.2026", "hinweis": "Banque Cantonale du Valais, gelesen am 25.12.2026: „E-banking / e-Link / LSV, Ordre e-banking, En CHF en Suisse: Gratuit“ Ordre ordinaire (Papier) CHF 30."},
          "kundenservice": {"url": "https://www.bcvs.ch/prives/e-services/securite-/-aide/aide-e-services", "stand": "25.12.2026", "hinweis": "Banque Cantonale du Valais, gelesen am 25.12.2026: „Support digital banking Contact 0848 765 765 ... Contacter un conseiller ... Chat“ Chat-Eintrag in der Kopfzeile der Seite ('Contacter un conseiller / Chat'); Art (Mensch oder Assistent) nicht geprüft, die Seite zeigt auch 'Assistant IA'. E-Mail: Kontaktformular (https://www.bcvs.ch/contact-2) und sichere Nachricht im E-Banking."},
          "filialen": {"url": "https://www.bcvs.ch/prives/comptes-cartes/comptes-prives/compte-prive-des-26-ans", "stand": "25.12.2026", "hinweis": "Banque Cantonale du Valais, gelesen am 25.12.2026: „Rendez-vous dans l'un de nos points de vente, nos conseillers vous remettront les documents nécessaires pour l'ouverture de votre compte à la BCVs.“ Standortsuche 'Agences & Bancomats' auf bcvs.ch."},
          "appIos": {"url": "https://apps.apple.com/ch/app/wkb-mobile-banking/id6670311260", "stand": "25.12.2026", "hinweis": "Banque Cantonale du Valais, gelesen am 25.12.2026: „averageUserRating 4.42253, userRatingCount 213 (Apple-Suche, Land ch)“ Die App der Bank (BCVs, deutsch WKB) heisst im Store 'WKB Mobile Banking'."},
          "zinsfreiAbStart": {
            "url": "https://www.bcvs.ch/prives/comptes-cartes/comptes-prives/compte-prive-des-26-ans",
            "stand": "16.12.2026",
            "hinweis": "BCVs, Compte Privé (dès 26 ans), Taux & Conditions: „Taux d'intérêts jusqu'à CHF 250'000.- 0 %“, „Dès CHF 250'000.- 0 %“, „Au-delà de CHF 500'000.- 0 %“. Die Seite trägt kein Datum."
          },
          "keinDispoAbStart": {
            "url": "https://www.bcvs.ch/fileadmin/user_upload/site/publications/brochures-bcvs/prives/comptes/FR/Brochure_BCVs_Gamme_de_Comptes.pdf",
            "stand": "16.12.2026",
            "hinweis": "BCVs, Brochure Gamme de Comptes (PDF vom 14.08.2026): „Pour toute position débitrice sur le compte, des intérêts débiteurs et commissions sont perçus.“ Tarif des frais (PDF vom 05.06.2026): Zeile „Frais de dépassement (solde débiteur)“. AGB: „un découvert sur le compte, même momentané, n'est pas autorisé“ (Zuordnung im zweispaltigen PDF nicht eindeutig, deshalb nicht allein verwendet). Kein Rahmen bei Eröffnung. Grün (Elias VG20-01, 01.12.2026, und DR33-02, 22.12.2026; LG3e): Ab Start wird kein Rahmen eingeräumt, ein Dispo nur auf Antrag oder ein Zins für ein ungeplantes Minus allein macht nicht gelb, wie bei Trade Republic."
          },
          "karteOhneKredit": {
            "url": "https://www.bcvs.ch/prives/comptes-cartes/comptes-prives/compte-prive-des-26-ans",
            "stand": "16.12.2026",
            "hinweis": "BCVs, Compte Privé: „Carte Debit Mastercard … Debit Mastercard, optez pour la facilité“, getrennt von „Carte de crédit Visa et Mastercard“. Die Bank nennt die Karte Debit Mastercard."
          },
          "kontofuehrung": {
            "url": "https://www.bcvs.ch/prives/comptes-cartes/comptes-prives/compte-prive-des-26-ans",
            "stand": "16.12.2026",
            "hinweis": "BCVs, Compte Privé, Taux & Conditions: „Frais de gestion du compte (ouverture, frais d'écritures, frais de relevé, frais de bouclement, attestation fiscale): Forfait mensuel de CHF 4.-“."
          },
          "debitkarte": {
            "url": "https://www.bcvs.ch/fileadmin/user_upload/site/publications/brochures-bcvs/tarif-frais/FR/BCVs_Tarif_des_frais.pdf",
            "stand": "16.12.2026",
            "hinweis": "BCVs, Tarif des frais (PDF vom 05.06.2026), Cartes: „Debit Mastercard BCVS: Cotisation annuelle (hors formules Conto Packs) CHF 50.-“."
          },
          "abhebungen": {
            "url": "https://www.bcvs.ch/prives/comptes-cartes/comptes-prives/compte-prive-des-26-ans",
            "stand": "16.12.2026",
            "hinweis": "BCVs, Compte Privé: „Retraits au Bancomat: Gratuit sur le réseau Bancomat BCVs et Banques Cantonales; CHF 2.- par retrait sur les Postomat et Bancomat d'autres établissements bancaires“."
          },
          "auslandAbheben": {
            "url": "https://www.bcvs.ch/fileadmin/user_upload/site/publications/brochures-bcvs/tarif-frais/FR/BCVs_Tarif_des_frais.pdf",
            "stand": "16.12.2026",
            "hinweis": "BCVs, Tarif des frais (PDF vom 05.06.2026), Debit Mastercard: „Retrait à l’étranger CHF 5.-“."
          },
          "auslandFremdAbheben": {
            "url": "https://www.bcvs.ch/fileadmin/user_upload/site/publications/brochures-bcvs/tarif-frais/FR/BCVs_Tarif_des_frais.pdf",
            "stand": "16.12.2026",
            "hinweis": "BCVs, Tarif des frais (PDF vom 05.06.2026), Debit Mastercard: „Retrait à l’étranger CHF 5.-“."
          }
        },
        "finanzPunkte": {
          "kontofuehrung": 3,
          "bankkarte": 0,
          "girocard": 0,
          "debitkarte": 0,
          "abheben": 4,
          "einzahlen": 1,
          "mobilesBezahlen": 4,
          "sepa": 4,
          "support": 4,
          "kontowechsel": 0,
          "app": 4,
          "ident": 0,
          "ohneBedingung": 0,
          "ausland": 3.5,
          "abzug": 0
        }
      },
      {
        "id": "bank-wir-privatkonto-top-ch",
        "name": "Bank WIR",
        "produkt": "Privatkonto top (Bankpaket top)",
        "domain": "wir.ch",
        "haus": "wir",
        "werte": {
          "zinsfreiAbStart": "gut",
          "keinDispoAbStart": "gut",
          "karteOhneKredit": "gut",
          "kontofuehrung": null,
          "debitkarte": "Debit Mastercard, 0 CHF",
          "applePay": true,
          "abhebungen": "24 Bezüge im Jahr gratis, danach 2 CHF je Bezug",
          "bargeldEinzahlen": null,
          "auslandAbheben": "24 Bezüge im Jahr gratis, danach 2 CHF",
          "auslandFremdAbheben": "24 Bezüge im Jahr gratis, danach 2 CHF",
          "auslandFremdZahlen": "0 %, ohne Wechselkurszuschlag",
          "sepaKostenlos": true,
          "kundenservice": "Telefon, Chat, E-Mail",
          "filialen": true,
          "appIos": "4,0 / 5"
        },
        "quellen": {
          "applePay": {"url": "https://www.wir.ch/de/privatkunden/konto-karten/bankpaket-top/", "stand": "25.12.2026", "hinweis": "Bank WIR, gelesen am 25.12.2026: „Deine Debit Mastercard kannst du auch in Apple Pay, Google Pay oder Samsung Pay hinterlegen.“"},
          "auslandAbheben": {"url": "https://www.wir.ch/fileadmin/downloads/Informationen/zinsen-konditionen-bank-wir-de.pdf", "stand": "25.12.2026", "hinweis": "Bank WIR, gelesen am 25.12.2026: „Fremdwährungsbezüge Interbankenkurs ohne Zuschlag, kommissionsfrei; 24 Bankomat-Bezüge p.a. im In- und Ausland kostenlos; ab dem 25. Bezug 2 CHF“ Gratis nur bis 24 Bezüge im Jahr, danach 2 CHF. Gratis daher false (Grenze)."},
          "auslandFremdAbheben": {"url": "https://www.wir.ch/fileadmin/downloads/Informationen/zinsen-konditionen-bank-wir-de.pdf", "stand": "25.12.2026", "hinweis": "Bank WIR, gelesen am 25.12.2026: „Fremdwährungsbezüge Interbankenkurs ohne Zuschlag, kommissionsfrei“ Gleich wie EUR; keine Unterscheidung nach Währung."},
          "kundenservice": {"url": "https://www.wir.ch/de/bank-wir/kontakt/", "stand": "25.12.2026", "hinweis": "Bank WIR, gelesen am 25.12.2026: „Beratungszentrum 0800 947 947 Montag–Freitag 08.00–17.00 Uhr; Sofort chatten: Starte hier deine Chat-Sitzung.“ Chat auf der Produktseite https://www.wir.ch/de/privatkunden/konto-karten/bankpaket-top/ ('Jetzt chatten'), ob Mensch oder Assistent steht dort nicht. E-Mail: Kontaktformular auf der Kontaktseite."},
          "filialen": {"url": "https://www.wir.ch/de/bank-wir/standorte/", "stand": "25.12.2026", "hinweis": "Bank WIR, gelesen am 25.12.2026: „Unsere Standorte sind mehr als Filialen: Sie sind Treffpunkte für persönliche Beratung ... Filiale Basel“ Seite 'Filialen & Standorte'."},
          "appIos": {"url": "https://apps.apple.com/ch/app/bank-wir-banking/id6739134762", "stand": "25.12.2026", "hinweis": "Bank WIR, gelesen am 25.12.2026: „averageUserRating 4, userRatingCount 54 (Apple-Suche, Land ch)“ Zusätzlich 'Bank WIR TWINT' 4,74 (388) ist die Twint-App."},
          "zinsfreiAbStart": {
            "url": "https://www.wir.ch/fileadmin/downloads/Informationen/zinsen-konditionen-bank-wir-de.pdf",
            "stand": "16.12.2026",
            "hinweis": "Bank WIR, Zinsen und Konditionen, „Konditionen gültig ab 26. November 2026“, Bankpaket top: „Privatkonto top: Kontoführung kostenlos, Habenzins 0,00 %“."
          },
          "keinDispoAbStart": {
            "url": "https://wir.ch/fileadmin/user_upload/Dokumente/Informationen/allgemeine-bedingungen-bank-wir-de.pdf",
            "stand": "16.12.2026",
            "hinweis": "Bank WIR, AGB vom 1. Januar 2026, B. 18 Abs. 3: „Der Kunde hat keinen Anspruch auf Kontoüberzüge.“ Konditionen (gültig ab 26.11.2026): „Sollzins auf CHF/CHW-Kontosaldi 10,00 %“ beim CHF-Konto. Grün (Elias VG20-01, 01.12.2026, und DR33-02, 22.12.2026; LG3e): Ab Start wird kein Rahmen eingeräumt, ein Dispo nur auf Antrag oder ein Zins für ein ungeplantes Minus allein macht nicht gelb, wie bei Trade Republic."
          },
          "karteOhneKredit": {
            "url": "https://www.wir.ch/fileadmin/downloads/Informationen/zinsen-konditionen-bank-wir-de.pdf",
            "stand": "16.12.2026",
            "hinweis": "Bank WIR, Zinsen und Konditionen (ab 26.11.2026), Bankpaket top: „Debit Mastercard, Kartengebühr kostenlos“. Die Bank nennt die Karte Debit Mastercard."
          },
          "kontofuehrung": {
            "url": "https://www.wir.ch/fileadmin/downloads/Informationen/zinsen-konditionen-bank-wir-de.pdf",
            "stand": "25.12.2026",
            "hinweis": "Bank WIR, Zinsen und Konditionen (ab 26.11.2026): „Privatkonto top: Kontoführung kostenlos“. Bedingung für das Paket: „monatlicher Zahlungseingang von 1 500 CHF / Vorsorgegelder in Höhe von mind. 20 000 CHF bei der Bank WIR / eine Hypothek von mind. 300 000 CHF bei der Bank WIR / Halten eines Anteilscheins der Bank WIR“ (eine der Bedingungen). Mit 1.000 CHF Geldeingang ist keine Bedingung erfüllt (Anteilschein ist ein zweites Produkt), einen Preis ohne Paket nennt die Bank nicht. Darum noch keine endgültige Bewertung."
          },
          "debitkarte": {
            "url": "https://www.wir.ch/fileadmin/downloads/Informationen/zinsen-konditionen-bank-wir-de.pdf",
            "stand": "16.12.2026",
            "hinweis": "Bank WIR, Zinsen und Konditionen (ab 26.11.2026), Bankpaket top: „Debit Mastercard: Kartengebühr kostenlos“; „Kartensperrung, Ersatzkarte, Ersatz PIN-Code kostenlos“."
          },
          "abhebungen": {
            "url": "https://www.wir.ch/fileadmin/downloads/Informationen/zinsen-konditionen-bank-wir-de.pdf",
            "stand": "16.12.2026",
            "hinweis": "Bank WIR, Zinsen und Konditionen (ab 26.11.2026), Bankpaket top: „24 Bankomat-Bezüge p.a. im In- und Ausland kostenlos; ab dem 25. Bezug, Preis pro Bezug 2 CHF“."
          },
          "auslandFremdZahlen": {
            "url": "https://www.wir.ch/fileadmin/downloads/Informationen/zinsen-konditionen-bank-wir-de.pdf",
            "stand": "16.12.2026",
            "hinweis": "Bank WIR, Zinsen und Konditionen (ab 26.11.2026), Bankpaket top: „Einkauf POS und e-Commerce im In- und Ausland kostenlos“; „Fremdwährungsbezüge: Interbankenkurs ohne Zuschlag, kommissionsfrei“."
          },
          "sepaKostenlos": {
            "url": "https://www.wir.ch/fileadmin/downloads/Informationen/zinsen-konditionen-bank-wir-de.pdf",
            "stand": "16.12.2026",
            "hinweis": "Bank WIR, Zinsen und Konditionen (ab 26.11.2026), Bankpaket top: „E-Banking & Mobile Banking: Zahlungen in der Schweiz, EUR im SEPA-Raum kostenlos“."
          }
        },
        "finanzPunkte": {
          "kontofuehrung": 15,
          "bankkarte": 10,
          "girocard": 0,
          "debitkarte": 5,
          "abheben": 2,
          "einzahlen": 0,
          "mobilesBezahlen": 4,
          "sepa": 4,
          "support": 4,
          "kontowechsel": 0,
          "app": 4,
          "ident": 0,
          "ohneBedingung": 0,
          "ausland": 22,
          "abzug": 0
        }
      },
      {
        "id": "baloise-bank-soba-easy-ch",
        "name": "Baloise Bank SoBa",
        "produkt": "Bankpaket Easy",
        "domain": "baloise.ch",
        "haus": "baloise",
        "werte": {
          "zinsfreiAbStart": "gut",
          "keinDispoAbStart": "gut",
          "karteOhneKredit": "gut",
          "kontofuehrung": "5 CHF im Monat (0 CHF mit Hypothek oder Anlageprodukt der Baloise Bank)",
          "debitkarte": "Baloise Visa Debit, im Paket enthalten (2 Karten)",
          "applePay": true,
          "abhebungen": "gratis an Bancomaten der Baloise Bank und an fremden Bancomaten in der Schweiz in CHF",
          "bargeldEinzahlen": "mit der Visa Debit kostenlos",
          "auslandAbheben": "0,25 % des Betrags",
          "auslandFremdAbheben": "0,25 % je Bezug",
          "auslandFremdZahlen": "0 %",
          "sepaKostenlos": true,
          "kundenservice": "Telefon, Chat, E-Mail",
          "filialen": null,
          "appIos": "4,4 / 5"
        },
        "quellen": {
          "applePay": {"url": "https://www.baloise.ch/de/privatkunden/konten-karten-finanzierung/zahlen-sparen/konten/bankingpakete/easy.html", "stand": "25.12.2026", "hinweis": "Baloise Bank SoBa, gelesen am 25.12.2026: „Mobile Payment ready – Apple, Google und Samsung Pay: Mobile Payment mit Apple Pay, Google Pay, Samsung Pay usw.“"},
          "auslandFremdAbheben": {"url": "https://www.baloise.ch/dam/baloise-ch/privatkunden/documents/de/service/600_1200.pdf", "stand": "25.12.2026", "hinweis": "Baloise Bank SoBa, gelesen am 25.12.2026: „Ausland ... Fremdbancomat 0,25 % des Betrags 2) ... 2) Währungsumrechnung: Devisenverkaufskurs vom Tag/Vortag der Buchung“ Gleiche Zeile für alle Bezugswährungen. Gratis: false."},
          "sepaKostenlos": {"url": "https://www.baloise.ch/dam/baloise-ch/privatkunden/documents/de/service/600_1200.pdf", "stand": "25.12.2026", "hinweis": "Baloise Bank SoBa, gelesen am 25.12.2026: „Zahlungsauftrag via Baloise E-Banking: Zahlungen in CHF innerhalb der Schweiz kostenlos“ Zahlungsein- und -ausgänge als Buchungsspesen kostenlos. Zahlung per Brief CHF 15."},
          "kundenservice": {"url": "https://www.baloise.ch/de/privatkunden/kontakt-services.html", "stand": "25.12.2026", "hinweis": "Baloise Bank SoBa, gelesen am 25.12.2026: „Mit Clara chatten: Unsere digitale Assistentin Clara beantwortet Ihre Fragen sofort.“ Chat ist ein digitaler Assistent (Clara), kein Mensch. Telefon Kundenservice Bank 0848 800 806, Mo bis Fr 9.00 bis 17.30 Uhr, E-Mail bank@baloise.ch: so in den Suchergebnissen zur Kontaktseite (baloise.ch/en/private-clients/contact-services.html) gelesen; die Seite lädt die Nummern per Skript, im abgerufenen HTML nicht wiedergefunden. Seite leitet inzwischen auf helvetia.com weiter."},
          "appIos": {"url": "https://apps.apple.com/ch/app/helvetia-e-banking/id6474296395", "stand": "25.12.2026", "hinweis": "Baloise Bank SoBa, gelesen am 25.12.2026: „averageUserRating 4.4386, userRatingCount 114 (Apple-Suche, Land ch)“ Unsicher: Die Bank nennt auf ihrer E-Banking-Seite nur 'App E-Banking' ohne Anbieter. Die einzige passende App im Store ist 'Helvetia E-Banking' (Verkäufer Baloise Versicherung AG). Separat 'Helvetia TWINT' 4,81 (3023) ist die Twint-App."},
          "zinsfreiAbStart": {
            "url": "https://www.baloise.ch/dam/jcr:08bfbcbd-4e43-4daf-93a3-95749877d43c/GzD_600_1115_d.pdf",
            "stand": "16.12.2026",
            "hinweis": "Baloise Bank, Die Zinssätze, „Gültig ab 1. Januar 2026“: „Konto Zahlen Easy 0,000 %“, „Konto Zahlen EasyPlus 0,000 %“."
          },
          "keinDispoAbStart": {
            "url": "https://www.baloise.ch/dam/baloise-ch/privatkunden/documents/de/service/600_1200.pdf",
            "stand": "16.12.2026",
            "hinweis": "Baloise Bank, Preisübersicht Basisdienstleistungen (Januar 2026), Bankpaket Easy: „Kontoüberziehung: nur nach Rücksprache mit der Bank“. Beim Paket younGo steht dagegen „Kontoüberziehung: nicht möglich“. Grün (Elias VG20-01, 01.12.2026, und DR33-02, 22.12.2026; LG3e): Ab Start wird kein Rahmen eingeräumt, ein Dispo nur auf Antrag oder ein Zins für ein ungeplantes Minus allein macht nicht gelb, wie bei Trade Republic."
          },
          "karteOhneKredit": {
            "url": "https://www.baloise.ch/dam/baloise-ch/privatkunden/documents/de/service/600_1200.pdf",
            "stand": "16.12.2026",
            "hinweis": "Baloise Bank, Preisübersicht (Januar 2026), Bankpaket Easy: „Baloise Visa Debit: 2 Karten“, Kreditkarte getrennt: „Keine“. Die Bank nennt die Karte Visa Debit."
          },
          "kontofuehrung": {
            "url": "https://www.baloise.ch/dam/baloise-ch/privatkunden/documents/de/service/600_1200.pdf",
            "stand": "16.12.2026",
            "hinweis": "Baloise Bank, Preisübersicht (Januar 2026), Baloise Zahlen: Bankpakete: „Easy: Paketpreis pro Monat CHF 5 / CHF 0“, Fußnote: „Bei Nutzung von Hypotheken oder Anlageprodukten … der Baloise Bank reduziert sich der Preis um CHF 5.“ Kunden mit Domizil Ausland: „CHF 30 pro Monat“."
          },
          "debitkarte": {
            "url": "https://www.baloise.ch/dam/baloise-ch/privatkunden/documents/de/service/600_1200.pdf",
            "stand": "16.12.2026",
            "hinweis": "Baloise Bank, Preisübersicht (Januar 2026), Kartenkonditionen: „Baloise Visa Debit Jahresgebühr CHF 40 pro Karte … im Bankpaket inkludiert“."
          },
          "abhebungen": {
            "url": "https://www.baloise.ch/dam/baloise-ch/privatkunden/documents/de/service/600_1200.pdf",
            "stand": "16.12.2026",
            "hinweis": "Baloise Bank, Preisübersicht (Januar 2026), Bankpaket Easy: „Bezüge an Bancomaten der Baloise Bank in CHF: inkl.“; „Bezüge an fremden Bancomaten in der Schweiz in CHF: unbegrenzt“."
          },
          "bargeldEinzahlen": {
            "url": "https://www.baloise.ch/dam/baloise-ch/privatkunden/documents/de/service/600_1200.pdf",
            "stand": "16.12.2026",
            "hinweis": "Baloise Bank, Preisübersicht (Januar 2026), Kartenkonditionen: „Bargeldeinzahlung Baloise Visa Debit: kostenlos“."
          },
          "auslandAbheben": {
            "url": "https://www.baloise.ch/dam/baloise-ch/privatkunden/documents/de/service/600_1200.pdf",
            "stand": "16.12.2026",
            "hinweis": "Baloise Bank, Preisübersicht (Januar 2026), Bargeldbezüge Baloise Visa Debit: „Ausland 0,25 % des Betrags“."
          },
          "auslandFremdZahlen": {
            "url": "https://www.baloise.ch/dam/baloise-ch/privatkunden/documents/de/service/600_1200.pdf",
            "stand": "16.12.2026",
            "hinweis": "Baloise Bank, Preisübersicht (Januar 2026), Einkäufe Baloise Visa Debit: „Schweiz kostenlos, Ausland kostenlos“ (Währungsumrechnung zum Devisenverkaufskurs)."
          }
        },
        "finanzPunkte": {
          "kontofuehrung": 3,
          "bankkarte": 10,
          "girocard": 0,
          "debitkarte": 5,
          "abheben": 4,
          "einzahlen": 1,
          "mobilesBezahlen": 4,
          "sepa": 4,
          "support": 4,
          "kontowechsel": 0,
          "app": 4,
          "ident": 0,
          "ohneBedingung": 0,
          "ausland": 20,
          "abzug": 0
        }
      },
      {
        "id": "hbl-privatkonto-ch",
        "name": "Hypothekarbank Lenzburg",
        "produkt": "Privatkonto",
        "domain": "hbl.ch",
        "haus": "hbl",
        "werte": {
          "zinsfreiAbStart": "gut",
          "keinDispoAbStart": "gut",
          "karteOhneKredit": "gut",
          "kontofuehrung": "3 CHF im Monat",
          "debitkarte": "Debitkarte, 30 CHF im Jahr",
          "applePay": true,
          "abhebungen": "gratis in CHF an eigenen und fremden Bancomaten",
          "bargeldEinzahlen": "kostenlos am Schalter",
          "auslandAbheben": "5 CHF je Bezug",
          "auslandFremdAbheben": "5 CHF je Bezug",
          "auslandFremdZahlen": "1,50 CHF je Zahlung",
          "sepaKostenlos": true,
          "kundenservice": "Telefon, E-Mail",
          "filialen": true,
          "appIos": "4,3 / 5"
        },
        "quellen": {
          "applePay": {"url": "https://www.hbl.ch/de/private/zahlen/karten/debit-mastercard/", "stand": "25.12.2026", "hinweis": "Hypothekarbank Lenzburg, gelesen am 25.12.2026: „Ihre Debit Mastercard im entsprechenden Wallet einrichten ... Apple Wallet, Google Wallet, Samsung Wallet“ Seite beschreibt Mobile Payment und listet Anleitungen für Apple Wallet, Google Wallet und Samsung Wallet; 'Sie können die Karte in Ihrem Wallet auf dem Handy hinzufügen und damit künftig mit Handy bezahlen.' Das Wort 'Apple Pay' steht nicht, nur 'Apple Wallet'."},
          "auslandAbheben": {"url": "https://www.hbl.ch/media/meoakt2o/dienstleistungspreise-kontofuehrung_zahlungsverkehr.pdf", "stand": "25.12.2026", "hinweis": "Hypothekarbank Lenzburg, gelesen am 25.12.2026: „Bargeldbezug an Bancomaten im Ausland CHF / EUR 5 / zuzüglich Fremdkosten“ Gratis: false."},
          "auslandFremdAbheben": {"url": "https://www.hbl.ch/media/meoakt2o/dienstleistungspreise-kontofuehrung_zahlungsverkehr.pdf", "stand": "25.12.2026", "hinweis": "Hypothekarbank Lenzburg, gelesen am 25.12.2026: „Bargeldbezug an Bancomaten im Ausland CHF / EUR 5 / zuzüglich Fremdkosten“ Gleiche Zeile für alle Währungen. Gratis: false."},
          "auslandFremdZahlen": {"url": "https://www.hbl.ch/media/meoakt2o/dienstleistungspreise-kontofuehrung_zahlungsverkehr.pdf", "stand": "25.12.2026", "hinweis": "Hypothekarbank Lenzburg, gelesen am 25.12.2026: „Bargeldlos bezahlen im Ausland (auch Online-Bezahlen) CHF / EUR 1.50 / zuzüglich Fremdkosten“ Gratis: false."},
          "kundenservice": {"url": "https://www.hbl.ch/de/private/zahlen/konto/digitale-kontoeroeffnung/", "stand": "25.12.2026", "hinweis": "Hypothekarbank Lenzburg, gelesen am 25.12.2026: „Wir stehen Ihnen während den Büroöffnungszeiten unter 062 885 11 11 zur Verfügung.“ E-Mail info@hbl.ch auf https://www.hbl.ch/de/ueber-uns/kontakt-support/ und Kontaktformular. Chat: auf Kontaktseite und Konto-/Kartenseiten nicht gefunden."},
          "filialen": {"url": "https://www.hbl.ch/de/ueber-uns/kontakt-support/standorte/", "stand": "25.12.2026", "hinweis": "Hypothekarbank Lenzburg, gelesen am 25.12.2026: „Wir stehen Ihnen ... besuchen Sie uns spontan auf einer unserer Geschäftsstellen. / Unsere Geschäftsstellen“ Standortseite der Bank mit Geschäftsstellen (Lenzburg, Suhr u. a.)."},
          "appIos": {"url": "https://apps.apple.com/ch/app/hypibanking/id1297906778", "stand": "25.12.2026", "hinweis": "Hypothekarbank Lenzburg, gelesen am 25.12.2026: „averageUserRating 4.34999, userRatingCount 60 (Apple-Suche, Land ch)“ App-Name laut Kartenseite: 'Mobile Banking mit der App HypiBanking'. 'HBL TWINT' 4,78 (1119) ist die Twint-App."},
          "zinsfreiAbStart": {
            "url": "https://www.hbl.ch/media/meoakt2o/dienstleistungspreise-kontofuehrung_zahlungsverkehr.pdf",
            "stand": "16.12.2026",
            "hinweis": "HBL, Dienstleistungspreise Kontoführung & ZV, „Stand 1. April 2026“, Privatkonto: „Zinssatz 0,000 % / Änderungen vorbehalten.“ Zinsblatt (https://www.hbl.ch/media/mwlliyjj/zinssaetze-bezahlen-sparen-und-vorsorgen.pdf, „Gültig ab 01.04.2026“): „Privatkonto 0,000 %“."
          },
          "keinDispoAbStart": {
            "url": "https://www.hbl.ch/media/meoakt2o/dienstleistungspreise-kontofuehrung_zahlungsverkehr.pdf",
            "stand": "16.12.2026",
            "hinweis": "HBL, Dienstleistungspreise (Stand 1. April 2026), Privatkonto: „Für Überschreitungen gelten folgende Zinssätze: 12 % p.a. und eine Kreditkommission von 0,25 % p.Q.“ Kein Rahmen bei Eröffnung. Grün (Elias VG20-01, 01.12.2026, und DR33-02, 22.12.2026; LG3e): Ab Start wird kein Rahmen eingeräumt, ein Dispo nur auf Antrag oder ein Zins für ein ungeplantes Minus allein macht nicht gelb, wie bei Trade Republic."
          },
          "karteOhneKredit": {
            "url": "https://www.hbl.ch/de/private/zahlen/konto/privatkonto/",
            "stand": "16.12.2026",
            "hinweis": "HBL, Privatkonto, Leistungen: „Mit der Debitkarte haben Sie Ihr Bankkonto in der Tasche. Sie sehen die abgehobenen oder abgebuchten Beträge Ihrer Debitkarte auf Ihrem Kontoauszug“, Kreditkarte getrennt aufgeführt."
          },
          "kontofuehrung": {
            "url": "https://www.hbl.ch/media/meoakt2o/dienstleistungspreise-kontofuehrung_zahlungsverkehr.pdf",
            "stand": "16.12.2026",
            "hinweis": "HBL, Dienstleistungspreise (Stand 1. April 2026), Privatkonto: „Kontoführung CHF 3 / Monat“. Produktseite: „Kontoführung CHF 36.–“ (also 36 CHF im Jahr)."
          },
          "debitkarte": {
            "url": "https://www.hbl.ch/de/private/zahlen/konto/digitale-kontoeroeffnung/",
            "stand": "16.12.2026",
            "hinweis": "HBL, Digitale Kontoeröffnung, Konditionen Debitkarte: „Jahresgebühr CHF 30.00; Ausgabe im 1. Semester CHF 30.00; im 3. Quartal CHF 15.00; im 4. Quartal kostenlos; Sperrung Debitkarte kostenlos“."
          },
          "abhebungen": {
            "url": "https://www.hbl.ch/de/private/zahlen/konto/privatkonto/",
            "stand": "16.12.2026",
            "hinweis": "HBL, Privatkonto, Zinssätze und Preise: „Bargeldbezug in CHF an eigenen sowie fremden Bancomaten: kostenlos“."
          },
          "bargeldEinzahlen": {
            "url": "https://www.hbl.ch/de/private/zahlen/konto/privatkonto/",
            "stand": "16.12.2026",
            "hinweis": "HBL, Privatkonto, Zinssätze und Preise: „Bareinzahlungen, -auszahlungen am Schalter: kostenlos“."
          },
          "sepaKostenlos": {
            "url": "https://www.hbl.ch/de/private/zahlen/konto/privatkonto/",
            "stand": "16.12.2026",
            "hinweis": "HBL, Privatkonto, Zahlungsverkehr: „Zahlungsauftrag CHF Inland via E-Banking/DTA: kostenlos“; „Dauerauftrag Inland CHF mit fixem Betrag und Termin: kostenlos“."
          }
        },
        "finanzPunkte": {
          "kontofuehrung": 5,
          "bankkarte": 0,
          "girocard": 0,
          "debitkarte": 0,
          "abheben": 4,
          "einzahlen": 1,
          "mobilesBezahlen": 4,
          "sepa": 4,
          "support": 4,
          "kontowechsel": 0,
          "app": 4,
          "ident": 0,
          "ohneBedingung": 0,
          "ausland": 3.5,
          "abzug": 0
        }
      },
      {
        "id": "bancastato-prima-ch",
        "name": "BancaStato",
        "produkt": "Conto PRIMA",
        "domain": "bancastato.ch",
        "haus": "bancastato",
        "werte": {
          "zinsfreiAbStart": "gut",
          "keinDispoAbStart": "gut",
          "karteOhneKredit": "gut",
          "kontofuehrung": "4 CHF im Monat (gratis mit Paket oder ab 50.000 CHF Vermögen, Konto nur mit Paket eröffnet)",
          "debitkarte": "Debit Mastercard, 50 CHF im Jahr (im Paket enthalten)",
          "applePay": true,
          "abhebungen": "gratis an BancaStato-Automaten und Automaten der Kantonalbanken",
          "bargeldEinzahlen": "kostenlos an Automaten von BancaStato und der Kantonalbanken",
          "auslandAbheben": "5 CHF je Bezug",
          "auslandFremdAbheben": "5 CHF je Bezug",
          "auslandFremdZahlen": "2 %",
          "sepaKostenlos": true,
          "kundenservice": "Telefon, Chat, E-Mail",
          "filialen": true,
          "appIos": "2,5 / 5"
        },
        "quellen": {
          "applePay": {"url": "https://www.bancastato.ch/clienti-individuali/conti-e-carte/carte/carta-debit-mastercard", "stand": "25.12.2026", "hinweis": "BancaStato, gelesen am 25.12.2026: „Attivate subito la vostra Debit Mastercard per Apple Pay, Samsung Pay o Google Pay.“"},
          "abhebungen": {"url": "https://www.bancastato.ch/DMS/prodottieservizi/PUBLIC-ServiziPrezziBancaStato.pdf", "stand": "25.12.2026", "hinweis": "BancaStato, gelesen am 25.12.2026: „Pacchetto PerTe: Bancomat BancaStato: Prelevamenti in CHF illimitati gratuiti presso i bancomat BancaStato; Bancomat in Svizzera: Prelevamenti soggetti a spese in base al tariffario // Debit Mastercard: Prelevamenti in CHF in Svizzera – Bancomat BancaStato e Banche Cantonali: gratuiti – Bancomat altre banche in Svizzera: spesa di CHF 2“ Seite Karte: 'Versamenti e prelevamenti gratuiti ai bancomat BancaStato o di altre Banche cantonali' (https://www.bancastato.ch/clienti-individuali/conti-e-carte/carte/carta-debit-mastercard)."},
          "bargeldEinzahlen": {"url": "https://www.bancastato.ch/DMS/prodottieservizi/PUBLIC-ServiziPrezziBancaStato.pdf", "stand": "25.12.2026", "hinweis": "BancaStato, gelesen am 25.12.2026: „Versamenti presso i Bancomat BancaStato Gratuiti // Versamenti e prelevamenti gratuiti ai bancomat BancaStato o di altre Banche cantonali“ Aggio bei EUR-Einzahlungen auf EUR-Konto 0,15 % mit Paket; Schalter: 'Aggio/Disaggio 0.6% per operazioni allo sportello' (nur Fremdwährung)."},
          "auslandAbheben": {"url": "https://www.bancastato.ch/DMS/prodottieservizi/PUBLIC-ServiziPrezziBancaStato.pdf", "stand": "25.12.2026", "hinweis": "BancaStato, gelesen am 25.12.2026: „Prelevamento ai bancomat all'estero CHF 5 // Transazioni all'estero Corso di vendita delle divise + 2% di tassa amministrativa“ Die 2 % gelten laut Preisheft für 'Transazioni all'estero' (Zahlungen); ob sie auch beim Bargeldbezug im Ausland zusätzlich zu den CHF 5 anfallen, schreibt die Bank nicht. Gratis: false."},
          "auslandFremdAbheben": {"url": "https://www.bancastato.ch/DMS/prodottieservizi/PUBLIC-ServiziPrezziBancaStato.pdf", "stand": "25.12.2026", "hinweis": "BancaStato, gelesen am 25.12.2026: „Prelevamento ai bancomat all'estero CHF 5“ Gleiche Zeile für alle Währungen. Gratis: false."},
          "auslandFremdZahlen": {"url": "https://www.bancastato.ch/DMS/prodottieservizi/PUBLIC-ServiziPrezziBancaStato.pdf", "stand": "25.12.2026", "hinweis": "BancaStato, gelesen am 25.12.2026: „Transazioni all'estero: Corso di vendita delle divise + 2% di tassa amministrativa“ Gratis: false."},
          "sepaKostenlos": {"url": "https://www.bancastato.ch/DMS/prodottieservizi/PUBLIC-ServiziPrezziBancaStato.pdf", "stand": "25.12.2026", "hinweis": "BancaStato, gelesen am 25.12.2026: „Traffico pagamenti via InLinea (Pagamenti standard in EUR e CHF in Svizzera ed Europa/SEPA, da conti della categoria PRIMA): Ordini di pagamento elettronici: gratuiti“ Preisheft Paket PerTe; Papierauftrag kostenpflichtig (CHF 13 für Dauerauftrag auf Formular)."},
          "kundenservice": {"url": "https://www.bancastato.ch/supporto-e-contatti", "stand": "25.12.2026", "hinweis": "BancaStato, gelesen am 25.12.2026: „LineaDIRETTA 091 803 71 11 Da lunedì a venerdì, dalle 8.00 alle 18.00 // Live Chat Siamo al vostro fianco anche online ... Per farsi contattare dalla Banca Inviate un messaggio con il nostro formulario“ Live Chat Mo bis Fr 8 bis 18 Uhr; ob Mensch oder Assistent, steht nicht da (Paketseite nennt 'La vostra assistenza virtuale ... Iniziamo una chat'). E-Mail: Kontaktformular."},
          "filialen": {"url": "https://www.bancastato.ch/supporto-e-contatti", "stand": "25.12.2026", "hinweis": "BancaStato, gelesen am 25.12.2026: „Agenzie sul territorio: Da Airolo a Chiasso: indirizzi, servizi e orari. Trovate le agenzie“"},
          "appIos": {"url": "https://apps.apple.com/ch/app/inlinea/id838195817", "stand": "25.12.2026", "hinweis": "BancaStato, gelesen am 25.12.2026: „averageUserRating 2.47619, userRatingCount 21 (Apple-Suche, Land ch)“ Wenig Bewertungen. 'BancaStato TWINT' 4,79 (1669) ist die Twint-App."},
          "zinsfreiAbStart": {
            "url": "https://www.bancastato.ch/prodotti-e-prezzi/tassi-e-condizioni.html",
            "stand": "16.12.2026",
            "hinweis": "BancaStato, Tassi e condizioni: „Conto PRIMA: 0.000 % (fino a CHF 100'000, fino a CHF 250'000, CHF oltre e illimitato)“. Die Seite trägt kein Datum, das Preisheft „Servizi e prezzi“ gilt ab 1. Oktober 2026."
          },
          "keinDispoAbStart": {
            "url": "https://www.bancastato.ch/DMS/prodottieservizi/prima/PUBLIC-PRIMA_Factsheet.pdf",
            "stand": "16.12.2026",
            "hinweis": "BancaStato, Factsheet Conto PRIMA (01.2026), Prezzi e condizioni: „Utilizzo del conto per una linea di credito: Non possibile“. Eine Aussage, dass kein Minus möglich ist, steht nicht da. Grün (Elias VG20-01, 01.12.2026, und DR33-02, 22.12.2026; LG3e): Ab Start wird kein Rahmen eingeräumt, ein Dispo nur auf Antrag oder ein Zins für ein ungeplantes Minus allein macht nicht gelb, wie bei Trade Republic."
          },
          "karteOhneKredit": {
            "url": "https://www.bancastato.ch/DMS/prodottieservizi/PUBLIC-ServiziPrezziBancaStato.pdf",
            "stand": "16.12.2026",
            "hinweis": "BancaStato, Servizi e prezzi (PDF, Preisstand 2026): „Debit Mastercard®“ getrennt von „Carte di credito BancaStato“. Die Bank nennt die Karte Debit Mastercard."
          },
          "kontofuehrung": {
            "url": "https://www.bancastato.ch/DMS/prodottieservizi/prima/PUBLIC-PRIMA_Factsheet.pdf",
            "stand": "16.12.2026",
            "hinweis": "BancaStato, Factsheet Conto PRIMA (01.2026): „Spese di tenuta/gestione conto: CHF 4 al mese. Esonero a partire da un patrimonio complessivo … di CHF 50’000. Gratuito in presenza di un pacchetto.“ „Può essere aperto esclusivamente in presenza di un pacchetto.“"
          },
          "debitkarte": {
            "url": "https://www.bancastato.ch/DMS/prodottieservizi/PUBLIC-ServiziPrezziBancaStato.pdf",
            "stand": "16.12.2026",
            "hinweis": "BancaStato, Servizi e prezzi: „Debit Mastercard®: Tassa annuale carta principale CHF 50“; in den Paketen: „Carta Debit Mastercard: Inclusa“."
          }
        },
        "finanzPunkte": {
          "kontofuehrung": 3,
          "bankkarte": 0,
          "girocard": 0,
          "debitkarte": 0,
          "abheben": 4,
          "einzahlen": 1,
          "mobilesBezahlen": 4,
          "sepa": 4,
          "support": 4,
          "kontowechsel": 0,
          "app": 0,
          "ident": 0,
          "ohneBedingung": 0,
          "ausland": 0,
          "abzug": 0
        }
      },
      {
        "id": "fkb-privatkonto-ch",
        "name": "Freiburger Kantonalbank",
        "produkt": "Privatkonto",
        "domain": "fkb.ch",
        "haus": "fkb",
        "werte": {
          "zinsfreiAbStart": "gut",
          "keinDispoAbStart": "gut",
          "karteOhneKredit": "gut",
          "kontofuehrung": "8 CHF je Halbjahr, dazu 0,50 CHF je Buchung",
          "debitkarte": "Debit Mastercard, 40 CHF im Jahr",
          "applePay": true,
          "abhebungen": "gratis an Bancomaten und Postomaten in der Schweiz",
          "bargeldEinzahlen": "kostenlos für FKB-Kunden",
          "auslandAbheben": "5 CHF je Bezug",
          "auslandFremdAbheben": "5 CHF je Bezug",
          "auslandFremdZahlen": "1,50 CHF je Zahlung",
          "sepaKostenlos": false,
          "kundenservice": "Telefon",
          "filialen": true,
          "appIos": "3,6 / 5"
        },
        "quellen": {
          "kontofuehrung": {"url": "https://www.bcf.ch/sites/default/files/medias/documents/fkb-preisliste.pdf", "stand": "25.12.2026", "hinweis": "Freiburger Kantonalbank, Preisliste gültig ab 01.07.2026, gelesen am 25.12.2026: „Privatkonto: Buchungsspesen CHF -.50; Abschlussspesen CHF 8.- pro Semester; Kontoauszug Kostenlos - halbjährlich“ Bei etwa zehn Buchungen im Monat rund 6,30 CHF im Monat."},
          "bargeldEinzahlen": {"url": "https://www.bcf.ch/sites/default/files/medias/documents/fkb-preisliste.pdf", "stand": "25.12.2026", "hinweis": "Freiburger Kantonalbank, gelesen am 25.12.2026: „Ein- und Auszahlungen Kunden anderer Banken CHF 10.- + Spesen des Zahlungsverkehrs; Münzsortierung Für FKB-Kunden: Kostenlos am Depomat“ Preisliste Seite „Bargeldtransaktionen“. Eine ausdrückliche Aussage „Bareinzahlung für Kunden kostenlos“ steht dort nicht. Sesam-Karte-Depomat und Bancomat-Einzahlung: Preisliste nennt keine Gebühr."},
          "sepaKostenlos": {"url": "https://www.bcf.ch/sites/default/files/medias/documents/fkb-preisliste.pdf", "stand": "25.12.2026", "hinweis": "Freiburger Kantonalbank, gelesen am 25.12.2026: „Privatkonto Zahlungsverkehr Schweiz: Zahlungsauftrag e-banking Buchungsspesen; Buchungsspesen CHF -.50“ Ein Dauerauftrag im e-banking ist kostenlos zu erfassen (CHF 10.- am Schalter), die Ausführung kostet Buchungsspesen. Bei Lohnkonto: kostenlos."},
          "kundenservice": {"url": "https://www.bcf.ch/de/die-fkb/kontakt/kundendienst", "stand": "25.12.2026", "hinweis": "Freiburger Kantonalbank, gelesen am 25.12.2026: „Kundendienst: Wir helfen Ihnen gerne von Montag bis Freitag, 08.00 bis 17.30 Uhr. 0848 352 352 (maximum CHF 0.08/Minuten)“ Zusätzlich „Co-Browsing“ per Telefon. Kontaktformular vorhanden; kein Chat gefunden (chat false = nicht belegt)."},
          "filialen": {"url": "https://www.bcf.ch/de/die-fkb/kontakt/niederlassungen", "stand": "25.12.2026", "hinweis": "Freiburger Kantonalbank, gelesen am 25.12.2026: „26 Standorte im ganzen Kanton Freiburg zu Ihrer Verfügung.“ Beispiele: Attalens, Bulle, Châtel-St-Denis, Düdingen."},
          "appIos": {"url": "https://apps.apple.com/ch/app/fkb-banking/id6739939096", "stand": "25.12.2026", "hinweis": "Freiburger Kantonalbank, gelesen am 25.12.2026: „averageUserRating 3.59184, userRatingCount 49 (iTunes-Suche country=ch, 25.12.2026)“ Bankseite „Mobile Banking“: „FKB Banking ist unsere einfache und sichere App“."},
          "zinsfreiAbStart": {
            "url": "https://www.bcf.ch/de/privatkunden/tarife-und-zinssaetze",
            "stand": "16.12.2026",
            "hinweis": "FKB, Tarife und Zinssätze, „Gültig ab 15. August 2025“: „Privatkonto CHF 0.000 %“."
          },
          "keinDispoAbStart": {
            "url": "https://www.bcf.ch/sites/default/files/medias/documents/fkb-preisliste.pdf",
            "stand": "16.12.2026",
            "hinweis": "FKB, Preisliste für Dienstleistungen, „Gültig ab 01.07.2026“: „Sollzinsen: Konto ohne Kreditlimite 10 %“. Der Satz „Überzüge sind nicht gestattet, ausser bei ausdrücklicher Zustimmung der Bank oder vertraglicher Zustimmung“ steht in den AGB (Reglement für Spargelder, Ausgabe 2021), nicht beim Privatkonto, deshalb nicht verwendet. Grün (Elias VG20-01, 01.12.2026, und DR33-02, 22.12.2026; LG3e): Ab Start wird kein Rahmen eingeräumt, ein Dispo nur auf Antrag oder ein Zins für ein ungeplantes Minus allein macht nicht gelb, wie bei Trade Republic."
          },
          "karteOhneKredit": {
            "url": "https://www.bcf.ch/de/privatkunden/konti-und-karten/karten/debit-mastercard",
            "stand": "16.12.2026",
            "hinweis": "FKB, Debit Mastercard (Produktseite). Die Bank nennt die Karte Debit Mastercard."
          },
          "debitkarte": {
            "url": "https://www.bcf.ch/de/privatkunden/konti-und-karten/karten/debit-mastercard",
            "stand": "16.12.2026",
            "hinweis": "FKB, Debit Mastercard, Preise: „Jahresgebühr CHF 40.– *“, „Ersatzkarte CHF 20.–“. Gratis nur zusammen mit Bildungs- oder Jugendlohnkonto, Jugendpaket und Juniorkonto."
          },
          "applePay": {
            "url": "https://www.bcf.ch/de/privatkunden/konti-und-karten/karten/debit-mastercard",
            "stand": "16.12.2026",
            "hinweis": "FKB, Debit Mastercard: „ganz einfach mit Ihrem Smartphone oder Ihrer Smartwatch via Apple Pay, Google Wallet, Samsung Pay, SwatchPAY! oder Garmin Pay“."
          },
          "abhebungen": {
            "url": "https://www.bcf.ch/de/privatkunden/konti-und-karten/karten/debit-mastercard",
            "stand": "16.12.2026",
            "hinweis": "FKB, Debit Mastercard: „Kostenlose Bargeldbezüge an den Bancomaten und Postomaten in der Schweiz“; Preise: „Bargeldbezug in CHF/EUR an Bancomaten in der Schweiz: kostenlos“."
          },
          "auslandAbheben": {
            "url": "https://www.bcf.ch/de/privatkunden/konti-und-karten/karten/debit-mastercard",
            "stand": "16.12.2026",
            "hinweis": "FKB, Debit Mastercard, Preise: „Bargeldbezug an Bancomaten im Ausland CHF 5.– *“."
          },
          "auslandFremdAbheben": {
            "url": "https://www.bcf.ch/de/privatkunden/konti-und-karten/karten/debit-mastercard",
            "stand": "16.12.2026",
            "hinweis": "FKB, Debit Mastercard, Preise: „Bargeldbezug an Bancomaten im Ausland CHF 5.– *“."
          },
          "auslandFremdZahlen": {
            "url": "https://www.bcf.ch/de/privatkunden/konti-und-karten/karten/debit-mastercard",
            "stand": "16.12.2026",
            "hinweis": "FKB, Debit Mastercard, Preise: „Einkauf in Fremdwährung / im Ausland: CHF 1.50 *“ (Fußnote: „* Kostenlos bei Juniorkonto, Jugendlohnkonto und Bildungskonto“)."
          }
        },
        "finanzPunkte": {
          "kontofuehrung": 0,
          "bankkarte": 0,
          "girocard": 0,
          "debitkarte": 0,
          "abheben": 4,
          "einzahlen": 1,
          "mobilesBezahlen": 4,
          "sepa": 0,
          "support": 4,
          "kontowechsel": 0,
          "app": 2,
          "ident": 0,
          "ohneBedingung": 0,
          "ausland": 3.5,
          "abzug": 0
        }
      },
      {
        "id": "sparkasse-schwyz-privatkonto-ch",
        "name": "Sparkasse Schwyz",
        "produkt": "Privatkonto",
        "domain": "sparkasse.ch",
        "haus": "sparkasse-schwyz",
        "werte": {
          "zinsfreiAbStart": "gut",
          "keinDispoAbStart": "gut",
          "karteOhneKredit": "gut",
          "kontofuehrung": "0 CHF",
          "debitkarte": "Debit Mastercard, im 1. Jahr 0 CHF, danach 30 CHF im Jahr",
          "applePay": true,
          "abhebungen": "schweizweit gratis in CHF, auch bei Fremdbanken",
          "bargeldEinzahlen": "kostenlos am Schalter und am Automaten",
          "auslandAbheben": "5 CHF je Bezug",
          "auslandFremdAbheben": "5 CHF je Bezug",
          "auslandFremdZahlen": "0 CHF",
          "sepaKostenlos": true,
          "kundenservice": "Telefon, E-Mail",
          "filialen": true,
          "appIos": "3,2 / 5"
        },
        "quellen": {
          "applePay": {"url": "https://sparkasse.ch/zahlen/karten/debitmastercard", "stand": "25.12.2026", "hinweis": "Sparkasse Schwyz, gelesen am 25.12.2026: „Karteninhaber können die Debit Mastercard bei Apple Pay, Samsung Pay, Google Pay sowie den meisten Wearables ... hinterlegen“"},
          "bargeldEinzahlen": {"url": "https://sparkasse.ch/files/PDFs/Broschueren/Konten-Sparen/Dienstleistung_Preise.pdf", "stand": "25.12.2026", "hinweis": "Sparkasse Schwyz, gelesen am 25.12.2026: „Schalter: Ein- und Auszahlung in CHF kostenlos // Bancomatbezug/-einzahlung CHF/EUR bei CHF Konto kostenlos“ Einzahlen an Fremdbank-Automaten nicht möglich ('nur Bezüge möglich'). Nachttresor CHF 5.00, kostenlose Alternative: Einzahlungsautomat in der 24h-Zone."},
          "auslandAbheben": {"url": "https://sparkasse.ch/files/PDFs/Broschueren/Konten-Sparen/Dienstleistung_Preise.pdf", "stand": "25.12.2026", "hinweis": "Sparkasse Schwyz, gelesen am 25.12.2026: „Bancomatbezug im Ausland CHF/EUR 5.00“ Kein Kurszuschlag genannt. Gratis: false."},
          "auslandFremdAbheben": {"url": "https://sparkasse.ch/files/PDFs/Broschueren/Konten-Sparen/Dienstleistung_Preise.pdf", "stand": "25.12.2026", "hinweis": "Sparkasse Schwyz, gelesen am 25.12.2026: „Bancomatbezug im Ausland CHF/EUR 5.00“ Gleiche Zeile für alle Währungen. Gratis: false."},
          "auslandFremdZahlen": {"url": "https://sparkasse.ch/files/PDFs/Broschueren/Konten-Sparen/Dienstleistung_Preise.pdf", "stand": "25.12.2026", "hinweis": "Sparkasse Schwyz, gelesen am 25.12.2026: „Transaktionskosten: Bargeldlos bezahlen im In-/Ausland kostenlos“ Seite: 'Weltweit kostenlos bezahlen mit der Debit Mastercard'. Weder Gebühr noch Kurszuschlag im Preisverzeichnis genannt; der 'Fremdwährungszuschlag 0.15 %' dort betrifft nur Depots. Zu den Umrechnungskursen steht nichts."},
          "sepaKostenlos": {"url": "https://sparkasse.ch/files/PDFs/Broschueren/Konten-Sparen/Dienstleistung_Preise.pdf", "stand": "25.12.2026", "hinweis": "Sparkasse Schwyz, gelesen am 25.12.2026: „Zahlungen über E-Banking: Inlandvergütung in CHF kostenlos“ Dauerauftrag in CHF kostenlos; am Schalter 15 CHF je Auftrag."},
          "kundenservice": {"url": "https://sparkasse.ch/services/hilfe/bankwechsel", "stand": "25.12.2026", "hinweis": "Sparkasse Schwyz, gelesen am 25.12.2026: „Sparkasse Schwyz AG ... Tel. 041 819 02 50 Kontaktformular“ Beratungszeiten Mo bis Fr 7 bis 20 Uhr (https://sparkasse.ch/standorte). E-Mail über Kontaktformular. Chat: auf Konto-, Karten-, Kontakt- und Standortseiten nicht gefunden."},
          "filialen": {"url": "https://sparkasse.ch/standorte", "stand": "25.12.2026", "hinweis": "Sparkasse Schwyz, gelesen am 25.12.2026: „Wir sind mit sieben Standorten in der Zentralschweiz vertreten. Wir freuen uns auf Ihren Besuch.“ Schwyz, Altendorf, Brunnen, Engelberg, Goldau, Küssnacht am Rigi, Stans."},
          "appIos": {"url": "https://apps.apple.com/ch/app/sparkasse-banking/id6743412421", "stand": "25.12.2026", "hinweis": "Sparkasse Schwyz, gelesen am 25.12.2026: „averageUserRating 3.2, userRatingCount 5 (Apple-Suche, Land ch)“ Sehr wenige Bewertungen. 'Sparkasse TWINT' 4,82 (158) ist die Twint-App."},
          "zinsfreiAbStart": {
            "url": "https://sparkasse.ch/bankangaben/zinssaetze",
            "stand": "16.12.2026",
            "hinweis": "Sparkasse Schwyz, Zinssätze p.a., „Stand per 1. August 2026“: „Privatkonto 0.000 %“."
          },
          "keinDispoAbStart": {
            "url": "https://sparkasse.ch/bankangaben/zinssaetze",
            "stand": "16.12.2026",
            "hinweis": "Sparkasse Schwyz, Zinssätze (Stand per 1. August 2026), Konto-Überzugszins: „Bei Kontoüberzügen wird ein Sollzins belastet, der sich nach dem Markt richtet und derzeit 9.5% p.a. zzgl. Kreditkommission (0.25% p.Q. auf den höchstbenützten Betrag) beträgt.“ Kein Rahmen bei Eröffnung. Grün (Elias VG20-01, 01.12.2026, und DR33-02, 22.12.2026; LG3e): Ab Start wird kein Rahmen eingeräumt, ein Dispo nur auf Antrag oder ein Zins für ein ungeplantes Minus allein macht nicht gelb, wie bei Trade Republic."
          },
          "karteOhneKredit": {
            "url": "https://www.sparkasse.ch/privatkonto",
            "stand": "16.12.2026",
            "hinweis": "Sparkasse Schwyz, Privatkonto: „Debit Mastercard im 1. Jahr kostenlos, danach nur 30 CHF/Jahr“; „Weltweit kostenlos bezahlen mit der Debit Mastercard“. Die Bank nennt die Karte Debit Mastercard."
          },
          "kontofuehrung": {
            "url": "https://www.sparkasse.ch/privatkonto",
            "stand": "16.12.2026",
            "hinweis": "Sparkasse Schwyz, Privatkonto: „Kostenlose Kontoführung (CHF/EUR)“."
          },
          "debitkarte": {
            "url": "https://www.sparkasse.ch/privatkonto",
            "stand": "16.12.2026",
            "hinweis": "Sparkasse Schwyz, Privatkonto: „Debit Mastercard im 1. Jahr kostenlos, danach nur 30 CHF/Jahr“."
          },
          "abhebungen": {
            "url": "https://www.sparkasse.ch/privatkonto",
            "stand": "16.12.2026",
            "hinweis": "Sparkasse Schwyz, Privatkonto: „Schweizweit kostenlos Bargeld (CHF) beziehen, auch bei Fremdbanken“."
          }
        },
        "finanzPunkte": {
          "kontofuehrung": 15,
          "bankkarte": 0,
          "girocard": 0,
          "debitkarte": 0,
          "abheben": 4,
          "einzahlen": 1,
          "mobilesBezahlen": 4,
          "sepa": 4,
          "support": 4,
          "kontowechsel": 0,
          "app": 2,
          "ident": 0,
          "ohneBedingung": 4,
          "ausland": 14,
          "abzug": 0
        }
      },
      {
        "id": "szkb-privatkonto-ch",
        "name": "Schwyzer Kantonalbank",
        "produkt": "Privatkonto",
        "domain": "szkb.ch",
        "haus": "szkb",
        "werte": {
          "zinsfreiAbStart": "gut",
          "keinDispoAbStart": "gut",
          "karteOhneKredit": "gut",
          "kontofuehrung": "2 CHF im Monat (0 CHF ab 25.000 CHF Haushaltsvermögen)",
          "debitkarte": "Visa Debit, 40 CHF im Jahr",
          "applePay": true,
          "abhebungen": "unbegrenzt gratis an Kantonalbank-Bancomaten",
          "bargeldEinzahlen": "kostenlos an SZKB-Bancomaten",
          "auslandAbheben": "5 CHF je Bezug",
          "auslandFremdAbheben": "5 CHF je Bezug",
          "auslandFremdZahlen": "1,5 % Transaktionsgebühr",
          "sepaKostenlos": true,
          "kundenservice": "Telefon",
          "filialen": true,
          "appIos": "4,6 / 5"
        },
        "quellen": {
          "sepaKostenlos": {"url": "https://www.szkb.ch/docs/default-source/private---manuell/preise-basisdienstleistungen-und-zahlungsverkehr-privatkunden.pdf", "stand": "25.12.2026", "hinweis": "Schwyzer Kantonalbank, gelesen am 25.12.2026: „Zahlungen via E-Banking, Inland pro Zahlung/QR-Rechnung: Zahlungen in CHF + EUR (inkl. pain.001) – Privatkonten Kostenlos“ Preise Basisleistungen und Zahlungsverkehr (gültig ab 1. September 2026), Spalte Privatkonten. Sparkonten CHF 2.00. Dauerauftrag Ausführung Inland CHF + EUR kostenlos (Privatkonto)."},
          "filialen": {"url": "https://www.szkb.ch/kontakte-services/kontakte/filialsuche", "stand": "25.12.2026", "hinweis": "Schwyzer Kantonalbank, gelesen am 25.12.2026: „Unsere Geschäftsstellen und Standorte in der Übersicht: Finden Sie alle Infos über unsere Filialen. Einfach Standort ermitteln oder Dienstleistung suchen.“"},
          "appIos": {"url": "https://apps.apple.com/ch/app/id6468050154", "stand": "25.12.2026", "hinweis": "Schwyzer Kantonalbank, gelesen am 24.12.2026: „App Store CH: 4.56264 (5371). Google Play com.szkb.map4.android.release: 4.70 (887)“"},
          "zinsfreiAbStart": {
                    "url": "https://www.szkb.ch/docs/default-source/private---manuell/factsheet-privatkonto.pdf",
                    "stand": "16.12.2026",
                    "hinweis": "SZKB, Factsheet Privatkonto (PDF vom 25.09.2026), Konditionen: „Habenzins 0.000% p.a.“."
          },
          "keinDispoAbStart": {
                    "url": "https://www.szkb.ch/docs/default-source/private---manuell/factsheet-privatkonto.pdf",
                    "stand": "16.12.2026",
                    "hinweis": "SZKB, Factsheet Privatkonto (25.09.2026), Konditionen: „Sollzins 10% p.a.“ Kein Rahmen bei Eröffnung. Grün (Elias VG20-01, 01.12.2026, und DR33-02, 22.12.2026; LG3e): Ab Start wird kein Rahmen eingeräumt, ein Dispo nur auf Antrag oder ein Zins für ein ungeplantes Minus allein macht nicht gelb, wie bei Trade Republic."
          },
          "karteOhneKredit": {
                    "url": "https://www.szkb.ch/docs/default-source/private---manuell/preise-basisdienstleistungen-und-zahlungsverkehr-privatkunden.pdf",
                    "stand": "16.12.2026",
                    "hinweis": "SZKB, Preise Basisleistungen und Zahlungsverkehr (gültig ab 1. September 2026), Debitkarten: „Visa Debitkarte“, getrennt von Kreditkarten. Die Bank nennt die Karte Visa Debit."
          },
          "kontofuehrung": {
                    "url": "https://www.szkb.ch/docs/default-source/private---manuell/factsheet-privatkonto.pdf",
                    "stand": "16.12.2026",
                    "hinweis": "SZKB, Factsheet Privatkonto (25.09.2026): „Kontoführung: CHF 2.00 pro Monat bei Haushaltsvermögen bis CHF 25'000.00; CHF 0.00 pro Monat bei Haushaltsvermögen über CHF 25'000.00“."
          },
          "debitkarte": {
                    "url": "https://www.szkb.ch/docs/default-source/private---manuell/preise-basisdienstleistungen-und-zahlungsverkehr-privatkunden.pdf",
                    "stand": "16.12.2026",
                    "hinweis": "SZKB, Preise Basisleistungen (ab 1. September 2026), Debitkarten: „Jahresgebühr Inhaber- und Bevollmächtigtenkarte CHF 40.00 pro Karte“ (Visa Debit Stu kostenlos)."
          },
          "applePay": {
                    "url": "https://www.szkb.ch/docs/default-source/private---manuell/factsheet-privatkonto.pdf",
                    "stand": "16.12.2026",
                    "hinweis": "SZKB, Factsheet Privatkonto (25.09.2026), Ergänzende Produkte: „Mobile Zahlsysteme: Einfach und schnell bezahlen mit Apple Pay, Samsung Pay und weiteren Diensten“."
          },
          "abhebungen": {
                    "url": "https://www.szkb.ch/docs/default-source/private---manuell/preise-basisdienstleistungen-und-zahlungsverkehr-privatkunden.pdf?sfvrsn=5469e183_27",
                    "stand": "24.12.2026",
                    "hinweis": "Bank, gelesen am 24.12.2026: «Bargeldbezug in CHF bei allen Kantonalbank-Bancomaten: Kostenlos» «Bargeldbezug in CHF an Bancomaten anderer Institute: CHF 2.00» «Bargeldbezug in EUR an Bancomaten anderer Institute: CHF 5.00»"
          },
          "bargeldEinzahlen": {
                    "url": "https://www.szkb.ch/docs/default-source/private---manuell/preise-basisdienstleistungen-und-zahlungsverkehr-privatkunden.pdf",
                    "stand": "16.12.2026",
                    "hinweis": "SZKB, Preise Basisleistungen (ab 1. September 2026): „Bargeldeinzahlung in CHF/EUR an SZKB-Bancomaten: Kostenlos“."
          },
          "auslandAbheben": {
                    "url": "https://www.szkb.ch/docs/default-source/private---manuell/preise-basisdienstleistungen-und-zahlungsverkehr-privatkunden.pdf",
                    "stand": "16.12.2026",
                    "hinweis": "SZKB, Preise Basisleistungen (ab 1. September 2026): „Bargeldbezug an Bancomaten im Ausland (Lokalwährung): CHF 5.00“."
          },
          "auslandFremdAbheben": {
                    "url": "https://www.szkb.ch/docs/default-source/private---manuell/preise-basisdienstleistungen-und-zahlungsverkehr-privatkunden.pdf",
                    "stand": "16.12.2026",
                    "hinweis": "SZKB, Preise Basisleistungen (ab 1. September 2026): „Bargeldbezug an Bancomaten im Ausland (Lokalwährung): CHF 5.00“."
          },
          "auslandFremdZahlen": {
                    "url": "https://www.szkb.ch/docs/default-source/private---manuell/preise-basisdienstleistungen-und-zahlungsverkehr-privatkunden.pdf",
                    "stand": "16.12.2026",
                    "hinweis": "SZKB, Preise Basisleistungen (ab 1. September 2026): „Einkauf am POS/Online im In- und Ausland in FW: Betrag zu Umrechnungskurs + 1.5% Transaktionsgebühr“."
          },
          "kundenservice": {
                    "url": "https://www.szkb.ch/kontakte-services/kontakte/filialsuche/kundencenter",
                    "stand": "24.12.2026",
                    "hinweis": "Bank, gelesen am 24.12.2026: Kundencenter Schwyz: Telefon «+41 58 800 20 20», «08:00 bis 18:00 Uhr»; Footer: «Rückrufservice», «Live Support», «Bildschirm teilen»"
          }
        },
        "finanzPunkte": {
          "kontofuehrung": 5,
          "bankkarte": 0,
          "girocard": 0,
          "debitkarte": 0,
          "abheben": 4,
          "einzahlen": 1,
          "mobilesBezahlen": 4,
          "sepa": 4,
          "support": 4,
          "kontowechsel": 2,
          "app": 6,
          "ident": 2,
          "ohneBedingung": 0,
          "ausland": 3.5,
          "abzug": 0
        }
      },
      {
        "id": "ca-next-bank-extra-ch",
        "name": "Crédit Agricole next bank",
        "produkt": "Privatkonto im Paket CA Extra",
        "domain": "ca-nextbank.ch",
        "haus": "ca-next-bank",
        "werte": {
          "zinsfreiAbStart": "gut",
          "keinDispoAbStart": "gut",
          "karteOhneKredit": "gut",
          "kontofuehrung": "12 CHF im Monat (Paket CA Extra)",
          "debitkarte": "Mastercard Debitkarte, im Paket enthalten",
          "applePay": true,
          "abhebungen": "gratis an Bancomaten der CANB, 2 CHF an fremden",
          "bargeldEinzahlen": null,
          "auslandAbheben": "5 CHF je Bezug",
          "auslandFremdAbheben": "5 CHF je Bezug",
          "auslandFremdZahlen": "2,50 CHF je Zahlung",
          "sepaKostenlos": true,
          "kundenservice": "Telefon, E-Mail",
          "filialen": true,
          "appIos": "4,6 / 5"
        },
        "quellen": {
          "applePay": {"url": "https://www.ca-nextbank.ch/en/residents/accounts-cards/payment-methods/mobile-wearable", "stand": "25.12.2026", "hinweis": "Crédit Agricole next bank, gelesen am 25.12.2026: „Debit Mastercard: Apple Pay, Google Pay, Samsung Pay, Garmin Pay, Swatch Pay, Fidesmo Pay // Apple Pay: Available with our credit cards and debit cards“"},
          "auslandFremdZahlen": {"url": "https://assets-us-01.kc-usercontent.com/8d43a6b2-248d-00aa-7cd0-55e59c68fb86/73e4ad2d-df00-4624-bfd6-02330d6a27d8/Guide%20des%20tarifs%2006-2026_En.pdf", "stand": "25.12.2026", "hinweis": "Crédit Agricole next bank, gelesen am 25.12.2026: „Foreign payments (FR, DE, IT, AT) CHF 2.50/payment; Foreign payments (excl. FR, DE, IT, AT) CHF 2.50/payment (CA Extra)“ Gratis: false."},
          "sepaKostenlos": {"url": "https://assets-us-01.kc-usercontent.com/8d43a6b2-248d-00aa-7cd0-55e59c68fb86/73e4ad2d-df00-4624-bfd6-02330d6a27d8/Guide%20des%20tarifs%2006-2026_En.pdf", "stand": "25.12.2026", "hinweis": "Crédit Agricole next bank, gelesen am 25.12.2026: „Online banking payments, In Switzerland, In CHF (Standard) CA Extra: Free“ Dauerauftrag einrichten kostenlos. Am Schalter CHF 10."},
          "kundenservice": {"url": "https://www.ca-nextbank.ch/en/contact", "stand": "25.12.2026", "hinweis": "Crédit Agricole next bank, gelesen am 25.12.2026: „Contact: Need help? Send us a message ... secure mailbox in your e-banking“ Telefon: Berater unter +41 (0)58 33 12345, Mo bis Fr 9 bis 19 Uhr: laut Suchergebnis zur Kontaktseite, im abgerufenen HTML nur die Sperr-Hotlines (Debitkarte +41 58 399 66 56) gefunden. E-Mail/Nachricht: Kontaktformular und gesicherte Nachrichten im E-Banking. Chat nicht gefunden."},
          "filialen": {"url": "https://assets-us-01.kc-usercontent.com/8d43a6b2-248d-00aa-7cd0-55e59c68fb86/73e4ad2d-df00-4624-bfd6-02330d6a27d8/Guide%20des%20tarifs%2006-2026_En.pdf", "stand": "25.12.2026", "hinweis": "Crédit Agricole next bank, gelesen am 25.12.2026: „In branch: You are welcome to visit one of our branches in Basel, Bern, Fribourg, Geneva, Lausanne, La Chaux-de-Fonds, Lugano, Yverdon-les-Bains or Zurich to meet your advisor.“ Standortseite: https://www.ca-nextbank.ch/en/branches (nur über Suchergebnis; Zitat aus Preisguide Seite 12)."},
          "appIos": {"url": "https://apps.apple.com/ch/app/e-banking-ca-next-bank/id1620380843", "stand": "25.12.2026", "hinweis": "Crédit Agricole next bank, gelesen am 25.12.2026: „averageUserRating 4.62354, userRatingCount 1283 (Apple-Suche, Land ch)“ 'CA next bank TWINT' 4,89 (911) ist die Twint-App."},
          "zinsfreiAbStart": {
            "url": "https://assets-us-01.kc-usercontent.com/8d43a6b2-248d-00aa-7cd0-55e59c68fb86/2a87f02f-bbe7-4c9f-903f-9c7744967343/CAnb_Grille%20de%20taux%20client%2008-26_De.pdf",
            "stand": "16.12.2026",
            "hinweis": "Crédit Agricole next bank, Zinssätze der Konten, „Gültig ab 1. August 2026“: „Privatkonto CHF 0.00 %, EUR 0.00 %, USD 0.00 %“."
          },
          "keinDispoAbStart": {
            "url": "https://assets-us-01.kc-usercontent.com/8d43a6b2-248d-00aa-7cd0-55e59c68fb86/73e4ad2d-df00-4624-bfd6-02330d6a27d8/Guide%20des%20tarifs%2006-2026_En.pdf",
            "stand": "16.12.2026",
            "hinweis": "CA next bank, Preisguide (Stand 06/2026), „Overdraft: Debit interest rate on authorised overdraft / unauthorised overdraft: Without pack, CA Start, CA Extra: Not authorised; CA First: 8%/year und 11.5%/year“. Das Zinsblatt (08/2026) führt dagegen für das Privatkonto „Nichtgenehmigte Überziehung 11.5 %“ allgemein auf. Die Bank bestätigt „Not authorised“ bei CA Extra. CA First: „Authorised overdraft CHF 1,000“ (Einzelkonto) wäre schlecht. Grün (Elias VG20-01, 01.12.2026, und DR33-02, 22.12.2026; LG3e): Ab Start wird kein Rahmen eingeräumt, ein Dispo nur auf Antrag oder ein Zins für ein ungeplantes Minus allein macht nicht gelb, wie bei Trade Republic."
          },
          "karteOhneKredit": {
            "url": "https://assets-us-01.kc-usercontent.com/8d43a6b2-248d-00aa-7cd0-55e59c68fb86/73e4ad2d-df00-4624-bfd6-02330d6a27d8/Guide%20des%20tarifs%2006-2026_En.pdf",
            "stand": "16.12.2026",
            "hinweis": "CA next bank, Preisguide (06/2026), Packs: „Mastercard debit card in CHF: CA Extra Included“, Credit cards getrennt aufgeführt."
          },
          "kontofuehrung": {
            "url": "https://assets-us-01.kc-usercontent.com/8d43a6b2-248d-00aa-7cd0-55e59c68fb86/73e4ad2d-df00-4624-bfd6-02330d6a27d8/Guide%20des%20tarifs%2006-2026_En.pdf",
            "stand": "16.12.2026",
            "hinweis": "CA next bank, Preisguide (06/2026), Packs: „CA Extra: CHF 12/month“; „Account maintenance: Without pack CHF 12/month, CA Start/Extra/First Free“."
          },
          "debitkarte": {
            "url": "https://assets-us-01.kc-usercontent.com/8d43a6b2-248d-00aa-7cd0-55e59c68fb86/73e4ad2d-df00-4624-bfd6-02330d6a27d8/Guide%20des%20tarifs%2006-2026_En.pdf",
            "stand": "16.12.2026",
            "hinweis": "CA next bank, Preisguide (06/2026): „Primary card fee: Without pack CHF 3.50/month; CA Start CHF 3.50/month; CA Extra Free; CA First Free“."
          },
          "abhebungen": {
            "url": "https://assets-us-01.kc-usercontent.com/8d43a6b2-248d-00aa-7cd0-55e59c68fb86/73e4ad2d-df00-4624-bfd6-02330d6a27d8/Guide%20des%20tarifs%2006-2026_En.pdf",
            "stand": "16.12.2026",
            "hinweis": "CA next bank, Preisguide (06/2026), CA Extra: „Cash withdrawals in Switzerland in CHF (Bancomat CANB): Free and unlimited“; „(Bancomat excluding CANB): CHF 2/withdrawal“."
          },
          "auslandAbheben": {
            "url": "https://assets-us-01.kc-usercontent.com/8d43a6b2-248d-00aa-7cd0-55e59c68fb86/73e4ad2d-df00-4624-bfd6-02330d6a27d8/Guide%20des%20tarifs%2006-2026_En.pdf",
            "stand": "16.12.2026",
            "hinweis": "CA next bank, Preisguide (06/2026), CA Extra: „Cash withdrawals abroad: CHF 5/withdrawal“."
          },
          "auslandFremdAbheben": {
            "url": "https://assets-us-01.kc-usercontent.com/8d43a6b2-248d-00aa-7cd0-55e59c68fb86/73e4ad2d-df00-4624-bfd6-02330d6a27d8/Guide%20des%20tarifs%2006-2026_En.pdf",
            "stand": "16.12.2026",
            "hinweis": "CA next bank, Preisguide (06/2026), CA Extra: „Cash withdrawals abroad: CHF 5/withdrawal“."
          }
        },
        "finanzPunkte": {
          "kontofuehrung": 0,
          "bankkarte": 10,
          "girocard": 0,
          "debitkarte": 5,
          "abheben": 4,
          "einzahlen": 0,
          "mobilesBezahlen": 4,
          "sepa": 4,
          "support": 4,
          "kontowechsel": 0,
          "app": 6,
          "ident": 0,
          "ohneBedingung": 0,
          "ausland": 0,
          "abzug": 0
        }
      },
      {
        "id": "ukb-kontopaket-klassik-ch",
        "name": "Urner Kantonalbank",
        "produkt": "Kontopaket Klassik",
        "domain": "ukb.ch",
        "haus": "ukb",
        "werte": {
          "zinsfreiAbStart": "gut",
          "keinDispoAbStart": "gut",
          "karteOhneKredit": "gut",
          "kontofuehrung": "4 CHF im Monat (2,75 CHF mit Rabatt)",
          "debitkarte": "Debit Mastercard, im Kontopaket enthalten",
          "applePay": true,
          "abhebungen": "gratis an Bancomaten aller Kantonalbanken",
          "bargeldEinzahlen": "kostenlos in den 24-Stunden-Zonen",
          "auslandAbheben": "5 CHF je Bezug",
          "auslandFremdAbheben": "5 CHF je Bezug",
          "auslandFremdZahlen": "1,50 CHF je Zahlung",
          "sepaKostenlos": true,
          "kundenservice": "Telefon, E-Mail",
          "filialen": true,
          "appIos": "4,6 / 5"
        },
        "quellen": {
          "applePay": {"url": "https://www.ukb.ch/private/Clever-UKB/mit-geld-umgehen/bezahlen-ohne-portemonnaie", "stand": "25.12.2026", "hinweis": "Urner Kantonalbank, gelesen am 25.12.2026: „Mit Apple Pay wird das iPhone zum Portemonnaie und damit zu einer einfachen Bezahlmöglichkeit in vielen Geschäften vor Ort, online und sogar in anderen Apps.“ Seite 'Apple Pay': https://www.ukb.ch/private/konten-und-karten/zahlen/apple-pay"},
          "auslandAbheben": {"url": "https://www.ukb.ch/dam/jcr:7315c19b-65b4-4a86-90f9-dbc88877c72b/Factsheet-Kontopaket-Klassik.2026-04-14-14-53-40.pdf", "stand": "25.12.2026", "hinweis": "Urner Kantonalbank, gelesen am 25.12.2026: „Bargeldbezug am Bancomaten im Ausland (Debit Mastercard) CHF 5.00 pro Bezug“ Debit-Factsheet: 'Währungsumrechnung: Devisenverkaufskurs vom Tag/Vortag der Buchung'. Gratis: false."},
          "auslandFremdAbheben": {"url": "https://www.ukb.ch/dam/jcr:7315c19b-65b4-4a86-90f9-dbc88877c72b/Factsheet-Kontopaket-Klassik.2026-04-14-14-53-40.pdf", "stand": "25.12.2026", "hinweis": "Urner Kantonalbank, gelesen am 25.12.2026: „Bargeldbezug am Bancomaten im Ausland (Debit Mastercard) CHF 5.00 pro Bezug“ Gleiche Zeile für alle Währungen. Gratis: false."},
          "auslandFremdZahlen": {"url": "https://www.ukb.ch/dam/jcr:a83f6ac3-b635-41ce-be22-b99c7a108138/Factsheet_Debit_Mastercard.pdf", "stand": "25.12.2026", "hinweis": "Urner Kantonalbank, gelesen am 25.12.2026: „Einkauf im Ausland CHF 1.50 pro Transaktion; Währungsumrechnung: Devisenverkaufskurs vom Tag/Vortag der Buchung“ Debit-Mastercard-Factsheet © UKB 11.2023, im Klassik-Factsheet (04.2026) nicht aufgeführt. Gratis: false."},
          "kundenservice": {"url": "https://www.ukb.ch/hilfe-und-services/hilfe/kontakt", "stand": "25.12.2026", "hinweis": "Urner Kantonalbank, gelesen am 25.12.2026: „Tel. +41 41 875 60 00, info@ukb.ch; 08.00 - 17.30 Uhr, vor Feiertagen bis 17.00 Uhr“ Chat auf Kontakt- und Konto-Seiten nicht gefunden."},
          "filialen": {"url": "https://www.ukb.ch/ueber-uns/standorte/geschaeftsstellen", "stand": "25.12.2026", "hinweis": "Urner Kantonalbank, gelesen am 25.12.2026: „Geschäftsstellen und Hauptsitz der Urner Kantonalbank“ Standortseite; Hauptsitz Altdorf."},
          "appIos": {"url": "https://apps.apple.com/ch/app/ukb-mobile-banking/id6736761910", "stand": "25.12.2026", "hinweis": "Urner Kantonalbank, gelesen am 25.12.2026: „averageUserRating 4.57026, userRatingCount 733 (Apple-Suche, Land ch)“ 'UKB TWINT' 4,78 (1313) ist die Twint-App."},
          "zinsfreiAbStart": {
            "url": "https://www.ukb.ch/hilfe-und-services/services/zinsen",
            "stand": "16.12.2026",
            "hinweis": "UKB, Zinsen, Aktuelle Zinssätze, Privatkonten: „Kontopaket Klassik 0.000%“ und „Privatkonto 0.000%“."
          },
          "keinDispoAbStart": {
            "url": "https://www.ukb.ch/dam/jcr:bf564765-bfc7-4a89-bcc8-e6d5271a9b46/Basisdokumente.pdf",
            "stand": "16.12.2026",
            "hinweis": "UKB, Unsere Basisdokumente (PDF, ohne Datum), Bedingungen Debit Mastercard, Abschnitt Belastungsrecht: „Trotz Überprüfung des aktuellen Kontosaldos zum Zeitpunkt bzw. zur Reservierung der Zahlung kann es je nach Wechselkurs bei der definitiven Buchung dazu führen, dass der Kontosaldo ins Minus fällt. Ebenso kann bei einer Sammelbuchung der resultierende Gesamtbetrag den Kontosaldo zum Zeitpunkt der Buchung des Gesamtbetrags übersteigen, sodass auf dem Konto ein Minussaldo resultiert.“ „Bei Überschreitung des Guthabens kann die Bank den geschuldeten Betrag sofort einfordern.“ Kein Rahmen bei Eröffnung belegt, ein Minus ist nicht ausgeschlossen, ein Sollzins steht nirgends. Grün (Elias VG20-01, 01.12.2026, und DR33-02, 22.12.2026; LG3e): Ab Start wird kein Rahmen eingeräumt, ein Dispo nur auf Antrag oder ein Zins für ein ungeplantes Minus allein macht nicht gelb, wie bei Trade Republic."
          },
          "karteOhneKredit": {
            "url": "https://www.ukb.ch/private/konten-und-karten/konten/kontopaket-klassik",
            "stand": "16.12.2026",
            "hinweis": "UKB, Kontopaket Klassik: „Kostenlose Debit Mastercard (Debit Mastercard Stu bis 26 Jahre)“. Factsheet Kontopaket Klassik (© UKB 04.2026): „Anzahl Debit Mastercards 1“. Die Bank nennt die Karte Debit Mastercard."
          },
          "kontofuehrung": {
            "url": "https://www.ukb.ch/private/konten-und-karten/konten/kontopaket-klassik",
            "stand": "16.12.2026",
            "hinweis": "UKB, Kontopaket Klassik: „CHF 4.00 ohne Rabatt“ und „CHF 2.75 mit Rabatt“. Factsheet (© UKB 04.2026): „Monatlicher Paketpreis ohne Rabatt CHF 4.00“, „Monatlicher Paketpreis mit Rabatt CHF 2.75“. Rabatt bei einem von: „Hypothek von mindestens 100'000 Franken“, „Vorsorgekonto 3a mit einer jährlichen Einzahlung von mindestens 500 Franken“, „Wertschriftendepot von mindestens 15’000 Franken“."
          },
          "debitkarte": {
            "url": "https://www.ukb.ch/private/konten-und-karten/konten/kontopaket-klassik",
            "stand": "16.12.2026",
            "hinweis": "UKB, Kontopaket Klassik: „1 kostenlose Debit Mastercard“, im Paketpreis enthalten. Zum Vergleich Factsheet Privatkonto (ohne Paket): „Debit Mastercard CHF 40.00“."
          },
          "abhebungen": {
            "url": "https://www.ukb.ch/private/konten-und-karten/konten/kontopaket-klassik",
            "stand": "16.12.2026",
            "hinweis": "UKB, Kontopaket Klassik: „Schweizweit kostenlos Bargeld an den Kantonalbank-Bancomaten beziehen“. Bancomat bei Fremdbanken: „CHF 2.00 pro Bezug“."
          },
          "bargeldEinzahlen": {
            "url": "https://www.ukb.ch/dam/jcr:7315c19b-65b4-4a86-90f9-dbc88877c72b/Factsheet-Kontopaket-Klassik.2026-04-14-14-53-40.pdf",
            "stand": "16.12.2026",
            "hinweis": "UKB, Factsheet Kontopaket Klassik (© UKB 04.2026): „24-Stunden-Zone: Rund um die Uhr kostenlos Bargeld beziehen oder einzahlen in unseren 24-Stunden-Zonen.“"
          },
          "sepaKostenlos": {
            "url": "https://www.ukb.ch/dam/jcr:506d19c9-a880-4733-83be-83555253228b/Factsheet%20Privatkonto.pdf",
            "stand": "16.12.2026",
            "hinweis": "UKB, Factsheet Privatkonto (ohne Datum), Zahlungsverkehr: „E-Banking-Zahlungen Schweiz und SEPA-Zahlungen kostenlos“. Kontopaket Klassik (Produktseite): „Kostenloses Mobile- und E-Banking“."
          }
        },
        "finanzPunkte": {
          "kontofuehrung": 3,
          "bankkarte": 10,
          "girocard": 0,
          "debitkarte": 5,
          "abheben": 4,
          "einzahlen": 1,
          "mobilesBezahlen": 4,
          "sepa": 4,
          "support": 4,
          "kontowechsel": 0,
          "app": 6,
          "ident": 0,
          "ohneBedingung": 0,
          "ausland": 3.5,
          "abzug": 0
        }
      },
      {
        "id": "okb-privatkonto-basis-ch",
        "name": "Obwaldner Kantonalbank",
        "produkt": "Privatkonto Basis (Service-Set Bezahlen Basis)",
        "domain": "okb.ch",
        "haus": "okb",
        "werte": {
          "zinsfreiAbStart": "gut",
          "keinDispoAbStart": "gut",
          "karteOhneKredit": "gut",
          "kontofuehrung": "3,75 CHF im Monat (3 CHF mit OKB-Rabatt)",
          "debitkarte": "Debit Mastercard, im Service-Set enthalten",
          "applePay": true,
          "abhebungen": "gratis an Bancomaten der OKB und aller Kantonalbanken in CHF und EUR",
          "bargeldEinzahlen": "kostenlos an OKB-Bancomaten in CHF und EUR",
          "auslandAbheben": "5 CHF je Bezug",
          "auslandFremdAbheben": "5 CHF je Bezug",
          "auslandFremdZahlen": "0 CHF",
          "sepaKostenlos": true,
          "kundenservice": "Telefon, E-Mail",
          "filialen": true,
          "appIos": "4,5 / 5"
        },
        "quellen": {
          "applePay": {"url": "https://www.okb.ch/private/konten-und-karten/karten/mobile-payment", "stand": "25.12.2026", "hinweis": "Obwaldner Kantonalbank, gelesen am 25.12.2026: „Anbieter: Apple Pay, Samsung Pay, Google Pay, Garmin Pay, Fidesmo Pay, SwatchPAY!“ Voraussetzung: 'Debit Mastercard, Debit Mastercard Stu, Kreditkarte oder Prepaid-Kreditkarte' (Suchergebnis)."},
          "auslandAbheben": {"url": "https://www.okb.ch/.dam/01d39e05-351f-4923-94d0-4fb81d40b6f4/OKB-Preisliste.pdf", "stand": "25.12.2026", "hinweis": "Obwaldner Kantonalbank, gelesen am 25.12.2026: „Geldautomat Ausland CHF 5.00 pro Bezug; Die Währungsumrechnung erfolgt zu einem branchenüblichen Devisenverkaufskurs.“ Gratis: false."},
          "auslandFremdAbheben": {"url": "https://www.okb.ch/.dam/01d39e05-351f-4923-94d0-4fb81d40b6f4/OKB-Preisliste.pdf", "stand": "25.12.2026", "hinweis": "Obwaldner Kantonalbank, gelesen am 25.12.2026: „Geldautomat Ausland CHF 5.00 pro Bezug“ Gleiche Zeile für alle Währungen. Gratis: false."},
          "auslandFremdZahlen": {"url": "https://www.okb.ch/.dam/01d39e05-351f-4923-94d0-4fb81d40b6f4/OKB-Preisliste.pdf", "stand": "25.12.2026", "hinweis": "Obwaldner Kantonalbank, gelesen am 25.12.2026: „Bargeldloses Bezahlen Ausland kostenlos; Die Währungsumrechnung erfolgt zu einem branchenüblichen Devisenverkaufskurs.“ Seite: 'Ohne Gebühren bezahlen im Ausland' (https://www.okb.ch/debit-mastercard). Wegen des unbezifferten Kurszuschlags nicht als gratis markiert."},
          "kundenservice": {"url": "https://www.okb.ch/ueber-uns/kontakt-und-standorte/wir-sind-fuer-sie-da/kontakt", "stand": "25.12.2026", "hinweis": "Obwaldner Kantonalbank, gelesen am 25.12.2026: „Telefon 041 666 22 11, Montag bis Freitag: 8.00 bis 17.30 Uhr“ E-Mail: Kontaktformular und 'Mitteilung senden'. Chat nicht gefunden."},
          "filialen": {"url": "https://www.okb.ch/ueber-uns/kontakt-und-standorte/wir-sind-fuer-sie-da/kontakt", "stand": "25.12.2026", "hinweis": "Obwaldner Kantonalbank, gelesen am 25.12.2026: „Unsere Filialen finden Sie in jeder Gemeinde – schnell und unkompliziert erreichbar.“ Standortseite: https://www.okb.ch/ueber-uns/kontakt-und-standorte/wir-sind-fuer-sie-da/standorte-und-oeffnungszeiten"},
          "appIos": {"url": "https://apps.apple.com/ch/app/okb-e-banking/id6742251256", "stand": "25.12.2026", "hinweis": "Obwaldner Kantonalbank, gelesen am 25.12.2026: „averageUserRating 4.47105, userRatingCount 898 (Apple-Suche, Land ch)“ 'OKB TWINT' 4,79 (3110) ist die Twint-App."},
          "zinsfreiAbStart": {
            "url": "https://www.okb.ch/private/konten-und-karten/privatkonten/privatkonto-basis",
            "stand": "16.12.2026",
            "hinweis": "OKB, Service-Set Bezahlen Basis, Abschnitt Zinsen: „Zinssatz 0,000 %“."
          },
          "keinDispoAbStart": {
            "url": "https://www.okb.ch/private/konten-und-karten/zahlen-und-fakten/zinssaetze",
            "stand": "16.12.2026",
            "hinweis": "OKB, Zinssätze, Konto-Überzugszins: „Der generelle Sollzins bei einem allfälligen Überzug des Kontos beträgt 9,5 Prozent. Dieser Zins gilt für alle Kontoarten, mit Ausnahme von Konten mit einer vertraglich geregelten Kreditlimite.“ Kein Rahmen bei Eröffnung belegt. Grün (Elias VG20-01, 01.12.2026, und DR33-02, 22.12.2026; LG3e): Ab Start wird kein Rahmen eingeräumt, ein Dispo nur auf Antrag oder ein Zins für ein ungeplantes Minus allein macht nicht gelb, wie bei Trade Republic."
          },
          "karteOhneKredit": {
            "url": "https://www.okb.ch/.dam/01d39e05-351f-4923-94d0-4fb81d40b6f4/OKB-Preisliste.pdf",
            "stand": "16.12.2026",
            "hinweis": "OKB, Preise, Gebühren und Konditionen „1. Oktober 2026“, Debit- und Bankkarten: „Eine Debit Mastercard ist kostenlos im Service-Set Bezahlen Basis oder Plus enthalten.“ Die Bank nennt die Karte Debit Mastercard."
          },
          "kontofuehrung": {
            "url": "https://www.okb.ch/.dam/01d39e05-351f-4923-94d0-4fb81d40b6f4/OKB-Preisliste.pdf",
            "stand": "16.12.2026",
            "hinweis": "OKB, Preisliste „1. Oktober 2026“, Konten, Monatsgebühr für Kontoführung Privatkonto Basis: „mit OKB-Rabatt: CHF 3.00“, „ohne OKB-Rabatt: CHF 3.75“. Rabatt: „Der OKB-Rabatt wird gewährt, sofern ein Kundenvermögen von mindestens CHF 30’000.00, eine Hypothek oder ein Kredit von mindestens CHF 100’000.00 oder eine Kredit-/Prepaid-Karte (exklusive Travel) bei der OKB geführt werden.“"
          },
          "debitkarte": {
            "url": "https://www.okb.ch/private/konten-und-karten/privatkonten/privatkonto-basis",
            "stand": "16.12.2026",
            "hinweis": "OKB, Service-Set Bezahlen Basis: „Kostenlose Debit Mastercard“, im Set enthalten (Gebühr siehe Kontoführung)."
          },
          "abhebungen": {
            "url": "https://www.okb.ch/.dam/01d39e05-351f-4923-94d0-4fb81d40b6f4/OKB-Preisliste.pdf",
            "stand": "16.12.2026",
            "hinweis": "OKB, Preisliste „1. Oktober 2026“, Bargeldbezug Privatkonto Basis: „Bancomat OKB kostenlos für CHF und EUR“, „Bancomat / Geldautomat andere Kantonalbanken kostenlos für CHF und EUR“, „andere Institute CHF 2.00 / EUR 3.50 pro Bezug“."
          },
          "bargeldEinzahlen": {
            "url": "https://www.okb.ch/.dam/01d39e05-351f-4923-94d0-4fb81d40b6f4/OKB-Preisliste.pdf",
            "stand": "16.12.2026",
            "hinweis": "OKB, Preisliste „1. Oktober 2026“: „Bargeldeinzahlung an OKB-Bancomaten kostenlos für CHF und EUR“."
          },
          "sepaKostenlos": {
            "url": "https://www.okb.ch/.dam/01d39e05-351f-4923-94d0-4fb81d40b6f4/OKB-Preisliste.pdf",
            "stand": "16.12.2026",
            "hinweis": "OKB, Preisliste „1. Oktober 2026“, Zahlungsausgang Inland CHF, Privatkonto Basis: „E-Banking-Auftrag kostenlos“."
          }
        },
        "finanzPunkte": {
          "kontofuehrung": 3,
          "bankkarte": 10,
          "girocard": 0,
          "debitkarte": 5,
          "abheben": 4,
          "einzahlen": 1,
          "mobilesBezahlen": 4,
          "sepa": 4,
          "support": 4,
          "kontowechsel": 0,
          "app": 6,
          "ident": 0,
          "ohneBedingung": 0,
          "ausland": 14,
          "abzug": 0
        }
      },
      {
        "id": "nkb-zahlen-click-ch",
        "name": "Nidwaldner Kantonalbank",
        "produkt": "ZAHLEN Click",
        "domain": "nkb.ch",
        "haus": "nkb",
        "werte": {
          "zinsfreiAbStart": "gut",
          "keinDispoAbStart": "gut",
          "karteOhneKredit": "gut",
          "kontofuehrung": "4,50 CHF im Monat (3,40 CHF ermässigt)",
          "debitkarte": "Visa Debit, im Paket enthalten",
          "applePay": true,
          "abhebungen": "gratis an Bancomaten aller Kantonalbanken",
          "bargeldEinzahlen": "an Einzahlern der NKB möglich, Preis nicht genannt",
          "auslandAbheben": "5 CHF je Bezug",
          "auslandFremdAbheben": "5 CHF je Bezug",
          "auslandFremdZahlen": "0,75 %",
          "sepaKostenlos": true,
          "kundenservice": "Telefon, E-Mail",
          "filialen": true,
          "appIos": "4,5 / 5"
        },
        "quellen": {
          "applePay": {"url": "https://www.nkb.ch/e-services/mobile-payment", "stand": "25.12.2026", "hinweis": "Nidwaldner Kantonalbank, gelesen am 25.12.2026: „Als NKB-Kunde profitieren Sie derzeit von den Services von TWINT, Apple Pay, Google Pay, Samsung Pay, Garmin Pay und SwatchPAY!“"},
          "bargeldEinzahlen": {"url": "https://www.nkb.ch/ueber-uns/kontakt", "stand": "25.12.2026", "hinweis": "Nidwaldner Kantonalbank, gelesen am 25.12.2026: „Briefkasten, Bancomat; Münz- und Noteneinzahler; Wechselgerät; Schrankfächer (während Öffnungszeiten)“ Preisübersicht ZAHLEN Click (Stand 03/2024) und Visa-Debit-Seite nennen keine Gebühr für Bargeld-Einzahlungen; Posteinzahlung „gemäss Posttarif“. Gesucht auf zahlen-click, preis-pdf, visadebit, kontakt."},
          "auslandAbheben": {"url": "https://www.nkb.ch/visadebit?parent=116", "stand": "25.12.2026", "hinweis": "Nidwaldner Kantonalbank, gelesen am 25.12.2026: „Bargeldbezug im Ausland: am Bancomaten CHF 5, am Schalter nicht möglich“"},
          "auslandFremdAbheben": {"url": "https://www.nkb.ch/visadebit?parent=116", "stand": "25.12.2026", "hinweis": "Nidwaldner Kantonalbank, gelesen am 25.12.2026: „Bargeldbezug im Ausland: am Bancomaten CHF 5, am Schalter nicht möglich; Transaktionen in Fremdwährung: Betrag zu NKB-Umrechnungskurs am Verrechnungstag der Buchung“"},
          "auslandFremdZahlen": {"url": "https://www.nkb.ch/visadebit?parent=116", "stand": "25.12.2026", "hinweis": "Nidwaldner Kantonalbank, gelesen am 25.12.2026: „Bargeldlos bezahlen: kostenlos in der Schweiz, weltweit 0.75% pro Transaktion“ Auch Online-Shops ohne Sitz in der Schweiz zählen als Auslandzahlung (0.75 %)."},
          "sepaKostenlos": {"url": "https://www.nkb.ch/sites/default/files/media/document/Preis-%20und%20Dienstleistungs%C3%BCbersicht%20ZAHLEN%20Click-2024.pdf", "stand": "25.12.2026", "hinweis": "Nidwaldner Kantonalbank, gelesen am 25.12.2026: „Zahlung Inland in CHF inklusive“ Preisübersicht ZAHLEN Click, E-Banking / Mobile Banking (Stand 18.03.2024). Brieflicher Auftrag in CHF CHF 15, Dauerauftrag durch die Bank CHF 5."},
          "kundenservice": {"url": "https://www.nkb.ch/ueber-uns/kontakt", "stand": "25.12.2026", "hinweis": "Nidwaldner Kantonalbank, gelesen am 25.12.2026: „NKB Beratungsteam (+41 41 619 22 22, info@nkb.ch): Montag – Freitag: 08.00 – 18.00 Uhr telefonisch und per Mail erreichbar“ Chat: auf der Kontaktseite kein Chat genannt (Kontaktseite durchsucht, nichts gefunden); falsch heißt hier „nicht belegt“."},
          "filialen": {"url": "https://www.nkb.ch/ueber-uns/kontakt", "stand": "25.12.2026", "hinweis": "Nidwaldner Kantonalbank, gelesen am 25.12.2026: „Hauptsitz Stans; Geschäftsstelle Beckenried, Dorfstrasse 47, 6375 Beckenried; Services: Briefkasten, Bancomat; Münz- und Noteneinzahler“"},
          "appIos": {"url": "https://apps.apple.com/ch/app/nkb-mobile-banking/id6479345758", "stand": "25.12.2026", "hinweis": "Nidwaldner Kantonalbank, gelesen am 25.12.2026: „averageUserRating 4.49267, userRatingCount 1159 (iTunes-Suche country=ch, 25.12.2026)“ Anzeige 4,5 (gerundet 4,49)."},
          "zinsfreiAbStart": {
            "url": "https://www.nkb.ch/zahlen-click",
            "stand": "16.12.2026",
            "hinweis": "NKB, ZAHLEN Click, Produkt-Konditionen: „Zinssatz 0,000 %“."
          },
          "keinDispoAbStart": {
            "url": "https://www.nkb.ch/services/zinsen",
            "stand": "16.12.2026",
            "hinweis": "NKB, Zinsen (Seitenfuß „Alle Angaben ohne Gewähr, 14. Dezember 2026“): „Bei kurzfristigen Kontoüberzügen belastet die Nidwaldner Kantonalbank einen Sollzins, welcher sich nach dem Markt richtet. Dieser Sollzins beträgt derzeit und bis auf Weiteres 9,0 %.“ Kein Rahmen bei Eröffnung belegt. Grün (Elias VG20-01, 01.12.2026, und DR33-02, 22.12.2026; LG3e): Ab Start wird kein Rahmen eingeräumt, ein Dispo nur auf Antrag oder ein Zins für ein ungeplantes Minus allein macht nicht gelb, wie bei Trade Republic."
          },
          "karteOhneKredit": {
            "url": "https://www.nkb.ch/private/ihre-beduerfnisse/zahlen-privat",
            "stand": "16.12.2026",
            "hinweis": "NKB, Zahlen Privat, Karten: „Visa Debit direkte Kontobelastung“; Paket ZAHLEN Click: „Debitkarte und Konto inklusive“. Die Bank nennt die Karte Visa Debit."
          },
          "kontofuehrung": {
            "url": "https://www.nkb.ch/zahlen-click",
            "stand": "16.12.2026",
            "hinweis": "NKB, ZAHLEN Click, Produkt-Konditionen: „Gebühr monatlich CHF 4.50 bzw. CHF 3.40 ermässigt“. Zusatzleistungen: „Sie profitieren von vergünstigten Paketpreisen, wenn Sie ein Finanzierungsprodukt über mindestens CHF 100’000 oder ein Vermögen von mindestens CHF 50’000 bei der NKB besitzen (inkl. Vorsorgevermögen).“"
          },
          "debitkarte": {
            "url": "https://www.nkb.ch/zahlen-click",
            "stand": "16.12.2026",
            "hinweis": "NKB, ZAHLEN Click, Ihre Vorteile und Leistungen: „1 Privatkonto“, „1 Visa Debit-Karte“. Zahlen Privat, Visa Debit einzeln: „Jahresgebühr CHF 50“."
          },
          "abhebungen": {
            "url": "https://www.nkb.ch/zahlen-click",
            "stand": "16.12.2026",
            "hinweis": "NKB, ZAHLEN Click, Ihre Vorteile und Leistungen: „gebührenfreier Bargeldbezug an allen Bancomaten der Kantonalbanken“."
          }
        },
        "finanzPunkte": {
          "kontofuehrung": 3,
          "bankkarte": 10,
          "girocard": 0,
          "debitkarte": 5,
          "abheben": 4,
          "einzahlen": 0.5,
          "mobilesBezahlen": 4,
          "sepa": 4,
          "support": 4,
          "kontowechsel": 0,
          "app": 4,
          "ident": 0,
          "ohneBedingung": 0,
          "ausland": 7,
          "abzug": 0
        }
      },
      {
        "id": "glkb-servicekonto-privat-easy-ch",
        "name": "Glarner Kantonalbank",
        "produkt": "Servicekonto Privat easy (Glarner Set)",
        "domain": "glkb.ch",
        "haus": "glkb",
        "werte": {
          "zinsfreiAbStart": "gut",
          "keinDispoAbStart": "gut",
          "karteOhneKredit": "gut",
          "kontofuehrung": "1 CHF im Monat (4 CHF im Glarner Set mit Debit Mastercard)",
          "debitkarte": "Glarner Debit Mastercard, 3 CHF im Monat (nur im Glarner Set)",
          "applePay": true,
          "abhebungen": "gratis an Bancomaten der GLKB und anderer Kantonalbanken in CHF",
          "bargeldEinzahlen": "kostenlos an GLKB-Einzahlungsautomaten",
          "auslandAbheben": "0,8 %, mindestens 5 CHF",
          "auslandFremdAbheben": "0,8 %, mindestens 5 CHF",
          "auslandFremdZahlen": "1,75 %, höchstens 1,50 CHF",
          "sepaKostenlos": true,
          "kundenservice": "Telefon, E-Mail",
          "filialen": true,
          "appIos": "3,8 / 5"
        },
        "quellen": {
          "applePay": {"url": "https://glkb.ch/private/konten-karten/karten/mobile-payment", "stand": "25.12.2026", "hinweis": "Glarner Kantonalbank, gelesen am 25.12.2026: „Mobile Payment: Apple, Google, Samsung Pay & TWINT (Seitentitel); Abschnitt „Digitale Zahlungsmittel“ mit Apple Pay, Samsung Pay, Google Pay, GLKB TWINT“ Debit-Mastercard-Seite: „Mobile und wearable Payments (Smartphone und Smartwatch)“. Die Seiten nennen die Wallets nur als Überschriften, keinen ausführlichen Satz."},
          "bargeldEinzahlen": {"url": "https://glkb.ch/.dam/3f96c8cc-498e-4124-a5c6-0214c062840a/glkb-basisleistungen-pk-gebuehrenuebersicht.pdf", "stand": "25.12.2026", "hinweis": "Glarner Kantonalbank, gelesen am 25.12.2026: „Bargeldeinzahlung an GLKB (Einzahlungsautomaten/Münzwechslern) § Noten / Münzen in CHF auf CHF-Konto kostenlos“ Debit-Mastercard-Seite: „Bargeldeinzahlungen an ausgewählten Geldautomaten der Glarner Kantonalbank“. Am Schalter: Einzahlung auf Servicekonto laut Preisliste Abschnitt Schaltergeschäfte (Seite 7), nicht einzeln geprüft."},
          "auslandAbheben": {"url": "https://glkb.ch/.dam/3f96c8cc-498e-4124-a5c6-0214c062840a/glkb-basisleistungen-pk-gebuehrenuebersicht.pdf", "stand": "25.12.2026", "hinweis": "Glarner Kantonalbank, gelesen am 25.12.2026: „Bargeldbezug an Bancomaten im Ausland 0.8 %, mind. CHF 5“ Gilt für Bezug im Ausland ohne Unterschied der Währung."},
          "auslandFremdAbheben": {"url": "https://glkb.ch/.dam/3f96c8cc-498e-4124-a5c6-0214c062840a/glkb-basisleistungen-pk-gebuehrenuebersicht.pdf", "stand": "25.12.2026", "hinweis": "Glarner Kantonalbank, gelesen am 25.12.2026: „Bargeldbezug an Bancomaten im Ausland 0.8 %, mind. CHF 5“ Gilt für Bezug im Ausland ohne Unterschied der Währung."},
          "auslandFremdZahlen": {"url": "https://glkb.ch/.dam/3f96c8cc-498e-4124-a5c6-0214c062840a/glkb-basisleistungen-pk-gebuehrenuebersicht.pdf", "stand": "25.12.2026", "hinweis": "Glarner Kantonalbank, gelesen am 25.12.2026: „Einkauf (Bezahlen im Geschäft & Internet) § im Ausland 1.75 %, max. CHF 1,50“ Die Bank schreibt „1.75 %, max. CHF 1,50“ (Kartenpreise Glarner Debit Mastercard); wie sich die beiden Angaben verbinden, erklärt sie nicht. In der Schweiz kostenlos."},
          "kundenservice": {"url": "https://glkb.ch/die-glkb/kontakt", "stand": "25.12.2026", "hinweis": "Glarner Kantonalbank, gelesen am 25.12.2026: „Telefon & E-Mail 0844 773 773 Montag bis Freitag von 8 bis 18 Uhr glkb@glkb.ch“ Zusätzlich Live-Support (Telefon mit Bildschirm teilen im E-Banking); kein Chat genannt, daher false = nicht belegt. Telefon 0844: „Kann je nach Anbieter Kosten von 7.5 Rappen pro Minute verursachen“."},
          "filialen": {"url": "https://glkb.ch/die-glkb/kontakt/standorte-oeffnungzeiten", "stand": "25.12.2026", "hinweis": "Glarner Kantonalbank, gelesen am 25.12.2026: „Hauptfiliale Glarus, Hauptstrasse 21, 8750 Glarus; Filiale Linthal; Filiale Näfels-Mollis; Filiale Netstal; Filiale Niederurnen; Filiale Schwanden“"},
          "appIos": {"url": "https://apps.apple.com/ch/app/glkb/id878918730", "stand": "25.12.2026", "hinweis": "Glarner Kantonalbank, gelesen am 25.12.2026: „averageUserRating 3.75, userRatingCount 28 (iTunes-Suche country=ch, 25.12.2026)“ Ob diese App die Mobile-Banking-App ist, nicht auf Bankseite geprüft; einzige GLKB-Bankingapp im Suchergebnis. Daneben „GLKB TWINT“ 4.78 (2035), nicht gemeint."},
          "zinsfreiAbStart": {
            "url": "https://glkb.ch/die-glkb/zinsen",
            "stand": "16.12.2026",
            "hinweis": "GLKB, Zinsen, Servicekonten Privat: „Servicekonto Privat easy 0,000 %“. Factsheet Servicekonto Privat und Privat easy („Gültig ab 01.07.2026“): „Zinssatz 0.000 %“."
          },
          "keinDispoAbStart": {
            "url": "https://glkb.ch/die-glkb/zinsen",
            "stand": "16.12.2026",
            "hinweis": "GLKB, Zinsen, Guthabenzinsen: „Sofern nicht anders vereinbart, gelten für Kontoüberzüge ab dem 01.04.2023 folgende Sollzinssätze: CHF-Konten 9.500%, Fremdwährungskonten 10.500%“. Kein Rahmen bei Eröffnung belegt. Grün (Elias VG20-01, 01.12.2026, und DR33-02, 22.12.2026; LG3e): Ab Start wird kein Rahmen eingeräumt, ein Dispo nur auf Antrag oder ein Zins für ein ungeplantes Minus allein macht nicht gelb, wie bei Trade Republic."
          },
          "karteOhneKredit": {
            "url": "https://glkb.ch/.dam/3f96c8cc-498e-4124-a5c6-0214c062840a/glkb-basisleistungen-pk-gebuehrenuebersicht.pdf",
            "stand": "16.12.2026",
            "hinweis": "GLKB, Gebührenübersicht Basisleistungen Privatkunden („Gültig ab 01.07.2026“), Karten: „Glarner Debit Mastercard CHF 3“. Die Bank nennt die Karte Debit Mastercard, Einkauf in der Schweiz „kostenlos“."
          },
          "kontofuehrung": {
            "url": "https://glkb.ch/.dam/430c19ff-dbac-4879-96fd-90d280883fc3/glkb-servicekonto-privat-und-privat-easy-factsheet.pdf",
            "stand": "16.12.2026",
            "hinweis": "GLKB, Factsheet Servicekonto Privat/Privat easy („Gültig ab 01.07.2026“): „Servicekonto Privat easy § CHF 1.– pro Monat als Einzelkonto § CHF 4.– pro Monat im Glarner Set (Konto, Glarner Debit Mastercard und Vorteilsprogramm)“."
          },
          "debitkarte": {
            "url": "https://glkb.ch/.dam/430c19ff-dbac-4879-96fd-90d280883fc3/glkb-servicekonto-privat-und-privat-easy-factsheet.pdf",
            "stand": "16.12.2026",
            "hinweis": "GLKB, Factsheet („Gültig ab 01.07.2026“): „Die Glarner Debit Mastercard oder eine Kreditkarte sind nur in Verbindung mit dem Glarner Set erhältlich“. Gebührenübersicht: „Glarner Debit Mastercard CHF 3“ (pro Monat im Set)."
          },
          "abhebungen": {
            "url": "https://glkb.ch/.dam/3f96c8cc-498e-4124-a5c6-0214c062840a/glkb-basisleistungen-pk-gebuehrenuebersicht.pdf",
            "stand": "16.12.2026",
            "hinweis": "GLKB, Gebührenübersicht („Gültig ab 01.07.2026“), Bargeldbezug in CHF ab CHF-Konto: „an GLKB-Bancomaten kostenlos“, „an Bancomaten anderer Kantonalbanken kostenlos“, „an Bancomaten anderer CH-Institute CHF 2“."
          },
          "sepaKostenlos": {
            "url": "https://glkb.ch/.dam/3f96c8cc-498e-4124-a5c6-0214c062840a/glkb-basisleistungen-pk-gebuehrenuebersicht.pdf",
            "stand": "16.12.2026",
            "hinweis": "GLKB, Gebührenübersicht („Gültig ab 01.07.2026“): „Zahlungsauftrag via GLKB E-Banking § Servicekonto kostenlos“, „Dauerauftrag via GLKB E-Banking kostenlos“."
          }
        },
        "finanzPunkte": {
          "kontofuehrung": 7.5,
          "bankkarte": 0,
          "girocard": 0,
          "debitkarte": 0,
          "abheben": 4,
          "einzahlen": 1,
          "mobilesBezahlen": 4,
          "sepa": 4,
          "support": 4,
          "kontowechsel": 0,
          "app": 2,
          "ident": 0,
          "ohneBedingung": 0,
          "ausland": 3.5,
          "abzug": 0
        }
      },
      {
        "id": "bcn-compte-prive-ch",
        "name": "Banque Cantonale Neuchâteloise",
        "produkt": "Compte Privé",
        "domain": "bcn.ch",
        "haus": "bcn",
        "werte": {
          "zinsfreiAbStart": "gut",
          "keinDispoAbStart": null,
          "karteOhneKredit": "gut",
          "kontofuehrung": "1 CHF im Monat (5 CHF ohne BCN-Netbanking)",
          "debitkarte": "Debit Mastercard, 50 CHF im Jahr",
          "applePay": true,
          "abhebungen": "gratis an Bancomaten der Kantonalbanken in der Schweiz",
          "bargeldEinzahlen": "an BCN-Automaten möglich, Preis nicht genannt",
          "auslandAbheben": "5 CHF je Bezug",
          "auslandFremdAbheben": "5 CHF je Bezug",
          "auslandFremdZahlen": "1,50 CHF je Zahlung",
          "sepaKostenlos": true,
          "kundenservice": "Telefon",
          "filialen": true,
          "appIos": "4,4 / 5"
        },
        "quellen": {
          "applePay": {"url": "https://bcn.ch/e-services/paiements-mobiles/paiements-mobiles", "stand": "25.12.2026", "hinweis": "Banque Cantonale Neuchâteloise, gelesen am 25.12.2026: „Apple Pay est un service de paiement mobile et de portefeuille numérique d'Apple qui permet aux utilisateurs d'effectuer des paiements sécurisés en personne, dans les applications et en ligne“ Seite „Paiements mobiles“ der BCN führt Apple Pay und Google Pay als Lösungen; die Karte „Debit Mastercard BCN“ nennt „Réglez en toute sécurité avec votre smartphone ou votre smartwatch“ (Paiements mobiles)."},
          "bargeldEinzahlen": {"url": "https://bcn.ch/particuliers/au-quotidien/les-cartes/debit-mastercard-bcn", "stand": "25.12.2026", "hinweis": "Banque Cantonale Neuchâteloise, gelesen am 25.12.2026: „Déposez de l'argent aux appareils BCN“ Preis für Bareinzahlungen steht weder auf der Seite Compte Privé noch auf der Debit-Mastercard-Seite noch im Flexipack. Gesucht auf diesen drei Seiten."},
          "auslandAbheben": {"url": "https://bcn.ch/particuliers/au-quotidien/les-cartes/debit-mastercard-bcn", "stand": "25.12.2026", "hinweis": "Banque Cantonale Neuchâteloise, gelesen am 25.12.2026: „Retrait aux distributeurs à l'étranger CHF 5.-“"},
          "auslandFremdAbheben": {"url": "https://bcn.ch/particuliers/au-quotidien/les-cartes/debit-mastercard-bcn", "stand": "25.12.2026", "hinweis": "Banque Cantonale Neuchâteloise, gelesen am 25.12.2026: „Retrait aux distributeurs à l'étranger CHF 5.-“"},
          "auslandFremdZahlen": {"url": "https://bcn.ch/particuliers/au-quotidien/les-cartes/debit-mastercard-bcn", "stand": "25.12.2026", "hinweis": "Banque Cantonale Neuchâteloise, gelesen am 25.12.2026: „Transaction à l'étranger ou en monnaie étrangère CHF 1.50“"},
          "kundenservice": {"url": "https://bcn.ch/la-bcn/contact", "stand": "25.12.2026", "hinweis": "Banque Cantonale Neuchâteloise, gelesen am 25.12.2026: „Téléphone +41 32 723 61 11, Lundi à Vendredi, de 07h30 à 18h30; Hotline e-services 0800 820 620 (appel gratuit)“ Kontaktformular vorhanden; kein Chat gefunden (chat false = nicht belegt)."},
          "filialen": {"url": "https://bcn.ch/la-bcn/contact/agences-et-bancomats", "stand": "25.12.2026", "hinweis": "Banque Cantonale Neuchâteloise, gelesen am 25.12.2026: „Agences: Cernier, Colombier, Couvet, Fleurier, La Chaux-de-Fonds, Le Landeron, Le Locle, Marin-Epagnier, Neuchâtel, Peseux, Saint-Aubin-Sauges“ Aufzählung aus dem Terminformular (Agence préférée); Seite Agences et Bancomats listet Agenturen."},
          "appIos": {"url": "https://apps.apple.com/ch/app/mybcn/id6737313988", "stand": "25.12.2026", "hinweis": "Banque Cantonale Neuchâteloise, gelesen am 25.12.2026: „averageUserRating 4.42268, userRatingCount 97 (iTunes-Suche country=ch, 25.12.2026)“ Flexipack-Seite nennt „MyBCN et BCN-Netbanking“ als Zugang."},
          "zinsfreiAbStart": {
            "url": "https://bcn.ch/particuliers/au-quotidien/les-comptes/prive",
            "stand": "16.12.2026",
            "hinweis": "BCN, Compte Privé, Informations sur le compte: „Taux d'intérêt créditeur 0,0000%“."
          },
          "karteOhneKredit": {
            "url": "https://bcn.ch/particuliers/au-quotidien/les-cartes/debit-mastercard-bcn",
            "stand": "16.12.2026",
            "hinweis": "BCN, Debit Mastercard BCN: „Débit“, „Paiement par acomptes Non“. Die Bank nennt die Karte Debit Mastercard."
          },
          "kontofuehrung": {
            "url": "https://bcn.ch/particuliers/au-quotidien/les-comptes/prive",
            "stand": "16.12.2026",
            "hinweis": "BCN, Compte Privé: „Frais de tenue de compte CHF 1.- / mois (CHF 5.- / mois sans BCN-Netbanking)“."
          },
          "debitkarte": {
            "url": "https://bcn.ch/particuliers/au-quotidien/les-cartes/debit-mastercard-bcn",
            "stand": "16.12.2026",
            "hinweis": "BCN, Debit Mastercard BCN, Cotisations et frais: „Cotisation annuelle de la carte principale CHF 50.-“."
          },
          "abhebungen": {
            "url": "https://bcn.ch/particuliers/au-quotidien/les-cartes/debit-mastercard-bcn",
            "stand": "16.12.2026",
            "hinweis": "BCN, Debit Mastercard BCN: „Retrait aux distributeurs des banques cantonales suisses Gratuit“; „Retrait aux distributeurs d'autres établissements Retrait en CHF: CHF 2.-“."
          },
          "sepaKostenlos": {
            "url": "https://bcn.ch/particuliers/au-quotidien/les-comptes/prive",
            "stand": "16.12.2026",
            "hinweis": "BCN, Compte Privé, Transactions en Suisse et en CHF: „BCN-Netbanking Sans frais“; „Paiement e-banking en Europe en EUR/SEPA CHF 0.50“."
          }
        },
        "finanzPunkte": {
          "kontofuehrung": 7.5,
          "bankkarte": 0,
          "girocard": 0,
          "debitkarte": 0,
          "abheben": 4,
          "einzahlen": 0.5,
          "mobilesBezahlen": 4,
          "sepa": 4,
          "support": 4,
          "kontowechsel": 0,
          "app": 4,
          "ident": 0,
          "ohneBedingung": 0,
          "ausland": 3.5,
          "abzug": 0
        }
      },
      {
        "id": "bcj-compte-revenu-ch",
        "name": "Banque Cantonale du Jura",
        "produkt": "Compte revenu",
        "domain": "bcj.ch",
        "haus": "bcj",
        "werte": {
          "zinsfreiAbStart": "gut",
          "keinDispoAbStart": "gut",
          "karteOhneKredit": "gut",
          "kontofuehrung": "2 CHF im Monat (0 CHF im ePACK)",
          "debitkarte": "Debit Mastercard, 50 CHF im Jahr (0 CHF im ePACK)",
          "applePay": true,
          "abhebungen": "gratis an BCJ- und Kantonalbank-Bancomaten in CHF und EUR",
          "bargeldEinzahlen": "an BCJ-Automaten möglich, Preis nicht genannt",
          "auslandAbheben": "5 CHF je Bezug",
          "auslandFremdAbheben": "5 CHF je Bezug",
          "auslandFremdZahlen": "1,50 CHF je Zahlung",
          "sepaKostenlos": true,
          "kundenservice": "Telefon",
          "filialen": true,
          "appIos": "4,5 / 5"
        },
        "quellen": {
          "bargeldEinzahlen": {"url": "https://www.bcj.ch/Htdocs/Files/v/5dbc2db0925140c215eaaa55f2fd8823a3bfd22e637ec804647d4314668856fb.pdf/Tarif-des-prestations-01.11.2026.pdf", "stand": "25.12.2026", "hinweis": "Banque Cantonale du Jura, gelesen am 25.12.2026: „Versomat – monnayeur: Versement de billets CHF et EUR, Versement de pièces CHF; Depomat – monnayeur: Versement de billets CHF et EUR, Versement de pièces CHF“ Tarif Nov. 2026, Abschnitt 9 E-services, Appareils libre-service (Standorte u. a. Moutier, Delémont, Courroux, Bassecourt, Porrentruy, Saignelégier). Im Tarif steht kein Preis für Bareinzahlungen; Post-Einzahlungen: Drittkosten werden weiterbelastet („frais de tiers … versements postaux“). Schalter: nur Bezüge werden aufgeführt (12 pro Jahr gratis)."},
          "auslandAbheben": {"url": "https://www.bcj.ch/Htdocs/Files/v/5dbc2db0925140c215eaaa55f2fd8823a3bfd22e637ec804647d4314668856fb.pdf/Tarif-des-prestations-01.11.2026.pdf", "stand": "25.12.2026", "hinweis": "Banque Cantonale du Jura, gelesen am 25.12.2026: „Retrait, distributeurs à l'étranger CHF 5.– par retrait“ Gilt ohne Unterschied der Währung für Automaten im Ausland."},
          "auslandFremdAbheben": {"url": "https://www.bcj.ch/Htdocs/Files/v/5dbc2db0925140c215eaaa55f2fd8823a3bfd22e637ec804647d4314668856fb.pdf/Tarif-des-prestations-01.11.2026.pdf", "stand": "25.12.2026", "hinweis": "Banque Cantonale du Jura, gelesen am 25.12.2026: „Retrait, distributeurs à l'étranger CHF 5.– par retrait“"},
          "auslandFremdZahlen": {"url": "https://www.bcj.ch/Htdocs/Files/v/5dbc2db0925140c215eaaa55f2fd8823a3bfd22e637ec804647d4314668856fb.pdf/Tarif-des-prestations-01.11.2026.pdf", "stand": "25.12.2026", "hinweis": "Banque Cantonale du Jura, gelesen am 25.12.2026: „Transaction en CHF: En Suisse Gratuit, A l'étranger CHF 1.50 par paiement; Transaction en EUR CHF 1.50 par paiement; Transaction en monnaies étrangères CHF 1.50 par paiement“ Tarif 3.2 Particuliers, cartes (Debit Mastercard CHF)."},
          "kundenservice": {"url": "https://www.bcj.ch/fr/La-BCJ/Nous-contacter.html", "stand": "25.12.2026", "hinweis": "Banque Cantonale du Jura, gelesen am 25.12.2026: „Tél. +41 (0)32 465 13 01; Support e-services 032 465 13 01“ Kontaktseite bietet Telefon und Formular (mit E-Mail-Feld), keinen Chat; chat false = nicht belegt."},
          "filialen": {"url": "https://www.bcj.ch/fr/La-BCJ/Succursales-et-bancomats.html", "stand": "25.12.2026", "hinweis": "Banque Cantonale du Jura, gelesen am 25.12.2026: „Succursales et bancomats: Bassecourt, Delémont, Porrentruy, Saignelégier (u. a.), Hauptsitz Rue de la Chaumont 10, 2900 Porrentruy“"},
          "appIos": {"url": "https://apps.apple.com/ch/app/ma-bcj/id6618138795", "stand": "25.12.2026", "hinweis": "Banque Cantonale du Jura, gelesen am 25.12.2026: „averageUserRating 4.5, userRatingCount 24 (iTunes-Suche country=ch, 25.12.2026)“ Das Tarifblatt (01.11.2026) nennt als Banking-App „Ma BCJ“. Die ältere „BCJ Mobile Banking“ steht noch im Store: 3.89 aus 27 Bewertungen (https://apps.apple.com/ch/app/bcj-mobile-banking/id1130861647)."},
          "zinsfreiAbStart": {
            "url": "https://www.bcj.ch/Htdocs/Files/v/f4f2ba3b6263c05933427d7769346345f4dc95d03a9f516f1056f9ab57d1d9d6.pdf/Taux_20260109.pdf",
            "stand": "16.12.2026",
            "hinweis": "BCJ, Taux des comptes („Valables dès le 1er septembre 2026“), Comptes privés: „Revenu … Taux d’intérêt 0.00%“."
          },
          "keinDispoAbStart": {
            "url": "https://www.bcj.ch/Htdocs/Files/v/f4f2ba3b6263c05933427d7769346345f4dc95d03a9f516f1056f9ab57d1d9d6.pdf/Taux_20260109.pdf",
            "stand": "16.12.2026",
            "hinweis": "BCJ, Taux des comptes („Valables dès le 1er septembre 2026“): „Intérêts débiteurs sur comptes : 9.5 %“. Kein Rahmen bei Eröffnung belegt. Grün (Elias VG20-01, 01.12.2026, und DR33-02, 22.12.2026; LG3e): Ab Start wird kein Rahmen eingeräumt, ein Dispo nur auf Antrag oder ein Zins für ein ungeplantes Minus allein macht nicht gelb, wie bei Trade Republic."
          },
          "karteOhneKredit": {
            "url": "https://www.bcj.ch/Htdocs/Files/v/5dbc2db0925140c215eaaa55f2fd8823a3bfd22e637ec804647d4314668856fb.pdf/Tarif-des-prestations-01.11.2026.pdf",
            "stand": "16.12.2026",
            "hinweis": "BCJ, Tarif des prestations („Valable dès le 1er novembre 2026“), Cartes de débit: „Debit Mastercard® CHF“. Die Bank nennt die Karte Debit Mastercard."
          },
          "kontofuehrung": {
            "url": "https://www.bcj.ch/Htdocs/Files/v/5dbc2db0925140c215eaaa55f2fd8823a3bfd22e637ec804647d4314668856fb.pdf/Tarif-des-prestations-01.11.2026.pdf",
            "stand": "16.12.2026",
            "hinweis": "BCJ, Tarif des prestations („Valable dès le 1er novembre 2026“), Particuliers, comptes: „Compte revenu … Frais de gestion CHF 2.– / mois“, „Gratuit dans un ePACK“; Clientèle „Dès 25 ans“."
          },
          "debitkarte": {
            "url": "https://www.bcj.ch/Htdocs/Files/v/5dbc2db0925140c215eaaa55f2fd8823a3bfd22e637ec804647d4314668856fb.pdf/Tarif-des-prestations-01.11.2026.pdf",
            "stand": "16.12.2026",
            "hinweis": "BCJ, Tarif des prestations („Valable dès le 1er novembre 2026“), Particuliers, cartes: „Debit Mastercard® CHF Cotisation annuelle CHF 50.–“, „Gratuit dans un ePACK“."
          },
          "applePay": {
            "url": "https://www.bcj.ch/Htdocs/Files/v/5dbc2db0925140c215eaaa55f2fd8823a3bfd22e637ec804647d4314668856fb.pdf/Tarif-des-prestations-01.11.2026.pdf",
            "stand": "16.12.2026",
            "hinweis": "BCJ, Tarif des prestations („Valable dès le 1er novembre 2026“), Cartes: „Portefeuille numérique Payez facilement avec votre smartphone, montre connectée grâce à Apple Pay, Samsung Pay, Google Pay, Garmin Pay, etc.“"
          },
          "abhebungen": {
            "url": "https://www.bcj.ch/Htdocs/Files/v/5dbc2db0925140c215eaaa55f2fd8823a3bfd22e637ec804647d4314668856fb.pdf/Tarif-des-prestations-01.11.2026.pdf",
            "stand": "16.12.2026",
            "hinweis": "BCJ, Tarif des prestations („Valable dès le 1er novembre 2026“), Debit Mastercard CHF: „Retrait CHF et EUR, distributeurs BCJ Gratuit“, „Retrait CHF et EUR, distributeurs des banques cantonales Gratuit“, „Retrait CHF, distributeurs autres banques CHF 2.– par retrait“."
          },
          "sepaKostenlos": {
            "url": "https://www.bcj.ch/Htdocs/Files/v/5dbc2db0925140c215eaaa55f2fd8823a3bfd22e637ec804647d4314668856fb.pdf/Tarif-des-prestations-01.11.2026.pdf",
            "stand": "16.12.2026",
            "hinweis": "BCJ, Tarif des prestations („Valable dès le 1er novembre 2026“), Trafic des paiements: „Ordre de paiement via BCJ-Net Gratuit“."
          }
        },
        "finanzPunkte": {
          "kontofuehrung": 5,
          "bankkarte": 0,
          "girocard": 0,
          "debitkarte": 0,
          "abheben": 4,
          "einzahlen": 0.5,
          "mobilesBezahlen": 4,
          "sepa": 4,
          "support": 4,
          "kontowechsel": 0,
          "app": 6,
          "ident": 0,
          "ohneBedingung": 0,
          "ausland": 3.5,
          "abzug": 0
        }
      },
      {
        "id": "bank-avera-privatkonto-ch",
        "name": "Bank Avera",
        "produkt": "Privatkonto (Paket Debit)",
        "domain": "bank-avera.ch",
        "haus": "bank-avera",
        "werte": {
          "zinsfreiAbStart": "gut",
          "keinDispoAbStart": "gut",
          "karteOhneKredit": "gut",
          "kontofuehrung": "0 CHF (ab 10 ausgehenden Transaktionen im Monat, sonst 4 CHF)",
          "debitkarte": "Debit Mastercard, 0 CHF (gleiche Bedingung)",
          "applePay": true,
          "abhebungen": "gratis an allen Bancomaten in der Schweiz",
          "bargeldEinzahlen": "Noten an ausgewählten Avera-Automaten, Preis nicht genannt",
          "auslandAbheben": "5 CHF je Bezug",
          "auslandFremdAbheben": "5 CHF je Bezug",
          "auslandFremdZahlen": "1,25 %, höchstens 1,50 CHF",
          "sepaKostenlos": true,
          "kundenservice": "Telefon, Chat, E-Mail",
          "filialen": true,
          "appIos": "4,2 / 5"
        },
        "quellen": {
          "applePay": {"url": "https://bank-avera.ch/private/zahlen-sparen/mobile-payment", "stand": "25.12.2026", "hinweis": "Bank Avera, gelesen am 25.12.2026: „Beim Mobile Payment bieten wir Ihnen TWINT, Apple Pay, Google Pay und Samsung Pay an.“ Satz auf der Seite: „Nutzen Sie Mobile Payment oder Wearables mit Ihrer Bank Avera Debit Mastercard oder Kreditkarte …“"},
          "bargeldEinzahlen": {"url": "https://bank-avera.ch/download_file/255/1935", "stand": "25.12.2026", "hinweis": "Bank Avera, gelesen am 25.12.2026: „Bargeldeinzahlungen an ausgewählten Bank Avera Geldautomaten; Münzeinzahlungen Für Kunden am Geldautomaten 2 %, mind. CHF 10.– Einzahlungen bis CHF 50.– gratis“ Factsheet Debit Mastercard (Funktionen) nennt die Noten-Einzahlung; die Konditionen führen unter „Bargeldverkehr“ nur Münzeinzahlungen mit Preis auf. Eine Gebühr für Noteneinzahlungen steht nicht. Post-Einzahlungen werden weiterberechnet."},
          "auslandAbheben": {"url": "https://bank-avera.ch/download_file/255/1935", "stand": "25.12.2026", "hinweis": "Bank Avera, gelesen am 25.12.2026: „Bargeldbezug am Geldautomaten Im Ausland CHF 5.–“"},
          "auslandFremdAbheben": {"url": "https://bank-avera.ch/download_file/255/1935", "stand": "25.12.2026", "hinweis": "Bank Avera, gelesen am 25.12.2026: „Bargeldbezug am Geldautomaten Im Ausland CHF 5.–“"},
          "auslandFremdZahlen": {"url": "https://bank-avera.ch/download_file/255/1935", "stand": "25.12.2026", "hinweis": "Bank Avera, gelesen am 25.12.2026: „Einkauf Geschäft / online Im Ausland 1,25 %, max. CHF 1.50“ Die Bank schreibt „1,25 %, max. CHF 1.50“; ob 1,25 % und 1.50 zusammen oder alternativ gelten, erklärt sie nicht."},
          "kundenservice": {"url": "https://bank-avera.ch/private/zahlen-sparen/kontoeroeffnung/privatkonto", "stand": "25.12.2026", "hinweis": "Bank Avera, gelesen am 25.12.2026: „Telefon +41 44 933 54 00, Mo – Fr: 08.00 bis 17.30 Uhr; Kontakt: Telefon, Kontaktformular, Standort, Chat“ E-Mail aus dem Factsheet Privatkonto (August 2024): „044 933 54 00, info@bank-avera.ch“. Chat ist als Menüpunkt mit Anfrageformular vorhanden; ob Mensch oder Assistent, nennt die Seite nicht."},
          "filialen": {"url": "https://bank-avera.ch/ueber-uns/wir/standorte", "stand": "25.12.2026", "hinweis": "Bank Avera, gelesen am 25.12.2026: „Die Bank Avera ist mit zehn Filialen im Zürcher Oberland, am rechten Zürichseeufer und in der Stadt Zürich präsent. … Filialen (sämtliche mit Bancomat)“ Hauptsitz Spitalstrasse 2, 8620 Wetzikon."},
          "appIos": {"url": "https://apps.apple.com/ch/app/bank-avera/id945303522", "stand": "25.12.2026", "hinweis": "Bank Avera, gelesen am 25.12.2026: „averageUserRating 4.2, userRatingCount 25 (iTunes-Suche country=ch, 25.12.2026)“ Name und Anbieter passen zur Bank; die Bankseite „Mobile Banking App“ wurde nicht auf den Store-Link geprüft."},
          "keinDispoAbStart": {"url": "https://bank-avera.ch/download_file/264/1935", "stand": "25.12.2026", "hinweis": "Bank Avera, gelesen am 25.12.2026: „Kontoüberziehung Nicht vorgesehen, Kontoüberziehungszinssatz 10 % p. a.“ Factsheet Privatkonto, Seite 2/3 „Kontoführung“ (gültig ab 14. Oktober 2025). Dieser Beleg fehlte im Eintrag; er ist heute da."},
          "zinsfreiAbStart": {
            "url": "https://bank-avera.ch/private/zahlen-sparen/kontoeroeffnung/privatkonto",
            "stand": "16.12.2026",
            "hinweis": "Bank Avera, Privatkonto, Paket Debit „Basispaket mit Privatkonto und Debit Mastercard“: „Zinssatz 0,000 %“."
          },
          "karteOhneKredit": {
            "url": "https://bank-avera.ch/application/files/1817/2321/6033/2024.08.01_Privatkonto.pdf",
            "stand": "16.12.2026",
            "hinweis": "Bank Avera, Factsheet Privatkonto („August 2024“): „Das Privatkonto ist das Basiskonto für all Ihre Zahlungs- und Wertschriftengeschäfte, Debit Mastercard inklusive.“ Die Bank nennt die Karte Debit Mastercard."
          },
          "kontofuehrung": {
            "url": "https://bank-avera.ch/application/files/1817/2321/6033/2024.08.01_Privatkonto.pdf",
            "stand": "16.12.2026",
            "hinweis": "Bank Avera, Factsheet Privatkonto („August 2024“): „Keine Kontoführungsgebühren und kostenlose Debit Mastercard bei häufiger Nutzung.“ „Angebot ist gültig ab mindestens 10 ausgehenden Transaktionen (inkl. TWINT und Zahlungsverkehr) pro Monat. Darunter wird eine Gebühr von CHF 4.– pro Monat erhoben.“"
          },
          "debitkarte": {
            "url": "https://bank-avera.ch/application/files/1817/2321/6033/2024.08.01_Privatkonto.pdf",
            "stand": "16.12.2026",
            "hinweis": "Bank Avera, Factsheet Privatkonto („August 2024“): „Gratis Debit Mastercard (inkl. kostenloser Zusatzkarte)“ mit derselben Bedingung (10 ausgehende Transaktionen im Monat)."
          },
          "abhebungen": {
            "url": "https://bank-avera.ch/private/zahlen-sparen/kontoeroeffnung/privatkonto",
            "stand": "16.12.2026",
            "hinweis": "Bank Avera, Privatkonto: „Ihr Guthaben ist jederzeit verfügbar, mit kostenlosem Bargeldbezug mit der Debit Mastercard an allen Bancomaten in der Schweiz.“"
          },
          "sepaKostenlos": {
            "url": "https://bank-avera.ch/download_file/255/1935",
            "stand": "16.12.2026",
            "hinweis": "Bank Avera, Konditionen – Preise und Gebühren („Stand 17. Dezember 2025“), E-Banking: „Einmalzahlungen ausführen“ in den Spalten Kontoübertrag, Inland CHF, Inland EUR und SEPA je „Gratis“; „Dauerauftrag ausführen“ je „Gratis“."
          }
        },
        "finanzPunkte": {
          "kontofuehrung": 15,
          "bankkarte": 10,
          "girocard": 0,
          "debitkarte": 5,
          "abheben": 4,
          "einzahlen": 0.5,
          "mobilesBezahlen": 4,
          "sepa": 4,
          "support": 4,
          "kontowechsel": 0,
          "app": 4,
          "ident": 0,
          "ohneBedingung": 0,
          "ausland": 3.5,
          "abzug": 0
        }
      },
      {
        "id": "bank-eki-privatkonto-ch",
        "name": "Bank EKI",
        "produkt": "Privatkonto",
        "domain": "bankeki.ch",
        "haus": "bank-eki",
        "werte": {
          "zinsfreiAbStart": "gut",
          "keinDispoAbStart": "gut",
          "karteOhneKredit": "gut",
          "kontofuehrung": "3 CHF im Monat (0 CHF ab 10.000 CHF Gesamtguthaben)",
          "debitkarte": "Debit Mastercard, 50 CHF im Jahr",
          "applePay": true,
          "abhebungen": "gratis an Bancomaten im Inland",
          "bargeldEinzahlen": "kostenlos am Schalter und am Automaten",
          "auslandAbheben": "5 CHF je Bezug",
          "auslandFremdAbheben": "5 CHF je Bezug",
          "auslandFremdZahlen": "1,50 CHF je Zahlung",
          "sepaKostenlos": true,
          "kundenservice": "Telefon, E-Mail",
          "filialen": true,
          "appIos": "4,8 / 5"
        },
        "quellen": {
          "applePay": {"url": "https://www.bankeki.ch/privatkunden/zahlen/karten-und-reisezahlungsmittel/debitkarte", "stand": "25.12.2026", "hinweis": "Bank EKI, gelesen am 25.12.2026: „Samsung und Apple Nutzer können ihre Debit Mastercard im mobilen Portemonnaie (Wallet) ihres Galaxy Smartphones oder Smartwatch und allen Apple-Geräten hinterlegen. Mit Samsung, Google und Apple Pay kann weltweit überall dort bezahlt werden …“"},
          "bargeldEinzahlen": {"url": "https://www.bankeki.ch/fileadmin/Website_2020/Dokumente/Prospekte/Gebuehrentarif.pdf", "stand": "25.12.2026", "hinweis": "Bank EKI, gelesen am 25.12.2026: „Ein- und Auszahlungen in CHF kostenlos; Ein- und Auszahlungen in EUR kostenlos“ Gebührentarif, Abschnitt „Noten, Change, Münzverarbeitung“; „Regelmässige Bareinzahlungen, Einzahlungsautomat, Tag- und Nachttresor: kostenlos“ (gebührenpflichtig nur für Durchlaufkonten). Münzen: „2.5% des Betrages, mind. CHF 10.–“. Fremdwährungen 1 % Agio."},
          "auslandAbheben": {"url": "https://www.bankeki.ch/fileadmin/Website_2020/Dokumente/Prospekte/Gebuehrentarif.pdf", "stand": "25.12.2026", "hinweis": "Bank EKI, gelesen am 25.12.2026: „Bancomatbezug Ausland CHF 5.– + Devisenkurs“"},
          "auslandFremdAbheben": {"url": "https://www.bankeki.ch/fileadmin/Website_2020/Dokumente/Prospekte/Gebuehrentarif.pdf", "stand": "25.12.2026", "hinweis": "Bank EKI, gelesen am 25.12.2026: „Bancomatbezug Ausland CHF 5.– + Devisenkurs“ Gilt ohne Unterschied der Währung."},
          "auslandFremdZahlen": {"url": "https://www.bankeki.ch/fileadmin/Website_2020/Dokumente/Prospekte/Gebuehrentarif.pdf", "stand": "25.12.2026", "hinweis": "Bank EKI, gelesen am 25.12.2026: „Bargeldlos bezahlen Ausland CHF 1.50 + Devisenkurs“"},
          "sepaKostenlos": {"url": "https://www.bankeki.ch/fileadmin/Website_2020/Dokumente/Prospekte/Gebuehrentarif.pdf", "stand": "25.12.2026", "hinweis": "Bank EKI, gelesen am 25.12.2026: „Automatisierter Zahlungsverkehr (E-Banking, Mammut): Inlandvergütungen in CHF kostenlos“ Auftrag über Papier/Easy: CHF 3 je Auftrag; Dauerauftrag Erfassung im E-Banking kostenlos."},
          "kundenservice": {"url": "https://www.bankeki.ch/wechseln-zur-bank-eki", "stand": "25.12.2026", "hinweis": "Bank EKI, gelesen am 25.12.2026: „Hauptsitz Interlaken, Rosenstrasse 1, T 033 826 17 71, info@bankeki.ch; Öffnungszeiten Montag bis Freitag 9.00 bis 12.00 und 14.00 bis 17.00 Uhr“ Kontaktformular vorhanden; kein Chat gefunden (chat false = nicht belegt)."},
          "filialen": {"url": "https://www.bankeki.ch/ueber-bank-eki/geschaeftsstellen-oeffnungszeiten", "stand": "25.12.2026", "hinweis": "Bank EKI, gelesen am 25.12.2026: „Geschäftsstellen & Öffnungszeiten: Hauptsitz Interlaken (aktuell im Provisorium in Grindelwald), Lauterbrunnen, Wilderswil“"},
          "appIos": {"url": "https://apps.apple.com/ch/app/bank-eki-mobile/id6742821432", "stand": "25.12.2026", "hinweis": "Bank EKI, gelesen am 25.12.2026: „averageUserRating 4.8, userRatingCount 5 (iTunes-Suche country=ch, 25.12.2026)“ Nur 5 Bewertungen."},
          "zinsfreiAbStart": {
            "url": "https://www.bankeki.ch/privatkunden/zahlen/konten/privatkonto-/-60",
            "stand": "16.12.2026",
            "hinweis": "Bank EKI, Privatkonto / Privatkonto 60+, Konditionen: „Zinssatz 0.00%“."
          },
          "keinDispoAbStart": {
            "url": "https://www.bankeki.ch/fileadmin/Website_2020/Dokumente/Prospekte/Gebuehrentarif.pdf",
            "stand": "16.12.2026",
            "hinweis": "Bank EKI, Gebührentarif („gültig ab 1.1.2026“), Kontoführung und Versand: „Überzugszins 8%“. Produktseite: „Rückzüge im Rahmen des Guthabens unbeschränkt möglich“, „Überzugszins 8%“. Kein Rahmen bei Eröffnung belegt. Grün (Elias VG20-01, 01.12.2026, und DR33-02, 22.12.2026; LG3e): Ab Start wird kein Rahmen eingeräumt, ein Dispo nur auf Antrag oder ein Zins für ein ungeplantes Minus allein macht nicht gelb, wie bei Trade Republic."
          },
          "karteOhneKredit": {
            "url": "https://www.bankeki.ch/fileadmin/Website_2020/Dokumente/Prospekte/Gebuehrentarif.pdf",
            "stand": "16.12.2026",
            "hinweis": "Bank EKI, Gebührentarif („gültig ab 1.1.2026“): „Debit Mastercard (Jahresgebühr) CHF 50.–“. Die Bank nennt die Karte Debit Mastercard."
          },
          "kontofuehrung": {
            "url": "https://www.bankeki.ch/fileadmin/Website_2020/Dokumente/Prospekte/Gebuehrentarif.pdf",
            "stand": "16.12.2026",
            "hinweis": "Bank EKI, Gebührentarif („gültig ab 1.1.2026“): „Privatkonto / Privatkonto 60 plus CHF 3.–/Monat oder kostenlos, wenn Bedingung 1) erfüllt“. Bedingung: „Wenn Ihr Gesamtguthaben und/oder Kredite/Hypotheken mind. CHF 10’000.– (Durchschnittssaldo pro Monat) betragen, schenken wir Ihnen die Kontoführungsgebühr von CHF 3.– pro Monat.“"
          },
          "debitkarte": {
            "url": "https://www.bankeki.ch/fileadmin/Website_2020/Dokumente/Prospekte/Gebuehrentarif.pdf",
            "stand": "16.12.2026",
            "hinweis": "Bank EKI, Gebührentarif („gültig ab 1.1.2026“): „Debit Mastercard (Jahresgebühr) CHF 50.–“."
          },
          "abhebungen": {
            "url": "https://www.bankeki.ch/fileadmin/Website_2020/Dokumente/Prospekte/Gebuehrentarif.pdf",
            "stand": "16.12.2026",
            "hinweis": "Bank EKI, Gebührentarif („gültig ab 1.1.2026“), Debit Mastercard: „Bancomatbezug Inland kostenlos“, „Bancomatbezug Ausland CHF 5.– + Devisenkurs“."
          }
        },
        "finanzPunkte": {
          "kontofuehrung": 5,
          "bankkarte": 0,
          "girocard": 0,
          "debitkarte": 0,
          "abheben": 4,
          "einzahlen": 1,
          "mobilesBezahlen": 4,
          "sepa": 4,
          "support": 4,
          "kontowechsel": 0,
          "app": 6,
          "ident": 0,
          "ohneBedingung": 0,
          "ausland": 3.5,
          "abzug": 0
        }
      },
      {
        "id": "clientis-sparcassa-1816-privatkonto-ch",
        "name": "Clientis Sparcassa 1816",
        "produkt": "Privatkonto",
        "domain": "clientis.ch",
        "haus": "clientis-sparcassa-1816",
        "werte": {
          "zinsfreiAbStart": "gut",
          "keinDispoAbStart": "gut",
          "karteOhneKredit": "gut",
          "kontofuehrung": "0 CHF",
          "debitkarte": "Debit Mastercard, 0 CHF",
          "applePay": true,
          "abhebungen": "gratis an Bancomaten in der Schweiz",
          "bargeldEinzahlen": null,
          "auslandAbheben": "5 CHF je Bezug",
          "auslandFremdAbheben": "5 CHF je Bezug",
          "auslandFremdZahlen": "1,5 %, mindestens 1 CHF",
          "sepaKostenlos": true,
          "kundenservice": "Telefon",
          "filialen": true,
          "appIos": "4,7 / 5"
        },
        "quellen": {
          "applePay": {"url": "https://spc.clientis.ch/de/privatkunden/karten-und-reisegeld/debit-mastercard", "stand": "25.12.2026", "hinweis": "Clientis Sparcassa 1816, gelesen am 25.12.2026: „Mobile Payment – einfach mit dem Smartphone bezahlen: Apple Pay, Samsung Pay, Google Pay und Weitere“"},
          "auslandAbheben": {"url": "https://spc.clientis.ch/documents/2138086/4723592/SPC_Preise_und_Gebuehren.pdf", "stand": "25.12.2026", "hinweis": "Clientis Sparcassa 1816, gelesen am 25.12.2026: „Bargeldbezug Ausland CHF 5.−/Bezug (EUR 5.− bei EUR-Konto); Devisenumrechnungskurs Devisenverkaufskurs inkl. Fremdwährungszuschlag“"},
          "auslandFremdAbheben": {"url": "https://spc.clientis.ch/documents/2138086/4723592/SPC_Preise_und_Gebuehren.pdf", "stand": "25.12.2026", "hinweis": "Clientis Sparcassa 1816, gelesen am 25.12.2026: „Bargeldbezug Ausland CHF 5.−/Bezug; Devisenumrechnungskurs Devisenverkaufskurs inkl. Fremdwährungszuschlag“"},
          "auslandFremdZahlen": {"url": "https://spc.clientis.ch/documents/2138086/4723592/SPC_Preise_und_Gebuehren.pdf", "stand": "25.12.2026", "hinweis": "Clientis Sparcassa 1816, gelesen am 25.12.2026: „Bargeldlos bezahlen Ausland 1.5% auf Buchungsbetrag (mind. CHF 1.− bzw. EUR 1.−)“"},
          "kundenservice": {"url": "https://spc.clientis.ch/de/ueber_uns/kontaktformular", "stand": "25.12.2026", "hinweis": "Clientis Sparcassa 1816, gelesen am 25.12.2026: „Hauptsitz und Geschäftsstelle, Zugerstrasse 18, 8820 Wädenswil, Tel. 044 783 51 11; Montag bis Freitag 8.15 bis 12.00 Uhr, 13.30 bis 16.30 Uhr“ Kontaktformular vorhanden, kein Chat gefunden (chat false = nicht belegt)."},
          "filialen": {"url": "https://spc.clientis.ch/documents/2138086/4723592/SPC_Preise_und_Gebuehren.pdf", "stand": "25.12.2026", "hinweis": "Clientis Sparcassa 1816, gelesen am 25.12.2026: „Hauptsitz und Geschäftsstelle Zugerstrasse 18, 8820 Wädenswil; weitere Standorte Richterswil, Affoltern a.A., Mettmenstetten“ Standorte aus der Fußzeile von Preise und Gebühren; Seite „Geschäftsstellen und Bancomaten“ (spc.clientis.ch/de/ueber_uns/geschaeftsstellen-und-bancomate) zeigt Hauptsitz Wädenswil."},
          "appIos": {"url": "https://apps.apple.com/ch/app/sparcassa-1816/id6751603810", "stand": "25.12.2026", "hinweis": "Clientis Sparcassa 1816, gelesen am 25.12.2026: „averageUserRating 4.70833, userRatingCount 264 (iTunes-Suche country=ch, 25.12.2026)“ Die App-Seite wurde nicht auf der Bankseite verifiziert; Name und Anbieter passen zur Bank."},
          "zinsfreiAbStart": {
            "url": "https://spc.clientis.ch/documents/2138086/4723592/SPC_Zinssaetze_Kontosortiment.pdf",
            "stand": "16.12.2026",
            "hinweis": "Clientis Sparcassa 1816, Zinssätze und Kontosortiment („gültig ab 01.09.2026“), Zahlen: „Privatkonto 0.00 % ohne Einschränkung Ab 26 Jahre“."
          },
          "keinDispoAbStart": {
            "url": "https://spc.clientis.ch/de/privatkunden/konten/zahlkonten/privatkonto",
            "stand": "16.12.2026",
            "hinweis": "Clientis Sparcassa 1816, Privatkonto, Produktprofil: „Kontoüberziehung Nur nach vorgängiger Vereinbarung“, „Sollzins 8% p.a. netto“. Kein Rahmen bei Eröffnung. Grün (Elias VG20-01, 01.12.2026, und DR33-02, 22.12.2026; LG3e): Ab Start wird kein Rahmen eingeräumt, ein Dispo nur auf Antrag oder ein Zins für ein ungeplantes Minus allein macht nicht gelb, wie bei Trade Republic."
          },
          "karteOhneKredit": {
            "url": "https://spc.clientis.ch/documents/2138086/4723592/SPC_Preise_und_Gebuehren.pdf",
            "stand": "16.12.2026",
            "hinweis": "Clientis Sparcassa 1816, Preise und Gebühren („gültig ab 01.08.2026“), 4. Debit Mastercard: „Jahresgebühr kostenlos“. Die Bank nennt die Karte Debit Mastercard."
          },
          "kontofuehrung": {
            "url": "https://spc.clientis.ch/documents/2138086/4723592/SPC_Preise_und_Gebuehren.pdf",
            "stand": "16.12.2026",
            "hinweis": "Clientis Sparcassa 1816, Preise und Gebühren („gültig ab 01.08.2026“), 1. Kontoführung, Spalte „Privatkonto, myMix Zahlen (spesenfrei)“: „Kontoführung, Kontoabschluss kostenlos“. Fußnote: „Bei kommerzieller Nutzung, sowie in den definierten Fällen, wird das Privatkonto spesenpflichtig geführt“ (Spalte „Privatkonto (spesenpflichtig)“: „CHF 3.−/Monat“)."
          },
          "debitkarte": {
            "url": "https://spc.clientis.ch/de/privatkunden/konten/zahlkonten/privatkonto",
            "stand": "16.12.2026",
            "hinweis": "Clientis Sparcassa 1816, Privatkonto: „Neu: Debit Mastercard ohne Jahresgebühr“. Preise und Gebühren: „Jahresgebühr kostenlos“."
          },
          "abhebungen": {
            "url": "https://spc.clientis.ch/documents/2138086/4723592/SPC_Preise_und_Gebuehren.pdf",
            "stand": "16.12.2026",
            "hinweis": "Clientis Sparcassa 1816, Preise und Gebühren („gültig ab 01.08.2026“), Debit Mastercard: „Bargeldbezug Inland kostenlos“, „Bargeldbezug Ausland CHF 5.−/Bezug“. Privatkonto-Seite: „Schweizweit kostenlose Bancomatbezüge und kostenlos bezahlen mit der Debit Mastercard“."
          },
          "sepaKostenlos": {
            "url": "https://spc.clientis.ch/de/privatkunden/konten/zahlkonten/privatkonto",
            "stand": "16.12.2026",
            "hinweis": "Clientis Sparcassa 1816, Privatkonto: „Kostenloses Ausführen von Easy-Zahlungsaufträgen“, „Kostenlose e-Banking-Zahlungen im Inland in CHF“."
          }
        },
        "finanzPunkte": {
          "kontofuehrung": 15,
          "bankkarte": 10,
          "girocard": 0,
          "debitkarte": 5,
          "abheben": 4,
          "einzahlen": 0,
          "mobilesBezahlen": 4,
          "sepa": 4,
          "support": 4,
          "kontowechsel": 0,
          "app": 6,
          "ident": 0,
          "ohneBedingung": 4,
          "ausland": 3.5,
          "abzug": 0
        }
      },
      {
        "id": "bank-cler-privatkonto-ch",
        "name": "Bank Cler",
        "produkt": "Privatkonto",
        "domain": "cler.ch",
        "haus": "bank-cler",
        "werte": {
          "zinsfreiAbStart": "gut",
          "keinDispoAbStart": "gut",
          "karteOhneKredit": "gut",
          "kontofuehrung": "1 CHF im Monat (0 CHF ab 25.000 CHF Vermögen oder mit Hypothek)",
          "debitkarte": "Visa Debit, 50 CHF im Jahr (0 CHF ab 25.000 CHF Vermögen oder mit Hypothek)",
          "applePay": true,
          "abhebungen": "gratis an Bank-Cler-Bancomaten in CHF und EUR",
          "bargeldEinzahlen": "kostenlos an Bank-Cler-Automaten",
          "auslandAbheben": "5 CHF je Bezug",
          "auslandFremdAbheben": "5 CHF je Bezug",
          "auslandFremdZahlen": "1,50 CHF je Zahlung",
          "sepaKostenlos": true,
          "kundenservice": "Telefon",
          "filialen": true,
          "appIos": "4,6 / 5"
        },
        "quellen": {
          "bargeldEinzahlen": {"url": "https://www.cler.ch/-/media/files/bc/privatkunden/konten-und-karten/9010015_kartengebuehren_de.pdf", "stand": "25.12.2026", "hinweis": "Bank Cler, gelesen am 25.12.2026: „Einzahlung an Bank Cler Bancomaten: Einzahlung von CHF kostenlos; Einzahlung von EUR kostenlos“ Fußnote: „Dienstleistung steht nicht an allen Bank Cler Bancomaten zur Verfügung.“ Bei der Bankkarte kostet EUR-Einzahlung 3,50 EUR."},
          "auslandAbheben": {"url": "https://www.cler.ch/-/media/files/bc/privatkunden/konten-und-karten/9010015_kartengebuehren_de.pdf", "stand": "25.12.2026", "hinweis": "Bank Cler, gelesen am 25.12.2026: „Bargeldbezug an Geldautomaten im Ausland 5 CHF“ Bank Cler Visa Debit (CHF)."},
          "auslandFremdAbheben": {"url": "https://www.cler.ch/-/media/files/bc/privatkunden/konten-und-karten/9010015_kartengebuehren_de.pdf", "stand": "25.12.2026", "hinweis": "Bank Cler, gelesen am 25.12.2026: „Bargeldbezug an Geldautomaten im Ausland 5 CHF“ Gilt ohne Unterschied der Währung."},
          "auslandFremdZahlen": {"url": "https://www.cler.ch/-/media/files/bc/privatkunden/konten-und-karten/9010015_kartengebuehren_de.pdf", "stand": "25.12.2026", "hinweis": "Bank Cler, gelesen am 25.12.2026: „Einkäufe im Ausland 1.50 CHF“ Visa-Debit-Seite: „Einkäufe (in Geschäften und online) im Ausland CHF 1.50 pro Transaktion“."},
          "kundenservice": {"url": "https://www.cler.ch/de/services/hilfe-und-kontakt", "stand": "25.12.2026", "hinweis": "Bank Cler, gelesen am 25.12.2026: „Telefon 0800 88 99 66“ Seite Hilfe und Kontakt: Hilfethemen, Beratungstermin, Feedback-Formular; Telefon im Factsheet „Bank Cler AG Telefon 0800 88 99 66“. Kein Chat gefunden (chat false = nicht belegt)."},
          "filialen": {"url": "https://www.cler.ch/de/services/standorte", "stand": "25.12.2026", "hinweis": "Bank Cler, gelesen am 25.12.2026: „Geschäftsstellen und Bancomaten; „Filialen anzeigen“; Hauptsitz“ Standortseite lädt die Liste per Skript; einzelne Adressen nicht lesbar, daher „ja“ nach Seitentitel und Filialfilter."},
          "appIos": {"url": "https://apps.apple.com/ch/app/bank-cler-digital-banking/id6445919771", "stand": "25.12.2026", "hinweis": "Bank Cler, gelesen am 25.12.2026: „averageUserRating 4.61879, userRatingCount 4226 (iTunes-Suche country=ch, 25.12.2026)“ Daneben „Bank Cler Zak“ 4.67 aus 14400 (App für das Zak-Konto, anderes Produkt)."},
          "zinsfreiAbStart": {
            "url": "https://www.cler.ch/-/media/files/bc/privatkunden/konten-und-karten/9010051_zinssaetze-pk_de.pdf",
            "stand": "16.12.2026",
            "hinweis": "Bank Cler, Zinssätze für Privatkunden (Druckvermerk „901 0051 VP72 1.26“), Zahlen: „Privatkonto 0,000 %“."
          },
          "keinDispoAbStart": {
            "url": "https://www.cler.ch/-/media/files/bc/privatkunden/konten-und-karten/9010051_zinssaetze-pk_de.pdf",
            "stand": "16.12.2026",
            "hinweis": "Bank Cler, Zinssätze für Privatkunden („901 0051 VP72 1.26“): „Sollzins bei Überzügen auf CHF-Konto: 11,5 % pro Jahr“. Kein Rahmen bei Eröffnung belegt. Grün (Elias VG20-01, 01.12.2026, und DR33-02, 22.12.2026; LG3e): Ab Start wird kein Rahmen eingeräumt, ein Dispo nur auf Antrag oder ein Zins für ein ungeplantes Minus allein macht nicht gelb, wie bei Trade Republic."
          },
          "karteOhneKredit": {
            "url": "https://www.cler.ch/-/media/files/bc/privatkunden/konten-und-karten/9010015_kartengebuehren_de.pdf",
            "stand": "16.12.2026",
            "hinweis": "Bank Cler, Kartengebühren („901 0015 VP72 6.26“): „Bank Cler Visa Debit (CHF)“, Bargeld und Zahlungen ab Konto. Die Bank nennt die Karte Visa Debit."
          },
          "kontofuehrung": {
            "url": "https://www.cler.ch/-/media/files/bc/privatkunden/konten-und-karten/9010035_privatkonto_de.pdf",
            "stand": "16.12.2026",
            "hinweis": "Bank Cler, Factsheet Privatkonto („901 0035 VP72 9.26“): „Kontoführung: 1 CHF pro Monat“. Fußnote: „1 Privatkonto kostenlos, wenn folgende Bedingungen erfüllt sind: Konto- und Depotvermögen pro Kundenstamm jederzeit mehr als 25 000 CHF oder eine Hypothek oder ein Baukredit der Bank Cler und kein Zak-Konto auf diesem Kundenstamm.“"
          },
          "debitkarte": {
            "url": "https://www.cler.ch/-/media/files/bc/privatkunden/konten-und-karten/9010015_kartengebuehren_de.pdf",
            "stand": "16.12.2026",
            "hinweis": "Bank Cler, Kartengebühren („901 0015 VP72 6.26“), Bank Cler Visa Debit (CHF), Kontokorrent/Privatkonto: „Jahresgebühr 50 CHF“; Fußnote: „Visa Debit kostenlos, wenn folgende Bedingungen erfüllt sind: Konto- und Depotvermögen pro Kundenstamm jederzeit mehr als 25 000 CHF oder eine Hypothek oder ein Baukredit der Bank Cler und kein Zak-Konto auf diesem Kundenstamm.“"
          },
          "applePay": {
            "url": "https://www.cler.ch/de/zahlen-und-sparen/karten/visa-debit",
            "stand": "16.12.2026",
            "hinweis": "Bank Cler, Visa Debit: „Die Visa Debit kann mittels der one App ganz einfach bei Apple Pay, Samsung Pay, Google Pay sowie bei weiteren Anbietern hinterlegt werden.“"
          },
          "abhebungen": {
            "url": "https://www.cler.ch/-/media/files/bc/privatkunden/konten-und-karten/9010015_kartengebuehren_de.pdf",
            "stand": "16.12.2026",
            "hinweis": "Bank Cler, Kartengebühren („901 0015 VP72 6.26“), Visa Debit: „Bargeldbezug an Bank Cler Bancomaten • Bezug von CHF kostenlos • Bezug von EUR kostenlos“. Privatkonto-Factsheet: „viermal pro Monat kostenlose Bezüge an fremden Geldautomaten, jeder weitere Bezug 2 CHF“."
          },
          "sepaKostenlos": {
            "url": "https://www.cler.ch/-/media/files/bc/privatkunden/konten-und-karten/9010045_zahlungsverkehr_de.pdf",
            "stand": "16.12.2026",
            "hinweis": "Bank Cler, Einzelgebühren Zahlungsverkehr („901 0045 VP72 2.22“): „CHF-Zahlung in der Schweiz via E-Banking kostenlos“, „EUR-Zahlung in der Schweiz via E-Banking kostenlos“."
          }
        },
        "finanzPunkte": {
          "kontofuehrung": 7.5,
          "bankkarte": 0,
          "girocard": 0,
          "debitkarte": 0,
          "abheben": 4,
          "einzahlen": 1,
          "mobilesBezahlen": 4,
          "sepa": 4,
          "support": 4,
          "kontowechsel": 0,
          "app": 6,
          "ident": 0,
          "ohneBedingung": 0,
          "ausland": 3.5,
          "abzug": 0
        }
      },
    ],
  },
  krypto: leereListe(),
  "edelmetalle": {
    entwurf: true,
    stand: "06.12.2026",
    quellenHinweis: "Basis: Finanzfluss Broker-Vergleich Schweiz, Stand 01.10.2026. Royal Mint Gold-ETC: in der Schweiz zugelassen laut HANetf (Registrierungen, SIX-Notierung RMAU SW), kaufbar im Angebot der Broker oder im Sparplan-Angebot bei justETF Schweiz. Eigene Halal-Prüfung mit Anbieter-Belegen.",
    einleitung: ["Hier stehen Depots, in denen du mit Wohnsitz in der Schweiz den Royal Mint Gold-ETC kaufen kannst. Hinter jedem Anteil liegt echtes Gold, Barren und Münzen lassen sich ausliefern."],
    untertitel: "Welcher Broker passt, wenn du Gold islamkonform kaufen willst",
    kriterien: [{"titel": "Ohne Zinsen nutzbar", "text": "Liegt dein Guthaben ohne Zins, oder lassen sich die Zinsen abschalten? Nur solche Depots stehen in diesem Vergleich."}, {"titel": "Royal Mint kaufbar", "text": "Kannst du dort den Royal Mint Gold-ETC kaufen? Er ist in der Schweiz zugelassen, nur Depots mit Beleg stehen hier."}, {"titel": "Halal-Anlagen im selben Depot", "text": "Bekommst du im selben Depot auch Halal-ETFs, die in der Schweiz zugelassen sind? Gold gehört zum Anlegen, du brauchst dafür kein zweites Depot."}, {"titel": "Kosten pro Kauf", "text": "Was kostet dich ein Kauf? Es zählen Depotgebühr, Orderkosten, Handelsplätze, Service und App."}],
    reihenfolge: ["trading-212-depot-gold-ch", "flatex-depot-gold-ch"],
    anteilN: {"halalEtfsFonds": 10, "halalSukuk": 1, "halalEdelmetalle": 1},
    anzeige: {"halalEtfsFonds": {"10 von 10": "Alle 10 Halal-ETFs"}, "halalSukuk": {"1 von 1": "✓", "0 von 1": "nicht kaufbar"}, "halalEdelmetalle": {"1 von 1": "✓", "0 von 1": "nicht kaufbar"}},
    seoText: "Wo kannst du Gold halal kaufen? {anzahl} Depots für die Schweiz im Vergleich: ohne Zinsen nutzbar, mit dem Royal Mint Gold-ETC und den Kosten pro Kauf.",
    anbieter: [
      {
        "id": "flatex-depot-gold-ch",
        "name": "flatex",
        "produkt": "Depot",
        "domain": "flatex.de",
        "haus": "flatex",
        "werte": {
          "zinsfreiAbStart": "gut",
          "halalEtfsFonds": "10 von 10",
          "halalSukuk": "1 von 1",
          "kreditAbStart": "gut",
          "depotgebuehr": "0 CHF",
          "orderkosten": "5,90 CHF an der SIX",
          "etfSparplanKosten": "0 %",
          "sparrate": "ab 25 CHF",
          "intervalle": "Monat, Quartal, Halbjahr, Jahr",
          "handelsplaetze": "CH, EU, USA, OTC",
          "appIos": "4,4 / 5",
          "kundenservice": "Telefon, Chat",
          "halalEdelmetalle": "1 von 1",
          "royalMint": "ja"
        },
        "quellen": {
          "zinsfreiAbStart": {
            "url": "https://konto.flatex.de/formularcenter_bank/public/1300100.pdf",
            "stand": "20.09.2026",
            "hinweis": "Beleg aus dem deutschen Vergleich, dasselbe Produkt für Kunden in der Schweiz: Preis- und Leistungsverzeichnis gültig ab 24.08.2026, „Cash-Konto Zinssätze … Guthabenzins 0,00 % p. a. (freibleibend)“ / Fremdwährungskonto (flatex.de FAQ): „Die Eröffnung geht ganz einfach über Ihre flatex classic unter Service > Service > Fremdwährungskonto anlegen.“"
          },
          "halalEtfsFonds": {
            "url": "https://www.flatex.de/produkte-handel/produkte/etfs/ergebnisse/",
            "stand": "07.10.2026",
            "hinweis": "Beleg aus dem deutschen Vergleich, dasselbe Depot: alle zehn Halal-ETFs der Liste kaufbar (flatex.de ETF-Suche). Alle zehn Halal-ETFs unserer Liste sind in der Schweiz zum Vertrieb zugelassen: Der HSBC MSCI USA Islamic (IE000I5NV504) laut HSBC-Factsheet vom 31.10.2026: „The ETF is authorized for distribution in Switzerland within the meaning of Article 120 of the Federal Collective Investment Schemes Act (CISA).“ (SIX-Notierung HIUA SW, assetmanagement.hsbc.ch, gelesen 30.11.2026). Für die übrigen neun nennt justETF Schweiz (Profilseite je ISIN, gelesen 30.11.2026) einen Schweizer Vertreter und eine Zahlstelle: iShares MSCI World Islamic (IE00B27YCN58), iShares MSCI USA Islamic (IE00B296QM64), iShares MSCI EM Islamic (IE00B27YCP72), Invesco Dow Jones Islamic Global Developed Markets (IE000UOXRAM8), Invesco MSCI ACWI Islamic (IE000LFC57H7), HSBC MSCI World Islamic (IE000X9FTI22), HSBC MSCI Europe Islamic (IE000AGFZM58), HSBC MSCI Emerging Markets Islamic (IE0009BC6K22) und Saturna Al-Kawthar (IE00BMYMHS24). Comgest und Franklin sind Fonds und zählen hier nicht."
          },
          "halalSukuk": {
            "url": "https://www.flatex.de/",
            "stand": "07.10.2026",
            "hinweis": "Beleg aus dem deutschen Vergleich, dasselbe Depot: iShares USD Sukuk (IE000929U2U9) kaufbar. iShares USD Sukuk (IE000929U2U9): In der Schweiz zugelassen laut BlackRock, Produktseite (ishares.com/ch/individual/en/products/333903, gelesen 30.11.2026): „BlackRock Asset Management Schweiz AG, Bahnhofstrasse 39, CH-8001 Zurich, is the Swiss Representative“, SIX-Notierung SKUK seit 30.04.2024."
          },
          "kreditAbStart": {
            "url": "https://www.flatex.de/produkte-handel/produkte/wertpapierkredite/",
            "stand": "03.12.2026",
            "hinweis": "Mail von flatexDEGIRO Affiliates (Thomas Meier) vom 03.12.2026, Beleg vervollstaendiger/ausgang/runde/belege/flatexdegiro/2026-12-03-964a4aea.txt: „It is possible to open an account or securities account with flatex from Switzerland. A securities loan is no longer automatically set up when opening an account with flatex DE or flatex AT. If needed, it can be requested at a later date.“ Bis dahin flatex.de, Wertpapierkredite (gelesen 12.10.2026): „Kreditvergabe: Für Neukunden mit Kontoeröffnung automatisch“."
          },
          "depotgebuehr": {
            "url": "https://www.finanzfluss.de/vergleich/broker-schweiz/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Broker-Vergleich Schweiz, Stand 01.10.2026, gelesen am 23.11.2026, Preise in CHF"
          },
          "orderkosten": {
            "url": "https://www.finanzfluss.de/vergleich/broker-schweiz/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Broker-Vergleich Schweiz, Stand 01.10.2026, gelesen am 23.11.2026, Preise in CHF"
          },
          "etfSparplanKosten": {
            "url": "https://www.finanzfluss.de/vergleich/broker-schweiz/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Broker-Vergleich Schweiz, Stand 01.10.2026, gelesen am 23.11.2026, Preise in CHF"
          },
          "sparrate": {
            "url": "https://www.finanzfluss.de/vergleich/broker-schweiz/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Broker-Vergleich Schweiz, Stand 01.10.2026, gelesen am 23.11.2026, Preise in CHF"
          },
          "intervalle": {
            "url": "https://www.finanzfluss.de/vergleich/broker-schweiz/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Broker-Vergleich Schweiz, Stand 01.10.2026, gelesen am 23.11.2026, Preise in CHF"
          },
          "handelsplaetze": {
            "url": "https://www.finanzfluss.de/vergleich/broker-schweiz/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Broker-Vergleich Schweiz, Stand 01.10.2026, gelesen am 23.11.2026, Preise in CHF"
          },
          "appIos": {
            "url": "https://www.finanzfluss.de/vergleich/broker-schweiz/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Broker-Vergleich Schweiz, Stand 01.10.2026, gelesen am 23.11.2026, Preise in CHF"
          },
          "kundenservice": {
            "url": "https://www.finanzfluss.de/vergleich/broker-schweiz/",
            "stand": "23.11.2026",
            "hinweis": "Finanzfluss Broker-Vergleich Schweiz, Stand 01.10.2026, gelesen am 23.11.2026, Preise in CHF"
          },
          "halalEdelmetalle": {
            "url": "https://www.finanzfluss.de/informer/etf/xs2115336336/",
            "stand": "25.11.2026",
            "hinweis": "Kaufbar: Royal Mint Physical Gold ETC (XS2115336336), dasselbe Depot wie im deutschen Vergleich. Finanzfluss Informer (finanzfluss.de/informer/etf/xs2115336336/, gelesen am 25.11.2026): „Den HANetf The Royal Mint Physical Gold ETC Securities kannst du bei 1822direkt, Bitpanda, Consorsbank, DKB, Flatex, Flatex AT, Freedom24, N26, S Broker, Scalable Capital, Trade Republic, Trading 212 und comdirect mit einem Sparplan besparen.“ Wer das Papier im Sparplan führt, verkauft es auch einzeln. In der Schweiz zugelassen: HANetf nennt die Schweiz bei den Registrierungen und die SIX-Notierung RMAU SW seit 30.04.2026 (hanetf.com/fund/rmau-physical-gold-etc/, gelesen 30.11.2026)."
          },
          "royalMint": {
            "url": "https://www.finanzfluss.de/informer/etf/xs2115336336/",
            "stand": "25.11.2026",
            "hinweis": "Kaufbar: Royal Mint Physical Gold ETC (XS2115336336), dasselbe Depot wie im deutschen Vergleich. Finanzfluss Informer (finanzfluss.de/informer/etf/xs2115336336/, gelesen am 25.11.2026): „Den HANetf The Royal Mint Physical Gold ETC Securities kannst du bei 1822direkt, Bitpanda, Consorsbank, DKB, Flatex, Flatex AT, Freedom24, N26, S Broker, Scalable Capital, Trade Republic, Trading 212 und comdirect mit einem Sparplan besparen.“ Wer das Papier im Sparplan führt, verkauft es auch einzeln. In der Schweiz zugelassen: HANetf nennt die Schweiz bei den Registrierungen und die SIX-Notierung RMAU SW seit 30.04.2026 (hanetf.com/fund/rmau-physical-gold-etc/, gelesen 30.11.2026)."
          }
        },
        "finanzPunkte": {
          "depotgebuehr": 16,
          "etfSparplanProzent": 6,
          "etfSparplanPauschal": 4,
          "orderProzent": 3,
          "orderPauschal": 0,
          "mindestsparrate": 1,
          "maximalsparrate": 0,
          "intervalle": 2.0,
          "handelsplaetze": 2,
          "kapest": 0,
          "kundenservice": 3,
          "app": 5,
          "abzug": 0
        },
        "halalAnlagenPunkte": {
          "halalEtfsFonds": 10,
          "halalSukuk": 1,
          "halalEdelmetalle": 1
        }
      },
      {
        "id": "trading-212-depot-gold-ch",
        "name": "Trading 212",
        "produkt": "Depot",
        "domain": "trading212.com",
        "haus": "trading212",
        "werte": {
          "zinsfreiAbStart": "gut",
          "halalEtfsFonds": "10 von 10",
          "halalSukuk": "1 von 1",
          "depotgebuehr": "0 CHF",
          "orderkosten": "0,15 % an der SIX",
          "etfSparplanKosten": "0 %",
          "sparrate": "ab 1 CHF",
          "intervalle": "Tag, Woche, Monat, Halbjahr",
          "handelsplaetze": "CH, EU, USA",
          "appIos": "4,7 / 5",
          "kundenservice": "E-Mail, Chat",
          "halalEdelmetalle": "1 von 1",
          "royalMint": "ja"
        },
        "quellen": {
          "zinsfreiAbStart": {
            "url": "https://helpcentre.trading212.com/hc/en-us/articles/15475153380637-How-can-I-start-earning-interest-on-my-cash",
            "stand": "30.11.2026",
            "hinweis": "Trading 212 Help Centre, „How can I start earning interest on my cash“ (gelesen 23.11.2026): „Tap the 'Enable' button.“ Der Zins läuft also erst, wenn du ihn selbst einschaltest. Help Centre, „What is interest on cash“ (gelesen 25.11.2026): „You can disable it at any time via the 'Interest on cash' dashboard in your app“. Kunden mit Wohnsitz Schweiz führt Trading 212 bei derselben Gesellschaft wie Kunden in Deutschland und Österreich, der Trading 212 EU GmbH (Help Centre, „What are the supported countries?“, helpcentre.trading212.com/hc/en-us/articles/12933782261917, gelesen 30.11.2026: „Based on your country of residence, your newly created account would be under one of our four entities“, unter „Trading 212 EU GmbH“ steht „Switzerland“). Elias 06.12.2026 (VG27-01): Trading 212 darf in der Schweiz empfohlen werden, auch weil der Zins nur nach eigener Aktivierung läuft (wie in Österreich und Deutschland)."
          },
          "halalEtfsFonds": {
            "url": "https://www.trading212.com/de/trading-instruments/invest",
            "stand": "30.11.2026",
            "hinweis": "Kaufbar: iShares MSCI World Islamic, iShares MSCI EM Islamic, iShares MSCI USA Islamic, Invesco Dow Jones Islamic Global Developed Markets, Invesco MSCI ACWI Islamic, HSBC MSCI World Islamic, HSBC MSCI USA Islamic, HSBC MSCI Europe Islamic, HSBC MSCI Emerging Markets Islamic und Saturna Al-Kawthar. Trading 212, öffentliche Instrumentenliste „Alle Trading-Instrumente“ (ISIN-genau, in Chrome gelesen am 14.09.2026), Gesellschaft Trading 212 EU GmbH. Für Kunden mit Wohnsitz Schweiz bestätigt justETF Schweiz den Sparplan für IE00B27YCN58: „Trading 212 … 0,00 CHF“ je Sparrate und 0,00 CHF Depotgebühr (gelesen 30.11.2026). Alle zehn Halal-ETFs unserer Liste sind in der Schweiz zum Vertrieb zugelassen: Der HSBC MSCI USA Islamic (IE000I5NV504) laut HSBC-Factsheet vom 31.10.2026: „The ETF is authorized for distribution in Switzerland within the meaning of Article 120 of the Federal Collective Investment Schemes Act (CISA).“ (SIX-Notierung HIUA SW, assetmanagement.hsbc.ch, gelesen 30.11.2026). Für die übrigen neun nennt justETF Schweiz (Profilseite je ISIN, gelesen 30.11.2026) einen Schweizer Vertreter und eine Zahlstelle: iShares MSCI World Islamic (IE00B27YCN58), iShares MSCI USA Islamic (IE00B296QM64), iShares MSCI EM Islamic (IE00B27YCP72), Invesco Dow Jones Islamic Global Developed Markets (IE000UOXRAM8), Invesco MSCI ACWI Islamic (IE000LFC57H7), HSBC MSCI World Islamic (IE000X9FTI22), HSBC MSCI Europe Islamic (IE000AGFZM58), HSBC MSCI Emerging Markets Islamic (IE0009BC6K22) und Saturna Al-Kawthar (IE00BMYMHS24). Comgest und Franklin sind Fonds und zählen hier nicht."
          },
          "halalSukuk": {
            "url": "https://www.trading212.com/de/trading-instruments/invest",
            "stand": "30.11.2026",
            "hinweis": "Kaufbar: iShares USD Sukuk (IE000929U2U9). Trading 212, öffentliche Instrumentenliste „Alle Trading-Instrumente“ (ISIN-genau, in Chrome gelesen am 14.09.2026), Gesellschaft Trading 212 EU GmbH. iShares USD Sukuk (IE000929U2U9): In der Schweiz zugelassen laut BlackRock, Produktseite (ishares.com/ch/individual/en/products/333903, gelesen 30.11.2026): „BlackRock Asset Management Schweiz AG, Bahnhofstrasse 39, CH-8001 Zurich, is the Swiss Representative“, SIX-Notierung SKUK seit 30.04.2024."
          },
          "halalEdelmetalle": {
            "url": "https://www.justetf.com/ch/etf-profile.html?isin=XS2115336336",
            "stand": "30.11.2026",
            "hinweis": "Kaufbar: Royal Mint Physical Gold ETC (XS2115336336). justETF Schweiz, Sparplan-Angebote (gelesen 30.11.2026): Trading 212 mit 0,00 CHF je Sparrate und 0,00 CHF Depotgebühr, neben Bitpanda. Finanzfluss Informer (finanzfluss.de/informer/etf/xs2115336336/, gelesen am 25.11.2026): „Den HANetf The Royal Mint Physical Gold ETC Securities kannst du bei 1822direkt, Bitpanda, Consorsbank, DKB, Flatex, Flatex AT, Freedom24, N26, S Broker, Scalable Capital, Trade Republic, Trading 212 und comdirect mit einem Sparplan besparen.“ Wer das Papier im Sparplan führt, verkauft es auch einzeln. In der Schweiz zugelassen: HANetf nennt die Schweiz bei den Registrierungen und die SIX-Notierung RMAU SW seit 30.04.2026 (hanetf.com/fund/rmau-physical-gold-etc/, gelesen 30.11.2026)."
          },
          "depotgebuehr": {
            "url": "https://www.finanzfluss.de/vergleich/broker-schweiz/",
            "stand": "30.11.2026",
            "hinweis": "Finanzfluss Broker-Vergleich Schweiz, Stand 01.10.2026, gelesen am 30.11.2026, Zeile „Trading 212“, Depotgebühr (p.a.): „0 CHF“"
          },
          "orderkosten": {
            "url": "https://www.finanzfluss.de/vergleich/broker-schweiz/",
            "stand": "30.11.2026",
            "hinweis": "Finanzfluss Broker-Vergleich Schweiz, Stand 01.10.2026, gelesen am 30.11.2026, Zeile „Trading 212“, Kosten pro Order (Einmalanlage): Schweiz „0,15%“, Europa „1€“, USA „0,15%“"
          },
          "etfSparplanKosten": {
            "url": "https://www.finanzfluss.de/vergleich/broker-schweiz/",
            "stand": "30.11.2026",
            "hinweis": "Finanzfluss Broker-Vergleich Schweiz, Stand 01.10.2026, gelesen am 30.11.2026, Zeile „Trading 212“, Ausführungskosten ETF-Sparplan: „0%“"
          },
          "sparrate": {
            "url": "https://www.finanzfluss.de/vergleich/broker-schweiz/",
            "stand": "30.11.2026",
            "hinweis": "Finanzfluss Broker-Vergleich Schweiz, Stand 01.10.2026, gelesen am 30.11.2026, Zeile „Trading 212“, Sparrate (Mindestsparrate): „1 CHF“"
          },
          "intervalle": {
            "url": "https://www.finanzfluss.de/vergleich/broker-schweiz/",
            "stand": "30.11.2026",
            "hinweis": "Finanzfluss Broker-Vergleich Schweiz, Stand 01.10.2026, gelesen am 30.11.2026, Zeile „Trading 212“, Ausführungsintervalle: Tag, Woche, Monat, Halbjahr (jeweils „enthalten“)"
          },
          "handelsplaetze": {
            "url": "https://www.finanzfluss.de/vergleich/broker-schweiz/",
            "stand": "30.11.2026",
            "hinweis": "Finanzfluss Broker-Vergleich Schweiz, Stand 01.10.2026, gelesen am 30.11.2026, Zeile „Trading 212“, Handelsplätze: Schweiz, Europa, USA (jeweils „enthalten“)"
          },
          "appIos": {
            "url": "https://www.finanzfluss.de/vergleich/broker-schweiz/",
            "stand": "30.11.2026",
            "hinweis": "Finanzfluss Broker-Vergleich Schweiz, Stand 01.10.2026, gelesen am 30.11.2026, Zeile „Trading 212“, App-Bewertung: „4,7 / 5“"
          },
          "kundenservice": {
            "url": "https://www.finanzfluss.de/vergleich/depot-oesterreich/",
            "stand": "25.11.2026",
            "hinweis": "Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026, gelesen am 25.11.2026, Zeile „Trading 212 Depot“ (dieselbe Gesellschaft und dieselbe App), Kundenservice: Kanäle laut Symbolen: E-Mail, Chat"
          },
          "royalMint": {
            "url": "https://www.justetf.com/ch/etf-profile.html?isin=XS2115336336",
            "stand": "30.11.2026",
            "hinweis": "Kaufbar: Royal Mint Physical Gold ETC (XS2115336336). justETF Schweiz, Sparplan-Angebote (gelesen 30.11.2026): Trading 212 mit 0,00 CHF je Sparrate und 0,00 CHF Depotgebühr, neben Bitpanda. Finanzfluss Informer (finanzfluss.de/informer/etf/xs2115336336/, gelesen am 25.11.2026): „Den HANetf The Royal Mint Physical Gold ETC Securities kannst du bei 1822direkt, Bitpanda, Consorsbank, DKB, Flatex, Flatex AT, Freedom24, N26, S Broker, Scalable Capital, Trade Republic, Trading 212 und comdirect mit einem Sparplan besparen.“ Wer das Papier im Sparplan führt, verkauft es auch einzeln. In der Schweiz zugelassen: HANetf nennt die Schweiz bei den Registrierungen und die SIX-Notierung RMAU SW seit 30.04.2026 (hanetf.com/fund/rmau-physical-gold-etc/, gelesen 30.11.2026)."
          }
        },
        "finanzPunkte": {
          "depotgebuehr": 16,
          "etfSparplanProzent": 6,
          "etfSparplanPauschal": 4,
          "orderProzent": 1.5,
          "orderPauschal": 6,
          "mindestsparrate": 3,
          "maximalsparrate": 0,
          "intervalle": 2.0,
          "handelsplaetze": 2,
          "kapest": 0,
          "kundenservice": 3,
          "app": 5,
          "abzug": 0
        },
        "halalAnlagenPunkte": {
          "halalEtfsFonds": 10,
          "halalSukuk": 1,
          "halalEdelmetalle": 1
        }
      }
    ],
  },
  "etf-sparplan": leereListe(),
};
