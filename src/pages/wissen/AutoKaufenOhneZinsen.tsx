import { useEffect, useMemo, useState, type ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowDown, ChevronDown } from "lucide-react";
import Seo from "@/components/Seo";
import eliasPortrait from "@/assets/elias-autor.webp";
import { ANKER_VERGLEICH } from "@/data/ankertexte";
import {
  AnbieterKasten,
  AutorAufruf,
  BIO,
  Etikett,
  GoogleKasten,
  H2,
  INSTAGRAM,
  Karte,
  KartenReihe,
  KartenTabelle,
  LINKEDIN,
  LINKEDIN_FIRMA,
  Marke,
  PROFILE,
  Seitenleiste,
  SITE,
  Text,
  TL,
  useAktiv,
  Video,
  videoClips,
  WerkzeugKasten,
  YOUTUBE,
} from "@/components/blog/bausteine";
import { KAPITEL_LEASING, VIDEO_LEASING } from "@/data/blogVideos";
import { etfListe, etfsBei } from "@/data/halalEtfListe";
import { BBBANK_PRAEMIE, BONUS_KONTEN } from "@/data/girokontoBonus";
import { girokontoAnzeige } from "@/data/anzeige/girokonto";
import { PLATZ1 } from "@/lib/polster";
import { IlluMurabaha, IlluRaten } from "@/components/illu";
import {
  B,
  Begriff,
  Beispiel,
  Bild,
  Checkliste,
  Faelle,
  Frage,
  Gegenueber,
  Hinweis,
  L,
  Merksatz,
  Schritte,
} from "@/components/beitrag";

/**
 * „Auto kaufen ohne Zinsen halal?“, in SEO88 (30.11.2026) vom alten Aufbau BeitragSeite auf den Aufbau von /blog/ist-leasing-haram
 * umgestellt (Tor-Funde SEO87: Kurzvergleich im Kopf, Das Wichtigste mit id, Tabelle gleich danach, Google-Kasten, Schema als ein
 * @graph mit headline gleich H1, Beitragslinks erst nach dem ersten Anbieter-Kasten, Nebenwörter am Platz; Skill seo-beitrag
 * Schritt 10 und 11, Laufzettel data/laufzettel/seo88-leasing-auto.md im Vault). Die Sätze der Abschnitte sind wortgleich aus dem
 * alten Aufbau übernommen, Belege in docs/blog/pruefer-seo87/auto-kaufen-ohne-zinsen-halal.txt.belege.md (Hourani Ep. 21,
 * ~/hourani/positionen/autofinanzierung.md).
 * SEO89 (30.11.2026): MUSS 1 bis 11 aus ~/.claude/handoffs/seo89-pruefberichte/seite-auto-kaufen-ohne-zinsen-halal.md eingebaut
 * (Google-Kasten nach der Tabelle, KartenTabelle, Null Prozent nur „über die Bank“, Girokonten-Kasten am Schluss, kürzere Absätze).
 */

/* B7 Paket 1 (Top-Level-Plan v2, S/umstellen.tsv Z. 17): Umzug nach -halal zurückgenommen, die live Adresse bleibt. Hauptwort
   „auto finanzieren ohne zinsen“ (1.000, KD 27) statt „auto kaufen ohne zinsen halal“ (210); kein eigenes Urteil in Title, H1, H2 (P1 M3).
   H2 mit den gemessenen Nebenwörtern: autofinanzierung ohne zinsen (880), auto kaufen ohne zinsen halal (210, als Frage),
   auto kaufen ohne zinsen (480), halal auto finanzieren (140, als Frage, H2 „anbieter“). */
export const PFAD = "/blog/auto-kaufen-ohne-zinsen";
export const TITEL = "Auto finanzieren ohne Zinsen: diese drei Wege gibt es";
/** Title-Tag: Hauptwort vorn wie die Adresse (Ahrefs „auto kaufen ohne zinsen halal“), Jahr, mit „| finanzmuslim“ 59 Zeichen. */
/* SEO106 K-Titel (titel.tsv): die Seite vergleicht fünf Wege in einer Tabelle; ohne „| finanzmuslim“, damit unter 60. */
export const SEO_TITEL = "Auto finanzieren ohne Zinsen 2026: die 3 Wege im Überblick";
export const META =
  /* SEO106 (Umbau-Karte auto): ohne Dreierreihe, „auto finanzieren ohne zinsen“ sinngemäß. */
  /* K-Korr4 (Prüfung 5, S10): höchstens zwei Sätze je Beschreibung (CLAUDE.md, Sprache Regel 1), Inhalt gleich. */
  "Auto finanzieren ohne Zinsen: Bankkredit und 0 % über die Bank fallen weg, drei Wege bleiben. So kommst du trotzdem an dein Auto, mit Rechner und Video.";
const VEROEFFENTLICHT = { text: "05.09.2026", iso: "2026-09-05T09:00:00+02:00" };
const AKTUALISIERT = { text: "05.12.2026", iso: "2026-12-05T09:00:00+01:00" };
const LESEZEIT = 14;
const RECHTSHINWEIS =
  "Dieser Beitrag gibt bekannte Positionen wieder und dient ausschließlich zu Bildungszwecken. Er ist keine Fatwa und keine Rechts- oder Finanzberatung. Zur Beurteilung konzerneigener Autobanken, zu Murabaha und zu Notlagen bestehen unter Gelehrten unterschiedliche Auffassungen. Angaben zum Anbietermarkt beziehen sich auf den Stand Ende 2025. Das Beispiel zur Null-Prozent-Aktion folgt einem Beispiel von Hourani.";

/** Knopf der Seitenleiste: bis zum Autokauf das Ersparte halal anlegen (Money Page /vergleich/depot, Karte auto-kaufen-ohne-zinsen-halal). */
const KNOPF = "Ersparnisse halal anlegen";

type Abschnitt = { id: string; titel: string; leiste?: boolean; kurz?: string };
const ABSCHNITTE: Abschnitt[] = [
  { id: "das-wichtigste", titel: "Das Wichtigste", leiste: true },
  /** Überschrift der Karten-Reihe (bausteine KartenReihe, id kurzer-vergleich), darum nur im Inhaltsverzeichnis. */
  /* Prüfung 8 S5: Zählung stimmig zur H1 („drei Wege“) und zur Meta („Bankkredit und 0 % über die Bank fallen weg, drei Wege bleiben“): fünf Karten = drei ohne Bank plus zwei über die Bank. */
  { id: "kurzer-vergleich", titel: "3 Wege ohne Zinsen, 2 über die Bank", leiste: true, kurz: "Alle Wege auf einen Blick" },
  { id: "ohne-zinsen", titel: "Auto kaufen ohne Zinsen halal?", leiste: true, kurz: "Ohne Zinsen: geht das?" },
  { id: "bank", titel: "Autofinanzierung ohne Zinsen: warum die Bank wegfällt", leiste: true, kurz: "Warum keine Bank" },
  { id: "null-prozent", titel: "Null Prozent über die Bank ist kein Ausweg", leiste: true, kurz: "Null Prozent" },
  { id: "leasing-video", titel: "Leasing statt Kredit: das sagt Elias im Video", leiste: true, kurz: "Leasing statt Kredit" },
  { id: "ratenkauf", titel: "Auto kaufen ohne Zinsen: Ratenkauf beim Händler", leiste: true, kurz: "Ratenkauf beim Händler" },
  { id: "murabaha", titel: "Murabaha-Autokauf: wenn jemand das Auto für dich kauft", leiste: true, kurz: "Murabaha" },
  { id: "eigentum-pruefen", titel: "Der Test, der jede angebliche Halal-Finanzierung entlarvt", leiste: true, kurz: "Der Eigentums-Test" },
  { id: "anbieter", titel: "Halal Auto finanzieren in Deutschland: gibt es das?", leiste: true, kurz: "Anbieter in Deutschland" },
  { id: "sonderfaelle", titel: "Vier Fälle, die dir begegnen werden", leiste: true, kurz: "Vier Sonderfälle" },
  { id: "praktisch", titel: "Was du praktisch tun kannst", leiste: true, kurz: "Was du tun kannst" },
  { id: "haeufige-fragen", titel: "Häufige Fragen", leiste: true },
  { id: "naechster-schritt", titel: "Dein nächster Schritt: Konto und Depot" },
];
const titelVon = (id: string) => ABSCHNITTE.find((a) => a.id === id)!.titel;
const LEISTE = ABSCHNITTE.filter((a) => a.leiste);
const Ueber = ({ id }: { id: string }) => <H2 id={id}>{titelVon(id)}</H2>;
/** Gleiche Textform wie im alten Aufbau (BeitragSeite, beitrag-text), damit Frage, Merksatz, Tabelle und Schritte gleich aussehen. */
const Inhalt = ({ children }: { children: ReactNode }) => (
  <div className="beitrag-text mt-4 max-w-[664px] space-y-4 text-[17px] leading-[1.65] text-foreground/75">{children}</div>
);

/* ------------------------------------------------------------------ */
/* Daten                                                               */
/* ------------------------------------------------------------------ */

type Ton = "gruen" | "gelb" | "rot";

/**
 * Fünf Wege, ein Auto zu bezahlen, Etiketten nach STATION-BEITRAG.md (SEO48-04); Einordnung wie in den Abschnitten unten.
 * Fundstellen der Urteile (SEO89 MUSS 4, kein eigenes Urteil; gelten auch für Das Wichtigste und die Tabelle in „ohne-zinsen“):
 * - Bar kaufen „erlaubt“ (Kurzvergleich und Tabelle, Halal-Prüfer SEO89 Ersatz 2): nur mittelbar. Hourani, ilmCast Ep. 21, 00:35:13 bis 00:35:22 „Wenn ein Händler
 *   halal einkommen möchte, dann entweder bietet er den nur Direktkauf an“ (~/hourani/transkripte/21_islamische-autofinanzierung-leicht-erklaert.srt
 *   Z. 1563 und 1567); 00:36:27 „das Auto kostet 10.000 in Bar oder das kostet 12.000, wenn du das in Raten bezahlst“ (Z. 1603).
 *   Eine ausdrückliche Aussage „Barkauf ist erlaubt“ oder eine Einigkeit der Gelehrten steht in keinem Transkript, darum nicht „unstrittig“.
 * - Ratenkauf beim Händler „geht mit Prüfung“: Ep. 21, 00:35:58 „es ist gestattet, einen höheren Preis zu verlangen, wenn jemand einen
 *   Ratenkauf macht, solange das vor Vertragsschluss passiert.“ (srt Z. 1599).
 * - Murabaha „nur mit echtem Kauf“: Ep. 21, 00:37:53 „in dem die Bank das Auto kauft, vollständiger Eigentümer wird“ (srt Z. 1639),
 *   00:38:32 Gewährleistung beim Verkäufer (Z. 1663), 00:50:20 „Das ist eine Möglichkeit, die existiert“ (Z. 2387);
 *   Ep. 15, 00:48:15 „Und diese Morabaha ist akzeptiert in allen vier Rechtsschulen.“ (15_halal-investieren-sparen-so-gehts-richtig.srt Z. 3323,
 *   direkt danach 00:48:20 „Es gibt Aussagen von manchen Gelehrten, die gesagt haben, nee, das ist haram.“, Z. 3327).
 * - Kredit der Bank „fällt weg“: Ep. 21, 00:25:54 „Das heißt, im Endeffekt ist es haram, sich ein Auto zu finanzieren über eine Hausinterne
 *   Bank oder über eine externe Bank.“ (srt Z. 1147).
 * - 0 % über die Bank „fällt weg“: Ep. 21, 00:32:30 „Und weil da 0% Zinsen steht, denken die Leute, es ist halal. Aber das ist nicht so. Es bleibt
 *   trotzdem haram.“ (srt Z. 1431), 00:32:51 „die Bank gibt Geld und bekommt“ „mehr Geld zurück.“ (Z. 1451 bis 1455).
 */
const WEGE: { weg: string; marke: string; ton: Ton; besonders: string; zahlst: string; haken: string; passt: string; ende: string; ziel: string }[] = [
  {
    weg: "Bar kaufen",
    marke: "erlaubt",
    ton: "gruen",
    besonders: "Keine Rate, kein Vertrag mit Haken",
    zahlst: "einmal den Kaufpreis",
    haken: "Du brauchst den ganzen Preis auf einmal",
    passt: "Wer gespart hat oder ein günstigeres Auto nimmt",
    ende: "Das Auto gehört dir",
    ziel: "praktisch",
  },
  {
    weg: "Ratenkauf beim Händler",
    marke: "geht mit Prüfung",
    ton: "gruen",
    besonders: "Fester Preis, keine Bank dazwischen",
    zahlst: "feste Raten, der Preis steht vorher fest",
    haken: "Der Preis ist höher als bar",
    passt: "Wer nicht alles auf einmal zahlen kann",
    ende: "Das Auto gehört dir",
    ziel: "ratenkauf",
  },
  {
    weg: "Murabaha-Autokauf",
    marke: "nur mit echtem Kauf",
    ton: "gelb",
    besonders: "Ein Anbieter kauft das Auto und verkauft es dir weiter",
    zahlst: "Raten mit offengelegtem Aufschlag",
    haken: "Ende 2025 kannte ein Gelehrter keinen geprüften Anbieter",
    passt: "Nur mit Zertifikat einer anerkannten Stelle",
    ende: "Das Auto gehört dir",
    ziel: "murabaha",
  },
  {
    weg: "Kredit der Bank",
    marke: "fällt weg",
    ton: "rot",
    besonders: "Kleine Raten, das Auto wird deins",
    zahlst: "Raten an die Bank, mehr als sie überwiesen hat",
    haken: "Ein Darlehen mit Zins, auch bei der Autobank",
    passt: "Keinen, der halal bleiben will",
    ende: "Das Auto gehört dir",
    ziel: "bank",
  },
  {
    weg: "0 % über die Bank",
    marke: "fällt weg",
    ton: "rot",
    besonders: "Im Vertrag steht kein Zins",
    zahlst: "einen höheren Kaufpreis, im Beispiel 12.000 statt 10.000 €",
    haken: "Der Zins steckt im Preis",
    passt: "Keinen, solange eine Bank dahintersteht",
    ende: "Das Auto gehört dir",
    ziel: "null-prozent",
  },
];

/** Das Wichtigste: je Punkt ein kurzer Anfang, dahinter wortgleich die fünf Sätze aus „Kurz gesagt“ des alten Aufbaus. */
const WICHTIGSTES: { lead: string; text: ReactNode }[] = [
  {
    lead: "Die Bank fällt weg.",
    text: "Bankfinanzierung ist ein Darlehen: Geld gegen mehr Geld. Das gilt für die eigene Bank wie für die Autobank des Herstellers.",
  },
  { lead: "Null Prozent über die Bank hilft nicht.", text: "Null Prozent ist kein Ausweg, solange eine Bank dahintersteht: Sie gibt Geld und bekommt mehr zurück." },
  { lead: "Raten beim Händler gehen.", text: "Ein höherer Preis bei Ratenzahlung ist erlaubt, wenn der Händler selbst verkauft und der Preis vorher feststeht." },
  { lead: "Murabaha geht nur mit echtem Kauf.", text: "Murabaha funktioniert nur, wenn der Anbieter das Auto wirklich kauft. Test: Wer trägt die Gewährleistung?" },
  {
    lead: "Ein Gelehrter kannte keinen geprüften Anbieter.",
    text: "Er hat Ende 2025 in Deutschland nachgefragt. Ohne Zertifikat einer anerkannten Stelle: Finger weg.",
  },
];

/** Erste Tabelle nach Das Wichtigste (Abschnitt „ohne-zinsen“); Fundstellen der Urteile im Kommentar über WEGE. */
const TABELLE: string[][] = [
  ["Barkauf", "niemand, du zahlst selbst", "erlaubt"],
  ["Deine eigene Bank", "eine fremde Bank per Kredit", "Zins, damit Riba"],
  ["Die Bank des Herstellers", "die Autobank des Konzerns", "gleiche Struktur, gleiches Ergebnis"],
  ["Ratenkauf beim Händler", "der Händler selbst", "erlaubt, wenn drei Bedingungen stimmen"],
];

const FRAGEN: { frage: string; antwort: string }[] = [
  {
    frage: "Ist eine Autofinanzierung über die Bank haram?",
    antwort:
      "Nach verbreiteter Auffassung ja. Die Bank überweist dem Händler den Kaufpreis und bekommt von dir mehr Geld zurück. Geld gegen mehr Geld ist genau die Struktur, die Gelehrte als Riba beschreiben, bei der eigenen Hausbank ebenso wie bei der Autobank eines Herstellers.",
  },
  {
    frage: "Ist eine Null-Prozent-Finanzierung erlaubt?",
    antwort:
      "Nicht, wenn eine Bank dahintersteht. Ein Gelehrter beschreibt den Trick so: Der Zinsbetrag, den die Bank verdient hätte, wird auf den Kaufpreis aufgeschlagen. Ob der Aufschlag als Prozentsatz gerechnet oder als Summe in den Preis geschrieben wird, ändert nichts daran, dass eine Bank Geld gibt und mehr zurückbekommt.",
  },
  {
    frage: "Darf ein Auto in Raten teurer sein als bar?",
    antwort:
      "Ja, wenn der Händler selbst der Verkäufer ist. Der höhere Ratenpreis ist erlaubt, solange beide Preise vor Vertragsschluss feststehen, du dich einmal für einen entscheidest und später keine zusätzlichen Kosten für verspätete Zahlung anfallen.",
  },
  {
    frage: "Was ist Murabaha bei einer Autofinanzierung?",
    antwort:
      "Ein Unternehmen kauft das Auto, das du haben willst, wird vollständiger Eigentümer und verkauft es dir mit einem offengelegten Aufschlag in Raten weiter. Du erfährst dabei, was das Auto im Einkauf gekostet hat und wie hoch der Aufschlag ist. Ohne echten Eigentumsübergang ist es kein Murabaha, sondern ein Darlehen.",
  },
  {
    frage: "Woran erkenne ich, ob eine Halal-Autofinanzierung echt ist?",
    antwort:
      "An der Gewährleistung. Frage, an wen du dich bei einem Mangel am Auto wendest. Ist das der Anbieter der Finanzierung, war er wirklich Eigentümer und Verkäufer. Ist es das Autohaus, hat der Anbieter nur Geld gegeben.",
  },
  {
    frage: "Halal Finanzierung Auto: gibt es das in Deutschland?",
    antwort:
      "Ein Gelehrter, der Anbieter selbst angeschrieben hat, kannte Ende 2025 keinen Anbieter mit einer geprüften Halal-Fahrzeugfinanzierung. Einzelne Unternehmen behaupten es, konnten es auf Nachfrage aber nicht belegen. Möglich wäre ein solches Angebot, gebaut hat es bisher niemand mit der nötigen Sorgfalt.",
  },
  {
    frage: "Ist Leasing die bessere Lösung?",
    antwort:
      "Leasing ist Miete und wird deshalb anders beurteilt als ein Kredit. Es hat aber eigene Probleme, vor allem die Frage, wer bei einem unverschuldeten Schaden haftet. Ob ein konkreter Leasingvertrag geht, hängt an fünf Punkten im Vertrag und wird im Beitrag zum Leasing durchgegangen.",
  },
  {
    frage: "Was mache ich, wenn ich das Auto beruflich brauche?",
    antwort:
      "Zuerst den Preis senken statt die Finanzierung suchen. Ein günstigeres Fahrzeug bar zu kaufen löst die Frage vollständig. Danach kommen der Ratenkauf direkt beim Händler und ein zinsloses Darlehen im Umfeld. Eine Notlage beurteilt nur ein Gelehrter im Einzelfall.",
  },
];

const PASST_DAZU: { to: string; name: string; text: string }[] = [
  { to: "/blog/ratenzahlung-haram", name: "Ist Ratenzahlung haram?", text: "Warum ein höherer Preis in Raten erlaubt ist und wann er kippt." },
  { to: "/blog/ist-leasing-haram", name: "Ist Leasing haram?", text: "Die Alternative zum Kauf, an fünf Punkten im Vertrag geprüft." },
  { to: "/blog/halal-kredit", name: "Halal Kredit", text: "Welche Verträge einen Kredit ersetzen können." },
  { to: "/blog/zinsen-im-islam", name: "Zinsen im Islam", text: "Was genau verboten ist und was ausdrücklich nicht." },
  { to: "/blog/sind-versicherungen-haram", name: "Sind Versicherungen haram?", text: "Was für die Kfz-Versicherung als Muslim gilt." },
];

const DREIER = [
  { name: "Traders Place", logo: "/bilder/blog/halal-etf/logos/traders-place-wortmarke.svg", out: "/out/traders-place" },
  { name: "Smartbroker+", logo: "/bilder/blog/halal-etf/logos/smartbroker.webp", out: "/out/smartbroker" },
  { name: "Scalable Capital", logo: "/bilder/blog/halal-etf/logos/scalable.webp", out: "/out/scalable" },
];
// Sparplan auf Platz 1 wie im Leasing-Beitrag: Smartbroker+ und Scalable aus sparplanBei der Liste, Traders Place nach Elias' eigenem Depot.
const sparplanPlatz1 = (name: string) => name === "Traders Place" || PLATZ1.sparplanBei.some((s) => s.startsWith(name.split(" ")[0]));
const ANBIETER = DREIER.map((d) => ({
  ...d,
  zeilen: [
    sparplanPlatz1(d.name) ? `Sparplan auf ${PLATZ1.name}` : `Sparplan auf ${PLATZ1.name} noch nicht nachgesehen`,
    `Halal ETFs aus unserer Liste: ${etfsBei(d.name)} von ${etfListe.length}`,
    d.name === "Smartbroker+" ? "Zinsen nur auf eigenem Zinskonto" : "Zinsen aufs Guthaben: 0 %",
  ],
}));

/**
 * Girokonten wie im Kredit-Beitrag (HalalKreditOhneZinsen.tsx, GIROS): Auto-Geld für die nächsten Jahre liegt nach Elias auf einem
 * Girokonto ohne Zinsen (WT 35, raw/2026-10-28-elias-mc3b-zeitlagen-krypto-bruecke.md Z. 10: „Hey, du hast Pläne in den nächsten
 * Jahren für einen größeren Einkauf, Auto, Hochzeit oder sowas. Da brauchst du auf jeden Fall ein sicheres Girokonto, was dir keine
 * Zinsen zahlt.“; SEO89 MUSS 9).
 */
const GIROS = BONUS_KONTEN.filter((k) => k.id !== "consorsbank-girokonto").map((k) => {
  const w = (girokontoAnzeige.find((a) => a.id === k.id)?.werte ?? {}) as Record<string, unknown>;
  return {
    name: k.name,
    domain: k.domain,
    out: `/out/${k.out}`,
    hinweis: k.id === "bbbank-bettersmart" ? `${BBBANK_PRAEMIE.betrag} € Startprämie` : undefined,
    zeilen: [
      ...(w.zinsfreiAbStart === "gut" ? ["Guthaben ohne Zinsen"] : []),
      ...(w.keinDispoAbStart === "gut" ? ["Kein Dispo ab Start"] : []),
      ...(w.karteOhneKredit === "gut" ? ["Karte ohne Kredit"] : []),
      `Kontoführung 0 € mit Geldeingang oder unter ${k.gratisUnter} Jahren`,
      "Tagesgeld dabei: leer lassen",
      "Nie ins Minus: das kostet Zinsen",
    ],
  };
});

/* ------------------------------------------------------------------ */
/* Schema: ein @graph, headline gleich H1 (SCHEMA.md Z. 38 und 42)     */
/* ------------------------------------------------------------------ */

const graph = () => {
  const url = `${SITE}${PFAD}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${url}#beitrag`,
        headline: TITEL,
        description: META,
        mainEntityOfPage: url,
        url,
        author: { "@id": `${SITE}/ueber-mich#elias` },
        publisher: { "@id": `${SITE}/#organization` },
        isPartOf: { "@type": "Blog", "@id": `${SITE}/blog#blog`, name: "finanzmuslim Blog", url: `${SITE}/blog` },
        datePublished: VEROEFFENTLICHT.iso,
        dateModified: AKTUALISIERT.iso,
        inLanguage: "de-DE",
        image: `${SITE}/og/blog--auto-kaufen-ohne-zinsen.jpg`,
        video: { "@id": `${url}#video` },
      },
      {
        "@type": "VideoObject",
        "@id": `${url}#video`,
        name: VIDEO_LEASING.titel,
        description: "Elias erklärt in unter zehn Minuten, wann Leasing als Muslim geht und warum das Auto-Abo die Alternative ist.",
        duration: "PT9M11S",
        hasPart: videoClips(VIDEO_LEASING.id, KAPITEL_LEASING, VIDEO_LEASING.dauer),
        thumbnailUrl: `${SITE}${VIDEO_LEASING.bild}`,
        uploadDate: VIDEO_LEASING.hochgeladen,
        embedUrl: `https://www.youtube-nocookie.com/embed/${VIDEO_LEASING.id}`,
        contentUrl: `https://www.youtube.com/watch?v=${VIDEO_LEASING.id}`,
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#fragen`,
        mainEntity: FRAGEN.map((f) => ({ "@type": "Question", name: f.frage, acceptedAnswer: { "@type": "Answer", text: f.antwort } })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Start", item: SITE },
          { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE}/blog` },
          { "@type": "ListItem", position: 3, name: TITEL, item: url },
        ],
      },
      {
        "@type": "Person",
        "@id": `${SITE}/ueber-mich#elias`,
        name: "Elias El-Gendy",
        jobTitle: "Gründer von finanzmuslim",
        description: BIO,
        url: `${SITE}/ueber-mich`,
        image: `${SITE}/elias-el-gendy.webp`,
        worksFor: { "@id": `${SITE}/#organization` },
        sameAs: PROFILE,
      },
      {
        "@type": "Organization",
        "@id": `${SITE}/#organization`,
        name: "finanzmuslim",
        url: SITE,
        logo: `${SITE}/apple-touch-icon.png`,
        sameAs: [INSTAGRAM, "https://www.tiktok.com/@finanz.muslim", YOUTUBE, LINKEDIN_FIRMA],
      },
    ],
  };
};

/* ------------------------------------------------------------------ */
/* Seite                                                               */
/* ------------------------------------------------------------------ */

const AutoKaufenOhneZinsen = () => {
  const { hash } = useLocation();
  useEffect(() => {
    if (!hash) return;
    const t = window.setTimeout(() => document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView(), 80);
    return () => window.clearTimeout(t);
  }, [hash]);
  const [offen, setOffen] = useState(false);
  const ids = useMemo(() => LEISTE.map((a) => a.id), []);
  const aktiv = useAktiv(ids);

  const inhalt = (
    <ol>
      {LEISTE.map((a) => (
        <li key={a.id}>
          <a
            href={`#${a.id}`}
            aria-current={aktiv === a.id ? "location" : undefined}
            className={`block border-l-2 py-[7px] pl-3 text-[15px] leading-snug transition-colors hover:text-primary ${
              aktiv === a.id ? "border-primary font-semibold text-primary" : "border-border text-foreground/70"
            }`}
          >
            {a.kurz ?? a.titel}
          </a>
        </li>
      ))}
    </ol>
  );

  return (
    <main className="bg-background">
      <Seo title={SEO_TITEL} description={META} path={PFAD} jsonLd={graph()} />
      <div className="container py-8 md:py-12">
        <div className="mx-auto max-w-[720px] xl:grid xl:max-w-[1048px] xl:grid-cols-[280px_minmax(0,720px)] xl:gap-12">
          <Seitenleiste
            inhalt={inhalt}
            etikett="Sparen statt Kredit"
            titel="Bis zum Autokauf halal anlegen?"
            text="Was du fürs Auto zur Seite legst, kann bis dahin für dich arbeiten. Im Vergleich siehst du, welches Depot dafür passt und keine Zinsen aufs Guthaben zahlt."
            ziel="/vergleich/depot"
            knopf={KNOPF}
          />

          <div className="min-w-0">
            <nav aria-label="Brotkrumen" className="flex flex-wrap items-center gap-2 font-mono text-[12px] uppercase tracking-[0.12em] text-muted-foreground">
              <Link to="/blog" className="text-primary hover:underline">
                Blog
              </Link>
              <span aria-hidden>/</span>
              <span>Auto kaufen ohne Zinsen</span>
            </nav>

            <article className="mt-6">
              <h1 className="font-titel mt-2 text-[32px] leading-[1.1] text-foreground md:text-[42px]">{TITEL}</h1>
              <p className="mt-4 max-w-[600px] text-[18px] leading-[1.5] text-foreground/75">
                Die erste Frage ist nicht, wie hoch der Zins ist, sondern wer dir das Geld gibt.
              </p>
              <div data-vorlage="autorzeile" className="mt-6 flex items-start justify-between gap-4 border-b border-border pb-6">
                <div className="flex gap-3">
                  <img src={eliasPortrait} alt="Elias El-Gendy" width={48} height={48} className="h-12 w-12 shrink-0 object-cover" />
                  <div className="leading-snug">
                    <a href={LINKEDIN} rel="author noopener noreferrer" target="_blank" className="text-[15px] font-semibold text-foreground underline underline-offset-[3px] hover:text-primary">
                      Elias El-Gendy
                    </a>
                    <p className="mt-0.5 font-mono text-[12px] text-muted-foreground">{LESEZEIT} Min. Lesezeit</p>
                    <p className="mt-2 text-[14px] text-foreground/75">Gründer von finanzmuslim</p>
                  </div>
                </div>
                <div className="text-right font-mono text-[12px] leading-relaxed text-muted-foreground">
                  <p className="uppercase tracking-[0.12em]">Veröffentlicht</p>
                  <time dateTime={VEROEFFENTLICHT.iso}>{VEROEFFENTLICHT.text}</time>
                  <p className="mt-1.5 uppercase tracking-[0.12em]">Aktualisiert</p>
                  <time dateTime={AKTUALISIERT.iso}>{AKTUALISIERT.text}</time>
                </div>
              </div>

              {/* Tor S-REIHENFOLGE-KOPF (Skill seo-beitrag Schritt 10): Kurzvergleich direkt nach der Autorzeile wie frontal und wie /blog/ist-leasing-haram. */}
              <div className="mt-8">
                <KartenReihe etikett="Kurzer Vergleich" titel={titelVon("kurzer-vergleich")} anzahl={WEGE.length}>
                  {WEGE.map((w, i) => (
                    <Karte key={w.weg} nummer={i + 1} kopf={w.weg} erste={i === 0}>
                      <Marke ton={w.ton}>{w.marke}</Marke>
                      <Etikett className="mt-4">Besonders</Etikett>
                      <p className="font-titel mt-1.5 min-h-[2.4em] text-[19px] leading-[1.2] text-foreground">{w.besonders}</p>
                      <Etikett className="mt-4">Du zahlst</Etikett>
                      <p className="mt-1 text-[15px] leading-snug text-foreground">{w.zahlst}</p>
                      <Etikett className="mt-3">Haken</Etikett>
                      <p className="mt-1 text-[15px] leading-snug text-foreground">{w.haken}</p>
                      <Etikett className="mt-3">Passt für</Etikett>
                      <p className="mt-1 text-[15px] leading-snug text-foreground">{w.passt}</p>
                      <Etikett className="mt-3">Am Ende</Etikett>
                      <p className="mt-1 text-[15px] font-semibold leading-snug text-foreground">{w.ende}</p>
                      <a
                        href={`#${w.ziel}`}
                        className="mb-4 mt-5 flex min-h-[44px] items-center justify-center gap-1.5 border border-border bg-muted/60 py-2.5 font-mono text-[12px] uppercase tracking-[0.12em] text-foreground transition-colors hover:border-foreground sm:mt-auto"
                      >
                        Zum Abschnitt
                        <ArrowDown className="h-3.5 w-3.5" aria-hidden />
                      </a>
                    </Karte>
                  ))}
                </KartenReihe>
              </div>

              <nav aria-label="Auf dieser Seite" className="mt-7 border-y border-border xl:hidden">
                <button
                  type="button"
                  onClick={() => setOffen((v) => !v)}
                  aria-expanded={offen}
                  className="flex min-h-[48px] w-full items-center justify-between font-mono text-[12px] uppercase tracking-[0.14em] text-foreground"
                >
                  Auf dieser Seite
                  <ChevronDown className={`h-4 w-4 transition-transform ${offen ? "rotate-180" : ""}`} aria-hidden />
                </button>
                {offen && <div className="pb-3">{inhalt}</div>}
              </nav>

              {/* Einstieg als Szene wie frontal, die Antwort in den ersten 100 Wörtern (Satz wortgleich aus dem alten Aufbau) */}
              <div className="mt-8">
                <Text>
                  <p>
                    Das Autohaus wirbt mit 0 % Finanzierung. Aber geht Auto kaufen ohne Zinsen halal? Über eine Bank nicht, denn eine Finanzierung ist ein
                    Darlehen mit Zins.
                  </p>
                  <p>
                    Bar bezahlen, der Ratenkauf direkt beim Händler und Murabaha gehen, wenn der Anbieter das Auto wirklich besitzt. Ein Gelehrter, der nachgefragt hat, kannte Ende 2025 in Deutschland keinen geprüften Anbieter.
                  </p>
                </Text>

                <section className="mt-10 border-l-2 border-primary bg-muted px-5 py-6 md:px-8 md:py-7">
                  <Ueber id="das-wichtigste" />
                  <ul className="mt-5 space-y-3.5 text-[16px] leading-[1.6] text-foreground/75">
                    {WICHTIGSTES.map((w) => (
                      <li key={w.lead} className="flex gap-3">
                        <span className="mt-[10px] h-1.5 w-1.5 shrink-0 bg-primary" aria-hidden />
                        <span>
                          <strong className="font-semibold text-foreground">{w.lead}</strong> {w.text}
                        </span>
                      </li>
                    ))}
                  </ul>
                </section>

                <section className="mt-14">
                  <Ueber id="ohne-zinsen" />
                  <Inhalt>
                    <p>
                      <B>Nicht über eine Bank.</B> Eine Autofinanzierung ist ein Darlehen: Die Bank gibt Geld und will mehr zurück. Das gilt für die eigene Bank
                      genauso wie für die Autobank des Herstellers. Auch ein Prospekt mit „0 %“ ändert daran nichts, solange eine Bank dahintersteht.
                    </p>
                    <p>
                      Die Tabelle zeigt, wer dir das Geld gibt: zweimal eine Bank, zweimal nicht. Diese Unterscheidung ist wichtiger als jeder
                      Zinssatz im Prospekt.
                    </p>
                    {/* SEO89 MUSS 6: KartenTabelle wie /blog/ist-leasing-haram, am Handy als Karten statt Querlauf (RB 163). Fundstellen der Urteile über WEGE. */}
                    <KartenTabelle
                      kopf={["Weg", "Wer gibt dir das Geld", "Worum es islamisch geht"]}
                      zeilen={TABELLE.map((z) => ({ schluessel: z[0], werte: z }))}
                    />
                    <p>
                      Ohne Zinsen kommst du auf drei Wegen an ein Auto: bar bezahlen, in Raten direkt beim Händler ohne Bank oder über Murabaha, wenn der Anbieter
                      das Auto wirklich besitzt. Alle drei stehen unten Schritt für Schritt.
                    </p>
                    <p>
                      Für den ersten Weg sparst du vorher an. Wo deine Ersparnisse bis dahin wachsen können, siehst du unter <TL to="/vergleich/depot">{ANKER_VERGLEICH["/vergleich/depot"]}</TL>.
                    </p>

                    <Frage>Beim Händler liegen mehrere Angebote auf dem Tisch. Welches davon ist überhaupt eine Frage?</Frage>
                    <p>
                      Wenn dir jemand <B>Geld</B> gibt, damit du das Auto bezahlen kannst, und mehr Geld zurückhaben
                      will, ist das ein verzinstes Darlehen. Wenn dir jemand das <B>Auto</B> gibt und dafür in Raten
                      bezahlt werden will, ist das ein Kaufvertrag. Der Unterschied sieht auf dem Kontoauszug fast
                      gleich aus und ist islamisch der ganze Unterschied.
                    </p>

                  </Inhalt>
                </section>

                {/* SEO89 MUSS 1: Google-Kasten erst nach der ersten Tabelle (RB 117, RB 115, Skill seo-beitrag Schritt 10). */}
                <GoogleKasten />

                <section className="mt-14">
                  <Ueber id="bank" />
                  <Inhalt>
                    <p>
                      Die klassische Autofinanzierung ist ein Darlehen. Die Bank überweist dem Händler den Kaufpreis,
                      du zahlst der Bank über Jahre mehr zurück, als sie überwiesen hat. Genau diese Struktur meinen Gelehrte, wenn sie von Riba sprechen: Geld gegen mehr Geld. Bei einem Darlehen ist die Zeit der Grund für den Aufschlag.
                    </p>
                    <Frage>Macht es einen Unterschied, ob es die eigene Bank ist oder die Bank des Herstellers?</Frage>
                    <p>
                      Für dich als Käufer nicht. Bei einer <B>fremden Bank</B> ist der Fall eindeutig: Sie gibt Geld
                      und bekommt mehr zurück.
                    </p>
                    <p>
                      Bei der <B>hauseigenen Autobank</B> eines Konzerns gibt es unter
                      Gelehrten eine Debatte darüber, ob eine hundertprozentige Tochtergesellschaft überhaupt eine eigenständige Person
                      ist oder nur der Geldbeutel des Konzerns. Wäre sie nur der Geldbeutel, wäre es kein Geschäft
                      zwischen zwei Personen und damit auch keine Riba im engeren Sinn.
                    </p>
                    <p>
                      Beide Auffassungen kommen beim Endverbraucher trotzdem am selben Punkt heraus. Der Vertrag, den
                      du unterschreibst, enthält in beiden Fällen einen Zinssatz, Verzugszinsen und einen
                      Eigentumsvorbehalt, also: Das Auto gehört bis zur letzten Rate der Bank. Er bleibt deshalb auch dann nicht in Ordnung, wenn die Riba-Frage im
                      Konzerninneren offen bleibt.
                    </p>
                    <Hinweis titel="Warum diese Debatte hier trotzdem steht">
                      <p>
                        Weil sie dir im Autohaus begegnen wird. Manche Verkäufer erklären, die Hausbank sei „nur der
                        Hersteller selbst“ und deshalb unproblematisch. Das ist keine Erfindung, es ist eine verkürzte
                        Wiedergabe einer echten Gelehrtendebatte. Nur ändert sie nichts an dem Papier, das du
                        unterschreibst.
                      </p>
                    </Hinweis>
                    <p>Der Weg ganz ohne Finanzierung bleibt: ansparen und bar kaufen.</p>

                  </Inhalt>
                </section>

                <AnbieterKasten titel="Depots für deine Ersparnisse" anbieter={ANBIETER} />

                <section className="mt-14">
                  <Ueber id="null-prozent" />
                  <Inhalt>
                    <Frage>
                      Im Schaufenster steht „0 % Finanzierung“. Kein Zins, also kein Problem, oder?
                    </Frage>
                    <p>
                      Das ist eine verbreitete Masche, über die auch Hourani spricht (ilmCast Ep. 21, 00:32:18). Bei einer Null-Prozent-Aktion rechnet der Händler
                      aus, was die Bank an Zinsen verdient hätte, und schlägt diesen Betrag auf den Kaufpreis. Danach
                      steht im Vertrag null Prozent, und der Aufschlag steckt im Preis.
                    </p>
                    <Beispiel
                      titel="Was hinter einer Null-Prozent-Aktion steckt"
                      rechnung={["Auto 10.000 €", "Zinsen, die die Bank bekommen hätte: 2.000 €", "Kaufpreis in der Aktion: 12.000 €, Zinssatz 0 %"]}
                      ergebnis="Der Aufschlag ist derselbe. Nur der Name auf dem Formular hat sich geändert."
                    >
                      <p>
                        Das Beispiel folgt einem Beispiel von Hourani. Entscheidend ist die
                        Struktur: Es fließt weiterhin Geld von der Bank zum Händler, und du zahlst der Bank mehr
                        zurück, als sie gegeben hat.
                      </p>
                    </Beispiel>
                    <p>
                      Ein Gelehrter sagt dazu deutlich: Ob der Aufschlag als jährlicher Prozentsatz gerechnet wird oder
                      als einmalige Summe im Preis versteckt, macht keinen Unterschied. Das Problem ist nicht die
                      Rechenweise, sondern dass eine Bank Geld gibt und mehr Geld zurückbekommt.
                    </p>
                    <Merksatz>
                      Null Prozent löst nichts, solange eine Bank zwischen dir und dem Auto steht.
                    </Merksatz>
                    <p>
                      Der Preisaufschlag selbst ist übrigens nicht das Problem. Er ist es nur, weil eine Bank
                      dahintersteht. Genau derselbe Aufschlag ist erlaubt, wenn der Händler ihn nimmt. Warum, steht im
                      Abschnitt zum Ratenkauf und ausführlich in{" "}
                      <L to="/blog/ratenzahlung-haram">Ratenkauf</L>.
                    </p>

                  </Inhalt>
                </section>

                <WerkzeugKasten
                  etikett="Vorlage"
                  titel="Vertrag prüfen, bevor du unterschreibst"
                  text="Die Klauseln, an denen ein Vertrag kippt, in einer Liste."
                  ziel="/vorlagen/vertrags-ampel/voll-6kd2"
                  knopf="Zum Halal Vertrags-Check"
                />

                <section className="mt-14">
                  <Ueber id="leasing-video" />
                  <Inhalt>
                    <p>
                      Leasing ist kein Kredit, sondern Miete, und wird deshalb anders beurteilt. Der Knackpunkt ist, wer bei einem Schaden haftet. Der halal Weg ist
                      meist ein Auto-Abo.
                    </p>
                    <Video
                      id={VIDEO_LEASING.id}
                      titel={VIDEO_LEASING.titel}
                      bild={VIDEO_LEASING.bild}
                      kapitel={KAPITEL_LEASING}
                    />
                    <p>
                      Wie du einen Vertrag Punkt für Punkt prüfst und was das Auto-Abo kostet, steht unter{" "}
                      <L to="/blog/ist-leasing-haram">Leasing ohne Zinsen: geht das halal?</L>
                    </p>
                    <WerkzeugKasten
                      etikett="Rechner"
                      titel="Leasingrate oder Depot: Was wäre aus deiner Rate geworden?"
                      text="Gib deine Rate ein und sieh, was daraus als Sparplan auf einen Halal ETF geworden wäre."
                      ziel="/blog/ist-leasing-haram#rechner"
                      knopf="Zum Leasing-Rechner"
                    />

                  </Inhalt>
                </section>

                <section className="mt-14">
                  <Ueber id="ratenkauf" />
                  <Inhalt>
                    <p>
                      Es gibt einen Weg, der nach Auffassung eines Gelehrten in Ordnung ist, und er ist der einfachste
                      von allen: Du kaufst das Auto direkt beim Händler und zahlst ihm den Kaufpreis in monatlichen Raten. Keine Bank, kein
                      Darlehen, ein Kaufvertrag zwischen zwei Personen.
                    </p>
                    <p>
                      Dass der Preis dabei höher liegt als bei sofortiger Zahlung, ist ausdrücklich erlaubt. Zeit darf
                      in einem Kaufvertrag Geld kosten, weil der Händler länger auf sein Geld wartet und in der
                      Zwischenzeit das Auto nicht mehr hat. Drei Bedingungen müssen aber stimmen:
                    </p>
                    <Schritte
                      schritte={[
                        {
                          titel: "Der Preis steht vor der Unterschrift fest",
                          text: "Der Händler nennt beide Preise, bevor irgendetwas unterschrieben wird: so viel bei sofortiger Zahlung, so viel in Raten. Ein Aufschlag, der erst später dazukommt, ist nicht erlaubt.",
                        },
                        {
                          titel: "Du entscheidest dich einmal",
                          text: "Du wählst eine der beiden Möglichkeiten, und dabei bleibt es. Ein Wechsel während der Laufzeit oder ein Preis, der sich mit der Zeit verändert, macht aus dem Kaufvertrag wieder ein Zinsgeschäft.",
                        },
                        {
                          titel: "Später zahlen darf nichts kosten",
                          text: "Wenn du in Verzug kommst, darf keine Gebühr und kein Aufschlag anfallen, der sich nach der Verzugsdauer richtet. Genau das ist der Punkt, an dem viele sonst ordentliche Verträge kippen.",
                        },
                      ]}
                    />
                    <Bild text="Ein Preis in bar, ein höherer Preis in Raten. Beide stehen vor der Unterschrift fest, du wählst einmal.">
                      <IlluRaten />
                    </Bild>
                    <Frage>Warum bietet das dann kaum ein Händler an?</Frage>
                    <p>
                      Aus einem Grund, der nichts mit Religion zu tun hat: Sein Geld ist über Jahre gebunden. Ein Händler, der ein Auto in
                      Raten verkauft, hat sein Geld erst in Jahren wieder und kann in der Zwischenzeit keine neuen
                      Autos einkaufen.
                    </p>
                    <p>
                      Dazu kommt das Zahlungsmanagement, also Erinnerungen und Mahnungen, wenn jemand
                      nicht zahlt. Für Banken ist das Tagesgeschäft, für ein Autohaus ist es Aufwand ohne Ertrag.
                    </p>
                    <Hinweis titel="Eine faire Erwartung an muslimische Händler">
                      <p>
                        Dass ein Händler Muslim ist, verpflichtet ihn nicht, dir das Auto in Raten zu verkaufen. Er
                        ist Autohändler, nicht Finanzierer. Fragen kostet nichts, und auf Bekanntschaftsebene lässt
                        sich manchmal etwas machen, etwa eine Zahlung in drei Schritten. Ein Anspruch darauf besteht
                        nicht.
                      </p>
                    </Hinweis>

                  </Inhalt>
                </section>

                <section className="mt-14">
                  <Ueber id="murabaha" />
                  <Inhalt>
                    <p>
                      Das zweite Modell, das Gelehrte für Fahrzeuge als tragfähig beschreiben, funktioniert über einen
                      Zwischenhändler. Es heißt <L to="/blog/halal-kredit">Murabaha</L> und ist in vielen Ländern die übliche Art, ein Auto zu
                      finanzieren.
                    </p>
                    <Begriff wort="Murabaha" arabisch="Murābaḥa">
                      Ein Verkauf mit offengelegtem Gewinnaufschlag. Der Zwischenhändler sagt dir, was er selbst
                      bezahlt hat und was er draufschlägt.
                    </Begriff>
                    <Schritte
                      schritte={[
                        { titel: "Du suchst dir ein Auto aus", text: "Beim Händler deiner Wahl, wie sonst auch." },
                        {
                          titel: "Das Finanzierungsunternehmen kauft es",
                          text: "Es zahlt den Kaufpreis und wird vollständiger Eigentümer. Nicht auf dem Papier, sondern wirklich: Es trägt ab jetzt das Risiko am Auto.",
                        },
                        {
                          titel: "Es verkauft es dir weiter",
                          text: "Mit einem offengelegten Aufschlag und in Raten. Du weißt, was das Auto gekostet hat und was der Aufschlag ist. Beides steht vor der Unterschrift fest.",
                        },
                      ]}
                    />
                    <Bild text="Der Zwischenhändler kauft erst selbst und verkauft dann weiter. Ohne diesen Zwischenschritt ist es ein Darlehen.">
                      <IlluMurabaha />
                    </Bild>
                    <p>
                      Bei Autos hat das einen praktischen Vorteil gegenüber Immobilien: Es entsteht keine zweite
                      Steuer. Grunderwerbsteuer macht Murabaha <L to="/blog/haus-kaufen-ohne-zinsen">beim Haus</L> teuer, beim Auto zahlt erst der
                      Endverbraucher bei der Anmeldung. Deshalb sagt ein Gelehrter, dass die Möglichkeiten bei Fahrzeugen
                      deutlich einfacher gegeben sind als bei Immobilien.
                    </p>
                    <Frage>Und ein Beteiligungsmodell, wie man es vom Hauskauf kennt?</Frage>
                    <p>
                      Theoretisch möglich, praktisch kaum. Ein Auto verursacht laufende Kosten, die der Partner
                      mittragen müsste, und es verliert schnell an Wert. Damit rechnet sich das Modell für keine
                      Seite. Auch in Ländern mit islamischen Banken läuft die Fahrzeugfinanzierung fast immer über
                      Murabaha, nicht über Beteiligung.
                    </p>

                  </Inhalt>
                </section>

                <section className="mt-14">
                  <Ueber id="eigentum-pruefen" />
                  <Inhalt>
                    <p>
                      Murabaha steht und fällt mit einem Punkt: Der Zwischenhändler muss das Auto wirklich besitzen,
                      bevor er es dir verkauft. Wenn er es nie besessen hat, hat er dir kein Auto verkauft, sondern
                      Geld geliehen. Und dann ist der Aufschlag Zins, egal wie er im Vertrag heißt.
                    </p>
                    <Merksatz>
                      Wer die Gewährleistung trägt, ist der Verkäufer. Alle anderen sind Geldgeber.
                    </Merksatz>
                    <p>
                      Das ist ein Test, den du selbst machen kannst, ohne den Vertrag zu verstehen. Frag: <B>Wenn in
                      drei Monaten das Getriebe kaputtgeht, zu wem gehe ich?</B> Kommt als Antwort der Name des
                      Autohauses, war das Finanzierungsunternehmen nie Eigentümer. Kommt der Name des
                      Finanzierungsunternehmens, hat es tatsächlich verkauft.
                    </p>
                    <Hinweis titel="Eine Garantieversicherung zählt nicht als Antwort">
                      <p>
                        Manche Anbieter erklären, sie verkauften Autos nur mit einer Garantieabsicherung über eine
                        Versicherung. Das ändert nichts. Die gesetzliche Gewährleistung bleibt beim Händler, und eine
                        zusätzliche Versicherung ist ein eigenes Produkt daneben, kein Eigentumsnachweis.
                      </p>
                    </Hinweis>
                    <Gegenueber
                      links={{
                        titel: "Echter Verkauf",
                        ton: "gruen",
                        punkte: [
                          "Der Anbieter kauft das Auto und wird eingetragen.",
                          "Bei einem Mangel bist du sein Kunde, nicht der des Autohauses.",
                          "Einkaufspreis und Aufschlag stehen beide im Vertrag.",
                          "Der Preis ändert sich nicht mehr, egal wie lange du zahlst.",
                        ],
                      }}
                      rechts={{
                        titel: "Umbenanntes Darlehen",
                        ton: "rot",
                        punkte: [
                          "Das Geld geht direkt vom Anbieter ans Autohaus.",
                          "Bei einem Mangel schickt man dich zum Autohaus.",
                          "Im Vertrag steht kein Einkaufspreis, nur eine Rate.",
                          "Es gibt eine Klausel für den Fall, dass du zu spät zahlst.",
                        ],
                      }}
                    />

                  </Inhalt>
                </section>

                <AutorAufruf
                  bild={eliasPortrait}
                  etikett="In die Praxis"
                  titel="Erst sparen, dann bar kaufen"
                  text="Bar kaufen ist der Weg ohne jedes Kleingedruckte. Brauchst du das Geld in ein, zwei Jahren, liegt es auf einem Girokonto ohne Zinsen sicher. Hast du mehr Zeit, kann es in einem Halal ETF arbeiten."
                  ziel="/vergleich/depot"
                  knopf={KNOPF}
                />

                <section className="mt-14">
                  <Ueber id="anbieter" />
                  <Inhalt>
                    <Frage>Gibt es einen Anbieter, bei dem ich einfach halal finanzieren kann?</Frage>
                    <p>
                      Ehrliche Antwort: Ein Gelehrter, der Anbieter selbst angeschrieben hat, kannte Ende 2025 in Deutschland kein Unternehmen, das eine geprüfte halal Auto-Finanzierung anbietet.
                    </p>
                    <p>
                      Es gibt Unternehmen, die es behaupten. Anfragen an sie blieben oft unbeantwortet oder wurden auf
                      eine FAQ-Seite verwiesen. Ein Anbieter, der von einem Gelehrten begleitet wurde, existiert nicht
                      mehr.
                    </p>
                    <p>
                      Es ist möglich, so ein Unternehmen aufzubauen, und es wäre nach deutschem Recht umsetzbar. Es
                      hat nur bisher niemand mit der nötigen Sorgfalt getan.
                    </p>
                    <Hinweis titel="Der Satz, der dich schützt">
                      <p>
                        Behauptet ein Autohaus, ein Händler oder ein Unternehmen, eine Halal-Fahrzeugfinanzierung
                        anzubieten: <B>frag nach dem Zertifikat</B>.
                      </p>
                      <p>
                        Es muss von einer anerkannten Stelle stammen, mit
                        Gelehrten, die man nachschlagen kann. Gibt es keins, Finger weg. Das Wort „halal“ ist in
                        Deutschland nicht geschützt, jeder darf es auf jedes Produkt schreiben.
                      </p>
                    </Hinweis>
                    <p>
                      Die typische Konstruktion, die dabei auffällt, ist simpel: Im Vertrag steht überall dort, wo
                      sonst „Zins“ stünde, jetzt „Profit“ oder „Gewinnanteil“. Sonst ändert sich nichts. Genau deshalb
                      hilft der Gewährleistungs-Test aus dem vorigen Abschnitt mehr als jede Broschüre.
                    </p>

                  </Inhalt>
                </section>

                <section className="mt-14">
                  <Ueber id="sonderfaelle" />
                  <Inhalt>
                    <Faelle
                      faelle={[
                        {
                          titel: "Leasing-Rückläufer, den die Bank selbst verkauft",
                          ton: "gelb",
                          wort: "kann gehen",
                          text: (
                            <>
                              Wenn ein Auto nach dem Leasing wirklich der Bank gehört und sie es dir in Raten
                              verkauft, ist das ein Verkauf zwischen zwei Personen und im Kern in Ordnung. Der Haken
                              liegt im Vertrag: Bankverträge enthalten Verzugszinsen und die Klausel, dass das Auto bis zur letzten Rate der Bank gehört. Darum bleibt auch dieser Vertrag problematisch.
                            </>
                          ),
                        },
                        {
                          titel: "Ballonrate und Schlussrate",
                          ton: "rot",
                          wort: "meist Darlehen",
                          text: (
                            <>
                              Niedrige monatliche Raten, am Ende eine höhere Schlussrate. Das ändert nur die Verteilung der
                              Zahlungen, nicht die Struktur. Steht eine Bank dahinter, bleibt es ein verzinstes
                              Darlehen. Kommt der Vertrag vom Händler ohne Bank, gelten die drei Bedingungen aus dem
                              Ratenkauf.
                            </>
                          ),
                        },
                        {
                          titel: "Leasing statt Kauf",
                          ton: "gelb",
                          wort: "eigenes Thema",
                          text: (
                            <>
                              Leasing ist kein Kredit, sondern Miete, und wird deshalb anders beurteilt. Der
                              Knackpunkt ist, wer bei einem Schaden haftet, den niemand verschuldet hat. Das steht
                              in <L to="/blog/ist-leasing-haram">Leasing ohne Zinsen: geht das halal?</L>
                            </>
                          ),
                        },
                        {
                          titel: "Der Händler vermittelt dir nur die Bank",
                          ton: "rot",
                          wort: "nein",
                          text: (
                            <>
                              Auch wenn der Vertrag im Autohaus unterschrieben wird: Wenn das Geld von einer Bank
                              kommt und der Händler dafür eine Provision bekommt, ist es eine Bankfinanzierung mit
                              einem Verkäufer als Vermittler.
                            </>
                          ),
                        },
                      ]}
                    />

                  </Inhalt>
                </section>

                <section className="mt-14">
                  <Ueber id="praktisch" />
                  <Inhalt>
                    <p>
                      Solange es keinen geprüften Anbieter gibt, bleibt der Weg unbequem, aber er ist gangbar. In der
                      Reihenfolge, in der die meisten ihn gehen:
                    </p>
                    <Checkliste
                      punkte={[
                        { art: "ja", text: "Ein günstigeres Auto bar kaufen. Der schnellste Weg aus der Frage heraus, und der einzige ohne jedes Kleingedruckte." },
                        { art: "ja", text: "Sparen und später bar kaufen. In der Zwischenzeit ein sehr günstiges Fahrzeug fahren oder auf öffentliche Verkehrsmittel ausweichen, wo es geht." },
                        { art: "ja", text: "Den Händler nach einem Ratenkauf ohne Bank fragen. Beim kleinen Gebrauchtwagenhändler klappt das eher als beim Vertragshaus." },
                        { art: "ja", text: "Ein zinsloses Darlehen im Umfeld. Bei Familie oder Freunden ist das die Form, die es tatsächlich gibt, ohne Aufschlag und ohne Vertragswerk." },
                        { art: "neutral", text: "Ein Auto von privat kaufen und in Raten zahlen, wenn der Verkäufer mitmacht. Selten, aber islamisch unproblematisch." },
                        { art: "nein", text: "Keine Bankfinanzierung, auch nicht mit null Prozent im Prospekt." },
                        { art: "nein", text: "Keine Halal-Finanzierung ohne Zertifikat einer anerkannten Stelle." },
                      ]}
                    />
                    <p>
                      {/* SEO106 (Linkplan): Linktext mit dem Zielwort des Rechners („sparrechner“). */}
                      Wann du den Kaufpreis zusammen hast, rechnet der <TL to="/sparzielrechner">Sparrechner</TL> aus: Kaufpreis und Betrag im
                      Monat eingeben, dann siehst du, wann du am Ziel bist.
                    </p>
                    <p>
                      Bis du genug gespart hast, kannst du das Geld halal anlegen. Welche Depots dafür passen, siehst du unter{" "}
                      <Link to="/vergleich/depot" className="font-medium text-primary underline underline-offset-2 hover:no-underline">
                        {ANKER_VERGLEICH["/vergleich/depot"]}
                      </Link>
                      .
                    </p>

                  </Inhalt>
                </section>

                <WerkzeugKasten
                  etikett="Rechner"
                  titel="Was kostet der Autokredit?"
                  text="Rechne aus, wie viel Zinsen in der Rate stecken. Danach siehst du, wie schnell du stattdessen sparst."
                  ziel="/kreditkostenrechner"
                  knopf="Zum Kreditkostenrechner"
                />

                <section className="mt-12">
                  <Ueber id="haeufige-fragen" />
                  <div className="mt-4 max-w-[664px] border-b border-border">
                    {FRAGEN.map((f, i) => (
                      <details key={f.frage} open={i === 0} className="group border-t border-border">
                        <summary className="flex min-h-[48px] cursor-pointer list-none items-start justify-between gap-4 py-4 [&::-webkit-details-marker]:hidden">
                          <h3 className="text-[18px] font-semibold leading-snug text-foreground">{f.frage}</h3>
                          <ChevronDown className="mt-1 h-4 w-4 shrink-0 text-foreground transition-transform group-open:rotate-180" aria-hidden />
                        </summary>
                        <p className="pb-5 text-[17px] leading-[1.65] text-foreground/75">{f.antwort}</p>
                      </details>
                    ))}
                  </div>
                </section>

                <section className="mt-12">
                  <Ueber id="naechster-schritt" />
                  <Text>
                    <p>
                      Brauchst du das Geld in ein, zwei Jahren, liegt es auf einem Girokonto ohne Zinsen sicher. Passende Konten stehen direkt hier drunter.
                    </p>
                    <p>
                      Hast du mehr Zeit, kannst du dein Erspartes bis zum Autokauf halal anlegen. Welches Depot das kann und keine Zinsen aufs Guthaben zahlt, siehst du unter{" "}
                      <TL to="/vergleich/depot">{ANKER_VERGLEICH["/vergleich/depot"]}</TL>.
                    </p>
                  </Text>
                </section>

                {/* SEO89 MUSS 9: Auto-Geld für die nächsten Jahre aufs Girokonto ohne Zinsen (Elias, WT 35), Kasten wie HalalKreditOhneZinsen.tsx */}
                <AnbieterKasten titel="Girokonten für Muslime" anbieter={GIROS} kreditWarnung />

                <aside className="mt-12 border border-border p-5 md:p-6" aria-labelledby="ueber-den-autor">
                  <Etikett>
                    <span id="ueber-den-autor">Über den Autor</span>
                  </Etikett>
                  <div className="mt-3 flex flex-col gap-4 sm:flex-row">
                    <img src={eliasPortrait} alt="Elias El-Gendy" width={72} height={72} loading="lazy" className="h-[72px] w-[72px] shrink-0 object-cover" />
                    <div>
                      <p className="text-[17px] font-semibold text-foreground">
                        <Link to="/ueber-mich" className="hover:text-primary">
                          Elias El-Gendy
                        </Link>
                      </p>
                      <p className="mt-1 text-[15px] leading-relaxed text-foreground/75">{BIO}</p>
                      <p className="mt-1 flex flex-wrap gap-x-5 text-[15px] [&>a]:inline-flex [&>a]:min-h-[44px] [&>a]:items-center">
                        <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="font-medium text-primary hover:underline">
                          LinkedIn
                        </a>
                        <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" className="font-medium text-primary hover:underline">
                          Instagram
                        </a>
                        <a href={YOUTUBE} target="_blank" rel="noopener noreferrer" className="font-medium text-primary hover:underline">
                          YouTube
                        </a>
                      </p>
                    </div>
                  </div>
                </aside>

                <aside className="mt-10" aria-labelledby="passt-dazu">
                  <p id="passt-dazu" className="font-titel text-[22px] text-foreground">
                    Passt dazu
                  </p>
                  <ul className="mt-3 grid gap-3 sm:grid-cols-2">
                    {PASST_DAZU.map((p) => (
                      <li key={p.to}>
                        <Link to={p.to} className="block h-full border border-border p-4 transition-colors hover:border-primary">
                          <span className="block text-[16px] font-semibold text-foreground">{p.name}</span>
                          <span className="mt-1 block text-[14px] text-muted-foreground">{p.text}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </aside>

                <footer className="mt-8">
                  <p className="text-[13px] leading-relaxed text-muted-foreground">
                    * Werbung: Eröffnest du über meinen Link ein Depot oder Konto, bekomme ich eine Provision, ohne Mehrkosten für dich.
                  </p>
                  <p className="mt-3 text-[13px] leading-relaxed text-muted-foreground">{RECHTSHINWEIS}</p>
                </footer>
              </div>
            </article>
          </div>
        </div>
      </div>
    </main>
  );
};

export default AutoKaufenOhneZinsen;
