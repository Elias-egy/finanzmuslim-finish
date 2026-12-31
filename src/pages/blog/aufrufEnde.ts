import { NORIS_EIGNUNG, NORIS_EIGNUNG_SATZ } from "@/data/norisEignung";
import { depotAnzahl, depotReihe } from "@/data/depotRatgeber";
import { giroAnzahl, giroReihe } from "./bankDaten";
import { kontofuehrungGratis } from "@/data/giroRatgeber";
import { TOP3_ZIEL, TOP3_ZIEL_KONTO } from "@/config/top3Ziel";
import { vornDepot } from "@/data/antwortZuerst";
import { NORIS_BEWERTUNGEN, NORIS_LEGITIMATION } from "@/data/norisbankBewertungen";
import type { RohAnbieter } from "@/data/vergleichHelfer";

/**
 * Aufruf rechts (Karte) und am Ende (Schluss) für Beiträge ohne passenden Vergleich (SEO116, 08.12.2026, Elias SEO116-04: „rechts immer so irgendwie Bau Vermögen als
 * Muslim auf. Oder … Finde das perfekte zinsfreie Girokonto … Weniger Call to Actions, aber mindestens eine am Ende“). Beide führen auf dasselbe Ziel: Platz 1 des
 * Depot- oder des Girokonto-Vergleichs. Name, Logo, Link, Platz und Zahl der Anbieter kommen aus den Daten (`depotReihe`, `giroReihe`), nie von Hand, damit der Aufruf
 * der Rangfolge folgt, wenn sie sich ändert. Hat Platz 1 keinen Partnerlink, führt der Knopf auf den Vergleich (kein Partnerweg, kein Stern).
 */

type Anbieter = { id: string; name: string; domain?: string; link?: string };

const ende = (a: Anbieter, vergleich: string, titel: string, grund?: string) => {
  const mitLink = Boolean(a.link);
  return {
    anbieter: a,
    logo: { id: a.id, name: a.name, domain: a.domain },
    aufruf: {
      titel,
      knopfText: "Ich möchte starten",
      ziel: mitLink ? (a.link as string) : vergleich,
      partner: mitLink,
      grund,
    },
  };
};

/**
 * Warum Platz 1 Platz 1 ist (Elias SEO118-09, 09.12.2026: „Norisbank sehr gute Bewertung … zehn Minuten … so auch alle Blogs“; der Aufruf direkt zu Platz 1 kommt nur nach
 * der Erklärung). Steht im Schluss über dem Knopf. Nur Belegtes aus den Daten: Zinsen und Dispo aus den Anbieter-Belegen, Kontoführung aus kontopreise.ts, App-Bewertung
 * und Legitimation nur, solange die Norisbank Platz 1 ist (Belege in norisbankBewertungen.ts). „Beliebtestes Girokonto bei finanzmuslim-Lesern“ ist nicht belegt.
 */
const giroEinsGrundTeile = (a: (typeof giroReihe)[number]) =>
  [a.werte.zinsfreiAbStart === "gut" ? "keine Zinsen" : "", a.werte.keinDispoAbStart === "gut" ? "kein Dispo" : "", kontofuehrungGratis(a) ? "für jeden kostenlos" : ""].filter(Boolean);
export const PLATZ_EINS_GRUND_GIRO = (() => {
  const a = giroReihe[0];
  const teile = giroEinsGrundTeile(a);
  const erster = teile.length > 0 ? `In meinem Vergleich für Muslime: ${teile.join(", ")}.` : `Platz 1 in meinem Vergleich für Muslime.`;
  const noris = a.id === "norisbank-top-girokonto"
    ? ` Die App hat im App Store ${NORIS_BEWERTUNGEN.appStore.note} von 5 Sternen aus ${NORIS_BEWERTUNGEN.appStore.anzahl} Bewertungen, und per Video bist du in rund ${NORIS_LEGITIMATION.minuten} Minuten legitimiert. ${NORIS_EIGNUNG_SATZ}`
    : "";
  return `${erster}${noris}`;
})();

/** Depot: „In meinem Vergleich für Muslime: keine Zinsen aufs Guthaben, … Halal-ETFs und Fonds und … je Order.“ aus `vornDepot` (dieselben Felder wie die Antwort auf /vergleich/depot). */
export const PLATZ_EINS_GRUND_DEPOT = `In meinem Vergleich für Muslime: ${vornDepot(depotReihe[0] as unknown as RohAnbieter).replace(/^Vorn liegt [^:]*: /, "")}`;

/** Zum Depot-Vergleich: Elias' Wort „Bau dein Vermögen halal auf“, dazu Platz 1 und die Zahl der Depots aus den Daten. */
export const DEPOT_ENDE = ende(depotReihe[0], "/vergleich/depot", `Bau dein Vermögen halal auf: mein Platz 1 unter ${depotAnzahl} Depots`, PLATZ_EINS_GRUND_DEPOT);

/** Zum Girokonto-Vergleich: Elias' Wort „Finde dein zinsfreies Girokonto“, dazu Platz 1 und die Zahl der Girokonten aus den Daten. */
export const GIRO_ENDE = ende(giroReihe[0], "/vergleich/girokonto", `Finde dein zinsfreies Girokonto: mein Platz 1 unter ${giroAnzahl} Girokonten`, PLATZ_EINS_GRUND_GIRO);

/**
 * Top 3 statt Platz 1 (Elias SEO118-09: „bei Themen, die ein bisschen entfernter sind … entdecke meine Top 3 zinsfreien Girokonten für Muslime … nur so ein Call to Action in
 * der Mitte, der direkt zur Nummer 1 führt. Das ist kein guter Call to Action“). Der Block im Text nach der Brücke und die Karte rechts tragen denselben Satz und führen
 * auf die Top-3-Seite. Logos: die ersten drei der Rangfolge aus den Daten.
 */
export const GIRO_TOP3_TITEL = "Entdecke meine Top 3 zinsfreien Girokonten für Muslime";
export const DEPOT_TOP3_TITEL = "Entdecke meine Top 3 Depots ohne Zinsen für Muslime";
const logo3 = (r: Anbieter[]) => r.slice(0, 3).map(({ id, name, domain }) => ({ id, name, domain }));
export const GIRO_TOP3_AUFRUF = {
  form: "top3" as const,
  titel: GIRO_TOP3_TITEL,
  knopfText: "Zu meiner Top 3",
  ziel: TOP3_ZIEL_KONTO,
  logos: logo3(giroReihe),
  stelle: "text-bruecke",
};
export const DEPOT_TOP3_AUFRUF = {
  form: "top3" as const,
  titel: DEPOT_TOP3_TITEL,
  knopfText: "Zu meiner Top 3",
  ziel: TOP3_ZIEL,
  logos: logo3(depotReihe),
  stelle: "text-bruecke",
};
/** Karte rechts: derselbe Satz wie der Top-3-Block im Text. */
export const GIRO_TOP3_RECHTS = { titel: GIRO_TOP3_TITEL, knopfText: "Zu meiner Top 3", ziel: TOP3_ZIEL_KONTO };
export const DEPOT_TOP3_RECHTS = { titel: DEPOT_TOP3_TITEL, knopfText: "Zu meiner Top 3", ziel: TOP3_ZIEL };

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
  satz: giroEinsTeile.length > 0 ? `${giroEinsTeile.join(", ").replace(/^./, (b) => b.toUpperCase())}.${giroEins.id === "norisbank-top-girokonto" ? ` ${NORIS_EIGNUNG.titel}.` : ""}` : undefined,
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
  /** „zinsfreien Girokonten“ im Top-3-Satz trägt nur, solange die ersten drei keine Guthabenzinsen zahlen (Belege in den Daten) */
  giroTop3Zinsfrei: giroReihe.slice(0, 3).every((a) => a.werte.zinsfreiAbStart === "gut"),
  /** „Depots ohne Zinsen“ im Top-3-Satz trägt nur, solange die ersten drei Depots zinsfrei nutzbar sind (Beleg in den Daten) */
  depotTop3Zinsfrei: depotReihe.slice(0, 3).every((a) => (a as unknown as RohAnbieter).werte.zinsfreiAbStart === "gut"),
};
