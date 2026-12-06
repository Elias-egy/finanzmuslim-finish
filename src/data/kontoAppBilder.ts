import type { AppBild } from "@/data/depotAppBilder";

/**
 * App-Bilder je Bank unter „Konten im Test“ im Girokonto- und Geschäftskonto-Vergleich, wie die zwei Bilder je Broker im
 * Depot-Vergleich (`depotAppBilder.ts`). Elias VG22-04 (02.12.2026): beim Girokonto „gucken ob da noch Screenshots reinbekommst“,
 * beim Geschäftskonto „Hier auch die Screenshots“. Offizielle App-Store-Bilder über die Apple-Schnittstelle
 * (itunes.apple.com/lookup, screenshotUrls, `/1080x0w.webp`), Dateien in public/vergleich/konto-app/, Herkunft in docs/LOGOS.md.
 * Keine Bilder mit Kreditkarte, Zinsen, Cashback-Zins oder Personen. Fehlt ein Haus (Grenke: keine App im Store), steht nichts.
 */
const bild = (haus: string, n: number, alt: string, text: string, hoehe: number): AppBild => ({
  src: `/vergleich/konto-app/${haus}-${n}.webp`,
  alt,
  text,
  breite: 1080,
  hoehe,
});

export const KONTO_APP_BILDER: Record<string, AppBild[]> = {
  norisbank: [
    // SEO112 (Prüfer A M14): Bild 1 entfernt: Alt-Text sagte Visa Debitkarte, das Bild zeigt „Mastercard (Kreditkarte)“ und eine SparCard mit 9.500 €. Datei bleibt liegen.
    bild("norisbank", 2, "norisbank App: Überweisung mit Echtzeitüberweisung", "Überweisen in der App", 1920),
  ],
  bbbank: [
    bild("bbbank", 1, "BBBank-Banking App: Schnellzugriff auf Karten, Aufträge und Apple Pay", "Schnellzugriff in der App", 1920),
    bild("bbbank", 2, "BBBank-Banking App: Karte für Apple Pay aktivieren", "Apple Pay einrichten", 1920),
  ],
  consorsbank: [
    bild("consorsbank", 1, "Consorsbank App: Girokonto mit Umsätzen", "Girokonto mit Umsätzen", 2337),
    bild("consorsbank", 2, "Consorsbank App: Rechnung per Foto überweisen", "Überweisen per Foto", 2337),
  ],
  accountable: [
    bild("accountable", 1, "Accountable App: kostenloses Geschäftskonto mit deutscher IBAN und Steuerkonto", "Geschäftskonto mit Steuerkonto", 2341),
    bild("accountable", 2, "Accountable App: E-Rechnung erstellen", "E-Rechnung in der App", 2341),
  ],
  vivid: [
    bild("vivid", 1, "Vivid Business App: physische und virtuelle Karten", "Karten im eigenen Design", 2341),
    bild("vivid", 2, "Vivid Business App: Zahlungen mit Rechnungseingang und Überweisungen", "Zahlungen in der App", 2341),
  ],
  n26: [
    bild("n26", 1, "N26 App: Hauptkonto und Gemeinschaftskonto", "Konten in der App", 2341),
    bild("n26", 2, "N26 App: Sicherheit mit Face ID und virtuellen Karten", "Sicherheit in der App", 2341),
  ],
  /** VG22-05 (Elias 02.12.2026: „Pack mal KT-Bank rein … auch mit den Screenshots“): App der KT Bank (Id 1345993618), gilt für alle Konten der Bank. */
  "kt-bank": [
    bild("kt-bank", 1, "KT Bank Mobile Banking App: alle Konten auf einem Blick", "Alle Konten auf einem Blick", 1920),
    bild("kt-bank", 2, "KT Bank Mobile Banking App: Anmeldung mit Face ID", "Anmeldung mit Face ID", 1920),
  ],
  holvi: [
    bild("holvi", 1, "Holvi App: Geschäftskonto mit IBAN, Startseite", "Startseite des Geschäftskontos", 1920),
    bild("holvi", 2, "Holvi App: Beleg einer Buchung zuordnen", "Buchhaltung in der App", 1920),
  ],
};
