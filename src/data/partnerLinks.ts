// Hier werden alle Partnerlinks gepflegt.
// Neue Partner nur hier eintragen, niemals direkt auf einer Inhaltsseite verlinken.
//
// Jeder Partner hat eine eigene Startseite unter /dein-investmentstart/<kurzname>
// (Scalable: /dein-investmentstart). /out/<kurzname> leitet dorthin weiter, der
// eigentliche Affiliate-Link steht nur auf der Startseite ("Mitnahme statt
// Direktlink"). Inhalte der Startseiten: src/data/investmentStart.ts.
//
// Netzwerk FinanceQuality (neqty), Partner-ID 8507, Projekt finanz.muslim 51087.
// Links am 15.09.2026 aus dem Portal (Werbemittel, Textlink) geholt und per
// Weiterleitung gegen die Zielseite geprüft.
// Seit CV4 (04.11.2026) tragen alle FinanceQuality-Links ?subid={SUBID} (Quelle plus
// Knopf), erlaubt sind a-zA-Z0-9-_ (github.com/FinanceQuality/Vergleichsrechner);
// die Export-API liefert die subid je Abschluss zurück.
//
// Netzwerk financeAds, Partner 64685, Werbeflaeche 87591 (finanzmuslim.com).
// Teilnahmebedingungen: keine Sub-IDs zur Verknuepfung von Besucherdaten, keine
// Links in Direktnachrichten. Links hier deshalb ohne {SUBID}.
//
// Netzwerk Awin, Publisher-ID 3099915 (finanzmuslim). Standard-Link
// https://www.awin1.com/cread.php?awinmid=<Programm>&awinaffid=3099915.

import { kurznameZurueckgestellt } from "@/data/land/zurueckgestellt";
export type PartnerLink = {
  kurzname: string;
  anbieter: string;
  ziel: string;
  aktiv: boolean;
  notiz: string;
  /**
   * Für welches Land der Link gilt (DACH1, 23.11.2026). Ohne Angabe Deutschland. Ein Link für Österreich oder die Schweiz
   * trägt `"at"` oder `"ch"` und seinen Kurznamen mit `-at` oder `-ch` am Ende (`trade-republic-at`), damit er nie mit dem
   * deutschen Link desselben Anbieters verwechselt wird. Die Länderlisten in `src/data/land/` verweisen nur auf solche Links.
   */
  land?: "de" | "at" | "ch";
};

export const partnerLinks: PartnerLink[] = [
  {
    kurzname: "kraken",
    anbieter: "Kraken",
    ziel: "/dein-investmentstart/kraken",
    aktiv: true,
    notiz: "MCANISM, Angebot 2906, Textlink Default. Werbeflaeche finanzmuslim.com (AdSpace 2016).",
  },
  {
    kurzname: "scalable",
    anbieter: "Scalable Capital",
    ziel: "/dein-investmentstart",
    aktiv: true,
    notiz: "Fuehrt bewusst auf die interne Seite. Der Affiliate-Deeplink liegt in investmentStart.ts.",
  },
  {
    kurzname: "traders-place",
    anbieter: "Traders Place",
    ziel: "/dein-investmentstart/traders-place",
    aktiv: true,
    notiz: "FinanceQuality, Kampagne 1981, Werbemittel 23712 (Textlink Home).",
  },
  {
    kurzname: "scalable-krypto",
    anbieter: "Scalable Capital",
    ziel: "/dein-investmentstart/scalable-krypto",
    aktiv: true,
    notiz: "Gleicher Partnerlink wie scalable (Broker). Krypto laeuft bei Scalable als ETPs im Scalable Broker (de.scalable.capital/kryptowaehrung, 27.09.2026).",
  },
  {
    kurzname: "traders-place-krypto",
    anbieter: "Traders Place",
    ziel: "/dein-investmentstart/traders-place-krypto",
    aktiv: true,
    notiz: "Gleicher Partnerlink wie traders-place (FinanceQuality 23712). Krypto-Wallet ist Teil des Depots (tradersplace.de/angebot/uebersicht/kryptowerte, 27.09.2026).",
  },
  {
    kurzname: "dkb-depot",
    anbieter: "DKB",
    ziel: "/dein-investmentstart/dkb-depot",
    aktiv: true,
    notiz: "FinanceQuality, Kampagne 494 DKB-Broker, Werbemittel 3886.",
  },
  {
    kurzname: "finvesto",
    anbieter: "finvesto",
    ziel: "/dein-investmentstart/finvesto",
    aktiv: true,
    notiz: "FinanceQuality, Kampagne 1806 finvesto Depot, Werbemittel 23138.",
  },
  {
    kurzname: "dkb-girokonto",
    anbieter: "DKB",
    ziel: "/dein-investmentstart/dkb-girokonto",
    aktiv: true,
    notiz: "FinanceQuality, Kampagne 14 DKB Girokonto, Werbemittel 23241 (Standard-Landingpage).",
  },
  {
    kurzname: "n26",
    anbieter: "N26",
    ziel: "/dein-investmentstart/n26",
    aktiv: true,
    notiz: "FinanceQuality, Kampagne 1782, Werbemittel 24756 (N26 Standard DE).",
  },
  {
    kurzname: "n26-business",
    anbieter: "N26",
    ziel: "/dein-investmentstart/n26-business",
    aktiv: true,
    notiz: "FinanceQuality, Kampagne 1782 (N26), Werbemittel 24750 (Business Smart), leitet am 25.11.2026 auf n26.com/de-de/geschaeftskonto, die Geschäftskonto-Seite mit allen vier Business-Tarifen. Werbemittel aus dem Portal gelesen von VG8 (25.11.2026), Ziel per curl geprüft. Gilt für alle vier N26-Business-Tarife im Geschäftskonto-Vergleich (eigene Werbemittel gäbe es für Standard 24751, Metal 24749, Kontenvergleich 24748).",
  },
  {
    kurzname: "postbank-business",
    anbieter: "Postbank",
    ziel: "/dein-investmentstart/postbank-business",
    aktiv: true,
    notiz: "financeAds, Programm 426 (angenommen), Textlink Geschäftskonten-Übersicht 87591C42645576T; leitet am 30.11.2026 auf postbank.de/geschaeftskunden/lp/business-giro-tagesgeld.html (Zielseite wirbt mit Tagesgeld, die Geschäftskonten selbst sind schriftlich zinsfrei, Mail business@postbank.de 26.11.2026; Elias VG8-01: dann okay). Provision laut Programm: Business Giro 115 €, aktiv 150 €, aktiv plus 230 €, Gründerkonto 150 € (Neukunden). Ohne Sub-ID (financeAds-Regel). Ziel per curl geprüft (VG16).",
  },
  {
    kurzname: "deutsche-bank-business",
    anbieter: "Deutsche Bank",
    ziel: "/dein-investmentstart/deutsche-bank-business",
    aktiv: true,
    notiz: "financeAds, Programm 472 (angenommen), Textlink Geschäftskonten-Übersicht 87591C47285480T; leitet am 30.11.2026 auf deutsche-bank.de/gk/produktloesungen/konto-karte/geschaeftskonten.html. Konten schriftlich zinsfrei (online.service@db.com, 27.11.2026). Provision laut Programm: BasicKonto 100 €, ClassicKonto 120 €, PremiumKonto 150 € (Neukunden, 60 Tage); Preise steigen zum 01.01.2027 (financeAds-Rundmail 20.11.2026). Ohne Sub-ID (financeAds-Regel). Ziel per curl geprüft (VG16).",
  },
  {
    kurzname: "tide",
    anbieter: "Tide",
    ziel: "/dein-investmentstart/tide",
    aktiv: true,
    notiz: "FinanceQuality, Programm 2001, Werbemittel 24773 (tide Geschäftskonto Textlink), leitet am 25.11.2026 auf tide.co/de-DE/SPARTIDE/ (Zielseite wirbt mit Tagesgeld-Zins, die Konten selbst sind belegt zinsfrei, Elias VG8-01 25.11.2026: Wenn die Konten keine Zinsen haben, dann ist es okay). Provision laut FQ-Programmliste 120 Euro CPO. Ziel per curl geprüft. VG17 (30.11.2026): Der Code SPARTIDE250 (250 € Cashback bei 400 € Spend) läuft am 30.11.2026 aus, Tide bittet, Code und Werbemittel zu entfernen (FinanceQuality-Mail 30.11.2026, Vault data/vergleiche-ausbau/vg17/mails/INBOX-1191.txt). Auf der Seite stehen weder Code noch Cashback; das Linkziel tide.co/de-DE/SPARTIDE/ bleibt, bis FinanceQuality ein neues Werbemittel nennt (neue Aktion folgt laut Tide).",
  },
  {
    kurzname: "vivid-business",
    anbieter: "Vivid",
    ziel: "/dein-investmentstart/vivid-business",
    aktiv: true,
    notiz: "FinanceQuality, Programm 2036, Werbemittel 390901 (Vivid Business Geschäftskonto DE), leitet am 25.11.2026 auf vivid.money/de-de/business/ (Zielseite wirbt mit Zinskonto-Zins, die Konten selbst sind belegt zinsfrei, Elias VG8-01 25.11.2026: Wenn die Konten keine Zinsen haben, dann ist es okay). Provision laut FQ-Programmliste 60 Euro CPO. Ziel per curl geprüft.",
  },
  {
    kurzname: "bbbank",
    anbieter: "BBBank",
    ziel: "/dein-investmentstart/bbbank",
    aktiv: true,
    notiz: "FinanceQuality, Kampagne 1945 BBBank Girokonto, Werbemittel 23181 (Mehrwertkonto).",
  },
  {
    kurzname: "bunq",
    anbieter: "bunq",
    ziel: "/dein-investmentstart/bunq",
    aktiv: true,
    notiz: "financeAds, Programm 3156, Textlink 123231 (Sign up in 5 minutes, Tarif waehlt der Nutzer). Angenommen 24.09.2026. Business-Werbemittel bei financeAds 3156 gefunden: 87591C315659038T, 87591C3156103536T, 87591C3156103538T; benutzt wird der private Textlink 123231 für alle Tarife. Austausch erst nach Prüfung, welches Werbemittel welchen Tarif meint (VG16).",
  },
  {
    kurzname: "joe-broker",
    anbieter: "JOE Broker",
    ziel: "/dein-investmentstart/joe-broker",
    aktiv: true,
    notiz: "financeAds, Programm 5496, Textlink 129308 (Depot). Angenommen 24.09.2026.",
  },
  {
    kurzname: "wise",
    anbieter: "Wise",
    ziel: "/dein-investmentstart/wise",
    aktiv: true,
    notiz: "Partnerize, Kampagne Wise EUR (camref 1011l5RuSL), Deeplink auf wise.com/de. Angenommen 25.09.2026, Link geholt und Weiterleitung geprueft 26.09.2026 (partnerID 1011l440232).",
  },
  {
    kurzname: "comdirect-depot",
    anbieter: "comdirect",
    ziel: "/dein-investmentstart/comdirect-depot",
    aktiv: true,
    notiz: "financeAds, Programm 870, Textlink 24090 (comdirect Depot, leitet am 26.09.2026 auf depot_affiliate_lang.html). Angenommen, im Portal gesehen 26.09.2026.",
  },
  {
    kurzname: "comdirect-pure-depot",
    anbieter: "comdirect",
    ziel: "/dein-investmentstart/comdirect-pure-depot",
    aktiv: true,
    notiz: "financeAds, Programm 870, Werbemittelkategorie Pure Depot, Textlink 133258 (leitet am 26.09.2026 auf pure-depot_affiliate.html).",
  },
  {
    kurzname: "comdirect-girokonto",
    anbieter: "comdirect",
    ziel: "/dein-investmentstart/comdirect-girokonto",
    aktiv: true,
    notiz: "financeAds, Programm 870, Textlink 24068 (comdirect Girokonto \"Aktiv\", leitet am 26.09.2026 auf giro_praemie_media_wm250-aff.html).",
  },
  {
    kurzname: "1822direkt-girokonto",
    anbieter: "1822direkt",
    ziel: "/dein-investmentstart/1822direkt-girokonto",
    aktiv: true,
    notiz: "financeAds, Programm 107, Kategorie GiroDirekt, Textlink 10165 (leitet am 11.10.2026 auf 1822direkt.de/girokonto). Angenommen, im Portal gesehen 11.10.2026.",
  },
  {
    kurzname: "flatex",
    anbieter: "flatex",
    ziel: "/dein-investmentstart/flatex",
    aktiv: true,
    notiz: "financeAds, Programm 130 (flatex Online-Broker DE), Textlink 10749 (leitet am 12.10.2026 auf flatex.de). Zugesagt am 12.10.2026, schriftlich von flatexDEGIRO Affiliates (Zoho INBOX 655) und im Portal gelesen. Werbe-Bedingungen: flatex.de/fileadmin/dateien_flatex/pdf/info_flatex_disclaimers.pdf.",
  },
  {
    kurzname: "flatex-krypto",
    anbieter: "flatex",
    ziel: "/dein-investmentstart/flatex-krypto",
    aktiv: true,
    notiz: "financeAds, Programm 130, Textlink 125837 (leitet am 12.10.2026 auf flatex.de/produkte-handel/produkte/krypto). Zugesagt am 12.10.2026.",
  },
  {
    kurzname: "finanzen-net-zero",
    anbieter: "finanzen.net ZERO",
    ziel: "/dein-investmentstart/finanzen-net-zero",
    aktiv: true,
    notiz: "financeAds, Programm 3722, Textlink 73516 (Kostenloses Depot eroeffnen, leitet am 26.09.2026 auf /zero/start-aff/). Angenommen, im Portal gesehen 26.09.2026.",
  },
  {
    kurzname: "finanzen-net-zero-krypto",
    anbieter: "finanzen.net ZERO",
    ziel: "/dein-investmentstart/finanzen-net-zero-krypto",
    aktiv: true,
    notiz: "financeAds, Programm 3722, Textlink 95574 (leitet am 26.09.2026 auf /zero/krypto/, utm_campaign financeads_krypto).",
  },
  {
    kurzname: "s-broker",
    anbieter: "S Broker",
    ziel: "/dein-investmentstart/s-broker",
    aktiv: true,
    notiz: "financeAds, Programm 191, Textlink 19676 (Standard-Depot Landingpage, leitet am 26.09.2026 auf sbroker.mein-onlineantrag.de). Angenommen, im Portal gesehen 26.09.2026.",
  },
  {
    kurzname: "bbbank-bettersmart",
    anbieter: "BBBank",
    ziel: "/dein-investmentstart/bbbank-bettersmart",
    aktiv: true,
    notiz: "FinanceQuality, Kampagne 1945 BBBank Girokonto, Werbemittel 391350 (BetterSmart Konto). Leitet am 26.09.2026 auf bbbank.de/privatkunden/girokonto.html, dort steht BetterSmart als erstes Konto.",
  },
  {
    kurzname: "tangem",
    anbieter: "Tangem",
    ziel: "/dein-investmentstart/tangem",
    aktiv: false,
    notiz: "MCANISM, Angebot 6859, Textlink Default https://api.skynet.mcanism.com/c/09dGii (Werbeflaeche finanzmuslim.com, leitet am 25.09.2026 auf Tangems Tracker). Angenommen 24.09.2026. Inaktiv, bis es eine Startseite und eine Hardware-Wallet-Sektion gibt.",
  },
  {
    kurzname: "trezor",
    anbieter: "Trezor",
    ziel: "/dein-investmentstart/trezor",
    aktiv: false,
    notiz: "financeAds, Programm 5431, Textlink 127829 https://www.financeads.net/tc.php?t=87591C5431127829T (einziges Werbemittel, englische Trezor-Seite, leitet am 25.09.2026 auf trezor.io). Angenommen 24.09.2026. Inaktiv, bis es eine Startseite und eine Hardware-Wallet-Sektion gibt.",
  },
  {
    kurzname: "finanzguru",
    anbieter: "Finanzguru",
    ziel: "/dein-investmentstart/finanzguru",
    aktiv: false,
    notiz: "financeAds, Programm 3772, Textlink 72598 https://www.financeads.net/tc.php?t=87591C377272598T (Hier Finanzguru eröffnen, leitet am 25.09.2026 auf finanzguru.mein-onlineantrag.de). Angenommen 24.09.2026. Inaktiv, bis die Seite einen Platz fuer Finanz-Apps hat.",
  },
  {
    kurzname: "postbank",
    anbieter: "Postbank",
    ziel: "/dein-investmentstart/postbank",
    aktiv: true,
    notiz: "financeAds, Programm 426. Werbemittelkategorie Giro pur, Textlink 125749 (Postbank kostenloses Giro - Giro pur), leitet am 26.09.2026 auf postbank.de/.../giro-pur.html. Die Textlinks 14532 und 14723 fuehren auf Giro plus und werden nicht genutzt.",
  },
  {
    kurzname: "smartsteuer",
    anbieter: "smartsteuer",
    ziel: "/dein-investmentstart/smartsteuer",
    aktiv: true,
    notiz: "Awin, Programm 15043 (smartsteuer DE), Standard-Link https://www.awin1.com/cread.php?awinmid=15043&awinaffid=3099915 (leitet am 29.09.2026 auf smartsteuer.de/online/). Zugelassen 28.09.2026, Willkommensmail 29.09.2026: Neukunde 20 €, Bestandskunde 1,50 €. Aktiv seit 06.10.2026, Startseite mit Steuer-Aufbau (art steuer), Link mit clickref.",
  },

  {
    kurzname: "zoya",
    anbieter: "Zoya",
    ziel: "/dein-investmentstart/zoya",
    aktiv: true,
    notiz: "Insert Affiliate (app.insertaffiliate.com), angenommen 23.09.2026, 30 % auf zwölf Monate. Deep Link https://zoya.onelink.me/l7r0/finanzmuslim, im Dashboard gelesen am 21.10.2026 (Beleg rebrand belege/zoya/99-p6-insertaffiliate-link-2026-10-21.txt). Aktiv seit 21.10.2026, Startseite mit App-Aufbau (art app), Link ohne {SUBID}.",
  },
  {
    kurzname: "wiso-steuer",
    anbieter: "WISO Steuer",
    ziel: "/dein-investmentstart/wiso-steuer",
    aktiv: true,
    notiz: "Awin, Programm 17387 (WISO Steuer-Software von Buhl Data), Standard-Link https://www.awin1.com/cread.php?awinmid=17387&awinaffid=3099915 (leitet am 06.10.2026 auf buhl.de/steuer/). Zugelassen 29.09.2026, im Portal gesehen 06.10.2026. Provision laut Programmtext: Abo 15 €, Einzelkauf 5 €, SignUp 2,50 €, nur WISO Steuer-App im Buhl-Shop. Link mit clickref.",
  },
  {
    kurzname: "consorsbank-depot",
    anbieter: "Consorsbank",
    ziel: "/dein-investmentstart/consorsbank-depot",
    aktiv: true,
    notiz: "financeAds, Programm 152, Textlink 40776 (Consorsbank Depot, leitet am 04.10.2026 auf aktionen.consorsbank.de/wertpapierdepot). Angenommen, im Portal gesehen 04.10.2026. Zusatzbedingungen: Consorsbank und Produkt nennen, keine Mail-Kampagnen ohne Genehmigung.",
  },
  {
    kurzname: "consorsbank-girokonto",
    anbieter: "Consorsbank",
    ziel: "/dein-investmentstart/consorsbank-girokonto",
    aktiv: true,
    notiz: "financeAds, Programm 152, Werbemittelkategorie Consorsbank! Girokonto, Textlink 73616 (Girokonto + Visa Card Debit, leitet am 04.10.2026 auf aktionen.consorsbank.de/girokonto).",
  },
  {
    kurzname: "deutsche-bank-aktivkonto",
    anbieter: "Deutsche Bank",
    ziel: "/dein-investmentstart/deutsche-bank-aktivkonto",
    aktiv: true,
    notiz: "financeAds, Programm 472, Textlink 101924 (AktivKonto, leitet am 04.10.2026 auf deutsche-bank.de/pk/konto-und-karte/konten-im-ueberblick/konten-im-vergleich/konten-im-vergleich-sea.html, die Kontenuebersicht mit dem AktivKonto). Angenommen, im Portal gesehen 04.10.2026.",
  },
  {
    kurzname: "maxblue-depot",
    anbieter: "maxblue",
    ziel: "/dein-investmentstart/maxblue-depot",
    aktiv: true,
    notiz: "financeAds, Programm 472 (Deutsche Bank), Werbemittelkategorie maxblue Depot, Textlink 85472 (leitet am 04.10.2026 auf maxblue.de/landingpage/lp-ap-maxblue-depot.html).",
  },
  {
    kurzname: "justtrade",
    anbieter: "justTRADE",
    ziel: "/dein-investmentstart/justtrade",
    aktiv: true,
    notiz: "financeAds, Programm 3262, Textlink 61718 (Kurzantrag, leitet am 04.10.2026 auf justtrade.mein-onlineantrag.de). Angenommen, im Portal gesehen 04.10.2026. Teilnahmebedingungen: Pflichthinweise 'Investitionen in Wertpapiere bergen Verlustrisiken.' und bei Orderkosten 'zzgl. marktueblicher Spreads', beide in Textgroesse.",
  },
  {
    kurzname: "justtrade-krypto",
    anbieter: "justTRADE",
    ziel: "/dein-investmentstart/justtrade-krypto",
    aktiv: true,
    notiz: "Gleicher Partnerlink wie justtrade (Programm 3262, Textlink 61718). Krypto laeuft bei justTRADE ueber dasselbe Konto, das Programm fuehrt keinen eigenen Krypto-Textlink (04.10.2026).",
  },
  {
    kurzname: "norisbank",
    anbieter: "norisbank",
    ziel: "/dein-investmentstart/norisbank",
    aktiv: true,
    notiz: "financeAds, Programm 127, Textlink 132812 (Top-Giro, leitet am 04.10.2026 auf norisbank.de/girokonto/kampagne/dein-neues-girokonto.html). Angenommen, im Portal gesehen 04.10.2026. Teilnahmebedingungen: kein Newsletter ohne Freigabe, kein Direktlink aus Social Media, Konditionen aktuell halten, Vertragsstrafe 5.000 Euro je Verstoss.",
  },
  {
    kurzname: "accountable",
    anbieter: "Accountable",
    ziel: "/dein-investmentstart/accountable",
    aktiv: true,
    notiz: "financeAds, Programm 3654, Textlink 8646 (t-Code 87591C3654128646T, Geschaeftskonto). Leitet am 23.11.2026 auf accountable.de/banking/ (Zielseite ohne Zins- oder Tagesgeldwerbung, nur Cashback). Verguetung 150 Euro bei erfolgreicher Eroeffnung mit IBAN (Dashboard gelesen 23.11.2026). Ohne Sub-ID (financeAds-Regel).",
  },
  {
    kurzname: "smartbroker",
    anbieter: "Smartbroker+",
    ziel: "/dein-investmentstart/smartbroker",
    aktiv: true,
    notiz: "financeAds, Programm 2968, Textlink 55636 (Depot von Smartbroker DE, leitet am 04.10.2026 auf get.smartbrokerplus.de/testsieger/). Angenommen, im Portal gesehen 04.10.2026. Teilnahmebedingungen: keine direkte Weiterleitung auf smartbrokerplus.de, kein Newsletter im Namen von Smartbroker.",
  },
  {
    kurzname: "smartbroker-krypto",
    anbieter: "Smartbroker+",
    ziel: "/dein-investmentstart/smartbroker-krypto",
    aktiv: true,
    notiz: "financeAds, Programm 2968, Textlink 124479 (Krypto Landingpage, leitet am 04.10.2026 auf get.smartbrokerplus.de/krypto/).",
  },
  {
    kurzname: "umweltbank",
    anbieter: "UmweltBank",
    ziel: "/dein-investmentstart/umweltbank",
    aktiv: true,
    notiz: "financeAds, Programm 4946, Werbemittelkategorie Girokonto, Textlink 128612 (Girokonto mit Haltung, leitet am 04.10.2026 auf umweltbank.de/lp/fa-girokonto/). Angenommen, im Portal gesehen 04.10.2026. Teilnahmebedingungen: nur Girokonto und Sparprodukte bewerben, keine Wertpapiere der UmweltBank; Aenderung von Domain oder Ausrichtung einen Monat vorher melden.",
  },
  {
    kurzname: "finst",
    anbieter: "Finst",
    ziel: "/dein-investmentstart/finst",
    aktiv: true,
    notiz: "financeAds, Programm 5710, Textlink 135756 (leitet am 04.10.2026 auf finst.com/de/). Angenommen, im Portal gesehen 04.10.2026. Teilnahmebedingungen: deutlich sichtbarer Risikohinweis (AFM), keine direkte Weiterleitung auf finst.com.",
  },
  {
    kurzname: "commerzbank-girokonto",
    anbieter: "Commerzbank",
    ziel: "/dein-investmentstart/commerzbank-girokonto",
    aktiv: true,
    notiz: "financeAds, Programm 3040, Textlink 57824 (Girokonto 50 Euro: Girokonto mit 50 EUR Startguthaben und 100 EUR Empfehlungspraemie) https://www.financeads.net/tc.php?t=87591C304057824T. Angenommen, im Portal gesehen 09.11.2026. Nur das GiroKonto bekommt den Link: fuer das KlassikKonto gibt es keinen passenden Textlink. Das DirektDepot hat seit 25.11.2026 einen eigenen Link (commerzbank-direktdepot).",
  },
  {
    kurzname: "commerzbank-direktdepot",
    anbieter: "Commerzbank",
    ziel: "/dein-investmentstart/commerzbank-direktdepot",
    aktiv: true,
    notiz: "financeAds, Programm 3040, Werbemittelkategorie Depot, Textlink 89374 (DirektDepot der Commerzbank) https://www.financeads.net/tc.php?t=87591C304089374T, leitet am 25.11.2026 auf commerzbank.de/kp/lp/af/depot-eroeffnen/. Angenommen, im Portal gelesen 25.11.2026 (VG6-04): „DirektDepot 70,00 EUR / CPO“, Cookie 60 Tage. Teilnahmebedingungen: keine Provisionsweitergabe oder Incentivierung ohne schriftliche Genehmigung. Nur das DirektDepot, für KlassikDepot und PremiumDepot gibt es keinen Textlink.",
  },
  {
    kurzname: "wundertax",
    anbieter: "wundertax",
    ziel: "/dein-investmentstart/wundertax",
    aktiv: true,
    notiz: "financeAds, Programm 1852, Textlink 41894 (Steuererklaerung) https://www.financeads.net/tc.php?t=87591C185241894T. Angenommen, im Portal gesehen 09.11.2026, 15 Euro je Sale. Steht noch nicht im Steuersoftware-Vergleich, weil dort die Zeile Daten vom Finanzamt leer ist (Mail an wundertax vom 26.09.2026 offen); der Link am Eintrag greift, sobald der Wert belegt ist.",
  },
  {
    kurzname: "steuersparerklaerung",
    anbieter: "SteuerSparErklärung",
    ziel: "/dein-investmentstart/steuersparerklaerung",
    aktiv: true,
    notiz: "Awin, Programm 13746 (Steuertipps DE), Standard-Link https://www.awin1.com/cread.php?awinmid=13746&awinaffid=3099915. Zugelassen, im Portal gesehen 09.11.2026, 15 % vom Netto-Warenkorb. Startseite mit Steuer-Aufbau (art steuer), Link mit clickref.",
  },
  /* ------------------------------------------------------------------ Österreich und Schweiz (DACH1, 23.11.2026)
     Nur angenommene Programme. Beantragt und noch ohne Link (Knopf „Beim Anbieter direkt abschließbar“ wie in Deutschland):
     flatex Österreich (financeAds 335), DADAT (FinanceQuality 1563 und 1560), DKB über
     financeAds (103). Ohne Programm: Trade Republic, Bitpanda, bank99, BAWAG, neon, Saxo, Swissquote, Migros Bank, UBS,
     Revolut Schweiz, Bitvavo. Nachtrag nach Annahme: Liste in bau-daten.md im Arbeitsordner DACH1. */
  {
    kurzname: "scalable-at",
    anbieter: "Scalable Capital",
    ziel: "/dein-investmentstart/scalable-at",
    /* DACH1 Prüfung 2: zurückgestellt, bis der Beleg da ist (src/data/land/zurueckgestellt.ts). */
    aktiv: !kurznameZurueckgestellt("scalable-at"),
    notiz: "Scalable-Direktprogramm (PartnerID 1017), derselbe Link wie scalable. Konditionen Abschnitt 6: „Nur Neukunden mit DE/AT-Wohnsitz“ (Vault-Kopie Finanzmuslim Arbeit/1_FINANZMUSLIM/referenz/scalable/SCALABLE_KONDITIONEN.md, Zeile 62). Der financeAds-Antrag 1428 ist damit nicht nötig.",
    land: "at",
  },
  {
    kurzname: "traders-place-at",
    anbieter: "Traders Place",
    ziel: "/dein-investmentstart/traders-place-at",
    aktiv: true,
    notiz: "FinanceQuality, Kampagne 1981 (Gebiet DE und AT), Werbemittel 23712 (Textlink Home), Ziel aktion.tradersplace.de. Keine eigene AT-Gruppe.",
    land: "at",
  },
  {
    kurzname: "smartbroker-at",
    anbieter: "Smartbroker+",
    ziel: "/dein-investmentstart/smartbroker-at",
    aktiv: true,
    notiz: "financeAds, Programm 2968 (Gebiet DE und AT), Produkt „Kurzantrag AT“ 60 €. Ein eigenes AT-Werbemittel ist nicht erkennbar, deshalb derselbe Textlink wie in Deutschland (55636). AT-Tracking mit financeAds klären.",
    land: "at",
  },
  {
    kurzname: "dkb-depot-at",
    anbieter: "DKB",
    ziel: "/dein-investmentstart/dkb-depot-at",
    aktiv: true,
    notiz: "FinanceQuality, Kampagne 494 DKB-Broker (Gebiet DE und AT, laut DKB auch für Wohnsitz Österreich), Werbemittel 3886.",
    land: "at",
  },
  {
    kurzname: "dkb-girokonto-at",
    anbieter: "DKB",
    ziel: "/dein-investmentstart/dkb-girokonto-at",
    aktiv: true,
    notiz: "FinanceQuality, Kampagne 5 „DKB Girokonto Österreich“, Werbemittel 19257 (Textlink). Für Österreich nur diese Links, Legitimation nur per VideoIdent.",
    land: "at",
  },
  {
    kurzname: "n26-at",
    anbieter: "N26",
    ziel: "/dein-investmentstart/n26-at",
    aktiv: true,
    notiz: "FinanceQuality, Kampagne 1782, Gruppe N26 (AT), Werbemittel 24825 (N26 Standard), Ziel n26.com/de-at/kostenloses-girokonto.",
    land: "at",
  },
  {
    kurzname: "easybank-depot-at",
    anbieter: "easybank",
    ziel: "/dein-investmentstart/easybank-depot-at",
    /* DACH1 Prüfung 2: zurückgestellt, bis der Beleg da ist (src/data/land/zurueckgestellt.ts). */
    aktiv: !kurznameZurueckgestellt("easybank-depot-at"),
    notiz: "financeAds, Programm 338 (angenommen 23.11.2026), Textlink Depot 104034, Ziel easybank.at/easybank/anlegen/wertpapierdepot. Nie Sparkonto, Kredit oder Businesskonto.",
    land: "at",
  },
  {
    kurzname: "easybank-girokonto-at",
    anbieter: "easybank",
    ziel: "/dein-investmentstart/easybank-girokonto-at",
    /* DACH1 Prüfung 2: zurückgestellt, bis der Beleg da ist (src/data/land/zurueckgestellt.ts). */
    aktiv: !kurznameZurueckgestellt("easybank-girokonto-at"),
    notiz: "financeAds, Programm 338, Textlink Girokonto easy gratis 111906, Ziel easybank.at/easybank/konto/easy-gratis.",
    land: "at",
  },
  {
    kurzname: "finst-at",
    anbieter: "Finst",
    ziel: "/dein-investmentstart/finst-at",
    aktiv: true,
    notiz: "financeAds, Programm 5710 (Gebiet DE, AT, CH), Textlink 135756 wie in Deutschland.",
    land: "at",
  },
  {
    kurzname: "n26-ch",
    anbieter: "N26",
    ziel: "/dein-investmentstart/n26-ch",
    aktiv: true,
    notiz: "FinanceQuality, Kampagne 1782, Gruppe N26 (CH), Werbemittel 24747, Ziel n26.com/de-ch.",
    land: "ch",
  },
];

/** Namen aller Anbieter mit aktivem Partnerlink, jeder einmal, nach Alphabet.
 *  Daraus entsteht die Liste auf /wie-ich-geld-verdiene. */
export const partnerNamen = (): string[] =>
  [...new Set(partnerLinks.filter((p) => p.aktiv).map((p) => p.anbieter))].sort((a, b) =>
    a.localeCompare(b, "de", { sensitivity: "base" }),
  );

export const findPartnerLink = (kurzname?: string): PartnerLink | undefined =>
  partnerLinks.find((p) => p.kurzname === kurzname);
