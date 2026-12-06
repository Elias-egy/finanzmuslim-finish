import type { MotivName } from "@/components/motive";

/**
 * Die Bestseller, die es nur gegen E-Mail gibt (Elias, 27.09.2026, Vault raw
 * 2026-09-26-doomscroll-web/08 und 09). Alles andere bleibt offen.
 *
 * Die offene Seite zeigt einen Ausschnitt. Das Ganze liegt unter einer Adresse mit
 * `schluessel`, wie beim Guide: nicht in der Sitemap, nicht in der Navigation, noindex.
 * Seit 27.09.2026 nachmittags (Vault raw 2026-09-26-doomscroll-web/11) öffnet die Danke-Seite
 * das Freebie sofort, wie bei SKAILE; die erste Mail nach der Bestätigung (B0) bringt den Link
 * noch einmal. Die Schranke ist weich wie beim Guide: Die Schlüssel stehen im JavaScript.
 * Wer den Schlüssel ändert, macht alle verschickten Links ungültig.
 *
 * Die Texte folgen der Sprachregel in CLAUDE.md: Verb zuerst, höchstens zwei Sätze.
 */
export type FreebieId =
  | "guide"
  | "top-100-halal-aktien"
  | "halal-anlagen"
  | "vertrags-ampel"
  | "rizq"
  | "gold-check"
  | "auto-abo-check"
  | "girokonto-guide"
  | "girokonto-check";

export type OptinFreebie = {
  id: FreebieId;
  /** Kurzname, z. B. für den Seitentitel. */
  name: string;
  /** „Du bekommst die Liste …“ (Akkusativ) */
  objekt: string;
  /** „… dann kommt deine Liste“ */
  deinObjekt: string;
  /** Überschrift der Karte, der zweite Teil ist blau. */
  ueberschrift: [string, string];
  /** Ein Satz unter der Überschrift. */
  nutzen: string;
  /** Beschriftung des Knopfs. */
  knopf: string;
  /** Frage an der Schnittkante der Ausschnitt-Seite. */
  frage: string;
  /**
   * Die Seite zum Freebie. Seit VG24-05 (Elias 03.12.2026: „Diese Vorlagen, Slash Vorlagen. Das kann alles weg“) gibt es keine
   * offenen Ausschnitt-Seiten mehr, darum steht hier die Startseite. Die volle Fassung kommt nur über ManyChat oder die Mail
   * (kein Schlüssellink auf der Danke-Seite, danke.test.tsx).
   */
  seite: string;
  schluessel?: string;
  motiv?: MotivName;
  /**
   * YT13 (06.12.2026): wie der Guide eine eigene Anmeldeseite, nur Vorname und E-Mail, danach sofort die Danke-Seite (keine Klickfragen,
   * keine /gratis-Seite). Für die Lead Magnets der YouTube-Videos: Girokonto Guide und Halal Girokonto Check.
   */
  direkt?: boolean;
};

export const optinFreebies: OptinFreebie[] = [
  {
    id: "guide",
    name: "Halal Starter Guide",
    objekt: "den Guide",
    deinObjekt: "dein Guide",
    ueberschrift: ["Dein Halal", "Starter Guide"],
    nutzen: "Erkenne Zinsen im Alltag, wechsle zu einem Konto ohne Zinsen und starte dein erstes Depot.",
    knopf: "Guide schicken",
    frage: "Du willst den Guide?",
    seite: "/guide",
  },
  {
    id: "top-100-halal-aktien",
    name: "100 Halal-Aktien",
    objekt: "die Liste",
    deinObjekt: "deine Liste",
    ueberschrift: ["Hol dir die ganze Liste:", "100 bekannte Aktien"],
    nutzen: "Sieh alle 100 Titel mit Prüfergebnis, von Apple bis Nike, mit Stand und Fundstelle.",
    knopf: "Liste holen",
    frage: "Ist deine Aktie dabei?",
    seite: "/",
    schluessel: "voll-8mq4",
    motiv: "aktienPruefen",
  },
  {
    id: "halal-anlagen",
    name: "Halal-Anlagen",
    objekt: "die Liste",
    deinObjekt: "deine Liste",
    ueberschrift: ["Hol dir alle", "Halal-Anlagen"],
    nutzen: "Finde jede Anlage, die du wirklich kaufen kannst, mit ISIN und Prüfstelle.",
    knopf: "Liste holen",
    frage: "Du willst die ganze Liste?",
    seite: "/",
    schluessel: "voll-3tz9",
    motiv: "liste",
  },
  {
    id: "vertrags-ampel",
    name: "Halal Vertrags-Check",
    objekt: "den Vertrags-Check",
    deinObjekt: "dein Vertrags-Check",
    // Geschützter Bindestrich, damit „Vertrags-Check“ in der Karte nicht umbricht.
    ueberschrift: ["Hol dir den", "Halal Vertrags\u2011Check"],
    nutzen: "Sieh auf einen Blick, welcher Vertrag grün, gelb oder rot ist, und die Bedingung dahinter.",
    knopf: "Vertrags-Check holen",
    frage: "Welche Farbe hat dein Vertrag?",
    seite: "/",
    schluessel: "voll-6kd2",
    motiv: "ampel",
  },
  {
    id: "rizq",
    name: "Duas für Rizq",
    objekt: "die Duas",
    deinObjekt: "deine Duas",
    ueberschrift: ["Hol dir alle", "14 Duas für Rizq"],
    nutzen: "Lies jedes Bittgebet mit Arabisch, Übersetzung und Fundstelle.",
    knopf: "Duas holen",
    frage: "Welche Dua suchst du?",
    seite: "/",
    schluessel: "voll-9pw5",
    motiv: "kompass",
  },
  {
    id: "gold-check",
    name: "Gold-Check",
    objekt: "den Gold-Check",
    deinObjekt: "dein Gold-Check",
    // Geschützter Bindestrich, damit „Gold-Check“ in der Karte nicht umbricht.
    ueberschrift: ["Hol dir den ganzen", "Gold\u2011Check"],
    nutzen: "Prüfe jeden Weg zu Gold, bevor du zahlst: Urteil, Grund und Beispiel.",
    knopf: "Gold-Check holen",
    frage: "Wie kaufst du dein Gold?",
    seite: "/",
    schluessel: "voll-7gc3",
    motiv: "gold",
  },
  {
    id: "auto-abo-check",
    name: "Auto-Abo-Check",
    objekt: "den Auto-Abo-Check",
    deinObjekt: "dein Auto-Abo-Check",
    ueberschrift: ["Hol dir den ganzen", "Auto\u2011Abo\u2011Check"],
    nutzen: "Prüfe jeden Anbieter vor der Unterschrift: Urteil, Wortlaut und Rechenbeispiel.",
    knopf: "Auto-Abo-Check holen",
    frage: "Welches Abo passt zu dir?",
    seite: "/",
    schluessel: "voll-2ak6",
    motiv: "auto",
  },
  // YT13 (06.12.2026, Skripte der Agentur ScaleRetain vom 05.12.2026): zwei Lead Magnets für die YouTube-Videos, je eine nirgends
  // verlinkte Anmeldeseite (noindex) wie /guide. Ab 06.12. heißt es überall „Girokonto“, nie „Bankkonto“ (GK1).
  {
    id: "girokonto-guide",
    name: "Girokonto Guide",
    objekt: "den Girokonto Guide",
    deinObjekt: "dein Girokonto Guide",
    ueberschrift: ["Dein", "Girokonto Guide"],
    nutzen: "Hol dir meine drei besten Girokonten ohne Zinsen mit Bedingungen, Bonus und der Checkliste für deinen Kontowechsel.",
    knopf: "Guide schicken",
    frage: "Du willst den Girokonto Guide?",
    seite: "/girokonto-guide",
    direkt: true,
  },
  {
    id: "girokonto-check",
    name: "Halal Girokonto Check",
    objekt: "den Halal Girokonto Check",
    deinObjekt: "dein Halal Girokonto Check",
    ueberschrift: ["Dein", "Halal Girokonto Check"],
    nutzen: "Geh die fünf häufigsten Fehler durch, finde sie in deiner App und kündige den Dispo mit einer fertigen Nachricht.",
    knopf: "Check schicken",
    frage: "Du willst den Halal Girokonto Check?",
    seite: "/girokonto-check",
    direkt: true,
  },
];

export const optinFreebie = (id?: string) => optinFreebies.find((f) => f.id === id);

/** Eine Vorlage ist gesperrt, wenn sie hier mit Schlüssel steht. */
export const istGesperrt = (slug: string) => optinFreebies.some((f) => f.id === slug && f.schluessel);

/**
 * Adresse der vollen Fassung. Der Guide hat keine (AG4, 23.11.2026: ein Guide, kommt als PDF per Mail); ohne
 * Schlüssel führt der Pfad nirgends hin, `optinAdressen` nimmt ihn deshalb nicht auf.
 */
export const vollPfad = (f: OptinFreebie) => `/vorlagen/${f.id}/${f.schluessel}`;

/**
 * PDF der vollen Fassung unter `/downloads/v/<schluessel>/`, per robots.txt gesperrt und nicht in
 * der Sitemap. Die alten offenen PDF-Adressen bleiben bis zum Launch-Tag stehen (Plan P2), ein
 * statischer Server kann ein PDF nicht umleiten.
 */
export const vollPdfPfad = (f: OptinFreebie, pdfPfad: string) => `/downloads/v/${f.schluessel}/${pdfPfad.split("/").pop()}`;

/** Alle Adressen, die als Datei existieren müssen, aber nicht in den Index gehören. */
export const optinAdressen = (): string[] => [
  // Der Guide hat keine eigene Opt-in-Seite mehr: /gratis/guide leitet auf /guide (weiterleitungen in routen.ts).
  ...optinFreebies.filter((f) => f.id !== "guide" && !f.direkt).map((f) => `/gratis/${f.id}`),
  ...optinFreebies.map((f) => `/danke/${f.id}`),
  ...optinFreebies.filter((f) => f.schluessel).map((f) => vollPfad(f)),
];
