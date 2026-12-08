/**
 * SEO116 S1 bis S4 (Elias 08.12.2026, Vault raw/2026-12-08-elias-seo116-08-semrush-tipps-dienstleistung-klar-dach.md:
 * „Dienstleistung, Finanzvergleiche für Muslime, also sozusagen ganz klar definieren, was wir anbieten“; Deutschland jetzt, ein wenig Österreich).
 * Semrush (Prompt Tracking, Reiter Sources): „Service Provider sites get most citations. Clear service descriptions …“.
 *
 * Ein Satz, der überall gleich sagt, was finanzmuslim anbietet: Startseite, Meta, /vergleiche, Organization-Schema, llms.txt und die
 * Österreich-Fassung. Reine Funktionen ohne React, damit Seite, Schema und Test dieselbe Quelle lesen.
 */
import { landAusPfad, ohneLandPraefix, type Land } from "@/lib/land";

/** Deutschland (und Standard, solange die Schweiz keinen fertigen Vergleich hat). */
export const DIENST_SATZ =
  "finanzmuslim ist ein Vergleichsportal für Muslime: Wir vergleichen Girokonten, Depots, Geschäftskonten, Gold und Krypto-Börsen danach, ob sie sich ohne Zinsen nutzen lassen.";

/**
 * Österreich: es gibt dort Vergleiche für Girokonten, Depots, Gold und Krypto-Börsen (und den ETF-Sparplan), aber kein Geschäftskonto
 * (`LAND_VERGLEICHE` in src/data/land/typen.ts), darum steht es im Satz nicht.
 */
export const DIENST_SATZ_AT =
  "finanzmuslim ist ein Vergleichsportal für Muslime in Österreich: Wir vergleichen Girokonten, Depots, Gold und Krypto-Börsen danach, ob sie sich ohne Zinsen nutzen lassen.";

/** Der Satz je Land. Die Schweiz hat noch keinen fertigen Vergleich und bekommt den allgemeinen Satz. */
export const dienstSatz = (land: Land): string => (land === "at" ? DIENST_SATZ_AT : DIENST_SATZ);

/**
 * Meta-Beschreibung der Startseite und der Übersicht: derselbe Satz, auf unter 160 Zeichen gekürzt (Google kürzt längere Beschreibungen mit „…“),
 * der Anfang bleibt wortgleich.
 */
export const DIENST_META =
  "finanzmuslim ist ein Vergleichsportal für Muslime: Wir vergleichen Girokonten, Depots, Geschäftskonten, Gold und Krypto-Börsen auf Zinsen und Halal-Merkmale.";
export const DIENST_META_AT =
  "finanzmuslim ist ein Vergleichsportal für Muslime in Österreich: Wir vergleichen Girokonten, Depots, Gold und Krypto-Börsen auf Zinsen und Halal-Merkmale.";
export const dienstMeta = (land: Land): string => (land === "at" ? DIENST_META_AT : DIENST_META);

/** Meta-Beschreibung von /vergleiche (SEO117 S1): Übersicht aller Vergleiche, eigener Wortlaut, damit sie nicht wortgleich mit der Startseite ist. */
export const VERGLEICHE_META =
  "Alle Vergleiche von finanzmuslim: Girokonto, Depot, ETF-Sparplan, Geschäftskonto, Gold und Krypto, jeweils geprüft auf Zinsen, Halal-Merkmale und Kosten.";
/** /vergleiche in Deutschland: eigene Beschreibung; Österreich und Schweiz behalten ihre. */
export const vergleicheMeta = (land: Land): string => (land === "de" ? VERGLEICHE_META : dienstMeta(land));

/** Welche Länder die Organisation bedient: Deutschland jetzt, Österreich mit den fertigen /at/-Vergleichen. */
export const LAND_NAMEN: Record<Land, string> = { de: "Deutschland", at: "Österreich", ch: "Schweiz" };

/** Die Vergleiche als Dienstleistung: Adresse (ohne Länderpräfix), Name und Art der Leistung für das Service-Schema. */
export const DIENSTE: { pfad: string; name: string; serviceType: string }[] = [
  { pfad: "/vergleich/depot", name: "Halal Depot Vergleich", serviceType: "Vergleich von Depots" },
  { pfad: "/vergleich/girokonto", name: "Halal Girokonto Vergleich", serviceType: "Vergleich von Girokonten" },
  { pfad: "/vergleich/geschaeftskonto", name: "Geschäftskonto Vergleich", serviceType: "Vergleich von Geschäftskonten" },
  { pfad: "/vergleich/edelmetalle", name: "Edelmetalle kaufen im Depot", serviceType: "Vergleich von Depots für Gold und Silber" },
  { pfad: "/vergleich/krypto", name: "Krypto-Börsen Vergleich", serviceType: "Vergleich von Krypto-Börsen" },
  { pfad: "/vergleich/etf-sparplan", name: "ETF Sparplan Vergleich", serviceType: "Vergleich von Depots mit ETF-Sparplan" },
  { pfad: "/vergleich/screening-apps", name: "Halal-Aktien-Apps Vergleich", serviceType: "Vergleich von Halal-Aktien-Apps" },
  { pfad: "/vergleich/steuersoftware", name: "Steuersoftware Vergleich", serviceType: "Vergleich von Steuersoftware" },
];

/** Die Dienstleistung zu einer Vergleichsadresse (auch `/at/…`), sonst `undefined`. */
export const dienstZuPfad = (pfad: string) => DIENSTE.find((d) => d.pfad === ohneLandPraefix(pfad));

/** Land einer Adresse für `areaServed`. */
export const dienstLand = (pfad: string): Land => landAusPfad(pfad);
