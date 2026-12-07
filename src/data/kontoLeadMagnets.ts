/**
 * YT13 (06.12.2026): die zwei Lead Magnets der YouTube-Videos der Agentur ScaleRetain (Skripte vom 05.12.2026, Abschnitt
 * „Lead Magnet“): der Girokonto Guide zu „54 Girokonten verglichen“ (Skript nennt ihn „Bankkonto Guide“, seit GK1 heißt er überall
 * Girokonto Guide) und der Halal Girokonto Check zu „Dein Girokonto ist wahrscheinlich nicht halal (5 Fehler)“.
 * Eine Stelle für Namen, Adressen und PDF-Dateien, damit Seite, Danke-Seite, Mail und Test nie auseinanderlaufen.
 */
export type KontoLeadId = "girokonto-guide" | "girokonto-check";

export const KONTO_LEAD = {
  "girokonto-guide": {
    id: "girokonto-guide" as const,
    name: "Girokonto Guide",
    seite: "/girokonto-guide",
    /** MailerLite-Gruppe laut Skript 1 („YouTube Bankkonto Guide“, seit GK1 mit Girokonto). */
    gruppe: "YouTube Girokonto Guide",
    /** PDF unter public/guides/, wie die anderen Guide-PDFs. */
    pdf: "/guides/finanzmuslim-girokonto-guide.pdf",
    // YT14 (07.12.2026): 7 Seiten, clean nach Rob Hoffmans Checkliste (Skill finanzmuslim-checkliste), ohne Trade Republic.
    seiten: 7,
    pdfZeile: "7 Seiten. Meine Top 3 mit Bedingungen und Bonus und je Bank der Link für deinen Kontowechsel.",
  },
  "girokonto-check": {
    id: "girokonto-check" as const,
    name: "Halal Girokonto Check",
    seite: "/girokonto-check",
    gruppe: "YouTube Girokonto Check",
    pdf: "/guides/finanzmuslim-halal-girokonto-check.pdf",
    seiten: 8,
    pdfZeile: "8 Seiten. Fünf Fragen zum Abhaken, je Frage eine Beispiel-Ansicht fürs Handy, eine fertige Nachricht an deine Bank und die Zinsen zusammengerechnet.",
  },
} as const;
