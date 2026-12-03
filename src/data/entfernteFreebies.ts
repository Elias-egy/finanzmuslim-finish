/**
 * Freebie-Adressen, die es nicht mehr gibt (VG24-05, Elias 03.12.2026: „Diese Vorlagen, Slash Vorlagen. Das kann alles weg …
 * Vorlagen gibt es, sollten wir gar nicht mehr haben, außer bei auch den Gold Check und so, den habe ich noch nie gesehen …
 * Ich möchte, dass du alle Freebie nimmst, die wir momentan auf Instagram haben“).
 *
 * Es bleiben nur die Seiten, die ManyChat in den Instagram-Abläufen wirklich verschickt (gelesen am 03.12.2026 per getFlowData,
 * Bericht im Vault data/vergleiche-ausbau/vg24/echte-insta-freebies.md). Alles hier leitet auf die Startseite, damit alte Mails
 * und Links nicht im 404 landen. Bewusst ohne Import: App.tsx liest nur diese Liste.
 * Reihenfolge: die volle Fassung vor ihrer offenen Seite, sonst fehlt scripts/prerender.mjs beim Schreiben von
 * <ordner>/index.html der Ordner.
 */
export const ENTFERNTE_FREEBIE_ADRESSEN: string[] = [
  // offene Ausschnitt-Seiten (ManyChat schickt die volle Fassung, nie den Ausschnitt)
  "/vorlagen/top-100-halal-aktien",
  "/vorlagen/halal-anlagen",
  "/vorlagen/vertrags-ampel",
  "/vorlagen/rizq",
  "/vorlagen/boykottfreie-aktien",
  // Vorlagen, die kein Instagram-Ablauf verschickt
  "/vorlagen/aktien-check",
  "/vorlagen/baraka-blocker",
  "/vorlagen/gold-check/voll-7gc3",
  "/vorlagen/gold-check",
  "/vorlagen/auto-abo-check/voll-2ak6",
  "/vorlagen/auto-abo-check",
  // Opt-in und Danke der beiden entfernten Checks
  "/gratis/gold-check",
  "/danke/gold-check",
  "/gratis/auto-abo-check",
  "/danke/auto-abo-check",
];
