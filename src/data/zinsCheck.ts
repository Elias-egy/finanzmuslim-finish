import { geschaeftStufe, stufe } from "@/lib/rangfolge";
import { depotAnzeige } from "@/data/anzeige/depot";
import { girokontoAnzeige } from "@/data/anzeige/girokonto";
import { geschaeftskontoAnzeige } from "@/data/anzeige/geschaeftskonto";
import { juengsterStand } from "@/lib/juengsterStand";
import { UPDATE_TAG } from "@/data/vergleichUpdate";
import type { RohAnbieter } from "@/data/vergleichHelfer";

/**
 * Der Zins-Check in Zahlen, gezählt aus denselben Listen wie die Vergleichsseiten und mit denselben Stufen wie die Rangfolge
 * (`stufe`, `geschaeftStufe`): Stufe 0 ohne Zinsen nutzbar (belegt aus oder abschaltbar), Stufe 1 offen, Stufe 2 Zinsen gehen nicht aus.
 *
 * SEO117 Runde 2 (Vault data/seo/seo117/messung-runde2.md Abschnitt 5 Punkt 3; ChatGPT-Audit 08.12.2026 zum Zins-Check: „Genau solche Informationen
 * würde ich als KI zitieren“): aus `VergleichMethodik` hierher gezogen, damit Girokonto-, Depot- und Geschäftskonto-Vergleich denselben Block
 * zeigen wie die Methodik. Nie von Hand, eine Stelle.
 */
const zaehle = (liste: readonly RohAnbieter[], stufeVon: (a: RohAnbieter) => number) => {
  const je = [0, 1, 2].map((n) => liste.filter((a) => stufeVon(a) === n).length);
  return { geprueft: liste.length, ohne: je[0], offen: je[1], nichtAus: je[2] };
};

export type ZinsCheckZeile = { name: "Girokonten" | "Depots" | "Geschäftskonten"; geprueft: number; ohne: number; offen: number; nichtAus: number };

export const ZINS_CHECK: ZinsCheckZeile[] = [
  { name: "Girokonten", ...zaehle(girokontoAnzeige, (a) => stufe("girokonto", a)) },
  { name: "Depots", ...zaehle(depotAnzeige, (a) => stufe("depot", a)) },
  { name: "Geschäftskonten", ...zaehle(geschaeftskontoAnzeige, geschaeftStufe) },
];

const datumZahl = (d: string) => Number(d.split(".").reverse().join(""));
/** Datenstand: der Tag des Updates der Vergleichsseiten oder der jüngste Beleg in den drei Listen, was später liegt (wie `seitenStand` in `VergleichsSeite`). */
export const DATENSTAND = [girokontoAnzeige, depotAnzeige, geschaeftskontoAnzeige]
  .map((l) => juengsterStand(l, UPDATE_TAG))
  .reduce((neu, d) => (datumZahl(d) > datumZahl(neu) ? d : neu), UPDATE_TAG);

/** Anteil mit einer Stelle nach dem Komma, „89,5 %“. */
export const zinsCheckProzent = (z: ZinsCheckZeile) => `${(Math.round((z.ohne / z.geprueft) * 1000) / 10).toFixed(1).replace(".", ",")} %`;

/** „51 von 57 Girokonten (89,5 %)“ */
export const zinsCheckAnteil = (z: ZinsCheckZeile) => `${z.ohne} von ${z.geprueft} ${z.name} (${zinsCheckProzent(z)})`;

/** Die Zeile einer Art. */
export const zinsCheckVon = (name: ZinsCheckZeile["name"]) => ZINS_CHECK.find((z) => z.name === name)!;

/**
 * Antwort-Block je Vergleich: Frage als Überschrift, erster Satz mit Zahl und Anteil der eigenen Art, dann die zwei anderen Arten zum Vergleich.
 * Kein Halal-Urteil: „ohne Zinsen nutzbar“ ist das Merkmal des Vergleichs (Spalte „Ohne Zinsen nutzbar“ mit Quelle je Anbieter).
 */
export const zinsCheckAntwort = (name: ZinsCheckZeile["name"]): { frage: string; saetze: string[] } => {
  const z = zinsCheckVon(name);
  const rest = ZINS_CHECK.filter((x) => x.name !== name);
  const offen = z.offen > 0 ? `Bei ${z.offen} schreibt der Anbieter dazu noch nichts Ausdrückliches, das ist kein Urteil.` : "";
  const nichtAus = z.nichtAus > 0 ? `Bei ${z.nichtAus} gehen die Zinsen nicht aus, ${z.nichtAus === 1 ? "es steht" : "sie stehen"} ganz hinten.` : "";
  return {
    frage: `Wie viele ${name} lassen sich ohne Zinsen nutzen?`,
    saetze: [
      `${zinsCheckAnteil(z)} in unserem Vergleich lassen sich ohne Zinsen nutzen.`,
      [offen, nichtAus].filter(Boolean).join(" "),
      `Zum Vergleich: Bei ${rest[0].name} sind es ${rest[0].ohne} von ${rest[0].geprueft} (${zinsCheckProzent(rest[0])}), bei ${rest[1].name} ${rest[1].ohne} von ${rest[1].geprueft} (${zinsCheckProzent(rest[1])}).`,
    ].filter(Boolean),
  };
};
