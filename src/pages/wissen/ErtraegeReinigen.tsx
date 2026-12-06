import Seo from "@/components/Seo";
import { BIO, INSTAGRAM, LINKEDIN_FIRMA, PROFILE, SITE, TL, YOUTUBE } from "@/components/blog/bausteine";
import { Fliesstext, FragenOffen, H2, MATCH_ZIEL, RuhigeTabelle, TOP3_ZIEL, brotkrumenSchema, faqSchema, topDrei, type Frage } from "@/components/blog/bausteine2";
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
import { etfsMitSpendeBeleg } from "@/data/halalEtfListe";
import { TITELBILD_F_JPG } from "@/data/titelbilder";
import { IlluReinigung } from "@/components/illu";

/**
 * /blog/ertraege-reinigen, Umbau in die Form „Wissensbeitrag und Erklärer“ (SEO107 Nacht, 06.12.2026, Bau-Helfer W5, Zeile L48 der Bauliste,
 * Blatt 05-system.md Abschnitt 3.4 und 4). Kein gemessenes Hauptwort: Name der Seite bleibt „Dividenden reinigen“ (Menü, Übersicht, Sukuk-Beitrag),
 * Antwort zuerst, die KI-Frage „Was mache ich mit Zinsen, die ich von der Bank bekommen habe?“ wortgleich als erste H2 (Semrush 370, Thema Negativzinsen),
 * Links zu den Geschwistern und zur Money Page (/vergleich/depot), drei Aufrufe (Top 3, Selbsttest, Platz 1 der Depots), Karte rechts, Schluss.
 * Religiöse Aussagen stehen nur, wo eine Quelle sie trägt (Hourani Ep. 13 und 18, Verkaufsprospekt iShares über die Daten, Anbieterseiten der Apps über
 * screenerVergleich.ts; Begleitdatei docs/blog/pruefer-seo106/ertraege-reinigen.txt.belege.md). Nicht übernommen, weil ohne Quelle: Preise der Apps,
 * HSBC- und Invesco-Zeilen, „thesaurierend“, Kursgewinne, „nachholen“, „nicht auf die Zakat anrechnen“, „keine Spendenquittung“ (Notiz bau-w5.md).
 */

const PFAD = "/blog/ertraege-reinigen";
const URL_VOLL = `${SITE}${PFAD}`;
const DEPOT = "/vergleich/depot";
const VEROEFFENTLICHT = { text: "16.08.2026", iso: "2026-08-16T09:00:00+02:00" };
const AKTUALISIERT = { text: "06.12.2026", iso: "2026-12-06T09:00:00+01:00" };
const RECHTSHINWEIS =
  "Dieser Beitrag gibt Positionen von Sheikh Ibrahim Hourani wieder und dient ausschließlich zu Bildungszwecken. Er ist keine Fatwa und keine Steuer- oder Anlageberatung. Ob dir nach einer Spende des Fonds noch ein Betrag bleibt, und was für deinen Einzelfall gilt, klärt ein Gelehrter. Angaben zu Anbietern und Apps beruhen auf deren öffentlichen Seiten, Stand September 2026. Die Zahlen im Beispiel und im Bild sind erfunden.";
const TABELLE_KLASSE =
  "[&_tbody_th]:font-extrabold [&_tbody_th]:text-[hsl(var(--blog-dunkel))] dark:[&_tbody_th]:text-foreground [&_figcaption]:mt-3 [&_figcaption]:text-[16px] [&_figcaption]:leading-6 [&_figcaption]:text-[hsl(var(--blog-text))]";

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
export const TITLE_TAG = TITEL;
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
    frage: "Zählt das weitergegebene Geld als Sadaqa?",
    antwort: [
      "Nein. Hourani sagt: Man sagt zwar, das ist eine Spende, aber es gilt nicht als Sadaqa für die Person, sondern sie gibt das einfach weg.",
    ],
  },
  {
    frage: "Darf ich Zinsen für den Bau einer Moschee spenden?",
    antwort: [
      "Nein. Nach Houranis Worten darf das Geld nicht für ehrenhafte Zwecke gespendet werden, also nicht für den Bau einer Moschee und nicht für Korankopien.",
      "Möglich sind Essen und Trinken für Arme oder Verbrauchsgüter wie Seife und Toilettenpapier.",
    ],
  },
  {
    frage: "Darf ich das Zinskonto behalten, wenn ich die Zinsen weitergebe?",
    antwort: [
      "Nein. Hourani sagt: Dass du das Geld weggibst, erlaubt dir nicht, das Konto zu haben. Das Sparbuch, das Festgeld und das Tagesgeld sind das Problem.",
    ],
  },
  {
    frage: "Wer muss bei Aktien das unreine Geld abführen?",
    antwort: [
      "Zuerst die Firma. Sie darf Haram-Einkünfte nicht behalten.",
      "Tut sie es nicht, muss der Aktionär das Haram-Geld abführen, sagt Hourani.",
    ],
  },
  {
    frage: "Wie viel unreine Einnahmen lässt der AAOIFI-Standard zu?",
    antwort: [
      "Haram-Einkünfte dürfen höchstens 5 % aller Einkünfte der Firma sein. Zinskredite und zinsbringende Anlagen sind je auf 30 % des Marktkapitalisierungswerts begrenzt.",
      "Hourani vertritt diese Meinung persönlich nicht. Nach der ersten Meinung ist die Aktie haram, sobald im Finanzmanagement etwas haram ist.",
    ],
  },
  {
    frage: "Welche ETFs spenden den unreinen Anteil selbst?",
    antwort: [
      "Bei den vier iShares-ETFs unserer Liste nennt der Verkaufsprospekt vom 21.09.2026 die Spende: Kleine Anteile aus nicht erlaubten Quellen werden an Organisationen gespendet, die das Gremium des Fonds genehmigt hat.",
      "Für andere ETFs nennt diese Seite keine Quelle und sagt dazu nichts.",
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
      inLanguage: "de-DE",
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
  titel: "Dein erstes Halal-Depot, ohne Zinsen aufs Guthaben",
  knopfText: "Ich möchte starten",
  ziel: NR_EINS.link!,
  partner: true,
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
      rechts={<Base44AufrufRechts {...SCHLUSS} logo={NR_EINS_LOGO} />}
      schluss={<Base44Schluss {...SCHLUSS} anbieter={NR_EINS.name} logo={NR_EINS_LOGO} />}
      fuss={<p className="max-w-[760px] text-[13px] leading-relaxed text-muted-foreground">{RECHTSHINWEIS}</p>}
    >
      {/* Antwort zuerst: Name der Seite vorn, Name und Zahl, unter 300 Zeichen. */}
      <Fliesstext>
        <p data-antwort-zuerst="">
          Dividenden reinigen heißt: den unreinen Anteil deiner Erträge weitergeben. Sheikh Ibrahim Hourani sagt zu Zinsen auf dem Konto: Man nimmt das und gibt das weiter. Bei Aktien gilt nach AAOIFI eine Grenze von 5 %.
        </p>
        <p>
          Wer künftig keine Zinsen aufs Guthaben bekommen will, vergleicht {depotAnzahl} Depots im <TL to={DEPOT}>{ANKER_VERGLEICH[DEPOT]}</TL>.
        </p>
      </Fliesstext>

      <section>
        <H2 id={H.kurz.id}>{H.kurz.text}</H2>
        <Fliesstext>
          <ul>
            <li>Zinsen sind Geld, das dir nicht zusteht. Du gibst es weiter.</li>
            <li>Es geht nicht in den Bau einer Moschee und nicht in Korankopien. Es gilt auch nicht als Sadaqa.</li>
            <li>Das Weitergeben erlaubt dir nicht, ein Zinskonto zu behalten.</li>
            <li>Bei Aktien muss der Aktionär das Haram-Geld abführen, wenn die Firma es nicht tut.</li>
            <li>Den Betrag rechnest du je Aktie aus: unreine Einnahmen geteilt durch alle Aktien, mal deine Aktien.</li>
          </ul>
        </Fliesstext>
      </section>

      {/* Aufruf 1 (05-system Regel 15 a): Top 3 der Depots, führt zum Freebie. */}
      <Base44Aufruf erster form="top3" titel={`Meine Top 3 Halal-Depots aus ${depotAnzahl}`} knopfText="Zu meiner Top 3" ziel={TOP3_ZIEL} stelle="text-vorn" />

      <section>
        <H2 id={H.zinsen.id}>{H.zinsen.text}</H2>
        <Fliesstext>
          <p>Du gibst sie weiter. Sheikh Ibrahim Hourani nennt Zinsen das sündhafte Geld, das einem islamisch gesehen nicht zusteht. Man nimmt das und man gibt das weiter.</p>
          <p>Gegeben wird es nicht als Sadaqa. Man sagt zwar, das ist eine Spende, aber sie gilt nicht als Sadaqa für die Person. Sie gibt das einfach weg.</p>
          <p>Dass du das Geld weggibst, erlaubt dir nicht, das Konto zu haben, sagt Hourani. Das Sparbuch, das Festgeldkonto und das Tagesgeldkonto sind das Problem.</p>
          <p>Die Zinsen kommen aus dem Vertrag, und der Vertrag ist das Problematische. Hourani fragt: Warum hast du das Konto überhaupt, wenn du die Zinsen sowieso weggeben willst?</p>
          <p>
            Mehr dazu steht unter <TL to="/blog/zinsen-im-islam">Zinsen im Islam</TL>. Wie du dein Konto umstellst, steht unter <TL to="/blog/girokonto-ohne-zinsen">Girokonto ohne Zinsen</TL>.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.wohin.id}>{H.wohin.text}</H2>
        <Fliesstext>
          <p>Nicht für ehrenhafte Zwecke. Das heißt nach Houranis Worten: nicht für den Bau einer Moschee und nicht für Korankopien.</p>
          <p>Er nennt Essen und Trinken für Arme. Auch Verbrauchsgüter wie Toilettenpapier oder Seife für die Moschee nennt er, dann ist das Geld weg.</p>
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
          <p>Macht eine Firma neben ihrem Geschäft anderswo Geld, fließt das auch in deine Dividende, sagt Hourani. Als Aktionär besitzt du einen Teil von jedem kleinen Punkt der Firma.</p>
          <p>Darum gibt es zwei Meinungen. Die erste sagt: Sobald etwas im Finanzmanagement der Firma haram ist, ist die Aktie haram. Das ist laut Hourani die Meinung des Großteils der Gelehrten heute.</p>
          <p>Die zweite Meinung ist der AAOIFI-Standard von 2006. Haram-Einkünfte dürfen höchstens 5 % aller Einkünfte sein, Zinskredite und zinsbringende Anlagen je höchstens 30 % des Marktkapitalisierungswerts.</p>
          <p>Die Grenze ändert nichts am unreinen Geld. Hourani sagt: Haram-Geld dürfen sie nicht behalten, es muss weggegeben werden.</p>
          <p>Alle Islamic ETFs beruhen laut Hourani auf der zweiten Meinung. Er selbst vertritt sie persönlich nicht. Wer der ersten folgt, kauft solche Aktien nicht.</p>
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
          <p>In der Praxis tun das große Firmen nicht. Hourani sagt: Wenn die Firma es nicht macht, muss der Aktionär dieses Haram-Geld abführen.</p>
          <p>
            Bei den vier iShares-ETFs unserer Liste nennt der Verkaufsprospekt vom 21.09.2026 eine Spende. Kleine Anteile aus nicht erlaubten Quellen werden durch eine Spende an Organisationen „purified“, die das Gremium des Fonds genehmigt hat.
          </p>
          <p>Der Fonds kann nicht garantieren, wofür eine Organisation das Geld verwendet. Ob dir darüber hinaus etwas bleibt, entscheidet diese Seite nicht. Für andere ETFs nennt sie keine Quelle.</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.rechnen.id}>{H.rechnen.text}</H2>
        <Fliesstext>
          <p>Hourani beschreibt den Weg so: Du bekommst eine Dividende und rechnest selbst aus, wie viel Haram-Geld die Firma bekommen hat.</p>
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
          <p>
            Wer nicht selbst rechnen will, nimmt den <TL to="/bereinigungsrechner">Bereinigungsrechner</TL>. Du trägst Ausschüttung und Satz ein.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.apps.id}>{H.apps.text}</H2>
        <Fliesstext>
          <p>Hourani nennt es für eine normale Privatperson realistisch unmöglich, die Screenings selbst zu machen. Dafür gibt es Apps.</p>
          <p>Musaffa nennt in der Preistabelle einen Manual Purification Calculator, auch in der Gratis-Fassung. Zoya weist den Anteil nicht konformer Einnahmen aus, den Betrag zum Spenden rechnest du selbst.</p>
          <p>
            Beide Apps stehen im <TL to="/vergleich/screening-apps">Vergleich der Screening-Apps</TL>.
          </p>
        </Fliesstext>
      </section>

      {/* Aufruf 3: Platz 1 des Depot-Vergleichs, direkt zum Partner. Danach kein Aufruf mehr (05-system Regel 15 c). */}
      <Base44Aufruf
        form="eins"
        titel={`Platz ${nr1.platz} von ${depotAnzahl} Depots: ${NR_EINS.name}`}
        satz={`${depotOhneZinsen} von ${depotAnzahl} Depots nutzt du laut Anbieter ohne Zinsen.`}
        knopfText={`Zu ${NR_EINS.name}`}
        ziel={NR_EINS.link!}
        partner
        logos={[NR_EINS_LOGO]}
        stelle="text-nr1"
      />

      <PartnerHinweis />

      <section id="faq">
        <H2 id={H.fragen.id}>{H.fragen.text}</H2>
        <FragenOffen fragen={FRAGEN} />
      </section>
    </Base44Seite>
  </main>
);

export default ErtraegeReinigen;
