/**
 * Karte der deutschen Partnerlinks, die ein Besucher aus Österreich nie anklicken soll (VG21, 01.12.2026, Plan Schritt 2).
 * Jeder Eintrag ist ein Kurzname unter `/out/<kurzname>`, wie ihn die deutschen Vergleiche und Freebie-Kästen verlinken, mit
 * der Seite, auf die ein Besucher aus Österreich stattdessen kommt: der Vergleich seines Landes (`/vergleich/<kategorie>`).
 *
 * Bewusst klein und ohne Import der Datendateien, damit die Weiche im Hauptpaket nichts kostet. `nurDeutschland.test.ts`
 * hält die Karte gegen die deutschen Listen (Depot, Girokonto, Krypto, Edelmetalle, ETF-Sparplan, `BONUS_KONTEN`,
 * `BROKER_KARTEN`): Fehlt dort ein Kurzname, schlägt der Test an.
 *
 * Ein Kurzname in mehreren Listen gehört zur ersten in der Reihenfolge Depot, Girokonto, Krypto. Nicht in der Karte:
 * Steuersoftware, Halal-Aktien-App (zoya), Geschäftskonto, Hardware-Wallets; dort gibt es keine Länderliste, Österreicher
 * sehen sie wie Deutsche. Kurznamen mit `-at` oder `-ch` am Ende sind schon Länderlinks und stehen nie hier.
 */
export type NurDeutschlandZiel = "depot" | "girokonto" | "krypto";

export const NUR_DEUTSCHLAND: Readonly<Record<string, NurDeutschlandZiel>> = {
  // Depot, Edelmetalle und ETF-Sparplan (dieselben Anbieter, Ziel ist der Depot-Vergleich).
  "comdirect-depot": "depot",
  "comdirect-pure-depot": "depot",
  "commerzbank-direktdepot": "depot",
  "consorsbank-depot": "depot",
  "dkb-depot": "depot",
  "finanzen-net-zero": "depot",
  finvesto: "depot",
  flatex: "depot",
  "joe-broker": "depot",
  justtrade: "depot",
  "maxblue-depot": "depot",
  "s-broker": "depot",
  scalable: "depot",
  smartbroker: "depot",
  "traders-place": "depot",
  // Girokonto.
  "1822direkt-girokonto": "girokonto",
  bbbank: "girokonto",
  "bbbank-bettersmart": "girokonto",
  bunq: "girokonto",
  "comdirect-girokonto": "girokonto",
  "commerzbank-girokonto": "girokonto",
  "consorsbank-girokonto": "girokonto",
  "deutsche-bank-aktivkonto": "girokonto",
  "dkb-girokonto": "girokonto",
  n26: "girokonto",
  norisbank: "girokonto",
  postbank: "girokonto",
  umweltbank: "girokonto",
  wise: "girokonto",
  // Krypto.
  "finanzen-net-zero-krypto": "krypto",
  finst: "krypto",
  "flatex-krypto": "krypto",
  "justtrade-krypto": "krypto",
  kraken: "krypto",
  "scalable-krypto": "krypto",
  "smartbroker-krypto": "krypto",
  "traders-place-krypto": "krypto",
};

/**
 * Seiten, auf denen die Karte nie gilt: Das Geschäftskonto hat keine Länderliste (Elias, VG20: Österreicher sehen
 * Deutschland wie heute), und `bunq` steht dort mit demselben Kurznamen wie im Privatkonto-Vergleich.
 */
export const OHNE_WEICHE_PFADE: readonly string[] = ["/vergleich/geschaeftskonto", "/check/geschaeftskonto"];
