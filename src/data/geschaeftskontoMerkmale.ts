/**
 * Merkmale je Tarif, die Finanzfluss zusätzlich bewertet (DR32, 21.12.2026, Elias DR29-02: „Lass einfach nach den gleichen Kriterien bewerten wie er“).
 * Quelle: Finanzfluss-Vergleich Geschäftskonto, Seitendaten abgerufen am 21.12.2026. Schlüssel ist die Zeile dort (`Tarif.zeile` in
 * `geschaeftskontoVergleich.ts`). KT Bank steht nicht bei Finanzfluss, ihre Werte stammen von der Bank selbst (`KT_MERKMALE`).
 * null und leere Listen heißen: keine Angabe, 0 Punkte, nichts wird geschätzt. Tagesgeld und Kreditkarte zählen nicht.
 */
export type GeschaeftMerkmale = {
  /** Aufschlag bei Kartenzahlung in Fremdwährung in Prozent. */
  fremdwaehrung: number | null;
  /** Mindestens eine Abhebung im Monat ohne Gebühr. */
  freieAbhebung: boolean;
  /** Nach den freien Abhebungen kostet jede weitere eine Gebühr: Wortlaut für die Zelle, sonst null. */
  gebuehrDanach: string | null;
  /** Apple Pay, Google Pay. */
  mobil: string[];
  /** Zugriffsrechte für Mitarbeiter einstellbar. */
  rechte: boolean;
  /** Zusätzliche kostenlose Nutzer. */
  nutzer: number | "unbegrenzt";
  ident: string[];
  /** Kontowechselservice. */
  wechsel: boolean;
  /** Telefon, E-Mail, Chat, Filiale. */
  service: string[];
  /** App-Bewertung, 0 bis 5. */
  app: number | null;
  /** Länderrating des Landes, dessen Einlagensicherung gilt (S&P). */
  rating: string | null;
};

export const FF_MERKMALE_STAND = "21.12.2026";

/** KT Bank, Belege vom 21.12.2026 (DR31): Kontaktseite (Telefon, E-Mail), Produktseite (Filiale), App Store 3,7 bei 220 Bewertungen, Preisverzeichnis (Debit Mastercard 1,50 %). */
export const KT_MERKMALE: GeschaeftMerkmale = { fremdwaehrung: 1.5, freieAbhebung: true, gebuehrDanach: null, mobil: [], rechte: false, nutzer: 0, ident: [], wechsel: false, service: ["Telefon", "E-Mail", "Filiale"], app: 3.7, rating: "AAA" };

export const FF_MERKMALE: Record<string, GeschaeftMerkmale> = {
  "Accountable Geschäftskonto": { fremdwaehrung: 0, freieAbhebung: false, gebuehrDanach: null, mobil: ["Apple Pay", "Google Pay"], rechte: true, nutzer: 1, ident: ["Video-Ident", "E-Ident"], wechsel: false, service: ["Telefon", "E-Mail", "Chat"], app: 4.6, rating: "A+" },
  "Commerzbank GründerAngebot": { fremdwaehrung: 2.09, freieAbhebung: false, gebuehrDanach: null, mobil: ["Apple Pay", "Google Pay"], rechte: false, nutzer: 0, ident: ["Video-Ident"], wechsel: true, service: ["Telefon", "E-Mail", "Filiale"], app: 4.7, rating: "AAA" },
  "Commerzbank KlassikGeschäftskonto": { fremdwaehrung: 2.09, freieAbhebung: false, gebuehrDanach: null, mobil: ["Apple Pay", "Google Pay"], rechte: false, nutzer: 0, ident: ["Video-Ident"], wechsel: true, service: ["Telefon", "E-Mail", "Filiale"], app: 4.7, rating: "AAA" },
  "Commerzbank PremiumGeschäftskonto": { fremdwaehrung: 2.09, freieAbhebung: false, gebuehrDanach: null, mobil: ["Apple Pay", "Google Pay"], rechte: false, nutzer: 0, ident: ["Video-Ident"], wechsel: true, service: ["Telefon", "E-Mail", "Filiale"], app: 4.7, rating: "AAA" },
  "Commerzbank PremiumGeschäftskonto Plus": { fremdwaehrung: 2.09, freieAbhebung: true, gebuehrDanach: "5 im Monat frei, danach 2,50 €", mobil: ["Apple Pay", "Google Pay"], rechte: false, nutzer: 0, ident: ["Video-Ident"], wechsel: true, service: ["Telefon", "E-Mail", "Filiale"], app: 4.7, rating: "AAA" },
  "DKB-Business": { fremdwaehrung: 2.2, freieAbhebung: true, gebuehrDanach: null, mobil: ["Apple Pay", "Google Pay"], rechte: true, nutzer: 0, ident: ["Video-Ident"], wechsel: false, service: ["Telefon", "E-Mail", "Chat"], app: 4.6, rating: "AAA" },
  "Deutsche Bank Business BasicKonto": { fremdwaehrung: 1, freieAbhebung: true, gebuehrDanach: null, mobil: ["Apple Pay", "Deutsche Bank Mobile-App"], rechte: false, nutzer: 0, ident: ["Post-Ident (in einer Filiale)", "Video-Ident"], wechsel: true, service: ["Telefon", "E-Mail", "Chat", "Filiale"], app: 4.7, rating: "AAA" },
  "Deutsche Bank Business ClassicKonto": { fremdwaehrung: 1, freieAbhebung: true, gebuehrDanach: null, mobil: ["Apple Pay", "Deutsche Bank Mobile-App", "Google Pay"], rechte: false, nutzer: 0, ident: ["Post-Ident (in einer Filiale)", "Video-Ident"], wechsel: true, service: ["Telefon", "E-Mail", "Chat", "Filiale"], app: 4.7, rating: "AAA" },
  "Deutsche Bank Business PremiumKonto": { fremdwaehrung: 1, freieAbhebung: true, gebuehrDanach: null, mobil: ["Apple Pay", "Deutsche Bank Mobile-App"], rechte: false, nutzer: 0, ident: ["Video-Ident", "Post-Ident (in einer Filiale)"], wechsel: true, service: ["Telefon", "E-Mail", "Chat", "Filiale"], app: 4.7, rating: "AAA" },
  "Deutsche Bank Gründerkonto": { fremdwaehrung: 1, freieAbhebung: true, gebuehrDanach: null, mobil: ["Apple Pay", "Google Pay", "Deutsche Bank Mobile-App"], rechte: false, nutzer: 0, ident: ["Post-Ident (in einer Filiale)", "Video-Ident"], wechsel: true, service: ["Telefon", "E-Mail", "Chat", "Filiale"], app: 4.7, rating: "AAA" },
  "EthikBank Geschäftskonto": { fremdwaehrung: 0.025, freieAbhebung: true, gebuehrDanach: null, mobil: ["Apple Pay", "VR Banking App"], rechte: false, nutzer: 0, ident: ["Video-Ident", "Post-Ident (in einer Filiale)", "E-Ident"], wechsel: true, service: ["Telefon", "E-Mail"], app: 4.7, rating: "AAA" },
  "FYRST BASE": { fremdwaehrung: 2.35, freieAbhebung: true, gebuehrDanach: null, mobil: ["Apple Pay", "Google Pay"], rechte: true, nutzer: "unbegrenzt", ident: ["Video-Ident"], wechsel: true, service: ["Telefon", "E-Mail", "Chat"], app: 4.6, rating: "AAA" },
  "Finom Basic": { fremdwaehrung: 0, freieAbhebung: true, gebuehrDanach: "0 % bis 500 €, darüber 1 %", mobil: ["Apple Pay", "Google Pay"], rechte: true, nutzer: 2, ident: ["Video-Ident", "E-Ident"], wechsel: true, service: ["E-Mail", "Chat"], app: 4.6, rating: "-" },
  "Finom Smart": { fremdwaehrung: 0, freieAbhebung: true, gebuehrDanach: "0 €, darüber 3 %", mobil: ["Apple Pay", "Google Pay"], rechte: true, nutzer: 4, ident: ["Video-Ident", "E-Ident"], wechsel: true, service: ["E-Mail", "Chat"], app: 4.6, rating: "-" },
  "Finom Solo": { fremdwaehrung: 3, freieAbhebung: false, gebuehrDanach: null, mobil: ["Apple Pay", "Google Pay"], rechte: false, nutzer: 0, ident: ["Video-Ident", "E-Ident"], wechsel: true, service: ["E-Mail", "Chat"], app: 4.6, rating: "-" },
  "Fyrst Complete (Gründerkonto)": { fremdwaehrung: 2.35, freieAbhebung: true, gebuehrDanach: null, mobil: ["Apple Pay", "Google Pay"], rechte: true, nutzer: "unbegrenzt", ident: ["Video-Ident"], wechsel: true, service: ["Telefon", "E-Mail", "Chat"], app: 4.6, rating: "AAA" },
  "Fyrst Premium": { fremdwaehrung: 2.35, freieAbhebung: true, gebuehrDanach: null, mobil: ["Apple Pay", "Google Pay"], rechte: true, nutzer: "unbegrenzt", ident: ["Video-Ident", "E-Ident"], wechsel: true, service: ["Telefon", "E-Mail", "Chat"], app: 4.6, rating: "AAA" },
  "GLS Geschäftskonto": { fremdwaehrung: 1, freieAbhebung: true, gebuehrDanach: null, mobil: ["Apple Pay", "Google Pay"], rechte: false, nutzer: 0, ident: ["Video-Ident", "Post-Ident (in einer Filiale)"], wechsel: false, service: ["Telefon", "E-Mail", "Filiale"], app: 4.8, rating: "AAA" },
  "Grenke Business": { fremdwaehrung: 1, freieAbhebung: false, gebuehrDanach: null, mobil: ["Apple Pay"], rechte: false, nutzer: 0, ident: ["Video-Ident"], wechsel: false, service: ["Telefon", "E-Mail"], app: 4.7, rating: "AAA" },
  "Grenke Business Premium": { fremdwaehrung: 1, freieAbhebung: false, gebuehrDanach: null, mobil: ["Apple Pay"], rechte: false, nutzer: 0, ident: ["Video-Ident"], wechsel: false, service: ["Telefon", "E-Mail"], app: 4.7, rating: "AAA" },
  "Grenke Business Professional": { fremdwaehrung: 1, freieAbhebung: false, gebuehrDanach: null, mobil: ["Apple Pay"], rechte: false, nutzer: 0, ident: ["Video-Ident"], wechsel: false, service: ["Telefon", "E-Mail"], app: 4.7, rating: "AAA" },
  "HVB BusinessKonto 4You": { fremdwaehrung: 1, freieAbhebung: true, gebuehrDanach: null, mobil: ["Apple Pay", "Google Pay"], rechte: false, nutzer: 0, ident: ["Video-Ident", "E-Ident", "Post-Ident (in einer Filiale)"], wechsel: true, service: ["Telefon", "E-Mail", "Filiale"], app: 4.4, rating: "AAA" },
  "Holvi Business": { fremdwaehrung: 1, freieAbhebung: true, gebuehrDanach: null, mobil: ["Apple Pay", "Google Pay"], rechte: true, nutzer: "unbegrenzt", ident: ["Video-Ident", "E-Ident"], wechsel: true, service: ["Telefon", "Chat"], app: 4.6, rating: "AA+" },
  "Holvi Flex": { fremdwaehrung: 2.5, freieAbhebung: false, gebuehrDanach: null, mobil: ["Apple Pay", "Google Pay"], rechte: true, nutzer: 0, ident: ["Video-Ident", "E-Ident"], wechsel: true, service: ["Telefon", "Chat"], app: 4.6, rating: "AA+" },
  "Holvi Lite": { fremdwaehrung: 2, freieAbhebung: false, gebuehrDanach: null, mobil: ["Apple Pay", "Google Pay"], rechte: true, nutzer: "unbegrenzt", ident: ["Video-Ident", "E-Ident"], wechsel: true, service: ["Telefon", "Chat"], app: 4.6, rating: "AA+" },
  "Holvi Pro": { fremdwaehrung: 1, freieAbhebung: false, gebuehrDanach: null, mobil: ["Apple Pay", "Google Pay"], rechte: true, nutzer: "unbegrenzt", ident: ["Video-Ident", "E-Ident"], wechsel: true, service: ["Telefon", "Chat"], app: 4.6, rating: "AA+" },
  "ING Geschäftskonto Tarif L": { fremdwaehrung: 2.2, freieAbhebung: true, gebuehrDanach: "3 im Monat frei, danach 2 €", mobil: ["Apple Pay", "Google Pay"], rechte: false, nutzer: 0, ident: ["Video-Ident", "Post-Ident (in einer Filiale)", "E-Ident"], wechsel: true, service: ["Telefon", "E-Mail", "Chat"], app: 4.5, rating: "AAA" },
  "ING Geschäftskonto Tarif M": { fremdwaehrung: 2.2, freieAbhebung: true, gebuehrDanach: "3 im Monat frei, danach 2 €", mobil: ["Apple Pay", "Google Pay"], rechte: false, nutzer: 0, ident: ["Video-Ident", "Post-Ident (in einer Filiale)", "E-Ident"], wechsel: true, service: ["Telefon", "E-Mail", "Chat"], app: 4.5, rating: "AAA" },
  "ING Geschäftskonto Tarif S": { fremdwaehrung: 2.2, freieAbhebung: true, gebuehrDanach: "3 im Monat frei, danach 2 €", mobil: ["Apple Pay", "Google Pay"], rechte: false, nutzer: 0, ident: ["Video-Ident", "E-Ident", "Post-Ident (in einer Filiale)"], wechsel: true, service: ["Telefon", "E-Mail", "Chat"], app: 4.5, rating: "AAA" },
  "Kontist Free": { fremdwaehrung: 2, freieAbhebung: false, gebuehrDanach: null, mobil: ["Apple Pay", "Google Pay"], rechte: false, nutzer: 0, ident: ["Video-Ident"], wechsel: true, service: ["E-Mail", "Chat"], app: 4.6, rating: "AAA" },
  "Kontist Plus": { fremdwaehrung: 1.5, freieAbhebung: true, gebuehrDanach: null, mobil: ["Apple Pay", "Google Pay"], rechte: false, nutzer: 0, ident: ["Video-Ident"], wechsel: true, service: ["Telefon", "E-Mail", "Chat"], app: 4.6, rating: "AAA" },
  "Kontist Start": { fremdwaehrung: 1.75, freieAbhebung: true, gebuehrDanach: null, mobil: ["Apple Pay", "Google Pay"], rechte: false, nutzer: 0, ident: ["Video-Ident"], wechsel: true, service: ["Telefon", "E-Mail", "Chat"], app: 4.6, rating: "AAA" },
  "Lexware Plus": { fremdwaehrung: 0, freieAbhebung: true, gebuehrDanach: null, mobil: ["Apple Pay", "Google Pay"], rechte: true, nutzer: "unbegrenzt", ident: ["Video-Ident"], wechsel: true, service: ["Telefon", "E-Mail", "Chat"], app: 4.7, rating: "AAA" },
  "Lexware Solo": { fremdwaehrung: 0, freieAbhebung: true, gebuehrDanach: null, mobil: ["Apple Pay", "Google Pay"], rechte: false, nutzer: 0, ident: ["Video-Ident"], wechsel: true, service: ["Telefon", "E-Mail", "Chat"], app: 4.7, rating: "AAA" },
  "N26 Business Go": { fremdwaehrung: 0, freieAbhebung: true, gebuehrDanach: "5 im Monat frei, danach 2 €", mobil: ["Apple Pay", "Google Pay"], rechte: true, nutzer: 10, ident: ["Video-Ident", "E-Ident"], wechsel: true, service: ["Telefon", "E-Mail", "Chat"], app: 4.6, rating: "AAA" },
  "N26 Business Metal": { fremdwaehrung: 0, freieAbhebung: true, gebuehrDanach: "8 im Monat frei, danach 2 €", mobil: ["Apple Pay", "Google Pay"], rechte: true, nutzer: 10, ident: ["Video-Ident", "E-Ident"], wechsel: true, service: ["Telefon", "E-Mail", "Chat"], app: 4.6, rating: "AAA" },
  "N26 Business Smart": { fremdwaehrung: 0, freieAbhebung: true, gebuehrDanach: "3 im Monat frei, danach 2 €", mobil: ["Apple Pay", "Google Pay"], rechte: true, nutzer: 10, ident: ["Video-Ident", "E-Ident"], wechsel: true, service: ["Telefon", "E-Mail", "Chat"], app: 4.6, rating: "AAA" },
  "N26 Business Standard": { fremdwaehrung: 0, freieAbhebung: true, gebuehrDanach: "2 im Monat frei, danach 2 €", mobil: ["Apple Pay", "Google Pay"], rechte: false, nutzer: 0, ident: ["Video-Ident", "E-Ident"], wechsel: true, service: ["E-Mail", "Chat"], app: 4.6, rating: "AAA" },
  "Postbank Business Giro": { fremdwaehrung: 2.35, freieAbhebung: true, gebuehrDanach: null, mobil: ["Apple Pay", "Google Pay"], rechte: false, nutzer: 0, ident: ["Video-Ident", "Post-Ident (in einer Filiale)"], wechsel: true, service: ["Telefon", "E-Mail", "Filiale"], app: 4.6, rating: "AAA" },
  "Postbank Business Giro aktiv": { fremdwaehrung: 2.35, freieAbhebung: true, gebuehrDanach: null, mobil: ["Apple Pay", "Google Pay"], rechte: false, nutzer: 0, ident: ["Video-Ident", "Post-Ident (in einer Filiale)"], wechsel: true, service: ["Telefon", "E-Mail", "Filiale"], app: 4.6, rating: "AAA" },
  "Postbank Business Giro aktiv plus": { fremdwaehrung: 2.35, freieAbhebung: true, gebuehrDanach: null, mobil: ["Apple Pay", "Google Pay"], rechte: false, nutzer: 0, ident: ["Video-Ident", "Post-Ident (in einer Filiale)"], wechsel: true, service: ["Telefon", "E-Mail", "Filiale"], app: 4.6, rating: "AAA" },
  "Postbank Gründerkonto": { fremdwaehrung: 2.35, freieAbhebung: true, gebuehrDanach: null, mobil: ["Apple Pay", "Google Pay"], rechte: false, nutzer: 0, ident: ["Video-Ident", "Post-Ident (in einer Filiale)"], wechsel: true, service: ["Telefon", "E-Mail", "Filiale"], app: 4.6, rating: "AAA" },
  "Qonto Basic": { fremdwaehrung: 2, freieAbhebung: false, gebuehrDanach: null, mobil: [], rechte: true, nutzer: 0, ident: [], wechsel: true, service: ["Telefon", "E-Mail", "Chat"], app: 4.6, rating: "A+" },
  "Qonto Business": { fremdwaehrung: 2, freieAbhebung: false, gebuehrDanach: null, mobil: ["Apple Pay", "Google Pay"], rechte: true, nutzer: "unbegrenzt", ident: ["Video-Ident"], wechsel: true, service: ["Telefon", "E-Mail", "Chat"], app: 4.6, rating: "A+" },
  "Qonto Enterprise": { fremdwaehrung: 2, freieAbhebung: false, gebuehrDanach: null, mobil: ["Apple Pay", "Google Pay"], rechte: true, nutzer: "unbegrenzt", ident: ["Video-Ident"], wechsel: true, service: ["Telefon", "E-Mail", "Chat"], app: 4.6, rating: "A+" },
  "Qonto Essential": { fremdwaehrung: 2, freieAbhebung: false, gebuehrDanach: null, mobil: ["Apple Pay", "Google Pay"], rechte: true, nutzer: "unbegrenzt", ident: ["Video-Ident"], wechsel: true, service: ["Telefon", "E-Mail", "Chat"], app: 4.6, rating: "A+" },
  "Qonto Premium": { fremdwaehrung: 2, freieAbhebung: false, gebuehrDanach: null, mobil: ["Apple Pay", "Google Pay"], rechte: true, nutzer: 1, ident: ["Video-Ident"], wechsel: true, service: ["Telefon", "E-Mail", "Chat"], app: 4.6, rating: "A+" },
  "Qonto Smart": { fremdwaehrung: 2, freieAbhebung: false, gebuehrDanach: null, mobil: ["Apple Pay", "Google Pay"], rechte: true, nutzer: 0, ident: ["Video-Ident"], wechsel: true, service: ["Telefon", "E-Mail", "Chat"], app: 4.6, rating: "A+" },
  "Qonto Starter": { fremdwaehrung: 1.2, freieAbhebung: false, gebuehrDanach: null, mobil: ["Apple Pay", "Google Pay"], rechte: true, nutzer: 0, ident: ["Video-Ident"], wechsel: true, service: ["Telefon", "E-Mail", "Chat"], app: 4.6, rating: "A+" },
  "Revolut Business Basic": { fremdwaehrung: 0, freieAbhebung: false, gebuehrDanach: null, mobil: ["Apple Pay", "Google Pay"], rechte: true, nutzer: "unbegrenzt", ident: [], wechsel: true, service: ["E-Mail", "Chat"], app: 4.9, rating: "A" },
  "Revolut Business Grow": { fremdwaehrung: 0, freieAbhebung: false, gebuehrDanach: null, mobil: ["Apple Pay", "Google Pay"], rechte: true, nutzer: "unbegrenzt", ident: [], wechsel: true, service: ["E-Mail", "Chat"], app: 4.9, rating: "A" },
  "Revolut Business Scale": { fremdwaehrung: 0, freieAbhebung: false, gebuehrDanach: null, mobil: ["Apple Pay", "Google Pay"], rechte: true, nutzer: "unbegrenzt", ident: [], wechsel: true, service: ["E-Mail", "Chat"], app: 4.9, rating: "A" },
  "Targobank Business-Konto Komfort": { fremdwaehrung: 3.85, freieAbhebung: true, gebuehrDanach: null, mobil: ["Apple Pay", "Targobank Bezahl-App 2.0"], rechte: false, nutzer: 0, ident: ["Video-Ident"], wechsel: true, service: ["Telefon", "E-Mail", "Filiale"], app: 4.5, rating: "AAA" },
  "Targobank Business-Konto Plus": { fremdwaehrung: 3.85, freieAbhebung: true, gebuehrDanach: null, mobil: ["Apple Pay", "Targobank Bezahl-App 2.0"], rechte: false, nutzer: 0, ident: ["Video-Ident"], wechsel: true, service: ["Telefon", "E-Mail", "Filiale"], app: 4.5, rating: "AAA" },
  "Targobank Business-Konto Premium": { fremdwaehrung: 3.85, freieAbhebung: true, gebuehrDanach: null, mobil: ["Apple Pay", "Targobank Bezahl-App 2.0"], rechte: false, nutzer: 0, ident: ["Video-Ident"], wechsel: true, service: ["Telefon", "E-Mail", "Filiale"], app: 4.5, rating: "AAA" },
  "Tide Geschäftskonto": { fremdwaehrung: 1, freieAbhebung: false, gebuehrDanach: null, mobil: ["Apple Pay", "Google Pay"], rechte: false, nutzer: 0, ident: ["Video-Ident", "Post-Ident (in einer Filiale)"], wechsel: false, service: ["Telefon", "Chat"], app: 4.1, rating: "AAA" },
  "Tide Smart Plan": { fremdwaehrung: 1, freieAbhebung: false, gebuehrDanach: null, mobil: ["Apple Pay", "Google Pay"], rechte: false, nutzer: 1, ident: ["Video-Ident", "Post-Ident (in einer Filiale)"], wechsel: false, service: ["Telefon", "Chat"], app: 4.1, rating: "AAA" },
  "Vivid Business Basic": { fremdwaehrung: 1, freieAbhebung: true, gebuehrDanach: "0 €, darüber 1 %", mobil: ["Google Pay", "Apple Pay"], rechte: true, nutzer: "unbegrenzt", ident: ["E-Ident"], wechsel: true, service: ["E-Mail", "Chat"], app: 4.6, rating: "A+" },
  "Vivid Business Enterprise": { fremdwaehrung: 1, freieAbhebung: false, gebuehrDanach: null, mobil: ["Google Pay", "Apple Pay"], rechte: true, nutzer: "unbegrenzt", ident: ["E-Ident"], wechsel: true, service: ["Telefon", "E-Mail", "Chat"], app: 4.6, rating: "A+" },
  "Vivid Business Enterprise+": { fremdwaehrung: 1, freieAbhebung: true, gebuehrDanach: "0 %, darüber 1", mobil: ["Apple Pay", "Google Pay"], rechte: true, nutzer: "unbegrenzt", ident: ["E-Ident"], wechsel: true, service: ["Telefon", "E-Mail", "Chat"], app: 4.6, rating: "A+" },
  "Vivid Business Free Start": { fremdwaehrung: 2, freieAbhebung: true, gebuehrDanach: "0 €, darüber 2 %", mobil: ["Apple Pay", "Google Pay"], rechte: true, nutzer: "unbegrenzt", ident: ["E-Ident"], wechsel: true, service: ["E-Mail", "Chat"], app: 4.6, rating: "A+" },
  "Vivid Business Pro": { fremdwaehrung: 1, freieAbhebung: true, gebuehrDanach: "0 %, darüber 1 %", mobil: ["Google Pay", "Apple Pay"], rechte: true, nutzer: "unbegrenzt", ident: ["E-Ident"], wechsel: true, service: ["Telefon", "E-Mail", "Chat"], app: 4.6, rating: "A+" },
  "Vivid Freelance Prime": { fremdwaehrung: 1, freieAbhebung: true, gebuehrDanach: "20 im Monat frei, danach 3 %", mobil: ["Apple Pay", "Google Pay"], rechte: true, nutzer: "unbegrenzt", ident: ["E-Ident"], wechsel: true, service: ["E-Mail", "Chat"], app: 4.6, rating: "A+" },
  "Vivid Freelance Pro": { fremdwaehrung: 1, freieAbhebung: true, gebuehrDanach: "0 €, darüber 3 %", mobil: ["Apple Pay", "Google Pay"], rechte: true, nutzer: "unbegrenzt", ident: ["E-Ident"], wechsel: true, service: ["E-Mail", "Chat"], app: 4.6, rating: "A+" },
  "Vivid Freelance Pro+": { fremdwaehrung: 1, freieAbhebung: true, gebuehrDanach: "0 €, darüber 3", mobil: ["Apple Pay", "Google Pay"], rechte: true, nutzer: "unbegrenzt", ident: ["E-Ident"], wechsel: true, service: ["Chat"], app: 4.6, rating: "A+" },
  "Vivid Freelance Standard": { fremdwaehrung: 0, freieAbhebung: true, gebuehrDanach: "4 im Monat frei, danach 3 %", mobil: ["Apple Pay", "Google Pay"], rechte: true, nutzer: "unbegrenzt", ident: ["E-Ident"], wechsel: true, service: ["E-Mail", "Chat"], app: 4.6, rating: "A+" },
  "Wise Business": { fremdwaehrung: null, freieAbhebung: false, gebuehrDanach: null, mobil: ["Apple Pay", "Google Pay"], rechte: false, nutzer: 1, ident: [], wechsel: false, service: ["E-Mail", "Chat"], app: 4.8, rating: "-" },
  "bunq Core Business": { fremdwaehrung: 0.5, freieAbhebung: false, gebuehrDanach: null, mobil: ["Apple Pay", "Google Pay"], rechte: true, nutzer: 3, ident: ["Video-Ident"], wechsel: true, service: ["Telefon", "E-Mail", "Chat"], app: 4.3, rating: "AAA" },
  "bunq Elite Business": { fremdwaehrung: 0.5, freieAbhebung: true, gebuehrDanach: "6 im Monat frei, danach 0,99 €", mobil: ["Apple Pay", "Google Pay"], rechte: true, nutzer: 3, ident: ["Video-Ident"], wechsel: true, service: ["Telefon", "E-Mail", "Chat"], app: 4.3, rating: "AAA" },
  "bunq Free Business": { fremdwaehrung: 0.5, freieAbhebung: false, gebuehrDanach: null, mobil: ["Apple Pay", "Google Pay"], rechte: false, nutzer: 0, ident: ["Video-Ident"], wechsel: true, service: ["E-Mail", "Chat"], app: 4.3, rating: "AAA" },
  "bunq Pro Business": { fremdwaehrung: 0.5, freieAbhebung: true, gebuehrDanach: "6 im Monat frei, danach 0,99 €", mobil: ["Apple Pay", "Google Pay"], rechte: true, nutzer: 3, ident: ["Video-Ident"], wechsel: true, service: ["Telefon", "E-Mail", "Chat"], app: 4.3, rating: "AAA" },
};
