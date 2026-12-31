import { BONUS_KONTEN } from "@/data/girokontoBonus";
import { NORIS_EIGNUNG } from "@/data/norisEignung";

/**
 * Abhakliste „Girokonto fertig eröffnen“ (Entwurf a4, 31.12.2026). Belege je Zeile:
 * - Ausweis, Meldeadresse, nicht selbstständig: `norisEignung.ts` (norisbank.de, 29.12.2026).
 * - Steuer-ID und Kontowechsel-Service: GiroRatgeber.tsx („Die Steuer-ID fragt die Bank im Antrag ab.“, § 20 ZKG), allgemein, nicht eigens für die norisbank.
 * - Tagesgeld-Angebot oben, Knopf „Girokonto eröffnen“: `giroKnopfHinweis.ts` (Landeseite des Partnerlinks, 19.11.2026).
 * - Video-Ident oder Post-Ident, Tagesgeld leer lassen: `girokontoBonus.ts`.
 * Die Schritte sind nicht am echten Antrag nachgegangen.
 */
export type FertigZeile = { id: string; text: string; hinweis?: string };
export type FertigGruppe = { nr: string; titel: string; zeilen: FertigZeile[] };

const norisbank = BONUS_KONTEN[0];

export const FERTIG_TITEL = "Girokonto fertig eröffnen";
export const FERTIG_SATZ = `Bei der ${norisbank.name}, ${NORIS_EIGNUNG.titel.replace(/^F/, "f")}.`;

/** Der Knopf zur Bank steht nach dieser Gruppe: erst bereitlegen und lesen, was gleich kommt, dann hin. */
export const FERTIG_KNOPF_NACH = "02";

export const FERTIG_GRUPPEN: FertigGruppe[] = [
  {
    nr: "01",
    titel: "Bereitlegen",
    zeilen: [
      { id: "ausweis", text: "Personalausweis oder Reisepass" },
      { id: "adresse", text: "Meldeadresse in Deutschland" },
      { id: "steuer-id", text: "Steuer-ID", hinweis: "Die Bank fragt sie im Antrag ab." },
    ],
  },
  {
    nr: "02",
    titel: "Eröffnen",
    zeilen: [
      { id: "tagesgeld-angebot", text: "Tagesgeld-Angebot oben auf der Seite ignorieren" },
      { id: "knopf", text: "Auf „Girokonto eröffnen“ tippen" },
      { id: "ident", text: `Per ${norisbank.ident} ausweisen` },
    ],
  },
  {
    nr: "03",
    titel: "Danach",
    zeilen: [
      { id: "tagesgeld-leer", text: "Tagesgeld leer lassen" },
      { id: "wechsel", text: "Zum Umziehen den Kontowechsel-Service nutzen", hinweis: "Er meldet Arbeitgeber, Lastschriften und Daueraufträge um." },
    ],
  },
];
