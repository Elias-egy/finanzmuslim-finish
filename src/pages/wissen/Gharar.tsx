import Seo from "@/components/Seo";
import { BIO, INSTAGRAM, LINKEDIN_FIRMA, PROFILE, SITE, TL, YOUTUBE } from "@/components/blog/bausteine";
import { Fliesstext, FragenOffen, H2, MATCH_ZIEL, RuhigeTabelle, TOP3_ZIEL, brotkrumenSchema, faqSchema, topDrei, type Frage, Quellen, quellenZitate } from "@/components/blog/bausteine2";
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
import { depotAnzahl, depotOhneZinsen } from "@/data/depotRatgeber";
import { TITELBILD_F_JPG } from "@/data/titelbilder";
import { IlluGharar } from "@/components/illu";
import { beitragName } from "@/data/wissenBeitraege";
import { quellenVon } from "@/data/beitragQuellen";
import { DepotBruecke } from "@/pages/blog/GiroBruecke";
import { DEPOT_TOP3_RECHTS, PLATZ_EINS_GRUND_DEPOT } from "@/pages/blog/aufrufEnde";

const QUELLEN_LISTE = quellenVon("gharar");

/**
 * /blog/gharar, Umbau in die Form „Wissensbeitrag und Erklärer“ (SEO107 Nacht, 06.12.2026, Bau-Helfer W5, Zeile L49 der Bauliste,
 * Blatt 05-system.md Abschnitt 3.4 und 4). Kein gemessenes Hauptwort (GSC „gharar“ 20 Einblendungen): Der Name der Seite „Was ist Gharar“ (Register, Folgentitel
 * von Hourani Ep. 01) steht vorn, Antwort zuerst, Links zu den Geschwistern (Maysir, Zinsen, Versicherung, Trading) und zur Money Page (/vergleich/depot),
 * drei Aufrufe (Top 3, Selbsttest, Platz 1 der Depots), Karte rechts, Schluss.
 * Nacharbeit nach P2c: Die alte Fassung (c9296714) ist das Maß. Zurück sind die Beispiele der Überlieferung (Fisch, ungeborenes Tier, Steinwurf, Wassermelone),
 * „Verboten ist nicht das Risiko“, die vier Prüffragen und die Pflichtversicherung. Hourani Ep. 01, 18, 19; Begleitdatei docs/blog/pruefer-seo106/gharar.txt.belege.md.
 * Neu und so gelassen, weil genauer als alt: Derivate (Hourani Ep. 18) mit dem Zusatz, dass er den Grund Gharar dort nicht nennt.
 * SEO118 R10 (D36, Plan data/seo/seo118/trading-halal-pruefung.md Schritt 6): Die H2 „Was sagt ein Gelehrter zu Optionen, Futures und CFDs?“ ist in die FAQ
 * „Sind Optionen und CFDs wegen Gharar verboten?“ eingegangen (Sätze unverändert), die Fragen „Ist Futures-Trading haram?“ und „Sind Optionen haram?“
 * stehen als Überschrift nur auf /blog/ist-trading-haram.
 */

const PFAD = "/blog/gharar";
const URL_VOLL = `${SITE}${PFAD}`;
const DEPOT = "/vergleich/depot";
const VEROEFFENTLICHT = { text: "16.08.2026", iso: "2026-08-16T09:00:00+02:00" };
const AKTUALISIERT = { text: "09.12.2026", iso: "2026-12-09T09:00:00+01:00" };
const RECHTSHINWEIS =
  "";
const TABELLE_KLASSE =
  "[&_tbody_th]:font-medium [&_tbody_th]:text-[hsl(var(--blog-dunkel))] dark:[&_tbody_th]:text-foreground [&_figcaption]:mt-3 [&_figcaption]:text-[16px] [&_figcaption]:leading-6 [&_figcaption]:text-[hsl(var(--blog-text))]";

/* ------------------------------------------------------------------ */
/* Daten                                                               */
/* ------------------------------------------------------------------ */

const nr1 = topDrei()[0];
const NR_EINS = nr1.anbieter;
const NR_EINS_LOGO = { id: NR_EINS.id, name: NR_EINS.name, domain: NR_EINS.domain };

/** Aussagen, die fest im Text stehen und nur gelten, solange die Daten sie tragen (Test gharar.test.tsx). */
export const DATEN_AUSSAGEN = {
  /** Die Nr. 1 des Depot-Vergleichs hat Partnerlink (Block 3, Karte rechts, Schluss) */
  nrEinsMitLink: Boolean(NR_EINS.link),
  /** Antwortsatz und Block 3 nennen die Zahl der Depots im Vergleich */
  depotZahlDa: depotAnzahl > 0 && depotOhneZinsen > 0 && depotOhneZinsen <= depotAnzahl,
};

/* ------------------------------------------------------------------ */
/* Titel, Meta                                                         */
/* ------------------------------------------------------------------ */

/** Kein gemessenes Hauptwort (Bauliste L49): Der Name der Seite „Was ist Gharar“ steht vorn, dahinter der Kern der Definition. Title und H1 gleich, 52 Zeichen. */
export const TITEL = "Was ist Gharar? Die unbekannte Komponente im Vertrag";
/** Title-Tag (SEO117 R2 P6): beginnt mit dem Hauptwort der Beitragskarte „gharar“, unterscheidet sich von der H1, 40 Zeichen; Prüfung R2: ohne Dreierreihe und ohne „Maysir“ (eigene Seite /blog/maysir), trägt „gharar bedeutung“ und „gharar islam“ (Karte gharar). */
export const TITLE_TAG = "Gharar: Bedeutung und Beispiele im Islam";
export const META =
  "Was ist Gharar? Eine unbekannte Komponente im Tauschvertrag, so groß, dass sie den Vertrag berührt. Mit Beispielen: Glücksspiel, Versicherung, Dringlichkeit.";

const H = {
  kurz: { id: "kurz-gesagt", text: "Kurz gesagt" },
  was: { id: "was-ist-gharar", text: "Was ist Gharar?" },
  jede: { id: "jede-unklarheit", text: "Ist jede Unklarheit im Vertrag verboten?" },
  maysir: { id: "gharar-und-maysir", text: "Was ist der Unterschied zwischen Gharar und Maysir?" },
  risiko: { id: "risiko-und-gharar", text: "Ist Risiko dasselbe wie Gharar?" },
  beispiele: { id: "klassische-beispiele", text: "Was sind klassische Beispiele für Gharar?" },
  erkennen: { id: "unbekanntes-erkennen", text: "Woran erkennst du, was in einem Vertrag unbekannt ist?" },
  pruefen: { id: "vier-fragen", text: "Welche vier Fragen helfen bei jedem Vertrag?" },
  ausnahme: { id: "ausnahme", text: "Wann kann ein Gharar-Vertrag erlaubt werden?" },
  fragen: { id: "haeufige-fragen", text: "Häufige Fragen zu Gharar" },
} as const;

const INHALT: InhaltEintrag[] = [
  { id: H.kurz.id, titel: H.kurz.text },
  { id: H.was.id, titel: H.was.text },
  { id: H.jede.id, titel: H.jede.text },
  { id: H.risiko.id, titel: H.risiko.text },
  { id: H.beispiele.id, titel: H.beispiele.text },
  { id: H.maysir.id, titel: H.maysir.text },
  { id: H.erkennen.id, titel: H.erkennen.text },
  { id: H.pruefen.id, titel: H.pruefen.text },
  { id: H.ausnahme.id, titel: H.ausnahme.text },
  { id: H.fragen.id, titel: H.fragen.text },
];

/** Das Beispiel der Versicherung, so wie Hourani es in Ep. 19 (00:30:40 bis 00:35:33) durchgeht. */
const VERSICHERUNG: { schluessel: string; frage: string; antwort: string; bekannt: string }[] = [
  { schluessel: "kaufe", frage: "Was kaufe ich?", antwort: "Die Absicherung eines Risikos, keine bestimmte Sache", bekannt: "Grob" },
  { schluessel: "zahle", frage: "Was zahle ich?", antwort: "Der Beitrag", bekannt: "Bekannt" },
  { schluessel: "gedeckt", frage: "Was ist abgedeckt?", antwort: "Die versicherte Sache, grob", bekannt: "Grob bekannt" },
  { schluessel: "zurueck", frage: "Bekomme ich etwas zurück?", antwort: "Ob überhaupt, weiß niemand vorher", bekannt: "Unbekannt" },
  { schluessel: "wieviel", frage: "Wie viel bekomme ich zurück?", antwort: "Offen", bekannt: "Unbekannt" },
  { schluessel: "dauer", frage: "Wie lange läuft der Vertrag?", antwort: "Offen", bekannt: "Unbekannt" },
];

/* ------------------------------------------------------------------ */
/* Fragen                                                              */
/* ------------------------------------------------------------------ */

export const FRAGEN: Frage[] = [
  {
    frage: "Was bedeutet Gharar?",
    antwort: [
      // Fundstelle: sagt Sheikh Ibrahim Hourani (Ep. 01)
      "Eine unbekannte Komponente in einem Tauschvertrag, die so groß ist, dass sie den Vertrag direkt berührt.",
      "Die Konsequenz des Vertrages ist dadurch unbekannt.",
    ],
  },
  {
    frage: "Macht jede Unklarheit einen Vertrag haram?",
    antwort: [
      "Nein. Es gibt verschiedene Arten von Gharar, und nicht alle machen die Transaktion automatisch haram oder ungültig, sagt ein Gelehrter.",
    ],
  },
  {
    frage: "Ist jedes Risiko Gharar?",
    antwort: [
      "Nein. Wer ein Geschäft aufbaut oder Anteile an einer Firma kauft, trägt Risiko, und genau daraus entsteht der erlaubte Gewinn.",
      "Gharar liegt erst vor, wenn der Vertrag selbst wesentliche Punkte offenlässt.",
    ],
  },
  {
    frage: "Ist Glücksspiel Gharar?",
    antwort: [
      // Fundstelle: Hourani nennt Glücksspiel die extremste Form von Gharar, die existieren kann
      "Glücksspiel ist die extremste Form von Gharar, die existieren kann. Darum erwähnen viele Gelehrte beides zusammen.",
      "Manche Gelehrte bezeichnen Glücksspiel selten auch als Gharar. Es kommt darauf an, wie sie es vorher definiert haben.",
    ],
  },
  {
    frage: "Wie prüfe ich schnell, ob ein Vertrag zu unklar ist?",
    antwort: [
      "Vier Fragen: Was bekomme ich genau, was zahle ich genau, wann und wie sicher kommt es, und würde eine Seite den Vertrag noch abschließen, wenn sie den Ausgang vorher kennen würde?",
      "Lautet die letzte Antwort Nein, hängt das Geschäft am Zufall.",
    ],
  },
  {
    frage: "Ist eine Versicherung Gharar?",
    antwort: [
      "Ein Gelehrter sagt: Entweder ist der Versicherungsvertrag ein Riba-Vertrag oder ein Gharar-Vertrag. Wer nicht sagt, dass er ein Riba-Vertrag ist, sagt, dass er ein Gharar-Vertrag ist.",
      "Er nennt den Gharar dort extrem. Pflichtversicherungen werden milder beurteilt, weil sie unvermeidbar sind.",
      <>
        Mehr dazu steht unter <TL to="/blog/sind-versicherungen-haram">{beitragName("/blog/sind-versicherungen-haram")}</TL>
      </>,
    ],
  },
  {
    frage: "Wann kann ein Gharar-Vertrag erlaubt werden?",
    antwort: [
      "Am Versicherungsvertrag sagt ein Gelehrter: Ist er ein Gharar-Vertrag, ist er verboten, könnte aber erlaubt werden, wenn eine Dringlichkeit besteht.",
      "Ist er ein Riba-Vertrag, ist er nur erlaubt, wenn eine Notwendigkeit besteht.",
    ],
  },
  {
    frage: "Warum wird die Versicherung milder beurteilt als der Kredit?",
    antwort: [
      "Weil die Hürde für eine Ausnahme unterschiedlich hoch ist. Ein Vertrag, der wegen Unklarheit beanstandet wird, kann bei einer Dringlichkeit zulässig werden.",
      "Ein Zinsvertrag erst bei einer echten Notwendigkeit, also wenn es wirklich nicht anders geht.",
    ],
  },
  {
    frage: "Wer entscheidet, ob eine Dringlichkeit vorliegt?",
    antwort: [
      // Fundstelle: Hourani sagt: Nur ein Gelehrter kann einschätzen
      "Ein Gelehrter. Nur ein Gelehrter kann einschätzen, ob man in einer Notwendigkeit oder in einer Dringlichkeit ist.",
    ],
  },
  {
    frage: "Sind Optionen und CFDs wegen Gharar verboten?",
    antwort: [
      "Nach verbreiteter Auffassung ja, häufig kommt der Glücksspielcharakter hinzu.",
      "Ein Gelehrter nennt Derivate wie Futures, Options und Swaps haram, in Einstimmigkeit; den Grund Gharar nennt er an dieser Stelle nicht.",
      // SEO118 R10: Satz aus der früheren H2 „Was sagt ein Gelehrter zu Optionen, Futures und CFDs?“ (Hourani Ep. 18 01:14:51, Derivate mit Bezugswert).
      "Derivate haben keinen eigenen Wert, sondern beziehen sich in ihrem Wert auf etwas anderes.",
      <>
        Was er zu Forex und CFDs sagt, steht unter <TL to="/blog/ist-trading-haram">{beitragName("/blog/ist-trading-haram")}</TL>
      </>,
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
      knowsAbout: ["Gharar", "Islamisches Vertragsrecht", "Islamic Finance", "Halal Investieren", "Depot"],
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

const Gharar = () => (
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
      fuss={<p className="max-w-[760px] text-[13px] leading-relaxed text-muted-foreground">{RECHTSHINWEIS}</p>}
    >
      {/* Hook (Elias SEO118-09), dann Antwort zuerst: Hauptwort im Satz, Name und Zahl, unter 300 Zeichen. */}
      <Fliesstext>
        <p data-hook="">
          Viele Muslime wissen nicht, wann Unklarheit in einem Vertrag zum Problem wird. Hier siehst du, was Gharar bedeutet und wie du einen Vertrag mit vier Fragen prüfst.
        </p>
        <p data-antwort-zuerst="">
          Gharar ist eine unbekannte Komponente in einem Tauschvertrag, so groß, dass sie den Vertrag direkt berührt, so erklären es Gelehrte. Glücksspiel ist die extremste Form. Wer lieber anlegt, vergleicht {depotAnzahl} Depots.
        </p>
        <p>
          Wer Anteile an Firmen kaufen statt wetten will, findet Depots unter <TL to={DEPOT}>{ANKER_VERGLEICH[DEPOT]}</TL>.
        </p>
      </Fliesstext>

      <section>
        <H2 id={H.kurz.id}>{H.kurz.text}</H2>
        <Fliesstext>
          <ul>
            <li>Gharar ist eine unbekannte Komponente in einem Tauschvertrag, die den Vertrag direkt berührt.</li>
            <li>Nicht jede Art von Gharar macht einen Vertrag automatisch haram oder ungültig.</li>
            <li>Glücksspiel ist die extremste Form von Gharar.</li>
            <li>Wirtschaftliches Risiko ist erlaubt, ohne es gäbe es keinen Gewinn. Gharar ist Unklarheit im Vertrag.</li>
            <li>Am Versicherungsvertrag sagt ein Gelehrter: Ein Gharar-Vertrag könnte bei einer Dringlichkeit erlaubt werden. Das beurteilt ein Gelehrter.</li>
          </ul>
        </Fliesstext>
      </section>

      {/* Aufruf 1 (05-system Regel 15 a): Top 3 der Depots, führt zum Freebie. */}
      <Base44Aufruf erster form="top3" titel={`Meine Top 3 Halal-Depots aus ${depotAnzahl}`} knopfText="Zu meiner Top 3" ziel={TOP3_ZIEL} stelle="text-vorn" />

      <section>
        <H2 id={H.was.id}>{H.was.text}</H2>
        <Fliesstext>
          <p>Gharar betrifft einen Tauschvertrag, also einen Vertrag im wirtschaftlichen Sinn. Eine Komponente oder die Konsequenz dieses Vertrages ist unbekannt.</p>
          <figure data-vorlage="erklaerbild" className="my-8 max-w-[520px]">
            <IlluGharar />
            <figcaption className="mt-3 text-[16px] leading-6">Links steht fest, was du bekommst und was du zahlst. Rechts steht ein Fragezeichen. Der Betrag im Bild ist ein erfundenes Beispiel.</figcaption>
          </figure>
          <p>Frühere Gelehrte haben es einfacher gesagt: Das, was den Kauf so gestaltet, dass die Konsequenz nicht abschätzbar oder unbekannt ist.</p>
          <p>Heute ist es genauer definiert, weil es verschiedene Arten davon gibt. Sie beziehen sich auf den Vertragsschluss selbst oder auf den Vertragsinhalt und den Vertragsgegenstand.</p>
          {/* Hourani fasst es so zusammen: */}
          <p>Zusammengefasst: Etwas macht die Konsequenz unbekannt, eine unbekannte Komponente im Vertrag. Sie ist so groß, dass sie den Vertrag direkt berührt.</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.jede.id}>{H.jede.text}</H2>
        <Fliesstext>
          <p>Nein. Es gibt verschiedene Arten von Gharar, und nicht alle machen die Transaktion automatisch haram oder ungültig, sagt ein Gelehrter.</p>
          <p>Darum reicht nicht jede offene Kleinigkeit. Die unbekannte Komponente muss groß genug sein, dass sie den Vertrag direkt berührt.</p>
          <p>Wo diese Schwelle genau liegt, sagt er an dieser Stelle nicht.</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.risiko.id}>{H.risiko.text}</H2>
        <Fliesstext>
          <p>Nein. Verboten ist nicht das Risiko. Verboten ist, dass eine Seite nicht weiß, worauf sie sich einlässt.</p>
          <p>Wer einen Laden aufmacht, trägt Risiko. Wer Aktien kauft, trägt Risiko. Beides ist ausdrücklich erlaubt, ohne Risiko gäbe es keinen erlaubten Gewinn.</p>
          <p>Gharar meint etwas anderes: Der Gegenstand, der Preis oder die Lieferung sind so unbestimmt, dass der Vertrag zum Glücksspiel wird.</p>
          <p>Deshalb greift der Begriff auch dort, wo niemand betrügen will. Es geht nicht um die Absicht, sondern darum, was im Vertrag steht.</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.beispiele.id}>{H.beispiele.text}</H2>
        <Fliesstext>
          <p>Die Überlieferung nennt Fälle, die auf den ersten Blick weit weg wirken. Ihr Muster ist bis heute dasselbe.</p>
          <p>Der Fisch im Wasser. Verkauft wird, was noch gefangen werden muss. Niemand weiß, ob und wie viel. Der Käufer zahlt für eine Möglichkeit.</p>
          <p>Das ungeborene Tier. Verkauft wird, was noch nicht da ist und vielleicht nie kommt.</p>
          <p>Der Steinwurf. Der Käufer wirft einen Stein über einen Warenhaufen und bekommt, worauf er landet. Der Gegenstand ist bis zum Schluss unbestimmt.</p>
          <p>Das Muster: Eine Seite zahlt sicher, die andere liefert unsicher. Der Gewinn hängt nicht an Arbeit oder Ware, sondern am Zufall.</p>
          <p>Genau das steckt auch in modernen Verträgen, nur besser formuliert.</p>
          <p>Kleines Gharar stört nicht. Wer eine Wassermelone kauft, weiß auch nicht, wie sie innen aussieht. Wer eine Wohnung mietet, weiß nicht, wie viel Wasser er verbrauchen wird.</p>
          <p>Solche Reste sind unvermeidbar und werden hingenommen. Zum Problem wird die Unklarheit erst, wenn sie wesentlich ist, also den Kern des Geschäfts betrifft.</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.maysir.id}>{H.maysir.text}</H2>
        <Fliesstext>
          <p>Gharar ist Unklarheit im Vertrag. Maysir ist Glücksspiel, also ein Geschäft, bei dem der Gewinn der einen Seite der Verlust der anderen ist und beides vom Zufall abhängt.</p>
          {/* Glücksspiel ist die extremste Form von Gharar, die existieren kann, sagt Hourani. */}
          <p>Glücksspiel ist die extremste Form von Gharar, die existieren kann. Deshalb erwähnen viele Gelehrte beides zusammen.</p>
          <p>Es kann irreführend sein, wenn man das Thema nicht von Grund auf studiert hat. Manche Gelehrte zählen bestimmte Gharar-Transaktionen zum Glücksspiel.</p>
          <p>Andere bezeichnen das Glücksspiel selten auch als Gharar. Es kommt darauf an, wie sie es vorher definiert haben.</p>
          <p>
            Das Wort des Korans für Glücksspiel ist Maysir. Alles dazu steht unter <TL to="/blog/maysir">{beitragName("/blog/maysir")}</TL>.
          </p>
        </Fliesstext>
      </section>

      {/* Aufruf 2 (Regel 15 b): Selbsttest, nach der Definition. */}
      <Base44Aufruf form="match" titel={selbsttestTitel("depot", depotAnzahl)} knopfText={SELBSTTEST_TEXT} ziel={MATCH_ZIEL} stelle="text-kurz" />

      <section>
        <H2 id={H.erkennen.id}>{H.erkennen.text}</H2>
        <Fliesstext>
          {/* Hourani geht es am Versicherungsvertrag durch: */}
          <p>Am Versicherungsvertrag lässt es sich durchgehen: Ich kaufe etwas. Was kaufe ich? Keine Ahnung. Ich kaufe die Absicherung eines Risikos.</p>
          <p>Bekannt ist, was du zahlst, und grob, was abgedeckt ist. Alles Weitere ist komplett unbekannt.</p>
        </Fliesstext>
        <div className={TABELLE_KLASSE}>
          <RuhigeTabelle
            merkmalTitel="Frage"
            beschriftung="Was bei einer Versicherung bekannt und was unbekannt ist"
            spalten={["Bei der Versicherung", "Stand"]}
            zeilen={VERSICHERUNG.map((z) => ({ schluessel: z.schluessel, merkmal: z.frage, werte: [z.antwort, z.bekannt] }))}
          />
        </div>
        <Fliesstext>
          <p>Ein Gelehrter nennt das eine Art Glücksspiel: Die Gesellschaft wettet darauf, dass so wenige Leute wie möglich einen Schaden bekommen.</p>
          <p>Entweder ist der Versicherungsvertrag ein Riba-Vertrag oder ein Gharar-Vertrag, sagt er. Wer nicht sagt, dass er ein Riba-Vertrag ist, sagt, dass er ein ganz harter Gharar-Vertrag ist.</p>
          <p>
            Einen solchen Vertrag kann man laut ihm auch nicht verschönern. Die Einzelheiten stehen unter <TL to="/blog/sind-versicherungen-haram">Sind Versicherungen haram?</TL>
          </p>
          <p>Pflichtversicherungen werden milder beurteilt, weil sie unvermeidbar sind. Er sagt: Da kann man ein Auge zudrücken, denn du hast keine andere Wahl.</p>
          <p>Die Pflichtversicherungen sind laut ihm außen vor, vor den islamischen Urteilen. Bei freiwilligen Versicherungen gilt das Vorige.</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.pruefen.id}>{H.pruefen.text}</H2>
        <Fliesstext>
          <p>Vier Fragen reichen für fast alles, und die vierte ist die schärfste. Wer einen Vertrag so prüfen will, braucht kein Fachwissen.</p>
          <ul>
            <li>Was genau bekomme ich? Ist die Sache oder Leistung bestimmt, oder steht dort eine Möglichkeit? Ein Gegenstand, den niemand beschreiben kann, ist das erste Warnzeichen.</li>
            <li>Was genau zahle ich? Steht der Gesamtpreis fest, oder kann er sich später ändern? Ein Preis, den eine Seite einseitig bestimmt, ist kein vereinbarter Preis.</li>
            <li>Wann und wie sicher wird geliefert? Gibt es einen Termin, oder hängt alles an einem Ereignis, das eintreten kann oder nicht? Existiert die Sache überhaupt schon?</li>
            <li>Würde eine Seite den Vertrag noch abschließen, wenn sie den Ausgang kennen würde? Das ist der schärfste Test. Wenn du beim Sofakauf vorher wüsstest, wie es aussieht, würdest du es trotzdem kaufen. Wenn du beim Lottoschein vorher wüsstest, dass die Zahlen nicht kommen, würdest du ihn nicht kaufen. Wo die Antwort Nein lautet, hängt das ganze Geschäft am Zufall.</li>
          </ul>
          {/* Hourani sagt zum Glücksspiel: */}
          <p>Beim Glücksspiel gilt: Wüssten beide Personen, wie es ausgeht, würde einer von beiden die Transaktion nicht eingehen.</p>
          <p>Bleibt eine der vier Antworten offen, heißt das nicht sofort verboten. Es heißt: nachlesen, nachfragen, und im Zweifel jemanden fragen, der sich auskennt.</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.ausnahme.id}>{H.ausnahme.text}</H2>
        <Fliesstext>
          <p>Eine Gelehrtenquelle erklärt es am Versicherungsvertrag. Ist er ein Gharar-Vertrag, ist er verboten, könnte aber erlaubt werden, wenn eine Dringlichkeit besteht.</p>
          <p>Ist er ein Riba-Vertrag, ist er nur erlaubt, wenn eine Notwendigkeit besteht.</p>
          <p>Dringlichkeit heißt: Ohne wäre es eine erhebliche Härte, du kämst nur mit großer Mühe zurecht.</p>
          <p>Notwendigkeit heißt: Es geht wirklich nicht anders, Leben, Gesundheit oder Obdach stehen auf dem Spiel. Deshalb ist beim Zinskredit fast nie Raum für eine Ausnahme.</p>
          <p>Ob du in einer Dringlichkeit oder Notwendigkeit bist, kann nur ein Gelehrter einschätzen. Er rät, das mit einem Gelehrten zu besprechen.</p>
          <p>
            Zu Riba lies <TL to="/blog/zinsen-im-islam">Zinsen im Islam</TL>.
          </p>
        </Fliesstext>
      </section>

      {/* Brücke zum Depot (SEO118-09, Elias: bei fernen Themen vom Zinsproblem des Themas zum eigenen Depot, danach der Top-3-Block). Kein Name von Platz 1 im Text. Der Grund für Platz 1 steht im Schluss. */}
      <DepotBruecke>
        <p>Gharar und Riba stecken oft im selben Vertrag. Auch beim Anlegen kommt es auf die Zinsen an: Auf dem Guthaben im Depot können sie laufen.</p>
        <p>{depotOhneZinsen} von {depotAnzahl} Depots nutzt du ohne Zinsen.</p>
      </DepotBruecke>

      <PartnerHinweis />

      <section id="faq">
        <H2 id={H.fragen.id}>{H.fragen.text}</H2>
        <FragenOffen fragen={FRAGEN} />
      </section>
      <Quellen eintraege={QUELLEN_LISTE} />
    </Base44Seite>
  </main>
);

export default Gharar;
