import { depotAnzahl, depotReihe } from "@/data/depotRatgeber";
import { giroAnzahl, giroReihe } from "./bankDaten";
import { kontofuehrungGratis } from "@/data/giroRatgeber";

/**
 * Aufruf rechts (Karte) und am Ende (Schluss) für Beiträge ohne passenden Vergleich (SEO116, 08.12.2026, Elias SEO116-04: „rechts immer so irgendwie Bau Vermögen als
 * Muslim auf. Oder … Finde das perfekte zinsfreie Girokonto … Weniger Call to Actions, aber mindestens eine am Ende“). Beide führen auf dasselbe Ziel: Platz 1 des
 * Depot- oder des Girokonto-Vergleichs. Name, Logo, Link, Platz und Zahl der Anbieter kommen aus den Daten (`depotReihe`, `giroReihe`), nie von Hand, damit der Aufruf
 * der Rangfolge folgt, wenn sie sich ändert. Hat Platz 1 keinen Partnerlink, führt der Knopf auf den Vergleich (kein Partnerweg, kein Stern).
 */

type Anbieter = { id: string; name: string; domain?: string; link?: string };

const ende = (a: Anbieter, vergleich: string, titel: string) => {
  const mitLink = Boolean(a.link);
  return {
    anbieter: a,
    logo: { id: a.id, name: a.name, domain: a.domain },
    aufruf: {
      titel,
      knopfText: "Ich möchte starten",
      ziel: mitLink ? (a.link as string) : vergleich,
      partner: mitLink,
    },
  };
};

/** Zum Depot-Vergleich: Elias' Wort „Bau dein Vermögen halal auf“, dazu Platz 1 und die Zahl der Depots aus den Daten. */
export const DEPOT_ENDE = ende(depotReihe[0], "/vergleich/depot", `Bau dein Vermögen halal auf: mein Platz 1 unter ${depotAnzahl} Depots`);

/** Zum Girokonto-Vergleich: Elias' Wort „Finde dein zinsfreies Girokonto“, dazu Platz 1 und die Zahl der Girokonten aus den Daten. */
export const GIRO_ENDE = ende(giroReihe[0], "/vergleich/girokonto", `Finde dein zinsfreies Girokonto: mein Platz 1 unter ${giroAnzahl} Girokonten`);

/**
 * Aufruf im Text direkt nach der Brücke zum Girokonto (SEO116-09, 08.12.2026, Elias: „genau dieses Zinsproblem gibt es vor allem auch bei Bankkonten und die wenigsten
 * Muslime wissen, dass sie tagtäglich mit Zinsen arbeiten, obwohl sie es mit einem kurzen Check und 10 Minuten Wechsel schon ändern können“). Beiträge fern vom
 * Abschluss (Zakat, Spenden, Hausfinanzierung …) bauen im Text die Brücke vom Zinsproblem ihres Themas zum eigenen Girokonto; danach steht genau dieser eine Block
 * (Form „eins“), rechts und am Schluss GIRO_ENDE. Der Bank-Name steht nur im Block, nie im Fließtext der Brücke (SEO111-01). Name, Logo, Link, Platz und Zahl aus den Daten;
 * der Satz unter dem Titel nennt nur, was die Daten von Platz 1 tragen (Elias' Wortlaut „Keine Zinsen, kein Dispo, für jeden kostenlos“ wie im Girokonto-Beitrag).
 */
const giroEins = giroReihe[0];
const giroEinsTeile = [
  giroEins.werte.zinsfreiAbStart === "gut" ? "keine Zinsen" : "",
  giroEins.werte.keinDispoAbStart === "gut" ? "kein Dispo" : "",
  kontofuehrungGratis(giroEins) ? "für jeden kostenlos" : "",
].filter(Boolean);
export const GIRO_EINS_AUFRUF = {
  form: "eins" as const,
  titel: `Platz 1 von ${giroAnzahl} Girokonten: ${giroEins.name}`,
  satz: giroEinsTeile.length > 0 ? `${giroEinsTeile.join(", ").replace(/^./, (b) => b.toUpperCase())}.` : undefined,
  knopfText: `Zur ${giroEins.name}`,
  ziel: giroEins.link ?? "/vergleich/girokonto",
  partner: Boolean(giroEins.link),
  logos: [{ id: giroEins.id, name: giroEins.name, domain: giroEins.domain }],
  stelle: "text-bruecke",
};

/** Aussagen, die im Aufruf fest stehen und nur gelten, solange die Daten sie tragen (Tests der Beiträge). */
export const ENDE_DATEN_AUSSAGEN = {
  /** Platz 1 des Depot-Vergleichs hat einen Partnerlink (sonst führt der Knopf auf den Vergleich) */
  depotPlatzEinsMitLink: Boolean(depotReihe[0]?.link),
  /** Platz 1 der Girokonten hat einen Partnerlink */
  giroPlatzEinsMitLink: Boolean(giroReihe[0]?.link),
  /** „zinsfreies Girokonto“ im Titel trägt nur, solange Platz 1 der Girokonten Zinsen aufs Guthaben ausschließt (Beleg vom Anbieter in den Daten) */
  giroPlatzEinsZinsfrei: giroReihe[0]?.werte?.zinsfreiAbStart === "gut",
  /** Der Satz im Block nach der Brücke nennt alle drei Punkte (keine Zinsen, kein Dispo, kostenlos), solange Platz 1 sie trägt */
  giroPlatzEinsDreiPunkte: giroEinsTeile.length === 3,
};
