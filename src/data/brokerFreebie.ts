/**
 * Daten der Seite /vorlagen/broker-vergleich (Broker-Freebie zum Kommentar-Wort BROKER, Elias 13.11.2026, BT1; Vault
 * `raw/2026-11-13-elias-bt1-02-cuts-enger-trade-republic-c-tier-broker-freebie.md`): „ähnlich wie bei den Girokonten-Ding.
 * Jetzt will ich die Top 3 aus Smart Broker, Flatex und … Traders Place. Scalable dann auf Platz 4 oder sag Honorable
 * Mention Scalable.“ Muster ist `girokontoBonus.ts` und die Seite GirokontoBonus.
 *
 * Kein Wert steht hier von Hand. Jede Zahl kommt aus dem Depot-Vergleich (`anzeige/depot.ts`, Belege in
 * `brokerVergleich.ts`); der Test hält die Reihenfolge der Rangfolge und die Belege fest. Eine Ausnahme mit eigenem
 * Beleg unten: flatex-Sparplan ab 1 € (der Depot-Vergleich führt noch 25 €).
 *
 * Bewusst nicht genannt: der Traders-Place-Bonus von 60 € (gilt nur mit Zinsen, Elias 07.11.2026: „Traders Place Boni
 * angeben, macht bei uns ja keinen Sinn, weil der nur mit Zinsen ist“), jede andere Prämie, jede Zahl ohne Beleg.
 */
import { depotAnzeige } from "@/data/anzeige/depot";
import { kostenKurz } from "@/data/kostenKurz";

/**
 * Art der Begründungszeile (Elias, GB2-06): `profi` flatex, `start` Smartbroker+, `honorable` Scalable, sonst `weitere`.
 * Der Platz kommt nicht von hier, sondern aus dem Depot-Vergleich (`brokerSeitePlaetze.ts`).
 */
export type BrokerRolle = "start" | "profi" | "weitere" | "honorable";

export type BrokerKarte = {
  /** `id` im Depot-Vergleich. */
  id: string;
  /** Partnerlink-Kurzname, geöffnet über `/out/<kurzname>` (`partnerLinks.ts`). */
  out: string;
  name: string;
  domain: string;
  rolle: BrokerRolle;
  /** Kennung der Stelle (`src/lib/attribution.ts`). */
  src: string;
  etfs: string;
  sukuk: string;
  gold: string;
  depotgebuehr: string;
  order: string;
  sparplanAb: string;
  /** Kosten je Sparplan-Rate auf ETFs aus dem Depot-Vergleich (etfSparplanKosten, Finanzfluss mit Quelle), etwa „0 €“ oder „1,5%“. */
  sparplanKosten: string;
  /** Guthabenzins 0 % laut Anbieter-Beleg im Depot-Vergleich (zinsfreiAbStart „gut“). */
  zinsfrei: boolean;
  /** Seit der flatex-Mail vom 03.12.2026 richtet flatex keinen Kredit mehr automatisch ein, darum für alle Karten false (VG27). */
  kreditAutomatisch: boolean;
};

/** Kennungen der Stellen, höchstens zwölf Zeichen, klein (Scalable nimmt als SubID nichts anderes). */
export const BROKER_SRC = {
  smartbroker: "bvsb",
  sBroker: "bvsbd",
  flatex: "bvfx",
  tradersPlace: "bvtp",
  scalable: "bvsc",
  vergleich: "bvalle",
} as const;

/**
 * Alle Broker, die die Seite kennt. Die Reihenfolge der Seite steht hier nicht: Platz 1 bis 3 liest `brokerSeitePlaetze.ts`
 * aus dem Depot-Vergleich (VG23, Elias SEO99-17); Scalable steht nicht mehr auf der Seite (Elias 03.12.2026), die Karte bleibt für den Check.
 */
const AUFBAU: { id: string; out: string; rolle: BrokerRolle; src: string }[] = [
  { id: "s-broker-direkt-depot", out: "s-broker", rolle: "weitere", src: BROKER_SRC.sBroker },
  { id: "smartbroker-plus-depot", out: "smartbroker", rolle: "start", src: BROKER_SRC.smartbroker },
  { id: "flatex-depot", out: "flatex", rolle: "profi", src: BROKER_SRC.flatex },
  { id: "traders-place-depot", out: "traders-place", rolle: "weitere", src: BROKER_SRC.tradersPlace },
  { id: "scalable-capital-free-broker", out: "scalable", rolle: "honorable", src: BROKER_SRC.scalable },
];

/**
 * Sparplan ab 1 € bei flatex: flatex.de/produkte-handel/produkte/sparplaene, gelesen 07.11.2026: „Ab sofort können Sie
 * Sparpläne bereits ab 1 € Sparrate anlegen – statt bisher 25 €.“ Der Depot-Vergleich führt noch „25€ bis unbegrenzt“
 * (Stand 07.10.2026), gleiche Angabe wie im Aktien-Freebie (`AktienAufruf.tsx`).
 */
export const FLATEX_SPARPLAN = {
  url: "https://www.flatex.de/produkte-handel/produkte/sparplaene/",
  stand: "07.11.2026",
  wortlaut: "„Ab sofort können Sie Sparpläne bereits ab 1 € Sparrate anlegen – statt bisher 25 €.“",
  wert: "1 €",
} as const;

const eur = (s: string) => s.replace(/(\d)\s?€/g, "$1 €");

const werteVon = (id: string) => {
  const a = depotAnzeige.find((x) => x.id === id);
  if (!a) throw new Error(`Depot fehlt im Vergleich: ${id}`);
  return { a, w: a.werte as Record<string, unknown> };
};

const sparplanAb = (id: string, sparrate: string) =>
  id === "flatex-depot" ? eur(FLATEX_SPARPLAN.wert) : eur(sparrate.match(/^([\d.,]+\s?€)/)?.[1] ?? "");

/** Eine Karte aus dem Depot-Vergleich; auch für einen Anbieter, der erst nach diesem Stand auf Platz 1 bis 3 rückt. */
export const baueBrokerKarte = (id: string, out: string, rolle: BrokerRolle, src: string): BrokerKarte => {
  const { a, w } = werteVon(id);
  const text = (k: string) => String(w[k] ?? "");
  return {
    id,
    out,
    name: a.name,
    domain: a.domain ?? "",
    rolle,
    src,
    etfs: text("halalEtfsFonds"),
    sukuk: text("halalSukuk"),
    gold: text("halalEdelmetalle"),
    depotgebuehr: eur(text("depotgebuehr")),
    order: eur(kostenKurz(id, "orderkosten") ?? text("orderkosten")),
    sparplanAb: sparplanAb(id, text("sparrate")),
    sparplanKosten: eur(text("etfSparplanKosten")),
    zinsfrei: w.zinsfreiAbStart === "gut",
    kreditAutomatisch: w.kreditAbStart === "teils",
  };
};

export const BROKER_KARTEN: BrokerKarte[] = AUFBAU.map(({ id, out, rolle, src }) => baueBrokerKarte(id, out, rolle, src));

/** Link wie im Aktien-Freebie: Partnerweg des Vergleichs plus Kennung der Stelle. */
export const brokerLink = (out: string, src: string) => `/out/${out}?src=${src}`;
