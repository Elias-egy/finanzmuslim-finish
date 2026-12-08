import { depotAnzahl, depotReihe } from "@/data/depotRatgeber";
import { giroAnzahl, giroReihe } from "./bankDaten";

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

/** Aussagen, die im Aufruf fest stehen und nur gelten, solange die Daten sie tragen (Tests der Beiträge). */
export const ENDE_DATEN_AUSSAGEN = {
  /** Platz 1 des Depot-Vergleichs hat einen Partnerlink (sonst führt der Knopf auf den Vergleich) */
  depotPlatzEinsMitLink: Boolean(depotReihe[0]?.link),
  /** Platz 1 der Girokonten hat einen Partnerlink */
  giroPlatzEinsMitLink: Boolean(giroReihe[0]?.link),
  /** „zinsfreies Girokonto“ im Titel trägt nur, solange Platz 1 der Girokonten Zinsen aufs Guthaben ausschließt (Beleg vom Anbieter in den Daten) */
  giroPlatzEinsZinsfrei: giroReihe[0]?.werte?.zinsfreiAbStart === "gut",
};
