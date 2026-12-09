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
import { beitragName } from "@/data/wissenBeitraege";
import { depotAnzahl, depotOhneZinsen } from "@/data/depotRatgeber";
import { etfsMitSpendeBeleg } from "@/data/halalEtfListe";
import { TITELBILD_F_JPG } from "@/data/titelbilder";
import { IlluReinigung } from "@/components/illu";
import { quellenVon } from "@/data/beitragQuellen";
import { DepotBruecke } from "@/pages/blog/GiroBruecke";
import { DEPOT_TOP3_RECHTS, PLATZ_EINS_GRUND_DEPOT } from "@/pages/blog/aufrufEnde";

const QUELLEN_LISTE = quellenVon("ertraege-reinigen");

/**
 * /blog/ertraege-reinigen, Umbau in die Form „Wissensbeitrag und Erklärer“ (SEO107 Nacht, 06.12.2026, Bau-Helfer W5, Zeile L48 der Bauliste,
 * Blatt 05-system.md Abschnitt 3.4 und 4). Kein gemessenes Hauptwort: Name der Seite bleibt „Dividenden reinigen“ (Menü, Übersicht, Sukuk-Beitrag),
 * Antwort zuerst, die KI-Frage „Was mache ich mit Zinsen, die ich von der Bank bekommen habe?“ wortgleich als erste H2 (Semrush 370, Thema Negativzinsen),
 * Links zu den Geschwistern und zur Money Page (/vergleich/depot), drei Aufrufe (Top 3, Selbsttest, Platz 1 der Depots), Karte rechts, Schluss.
 * Religiöse Aussagen sind die der alten Fassung (git c9296714) in Wortlaut und Sache, mit Hourani-Quelle, wo es eine gibt (Ep. 13 und 18, Verkaufsprospekt iShares
 * über die Daten, Anbieterseiten der Apps über screenerVergleich.ts; Begleitdatei docs/blog/pruefer-seo106/ertraege-reinigen.txt.belege.md). Wieder drin (Nacharbeit
 * nach P2c), im alten Wortlaut ohne eigene Quelle und in bau-w5.md unter „Für Elias“: strengere Gelehrte, thesaurierend, Kursgewinne, nachholen, nicht auf die Zakat
 * anrechnen, keine Spendenquittung, HSBC-Nachtrag. Nicht übernommen, weil ohne Quelle und Streichen zulässig: Preise der Apps, Invesco-Zeile.
 */

const PFAD = "/blog/ertraege-reinigen";
const URL_VOLL = `${SITE}${PFAD}`;
const DEPOT = "/vergleich/depot";
const VEROEFFENTLICHT = { text: "16.08.2026", iso: "2026-08-16T09:00:00+02:00" };
const AKTUALISIERT = { text: "09.12.2026", iso: "2026-12-09T09:00:00+01:00" };
const RECHTSHINWEIS =
  "Angaben zu Anbietern und Apps beruhen auf deren öffentlichen Seiten, Stand September 2026. Die Zahlen im Beispiel und im Bild sind erfunden.";
const TABELLE_KLASSE =
  "[&_tbody_th]:font-medium [&_tbody_th]:text-[hsl(var(--blog-dunkel))] dark:[&_tbody_th]:text-foreground [&_figcaption]:mt-3 [&_figcaption]:text-[16px] [&_figcaption]:leading-6 [&_figcaption]:text-[hsl(var(--blog-text))]";

/* ------------------------------------------------------------------ */
/* Daten                                                               */
/* ------------------------------------------------------------------ */

const nr1 = topDrei()[0];
const NR_EINS = nr1.anbieter;
const NR_EINS_LOGO = { id: NR_EINS.id, name: NR_EINS.name, domain: NR_EINS.domain };
const ETFS_MIT_SPENDE = etfsMitSpendeBeleg();

/** Aussagen, die fest im Text stehen und nur gelten, solange die Daten sie tragen (Test ertraegeReinigen.test.tsx). */
export const DATEN_AUSSAGEN = {
  /** Die Nr. 1 des Depot-Vergleichs hat Partnerlink (Block 3, Karte rechts, Schluss) */
  nrEinsMitLink: Boolean(NR_EINS.link),
  /** Absatz zum Depot und Block 3 nennen die Zahl der Depots im Vergleich */
  depotZahlDa: depotAnzahl > 0 && depotOhneZinsen > 0 && depotOhneZinsen <= depotAnzahl,
  /** Der Text sagt „vier iShares-ETFs“: genau so viele ETFs der Liste tragen den Beleg des Verkaufsprospekts, und alle heißen iShares */
  vierIsharesMitSpendeBeleg: ETFS_MIT_SPENDE.length === 4 && ETFS_MIT_SPENDE.every((e) => e.name.startsWith("iShares")),
};

/* ------------------------------------------------------------------ */
/* Titel, Meta                                                         */
/* ------------------------------------------------------------------ */

/** Kein gemessenes Hauptwort (Bauliste L48): Der Name der Seite „Dividenden reinigen“ steht vorn, dahinter die Frage, die sie beantwortet. Title und H1 gleich, 58 Zeichen. */
export const TITEL = "Dividenden reinigen: was du mit Zinsen und Erträgen machst";
/** Title-Tag (SEO117 R2 P6): beginnt mit dem Hauptwort der Beitragskarte „erträge reinigen“, unterscheidet sich von der H1, 50 Zeichen. */
export const TITLE_TAG = "Erträge reinigen: Anteil berechnen und weitergeben";
export const META =
  "Dividenden reinigen: Zinsen vom Konto und unreine Erträge aus Aktien gibst du weiter. Wohin das Geld nicht geht, wie du den Anteil ausrechnest, was Fonds tun.";

const H = {
  kurz: { id: "kurz-gesagt", text: "Kurz gesagt" },
  zinsen: { id: "zinsen-von-der-bank", text: "Was mache ich mit Zinsen, die ich von der Bank bekommen habe?" },
  wohin: { id: "wohin-mit-dem-geld", text: "Wohin geht das unreine Geld?" },
  warum: { id: "warum-bleibt-etwas-uebrig", text: "Warum bleibt bei einer Aktie etwas Unreines übrig?" },
  wer: { id: "wer-gibt-es-weiter", text: "Wer gibt das Geld bei Aktien weiter, die Firma oder du?" },
  rechnen: { id: "so-rechnest-du", text: "Wie rechnest du den unreinen Anteil aus?" },
  apps: { id: "welche-app", text: "Welche App hilft beim Rechnen?" },
  wann: { id: "wann-bereinigen", text: "Wann bereinigst du, und was ist mit den Jahren davor?" },
  fragen: { id: "haeufige-fragen", text: "Häufige Fragen zum Reinigen der Erträge" },
} as const;

const INHALT: InhaltEintrag[] = [
  { id: H.kurz.id, titel: H.kurz.text },
  { id: H.zinsen.id, titel: H.zinsen.text },
  { id: H.wohin.id, titel: H.wohin.text },
  { id: H.warum.id, titel: H.warum.text },
  { id: H.wer.id, titel: H.wer.text },
  { id: H.rechnen.id, titel: H.rechnen.text },
  { id: H.apps.id, titel: H.apps.text },
  { id: H.wann.id, titel: H.wann.text },
  { id: H.fragen.id, titel: H.fragen.text },
];

/** Das Rechenbeispiel, im Aufbau von Hourani (Ep. 18 00:45:55). Die Zahlen sind erfunden und stehen so im Rechtshinweis. */
const BEISPIEL: { schluessel: string; schritt: string; rechnung: string; beispiel: string }[] = [
  { schluessel: "haram", schritt: "Unreine Einnahmen der Firma", rechnung: "aus dem Geschäftsbericht", beispiel: "2.000.000 €" },
  { schluessel: "aktien", schritt: "Aktien der Firma am Markt", rechnung: "Zahl aller Aktien", beispiel: "50.000.000" },
  { schluessel: "je-aktie", schritt: "Unreines Geld je Aktie", rechnung: "Einnahmen geteilt durch Aktien", beispiel: "0,04 €" },
  { schluessel: "deine", schritt: "Deine Aktien", rechnung: "laut Depotauszug", beispiel: "200" },
  { schluessel: "betrag", schritt: "Dein Betrag", rechnung: "je Aktie mal deine Aktien", beispiel: "8 €" },
];

/* ------------------------------------------------------------------ */
/* Fragen                                                              */
/* ------------------------------------------------------------------ */

export const FRAGEN: Frage[] = [
  {
    frage: "Was bedeutet Aktienbereinigung?",
    antwort: [
      "Auch geprüfte Firmen haben kleine Erträge aus Zinsen oder aus Nebengeschäften, die nicht erlaubt sind.",
      "Der darauf entfallende Anteil deiner Erträge wird ausgerechnet und weitergegeben, ohne dafür eine Belohnung zu erwarten. Auf Arabisch heißt das Tathir, auf Englisch Purification.",
    ],
  },
  {
    frage: "Wie viel Prozent muss ich bereinigen?",
    antwort: [
      "Das hängt vom Fonds oder von der Aktie ab. Viele Anbieter veröffentlichen einmal im Jahr einen Satz, oft im niedrigen einstelligen Prozentbereich der Ausschüttung.",
      "Fehlt die Angabe, wird verbreitet der maximal zulässige Anteil aus dem Screening angesetzt, also fünf Prozent der Erträge.",
    ],
  },
  {
    frage: "Zählt das weitergegebene Geld als Sadaqa?",
    antwort: [
      "Nein. Ein Gelehrter sagt: Man sagt zwar, das ist eine Spende, aber es gilt nicht als Sadaqa für die Person, sondern sie gibt das einfach weg.",
      "Auf die Zakat rechnest du es auch nicht an. Beides sind verschiedene Dinge.",
      <>
        Was Sadaqa ist und wie viel du freiwillig gibst: <TL to="/blog/spenden-im-islam">{beitragName("/blog/spenden-im-islam")}</TL>
      </>,
    ],
  },
  {
    frage: "Darf ich Zinsen für den Bau einer Moschee spenden?",
    antwort: [
      "Nein. Nach einer Gelehrtenquelle darf das Geld nicht für ehrenhafte Zwecke gespendet werden, also nicht für den Bau einer Moschee und nicht für Korankopien.",
      "Möglich sind Essen und Trinken für Arme oder Verbrauchsgüter wie Seife und Toilettenpapier.",
    ],
  },
  {
    frage: "Wer muss bei Aktien das unreine Geld abführen?",
    antwort: [
      "Zuerst die Firma. Sie darf Haram-Einkünfte nicht behalten.",
      "Tut sie es nicht, muss der Aktionär das Haram-Geld abführen, sagt ein Gelehrter.",
    ],
  },
  {
    frage: "Wie viel unreine Einnahmen lässt der AAOIFI-Standard zu?",
    antwort: [
      "Haram-Einkünfte dürfen höchstens 5 % aller Einkünfte der Firma sein. Zinskredite und zinsbringende Anlagen sind je auf 30 % des Marktkapitalisierungswerts begrenzt.",
      "Manche Gelehrte sind strenger und lassen bei Zinsen gar keine Toleranz zu. Wer ihnen folgt, kauft solche Aktien nicht.",
    ],
  },
  {
    frage: "Welche ETFs spenden den unreinen Anteil selbst?",
    antwort: [
      "Bei den vier iShares-ETFs unserer Liste nennt der Verkaufsprospekt vom 21.09.2026 die Spende: Kleine Anteile aus nicht erlaubten Quellen werden an Organisationen gespendet, die das Gremium des Fonds genehmigt hat.",
      "Die vier HSBC Islamic Screened ETFs spenden den unreinen Anteil einmal im Jahr aus dem Fonds.",
      "Bei diesen ETFs gibt der Fonds den unreinen Anteil selbst weiter, für ihre Ausschüttungen musst du nichts mehr tun. Bei allen anderen bleibt die Bereinigung bei dir.",
    ],
  },
  {
    frage: "Muss ich bei einem thesaurierenden ETF auch bereinigen?",
    antwort: [
      "Nach verbreiteter Auffassung ja. Es gibt zwar keine Auszahlung, der Ertrag steckt aber im Kurs.",
      "Üblich ist, den vom Anbieter ausgewiesenen Betrag je Anteil mit der Zahl deiner Anteile zu multiplizieren. Fehlt die Angabe, hilft die Fünf-Prozent-Schätzung.",
    ],
  },
  {
    frage: "Muss ich Kursgewinne bereinigen?",
    antwort: [
      "Nach dem AAOIFI-Standard nicht. Bereinigt wird der Anteil der Erträge, der aus unerlaubten Quellen stammt, etwa Zinsen.",
      "Der Gewinn aus dem Verkauf deiner Anteile ist davon nicht betroffen.",
    ],
  },
  {
    frage: "Was ist, wenn ich jahrelang nicht bereinigt habe?",
    antwort: [
      "Nachholen, so gut es geht. Eine grobe Schätzung über die vergangenen Jahre mit fünf Prozent der Ausschüttungen ist besser als gar nichts.",
      "Niemand verlangt eine lückenlose Buchhaltung rückwirkend.",
    ],
  },
  {
    frage: "Welche App rechnet die Bereinigung aus?",
    antwort: [
      "Musaffa nennt in der Preistabelle einen Manual Purification Calculator, auch in der Gratis-Fassung.",
      "Zoya weist den Anteil nicht konformer Einnahmen aus. Den Betrag zum Spenden rechnest du selbst.",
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
      knowsAbout: ["Dividenden reinigen", "Zinsen weitergeben", "Islamic Finance", "Halal Investieren", "Depot"],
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

const ErtraegeReinigen = () => (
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
      {/* Hook (Elias SEO118-09), dann Antwort zuerst: Hauptwort im Satz, Zahl, unter 300 Zeichen. */}
      <Fliesstext>
        <p data-hook="">
          Viele Muslime bekommen Zinsen oder Dividenden und wissen nicht, wohin der unreine Anteil gehört. Hier siehst du, was du weitergibst, wie du es ausrechnest und wann du es tust.
        </p>
        <p data-antwort-zuerst="">
          Dividenden reinigen heißt, den unreinen Anteil deiner Erträge weiterzugeben. Zu Zinsen auf dem Konto sagen Gelehrte: Man nimmt das und gibt das weiter. Bei Aktien gilt nach AAOIFI eine Grenze von 5 %.
        </p>
        <p>
          Wer künftig keine Zinsen aufs Guthaben bekommen will, vergleicht {depotAnzahl} Depots unter <TL to={DEPOT}>{ANKER_VERGLEICH[DEPOT]}</TL>.
        </p>
      </Fliesstext>

      <section>
        <H2 id={H.kurz.id}>{H.kurz.text}</H2>
        <Fliesstext>
          <ul>
            <li>Zinsen sind Geld, das dir nicht zusteht. Du gibst es weiter.</li>
            <li>Es geht nicht in den Bau einer Moschee und nicht in Korankopien. Es zählt weder als Zakat noch als Sadaqa.</li>
            <li>Bei Aktien muss der Aktionär das Haram-Geld abführen, wenn die Firma es nicht tut.</li>
            <li>Bei Fonds, die den unreinen Anteil selbst weitergeben, musst du nichts mehr tun. Bei allen anderen musst du deine Erträge reinigen.</li>
            <li>Den Betrag rechnest du je Aktie aus: unreine Einnahmen geteilt durch alle Aktien, mal deine Aktien.</li>
          </ul>
        </Fliesstext>
      </section>

      {/* Aufruf 1 (05-system Regel 15 a): Top 3 der Depots, führt zum Freebie. */}
      <Base44Aufruf erster form="top3" titel={`Meine Top 3 Halal-Depots aus ${depotAnzahl}`} knopfText="Zu meiner Top 3" ziel={TOP3_ZIEL} stelle="text-vorn" />

      <section>
        <H2 id={H.zinsen.id}>{H.zinsen.text}</H2>
        <Fliesstext>
          <p>Du gibst sie weiter. Ein Gelehrter nennt Zinsen das sündhafte Geld, das einem islamisch gesehen nicht zusteht. Man nimmt das und man gibt das weiter.</p>
          <p>Gegeben wird es nicht als Sadaqa. Man sagt zwar, das ist eine Spende, aber sie gilt nicht als Sadaqa für die Person. Sie gibt das einfach weg.</p>
          <p>
            Ob du ein Zinskonto behalten darfst, steht unter <TL to="/blog/zinsen-im-islam">Zinsen im Islam</TL>. Wie du dein Konto umstellst, steht unter <TL to="/blog/girokonto-ohne-zinsen">Girokonto ohne Zinsen</TL>.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.wohin.id}>{H.wohin.text}</H2>
        <Fliesstext>
          <p>An Arme, etwa als Essen und Trinken, oder für Verbrauchsgüter wie Toilettenpapier und Seife für die Moschee, dann ist das Geld weg. Nicht für ehrenhafte Zwecke.</p>
          <p>Viele Gelehrte schließen ehrenhafte Zwecke aus, einer nennt den Bau einer Moschee und Korankopien.</p>
          <p>Nicht auf die Zakat anrechnen. Beides sind verschiedene Dinge.</p>
          <p>Keine Spendenquittung nutzen, wenn du dadurch Steuern sparst. Dann hättest du wieder einen Vorteil davon.</p>
          <figure data-vorlage="erklaerbild" className="my-8 max-w-[520px]">
            <IlluReinigung />
            <figcaption className="mt-3 text-[16px] leading-6">Von der Ausschüttung bleibt der saubere Teil bei dir. Der unreine Teil geht weiter.</figcaption>
          </figure>
          <p>Bei der Aktienbereinigung sagt er dasselbe: nicht für Korankopien und nicht für den Bau von Moscheen.</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.warum.id}>{H.warum.text}</H2>
        <Fliesstext>
          <p>Macht eine Firma neben ihrem Geschäft anderswo Geld, fließt das auch in deine Dividende, sagt ein Gelehrter. Als Aktionär besitzt du einen Teil von jedem kleinen Punkt der Firma.</p>
          <p>Darum gilt der AAOIFI-Standard von 2006. Haram-Einkünfte dürfen höchstens 5 % aller Einkünfte sein, Zinskredite und zinsbringende Anlagen je höchstens 30 % des Marktkapitalisierungswerts.</p>
          <p>Die Grenze ändert nichts am unreinen Geld. Ein Gelehrter sagt: Haram-Geld dürfen sie nicht behalten, es muss weggegeben werden.</p>
          <p>Die fünf Prozent sind eine Toleranz beim Kauf, kein Freibrief beim Behalten.</p>
          <p>Warum überhaupt eine Toleranz? Weil sonst fast keine Aktie übrig bliebe. Ein Grundsatz der Gelehrten ist, dass Kleinigkeiten übersehen werden, die man nicht vermeiden kann.</p>
          <p>Manche Gelehrte sind strenger und lassen bei Zinsen gar keine Toleranz zu. Wer ihnen folgt, kauft solche Aktien nicht.</p>
          <p>Dieser Beitrag folgt dem AAOIFI-Standard, weil die geprüften Fonds in unserer Datenbank darauf aufbauen.</p>
          <p>
            Wie die Prüfung der Firma abläuft, steht unter <TL to="/blog/sind-aktien-haram">Sind Aktien haram?</TL> Welche ETFs es gibt, steht unter <TL to="/blog/halal-etf">Halal ETF</TL>.
          </p>
        </Fliesstext>
      </section>

      {/* Aufruf 2 (Regel 15 b): Selbsttest, nach der Erklärung der zwei Meinungen. */}
      <Base44Aufruf form="match" titel={selbsttestTitel("depot", depotAnzahl)} knopfText={SELBSTTEST_TEXT} ziel={MATCH_ZIEL} stelle="text-kurz" />

      <section>
        <H2 id={H.wer.id}>{H.wer.text}</H2>
        <Fliesstext>
          <p>Zuerst die Firma. Sie ist verpflichtet, das Haram-Geld wegzugeben, denn es ist Haram-Geld und sie darf es nicht behalten.</p>
          <p>In der Praxis tun das große Firmen nicht. Gelehrte sagen: Wenn die Firma es nicht macht, muss der Aktionär dieses Haram-Geld abführen.</p>
          <p>
            Bei den vier iShares-ETFs unserer Liste nennt der Verkaufsprospekt vom 21.09.2026 eine Spende. Kleine Anteile aus nicht erlaubten Quellen werden durch eine Spende an Organisationen „purified“, die das Gremium des Fonds genehmigt hat.
          </p>
          <p>Der Fonds kann nicht garantieren, wofür eine Organisation das Geld verwendet.</p>
          <p>Bei diesen ETFs gibt der Fonds den unreinen Anteil selbst weiter, für ihre Ausschüttungen musst du nichts mehr tun. Bei allen anderen bleibt die Bereinigung bei dir.</p>
          <p>Bei den vier HSBC-ETFs steht die Regel im Nachtrag zum Verkaufsprospekt vom 22. Dezember 2025.</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.rechnen.id}>{H.rechnen.text}</H2>
        <Fliesstext>
          <p>Ein Gelehrter beschreibt den Weg so: Du bekommst eine Dividende und rechnest selbst aus, wie viel Haram-Geld die Firma bekommen hat.</p>
          <p>Das teilst du durch die Aktien der Firma am Markt und weißt, wie viel Haram-Geld auf eine Aktie fällt. Das multiplizierst du mit deinen Aktien. Diesen Wert führst du ab.</p>
        </Fliesstext>
        <div className={TABELLE_KLASSE}>
          <RuhigeTabelle
            merkmalTitel="Schritt"
            beschriftung="Rechenbeispiel mit erfundenen Zahlen: unreines Geld je Aktie mal deine Aktien"
            spalten={["Rechnung", "Beispiel"]}
            zeilen={BEISPIEL.map((z) => ({ schluessel: z.schluessel, merkmal: z.schritt, werte: [z.rechnung, z.beispiel] }))}
          />
        </div>
        <Fliesstext>
          <p>Bei einem ausschüttenden ETF rechnest du mit dem Satz des Anbieters: 300 € Ausschüttung mal 1,2 % sind 3,60 €. Die 3,60 € gibst du weiter, der Rest gehört dir.</p>
          <p>Ein thesaurierender ETF zahlt nichts aus, der Ertrag steckt im Kurs. Weist der Anbieter einen Betrag je Anteil aus, rechnest du 0,04 € mal 150 Anteile, das sind 6,00 €.</p>
          <p>Fehlt die Angabe, nimm die Ausschüttung eines vergleichbaren ausschüttenden Fonds als Näherung oder die Fünf-Prozent-Schätzung auf die jährliche Rendite.</p>
          <p>Kursgewinne musst du nicht bereinigen. Bereinigt wird nur der Ertragsanteil aus Zinsen oder Nebengeschäften, nicht der Gewinn aus dem Verkauf deiner Anteile.</p>
          <p>Bei Gold, Silber und Sukuk stellt sich die Frage in der Regel gar nicht, dort gibt es keine Firmengewinne.</p>
          <p>
            Wer nicht selbst rechnen will, nimmt den <TL to="/bereinigungsrechner">Bereinigungsrechner</TL>. Du trägst Ausschüttung und Satz ein.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.apps.id}>{H.apps.text}</H2>
        <Fliesstext>
          <p>Ein Gelehrter nennt es für eine normale Privatperson realistisch unmöglich, die Screenings selbst zu machen. Dafür gibt es Apps.</p>
          <p>Musaffa nennt in der Preistabelle einen Manual Purification Calculator, auch in der Gratis-Fassung. Zoya weist den Anteil nicht konformer Einnahmen aus, den Betrag zum Spenden rechnest du selbst.</p>
          <p>
            Beide Apps stehen im <TL to="/vergleich/screening-apps">Vergleich der Screening-Apps</TL>.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.wann.id}>{H.wann.text}</H2>
        <Fliesstext>
          <p>Einmal im Jahr reicht. Der praktischste Termin ist der Tag, an dem du ohnehin deine Zakat ausrechnest.</p>
          <p>Hast du in den letzten Jahren nie bereinigt, hol es nach, so gut es geht. Eine grobe Schätzung ist besser als gar nichts.</p>
          <p>Nimm die Ausschüttungen aus den alten Jahressteuerbescheinigungen deines Brokers, rechne mit fünf Prozent und gib den Betrag weg. Danach fängst du sauber an.</p>
        </Fliesstext>
      </section>

      {/* Brücke zum Depot (SEO118-09, Elias: bei fernen Themen vom Zinsproblem des Themas zum eigenen Depot, danach der Top-3-Block). Kein Name von Platz 1 im Text. Der Grund für Platz 1 steht im Schluss. */}
      <DepotBruecke>
        <p>Zinsen und unreine Anteile gibst du im Nachhinein weiter. Besser ist ein Depot, auf dessen Guthaben gar keine Zinsen anfallen.</p>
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

export default ErtraegeReinigen;
