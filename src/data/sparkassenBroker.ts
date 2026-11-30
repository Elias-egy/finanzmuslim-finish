/**
 * Daten der Seite /sparkassen-broker: „Meine Nummer 1: Sparkassen Broker“, darunter Smartbroker+ als Nummer 2.
 * Elias, 30.11.2026 (DM2, Vault raw/2026-11-30-elias-dm2-02-antworten-runde1-und-unterseiten.md): „Kannst du da auch
 * eine kleine Unterseite machen? Meine Nummer eins Sparkassen Broker und dann zeigst du halt alles das. … Und vielleicht
 * dann noch eine Nummer zwei irgendwie in die Unterseite packen. Es soll wie die Hauptseite aussehen“; „kleinere Beträge
 * ist Sparkassen Broker der beste … diese Seite schicken mit warum Sparkassen Broker die Eins ist. Und dann darunter
 * Smart Broker.“ Die Seite wird in DMs verschickt statt des ganzen Depot-Vergleichs.
 *
 * Kein Wert steht hier von Hand. Jede Zahl kommt aus dem Depot-Vergleich (`anzeige/depot.ts`, Belege in
 * `brokerVergleich.ts`), der Satz zu den Zinsen aus `zinsHinweise.ts` (derselbe Satz wie in den Produktdetails des
 * Vergleichs), die Anlagen aus der Halal-Anlagen-Datenbank (`anlagenMitLink`). „mind.“ bleibt stehen, wo der Vergleich
 * es zeigt. Bewusst nicht genannt, weil im Vergleich ohne Beleg: dass der S Broker keinen Kredit ab Start einräumt.
 */
import { depotAnzeige } from "@/data/anzeige/depot";
import { anlagenMitLink } from "@/data/brokerStart";
import { kostenKurz } from "@/data/kostenKurz";
import { zinsHinweis } from "@/data/zinsHinweise";
import { DEPOT_FINANZ_MAX } from "@/data/brokerVergleich";
import { noteWort, noteZahl } from "@/components/vergleich/vergleichTypen";
import { werteAus } from "@/lib/vergleichAssistent";

/** Reihenfolge und Noten genau wie im Depot-Vergleich (dieselbe Rechnung wie depotTop3.ts). */
const ERGEBNIS = werteAus(depotAnzeige, "depot", DEPOT_FINANZ_MAX, { wuensche: [], gewichte: [] });

export const SB_PFAD = "/sparkassen-broker";

/** Kennungen der Stellen (`src/lib/attribution.ts`): Knopf oben, Knopf nach den Gründen, Nummer 2, Knopf am Schluss. */
export const SB_SRC = {
  kopf: "sbkopf",
  warum: "sbwarum",
  nr2: "sbnr2",
  ende: "sbende",
} as const;

export type Merkmal = { titel: string; wert: string };

export type DepotSeite = {
  id: string;
  /** Partnerlink-Kurzname, geöffnet über `/out/<kurzname>` wie im Depot-Vergleich (`partnerLinks.ts`). */
  out: string;
  name: string;
  domain: string;
  /** Satz aus den Produktdetails des Depot-Vergleichs: was du für null Zinsen tun musst. */
  zinsen: string;
  halal: Merkmal[];
  kosten: Merkmal[];
  alltag: Merkmal[];
  anlagen: { name: string; slug: string }[];
  /** Für die Kurzzeilen: Sparplan ab, Order. */
  sparplanAb: string;
  order: string;
  /** Platz im Depot-Vergleich, Note als Zahl (für die Sterne) und als Text wie im Vergleich. */
  platz: number;
  noteWert: number | null;
  note: string;
};

const eur = (s: string) => s.replace(/(\d)\s?€/g, "$1 €");

const LAENDER: Record<string, string> = { DE: "Deutschland", "Europa (ex-DE)": "Europa", USA: "USA" };

const seite = (id: string, out: string): DepotSeite => {
  const a = depotAnzeige.find((x) => x.id === id);
  if (!a) throw new Error(`Depot fehlt im Vergleich: ${id}`);
  const w = a.werte as Record<string, unknown>;
  const text = (k: string) => String(w[k] ?? "");
  const zinsen = zinsHinweis("depot", a);
  const noteWert = ERGEBNIS.passt.find((t) => t.anbieter.id === id)?.note?.gesamt ?? null;
  if (w.zinsfreiAbStart !== "gut" || !zinsen) throw new Error(`Ohne Beleg „ohne Zinsen“: ${id}`);
  const sparplanAb = eur(text("sparrate").match(/^([\d.,]+\s?€)/)?.[1] ?? "");
  const order = eur(kostenKurz(id, "orderkosten") ?? text("orderkosten"));
  const sparKosten = eur(text("etfSparplanKosten"));
  const aktienSpar = eur(text("aktienSparplanKosten"));
  const handel = text("handelsplaetze")
    .split(", ")
    .map((h) => LAENDER[h])
    .filter(Boolean)
    .join(", ");
  return {
    id,
    out,
    name: a.name,
    domain: a.domain ?? "",
    zinsen,
    halal: [
      { titel: "Islamic ETFs und Fonds", wert: text("halalEtfsFonds") },
      { titel: "Sukuk", wert: text("halalSukuk") },
      { titel: "Gold und Silber", wert: text("halalEdelmetalle") },
    ],
    kosten: [
      { titel: "Depotgebühr", wert: eur(text("depotgebuehr")) },
      {
        titel: "Sparplan",
        wert: `ab ${sparplanAb}, ${sparKosten === aktienSpar ? `${sparKosten} je Rate` : `ETF ${sparKosten}, Aktie ${aktienSpar} je Rate`}`,
      },
      { titel: "Kosten pro Order", wert: order },
    ],
    alltag: [
      ...(w.kapest === true ? [{ titel: "Steuer", wert: "wird für dich abgeführt" }] : []),
      ...(handel ? [{ titel: "Handeln in", wert: handel }] : []),
      { titel: "Service", wert: text("kundenservice") },
      { titel: "App", wert: `iPhone ${text("appIos")}, Android ${text("appAndroid")}` },
    ],
    anlagen: anlagenMitLink(id),
    sparplanAb,
    order,
    platz: ERGEBNIS.passt.findIndex((t) => t.anbieter.id === id) + 1,
    noteWert,
    note: `${noteWort(noteWert)} (${noteZahl(noteWert)})`,
  };
};

/**
 * Platz und Note nach dem Dezember-Update, schon jetzt gesetzt (Elias, DM2 30.11.2026: „Pack schon mal die Bewertung nach
 * dem Update … als hätten wir die Seite geupdatet. … Sparkasse auf 1“). Quelle: Rechnung nach Elias' Kriterien VG4-03,
 * Artefakt https://claude.ai/code/artifact/982fab93-64fd-4bca-9962-a977c226815f Version 5 (~/rebrand/vg4-artefakt/index.html,
 * Tabelle „Die Reihenfolge nach deinen neuen Kriterien“, 24.11.2026): 1 S Broker 4,5, 4 Smartbroker+ 4,4. Elias nannte 4,8;
 * belegt ist 4,5. Laufzettel vg4-sbroker-dezember-dach-mitnehmen.md Schritt 4 (vor VG4-03) hatte 4,55.
 * Nach dem Release kommen Platz und Note wieder aus dem Vergleich: DEZEMBER entfernen.
 */
export const DEZEMBER = {
  "s-broker-direkt-depot": { platz: 1, noteWert: 4.5 },
  "smartbroker-plus-depot": { platz: 4, noteWert: 4.4 },
} as const;

const mitDezember = (d: DepotSeite): DepotSeite => {
  const dez = DEZEMBER[d.id as keyof typeof DEZEMBER];
  return dez ? { ...d, platz: dez.platz, noteWert: dez.noteWert, note: `${noteWort(dez.noteWert)} (${noteZahl(dez.noteWert)})` } : d;
};

export const NR1 = mitDezember(seite("s-broker-direkt-depot", "s-broker"));
export const NR2 = mitDezember(seite("smartbroker-plus-depot", "smartbroker"));
export const DEPOTS_IM_VERGLEICH = depotAnzeige.length;

/** Vier Punkte mit Haken im Kopf, nur aus den Werten oben. */
export const NR1_KURZ = [
  "Ohne Zinsen nutzbar",
  `${NR1.halal[0].wert} Islamic ETFs und Fonds, ${NR1.halal[2].wert} Gold und Silber`,
  `Depot ${NR1.kosten[0].wert}, Sparplan ab ${NR1.sparplanAb} ohne Kosten`,
  `Eine Order kostet ${NR1.order}`,
];

/**
 * Drei Schritte. Die alte Brücke /dein-investmentstart/s-broker hat keine Schritte; Schritt 1 und 3 stehen wortgleich im
 * Depot-Vergleich unter „So eröffnest du dein Depot“ (Schritt 2 und 4), Schritt 2 ist der Zins-Satz des S Broker von oben.
 */
export const NR1_SCHRITTE: { titel: string; text: string }[] = [
  { titel: "Antrag ausfüllen", text: "Fülle den Antrag aus und bestätige deinen Ausweis per Video oder online." },
  { titel: "Ohne Zinsen bleiben", text: NR1.zinsen },
  { titel: "Sparplan einrichten", text: "Überweise Geld auf dein Verrechnungskonto und richte deinen Sparplan ein." },
];

/** Link wie im Broker-Freebie: Partnerweg des Vergleichs plus Kennung der Stelle. */
export const sbLink = (out: string, src: string) => `/out/${out}?src=${src}`;
