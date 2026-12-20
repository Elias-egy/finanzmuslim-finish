/**
 * GG1 (20.12.2026): der Girokonto Guide, Lead Magnet des YouTube-Videos „54 Girokonten verglichen“ (Skript der Agentur ScaleRetain,
 * Abschnitt „Lead Magnet“; dort „Bankkonto Guide“, seit GK1 heißt er überall Girokonto Guide).
 * Eine Stelle für Namen, Adresse und PDF-Datei, damit Seite, Danke-Seite, Mail und Test nie auseinanderlaufen.
 */
export const KONTO_LEAD = {
  "girokonto-guide": {
    id: "girokonto-guide" as const,
    name: "Girokonto Guide",
    seite: "/girokonto-guide",
    /** MailerLite-Gruppe laut Skript 1 („YouTube Bankkonto Guide“, seit GK1 mit Girokonto). */
    gruppe: "YouTube Girokonto Guide",
    /** PDF unter public/guides/, wie die anderen Guide-PDFs. */
    pdf: "/guides/finanzmuslim-girokonto-guide.pdf",
    seiten: 7,
    pdfZeile: "7 Seiten. Meine Top 3 mit Bedingungen und Bonus und je Bank der Link für deinen Kontowechsel.",
  },
} as const;
