import { geschaeftskontoAnzeige } from "@/data/anzeige/geschaeftskonto";
import { GESCHAEFT_FINANZ_MAX } from "@/data/finanzMax";
import { zinsHinweis } from "@/data/zinsHinweise";
import { noteWort, noteZahl } from "@/components/vergleich/vergleichTypen";
import { werteAus } from "@/lib/vergleichAssistent";

/**
 * /vivid: „Warum Vivid meine Nummer 1 ist“ (LGA-04, Elias 22.12.2026, Vault
 * raw/2026-12-22-elias-lga-04-feedback-antworten-je-thema.md): „Mein Nummer eins ist das Vivid-Konto, nicht das N26. Und
 * dann halt warum Vivid meine Nummer eins ist, das kannst du auch bauen einmal … Und dann unten zwei Links zu Vivid. Und
 * dann halt Vivid für GmbH … und dann hier zum Link oder Vivid für Freelancer. Und dann halt für wen das ist. Und dann da zum
 * Link. Das ist eine Unterseite … mit warum Vivid meine Nummer eins ist, aber dann mit den zwei Links.“ Die Seite geht in
 * DMs raus, Form und Look wie /norisbank (src/data/norisbankNummerEins.ts).
 *
 * Alles kommt aus dem Geschäftskonto-Vergleich (geschaeftskontoAnzeige, Belege im Feld quellen, Sitzung DR31 bis DR35):
 * Rangfolge (Vivid vorn), Kosten, Rechtsformen (`fuerWen`), Merkmale, Partnerlinks `vivid-business` und `vivid-freelance`
 * (src/data/partnerLinks.ts, DR33). Nichts davon ist hier doppelt gebaut. Je Zeile nennt `beleg`, woher sie kommt.
 *
 * Bewusst nicht auf der Seite:
 * - Das Zinskonto, auf das Vivids Landeseite hinweist: nicht beworben, nur der Satz aus zinsHinweise.ts am Knopf.
 * - Höhere Tarife (Basic, Pro, Prime, Enterprise): Die Seite zeigt je Rechtsform den Start-Tarif ohne Grundgebühr.
 * - Kein Halal-Urteil über Vivid als Firma: nur „ohne Zinsen nutzbar“ und „kein Dispo ab Start“ nach den Daten des Vergleichs.
 */

export const GMBH_ID = "vivid-business-free-start";
export const FREELANCE_ID = "vivid-freelance-standard";

/** Partnerlink-Kurznamen für /out/<kurzname> (src/data/partnerLinks.ts). */
export const GMBH_OUT = "vivid-business";
export const FREELANCE_OUT = "vivid-freelance";

/** Stellen der vier Knöpfe für die SubID (src/lib/attribution.ts VALID_SRC), höchstens zwölf Zeichen, klein. */
export const VIVID_SRC = {
  gmbhOben: "lgavgmbh1",
  freeOben: "lgavfree1",
  gmbhEnde: "lgavgmbh2",
  freeEnde: "lgavfree2",
} as const;

export const vividKnopf = (art: "gmbh" | "free", stelle: "oben" | "ende") =>
  `/out/${art === "gmbh" ? GMBH_OUT : FREELANCE_OUT}?src=${VIVID_SRC[`${art === "gmbh" ? "gmbh" : "free"}${stelle === "oben" ? "Oben" : "Ende"}` as keyof typeof VIVID_SRC]}`;

const ergebnis = werteAus(geschaeftskontoAnzeige, "geschaeftskonto", GESCHAEFT_FINANZ_MAX, { wuensche: [], gewichte: [] });
const platzVon = (id: string) => ergebnis.passt.findIndex((t) => t.anbieter.id === id) + 1;
const trefferVon = (id: string) => ergebnis.passt.find((t) => t.anbieter.id === id);

const gmbh = trefferVon(GMBH_ID);
const free = trefferVon(FREELANCE_ID);

/** Platz des besten Vivid-Tarifs im Geschäftskonto-Vergleich, so wie die Vergleichsseite sortiert. Der Test hält fest, dass es Platz 1 ist. */
export const VIVID_PLATZ = Math.min(
  ...ergebnis.passt.map((t, i) => (t.anbieter.haus === "vivid" ? i + 1 : Infinity)),
);
export const KONTEN_IM_VERGLEICH = geschaeftskontoAnzeige.length;
/** Note des besten Vivid-Tarifs für die Sterne wie im Vergleich. */
const besteNote = Math.max(...[gmbh, free].map((t) => t?.note?.gesamt ?? -Infinity));
export const VIVID_NOTE_WERT = Number.isFinite(besteNote) ? besteNote : null;
export const VIVID_NOTE = `${noteWort(VIVID_NOTE_WERT)} (${noteZahl(VIVID_NOTE_WERT)})`;

export const GMBH_PLATZ = platzVon(GMBH_ID);
export const FREELANCE_PLATZ = platzVon(FREELANCE_ID);

/** Werte genau wie im Vergleich, damit Seite und Vergleich nie auseinanderlaufen. */
export const gmbhWerte = (gmbh?.anbieter.werte ?? {}) as Record<string, unknown>;
export const freeWerte = (free?.anbieter.werte ?? {}) as Record<string, unknown>;

/** Der Satz zum Zinskonto, am Knopf: aus zinsHinweise.ts, nur wenn der Vergleich Vivid grün führt. */
export const VIVID_ZINSSATZ = gmbh ? zinsHinweis("geschaeftskonto", gmbh.anbieter) : undefined;

const VERGLEICH = "https://finanzmuslim.com/vergleich/geschaeftskonto";

/** Rechtsformen aus den Daten, mit „und“ vor dem letzten Glied (Elias DR35: Aufzählungen mit „und“). */
const aufzaehlung = (liste: string): string => {
  const t = liste.split(", ").filter(Boolean);
  return t.length < 2 ? t.join("") : `${t.slice(0, -1).join(", ")} und ${t[t.length - 1]}`;
};

export type Wahl = {
  art: "gmbh" | "free";
  /** Name auf dem Knopf-Block, wie Elias ihn sagt. */
  titel: string;
  /** Zeile „für wen“ aus den Rechtsformen des Tarifs. */
  fuerWen: string;
  tarif: string;
  kontofuehrung: string;
  beleg: string;
};

export const WAHLEN: Wahl[] = [
  {
    art: "gmbh",
    titel: "Vivid für GmbH und UG",
    fuerWen: `Für ${aufzaehlung(String(gmbhWerte.fuerWen ?? ""))}.`,
    tarif: `Vivid ${gmbh?.anbieter.produkt ?? ""}`,
    kontofuehrung: String(gmbhWerte.kontofuehrung ?? ""),
    beleg: `${VERGLEICH} Vivid Business Free Start, Zeile „Für wen“ und „Kontoführung im Monat“; geschaeftskontoVergleich.ts BUSINESS_FUER`,
  },
  {
    art: "free",
    titel: "Vivid für Freelancer",
    fuerWen: `Für ${aufzaehlung(String(freeWerte.fuerWen ?? ""))}.`,
    tarif: `Vivid ${free?.anbieter.produkt ?? ""}`,
    kontofuehrung: String(freeWerte.kontofuehrung ?? ""),
    beleg: `${VERGLEICH} Vivid Freelance Standard, Zeile „Für wen“ und „Kontoführung im Monat“; geschaeftskontoVergleich.ts FREELANCE_FUER`,
  },
];

export type Zeile = {
  titel: string;
  /** Rechts in der Zeile: ein Betrag, oder null für einen grünen Haken. */
  wert: string | null;
  /** Eine kurze Zeile unter dem Titel, nur wo sie etwas sagt. */
  zusatz?: string;
  beleg: string;
};

export type Gruppe = { titel: string; zeilen: Zeile[] };

/** Die Punkte im ersten Bildschirm. */
export const VIVID_KURZ: string[] = [
  "Ohne Zinsen nutzbar, kein Dispo ab Start",
  "0\u00a0€ Kontoführung im Start-Tarif",
  "Buchungen unbegrenzt kostenlos",
  "Unterkonten unbegrenzt",
];

export const VIVID_GRUPPEN: Gruppe[] = [
  {
    titel: "Ohne Zinsen",
    zeilen: [
      {
        titel: "Keine Zinsen auf dein Guthaben",
        wert: null,
        beleg: `${VERGLEICH} „Ohne Zinsen nutzbar: ja“; Vivid AGB Ziffer 3.10 (Stand 12.06.2025): „Ihr Guthaben auf dem Vivid-Konto berechtigt Sie nicht zu Zinsen.“`,
      },
      {
        titel: "Kein Dispo ab Start",
        wert: null,
        zusatz: "Vivid bietet keinen Dispo an.",
        beleg: `${VERGLEICH} „Kein Dispo ab Start: ja“; Vivid Hilfe-Center Geschäftskunden (26.08.2024): „While Vivid Business does not currently offer an overdraft service …“`,
      },
      {
        titel: "Karte ohne Kredit",
        wert: null,
        zusatz: "Die Visa-Karte bucht direkt vom Konto ab.",
        beleg: `${VERGLEICH} „Karte ohne Kredit: ja“; vivid.money/de-de/business/cards/: „Debitkarten auf Guthabenbasis“`,
      },
    ],
  },
  {
    titel: "Kosten",
    zeilen: [
      {
        titel: "Kontoführung im Start-Tarif",
        wert: "0 €",
        zusatz: "Für GmbH und UG und für Freelancer.",
        beleg: `${VERGLEICH} Vivid Business Free Start und Vivid Freelance Standard: „Kontoführung im Monat: 0 €“ (Vivid Hilfe-Center „What are the different plans available?“, gelesen 16.12.2026)`,
      },
      {
        titel: "Buchungen",
        wert: null,
        zusatz: "Unbegrenzt kostenlos.",
        beleg: `${VERGLEICH} „Buchungen im Monat: Unbegrenzt kostenlos“`,
      },
      { titel: "Debitkarte", wert: "0 €", beleg: `${VERGLEICH} „Debitkarte im Monat: VISA, 0 €“` },
      {
        titel: "Bargeld abheben",
        wert: null,
        zusatz: `GmbH und UG: ${String(gmbhWerte.abheben ?? "")}. Freelancer: ${String(freeWerte.abheben ?? "")}.`,
        beleg: `${VERGLEICH} „Bargeld abheben“; Vivid Hilfe-Center „What fees apply when I withdraw cash from an ATM?“ (08.09.2026, gelesen 16.12.2026)`,
      },
    ],
  },
  {
    titel: "Im Alltag",
    zeilen: [
      {
        titel: "Unterkonten",
        wert: null,
        zusatz: "Unbegrenzt, zum Beispiel für Steuer und Rücklagen.",
        beleg: `${VERGLEICH} „Unterkonten: Unbegrenzt“`,
      },
      { titel: "Apple Pay und Google Pay", wert: null, beleg: `${VERGLEICH} „Apple Pay und Google Pay: Apple Pay, Google Pay“` },
      {
        titel: "Buchhaltung",
        wert: null,
        zusatz: aufzaehlung(
          String(gmbhWerte.buchhaltung ?? "")
            .split(", ")
            .filter((x) => x && x !== "Sonstige" && x !== "eigenes Tool")
            .join(", "),
        ),
        beleg: `${VERGLEICH} „Buchhaltung“; Vivid Hilfe-Center „Wie verbinde ich meine Buchhaltungssoftware über FinTS (HBCI) mit Vivid Business?“ (20.11.2026, gelesen 22.12.2026)`,
      },
    ],
  },
];
