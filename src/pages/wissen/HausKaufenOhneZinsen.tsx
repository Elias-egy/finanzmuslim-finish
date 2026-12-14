import Seo from "@/components/Seo";
import { BIO, INSTAGRAM, LINKEDIN_FIRMA, PROFILE, SITE, TL, YOUTUBE } from "@/components/blog/bausteine";
import { Fliesstext, FragenOffen, H2, H3, RuhigeTabelle, brotkrumenSchema, faqSchema, topDrei, type Frage, Quellen, quellenZitate } from "@/components/blog/bausteine2";
import {
  Base44AufrufRechts,
  Base44Inhalt,
  Base44Kopf,
  Base44Schluss,
  Base44Seite,
  Base44Titelbild,
  PartnerHinweis,
  type InhaltEintrag,
} from "@/components/blog/bestenlisteBase44";
import { ANKER_VERGLEICH } from "@/data/ankertexte";
import { depotAnzahl, depotOhneZinsen } from "@/data/depotRatgeber";
import { TITELBILD_F_JPG } from "@/data/titelbilder";
import { beitragName } from "@/data/wissenBeitraege";
import { quellenVon } from "@/data/beitragQuellen";
import { GIRO_ENDE, GIRO_TOP3_RECHTS } from "@/pages/blog/aufrufEnde";
import { GiroBruecke } from "@/pages/blog/GiroBruecke";

const QUELLEN_LISTE = quellenVon("haus-kaufen-ohne-zinsen");

/**
 * /blog/haus-kaufen-ohne-zinsen, Umbau in die Form „Guide“ (SEO107 Nacht, 06.12.2026, Helfer W2, Zeile L16 der Bauliste, Blatt 05-system.md Abschnitt 3.5 und 4).
 * Hauptwort „islamische baufinanzierung“ (20 Suchen, Semrush) steht wortgleich vorn in Title, H1, Meta und erstem Satz, weil die Zeile der Bauliste es als Hauptwort
 * trägt (titel.tsv Z. 38). Das Wort bezeichnet hier die Suche, nicht eine Bank: Das Wort für Banken im Sinn von Hourani steht auf der Seite nie, die KT Bank ist die einzige, die sich
 * islamisch nennt (Hourani Ep. 13 00:04:47), und auch deren Immobilienfinanzierung nennt Hourani im September 2025 keine halale Lösung (Ep. 22 00:29:14). Nebenwörter der
 * Zeile: „murabaha“ (110), „haus kaufen ohne zinsen“ (70, Adresse), „kt bank baufinanzierung“ (30), „islamic mortgage germany“ (20). Vier ki_fragen als H2.
 * Aufrufe seit SEO116-09 (Elias, 08.12.2026: „Aber Hausfinanzierung, dann lieber eher nicht nur bei deinem Haus können Zinsen vorkommen, nein, auch in deinem Bankkonto oder
 * in deinem Girokonto“): Am Ende von „Warum ist ein normaler Baukredit ein Problem?“ führt eine Brücke vom Zins im Baukredit zum Zins im eigenen Girokonto, danach der eine
 * Aufruf im Text (Platz 1 der Girokonten); Karte rechts und Schluss führen zum Platz 1 des Girokonto-Vergleichs (aufrufEnde.ts). Die drei Depot-Blöcke (Top 3, Selbsttest,
 * Platz 1) sind weg (SEO116-04: „Weniger Call to Actions … Vielleicht einmal in der Mitte“); der Weg zum Depot bleibt im Text (Einstieg, „Wie spare ich …“, Sparplan-Vergleich).
 * Gleiche Datei, gleicher Export, gleiche Adresse.
 * Alle religiösen Aussagen stammen aus Hourani Ep. 22 (Immobilienfinanzierung), Ep. 21 (Ratenkauf) und Ep. 02 (Riba), je Satz in
 * docs/blog/pruefer-seo106/haus-kaufen-ohne-zinsen.txt.belege.md. Aussagen des alten Beitrags ohne Quelle sind neutral gefasst oder gestrichen (bau-w2.md).
 */

const PFAD = "/blog/haus-kaufen-ohne-zinsen";
const URL_VOLL = `${SITE}${PFAD}`;
const DEPOT = "/vergleich/depot";
const ETF_SPARPLAN = "/vergleich/etf-sparplan";
const VEROEFFENTLICHT = { text: "15.08.2026", iso: "2026-08-15T09:00:00+02:00" };
const AKTUALISIERT = { text: "09.12.2026", iso: "2026-12-09T09:00:00+01:00" };
const RECHTSHINWEIS =
  "Die Darstellung der Entscheidung des Europäischen Rats für Fatwa und Forschung von 1999 ist eine Zusammenfassung ihres Inhalts und ihrer Voraussetzungen, keine Anwendung auf einen Einzelfall. Genannte Anbieter sind Beispiele für den deutschen Markt. Die Zahlen in den Beispielen sind erfunden.";
const TABELLE_KLASSE =
  "[&_tbody_th]:font-medium [&_tbody_th]:text-[hsl(var(--blog-dunkel))] dark:[&_tbody_th]:text-foreground [&_figcaption]:mt-3 [&_figcaption]:text-[16px] [&_figcaption]:leading-6 [&_figcaption]:text-[hsl(var(--blog-text))]";

/* ------------------------------------------------------------------ */
/* Daten                                                               */
/* ------------------------------------------------------------------ */

const nr1 = topDrei()[0];
const NR_EINS = nr1.anbieter;

/** Karte rechts und Schluss: Platz 1 des Girokonto-Vergleichs (SEO116-09), Name, Logo, Link, Platz und Zahl aus den Daten. Die Depot-Nr. 1 oben bleibt für den Text unter „Wie spare ich …“. */
const SCHLUSS = GIRO_ENDE.aufruf;
const GIRO_NR_EINS = GIRO_ENDE.anbieter;
const GIRO_NR_EINS_LOGO = GIRO_ENDE.logo;

/* ------------------------------------------------------------------ */
/* Titel, Meta                                                         */
/* ------------------------------------------------------------------ */

/** Titel-Entscheid der Hauptsitzung 06.12.2026: „haus kaufen ohne zinsen“ 70 Suchen, „islamische baufinanzierung“ 20, die Adresse trägt das erste. Hauptwort vorn in Title, H1, Meta und erstem Satz. */
export const TITEL = "Haus kaufen ohne Zinsen: Islamische Baufinanzierung 2026";
/** Title-Tag gleich der H1, 56 Zeichen, ein Doppelpunkt, Jahr dabei (Entscheid der Hauptsitzung). */
/** Title-Tag (SEO117 R2 P6): beginnt mit dem Hauptwort der Beitragskarte „haus kaufen ohne zinsen“ (70 Suchen), unterscheidet sich von der H1, 56 Zeichen. Prüfung R2: behält den Titel-Entscheid 06.12. (beide Wörter, Jahr, ein Doppelpunkt), nur das Jahr rückt vor; „Baufinanzierung“ (18.100) bleibt im Title. */
export const TITLE_TAG = "Haus kaufen ohne Zinsen 2026: Islamische Baufinanzierung";
export const META =
  "Haus kaufen ohne Zinsen in Deutschland: Was Gelehrte zum normalen Baukredit sagen, wie Murabaha und der gemeinsame Kauf funktionieren und wie du ansparst.";

const H = {
  kurz: { id: "kurz-gesagt", text: "Kurz gesagt" },
  wege: { id: "haus-kaufen-ohne-zinsen", text: "Wie kann ich als Muslim in Deutschland ein Haus kaufen, ohne Zinsen?" },
  baukredit: { id: "baukredit-problem", text: "Warum ist ein normaler Baukredit ein Problem?" },
  murabaha: { id: "murabaha", text: "Wie funktioniert Murabaha bei einem Haus?" },
  // SEO117 R4 (Funnel-Landkarte Rang 2): H2 wortgleich wie Googles „Ähnliche Fragen“, „mietkauf haus“ (5.400, KD 10) im ersten Satz; vorher „Ist Miete mit Kauf am Ende erlaubt?“.
  // Eigene Seite zu Mietkauf erst nach gelesener Top 10 und Elias' Wort (Landkarte Abschnitt 6 und 8).
  miete: { id: "miete-mit-kauf", text: "Ist Mietkauf halal?" },
  musharaka: { id: "gemeinsam-kaufen", text: "Wie funktioniert der gemeinsame Hauskauf mit einem Partner?" },
  fatwa: { id: "fatwa-1999", text: "Gilt die Fatwa von 1999 auch für mich?" },
  deutschland: { id: "baufinanzierung-deutschland", text: "Gibt es eine islamische Baufinanzierung in Deutschland?" },
  kt: { id: "kt-bank-baufinanzierung", text: "Bietet die KT Bank eine Baufinanzierung an?" },
  raten: { id: "ratenkauf-eigentuemer", text: "Kann ich ein Haus direkt vom Eigentümer in Raten kaufen?" },
  vertrag: { id: "worauf-achten", text: "Worauf muss ich im Vertrag achten?" },
  sparen: { id: "sparen-ohne-zinsen", text: "Wie spare ich als Muslim für ein Haus, ohne dass Zinsen anfallen?" },
  fragen: { id: "haeufige-fragen", text: "Häufige Fragen" },
} as const;

const INHALT: InhaltEintrag[] = [
  { id: H.kurz.id, titel: H.kurz.text },
  { id: H.wege.id, titel: H.wege.text },
  { id: H.baukredit.id, titel: H.baukredit.text },
  { id: H.murabaha.id, titel: H.murabaha.text },
  { id: H.miete.id, titel: H.miete.text },
  { id: H.musharaka.id, titel: H.musharaka.text },
  { id: H.fatwa.id, titel: H.fatwa.text },
  { id: H.deutschland.id, titel: H.deutschland.text },
  { id: H.kt.id, titel: H.kt.text, tief: true },
  { id: H.raten.id, titel: H.raten.text },
  { id: H.vertrag.id, titel: H.vertrag.text },
  { id: H.sparen.id, titel: H.sparen.text },
  { id: H.fragen.id, titel: H.fragen.text },
];

/** Muster der Daten: jede fest geschriebene Aussage des Beitrags wird von den Daten getragen (Test). */
export const DATEN_AUSSAGEN = {
  "Platz 1 des Depot-Vergleichs hat einen Partnerlink": Boolean(NR_EINS.link) && nr1.platz === 1,
  "Depots ohne Zinsen liegen unter allen Depots": depotOhneZinsen > 0 && depotOhneZinsen <= depotAnzahl,
};

/* ------------------------------------------------------------------ */
/* Fragen                                                              */
/* ------------------------------------------------------------------ */

export const FRAGEN: Frage[] = [
  {
    frage: "Gilt die Fatwa von 1999 auch für mich?",
    antwort: [
      "Nicht automatisch. Der Europäische Rat für Fatwa und Forschung hat 1999 mit Mehrheit entschieden, dass ein Baukredit mit Zinsen unter bestimmten Umständen zulässig sein kann.",
      "Die Entscheidung hält fest, dass Zins verboten ist, und stützt sich auf eine Härte im Einzelfall.",
      "Ob diese Härte bei dir vorliegt, prüft ein Gelehrter mit Rückfragen zu deiner Lage. Wer sich ungeprüft darauf beruft, hat nur einen Zinsvertrag.",
    ],
  },
  {
    // SEO117 R4: vorher „Ist Mietkauf islamisch in Ordnung?“; die Frage „Ist Mietkauf halal?“ steht jetzt als H2, hier bleibt der Vertragsteil.
    frage: "Worauf achte ich beim Mietkauf eines Hauses?",
    antwort: [
      "Es kommt auf die Bauart an. Stehen Miete und Kaufverpflichtung in einem Vertrag, sehen Gelehrte das kritisch.",
      "Der Grund: Das islamische Recht kennt kein „gehört dir erst, wenn alles bezahlt ist“ (Eigentumsvorbehalt). Eigentum geht ganz über oder gar nicht.",
      "Läuft erst ein reiner Mietvertrag und folgt am Ende ein eigener, neuer Kaufvertrag, ist es zulässig.",
    ],
  },
  {
    frage: "Kann ich ein Haus direkt vom Eigentümer in Raten kaufen?",
    antwort: [
      "Ja, und das ist der unstrittigste Weg überhaupt. Ein Kaufvertrag zwischen zwei Privatleuten mit festem Preis und Ratenzahlung ist Handel, keine Finanzierung.",
      "Solche Verkäufer sind selten, kommen aber vor, besonders im Familien- und Bekanntenkreis.",
    ],
  },
  {
    frage: "Ist ein Bausparvertrag eine Lösung?",
    antwort: [
      "Nein. Beim Bausparen ist beides verzinst, das Guthaben in der Ansparphase und das Darlehen danach.",
      "Der Vertrag ist auf Zins gebaut und lässt sich nicht anders einstellen.",
    ],
  },
  {
    frage: "Was ist mit der KfW-Förderung?",
    antwort: [
      "Die KfW vergibt zinsverbilligte Kredite, und ein Kredit bleibt ein Kredit. Reine Zuschüsse, die nicht zurückgezahlt werden müssen, sind etwas anderes und werden in der Regel als unproblematisch gesehen.",
      "Kläre den konkreten Fall mit einem Gelehrten.",
    ],
  },
  {
    frage: "Ich habe schon einen Zinskredit laufen. Was jetzt?",
    antwort: [
      "Die verbreitete Empfehlung ist, nicht in Panik zu verfallen, sondern so schnell wie möglich herauszukommen.",
      "Also extra Beträge auf den Kredit zahlen (Sondertilgungen), wo der Vertrag das erlaubt, und prüfen, ob du den Kredit durch ein zulässiges Modell ablösen kannst.",
      "Bevor du eine bestehende Finanzierung kündigst, sprich mit jemandem, der dein konkretes Risiko einschätzen kann.",
    ],
  },
  {
    frage: "Warum ist Murabaha bei einem Haus in Deutschland so teuer?",
    antwort: [
      "Der erste Grund sind die Steuern. Die Bank müsste das Haus selbst kaufen, dabei fällt Grunderwerbsteuer an.",
      "Verkauft sie innerhalb von zehn Jahren weiter, kommt Spekulationssteuer dazu, und beim Kunden fällt Grunderwerbsteuer noch einmal an.",
    ],
  },
  {
    frage: "Wen frage ich, bevor ich mich auf die Fatwa berufe?",
    antwort: [
      "Du gehst zu einem Gelehrten, der in diesem Thema qualifiziert ist, und beschreibst ihm deine Situation. Er muss Gegenfragen stellen.",
      "Ein Gelehrter, der deine Lage nicht kennt und nur kurz antwortet, reicht dafür nicht.",
    ],
  },
  {
    frage: "Wie viel Eigenkapital braucht man für ein Haus?",
    antwort: [
      "Normale Banken verlangen von normalen Leuten etwa 20 % Eigenkapital. Es gibt auch Banken, die in gewissen Fällen alles oder sogar mehr finanzieren.",
      "Beides setzt einen Zinskredit voraus. Kaufst du ohne Kredit, bestimmt allein dein Erspartes, was du kaufen kannst. Dafür trägst du danach keine finanzielle Belastung durch eine Rate über viele Jahre.",
    ],
  },
  {
    frage: "Gilt Miete als rausgeworfenes Geld?",
    antwort: [
      "Nein. Du bezahlst dafür, irgendwo zu wohnen, und bekommst dafür eine Gegenleistung.",
      "Bei der Miete zahlst du dafür, etwas zu nutzen, und das ist im Islam ein erlaubter Vertrag. Welche Rechte du als Mieter in Deutschland hast, steht im Mietvertrag und im Mietrecht.",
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
      knowsAbout: ["Halal Investieren", "Islamic Finance", "Immobilienfinanzierung", "Riba"],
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

/* ------------------------------------------------------------------ */
/* Seite                                                               */
/* ------------------------------------------------------------------ */

const HausKaufenOhneZinsen = () => (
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
      rechts={<Base44AufrufRechts {...GIRO_TOP3_RECHTS} />}
      schluss={<Base44Schluss {...SCHLUSS} anbieter={GIRO_NR_EINS.name} logo={GIRO_NR_EINS_LOGO} />}
      fuss={<p className="max-w-[760px] text-[13px] leading-relaxed text-muted-foreground">{RECHTSHINWEIS}</p>}
    >
      {/* Hook (Elias SEO118-09), dann die Antwort mit dem Hauptwort, unter 240 Zeichen. */}
      <Fliesstext>
        <p data-hook="">
          Ein Haus ist die größte Anschaffung deines Lebens, und die Bank bietet dir sofort den Baukredit an. Hier siehst du, welche Wege es als Muslim ohne Zinsen gibt.
        </p>
        <p data-antwort-zuerst="">
          Beim Haus kaufen ohne Zinsen ist der normale Baukredit nach einem Gelehrten klar nicht zulässig. Es gibt Alternativen aus dem islamischen Finanzwesen.
        </p>
        <p>Ein Gelehrter kannte im September 2025 keine halale Immobilienfinanzierung in Deutschland. Ein Ratenkauf direkt vom privaten Eigentümer ist der unstrittigste Weg von allen.</p>
        <p>
          Alle {depotAnzahl} Depots mit Kosten siehst du unter <TL to={DEPOT}>{ANKER_VERGLEICH[DEPOT]}</TL>.
        </p>
      </Fliesstext>

      <section>
        <H2 id={H.kurz.id}>{H.kurz.text}</H2>
        <Fliesstext>
          <ul>
            <li>
              <strong>Baukredit:</strong> Ein normaler Baukredit ist nach einem Gelehrten nicht zulässig, weil der Aufschlag allein durch Zeit entsteht.
            </li>
            <li>
              <strong>Modelle:</strong> Es gibt drei anerkannte Alternativen: Murabaha, Miete mit Kaufende und die abnehmende Musharaka. Bei allen kauft der Anbieter das Haus zuerst selbst. Bei der Miete mit Kaufende entscheidet, ob es ein Vertrag ist oder zwei getrennte. Einen fertigen Anbieter in Deutschland kennt ein Gelehrter nicht.
            </li>
            <li>
              <strong>Fatwa von 1999:</strong> Die Fatwa von 1999 hebt das Zinsverbot nicht auf. Sie gilt nur in einem echten Härtefall, und den muss ein Gelehrter für dich prüfen.
            </li>
            <li>
              <strong>Ratenkauf vom Eigentümer:</strong> Ein Ratenkauf direkt vom privaten Eigentümer ist der unstrittigste Weg von allen.
            </li>
            <li>
              <strong>Ansparen:</strong> {depotOhneZinsen} von {depotAnzahl} Depots in unserem Vergleich nutzt du ohne Zinsen auf dem Guthaben.
            </li>
          </ul>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.wege.id}>{H.wege.text}</H2>
        <Fliesstext>
          <p>
            Der Ratenkauf direkt vom privaten Eigentümer ist der unstrittigste Weg, aber selten.
          </p>
          <p>
            Daneben gibt es drei anerkannte Alternativen, bei denen der Anbieter das Haus zuerst selbst erwirbt: Murabaha, Miete mit Kaufende und die abnehmende Musharaka. Alle drei stehen weiter unten.
          </p>
          <p>
            <strong>Es reicht nicht, einen Kredit anders zu nennen. Es muss jemand echtes Eigentum übernehmen und echtes Risiko tragen.</strong>
          </p>
          <p>Es gibt auch eine bekannte Fatwa, auf die sich viele berufen. Was sie wirklich sagt, steht weiter unten.</p>
          <p>Die Tabelle zeigt die Wege im Überblick.</p>
        </Fliesstext>
        {/* Fundstelle der Quelle unter der Tabelle: ilmCast Folge 22 */}
        <div className={TABELLE_KLASSE}>
          <RuhigeTabelle
            merkmalTitel="Weg"
            kompakt
            beschriftung="Die Wege zum Haus ohne Zinskredit im Überblick"
            // Spaltenkopf früher: „Für Deutschland (nach Hourani)“
            spalten={["Einordnung", "Für Deutschland"]}
            zeilen={[
              { schluessel: "baukredit", merkmal: "Normaler Baukredit", werte: ["Nicht zulässig.", "Üblich, aber keine Lösung."] },
              { schluessel: "ratenkauf", merkmal: "Ratenkauf vom Eigentümer", werte: ["Zulässig, weil nur zwei Personen beteiligt sind.", "Möglich, aber selten."] },
              { schluessel: "murabaha", merkmal: "Murabaha", werte: ["Handelsgewinn, wenn der Aufschlag vorher feststeht.", "Für Häuser in der Praxis kein Thema."] },
              { schluessel: "ijara", merkmal: "Miete mit Kaufende", werte: ["Erlaubt, wenn es zwei Verträge sind.", "Für Banken keine wirkliche Alternative."] },
              { schluessel: "musharaka", merkmal: "Abnehmende Musharaka", werte: ["Von vielen Gelehrten bevorzugt.", "Keine klassische Art, ein Haus zu finanzieren. Projekte laufen in England."] },
            ]}
            quelle="Quelle der Spalte „Für Deutschland“: die Gelehrtenquelle unten im Beitrag, Stand September 2025."
          />
        </div>
      </section>

      <section>
        <H2 id={H.baukredit.id}>{H.baukredit.text}</H2>
        <Fliesstext>
          <p>Bei einem Baukredit leiht dir die Bank Geld. Nach der Laufzeit hast du deutlich mehr zurückgezahlt, als du bekommen hast.</p>
          <p>Eine Gelehrtenquelle sagt, aus islamischer Sicht sei das ganz klar haram. Es gebe keinen Zweifel daran, dass diese Immobilienfinanzierung haram ist.</p>
          <p>So läuft ein normaler Baukredit nach seiner Beschreibung ab: Es ist ein Kredit mit gleich hoher Monatsrate (Annuitätendarlehen), an einen jährlichen Zinssatz geknüpft.</p>
          <p>Normale Banken verlangen von normalen Leuten etwa 20 % Eigenkapital. Den Zinssatz legt die Bank in der Regel für zehn Jahre fest.</p>
          <p>Danach ist noch ein Rest des Kredits offen. Am Anfang zahlst du vom geliehenen Betrag meist nur fünf bis zehn Prozent zurück, der Standard sind 32 bis 35 Jahre Laufzeit.</p>
          <p>Du bist damit 30 bis 35 Jahre deines Lebens verschuldet. Die Immobilie, die dich schützen sollte, wird nach seinen Worten zum Gefängnis.</p>
          <p>Er erzählt von einem Mann, der nach zehn Jahren noch rund 620.000 Euro Restschuld hatte. Für den Kredit danach (Anschlussfinanzierung) bekam er 4,5 % statt früher 2,8 %.</p>
          <p>Die Bank trägt dabei kein nennenswertes Risiko, sagt er, weil sie sich extrem absichert. Am Ende zahlt man krasse Summen obendrauf, wodurch das Haus für dich viel teurer wird.</p>
          <p>Der Kern des Zinsverbots ist genau das: Gewinn ohne Risiko und ohne Gegenleistung. Wer etwas verdienen will, soll dafür ein Risiko tragen oder eine Leistung erbringen.</p>
        </Fliesstext>
        {/* SEO116-09: Brücke vom Zins im Baukredit zum Zins im eigenen Girokonto, danach der eine Aufruf im Text. Sachaussagen wie im Beitrag /blog/girokonto-ohne-zinsen
            (Dispo, Zinsen aufs Guthaben, „in zehn Minuten“), die 30 Jahre aus dem Absatz oben („30 bis 35 Jahre deines Lebens verschuldet“); keine religiöse Aussage. */}
        <GiroBruecke>
          <p>Und Zinsen stecken nicht nur im Baukredit. Die wenigsten Muslime wissen, dass sie über ihr eigenes Girokonto tagtäglich mit Zinsen arbeiten, lange bevor sie an ein Haus denken.</p>
          <p>Dafür reicht schon ein Dispo, also der Rahmen, mit dem die Bank dich ins Minus lässt, oder Zinsen aufs Guthaben. Aus dem Baukredit kommst du 30 Jahre nicht raus, aus diesen Zinsen mit einem kurzen Check und zehn Minuten Wechsel.</p>
        </GiroBruecke>
      </section>

      <section>
        <H2 id={H.murabaha.id}>{H.murabaha.text}</H2>
        <Fliesstext>
          <p>Bei Murabaha kauft die Bank das Haus selbst und verkauft es mit einem Gewinnaufschlag an dich weiter. Diesen Preis zahlst du in Raten.</p>
          <p>Der Aufschlag ist ein Handelsgewinn, kein Zins. Er steht am Anfang fest und ändert sich nicht mehr, egal wie lange du brauchst. Es gibt keine Verzugszinsen, die die Summe wachsen lassen.</p>
          <p>Bei einer echten Murabaha sind es zwei eigenständige Kaufverträge: Erst kauft die Bank vom Verkäufer, dann kaufst du von der Bank.</p>
          <p>Die beiden hängen nicht aneinander. Dein Wunsch, das Haus zu kaufen, ist der einzige Grund, warum die Bank es kauft.</p>
          <p>Du musst den Einkaufspreis der Bank kennen, nicht nur den Endpreis. Genau das unterscheidet diesen Vertrag von einem normalen Verkauf: Der Verkäufer legt offen, was er selbst gezahlt hat, und nennt seinen Aufschlag.</p>
          <p>Hat die Bank das Haus gekauft, darf sie dich nicht zwingen, es ihr abzukaufen. Dein Versprechen vorher bindet dich religiös, aber es ist kein Vertrag.</p>
          <p>Bei Häusern in Deutschland spielt Murabaha in der Praxis trotzdem keine Rolle. Der erste Grund sind die Steuern.</p>
          <p>Kauft die Bank das Haus, fällt Grunderwerbsteuer an. Verkauft sie es innerhalb von zehn Jahren weiter, kommt Spekulationssteuer dazu, und beim Kunden fällt Grunderwerbsteuer noch einmal an.</p>
          <p>Du zahlst damit Steuern über Steuern, nur damit diese Art der Finanzierung möglich wird.</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.miete.id}>{H.miete.text}</H2>
        <Fliesstext>
          {/* Fundstellen: Hourani Ep. 22, 00:46:51 („Mietkauf in Deutschland ist so eine Art von, ich miete etwas und kaufe es gleichzeitig.“), 00:46:58 („Das ist islamisch gesehen
              problematisch, oder nicht gestattet,“), 00:48:20 (Miete, die im Kauf endet). */}
          <p>Es kommt auf die Bauart an. Beim Mietkauf eines Hauses mietest du und kaufst zugleich. Diesen Mietkauf, wie er in Deutschland üblich ist, nennt ein Gelehrter islamisch problematisch oder nicht gestattet.</p>
          <p>Der Grund: Bei jedem Kauf gehört dir die Sache sofort. Ein „gehört dir erst, wenn alles bezahlt ist“ (Eigentumsvorbehalt) gibt es im islamischen Recht nicht.</p>
        </Fliesstext>
        <div className={TABELLE_KLASSE}>
          <RuhigeTabelle
            merkmalTitel="Frage"
            kompakt
            beschriftung="Ein Vertrag aus Miete und Kauf gegen zwei getrennte Verträge, im Vergleich"
            spalten={["Ein Vertrag: Miete und Kauf zusammen", "Zwei Verträge: erst mieten, dann kaufen"]}
            zeilen={[
              {
                schluessel: "vertrag",
                merkmal: "Wie sind die Verträge gebaut?",
                werte: ["Miete und Kauf werden zu einem Vertrag verschmolzen.", "Der Mietvertrag steht für sich, danach folgt ein eigener Kauf."],
              },
              {
                schluessel: "eigentum",
                merkmal: "Wem gehört das Haus?",
                werte: ["Das Eigentum und damit die Haftung sind unklar.", "Der Vermieter bleibt bis zum Kauf Eigentümer."],
              },
              {
                schluessel: "urteil",
                merkmal: "Wie wird es eingeordnet?",
                werte: ["Nicht gestattet, die beiden zu vereinen.", "Erlaubt ist eine Miete, die im Kauf endet."],
              },
            ]}
          />
        </div>
        <Fliesstext>
          <p>
            Erlaubt ist eine Miete, die im Kauf endet. Du mietest eine bestimmte Zeit, und danach kaufst du das Haus. So verschmelzen Miete und Kauf nicht.
          </p>
          <p>Für Banken sieht er darin keine wirkliche Alternative. Denkbar sei es eher über eine GmbH.</p>
          <p>Achte außerdem darauf, wer die Lasten trägt: Solange der Anbieter Eigentümer ist, gehören größere Reparaturen und die Gebäudeversicherung zu ihm.</p>
          <p>Manche Verträge schieben dir das trotzdem zu. Dann hast du die Pflichten eines Eigentümers, aber nicht seine Rechte, und genau das kritisieren Gelehrte, wie beim Leasing auch.</p>
          <p>
            Mehr zum Leasing steht unter <TL to="/blog/ist-leasing-haram">{beitragName("/blog/ist-leasing-haram")}</TL>.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.musharaka.id}>{H.musharaka.text}</H2>
        <Fliesstext>
          <p>Das Modell heißt abnehmende Musharaka. Musharaka bedeutet Partnerschaft: Du und dein Partner kaufen das Haus gemeinsam.</p>
          <p>Bringt dein Partner 80 % ein, zahlst du ihm Miete für diese 80 %. Gleichzeitig kaufst du ihm Anteile ab, und deine Miete sinkt entsprechend.</p>
          <p>Das läuft, bis dir 100 % gehören und deinem Partner 0 %. Die Mietzahlungen sind der Gewinn des Geldgebers.</p>
          <p>Es ist keine klassische Art, ein Haus zu finanzieren. In England laufen nach Aussage eines Gelehrten Projekte mit diesem Modell sehr erfolgreich.</p>
          <p>Der Grund, warum viele Gelehrte dieses Modell bevorzugen: Der Geldgeber ist die ganze Zeit wirklich Miteigentümer.</p>
          <p>Sinkt der Wert des Hauses, trifft es ihn mit. Er trägt echtes Risiko, und deshalb darf er auch verdienen.</p>
          <p>Diese Punkte entscheiden, ob das Modell hält, was der Name verspricht:</p>
          <ul>
            <li>Ja: Du zahlst Miete nur für den Anteil, der dem Geldgeber gehört.</li>
            <li>Nein: Kein Aufschlag auf den Anteil, den du bereits selbst bezahlt hast. Für dein eigenes Eigentum zahlst du keine Miete.</li>
            <li>Nein: Der Geldgeber darf dich nicht drängen oder zwingen, Anteile abzukaufen.</li>
            <li>Ja: Es ist eine echte Partnerschaft, ihr teilt Gewinn und Verlust.</li>
          </ul>
          <p>Als weitere mögliche Art nennt ein Gelehrter eine Genossenschaft. Auch die deutsche Baugenossenschaft ist ein verwandter Gedanke, wenn auch ohne islamische Prüfung.</p>
          <p>Wirst du zahlungsunfähig, landest du nach seinen Worten nicht auf der Straße, weil Partner Gewinn und Verlust teilen.</p>        </Fliesstext>
      </section>

      <section>
        <H2 id={H.fatwa.id}>{H.fatwa.text}</H2>
        <Fliesstext>
          <p>Nicht automatisch. Der Europäische Rat für Fatwa und Forschung hat 1999 beschlossen, dass Muslime in westlichen Ländern unter bestimmten Umständen einen Baukredit mit Zinsen aufnehmen dürfen, um eine Wohnung für ihre Familie zu kaufen.</p>
          <p>Diese vier Punkte solltest du kennen, bevor du dich darauf berufst:</p>
          <ol>
            <li>
              <strong>Sie hält selbst fest, dass Zins verboten ist.</strong> Sie stützt sich darauf, dass eine Härte vorliegt. Eine Härte lässt etwas Verbotenes im Einzelfall ausnahmsweise zu, erlaubt wird es dadurch nicht.
            </li>
            <li>
              <strong>Sie war eine Mehrheitsentscheidung.</strong> Sie war im Rat selbst umstritten und ist bis heute nicht Konsens. Andere Gremien sind ihr ausdrücklich nicht gefolgt.
            </li>
            <li>
              <strong>Sie ist über fünfundzwanzig Jahre alt.</strong> Sie kam in einer Zeit, in der es im Westen praktisch keine Alternativen gab. Seitdem hat sich der Markt bewegt, wenn auch langsam. Wo es eine geprüfte Alternative gibt, fällt die Begründung weg.
            </li>
            <li>
              <strong>Sie wurde nicht dir gegeben.</strong> Es ist eine allgemeine Fatwa. Ob sie für dich gilt, hängt von deiner Lage ab und muss geprüft werden.
            </li>
          </ol>
          <p>Sie erlaubt höchstens eine Wohnung oder ein Haus, in dem du selbst wohnst. Wie groß die Not ist, muss geprüft werden, und der Kauf muss zu dieser Not passen.</p>
          <p>Ein Gelehrter nennt sie ein Werkzeug für eine Person, die sich wirklich in einer Notlage befindet. Ein qualifizierter Gelehrter muss dafür Gegenfragen stellen.</p>
          <p>Ein Beispiel aus der Praxis: In Frankfurt kündigte ein Vermieter den Mietvertrag, weil die Familie das fünfte Kind bekommen hatte. Der Gelehrte, der den Fall prüfte, hielt die Härte für gegeben.</p>
          <p>Die Auflage lautete, so schnell wie möglich abzubezahlen. Das ist der Unterschied zwischen einer geprüften Ausnahme und einem Freibrief.</p>
          <p>Wer sich ungeprüft auf die Fatwa beruft, hat keine Ausnahme in der Hand, sondern nur einen Zinsvertrag.</p>
          <p>Bevor du dich auf die Fatwa berufst, frag einen qualifizierten Gelehrten, der deine Lage kennt.</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.deutschland.id}>{H.deutschland.text}</H2>
        <Fliesstext>
          <p>Nicht als fertige halale Lösung. Ein Gelehrter kannte im September 2025 keine Halal-Alternative für eine Immobilienfinanzierung in Deutschland.</p>
          <p>Auch von einer Bank kenne er kein Angebot, ein Haus halal zu finanzieren. Das sagt er nach seinem Wissensstand.</p>
          <p>Wir haben zu den Anbietern, die sich islamisch nennen, noch keine geprüften Konditionen. Sobald wir sie haben, findest du sie hier im Vergleich.</p>
        </Fliesstext>

        <H2 id={H.kt.id}>{H.kt.text}</H2>
        <Fliesstext>
          <p>
            Nach eigener Angabe hat die KT Bank eine Immobilienfinanzierung im Programm. Sie ist die einzige Bank in Deutschland mit Vollbanklizenz, die sich islamisch nennt.
          </p>
          <p>
            Was die KT Bank über sich sagt und was sie kostet, steht unter <TL to="/blog/islamische-bank-deutschland">{beitragName("/blog/islamische-bank-deutschland")}</TL>.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.raten.id}>{H.raten.text}</H2>
        <Fliesstext>
          <p>Ja. Ein Ratenkauf zwischen zwei Privatpersonen ist nach einem Gelehrten halal, weil es Geld gegen Ware ist und nur zwei Personen beteiligt sind.</p>
          <p>Er berichtet von einem kleinen Reihenhaus in Gelsenkirchen für 260.000 Euro. Käufer und Verkäufer einigten sich auf Raten über fünf Jahre.</p>
          <p>Er sagt aber auch: Das ist eine Möglichkeit, die selten ist. Wie viele Hausbesitzer kennst du, die gerade ihr Haus verkaufen wollen?</p>
          <p>Oft verkaufen große Immobilien-Investoren über Makler, und die haben keine Lust, jahrelang auf ihr Geld zu warten. Auch im Erbfall wollen viele das Geld sofort haben.</p>
          <p>Auch einen Mietkauf mit einem privaten Eigentümer hält er für möglich, eher bei kleineren Wohnungen.</p>
          <p>
            Wie ein Ratenkauf ohne Bank aufgebaut ist, steht unter <TL to="/blog/ratenzahlung-haram">{beitragName("/blog/ratenzahlung-haram")}</TL>.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.vertrag.id}>{H.vertrag.text}</H2>
        <Fliesstext>
          <p>Vier Fragen entscheiden darüber, ob ein Angebot hält, was der Name verspricht.</p>
          <ul>
            <li>
              <strong>Kauft der Anbieter das Haus wirklich?</strong> Wenn er nur Geld überweist und ein Formular anders beschriftet, ist es ein Kredit mit anderem Namen. Frag nach dem Grundbucheintrag, dort steht, wem das Haus gehört.
            </li>
            <li>
              <strong>Was passiert bei Zahlungsverzug?</strong> Ein zulässiger Vertrag kennt keine Verzugszinsen. Der Preis steht fest und darf nicht wachsen, weil du später zahlst.
            </li>
            <li>
              <strong>Wer trägt die Lasten am Gebäude?</strong> Solange der Anbieter Eigentümer oder Miteigentümer ist, gehören größere Reparaturen und die Versicherung anteilig zu ihm.
            </li>
            <li>
              <strong>Gibt es einen Nachweis, und darfst du ihn lesen?</strong> Frag nach dem Zertifikat einer anerkannten Stelle.
            </li>
          </ul>
          <p>
            Prüf auch den Vertrag, den du schon hast: Der <TL to="/vorlagen/vertrags-ampel/voll-6kd2">Halal Vertrags-Check</TL> ordnet Kredit, Bausparen und Leasing ein.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.sparen.id}>{H.sparen.text}</H2>
        <Fliesstext>
          <p>
            Du legst den Eigenanteil in ein Depot oder Girokonto, auf dem dein Guthaben keine Zinsen bekommt. In unserem Vergleich liegt {NR_EINS.name} auf Platz {nr1.platz} von {depotAnzahl} Depots.
          </p>
          <p>
            {depotOhneZinsen} von {depotAnzahl} Depots nutzt du ohne Zinsen auf dem Guthaben.
          </p>
          <p>
            Wer, statt einen Kredit abzuzahlen, jeden Monat anlegt, findet Depots mit kostenlosem Sparplan unter <TL to={ETF_SPARPLAN}>{ANKER_VERGLEICH[ETF_SPARPLAN]}</TL>.
          </p>
          <p>
            Wann du deinen Eigenanteil zusammen hast, zeigt dir der <TL to="/sparzielrechner">Sparrechner</TL>.
          </p>
          <p>Der sicherste Weg braucht keinen Vertrag mit Zinsen: länger mieten und konsequent ansparen, bis ein größerer Teil oder alles bar bezahlt werden kann.</p>
          <p>
            Ein Beispiel zum Durchrechnen. Weg 1: 20 Jahre Finanzierung, am Ende gehört dir das Haus. Weg 2: 12 Jahre mieten und die Differenz anlegen, dann mit hohem Eigenanteil kaufen.
          </p>
          <p>Welcher Weg besser ist, hängt an deiner Miete, deinem Ort und deinem Einkommen. Rechne es einmal ehrlich durch.</p>
          <p>
            Ein Gelehrter sagt dazu: In Deutschland haben Mieter manchmal mehr Rechte als Vermieter. Wirtschaftlich sei es vielleicht sogar dümmer, ein Haus für den Eigenbedarf zu kaufen.
          </p>
          <p>Wer zur Miete wohnt, ist nicht schlechter gestellt. Den Druck, unbedingt zu kaufen, nennt er oft familiär und gesellschaftlich.</p>
          <p>
            Die Gebäudeversicherung ist beim Hauskauf die nächste Frage, mehr dazu unter <TL to="/blog/sind-versicherungen-haram">{beitragName("/blog/sind-versicherungen-haram")}</TL>. Wie du als Anfänger anfängst, steht unter{" "}
            <TL to="/blog/halal-investieren">{beitragName("/blog/halal-investieren")}</TL>.
          </p>
        </Fliesstext>
      </section>

      <PartnerHinweis />

      <section>
        <H2 id={H.fragen.id}>{H.fragen.text}</H2>
        <FragenOffen fragen={FRAGEN} />
      </section>
      <Quellen eintraege={QUELLEN_LISTE} />
    </Base44Seite>
  </main>
);

export default HausKaufenOhneZinsen;
