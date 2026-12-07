import type { ReactNode } from "react";
import Seo from "@/components/Seo";
import { BIO, INSTAGRAM, LINKEDIN_FIRMA, PROFILE, SITE, TL, YOUTUBE } from "@/components/blog/bausteine";
import { Fliesstext, FragenOffen, H2, H3, MATCH_ZIEL, RuhigeTabelle, brotkrumenSchema, faqSchema, topDrei, type Frage } from "@/components/blog/bausteine2";
import {
  Base44Aufruf,
  Base44AufrufRechts,
  Base44Inhalt,
  Base44Kopf,
  Base44Link,
  Base44SatzAufruf,
  Base44Schluss,
  Base44Seite,
  Base44Titelbild,
  PartnerHinweis,
  SELBSTTEST_TEXT,
  type InhaltEintrag,
  selbsttestTitel,
} from "@/components/blog/bestenlisteBase44";
import { TITELBILD_F_JPG } from "@/data/titelbilder";
import { ANKER_VERGLEICH } from "@/data/ankertexte";
import { depotAnzeige } from "@/data/anzeige/depot";
import { zinsHinweis } from "@/data/zinsHinweise";
import type { RohAnbieter } from "@/data/vergleichHelfer";
import { anzahl, depotAnzahl, depotNote, depotReihe } from "@/data/depotRatgeber";
import { TITEL as HALAL_INVESTIEREN_TITEL } from "./HalalInvestieren";
import { TITEL as HALAL_ETF_TITEL } from "./HalalEtf";
import { TITEL as TRADE_REPUBLIC_TITEL } from "./TradeRepublicHalal";

/**
 * /blog/traders-place-erfahrungen (SEO107 Nacht, Bau-Helfer N1, 06.12.2026), Zeile N01 der Bauliste, Art „Anbieter-Beitrag: Erfahrungen“ (05-system.md 3.3),
 * gebaut im Aufbau von KtBankHalal.tsx und NorisbankErfahrungen.tsx. Hauptwort „traders place erfahrungen“ (1.600 Suchen im Monat, Semrush).
 * Traders Place liegt im Depot-Vergleich auf Platz 4 (Daten), die Nr. 1 ist S Broker (Partner). Die Kundenstimmen sind überwiegend kritisch: Die Seite sagt das sachlich
 * und führt mit Block 3, Karte rechts und Schluss zur Nr. 1 des Depot-Vergleichs (Auftrag N1), nicht zu Traders Place.
 *
 * Erfahrungen nur aus öffentlichen Quellen, am 06.12.2026 selbst gelesen (Quellenblatt data/seo/nacht-2026-12-06/quellen-traders-place.md): App Store, Trustpilot,
 * Finanztip, Finanzfluss, dazu die Startseite des Anbieters. Höchstens drei wörtliche Zitate je Quelle, unter 25 Wörtern, mit Datum und ohne Namen.
 * Nie „getestet“, nie „meine Erfahrung“: Ob Elias ein Depot hat, steht hier nicht (Auftrag N1).
 * Kosten, Plätze, Halal-Zählungen und Zinsen laut Anbieter kommen aus den Daten des Depot-Vergleichs (depotAnzeige, depotRatgeber.ts, zinsHinweise.ts), nichts ist abgetippt.
 * Keine Prämie und kein Bonus: Die Daten des Vergleichs führen bei Traders Place keine. Kein Halal-Urteil.
 */

const PFAD = "/blog/traders-place-erfahrungen";
const URL_VOLL = `${SITE}${PFAD}`;
const DEPOT = "/vergleich/depot";
const ANKER_DEPOT = ANKER_VERGLEICH[DEPOT];
const HI_SEITE = "/blog/halal-investieren";
const ETF_SEITE = "/blog/halal-etf";
const TR_SEITE = "/blog/trade-republic-halal";
const STAND = "06.12.2026";

/** Quellen der Seite, alle am 06.12.2026 gelesen. */
export const TP_QUELLEN = {
  appStore: "https://apps.apple.com/de/app/traders-place/id6450201119",
  trustpilot: "https://de.trustpilot.com/review/tradersplace.de",
  trustpilotEinSterne: "https://de.trustpilot.com/review/tradersplace.de?stars=1",
  trustpilotFuenfSterne: "https://de.trustpilot.com/review/tradersplace.de?stars=5",
  finanztip: "https://www.finanztip.de/erfahrungen/traders-place/",
  finanzfluss: "https://www.finanzfluss.de/vergleich/depot/",
  startseite: "https://www.tradersplace.de/",
} as const;

/** Zahlen aus den gelesenen Seiten (Abruf 06.12.2026), fest im Text; der Test hält sie gegen den Text. */
export const BEWERTUNGEN = {
  appStore: { note: "4,4", anzahl: "2.240" },
  trustpilot: { note: "2,2", anzahl: "264", fuenf: "30", eins: "47" },
  finanztip: { berichte: "189", positiv: "22", negativ: "72" },
  finanzfluss: { note: "4,7", produkte: "74", ios: "4,4", android: "3,8" },
} as const;

export const TITEL = "Traders Place Erfahrungen 2026: was Kunden über Depot, App und Service sagen";
export const TITLE_TAG = "Traders Place Erfahrungen 2026: Kosten, App und Kritik";
export const META = `Traders Place Erfahrungen: Was Kunden im App Store und bei Trustpilot sagen, was das Depot kostet und welchen Platz es in meinem Vergleich von ${depotAnzahl} Depots hat.`;
const VEROEFFENTLICHT = { text: "06.12.2026", iso: "2026-12-06T09:00:00+01:00" };
const AKTUALISIERT = { text: "06.12.2026", iso: "2026-12-06T09:00:00+01:00" };
export { VEROEFFENTLICHT, AKTUALISIERT };
const RECHTSHINWEIS = `Dieser Beitrag dient zu Bildungszwecken und ist keine Anlageberatung. Bewertungen und Konditionen wie am ${STAND} gelesen. Investitionen in Wertpapiere sind mit Risiken verbunden, bis hin zum Totalverlust. Preise und Bedingungen kann der Anbieter ändern.`;
const TABELLE_KLASSE =
  "[&_tbody_th]:font-medium [&_tbody_th]:text-[hsl(var(--blog-dunkel))] dark:[&_tbody_th]:text-foreground [&_figcaption]:mt-3 [&_figcaption]:text-[16px] [&_figcaption]:leading-6 [&_figcaption]:text-[hsl(var(--blog-text))]";

/* ------------------------------------------------------------------ */
/* Daten                                                               */
/* ------------------------------------------------------------------ */

const finde = (id: string): RohAnbieter => {
  const a = depotAnzeige.find((x) => x.id === id) as RohAnbieter | undefined;
  if (!a) throw new Error(`${id} fehlt im Depot-Vergleich`);
  return a;
};
export const TP_ID = "traders-place-depot";
const tp = finde(TP_ID);
export const TP_PLATZ = depotReihe.findIndex((a) => a.id === TP_ID) + 1;
/** Die Nr. 1 des Depot-Vergleichs mit ihrem Partnerlink (/out/…); der Name kommt aus den Daten, nie von Hand. */
const NR_EINS = topDrei()[0].anbieter;
const NR_EINS_PLATZ = topDrei()[0].platz;
const note = (id: string) => String(depotNote.get(id) ?? "").replace(".", ",");
const NR_EINS_LOGO = { id: NR_EINS.id, name: NR_EINS.name, domain: NR_EINS.domain };
const TP_LOGO = { id: tp.id, name: tp.name, domain: tp.domain };
const SCHLUSS = { titel: "Das Depot auf Platz 1 meines Vergleichs", knopfText: "Ich möchte starten", ziel: NR_EINS.link!, partner: true };
/**
 * Die drei vorderen Anbieter mit Partnerlink außer Traders Place selbst, mit ihrem echten Platz im Vergleich. Seit 07.12.2026 (Regel 20) steht Traders Place nach Formel
 * unter den ersten Plätzen; ein Aufruf zu ihm selbst gibt es auf dieser Seite nie. Plätze ohne Partnerlink (Trading 212) kommen als Platz vor, nicht als Aufruf.
 */
const ALTERNATIVEN = depotReihe
  .filter((a) => a.link && a.id !== TP_ID)
  .slice(0, 3)
  .map((a) => ({ anbieter: a, platz: depotReihe.findIndex((x) => x.id === a.id) + 1 }));

const w = (a: RohAnbieter, feld: string) => String(a.werte[feld] ?? "");
/** „0,95€ je Order unter 500€“ wird „0,95 € je Order unter 500 €“. */
const eur = (s: string) => s.replace(/(\d)\s?€/g, "$1 €");
const sterne = (s: unknown) => String(s ?? "").replace(" / 5", "");
const ZINS_SATZ = zinsHinweis("depot", tp) ?? "";
const TP_ETF = anzahl(tp, "halalEtfsFonds");
const TP_SUKUK = anzahl(tp, "halalSukuk");
const TP_ETC = anzahl(tp, "halalEdelmetalle");
const NR_ETF = anzahl(NR_EINS, "halalEtfsFonds");
/** „Nicht im Angebot: …“ aus dem Beleg der Halal-Zählung (Wertpapiersuche des Anbieters, 16.10.2026). */
const FEHLENDE_ETFS = (() => {
  const hinweis = (tp as unknown as { quellen?: { halalEtfsFonds?: { hinweis?: string } } }).quellen?.halalEtfsFonds?.hinweis ?? "";
  const m = /Nicht im Angebot: ([^.]+)\./.exec(hinweis);
  return m ? m[1].split(", ").slice(0, 2) : [];
})();
const KOSTEN_ZEILEN: { merkmal: string; wert: string }[] = [
  { merkmal: "Depotführung", wert: w(tp, "depotgebuehr") === "0€" ? "0 €" : eur(w(tp, "depotgebuehr")) },
  { merkmal: "Order", wert: eur(w(tp, "orderkosten")) },
  { merkmal: "ETF-Sparplan", wert: eur(w(tp, "etfSparplanKosten")) },
  { merkmal: "Aktien-Sparplan", wert: eur(w(tp, "aktienSparplanKosten")) },
  { merkmal: "Sparrate", wert: eur(w(tp, "sparrate")) },
  { merkmal: "Sparplan-Intervalle", wert: w(tp, "intervalle") },
  { merkmal: "Handelsplätze", wert: w(tp, "handelsplaetze") },
  { merkmal: "Kapitalertragsteuer", wert: tp.werte.kapest === true ? "wird abgeführt" : "nicht abgeführt" },
  { merkmal: "Kundenservice", wert: w(tp, "kundenservice") },
  { merkmal: "Depotführende Bank", wert: w(tp, "bank") },
];

export const H = {
  kurz: { id: "kurz-gesagt", text: "Kurz gesagt" },
  kunden: { id: "was-sagen-kunden", text: "Was sagen Kunden über Traders Place?" },
  lob: { id: "was-kunden-loben", text: "Was Kunden loben" },
  kritik: { id: "was-kunden-kritisieren", text: "Was Kunden kritisieren" },
  app: { id: "wie-gut-ist-die-app", text: "Wie gut ist die Traders Place App?" },
  service: { id: "wie-gut-ist-der-kundenservice", text: "Wie gut ist der Kundenservice von Traders Place?" },
  kosten: { id: "was-kostet-das-depot", text: "Was kostet das Depot bei Traders Place?" },
  finanzfluss: { id: "finanzfluss-note", text: "Wie schneidet Traders Place bei Finanzfluss ab?" },
  zinsen: { id: "zinsen-aufs-guthaben", text: "Zahlt Traders Place Zinsen aufs Guthaben?" },
  uebertrag: { id: "depotuebertrag", text: "Wie klappt der Depotübertrag zu Traders Place?" },
  sicher: { id: "wer-fuehrt-das-depot", text: "Wer führt das Depot bei Traders Place?" },
  muslime: { id: "fuer-muslime-geeignet", text: "Ist Traders Place für Muslime geeignet?" },
  fuerWen: { id: "fuer-wen-passt-traders-place", text: "Für wen passt Traders Place?" },
  alternativen: { id: "alternativen", text: "Welche Alternativen zu Traders Place gibt es?" },
  fragen: { id: "haeufige-fragen", text: "Häufige Fragen" },
} as const;

const INHALT: InhaltEintrag[] = [
  { id: H.kurz.id, titel: H.kurz.text },
  { id: H.kunden.id, titel: H.kunden.text },
  { id: H.lob.id, titel: H.lob.text, tief: true },
  { id: H.kritik.id, titel: H.kritik.text, tief: true },
  { id: H.app.id, titel: H.app.text },
  { id: H.service.id, titel: H.service.text },
  { id: H.kosten.id, titel: H.kosten.text },
  { id: H.finanzfluss.id, titel: H.finanzfluss.text },
  { id: H.zinsen.id, titel: H.zinsen.text },
  { id: H.uebertrag.id, titel: H.uebertrag.text },
  { id: H.sicher.id, titel: H.sicher.text },
  { id: H.muslime.id, titel: H.muslime.text },
  { id: H.fuerWen.id, titel: H.fuerWen.text },
  { id: H.alternativen.id, titel: H.alternativen.text },
  { id: H.fragen.id, titel: H.fragen.text },
];

const extern = (href: string, text: ReactNode) => (
  <a href={href} target="_blank" rel="noopener noreferrer">
    {text}
  </a>
);

/** Name eines Depots im Text: mit Partnerlink und Sternchen, wo die Daten einen haben, sonst als reiner Name. */
const NameLink = ({ anbieter }: { anbieter: RohAnbieter }) =>
  anbieter.link ? (
    <Base44Link href={anbieter.link} partner>
      {anbieter.name}*
    </Base44Link>
  ) : (
    <>{anbieter.name}</>
  );

const FRAGEN: Frage[] = [
  {
    frage: "Ist Traders Place seriös?",
    antwort: [
      <>
        Traders Place nennt sich auf der {extern(TP_QUELLEN.startseite, "Startseite")} ein deutsches Wertpapierinstitut. Depot und Verrechnungskonto führt die {w(tp, "bank")}.
      </>,
      "Wie die Kunden den Anbieter erleben, steht oben mit Quelle und Datum.",
    ],
  },
  {
    frage: "Wie gut ist Traders Place bei Trustpilot?",
    antwort: [
      <>
        Bei {extern(TP_QUELLEN.trustpilot, "Trustpilot")} hat Traders Place {BEWERTUNGEN.trustpilot.note} von 5 Sternen aus {BEWERTUNGEN.trustpilot.anzahl} Bewertungen (Stand {STAND}).
      </>,
      `${BEWERTUNGEN.trustpilot.eins} % der Bewertungen geben einen Stern, ${BEWERTUNGEN.trustpilot.fuenf} % fünf Sterne. Trustpilot vermerkt, dass der Anbieter um Bewertungen bittet.`,
    ],
  },
  {
    frage: "Was kostet ein Depot bei Traders Place?",
    antwort: [
      `Die Depotführung kostet ${KOSTEN_ZEILEN[0].wert}. Die Order kostet ${KOSTEN_ZEILEN[1].wert}.`,
      <>
        Alle Zahlen stammen aus meinem Vergleich, Stand {AKTUALISIERT.text}. Die Preise des Anbieters stehen in seinem Konditionen-Bereich auf der {extern(TP_QUELLEN.startseite, "Startseite")}.
      </>,
    ],
  },
  {
    frage: "Kann ich bei Traders Place einen Sparplan anlegen?",
    antwort: [
      `Ja. Die Sparrate liegt laut meinem Vergleich bei ${KOSTEN_ZEILEN[4].wert}.`,
      `Die Intervalle sind: ${w(tp, "intervalle")}. Einen ETF-Sparplan führt der Anbieter für ${KOSTEN_ZEILEN[2].wert}.`,
    ],
  },
  {
    frage: "Wie gut ist die App von Traders Place?",
    antwort: [
      <>
        Im {extern(TP_QUELLEN.appStore, "App Store")} steht die App bei {BEWERTUNGEN.appStore.note} von 5 Sternen aus {BEWERTUNGEN.appStore.anzahl} Bewertungen (Stand {STAND}).
      </>,
      "Kunden kritisieren bei Finanztip vor allem Ausfälle und die Übersicht. Mehr steht oben unter „Wie gut ist die Traders Place App?“.",
    ],
  },
  {
    frage: "Wo steht Traders Place im Vergleich?",
    antwort: [
      `Traders Place liegt in meinem Vergleich auf Platz ${TP_PLATZ} von ${depotAnzahl} Depots. Auf Platz 1 steht ${NR_EINS.name}.`,
      <>
        Alle {depotAnzahl} Depots mit Kosten und Halal ETFs siehst du hier: <TL to={DEPOT}>{ANKER_DEPOT}</TL>.
      </>,
    ],
  },
  {
    frage: "Gibt es bei Traders Place eine Prämie für Neukunden?",
    antwort: [
      "In meinem Vergleich führe ich bei Traders Place keine Prämie.",
      "Preise und Aktionen kann der Anbieter jederzeit ändern. Maßgeblich sind seine Angaben.",
    ],
  },
  {
    frage: "Zahlt Traders Place Zinsen aufs Guthaben?",
    antwort: ["Das Verrechnungskonto zahlt keine Zinsen aufs Guthaben.", ZINS_SATZ],
  },
];

const graph = () => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BlogPosting",
      "@id": `${URL_VOLL}#beitrag`,
      headline: TITEL,
      description: META,
      image: `${SITE}${TITELBILD_F_JPG}`,
      mainEntityOfPage: URL_VOLL,
      url: URL_VOLL,
      author: { "@id": `${SITE}/ueber-mich#elias` },
      publisher: { "@id": `${SITE}/#organization` },
      isPartOf: { "@type": "Blog", "@id": `${SITE}/blog#blog`, name: "finanzmuslim Blog", url: `${SITE}/blog` },
      about: { "@type": "Organization", name: "Traders Place", url: TP_QUELLEN.startseite },
      datePublished: VEROEFFENTLICHT.iso,
      dateModified: AKTUALISIERT.iso,
      inLanguage: "de",
    },
    faqSchema(FRAGEN, URL_VOLL),
    brotkrumenSchema({ rubrik: "Depot", rubrikZiel: DEPOT, titel: TITEL, url: URL_VOLL, pfadName: "Blog" }),
    {
      "@type": "Person",
      "@id": `${SITE}/ueber-mich#elias`,
      name: "Elias El-Gendy",
      jobTitle: "Gründer von finanzmuslim",
      description: BIO,
      url: `${SITE}/ueber-mich`,
      image: `${SITE}/elias-el-gendy.webp`,
      email: "elias@finanzmuslim.com",
      worksFor: { "@id": `${SITE}/#organization` },
      knowsAbout: ["Halal Investieren", "Islamic Finance", "Depot", "ETF-Sparplan", "Riba"],
      sameAs: PROFILE,
    },
    {
      "@type": "Organization",
      "@id": `${SITE}/#organization`,
      name: "finanzmuslim",
      url: SITE,
      logo: `${SITE}/apple-touch-icon.png`,
      description: "Bildung für islamkonformes (halal) Investieren: Guides, Rechner und Kriterien-Checks für Muslime in Deutschland.",
      founder: { "@id": `${SITE}/ueber-mich#elias` },
      contactPoint: { "@type": "ContactPoint", email: "elias@finanzmuslim.com", contactType: "customer support" },
      sameAs: [INSTAGRAM, "https://www.tiktok.com/@finanz.muslim", YOUTUBE, LINKEDIN_FIRMA],
    },
  ],
});

const TradersPlaceErfahrungen = () => (
  <main className="bg-background">
    <Seo title={TITLE_TAG} description={META} path={PFAD} image={`${SITE}${TITELBILD_F_JPG}`} jsonLd={graph()} />
    <Base44Seite
      kopf={
        <Base44Kopf
          titel={TITEL}
          bild={<Base44Titelbild alt="Das Zeichen von finanzmuslim auf blauer Fläche" />}
          veroeffentlicht={VEROEFFENTLICHT}
          aktualisiert={AKTUALISIERT}
          url={URL_VOLL}
          rubrik="Depot"
          rubrikZiel={DEPOT}
        />
      }
      inhalt={<Base44Inhalt eintraege={INHALT} immerKleben />}
      rechts={<Base44AufrufRechts {...SCHLUSS} logo={NR_EINS_LOGO} />}
      schluss={<Base44Schluss {...SCHLUSS} anbieter={NR_EINS.name} logo={NR_EINS_LOGO} />}
      fuss={<p className="max-w-[760px] text-[13px] leading-relaxed text-muted-foreground">{RECHTSHINWEIS}</p>}
    >
      {/* Antwort zuerst: Schnitt je Quelle mit Zahl, Zins laut Anbieter, dann der Platz im Vergleich. */}
      <Fliesstext>
        <p data-antwort-zuerst="">
          Traders Place Erfahrungen: Die App hat im {extern(TP_QUELLEN.appStore, "App Store")} {BEWERTUNGEN.appStore.note} von 5 Sternen aus {BEWERTUNGEN.appStore.anzahl} Bewertungen, der Anbieter bei{" "}
          {extern(TP_QUELLEN.trustpilot, "Trustpilot")} {BEWERTUNGEN.trustpilot.note} aus {BEWERTUNGEN.trustpilot.anzahl} (Stand {STAND}). Zinsen aufs Guthaben zahlt das Verrechnungskonto nicht. In
          meinem Vergleich von {depotAnzahl} Depots liegt es auf Platz {TP_PLATZ}.
        </p>
      </Fliesstext>

      <section>
        <H2 id={H.kurz.id}>{H.kurz.text}</H2>
        <Fliesstext>
          <ul>
            <li>
              <strong>Bewertungen:</strong> App Store {BEWERTUNGEN.appStore.note} von 5, Trustpilot {BEWERTUNGEN.trustpilot.note} von 5. Bei Finanztip sind {BEWERTUNGEN.finanztip.positiv} % der{" "}
              {BEWERTUNGEN.finanztip.berichte} Berichte positiv, {BEWERTUNGEN.finanztip.negativ} % negativ.
            </li>
            <li>
              <strong>Lob:</strong> Kunden loben die niedrigen Kosten und die breite Auswahl. Die Depotführung kostet {KOSTEN_ZEILEN[0].wert}.
            </li>
            <li>
              <strong>Kritik:</strong> Kunden klagen über Ausfälle und Login-Probleme im November 2026, über späte Echtzeitüberweisungen und über einen langsamen Kundenservice.
            </li>
            <li>
              <strong>Platz im Vergleich:</strong> Traders Place liegt auf Platz {TP_PLATZ} von {depotAnzahl}. Auf Platz {NR_EINS_PLATZ} steht {NR_EINS.name}.
            </li>
            <li>
              <strong>Für wen:</strong> Für Anleger, denen niedrige Kosten wichtiger sind als ein immer erreichbarer Zugang. Lies vorher die Kritik unten.
            </li>
          </ul>
          <p>
            Alle {depotAnzahl} Depots nebeneinander siehst du hier: <TL to={DEPOT}>{ANKER_DEPOT}</TL>.
          </p>
        </Fliesstext>
      </section>

      {/* Block 1 (05-system Regel 15 a): Top 3 der Depots, zum Freebie, vor der ersten H2 der Antworten. */}
      <Base44Aufruf erster form="top3" titel={`Meine Top 3 Depots aus ${depotAnzahl}`} knopfText="Zu meiner Top 3" stelle="text-frueh" />

      <section>
        <H2 id={H.kunden.id}>{H.kunden.text}</H2>
        <Fliesstext>
          <p>
            Ich zeige dir, was Kunden öffentlich schreiben, jeweils mit Quelle. Gelesen habe ich sie am {STAND}.
          </p>
        </Fliesstext>
        <div className={TABELLE_KLASSE}>
          <RuhigeTabelle
            merkmalTitel="Quelle"
            kompakt
            beschriftung="Bewertungen von Traders Place nach Quelle: Schnitt und Zahl der Bewertungen"
            spalten={["Schnitt", "Zahl"]}
            zeilen={[
              { schluessel: "app-store", merkmal: "App Store (App)", werte: [`${BEWERTUNGEN.appStore.note} von 5`, `${BEWERTUNGEN.appStore.anzahl} Bewertungen`] },
              { schluessel: "trustpilot", merkmal: "Trustpilot", werte: [`${BEWERTUNGEN.trustpilot.note} von 5`, `${BEWERTUNGEN.trustpilot.anzahl} Bewertungen`] },
              {
                schluessel: "finanztip",
                merkmal: "Finanztip",
                werte: ["keine Gesamtnote", `${BEWERTUNGEN.finanztip.berichte} Berichte: ${BEWERTUNGEN.finanztip.positiv} % positiv, ${BEWERTUNGEN.finanztip.negativ} % negativ`],
              },
              {
                schluessel: "finanzfluss",
                merkmal: "Finanzfluss (Redaktion)",
                werte: [`Note ${BEWERTUNGEN.finanzfluss.note}, sehr gut`, `Platz 1 von ${BEWERTUNGEN.finanzfluss.produkte} Produkten in ihrer Liste „Depot“, Stand 5. Dezember 2026`],
              },
            ]}
            quelle={
              <>
                Abruf am {STAND}: {extern(TP_QUELLEN.appStore, "App Store")}, {extern(TP_QUELLEN.trustpilot, "Trustpilot")}, {extern(TP_QUELLEN.finanztip, "Finanztip")} und{" "}
                {extern(TP_QUELLEN.finanzfluss, "Finanzfluss")}.
              </>
            }
          />
        </div>
        <Fliesstext>
          <p>
            Bei Trustpilot liegt der Schnitt bei {BEWERTUNGEN.trustpilot.note} aus {BEWERTUNGEN.trustpilot.anzahl} Bewertungen: {BEWERTUNGEN.trustpilot.eins} % geben einen Stern und {BEWERTUNGEN.trustpilot.fuenf} % fünf Sterne. Bei
            Finanztip sind {BEWERTUNGEN.finanztip.negativ} % der {BEWERTUNGEN.finanztip.berichte} Berichte negativ. Im App Store liegt die App bei {BEWERTUNGEN.appStore.note} aus {BEWERTUNGEN.appStore.anzahl}.
          </p>
          <p>Trustpilot vermerkt, dass der Anbieter um Bewertungen bittet. Laut Trustpilot hat der Anbieter alle negativen Bewertungen beantwortet, meist innerhalb von 48 Stunden.</p>
          <p>
            Bei Bankingcheck und bei Kritische Anleger konnte ich am {STAND} keine Bewertungen zu Traders Place abrufen. Auch Bewertungen bei Google Play konnte ich nicht abrufen.
          </p>
        </Fliesstext>

        <H3 id={H.lob.id}>{H.lob.text}</H3>
        <Fliesstext>
          <p>
            Am häufigsten loben Kunden die Kosten. Bei {extern(TP_QUELLEN.finanztip, "Finanztip")} schreibt ein Kunde am 08.10.2026: „Die Gebühren sind attraktiv, die Bedienung ist einfach und die Abwicklung läuft zuverlässig.“
          </p>
          <p>
            Auch kritische Berichte erkennen die Preise an (Finanztip 24.11.2026, 14.11.2026). Am 01.09.2026 heißt es: „Die Kosten sind niedrig, das ist sicher ein wichtiger Pluspunkt. Aber das Handling ist umständlich.“
          </p>
          <p>
            Auf {extern(TP_QUELLEN.trustpilotFuenfSterne, "Trustpilot")} schreibt ein Kunde am 22.10.2026: „Sehr breite und gute Handelsmöglichkeiten bei extrem geringen Kosten“.
          </p>
          <p>
            Zum Service gibt es einzelne gute Berichte. Am 08.10.2026 nennen zwei Kunden bei Finanztip schnelle und kompetente Antworten, auch im Chat. Auf Trustpilot steht am 05.10.2026, ein Problem sei in wenigen Minuten gelöst worden.
          </p>
        </Fliesstext>

        <H3 id={H.kritik.id}>{H.kritik.text}</H3>
        <Fliesstext>
          <p>
            Am häufigsten klagen Kunden über Ausfälle und den Login. Auf {extern(TP_QUELLEN.trustpilotEinSterne, "Trustpilot")} schreibt ein Kunde am 18.11.2026: „Weder ist ein einloggen über die App, noch über die Webseite möglich.“
          </p>
          <p>
            Bei Finanztip berichten Kunden am 17.11.2026, am 18.11.2026 und am 19.11.2026 von Ausfällen. Am 24.11.2026 steht, die SMS-TAN für den Login komme nicht an.
          </p>
          <p>
            Dazu kommen späte Überweisungen. Bei Finanztip schreibt ein Kunde am 23.11.2026: „Immer wieder Probleme beim Einloggen. Echtzeitüberweisungen kommen einen Tag später an.“
          </p>
          <p>Am 01.12.2026 nennt ein Kunde einen Systemausfall, der eine Überweisung um zwei Tage verzögerte. Ähnliches steht am 19.11.2026.</p>
          <p>
            Zum Service schreibt ein Kunde auf Trustpilot am 23.11.2026: „Instabil, unzuverlässig und im Kundenservice viel zu langsam.“ Weitere Berichte nennen lange Bearbeitungszeiten (Finanztip 05.11.2026, 06.11.2026, 29.10.2026).
          </p>
          <p>
            Weitere Themen sind die Übersicht in der App (Finanztip 11.09.2026, 14.09.2026, 11.11.2026, 23.11.2026, 01.12.2026) und Sparpläne, die nicht zum gewählten Betrag ausgeführt wurden (Finanztip 12.11.2026).
          </p>
          <p>
            Der Anbieter antwortet auf {extern(TP_QUELLEN.trustpilotEinSterne, "Trustpilot")} am 19.11.2026 auf die Bewertung vom 18.11.2026: Seine Trading-Anwendung sei vorübergehend nur eingeschränkt verfügbar gewesen, er entschuldige sich.
          </p>
          <p>Dieselbe Antwort steht am 25.11.2026 unter der Bewertung vom 23.11.2026.</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.app.id}>{H.app.text}</H2>
        <Fliesstext>
          <p>
            Im {extern(TP_QUELLEN.appStore, "App Store")} steht die App „Traders Place“ bei {BEWERTUNGEN.appStore.note} von 5 Sternen aus {BEWERTUNGEN.appStore.anzahl} Bewertungen, aktuell in Version 4.7.4.
            Bewertungen bei Google Play konnte ich am {STAND} nicht abrufen.
          </p>
          <p>
            Für die Android-App führt mein Vergleich {sterne(tp.werte.appAndroid)} von 5, {extern(TP_QUELLEN.finanzfluss, "Finanzfluss")} {BEWERTUNGEN.finanzfluss.android} von 5, jeweils ohne die Zahl der Bewertungen. Finanzfluss nennt für iOS {BEWERTUNGEN.finanzfluss.ios} von 5.
          </p>
          <p>Kunden bei Finanztip kritisieren die App als unübersichtlich und nennen am 11.09.2026 eine Grafik, die nicht zum angezeigten Depotwert passt, und Anhänge, die sich nicht herunterladen lassen.</p>
          <p>Am 23.11.2026 schreibt ein Kunde, die App hake fast täglich. Am 01.12.2026 nennt ein Kunde sie unausgereift. Am 08.10.2026 nennt ein Kunde die Bedienung dagegen einfach.</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.service.id}>{H.service.text}</H2>
        <Fliesstext>
          <p>
            Zum Service gibt es Stimmen in beide Richtungen. Laut meinem Vergleich erreichst du Traders Place per {w(tp, "kundenservice")}.
          </p>
          <p>
            Bei {extern(TP_QUELLEN.finanztip, "Finanztip")} schreiben Kunden am 06.11.2026 von vorgefertigten Antworten im Chat und von tagelangem Warten auf eine Reaktion. Am 09.11.2026 steht, eine Wertpapierabrechnung dauere mehrere Tage.
          </p>
          <p>
            Am 29.10.2026 heißt es, die Bearbeitungszeiten seien lausig und eine Transaktion dauere ewig. Am 18.11.2026 schreibt ein Kunde, bei einem Ausfall habe er mehrfach falsche Auskünfte zur Erreichbarkeit erhalten.
          </p>
          <p>Auf Trustpilot schreibt ein Kunde am 26.11.2026, er warte seit drei Monaten auf den Kundenservice. Am 27.11.2026 steht dort, eine Reklamation werde nicht bearbeitet.</p>
          <p>
            Es gibt auch andere Stimmen: Am 08.10.2026 nennen Kunden bei Finanztip schnelle Antworten, und ein Rückruf habe bestens funktioniert. Wie viele Kunden das trifft, sagt keine der Quellen.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.kosten.id}>{H.kosten.text}</H2>
        <Fliesstext>
          <p>
            Die Depotführung kostet {KOSTEN_ZEILEN[0].wert}. Die Order kostet {KOSTEN_ZEILEN[1].wert}. Der Anbieter wirbt auf seiner {extern(TP_QUELLEN.startseite, "Startseite")} mit „Handle ab € 0,-“ zuzüglich marktüblicher Spreads.
          </p>
        </Fliesstext>
        <div className={TABELLE_KLASSE}>
          <RuhigeTabelle
            merkmalTitel="Merkmal"
            kompakt
            beschriftung="Das Depot von Traders Place: Depotführung, Order, Sparpläne, Handelsplätze, Service und depotführende Bank"
            spalten={["Traders Place"]}
            zeilen={KOSTEN_ZEILEN.map((z) => ({ schluessel: z.merkmal, merkmal: z.merkmal, werte: [z.wert] }))}
            quelle={`Angaben der Anbieter laut meinem Depot-Vergleich, Stand ${AKTUALISIERT.text}.`}
          />
        </div>
        <Fliesstext>
          <p>
            Für ETF-Sparpläne zahlst du {KOSTEN_ZEILEN[2].wert}. Einen Aktien-Sparplan führt der Anbieter für {KOSTEN_ZEILEN[3].wert}.
          </p>
          <p>
            Der Anbieter nennt seine Preise zuzüglich marktüblicher Spreads. Dazu kommen die Produktkosten der Fonds.
          </p>
        </Fliesstext>
      </section>

      <Base44Aufruf form="match" titel={selbsttestTitel("depot", depotAnzahl)} knopfText={SELBSTTEST_TEXT} ziel={MATCH_ZIEL} stelle="text-kurz" />

      <section>
        <H2 id={H.finanzfluss.id}>{H.finanzfluss.text}</H2>
        <Fliesstext>
          <p>
            {extern(TP_QUELLEN.finanzfluss, "Finanzfluss")} führt Traders Place im Depot-Vergleich auf Platz 1, mit der Note sehr gut ({BEWERTUNGEN.finanzfluss.note}). Die Liste umfasst {BEWERTUNGEN.finanzfluss.produkte} Produkte, Stand 5. Dezember 2026.
          </p>
          <p>
            Finanzfluss nennt eine kostenlose Depotführung, ETF-Sparpläne ab 1 € ohne Gebühr und Orders ab 500 € ohne Gebühr. Darunter fallen bei Finanzfluss 0,95 € an.
          </p>
          <p>Als Bank führt Finanzfluss die Baader Bank AG. Für die Apps nennt es iOS {BEWERTUNGEN.finanzfluss.ios} von 5 und Android {BEWERTUNGEN.finanzfluss.android} von 5.</p>
          <p>
            Finanzfluss nennt {BEWERTUNGEN.finanzfluss.note}, Trustpilot {BEWERTUNGEN.trustpilot.note}. Beide Zahlen stehen hier nebeneinander.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.zinsen.id}>{H.zinsen.text}</H2>
        <Fliesstext>
          <p>Das Verrechnungskonto zahlt keine Zinsen aufs Guthaben.</p>
          <p>{ZINS_SATZ}</p>
          <p>
            Zinsen auf Guthaben gibt es nur auf einem eigenen Zinskonto. Dafür brauchst du ein Depot bei Traders Place. Einzahlen kannst du nur von deinem Verrechnungskonto.
          </p>
          <p>Die Höhe der Zinsen dort nenne ich nicht, mein Vergleich führt sie für dieses Depot nicht.</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.uebertrag.id}>{H.uebertrag.text}</H2>
        <Fliesstext>
          <p>
            Zum Depotübertrag habe ich in den gelesenen Berichten nur Kritik gefunden. Bei {extern(TP_QUELLEN.finanztip, "Finanztip")} schreibt ein Kunde am 18.11.2026, der Übertrag von einem anderen Broker habe sehr lange gedauert.
          </p>
          <p>Am 05.11.2026 steht, ein bestehendes Depot einer anderen Bank lasse sich nicht per Service nach Traders Place wechseln. Ein Formular müsse der Kunde selbst finden und ausfüllen.</p>
          <p>
            Auf {extern(TP_QUELLEN.trustpilot, "Trustpilot")} schreibt ein Kunde am 26.11.2026, er warte wegen eines Depotumzugs seit drei Monaten auf den Kundenservice.
          </p>
          <p>Wenn du dein Depot umziehen willst, plane deshalb mehr Zeit ein. Wie lange es bei dir dauert, sagt keine der Quellen.</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.sicher.id}>{H.sicher.text}</H2>
        <Fliesstext>
          <p>
            Traders Place nennt sich auf der {extern(TP_QUELLEN.startseite, "Startseite")} ein deutsches Wertpapierinstitut. Depot und Verrechnungskonto führt die {w(tp, "bank")}.
          </p>
          <p>Mein Vergleich und Finanzfluss nennen dieselbe depotführende Bank.</p>
          <p>Zur Einlagensicherung habe ich auf der Startseite keine Angabe gefunden. Frag den Anbieter direkt, bevor du größere Beträge einzahlst.</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.muslime.id}>{H.muslime.text}</H2>
        <Fliesstext>
          <p>Ein Halal-Urteil gebe ich nicht ab. Ich zeige dir, wie das Depot mit Zinsen umgeht und was du kaufen kannst.</p>
          <p>Das Verrechnungskonto zahlt keine Zinsen aufs Guthaben. Zinsen gibt es nur auf dem Zinskonto, einem eigenen Konto.</p>
          {TP_ETF && TP_SUKUK && TP_ETC ? (
            <p>
              Aus meinem Vergleich der Halal-Anlagen kaufst du bei Traders Place {TP_ETF.text}, {TP_SUKUK.text} und {TP_ETC.text}. Grundlage ist die Wertpapiersuche des Anbieters vom 16.10.2026.
            </p>
          ) : null}
          {FEHLENDE_ETFS.length > 0 ? <p>Nicht im Angebot sind dort zum Beispiel {FEHLENDE_ETFS.join(" und ")}.</p> : null}
          <p>
            Welche Halal-ETFs es gibt, steht im Beitrag <TL to={ETF_SEITE}>{HALAL_ETF_TITEL}</TL>.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.fuerWen.id}>{H.fuerWen.text}</H2>
        <Fliesstext>
          <p>
            Traders Place passt, wenn dir niedrige Kosten wichtig sind. Die Depotführung kostet {KOSTEN_ZEILEN[0].wert}, und Orders ab 500 € sind laut meinem Vergleich gebührenfrei.
          </p>
          <p>Auch die Auswahl ist breit: Sparpläne ab 1 € und Handel an mehreren Handelsplätzen, laut meinem Vergleich in Deutschland, Europa und den USA.</p>
          <p>Weniger passt es, wenn du dich auf einen immer erreichbaren Zugang verlassen willst. Im November 2026 berichten Kunden von mehreren Ausfällen.</p>
          <p>Auch wer einen schnellen Service oder einen zügigen Depotübertrag braucht, findet in den Berichten wenig Zuspruch.</p>
          <p>
            Bevor du dich entscheidest, lies die Kritik oben und schau dir die anderen Depots an: <TL to={DEPOT}>{ANKER_DEPOT}</TL>.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.alternativen.id}>{H.alternativen.text}</H2>
        <Fliesstext>
          <p>
            Auf Platz {ALTERNATIVEN[0].platz} meines Vergleichs steht <NameLink anbieter={ALTERNATIVEN[0].anbieter} />, auf Platz {ALTERNATIVEN[1].platz} <NameLink anbieter={ALTERNATIVEN[1].anbieter} /> und auf Platz {ALTERNATIVEN[2].platz} <NameLink anbieter={ALTERNATIVEN[2].anbieter} />. Traders Place liegt auf Platz {TP_PLATZ}.
          </p>
          {NR_ETF ? (
            <p>
              {NR_EINS.name} führt laut meinem Vergleich {NR_ETF.text}, Traders Place {TP_ETF?.text}. Die Note im Vergleich liegt bei {note(NR_EINS.id)} zu {note(TP_ID)}.
            </p>
          ) : null}
          <p>Die Plätze beruhen auf Halal-Anlagen, Kosten und Apps aus den Daten. Kundenstimmen zu {NR_EINS.name} habe ich für diesen Beitrag nicht gesammelt.</p>
          <p>
            Wie du dein erstes Depot aufbaust, steht im Beitrag <TL to={HI_SEITE}>{HALAL_INVESTIEREN_TITEL}</TL>. Wenn du Trade Republic prüfst, lies <TL to={TR_SEITE}>{TRADE_REPUBLIC_TITEL}</TL>.
          </p>
        </Fliesstext>
        <Base44SatzAufruf frage={`Willst du alle ${depotAnzahl} Depots nebeneinander sehen?`} linkText={ANKER_DEPOT} ziel={DEPOT} stelle="text-mitte" />
      </section>

      {/* Block 3 (Regel 15 c): Platz 1 direkt zum Partner, danach kein Aufruf mehr. */}
      <Base44Aufruf
        form="eins"
        titel={`Platz ${NR_EINS_PLATZ} von ${depotAnzahl} Depots: ${NR_EINS.name}`}
        satz={NR_ETF ? `${NR_ETF.x} von ${NR_ETF.y} Halal ETFs und Fonds.` : undefined}
        knopfText={`Zu ${NR_EINS.name}`}
        ziel={NR_EINS.link!}
        partner
        logos={[NR_EINS_LOGO]}
        stelle="text-nr1"
      />

      <PartnerHinweis />

      <section>
        <H2 id={H.fragen.id}>{H.fragen.text}</H2>
        <FragenOffen fragen={FRAGEN} />
      </section>
    </Base44Seite>
  </main>
);

export { PFAD, TP_LOGO };
export default TradersPlaceErfahrungen;
