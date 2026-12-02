import { dealsFinanzfluss } from "./dealsFinanzfluss";

/**
 * Hier werden alle aktiven Deals gepflegt.
 * Neue Angebote nur hier eintragen; die Seite rendert sie automatisch.
 */

export interface Deal {
  /** Kurzname des Anbieters, lesbar */
  anbieter: string;
  /** Titel der Aktion */
  titel: string;
  /** Kurze Beschreibung des Vorteils */
  vorteil: string;
  /** Gutscheincode, falls vorhanden */
  gutscheincode?: string;
  /** Bedingungen in Kurzform */
  bedingungen: string;
  /** Verweis auf src/data/partnerLinks.ts */
  partnerKurzname?: string;
  /** ISO-Datum, bis wann der Deal läuft */
  gueltigBis?: string;
  /**
   * Bonus in Euro, den ein Neukunde bekommt. Nur eintragen, wenn der Betrag auf
   * der Seite des Anbieters steht. Der geführte Vergleich zeigt daraus oben
   * "Bonus für dich bis zu ...".
   */
  betrag?: number;
  /** "Bis 200 €": der volle Betrag hängt an Bedingungen. */
  bisZu?: boolean;
  /** Eigener Text fürs Schild, wenn der Bonus kein Euro-Guthaben ist, z. B. "20 € in BTC". */
  schild?: string;
  /** `id` der Anbieter aus den Vergleichsdateien, für die der Deal gilt, z. B. "dkb-girokonto". */
  anbieterIds?: string[];
  /** Wo der Betrag steht, mit Abrufdatum TT.MM.JJJJ. Pflicht, sobald `betrag` gesetzt ist. */
  quelle?: { url: string; stand: string };
  /** Bereich für den Filter auf /deals. Fest eingetragen, weil Anbieter-IDs über Vergleiche hinweg doppelt vorkommen. */
  bereich?: DealBereich;
}

export type DealBereich = "depot" | "girokonto" | "krypto";

/**
 * Nur Boni, die beim Anbieter selbst nachgeprüft sind (Quelle ist dessen Seite).
 * Elias, 20.09.2026: "Laut Finanzfluss ist keine Quelle." `dealsFinanzfluss.ts` ist
 * deshalb nur noch die Prüfliste: welche Aktionen es laut Finanzfluss gibt. Ein Bonus
 * wandert erst hierher, wenn er beim Anbieter bestätigt ist.
 */
export const deals: Deal[] = [
  // CV16F H1, 07.11.2026: nur Boni, die über unseren eigenen Partnerlink gelten (Zielseite des Links
  // gelesen), nie an ein Zinsprodukt gebunden. Weggelassen: norisbank (200 € nur mit Tagesgeld-Abschluss),
  // Traders Place (Elias: „nur mit Zinsen“), Smartbroker+ (80 € nur über die Finanzfluss-Seite),
  // Commerzbank (Bonus nicht eindeutig belegt), 1822direkt (Konto nicht zinsfrei ab Start), Openbank (abgeraten).
  // Quelle: Vault hermes/funnel-pruefung/BENCHMARK-FINANZFLUSS.md H1, Belege im Laufzettel cv17.
  // VG2, 23.11.2026: Postbank (seit 09.11. eine Prämie beim Anbieter), Deutsche Bank AktivKonto, maxblue Depot, Berliner Volksbank (unter 30)
  // und ING nach der Seite des Anbieters, gelesen 23.11.2026. Berliner Volksbank und ING haben keinen Partnerlink, sie stehen nur als Hinweis.
  // Consorsbank, UmweltBank und BBBank am 23.11.2026 beim Anbieter erneut gelesen, Betrag und Frist unverändert.
  // VG20, 01.12.2026: alle Einträge außer comdirect Depot beim Anbieter neu gelesen (Stand 01.12.2026). ING bis 15.12.2026 verlängert.
  // comdirect Girokonto Aktiv entfernt (Aktion endete 23.11.2026, keine Nachfolge belegt). comdirect Depot bleibt mit Stand 07.11.2026
  // ausgeblendet, bis die Anbieterseite gelesen ist. Commerzbank hat seit 09.11.2026 einen Partnerlink, aber noch keinen belegten Bonus (Seiten widersprechen sich: 50 € gegen 100 €).
  // VG21-03, 02.12.2026: Finst neu (Code FINST20, Banner auf der Zielseite des Links, Vault data/vergleiche-ausbau/vg21/boni-dezember-2.md). Consorsbank und BBBank
  // am 02.12.2026 neu gelesen, Betrag und Frist unverändert.
  // Neu lesen spätestens am 14.12.2026, sonst fallen die Stände vom 01.12. ab 22.12. heraus.
  {
    anbieter: "Consorsbank Girokonto",
    titel: "200 € Prämie",
    vorteil: "Eröffne das Girokonto bei der Consorsbank: Du bekommst 200 € Prämie.",
    bedingungen:
      "Laut Consorsbank: in den ersten vier Monaten nach Eröffnung in drei aufeinanderfolgenden Monaten je mindestens 1.500 € von einem anderen Bankinstitut aufs neue Konto, dazu Einwilligung in E-Mail-Werbung, spätestens im dritten Monat erteilt und bis zur Gutschrift nicht widerrufen. Neukunde ist, wer in den letzten 6 Monaten kein Girokonto bei der Consorsbank hatte. Antrag bis 31.01.2027, Eröffnung bis 20.02.2027 abgeschlossen. Gilt für Konten, die ab dem 03.11.2026 beantragt werden. Die Consorsbank kann die Aktion vorzeitig beenden.",
    betrag: 200,
    gueltigBis: "2027-01-31",
    partnerKurzname: "consorsbank-girokonto",
    anbieterIds: ["consorsbank-girokonto"],
    bereich: "girokonto",
    quelle: { url: "https://www.consorsbank.de/web/Girokonto", stand: "02.12.2026" },
  },
  {
    anbieter: "Finst",
    titel: "20 € Handelsgebühren zurück",
    vorteil: "Eröffne ein Finst-Konto mit dem Code FINST20: Du bekommst 20 € deiner Handelsgebühren zurück.",
    gutscheincode: "FINST20",
    bedingungen:
      "Laut Finst: „Eröffne dein Konto vor dem 31.12 mit dem Aktionscode FINST20 und erhalte €20 an Handelsgebühren zurück. Nur für neue Kunden.“ Erste EUR-Einzahlung in beliebiger Höhe per Sofortzahlung, die 20 € an Handelsgebühren kommen sofort zurück, 30 Tage gültig.",
    betrag: 20,
    schild: "20 € Gebühren zurück",
    gueltigBis: "2026-12-31",
    partnerKurzname: "finst",
    anbieterIds: ["finst-standard"],
    bereich: "krypto",
    quelle: { url: "https://finst.com/de/promotion", stand: "02.12.2026" },
  },
  {
    anbieter: "comdirect Depot",
    titel: "Bis zu 150 € Prämie",
    vorteil: "Eröffne ein Depot bei comdirect: 100 € Prämie, dazu 50 €, wenn dein erster Sparplan läuft.",
    bedingungen:
      "Laut comdirect: 100 € mit Einwilligung in Werbung per E-Mail, 50 € für einen Sparplan in den ersten 3 Monaten. Aktion bis 28.02.2027.",
    betrag: 150,
    bisZu: true,
    gueltigBis: "2027-02-28",
    partnerKurzname: "comdirect-depot",
    anbieterIds: ["comdirect-depot"],
    bereich: "depot",
    quelle: { url: "https://www.comdirect.de/cms/lp/depot_affiliate_lang.html", stand: "07.11.2026" },
  },
  {
    anbieter: "UmweltBank UmweltGiro",
    titel: "100 € Startguthaben",
    vorteil: "Eröffne das Girokonto der UmweltBank: Du bekommst 100 €, dazu gehen 50 € an den NABU.",
    bedingungen:
      "Laut UmweltBank: in den ersten drei Monaten mindestens ein Gehalts- oder Renteneingang (auch BAföG, Kindergeld). Einwilligung in die Kundenansprache drei Monate nicht widerrufen. Auszahlung im 4. Monat. Zusätzlich 50 € der UmweltBank an den NABU.",
    betrag: 100,
    partnerKurzname: "umweltbank",
    anbieterIds: ["umweltbank-umweltgiro"],
    bereich: "girokonto",
    quelle: { url: "https://www.umweltbank.de/konto-karte/praemie/", stand: "01.12.2026" },
  },
  {
    anbieter: "BBBank BetterSmart",
    titel: "50 € Startprämie",
    vorteil: "Eröffne das Konto BetterSmart: Als Neukunde bekommst du 50 € Startprämie.",
    bedingungen:
      "Laut BBBank: Neukunde, in den letzten 24 Monaten kein Girokonto bei der BBBank. Auszahlung innerhalb von 8 Wochen nach Erfüllung. Aktion ohne Enddatum, die BBBank kann sie jederzeit ändern oder beenden.",
    betrag: 50,
    partnerKurzname: "bbbank-bettersmart",
    anbieterIds: ["bbbank-bettersmart"],
    bereich: "girokonto",
    quelle: { url: "https://www.bbbank.de/privatkunden/girokonto.html", stand: "02.12.2026" },
  },
  {
    anbieter: "Postbank Giro pur",
    titel: "222 € Prämie",
    vorteil: "Eröffne dein erstes Postbank Privat-Girokonto: Du bekommst 222 € Prämie.",
    bedingungen:
      "Laut Postbank: „Bis zum 30.12.2026 222 € sichern“, Aktionszeitraum 09.11. bis 30.12.2026. Neukunde ist, wer in den letzten 6 Monaten kein Girokonto bei der Postbank hatte, das Konto muss mindestens zwölf Monate bestehen, die Prämie kommt bis Ende Februar 2027. Der Antrag muss über postbank.de, die Postbank App oder das Online-Banking gestellt werden. Die Aktion hat ein begrenztes Budget und kann vorzeitig enden. Bei Schließung vor 12 Monaten kann die Prämie zurückgefordert werden.",
    betrag: 222,
    gueltigBis: "2026-12-30",
    partnerKurzname: "postbank",
    anbieterIds: ["postbank-giro-pur"],
    bereich: "girokonto",
    quelle: { url: "https://www.postbank.de/privatkunden/produkte/konten-karten/girokonten/giro-pur.html", stand: "01.12.2026" },
  },
  {
    anbieter: "Deutsche Bank AktivKonto",
    titel: "200 € Gutschrift",
    vorteil: "Schließe das AktivKonto bei der Deutschen Bank online ab: Du bekommst einmalig 200 € Gutschrift.",
    bedingungen:
      "Laut Deutscher Bank: Online-Neuabschluss vom 02.11. bis 31.12.2026, in den letzten 6 Monaten kein Girokonto bei der Deutschen Bank, das Konto muss 12 Monate bestehen, die Gutschrift kommt bis spätestens Ende Februar 2027. Die Aktion endet bei Ausschöpfung des Budgets.",
    betrag: 200,
    gueltigBis: "2026-12-31",
    partnerKurzname: "deutsche-bank-aktivkonto",
    anbieterIds: ["deutsche-bank-aktivkonto"],
    bereich: "girokonto",
    quelle: { url: "https://www.deutsche-bank.de/pk/topangebote.html", stand: "01.12.2026" },
  },
  {
    anbieter: "maxblue Depot",
    titel: "50 € Gutschrift",
    vorteil: "Eröffne ein maxblue Depot online: Du bekommst 50 € Gutschrift.",
    bedingungen:
      "Laut Deutscher Bank: „Vom 16.11. bis 18.12.2026 online eröffnen und bei Hinterlegung einer Werbeeinwilligung 50 Euro Gutschrift erhalten.“",
    betrag: 50,
    gueltigBis: "2026-12-18",
    partnerKurzname: "maxblue-depot",
    anbieterIds: ["maxblue-depot"],
    bereich: "depot",
    quelle: { url: "https://www.deutsche-bank.de/pk/lp/blue-deal-weeks.html", stand: "01.12.2026" },
  },
  {
    anbieter: "Berliner Volksbank Girokonto blauorange",
    titel: "Bis 300 € für unter 30",
    vorteil: "Für Neukunden unter 30 gibt es beim Girokonto blauorange der Berliner Volksbank bis zu 300 €.",
    bedingungen:
      "Laut Berliner Volksbank: Aktionszeitraum 02.11. bis 16.12.2026, 300 € für das Girokonto blauorange (18 bis 29 Jahre), Neukunde (24 Monate keine Kundenverbindung), ab dem 2. Monat fünf Monate lang je mindestens 400 € Geldeingang in einer Zahlung, Einwilligung zu Telefon und E-Mail innerhalb von vier Wochen. Auszahlung spätestens im achten Monat. Kein Partnerlink von uns.",
    betrag: 300,
    bisZu: false,
    gueltigBis: "2026-12-16",
    anbieterIds: ["berliner-volksbank-girokonto"],
    bereich: "girokonto",
    quelle: { url: "https://www.berliner-volksbank.de/privatkunden/girokonto-karten/kostenloses-girokonto.html", stand: "01.12.2026" },
  },
  {
    anbieter: "ING Girokonto Future",
    titel: "200 € Gutschrift",
    vorteil: "Eröffne das Girokonto bei der ING bis 15.12.2026: Du bekommst 200 € Gutschrift.",
    bedingungen:
      "Laut ING: Konto bis 15.12.2026 eröffnen, zwei aufeinanderfolgende monatliche Geldeingänge, Login in der ING App und Einwilligung zu „Tipps für Sie persönlich“. Kein Partnerlink von uns.",
    betrag: 200,
    gueltigBis: "2026-12-15",
    anbieterIds: ["ing-girokonto-future", "ing-girokonto"],
    bereich: "girokonto",
    quelle: { url: "https://www.ing.de/girokonto", stand: "01.12.2026" },
  },
];

/** Prüfliste, wird nicht angezeigt. */
export const dealsZuPruefen = dealsFinanzfluss;

/** Ein Abruf gilt 21 Tage. Danach verschwindet der Bonus, bis neu abgerufen wurde. */
export const FRISCH_TAGE = 21;

const heute = () => new Date().toISOString().slice(0, 10);

const tageSeit = (stand: string, heute: string) => {
  const [t, m, j] = stand.split(".").map(Number);
  return (Date.parse(heute) - Date.UTC(j, m - 1, t)) / 86_400_000;
};

const laeuft = (d: Deal, tag: string) =>
  !!d.betrag && !!d.quelle && (!d.gueltigBis || d.gueltigBis >= tag) && tageSeit(d.quelle.stand, tag) <= FRISCH_TAGE;

/** Was /deals zeigt: laufend, beim Anbieter belegt, höchster Betrag zuerst. */
export const laufendeDeals = (tag: string = heute(), liste: Deal[] = deals): Deal[] =>
  liste.filter((d) => laeuft(d, tag)).sort((a, b) => b.betrag! - a.betrag!);

/** Text fürs Schild: "bis zu 200 € Bonus", "20 € in BTC", "120 € Bonus". */
export const schildText = (d: Deal) =>
  d.schild ?? `${d.bisZu ? "bis zu " : ""}${d.betrag!.toLocaleString("de-DE")} € Bonus`;

/** Höchster belegter Bonus unter den genannten Anbietern. Abgelaufene Deals zählen nicht. */
export const hoechsterBonus = (anbieterIds: Set<string>, heute: string, liste: Deal[] = deals): number =>
  liste
    .filter((d) => laeuft(d, heute))
    .filter((d) => d.anbieterIds?.some((id) => anbieterIds.has(id)))
    .reduce((max, d) => Math.max(max, d.betrag!), 0);


/** Der laufende, belegte Deal eines Anbieters, sonst null. Gibt es mehrere, gewinnt der höchste Betrag. */
export const dealFuer = (anbieterId: string, liste: Deal[] = deals, tag: string = heute()): Deal | null =>
  liste
    .filter((d) => laeuft(d, tag) && d.anbieterIds?.includes(anbieterId))
    .sort((a, b) => b.betrag! - a.betrag!)[0] ?? null;
