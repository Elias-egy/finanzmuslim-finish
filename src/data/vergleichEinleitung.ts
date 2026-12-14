/**
 * Die Einleitungen der fünf deutschen Vergleiche als ganze Sätze (Elias' Wortlaut; bei Girokonto, Depot und Edelmetalle ist der Methode-Satz am Komma in zwei Sätze geteilt, damit „Ich habe … verglichen.“ mit dem Satz „Vorn liegt …“ den ersten Absatz bildet: erst Methode, dann Ergebnis), damit `einleitungAbsaetze` (antwortZuerst.ts) sie
 * auf zwei Absätze verteilen kann und der Test dieselben Sätze für die ersten sechs jeder Rangfolge durchrechnet (SEO107 Nacharbeit, 05-system Regel 5:
 * erster Absatz unter 300 Zeichen). Die Zahlen kommen aus den Daten wie vorher in den Seiten.
 */
import { girokontoAnzeige } from "./anzeige/girokonto";
import { GIRO_ZEILEN } from "./girokontoVergleich";
import { depotAnzeige } from "./anzeige/depot";
import { DEPOT_ZEILEN } from "./brokerVergleich";
import { geschaeftskontoAnzeige } from "./anzeige/geschaeftskonto";
import { edelmetallAnzeige } from "./anzeige/edelmetall";
import { etfSparplanDepots } from "./abgeleiteteVergleiche";

export const einleitungGirokonto = (): string[] => [
  "Über dein Girokonto kommt das Gehalt und geht die Miete.",
  `Ich habe ${girokontoAnzeige.length} Konten nach ${GIRO_ZEILEN.length - 1} Kriterien verglichen.`,
  "Dabei zählt vor allem, was in normalen Vergleichen fehlt: ob dein Geld ab Start ohne Zinsen liegt, ob dir kein Dispo eingeräumt wird und ob die Karte ohne Kreditrahmen kommt.",
];

export const einleitungDepot = (): string[] => [
  "Ein Depot verwahrt deine Aktien und ETFs, ohne Depot geht beim Vermögensaufbau nichts.",
  `Ich habe ${depotAnzeige.length} Depots nach ${DEPOT_ZEILEN.length - 1} Kriterien verglichen.`,
  "Dabei zählt vor allem, was in normalen Vergleichen fehlt: ob dein Geld dort ohne Zinsen liegt und welche Halal-ETFs, Sukuk und Edelmetalle du kaufen kannst.",
];

export const einleitungGeschaeftskonto = (): string[] => [
  `Ich habe ${geschaeftskontoAnzeige.length} Geschäftskonten von ${new Set(geschaeftskontoAnzeige.map((a) => a.haus ?? a.id)).size} Anbietern für Selbstständige und Gründer verglichen.`,
  "Dabei habe ich darauf geachtet, dass dein Geld ohne Guthabenzins liegt, dir kein Dispo eingeräumt wird und die Karte ohne Kredit kommt.",
];

export const einleitungEdelmetalle = (): string[] => [
  "Gold und Silber kaufst du im Depot als Wertpapier, hinter jedem Anteil liegen Barren im Tresor.",
  `Ich habe ${edelmetallAnzeige.length} Depots verglichen.`,
  "Dabei zählt vor allem, ob dein Geld dort ohne Zinsen liegt und welche Gold- und Silberpapiere mit Shariah-Zertifikat du kaufen kannst.",
];

export const einleitungEtfSparplan = (): string[] => [
  "Jeden Monat ein fester Betrag, automatisch angelegt: So bauen die meisten ihr Vermögen auf.",
  `Ich habe ${etfSparplanDepots.length} Depots verglichen, in denen der ETF-Sparplan nichts kostet, du Halal-ETFs kaufen kannst und dein Geld ohne Zinsen liegt.`,
];
