import Seo from "@/components/Seo";
import { BIO, INSTAGRAM, LINKEDIN_FIRMA, PROFILE, SITE, TL, YOUTUBE } from "@/components/blog/bausteine";
import {
  Fliesstext,
  FragenOffen,
  H2,
  H3,
  MATCH_ZIEL,
  RuhigeTabelle,
  TOP3_ZIEL,
  brotkrumenSchema,
  faqSchema,
  topDrei,
  type Frage,
  Quellen,
  quellenZitate,
} from "@/components/blog/bausteine2";
import {
  Base44Aufruf,
  Base44AufrufRechts,
  Base44Inhalt,
  Base44Kopf,
  Base44Schluss,
  Base44Seite,
  Base44Titelbild,
  PartnerHinweis,
  SELBSTTEST_TEXT,
  type InhaltEintrag,
  selbsttestTitel,
} from "@/components/blog/bestenlisteBase44";
import { ANKER_VERGLEICH } from "@/data/ankertexte";
import { TITELBILD_F_JPG } from "@/data/titelbilder";
import { halalAnlagen } from "@/data/halalAnlagen";
import { anzahl, depotAnzahl, depotReihe } from "@/data/depotRatgeber";
import { kostenKurz } from "@/data/kostenKurz";
import { IlluSukuk } from "@/components/illu";
import type { RohAnbieter } from "@/data/vergleichHelfer";
import { beitragName } from "@/data/wissenBeitraege";
import { quellenVon } from "@/data/beitragQuellen";
import { DEPOT_TOP3_AUFRUF, DEPOT_TOP3_RECHTS, PLATZ_EINS_GRUND_DEPOT } from "@/pages/blog/aufrufEnde";

const QUELLEN_LISTE = quellenVon("sukuk");

/**
 * /blog/sukuk, Wissensbeitrag „Sukuk“ im neuen Design (Nacht SEO107, 06.12.2026, Bau-Helfer W3, Bauliste L29).
 * Art 3.4 nach data/seo/nacht-2026-12-06/05-system.md (Abschnitt 3.4 und 4, Beispiel Sukuk): Antwort zuerst, Kurz gesagt, drei Blöcke
 * (Top 3, Selbsttest, Platz 1), Frage-H2, Tabelle Anleihe gegen Sukuk, Tabelle Sukuk je Depot aus den Daten, Karte rechts, Schluss zur Nr. 1.
 *
 * Hauptwort „sukuk“ (480 Suchen, KD 32, Bauliste L29), wortgleich vorn in Title-Tag, H1 und erstem Satz. Das Jahr steht nur in der H1
 * (05-system.md Regel 4: Muslim-Thema). „Was ist Sukuk?“ (20 Suchen) steht als erste H2.
 * Religiöse Aussagen des alten Beitrags bleiben in der Sache gleich; ihre Belege stehen in docs/blog/pruefer-seo106/sukuk.txt.belege.md.
 * Zahlen kommen aus der Anlagen-Datenbank (halalAnlagen.ts) und den Daten des Depot-Vergleichs (depotRatgeber.ts), keine ist abgetippt.
 */

const PFAD = "/blog/sukuk";
const URL_VOLL = `${SITE}${PFAD}`;
const DEPOT = "/vergleich/depot";
/** Quelle zu Usmani und dem Gremium der AAOIFI (Gulf News, Juni 2008, abgerufen 06.12.2026). */
const USMANI_QUELLE = "https://gulfnews.com/business/markets/sukuk-should-be-equity-instruments-1.110624";
const VEROEFFENTLICHT = { text: "16.08.2026", iso: "2026-08-16T09:00:00+02:00" };
const AKTUALISIERT = { text: "09.12.2026", iso: "2026-12-09T09:00:00+01:00" };
/** Stand der Anbieterdaten in den Tabellen (zuletzt am 06.12.2026 gesammelt); AKTUALISIERT ist das Datum der Textänderung (SEO117 Runde 4). */
const DATEN_STAND = "06.12.2026";

const TABELLE_KLASSE =
  "[&_tbody_th]:font-medium [&_tbody_th]:text-[hsl(var(--blog-dunkel))] dark:[&_tbody_th]:text-foreground [&_figcaption]:mt-3 [&_figcaption]:text-[16px] [&_figcaption]:leading-6 [&_figcaption]:text-[hsl(var(--blog-text))]";

/* ------------------------------------------------------------------ */
/* Daten                                                               */
/* ------------------------------------------------------------------ */

const must = <T,>(x: T | null | undefined, was: string): T => {
  if (x == null) throw new Error(`Daten fehlen: ${was}`);
  return x;
};

/** Die Sukuk-Fonds aus der Anlagen-Datenbank, der günstigste zuerst. */
export const SUKUK_FONDS = halalAnlagen.filter((a) => a.kategorie === "sukuk").sort((a, b) => a.kosten - b.kosten);
const guenstigster = SUKUK_FONDS[0];
const pz = (n: number) => `${n.toLocaleString("de-DE", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} %`;
const euro = (n: number) => `${(Math.round(n * 100) / 100).toLocaleString("de-DE", { minimumFractionDigits: 0, maximumFractionDigits: 2 })} €`;
/** Kosten bei 10.000 € im Jahr: Prozent mal 100. */
const bei10000 = (p: number) => euro(p * 100);
const kosten = SUKUK_FONDS.map((a) => a.kosten);
const kostenMin = Math.min(...kosten);
const kostenMax = Math.max(...kosten);
const ZAHLWORT = ["null", "ein", "zwei", "drei", "vier", "fünf", "sechs", "sieben", "acht", "neun", "zehn"];
const zahlWort = (n: number) => ZAHLWORT[n] ?? String(n);

const nr1 = topDrei()[0];
const NR_EINS = nr1.anbieter;
const NR_EINS_LOGO = { id: NR_EINS.id, name: NR_EINS.name, domain: NR_EINS.domain };
const sukukNrEins = must(anzahl(NR_EINS, "halalSukuk"), "Sukuk der Nr. 1");

/** Die fünf vorderen Depots des Vergleichs mit ihrer Sukuk-Zahl, in der Reihenfolge des Vergleichs. */
const DEPOTS_VORN = depotReihe.slice(0, 5);
const orderKurz = (a: RohAnbieter) => (kostenKurz(a.id, "orderkosten") ?? String(a.werte.orderkosten ?? "")).replace(/(\d)\s?€/g, "$1 €");
const sparrateAb = (a: RohAnbieter) => /^([\d.,]+)\s?€/.exec(String(a.werte.sparrate ?? ""))?.[1] ?? "";
const sukukZahl = (a: RohAnbieter) => {
  const m = /^(\d+) von (\d+)$/.exec(String(a.werte.halalSukuk ?? ""));
  return m ? `${m[1]} von ${m[2]}` : "keine Angabe";
};
const alleDrei = (a: RohAnbieter) => {
  const m = /^(\d+) von (\d+)$/.exec(String(a.werte.halalSukuk ?? ""));
  return !!m && m[1] === m[2];
};

/** Aussagen, die fest im Text stehen und nur gelten, solange die Daten sie tragen (Test sukuk.test.tsx). */
export const DATEN_AUSSAGEN = {
  /** „drei Fonds dieser Art“ (Antwortsatz, Kurz gesagt, Tabelle) */
  dreiFonds: SUKUK_FONDS.length === 3,
  /** Die Nr. 1 des Depot-Vergleichs hat Partnerlink (Block 3, Karte rechts, Schluss) */
  nrEinsMitLink: Boolean(NR_EINS.link),
  /** Der günstigste Fonds steht im Antwortsatz mit seiner Zahl */
  guenstigsterHatKosten: guenstigster.kosten > 0,
  /** Es gibt Depots mit allen Sukuk-Fonds unserer Datenbank (Abschnitt „Wo kaufe ich Sukuk?“) */
  depotMitAllen: depotReihe.some(alleDrei),
};

/* ------------------------------------------------------------------ */
/* Titel, Meta                                                         */
/* ------------------------------------------------------------------ */

/** H1: Hauptwort „Sukuk“ vorn, Jahr nur hier (05-system.md Regel 4). Der Zusatz folgt Hourani Ep. 18, 01:24:22 („Es gibt eine Alternative für Anleihen, islamisch gesehen“). */
export const TITEL = "Sukuk 2026: die islamische Alternative zur Anleihe";
/**
 * Title-Tag SEO117 R4 (08.12.2026, Vault data/seo/seo117/funnel-landkarte.md Rang 21, Abschnitt 4 Variante 1): Hauptwort „Sukuk“ (480) vorn, Jahr, „islamische Anleihen“ wie
 * Wikipedia und die Anbieter vorn bei Google, „Sukuk ETF“ (30) wortgleich. Die H1 bleibt bei der Alternative zur Anleihe. Kein Titel-Entscheid von Elias dagegen. 45 Zeichen.
 */
/* SEO117 Runde 9 (Semrush OPSC 09.12.: „sukuk“ im Title zweimal, Stopfen): „Sukuk ETF“ raus, das Wort trägt die Anlage-Seite /halal-anlagen/ishares-usd-sukuk-ucits-etf. */
export const TITLE_TAG = "Sukuk 2026: islamische Anleihen einfach erklärt";
/** Der erste Fonds der Datenbank mit „ETF“ im Namen, für den Satz „Als Sukuk ETF …“ (SEO117 R4, Nebenwort „sukuk etf“). */
const SUKUK_ETF = SUKUK_FONDS.find((a) => /\bETF\b/.test(a.name));
export const META = `Sukuk sind Anteile an einer Sache, keine Geldforderung. Sieh den Unterschied zur Anleihe, die Kosten der ${zahlWort(SUKUK_FONDS.length)} Fonds dafür in Euro und wo du sie kaufst.`;

const H = {
  kurz: { id: "kurz-gesagt", text: "Kurz gesagt" },
  was: { id: "was-ist-sukuk", text: "Was ist Sukuk?" },
  unterschied: { id: "sukuk-oder-anleihe", text: "Was ist der Unterschied zwischen Sukuk und Anleihe?" },
  halal: { id: "sind-sukuk-halal", text: "Sind Sukuk halal?" },
  bauformen: { id: "bauformen", text: "Welche Arten von Sukuk gibt es?" },
  kritik: { id: "kritik", text: "Warum sind Sukuk umstritten?" },
  deutschland: { id: "sukuk-in-deutschland", text: "Gab es Sukuk in Deutschland?" },
  kaufen: { id: "sukuk-kaufen", text: "Wie kann ich Sukuk kaufen?" },
  fonds: { id: "sukuk-fonds", text: "Welche Sukuk-Fonds gibt es und was kosten sie?" },
  depots: { id: "welches-depot", text: "Welches Depot führt Sukuk?" },
  erwarten: { id: "ertrag", text: "Wie viel bringen Sukuk?" },
  fragen: { id: "haeufige-fragen", text: "Häufige Fragen zu Sukuk" },
} as const;

const INHALT: InhaltEintrag[] = [
  { id: H.kurz.id, titel: H.kurz.text },
  { id: H.was.id, titel: H.was.text },
  { id: H.unterschied.id, titel: H.unterschied.text },
  { id: H.halal.id, titel: H.halal.text },
  { id: H.bauformen.id, titel: H.bauformen.text, tief: true },
  { id: H.kritik.id, titel: H.kritik.text, tief: true },
  { id: H.deutschland.id, titel: H.deutschland.text },
  { id: H.kaufen.id, titel: H.kaufen.text },
  { id: H.fonds.id, titel: H.fonds.text, tief: true },
  { id: H.depots.id, titel: H.depots.text, tief: true },
  { id: H.erwarten.id, titel: H.erwarten.text },
  { id: H.fragen.id, titel: H.fragen.text },
];

/* ------------------------------------------------------------------ */
/* Fragen                                                              */
/* ------------------------------------------------------------------ */

const FRAGEN: Frage[] = [
  {
    frage: "Was ist ein Sukuk?",
    antwort: [
      "Ein Anteilsschein an einer realen Sache oder einem Projekt. Der Ertrag kommt aus der Nutzung dieser Sache, etwa aus Miete, nicht aus Zins. Am Ende der Laufzeit wird der eingesetzte Betrag ohne Aufschlag zurückgezahlt.",
    ],
  },
  {
    frage: "Sind Sukuk halal?",
    antwort: [
      "Ein Sukuk ist so konform wie seine Bauform und die Sache dahinter. Pauschal lässt sich die Frage nicht beantworten.",
      "Entscheidend ist, ob wirklich ein Vermögenswert übertragen wird und ob eine Prüfstelle das nach einem anerkannten Standard geprüft hat.",
    ],
  },
  {
    frage: "Was ist der Unterschied zwischen Sukuk und Anleihe?",
    antwort: [
      "Bei der Anleihe hast du eine Geldforderung und bekommst Zins. Beim Sukuk hältst du einen Anteil an einer Sache und bekommst einen Teil ihres Ertrags, etwa Miete.",
      "In der Praxis nähern sich manche Sukuk der Anleihe an, wenn eine Rückkaufzusage zum ursprünglichen Preis enthalten ist.",
    ],
  },
  {
    frage: "Reicht es, wenn ich die Zinsen einer Anleihe weggebe?",
    antwort: [
      "Nach verbreiteter Auffassung nicht. Bei einer Anleihe steckt das Problem nicht nur im Kupon: Wer eine Schuldverschreibung kauft oder weiterverkauft, handelt mit einer Geldforderung, also mit Geld gegen Geld zu einem anderen Betrag.",
    ],
  },
  {
    frage: "Kann ich als Privatanleger einzelne Sukuk kaufen?",
    antwort: [
      "In der Regel nicht. Einzelne Sukuk werden in großen Stückelungen gehandelt und sind über deutsche Broker kaum verfügbar. Der übliche Weg für Privatanleger sind Fonds, die viele davon bündeln.",
    ],
  },
  {
    frage: "Muss ich die Erträge eines Sukuk-Fonds reinigen?",
    antwort: [
      "In der Regel nicht. Der Ertrag stammt aus Miete oder Projektgewinn und nicht aus Firmengewinnen, in denen ein unreiner Zinsanteil stecken könnte.",
      "Was der Anbieter dazu schreibt, steht im Jahresbericht.",
      <>
        Wie die Reinigung bei Aktien geht, steht unter <TL to="/blog/ertraege-reinigen">{beitragName("/blog/ertraege-reinigen")}</TL>.
      </>,
    ],
  },
  {
    frage: "Wie viel Ertrag bringen Sukuk?",
    antwort: [
      "Deutlich weniger als Aktien, dafür schwanken sie weniger. Der Ertrag hängt an der Bauform, der Laufzeit und der Bonität des Herausgebers. Vergangene Werte sagen nichts über die Zukunft.",
    ],
  },
  {
    frage: "Gab es schon ein Sukuk in Deutschland?",
    antwort: [
      "Ja. Das Land Sachsen-Anhalt gab 2004 ein Sukuk über 100 Millionen Euro aus, das erste seiner Art in Europa.",
      "Zugrunde lagen Landesimmobilien, die vermietet und am Ende der Laufzeit zurückgekauft wurden.",
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Schema                                                              */
/* ------------------------------------------------------------------ */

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
      datePublished: VEROEFFENTLICHT.iso,
      dateModified: AKTUALISIERT.iso,
      inLanguage: "de",
      citation: quellenZitate(QUELLEN_LISTE),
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
      worksFor: { "@id": `${SITE}/#organization` },
      knowsAbout: ["Sukuk", "Islamic Finance", "Halal Investieren", "Depot", "Riba"],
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
});

const SCHLUSS = {
  titel: `Dein erstes Halal-Depot ohne Zinsen aufs Guthaben: mein Platz 1 unter ${depotAnzahl} Depots`,
  knopfText: "Ich möchte starten",
  ziel: NR_EINS.link!,
  partner: true,
  // SEO118-09: der Schluss erklärt, warum Platz 1 Platz 1 ist, bevor der Knopf zu ihm führt.
  grund: PLATZ_EINS_GRUND_DEPOT,
};

/* ------------------------------------------------------------------ */
/* Seite                                                               */
/* ------------------------------------------------------------------ */

const Sukuk = () => (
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
      rechts={<Base44AufrufRechts {...DEPOT_TOP3_RECHTS} />}
      schluss={<Base44Schluss {...SCHLUSS} anbieter={NR_EINS.name} logo={NR_EINS_LOGO} />}
    >
      <Fliesstext>
        {/* Hook (Elias SEO118-09): der Pain Point der Leser, kein Link, danach „Hier siehst du …“. */}
        <p data-hook="">
          Viele Muslime suchen eine Anlage ohne Zinsen und lesen von Sukuk, wissen aber nicht, was dahintersteckt. Hier siehst du, was ein Sukuk ist, woher der Ertrag kommt und was die Kritik daran ist.
        </p>
        <p data-antwort-zuerst="">
          Sukuk sind Anteile an einer Sache, keine Geldforderung wie eine Anleihe. Der Ertrag kommt aus Miete oder Gewinn, nicht aus Zins. Der {guenstigster.name} kostet{" "}
          {pz(guenstigster.kosten)} im Jahr, bei 10.000&nbsp;€ sind das {bei10000(guenstigster.kosten)}.
        </p>
        <p>
          Sukuk kaufst du im Depot, über einen Fonds. Welche Depots sie führen, zeigt dir der Vergleich: <TL to={DEPOT}>{ANKER_VERGLEICH[DEPOT]}</TL>.
        </p>
      </Fliesstext>

      <section>
        <H2 id={H.kurz.id}>{H.kurz.text}</H2>
        <Fliesstext>
          <ul>
            <li>Ein Sukuk ist ein Anteil an einer Sache, keine Geldforderung.</li>
            <li>Der Ertrag kommt aus Miete oder Gewinn, nicht aus Zins. Am Ende kommt der Betrag eins zu eins zurück.</li>
            <li>
              In unserer Datenbank stehen {zahlWort(SUKUK_FONDS.length)} Sukuk-Fonds. Sie kosten {pz(kostenMin)} bis {pz(kostenMax)} im Jahr, bei 10.000&nbsp;€ also {bei10000(kostenMin)} bis{" "}
              {bei10000(kostenMax)}.
            </li>
            <li>Die Kritik lautet: Manche Sukuk sind wirtschaftlich doch eine Anleihe.</li>
            <li>
              Platz 1 in unserem Depot-Vergleich ist {NR_EINS.name}, mit {sukukNrEins.x} von {sukukNrEins.y} Sukuk-Fonds.
            </li>
          </ul>
        </Fliesstext>
      </section>

      <Base44Aufruf erster form="top3" titel={`Meine Top 3 Halal-Depots aus ${depotAnzahl}`} knopfText="Zu meiner Top 3" ziel={TOP3_ZIEL} stelle="text-vorn" />

      <section>
        <H2 id={H.was.id}>{H.was.text}</H2>
        <Fliesstext>
          <p>
            <strong>Ein Sukuk ist ein Anteil an einer Sache, nicht ein Anspruch auf Geld.</strong>
          </p>
          <p>
            Bei einer Anleihe leihst du einem Staat oder einer Firma Geld und bekommst dafür Zinsen. Genau das geht im Islam nicht. Sukuk lösen dasselbe Bedürfnis anders.
          </p>
          {/* SEO117 R4: Nebenwort „islamic bonds“ (260), so heißen Sukuk auf Englisch. */}
          <p>Auf Englisch heißen Sukuk oft Islamic Bonds, auf Deutsch islamische Anleihen.</p>
          <figure data-vorlage="erklaerbild" className="my-8 max-w-[520px]">
            <IlluSukuk />
            <figcaption className="mt-3 text-[16px] leading-6">Hinter dem Anteil steht ein Gebäude, das vermietet wird. Der Ertrag ist die Miete, nicht ein Zins.</figcaption>
          </figure>
          <p>
            Ein Beispiel: Ein Staat braucht Geld für einen Flughafen. Statt einer Anleihe verkauft er Anteile an einem Gebäude, das ihm gehört, mietet es zurück und zahlt Miete.
          </p>
          <p>Als Sukuk-Inhaber bekommst du einen Teil dieser Miete. Am Ende der Laufzeit kauft der Staat die Anteile zum eingesetzten Betrag zurück, ohne Aufschlag.</p>
          <p>Der Aufschlag wäre genau das, was verboten ist.</p>
          <p>
            Der Ertrag kommt also nicht daher, dass Geld Zeit kostet, sondern daher, dass eine reale Sache genutzt wird. Das Wort Sukuk bedeutet Urkunde, die Einzahl ist Sakk.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.unterschied.id}>{H.unterschied.text}</H2>
        <Fliesstext>
          <p>Bei der Anleihe hast du eine Geldforderung, beim Sukuk einen Anteil an einer Sache. Fünf Fragen zeigen, wo die Wege auseinandergehen.</p>
        </Fliesstext>
        <div className={TABELLE_KLASSE}>
          <RuhigeTabelle
            merkmalTitel="Frage"
            beschriftung="Anleihe und Sukuk nebeneinander: Was du besitzt, woher der Ertrag kommt, was am Ende zurückkommt, wer das Risiko trägt und wofür das Geld verwendet wird"
            spalten={["Anleihe", "Sukuk"]}
            zeilen={[
              { schluessel: "besitz", merkmal: "Was besitzt du?", werte: ["Eine Forderung. Du hast Geld verliehen.", "Einen Anteil an einer Sache oder einem Projekt."] },
              { schluessel: "ertrag", merkmal: "Woher kommt der Ertrag?", werte: ["Zins. Der Preis dafür, dass das Geld Zeit braucht.", "Miete oder Gewinn aus der Nutzung der Sache."] },
              { schluessel: "ende", merkmal: "Was kommt am Ende zurück?", werte: ["Der Betrag plus die aufgelaufenen Zinsen.", "Der eingesetzte Betrag, eins zu eins, ohne Aufschlag."] },
              { schluessel: "risiko", merkmal: "Wer trägt das Risiko?", werte: ["Der Schuldner zahlt, solange er zahlungsfähig ist.", "Grundsätzlich trägst du das Risiko der Sache mit."] },
              { schluessel: "zweck", merkmal: "Wofür darf das Geld verwendet werden?", werte: ["Für alles, auch für Geschäfte, die du meiden willst.", "Nur für erlaubte Zwecke, geprüft von einem Gremium."] },
            ]}
          />
        </div>
        <Fliesstext>
          <p>Auch der Weiterverkauf einer Anleihe ist ein Problem. Bei einer Anleihe steckt das Verbotene nicht nur im Zins, sondern auch im Handel damit.</p>
          <p>
            Wer eine Schuldverschreibung weiterverkauft, verkauft eine Geldforderung, also Geld gegen Geld zu einem anderen Betrag. Genau deshalb reicht es nicht, den Kupon zu spenden und die
            Anleihe zu behalten.
          </p>
        </Fliesstext>
      </section>

      <Base44Aufruf form="match" titel={selbsttestTitel("depot", depotAnzahl)} knopfText={SELBSTTEST_TEXT} ziel={MATCH_ZIEL} stelle="text-kurz" />

      <section>
        <H2 id={H.halal.id}>{H.halal.text}</H2>
        <Fliesstext>
          <p>
            Ein Sukuk ist so konform wie seine Bauform und die Sache dahinter. Pauschal lässt sich die Frage nicht beantworten.
          </p>
          <p>
            Entscheidend ist, ob wirklich ein Vermögenswert übertragen wird und ob eine Prüfstelle das nach einem anerkannten Standard geprüft hat.
          </p>
          <p>
            Bei einem Fonds nimmt dir die Prüfstelle des Anbieters diese Arbeit ab. In unserer <TL to="/halal-anlagen">Datenbank der Halal-Anlagen</TL> steht bei jedem Sukuk-Fonds die Stelle, die der Anbieter
            nennt.
          </p>
        </Fliesstext>
        <H3 id={H.bauformen.id}>{H.bauformen.text}</H3>
        <Fliesstext>
          <p>Sukuk sind kein einheitliches Produkt. Der Name sagt nur, dass es Anteile sind. Was dahintersteckt, entscheidet die Bauform.</p>
          <p>
            Mit denselben Verträgen arbeiten auch Banken, nachzulesen unter <TL to="/blog/islamische-bank-deutschland#murabaha-musharaka-mudaraba">Murabaha, Musharaka und Mudaraba</TL>.
          </p>
        </Fliesstext>
        <div className={TABELLE_KLASSE}>
          <RuhigeTabelle
            merkmalTitel="Bauform"
            beschriftung="Die häufigsten Bauformen von Sukuk: Idschara, Murabaha, Muscharaka und Mudaraba, Wakala, mit dem, was dahintersteckt, und einer Einordnung"
            spalten={["Was dahintersteckt", "Einordnung"]}
            zeilen={[
              {
                schluessel: "idschara",
                merkmal: "Idschara",
                werte: ["Ein Gebäude oder eine Anlage wird vermietet. Die Miete geht an die Anleger.", "Der häufigste Fall. Am nächsten an dem, was Anleger von einer Anleihe erwarten."],
              },
              {
                schluessel: "murabaha",
                merkmal: "Murabaha",
                werte: [
                  "Ein Warenkauf mit festem Aufschlag. Der Ertrag ist dieser Aufschlag.",
                  "Die strittigste Form, weil daraus eine reine Geldforderung wird. An manchen Märkten nicht handelbar.",
                ],
              },
              {
                schluessel: "muscharaka",
                merkmal: "Muscharaka, Mudaraba",
                werte: [
                  "Beteiligung an einem Geschäft. Gewinn nach festem Schlüssel, Verlust trägt in der Regel das Kapital.",
                  "Die sauberste Form im Sinne der Risikoteilung, und die seltenste.",
                ],
              },
              {
                schluessel: "wakala",
                merkmal: "Wakala",
                werte: ["Ein Verwalter legt das Geld in einen Korb erlaubter Anlagen an und stellt einen erwarteten Ertrag in Aussicht.", "Flexibel, dafür schwerer zu durchschauen."],
              },
            ]}
          />
        </div>
        <H3 id={H.kritik.id}>{H.kritik.text}</H3>
        <Fliesstext>
          <p>
            Weil sie sich in vielen Fällen wirtschaftlich wie Anleihen verhalten. Die Kritik kommt nicht von außen, sondern aus der islamischen Finanzwelt selbst.
          </p>
          <p>
            Der Kernvorwurf: Viele Sukuk enthalten eine Zusage des Herausgebers, die Anteile am Ende zum ursprünglichen Preis zurückzukaufen, unabhängig davon, was die Sache dann
            wert ist. Damit trägt der Anleger das Risiko der Sache nicht mehr.
          </p>
          <p>
            Muhammad Taqi Usmani, langjähriger Vorsitzender des Gremiums der Standardsetzerin AAOIFI, hat 2008 öffentlich{" "}
            <a href={USMANI_QUELLE} target="_blank" rel="noopener noreferrer">
              festgestellt
            </a>
            , dass ein großer Teil der damals gehandelten Sukuk die Anforderungen nicht erfüllte.
          </p>
          <p>Danach wurden die Standards nachgeschärft. Die Frage ist bis heute nicht abschließend geklärt.</p>
          <p>
            Der zweite Punkt: Bei manchen Sukuk gehört die Sache wirklich den Anlegern, bei anderen dient sie nur als Rechenbezug. Im Insolvenzfall entscheidet das, ob du
            Eigentümer bist oder Gläubiger unter vielen.
          </p>
          <p>Wer Sukuk hält, sollte wissen, wer sie geprüft hat und nach welchem Standard.</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.deutschland.id}>{H.deutschland.text}</H2>
        <Fliesstext>
          <p>
            Ja. 2004 gab das Land Sachsen-Anhalt ein Sukuk über 100 Millionen Euro aus, das erste seiner Art in Europa. Zugrunde lagen Landesimmobilien, die vermietet und am Ende der
            Laufzeit zurückgekauft wurden.
          </p>
          <p>Wer heute Sukuk halten will, kauft ausländische Papiere, in aller Regel über einen Fonds.</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.kaufen.id}>{H.kaufen.text}</H2>
        <Fliesstext>
          <p>
            Einzelne Sukuk werden in großen Stückelungen gehandelt und sind für Privatanleger in Deutschland praktisch nicht erreichbar. Der Zugang läuft über Fonds, die viele davon
            bündeln, und die kaufst du in einem Depot.
          </p>
          <p>
            Hast du noch keins, lies zuerst: <TL to="/blog/depot-eroeffnen">{beitragName("/blog/depot-eroeffnen")}</TL>.
          </p>
        </Fliesstext>
        <H3 id={H.fonds.id}>{H.fonds.text}</H3>
        <Fliesstext>
          <p>
            {zahlWort(SUKUK_FONDS.length).replace(/^./, (c) => c.toUpperCase())} Fonds dieser Art stehen in unserer <TL to="/halal-anlagen">Datenbank der Halal-Anlagen</TL>. Die Spalte „bei 10.000&nbsp;€“ zeigt, was eine Anlage von 10.000&nbsp;€ im Jahr kostet.
          </p>
          {SUKUK_ETF && <p>Als Sukuk ETF steht der {SUKUK_ETF.name} in der Tabelle.</p>}
        </Fliesstext>
        <div className={TABELLE_KLASSE}>
          <RuhigeTabelle
            merkmalTitel="Fonds"
            beschriftung="Die Sukuk-Fonds unserer Datenbank mit Kosten im Jahr, Kosten bei 10.000 Euro und Fondsgröße"
            spalten={["Kosten im Jahr", "bei 10.000 €", "Fondsgröße"]}
            zeilen={SUKUK_FONDS.map((a) => ({
              schluessel: a.slug,
              merkmal: <TL to={`/halal-anlagen/${a.slug}`}>{a.name}</TL>,
              werte: [
                a.kostenLabel,
                bei10000(a.kosten),
                a.groesse && /^\d\d\.\d\d\.\d{4}$/.test(a.groesseStand ?? "") ? `${a.groesse}, Stand ${a.groesseStand}` : (a.groesse ?? "noch nicht geprüft"),
              ],
            }))}
          />
        </div>
        <H3 id={H.depots.id}>{H.depots.text}</H3>
        <Fliesstext>
          <p>
            Nicht jedes Depot führt alle {zahlWort(SUKUK_FONDS.length)} Sukuk-Fonds. Hier stehen die fünf vorderen Depots unseres Vergleichs mit der Zahl, die sie von unseren {zahlWort(SUKUK_FONDS.length)} haben.
          </p>
        </Fliesstext>
        <div className={TABELLE_KLASSE}>
          <RuhigeTabelle
            merkmalTitel="Depot"
            beschriftung="Die fünf vorderen Depots des Depot-Vergleichs in seiner Reihenfolge: Zahl der Sukuk-Fonds, die sie führen, Kosten pro Order und niedrigste Sparrate"
            spalten={["Sukuk-Fonds", "Kosten pro Order", "Sparplan ab"]} kompakt
            zeilen={DEPOTS_VORN.map((a) => ({
              schluessel: a.id,
              merkmal: a.name,
              werte: [sukukZahl(a), orderKurz(a), sparrateAb(a) ? `${sparrateAb(a)} €` : "keine Angabe"],
            }))}
            quelle={`Angaben der Anbieter laut Depot-Vergleich, Stand ${DATEN_STAND}.`}
          />
        </div>
        <Fliesstext>
          <p>
            Alle Depots nebeneinander zeigt dir der Vergleich: <TL to={DEPOT}>{ANKER_VERGLEICH[DEPOT]}</TL>. Wie du dein Depot insgesamt aufbaust, steht unter{" "}
            <TL to="/blog/halal-investieren">Halal investieren</TL>.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.erwarten.id}>{H.erwarten.text}</H2>
        <Fliesstext>
          <p>
            Sukuk-Fonds schwanken weniger als Aktienfonds, dafür ist auch der Ertrag deutlich kleiner. Sie werden meist beigemischt, um Schwankungen zu dämpfen. Die meisten notieren
            in US-Dollar, damit läuft der Wechselkurs mit.
          </p>
          <p>
            Ein Nebeneffekt, der praktisch ist: Bei Sukuk stellt sich die Frage nach der <TL to="/blog/ertraege-reinigen">Bereinigung</TL> in der Regel nicht, weil es keine Firmengewinne gibt, in
            denen ein unreiner Rest stecken könnte.
          </p>
          <p>Welche Verteilung für dich passt, entscheidest du selbst oder mit jemandem, der dich und deine Lage kennt.</p>
          <p>
            Mehr zu den Gründen, warum die Anleihe ein Problem ist, steht unter <TL to="/blog/zinsen-im-islam">{beitragName("/blog/zinsen-im-islam")}</TL>
          </p>
          <p>
            Wie Aktien geprüft werden, steht unter <TL to="/blog/sind-aktien-haram">{beitragName("/blog/sind-aktien-haram")}</TL>.
          </p>
        </Fliesstext>
      </section>

      {/* SEO118-09 (Elias: der Aufruf direkt zu Platz 1 in der Mitte ist „kein guter Call to Action“): Top-3-Block statt Platz 1. Der Grund für Platz 1 steht im Schluss. */}
      <Base44Aufruf {...DEPOT_TOP3_AUFRUF} />

      <PartnerHinweis />

      <section>
        <H2 id={H.fragen.id}>{H.fragen.text}</H2>
        <FragenOffen fragen={FRAGEN} />
      </section>
      <Quellen eintraege={QUELLEN_LISTE} />
    </Base44Seite>
  </main>
);

export default Sukuk;
