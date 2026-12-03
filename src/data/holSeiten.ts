/**
 * Zwischenseiten je Freebie unter /hol/<wort> (VG24-02, Elias 03.12.2026): „Aber es gibt zwei verschiedene, ne? Entweder kommt man
 * direkt über ManyChat auf die fertige Seite oder einfach nur eine Zwischenseite, die man gar nicht sieht, wenn man über Instagram
 * kommt, sondern die ich dann über YouTube einbauen werde. Um die Freebies zu bekommen, wie beim Guide.“
 *
 * Je ManyChat-Wort eine Seite: „<Name> holen“, Vorname und E-Mail wie auf /guide (dieselbe `OptinKarte`, derselbe Make-Weg
 * 7640717), danach öffnet sich das Freebie sofort. Nirgends verlinkt, noindex, nicht in der Sitemap. Die fertigen Seiten, auf die
 * ManyChat zeigt, bleiben unverändert; der Guide hat seine Zwischenseite schon (/guide).
 *
 * `ziel` steht von Hand, damit diese Datei die großen Listendaten nicht mitlädt; `holSeiten.test.ts` hält jeden Pfad gleich mit
 * den Schlüsseln der Freebies (`PLAN_SCHLUESSEL`, `GOLD_SCHLUESSEL`, …) und mit den Routen.
 *
 * `kennung` geht als `freebie` an Make. Make 7640717 kennt seit 27.09.2026 nur guide, halal-anlagen, vertrags-ampel, rizq,
 * top-100-halal-aktien, gold-check und auto-abo-check (Filter „Bekanntes Freebie“, Sicherung ~/rebrand/make-sicherung/). Für die
 * übrigen Kennungen verwirft Make die Anfrage still, bis Filter und Gruppe ergänzt sind (`mailWeg: false`). Der Leser bekommt das
 * Freebie trotzdem, weil sich die Seite nach dem Absenden sofort öffnet.
 */
export type HolSeite = {
  /** Das ManyChat-Wort, zugleich die Adresse /hol/<wort>. */
  wort: string;
  /** Name des Freebies, wie ManyChat ihn nennt. */
  name: string;
  /** Überschrift der Seite. */
  titel: string;
  /** Ein Satz, was drin ist. */
  satz: string;
  /** Beschriftung des Knopfs: „<Name> holen“. */
  knopf: string;
  /** Die fertige Seite, die sich nach dem Absenden öffnet (dieselbe wie in der ManyChat-DM). */
  ziel: string;
  /** Wert für `freebie` an Make. */
  kennung: string;
  /** Kennt Make 7640717 die Kennung (Gruppe in MailerLite, Mail mit Link)? */
  mailWeg: boolean;
};

export const holSeiten: HolSeite[] = [
  {
    wort: "aktie",
    name: "Aktien-Liste",
    titel: "Hol dir die Liste mit 100 bekannten Halal-Aktien",
    satz: "Sieh alle 100 Titel mit Prüfergebnis, von Apple bis Nike, mit Stand und Fundstelle.",
    knopf: "Aktien-Liste holen",
    ziel: "/vorlagen/top-100-halal-aktien/voll-8mq4",
    kennung: "top-100-halal-aktien",
    mailWeg: true,
  },
  {
    wort: "liste",
    name: "Halal-Investment-Liste",
    titel: "Hol dir die Halal-Investment-Liste",
    satz: "Jede Anlage im Depot mit dem Stand ihrer Prüfung und den Depots, in denen du sie kaufst.",
    knopf: "Liste holen",
    ziel: "/vorlagen/halal-anlagen/voll-3tz9",
    kennung: "halal-anlagen",
    mailWeg: true,
  },
  {
    wort: "vertrag",
    name: "Halal Vertrags-Check",
    titel: "Hol dir den Halal Vertrags‑Check",
    satz: "Sieh auf einen Blick, welcher Vertrag grün, gelb oder rot ist, und die Bedingung dahinter.",
    knopf: "Vertrags-Check holen",
    ziel: "/vorlagen/vertrags-ampel/voll-6kd2",
    kennung: "vertrags-ampel",
    mailWeg: true,
  },
  {
    wort: "gold",
    name: "Gold-Plan",
    titel: "Hol dir den Gold-Plan",
    satz: "Sieh, wie du als Muslim Gold online kaufst: die zwei Regeln und wo es Gold-ETCs mit Zertifikat gibt.",
    knopf: "Gold-Plan holen",
    ziel: "/dein-gold/gold-4hq7",
    kennung: "gold-plan",
    mailWeg: false,
  },
  {
    wort: "plan",
    name: "Portfolio-Plan",
    titel: "Hol dir den Portfolio-Plan",
    satz: "Sieh dein Portfolio als Muslim in drei Schritten, mit einem Beispiel für 100, 300 oder 500 € im Monat.",
    knopf: "Portfolio-Plan holen",
    ziel: "/dein-plan/invest-5rk8",
    kennung: "portfolio-plan",
    mailWeg: false,
  },
  {
    wort: "etf",
    name: "ETF-Plan",
    titel: "Hol dir den ETF-Plan",
    satz: "Sieh, wie ein Islamic ETF Banken und Haram-Geschäfte aussortiert, welche es gibt und welche Broker sie führen.",
    knopf: "ETF-Plan holen",
    ziel: "/dein-etf/etf-8wn3",
    kennung: "etf-plan",
    mailWeg: false,
  },
  {
    wort: "sukuk",
    name: "Sukuk-Plan",
    titel: "Hol dir den Sukuk-Plan",
    satz: "Sieh, warum ein Sukuk kein Kredit ist, welche Sukuk-Fonds es gibt und welche Broker alle führen.",
    knopf: "Sukuk-Plan holen",
    ziel: "/dein-sukuk/sukuk-6tm2",
    kennung: "sukuk-plan",
    mailWeg: false,
  },
  {
    wort: "broker",
    name: "Broker-Vergleich",
    titel: "Hol dir meine Top 3 Broker",
    satz: "Aus über 30 Brokern verglichen: meine Top 3, alle ohne Zinsen auf dein Guthaben.",
    knopf: "Broker-Vergleich holen",
    ziel: "/vorlagen/broker-vergleich",
    kennung: "broker-vergleich",
    mailWeg: false,
  },
  {
    wort: "free",
    name: "Boykottfreie Aktien",
    titel: "Hol dir die Liste: halal und boykottfrei",
    satz: "Halal geprüfte Aktien, die auf keiner der geprüften Boykott-Listen stehen.",
    knopf: "Boykottfreie Aktien holen",
    ziel: "/vorlagen/boykottfreie-aktien/voll-5bk2",
    kennung: "boykottfreie-aktien",
    mailWeg: false,
  },
  {
    wort: "konto",
    name: "Girokonto-Vergleich",
    titel: "Hol dir meine Top 3 Girokonten",
    satz: "Meine Top 3 Girokonten ohne Zinsen, mit Kosten und Bargeld im Vergleich.",
    knopf: "Girokonto-Vergleich holen",
    ziel: "/vorlagen/girokonto-bonus",
    kennung: "girokonto-bonus",
    mailWeg: false,
  },
  {
    wort: "amin",
    name: "Duas für Rizq",
    titel: "Hol dir alle 14 Duas für Rizq",
    satz: "Lies jedes Bittgebet mit Arabisch, Übersetzung und Fundstelle.",
    knopf: "Duas holen",
    ziel: "/vorlagen/rizq/voll-9pw5",
    kennung: "rizq",
    mailWeg: true,
  },
  {
    wort: "boykott",
    name: "Boykott-Liste",
    titel: "Hol dir die Boykott-Liste",
    satz: "Sieh, welche Firmen aus deinem Alltag auf der Boykott-Liste stehen, mit Marken, Grund und Alternativen beim Anlegen.",
    knopf: "Boykott-Liste holen",
    ziel: "/deine-boykottliste/bk-7m4q",
    kennung: "boykott-liste",
    mailWeg: false,
  },
  {
    wort: "business",
    name: "Geschäftskonto-Vergleich",
    titel: "Hol dir meine Top 3 Geschäftskonten",
    satz: "Meine Top 3 Geschäftskonten, alle ohne Zinsen auf dein Guthaben, mit Kosten und Karte im Vergleich.",
    knopf: "Geschäftskonto-Vergleich holen",
    ziel: "/vorlagen/geschaeftskonto-vergleich",
    kennung: "geschaeftskonto-vergleich",
    mailWeg: false,
  },
];

export const HOL_PFAD = (wort: string) => `/hol/${wort}`;

export const holSeite = (wort?: string) => holSeiten.find((s) => s.wort === wort);

/** Alle Zwischenseiten, die als Datei existieren müssen, aber nicht in den Index gehören. */
export const holAdressen = (): string[] => holSeiten.map((s) => HOL_PFAD(s.wort));
