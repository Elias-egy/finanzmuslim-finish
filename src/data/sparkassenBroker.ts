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

export const SB_PFAD = "/sparkassen-broker";

/** Kennungen der Stellen (`src/lib/attribution.ts`): Knopf oben, Knopf nach den Gründen, Nummer 2, Link zum Vergleich. */
export const SB_SRC = {
  kopf: "sbkopf",
  warum: "sbwarum",
  nr2: "sbnr2",
  vergleich: "sballe",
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
};

const eur = (s: string) => s.replace(/(\d)\s?€/g, "$1 €");

const LAENDER: Record<string, string> = { DE: "Deutschland", "Europa (ex-DE)": "Europa", USA: "USA" };

const seite = (id: string, out: string): DepotSeite => {
  const a = depotAnzeige.find((x) => x.id === id);
  if (!a) throw new Error(`Depot fehlt im Vergleich: ${id}`);
  const w = a.werte as Record<string, unknown>;
  const text = (k: string) => String(w[k] ?? "");
  const zinsen = zinsHinweis("depot", a);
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
  };
};

export const NR1 = seite("s-broker-direkt-depot", "s-broker");
export const NR2 = seite("smartbroker-plus-depot", "smartbroker");
export const DEPOTS_IM_VERGLEICH = depotAnzeige.length;

/** Link wie im Broker-Freebie: Partnerweg des Vergleichs plus Kennung der Stelle. */
export const sbLink = (out: string, src: string) => `/out/${out}?src=${src}`;
