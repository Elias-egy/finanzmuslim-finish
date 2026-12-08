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
import { anlageVon, etfListe } from "@/data/halalEtfListe";
import { anzahl, depotAnzahl } from "@/data/depotRatgeber";
import { IlluHebel } from "@/components/illu";
import { beitragName } from "@/data/wissenBeitraege";
import { quellenVon } from "@/data/beitragQuellen";

const QUELLEN_LISTE = quellenVon("trading-forex-cfd");

/**
 * /blog/trading-forex-cfd, Erklärer „Ist Trading haram?“ im neuen Design (Nacht SEO107, 06.12.2026, Bau-Helfer W3, Bauliste L27).
 * Art 3.4 nach data/seo/nacht-2026-12-06/05-system.md (Abschnitt 3.4 und 4): Antwort zuerst, Kurz gesagt, drei Blöcke (Top 3, Selbsttest, Platz 1),
 * Frage-H2 in der Denkordnung des Lesers, Tabellen, FAQ, Karte rechts, Schluss zur Nr. 1.
 *
 * Title-Tag und H1 sind durch paket1Titel.test gesetzt (Hauptwort „ist trading haram“ 140, KD 19, „Daytrading“ aus Plan S3) und bleiben so; die Adresse
 * bleibt /blog/trading-forex-cfd, weil „Forex und CFDs“ im Titel steht. Kein Partnerausbau (Bauliste: Trader-Fragen führen zu CFD-Brokern, kein
 * Partnerweg); der Weg des Lesers geht zum Depot ohne Hebel (/vergleich/depot).
 * Die Aussagen zu halal und haram stehen in der Sache wie im alten Beitrag und tragen Sheikh Ibrahim Hourani, ilmCast Folge 17 (Positionen forex-trading.md,
 * Fundstellen in docs/blog/pruefer-seo106/trading-forex-cfd.txt.belege.md). Hebelgrenze und Verlustquote: ESMA und IG, siehe QUELLEN.
 */

const PFAD = "/blog/trading-forex-cfd";
const URL_VOLL = `${SITE}${PFAD}`;
const DEPOT = "/vergleich/depot";
const VEROEFFENTLICHT = { text: "05.09.2026", iso: "2026-09-05T09:00:00+02:00" };
const AKTUALISIERT = { text: "06.12.2026", iso: "2026-12-06T09:00:00+01:00" };
const RECHTSHINWEIS =
  "Angaben zu Hebelgrenzen und Veröffentlichungspflichten beziehen sich auf die Regulierung für Privatanleger in der EU und können sich ändern.";

const TABELLE_KLASSE =
  "[&_tbody_th]:font-medium [&_tbody_th]:text-[hsl(var(--blog-dunkel))] dark:[&_tbody_th]:text-foreground [&_figcaption]:mt-3 [&_figcaption]:text-[16px] [&_figcaption]:leading-6 [&_figcaption]:text-[hsl(var(--blog-text))]";

/* ------------------------------------------------------------------ */
/* Daten und Quellen                                                   */
/* ------------------------------------------------------------------ */

const must = <T,>(x: T | null | undefined, was: string): T => {
  if (x == null) throw new Error(`Daten fehlen: ${was}`);
  return x;
};
const pz = (n: number) => `${n.toLocaleString("de-DE", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} %`;

/** Günstigster Halal ETF auf Aktien der Liste von /blog/halal-etf: der Weg ohne Hebel im Antwortsatz. */
const ETFS = etfListe.filter((e) => anlageVon(e.isin).kategorie === "aktien").sort((a, b) => anlageVon(a.isin).kosten - anlageVon(b.isin).kosten);
const guenstigster = ETFS[0];
const guenstigsterKosten = anlageVon(guenstigster.isin).kosten;

const nr1 = topDrei()[0];
const NR_EINS = nr1.anbieter;
const NR_EINS_LOGO = { id: NR_EINS.id, name: NR_EINS.name, domain: NR_EINS.domain };
const nrEinsEtf = must(anzahl(NR_EINS, "halalEtfsFonds"), "Halal ETFs der Nr. 1");

/** Fremde Zahlen mit Fundstelle (abgerufen am 06.12.2026). */
const QUELLEN = {
  /** ESMA, Pressemitteilung vom 27.03.2018: Hebelgrenze 30:1 für große Währungspaare, Risikohinweis mit dem Anteil verlustreicher Privatkonten */
  esma: "https://www.esma.europa.eu/press-news/esma-news/esma-agrees-prohibit-binary-options-and-restrict-cfds-protect-retail-investors",
  hebelGrenze: "30:1",
  /** IG Österreich, Risikohinweis: „74 % der Privatkundenkonten verlieren Geld beim CFD-Handel mit diesem Anbieter.“ */
  ig: "https://www.ig.com/at/risikohinweis",
  igVerlust: "74 %",
};

/** Aussagen, die fest im Text stehen und nur gelten, solange die Daten sie tragen (Test tradingForexCfd.test.tsx). */
export const DATEN_AUSSAGEN = {
  /** Die Nr. 1 des Depot-Vergleichs hat Partnerlink (Block 3, Karte rechts, Schluss) */
  nrEinsMitLink: Boolean(NR_EINS.link),
  /** Der günstigste Halal ETF steht im Antwortsatz mit seinen Kosten */
  etfMitKosten: ETFS.length > 0 && guenstigsterKosten > 0,
};

/* ------------------------------------------------------------------ */
/* Titel, Meta                                                         */
/* ------------------------------------------------------------------ */

/** Title-Tag und H1: Hauptwort „ist trading haram“ vorn (B14 Paket 1, paket1Titel.test). */
export const TITLE_TAG = "Ist Trading haram? Daytrading, Forex und CFDs im Islam";
export const TITEL = "Ist Trading haram? Daytrading, Forex und CFDs";
export const META =
  "Ist Trading haram? Warum Forex und CFDs wie eine Wette funktionieren und nicht wie Handel, was ein islamisches Konto ändert und was du stattdessen tun kannst.";

const H = {
  kurz: { id: "kurz-gesagt", text: "Kurz gesagt" },
  haram: { id: "ist-trading-haram", text: "Ist Trading haram?" },
  forex: { id: "forex-halal", text: "Ist Forex halal?" },
  wechsel: { id: "geldwechsel", text: "Ist Geldwechseln auch verboten?" },
  hebel: { id: "hebel", text: "Warum ist der Hebel ein Problem?" },
  cfd: { id: "cfd-haram", text: "Sind CFDs haram?" },
  wette: { id: "wette", text: "Warum ist Trading eine Wette und kein Handel?" },
  konto: { id: "islamisches-konto", text: "Was ist ein islamisches Trading-Konto?" },
  zahlen: { id: "verlierer", text: "Wie viele Trader verlieren Geld?" },
  daytrading: { id: "daytrading", text: "Ist Daytrading haram?" },
  traden: { id: "wo-traden", text: "Wo kann ich als Muslim traden?" },
  besser: { id: "stattdessen", text: "Was kannst du stattdessen tun?" },
  fragen: { id: "haeufige-fragen", text: "Häufige Fragen zu Trading im Islam" },
} as const;

const INHALT: InhaltEintrag[] = [
  { id: H.kurz.id, titel: H.kurz.text },
  { id: H.haram.id, titel: H.haram.text },
  { id: H.forex.id, titel: H.forex.text },
  { id: H.wechsel.id, titel: H.wechsel.text, tief: true },
  { id: H.hebel.id, titel: H.hebel.text },
  { id: H.cfd.id, titel: H.cfd.text },
  { id: H.wette.id, titel: H.wette.text },
  { id: H.konto.id, titel: H.konto.text },
  { id: H.zahlen.id, titel: H.zahlen.text },
  { id: H.daytrading.id, titel: H.daytrading.text },
  { id: H.traden.id, titel: H.traden.text },
  { id: H.besser.id, titel: H.besser.text, tief: true },
  { id: H.fragen.id, titel: H.fragen.text },
];

/* ------------------------------------------------------------------ */
/* Fragen                                                              */
/* ------------------------------------------------------------------ */

const FRAGEN: Frage[] = [
  {
    frage: "Ist Trading haram?",
    antwort: [
      "Nach verbreiteter Auffassung ja, bei Hebel, Leerverkäufen, Futures, CFDs und Forex.",
      <>
        Kaufen und halten von Aktien ist eine eigene Frage. Sie steht unter <TL to="/blog/sind-aktien-haram">{beitragName("/blog/sind-aktien-haram")}</TL>.
      </>,
    ],
  },
  {
    frage: "Ist Forex-Trading halal?",
    antwort: [
      "Nach verbreiteter Auffassung nicht. Es werden keine Währungen übergeben, sondern Kursverhältnisse gehandelt, und rentabel wird das erst durch den Hebel, also ein Darlehen des Brokers.",
      "Dazu kommen Leerverkäufe, Termingeschäfte und CFDs, die jeweils eigene Probleme haben. Gelehrte, die sich damit befasst haben, beschreiben das gesamte Konstrukt als Wette, nicht als Handel.",
    ],
  },
  {
    frage: "Ist Geldwechseln auch verboten?",
    antwort: [
      "Nein. Der echte Währungstausch von Hand zu Hand, bei dem beide Seiten sofort übergeben, heißt Sarf und ist erlaubt.",
      "Genau mit dieser Ähnlichkeit wird für Forex geworben, obwohl beim Trading nie eine Währung den Besitzer wechselt.",
    ],
  },
  {
    // SEO117 R4: Frage wortgleich aus Googles „Ähnliche Fragen“ (Funnel-Landkarte Abschnitt 4), vorher „Warum ist der Hebel ein Problem?“ (steht als H2 schon da).
    // Fundstelle: Hourani Ep. 17, 00:16:02 („Das mit dem Hebel ist mit Einstimmigkeit der Gelehrten haram, den Hebel zu benutzen.“).
    frage: "Ist Traden mit Hebeln haram?",
    antwort: [
      "Ja, die Nutzung des Hebels beschreiben Gelehrte als einstimmig unzulässig. Der Hebel ist ein Kredit: Der Broker leiht dir Geld, damit du ein Vielfaches deines Einsatzes bewegen kannst.",
      "Er verdient daran über Gebühren und Finanzierungskosten. Zudem wäre das Geschäft ohne ihn für Privatleute gar nicht rentabel.",
    ],
  },
  {
    frage: "Sind CFDs haram?",
    antwort: [
      "Nach verbreiteter Auffassung ja. Bei einem CFD wird nichts gekauft und nichts geliefert, du vereinbarst mit dem Broker lediglich, dass die Kursdifferenz ausgeglichen wird.",
      "Das ist eine Wette in Vertragsform, und Gelehrte ordnen sie entsprechend ein.",
    ],
  },
  {
    frage: "Was ist ein islamisches Trading-Konto?",
    antwort: [
      "Ein Konto, bei dem der Broker die Swap-Gebühr streicht, also den Zinsausgleich für über Nacht gehaltene Positionen. Auf Englisch heißt es Swap Free Account.",
      "Alles andere bleibt: Hebel, Leerverkäufe, CFDs und die Wettstruktur. Einen kleinen Teil zu ändern macht das Geschäft nicht islamisch.",
    ],
  },
  {
    frage: "Macht eine gute Strategie das Trading erlaubt?",
    antwort: [
      "Nein. Auch Poker lässt sich strategisch spielen und bleibt Glücksspiel.",
      "Eine Strategie verbessert nur die Chancen innerhalb der Wette, sie ändert nicht die Struktur: Es entsteht kein neues Geld, dein Gewinn ist der Verlust eines anderen.",
    ],
  },
  {
    // SEO117 R4: Frage wortgleich aus Googles „Ähnliche Fragen“ (Funnel-Landkarte Abschnitt 4), vorher „Ist Aktienhandel dasselbe wie Trading?“; Sätze wie vorher
    // (Hourani Ep. 18, 00:27:10: „ich sage nicht, dass es das Urteil von Glücksspiel hat“).
    frage: "Ist es haram, mit Aktien zu handeln?",
    antwort: [
      "Aktien zu kaufen nicht. Wer Aktien kauft, wird Miteigentümer an einem echten Geschäft. Dieser Kauf bekommt nicht das Urteil des Glücksspiels.",
      "Gehebelte Produkte auf Aktien, Leerverkäufe und Derivate haben dagegen denselben Baukasten wie Forex. Ob eine einzelne Aktie in Ordnung ist, wird gesondert geprüft.",
    ],
  },
  {
    frage: "Wie viele Trader verlieren tatsächlich Geld?",
    antwort: [
      <>
        Anbieter von CFDs müssen in der EU veröffentlichen, welcher Anteil ihrer Privatkundenkonten mit Verlust handelt. Bei IG sind es laut{" "}
        <a href={QUELLEN.ig} rel="noopener">
          Risikohinweis
        </a>{" "}
        {QUELLEN.igVerlust}.
      </>,
      "Diese Angabe steht auf denselben Seiten, auf denen mit finanzieller Freiheit geworben wird.",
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
      knowsAbout: ["Trading", "Forex", "Halal Aktien", "Islamic Finance", "Riba"],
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
};

/* ------------------------------------------------------------------ */
/* Seite                                                               */
/* ------------------------------------------------------------------ */

const TradingForexCfd = () => (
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
      <Fliesstext>
        <p data-antwort-zuerst="">
          Ist Trading haram? Nach verbreiteter Auffassung ja, mit Hebel, CFDs, Leerverkäufen und Forex: Gelehrte nennen das eine Wette, keinen Handel. Echte Anteile ohne Hebel kaufst du im Depot, der {guenstigster.name} kostet{" "}
          {pz(guenstigsterKosten)} im Jahr.
        </p>
        <p>
          Es sieht aus wie Handel, funktioniert aber wie eine Wette. Welche Depots Aktien und ETFs ohne Hebel führen und ohne Zinsen aufs Guthaben nutzbar sind, zeigt dir der Vergleich:{" "}
          <TL to={DEPOT}>{ANKER_VERGLEICH[DEPOT]}</TL>.
        </p>
      </Fliesstext>

      <section>
        <H2 id={H.kurz.id}>{H.kurz.text}</H2>
        <Fliesstext>
          <ul>
            <li>
              <strong>Geldwechsel von Hand zu Hand ist erlaubt.</strong> Beim Trading wechselt nie eine Währung den Besitzer.
            </li>
            <li>
              <strong>Der Hebel ist ein Darlehen des Brokers.</strong> Ohne ihn wäre das Geschäft für Privatleute nicht rentabel.
            </li>
            <li>
              <strong>Short, Futures und CFDs haben jeweils ein eigenes Problem:</strong> fremdes Verkaufen, verschobene Übergabe, reine Wette.
            </li>
            <li>
              <strong>Es entsteht kein neues Geld.</strong> Dein Gewinn ist der Verlust eines anderen, und daran ändert keine Strategie etwas.
            </li>
            <li>
              <strong>Ein islamisches Konto streicht nur die Swap-Gebühr.</strong> Alles andere bleibt, wie es war.
            </li>
          </ul>
        </Fliesstext>
      </section>

      <Base44Aufruf erster form="top3" titel={`Meine Top 3 Halal-Depots aus ${depotAnzahl}`} knopfText="Zu meiner Top 3" ziel={TOP3_ZIEL} stelle="text-vorn" />

      <section>
        <H2 id={H.haram.id}>{H.haram.text}</H2>
        <Fliesstext>
          <p>Nach verbreiteter Auffassung ja. Trading ist kein einzelnes Geschäft, sondern ein Baukasten. Jedes Stück darin hat sein eigenes Problem, und keines davon lässt sich einfach weglassen.</p>
        </Fliesstext>
        <div className={TABELLE_KLASSE}>
          <RuhigeTabelle
            merkmalTitel="Baustein"
            beschriftung="Die vier Bausteine des Tradings mit dem, was sie sind, und dem, woran sie scheitern"
            spalten={["Was es ist", "Woran es scheitert"]}
            zeilen={[
              { schluessel: "hebel", merkmal: "Hebel", werte: ["Ein Darlehen des Brokers, mit dem du ein Vielfaches bewegst", "Geld gegen mehr Geld, also Riba"] },
              {
                schluessel: "short",
                merkmal: "Short Selling",
                werte: ["Du verkaufst etwas, das du dir geliehen hast, und hoffst auf fallende Kurse", "Verkauf einer Sache, die dir nicht gehört, dazu eine Gebühr für die Leihe"],
              },
              {
                schluessel: "futures",
                merkmal: "Futures und Forwards",
                werte: ["Ein Vertrag, in Zukunft zu einem festen Kurs zu kaufen", "Bei Geld gegen Geld muss beides sofort übergeben werden"],
              },
              {
                schluessel: "cfd",
                merkmal: "CFDs",
                werte: ["Eine Wette auf die Kursdifferenz, ohne dass irgendetwas gekauft wird", "Reine Spekulation, es wechselt nie etwas den Besitzer"],
              },
            ]}
          />
        </div>
        <Fliesstext>
          <p>Gelehrte, die sich damit befasst haben, beschreiben das gesamte Konstrukt als Wette, nicht als Handel.</p>
          <p>
            Bei Geld gilt eine zusätzliche Regel, die viele nicht kennen: Geld gehört zu den Waren, bei denen ein Tausch nur Zug um Zug erlaubt ist.
          </p>
          <p>Ein Vertrag, der einen Währungskauf in die Zukunft verschiebt, ist deshalb auch dann problematisch, wenn niemand einen Zins nennt.</p>
        </Fliesstext>
      </section>

      <Base44Aufruf form="match" titel={selbsttestTitel("depot", depotAnzahl)} knopfText={SELBSTTEST_TEXT} ziel={MATCH_ZIEL} stelle="text-kurz" />

      <section>
        <H2 id={H.forex.id}>{H.forex.text}</H2>
        <Fliesstext>
          <p>Nach verbreiteter Auffassung nicht. Forex heißt Währungstausch, und das klingt nach Geldwechsel. Es sind aber zwei Dinge, die nur denselben Namen tragen.</p>
          <p>
            Du besitzt keine Währung und kommst nur mit dem Geld heraus, mit dem du hineingegangen bist. Gehandelt werden <strong>Währungspaare</strong>, also Kursverhältnisse. Nicht Geld.
          </p>
          <ol>
            <li>
              <strong>Du kommst nicht selbst in den Markt.</strong> Der Devisenmarkt ist der größte digitale Markt der Welt, und darin handeln Banken und Staaten. Privatleute brauchen einen Broker als
              Türöffner.
            </li>
            <li>
              <strong>Die Schwankungen sind winzig.</strong> Ein Kurs bewegt sich am Tag um Bruchteile eines Prozents. Mit eigenem Geld ist damit fast nichts zu verdienen.
            </li>
            <li>
              <strong>Deshalb kommt der Hebel.</strong> Damit sich das lohnt, leiht dir der Broker Geld und du handelst mit einem Vielfachen deines Einsatzes.
            </li>
          </ol>
        </Fliesstext>
        <H3 id={H.wechsel.id}>{H.wechsel.text}</H3>
        <Fliesstext>
          <p>Nein. Wer im Urlaub Euro gegen Lira tauscht, macht ein Geschäft von Hand zu Hand: Beide Seiten geben, beide Seiten bekommen, sofort.</p>
          <p>Das heißt Sarf und ist erlaubt. Genau mit dieser Verwechslung wird für Forex geworben.</p>
          <p>Wird eine Seite in die Zukunft verschoben, ist es kein Sarf mehr.</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.hebel.id}>{H.hebel.text}</H2>
        <Fliesstext>
          <p>Weil der Hebel ein Kredit des Brokers ist. Er leiht dir Geld, damit du eine größere Position eröffnen kannst, als dein Guthaben hergibt.</p>
        </Fliesstext>
        <figure data-vorlage="erklaerbild" className="my-8 max-w-[520px]">
          <IlluHebel />
          <figcaption className="mt-3 text-[16px] leading-6">
            Mit 100 Euro Einsatz und Hebel 30 bewegst du 3.000 Euro. Ein Prozent Kursbewegung ist dann ein Drittel deines Geldes.
          </figcaption>
        </figure>
        <Fliesstext>
          <p>Gelehrte beschreiben den Hebel als einstimmig unzulässig.</p>
          <p>
            Der Grund ist nicht die Größe der Position, sondern die Struktur: Der Broker gibt Geld und bekommt mehr zurück, in Form von Gebühren und Finanzierungskosten.
          </p>
          <p>Und ohne diesen Kredit wäre das ganze Geschäft für dich gar nicht rentabel. Ein Geschäft, das sich nur mit einem Kredit lohnt, ist kein Handel. Es ist ein Kredit mit Kursrisiko.</p>
          <p>
            Wie hoch der Hebel sein darf: Für Privatanleger in der EU gilt bei den großen Währungspaaren {QUELLEN.hebelGrenze}, bei volatileren Werten ist er niedriger. Das hat die{" "}
            <a href={QUELLEN.esma} rel="noopener">
              ESMA
            </a>{" "}
            im März 2018 für die EU festgelegt.
          </p>
          <p>Broker außerhalb der EU werben mit weit höheren Werten. Die Begrenzung ändert die islamische Bewertung nicht, sie begrenzt nur, wie schnell das Konto leer ist.</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.cfd.id}>{H.cfd.text}</H2>
        <Fliesstext>
          <p>
            Nach verbreiteter Auffassung ja. CFD heißt Contract for Difference, auf Deutsch Differenzkontrakt. Du und der Broker vereinbaren, dass derjenige dem anderen die Kursdifferenz zahlt, der falsch lag.
          </p>
          <p>Es wird nichts gekauft, nichts geliefert und nichts besessen. Das ist eine Wette in Vertragsform.</p>
          <p>
            Hebelprodukte auf Aktien, Gold oder Krypto sind dasselbe. Knock-outs, Optionsscheine, gehebelte ETPs und Perpetual Futures haben denselben Baukasten wie Forex. Der Basiswert ändert daran
            nichts.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.wette.id}>{H.wette.text}</H2>
        <Fliesstext>
          <p>
            Der Punkt, an dem sich alles entscheidet, ist einfacher als jede Vertragsklausel: <strong>Beim Trading entsteht kein neues Geld.</strong> Was du gewinnst, hat jemand anderes verloren.
          </p>
        </Fliesstext>
        <div className={TABELLE_KLASSE}>
          <RuhigeTabelle
            merkmalTitel="Frage"
            beschriftung="Eine Aktie kaufen und auf einen Kurs wetten im Vergleich: was dir gehört, was entsteht und wer verliert"
            spalten={["Eine Aktie kaufen", "Auf einen Kurs wetten"]}
            zeilen={[
              { schluessel: "besitz", merkmal: "Was gehört dir?", werte: ["Du wirst Miteigentümer an einer Firma", "Du besitzt nichts, du hast eine Position"] },
              { schluessel: "wert", merkmal: "Was entsteht?", werte: ["Die Firma stellt her, verkauft, beschäftigt Menschen", "Es wird nichts produziert und nichts geliefert"] },
              { schluessel: "kuchen", merkmal: "Was passiert mit dem Kuchen?", werte: ["Wenn die Firma wächst, wird er größer", "Er bleibt gleich groß, er wird nur neu verteilt"] },
              { schluessel: "gewinn", merkmal: "Wer zahlt deinen Gewinn?", werte: ["Dein Gewinn setzt nicht den Verlust eines anderen voraus", "Dein Gewinn ist genau der Verlust der Gegenseite"] },
            ]}
          />
        </div>
        <Fliesstext>
          <p>Genau diese Struktur beschreiben Gelehrte als Glücksspiel: Einsatz, ein ungewisser Ausgang, und am Ende steht einer als Gewinner und einer geht leer aus.</p>
          <p>Dass die Gesellschaft davon nichts hat, ist dabei kein Nebenaspekt, sondern der eigentliche Einwand.</p>
          <p>
            Und die Strategie? Poker spielt man auch strategisch, mit Regeln und jahrelanger Übung, und es bleibt Glücksspiel. Eine Strategie macht aus einer Wette keinen Handel. Sie verbessert nur die
            Chancen innerhalb der Wette.
          </p>
          <p>
            Mehr zu den zwei Bestandteilen, an denen Gelehrte Glücksspiel festmachen, steht in <TL to="/blog/maysir">{beitragName("/blog/maysir")}</TL>.
          </p>
          <p>
            Der Test, ob ein Vertrag zu viel Ungewissheit enthält, steht in{" "}
            <TL to="/blog/gharar">{beitragName("/blog/gharar")}</TL>.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.konto.id}>{H.konto.text}</H2>
        <Fliesstext>
          <p>Ein islamisches Konto ist ein Konto, bei dem der Broker die Swap-Gebühr streicht.</p>
          <p>
            Wer eine Position über Nacht hält, zahlt oder bekommt eine <strong>Swap-Gebühr</strong>. Dahinter steckt der Zinsunterschied zwischen den beiden Währungen. Es ist Zins, und er heißt bei manchen
            Brokern sogar so.
          </p>
          <p>
            Genau an diesem Wort sind muslimische Trader hängengeblieben, und die Broker haben reagiert: Sie bieten ein „islamisches Konto“ oder „swapfreies Konto“ an. Darin fällt die Swap-Gebühr weg. Sonst
            ändert sich nichts.
          </p>
          <p>Ein Bruchteil eines Geschäfts zu ändern macht das Geschäft nicht islamisch. Alles andere bleibt, wie es war.</p>
          <p>Der Hebel bleibt, die Shorts bleiben, die CFDs bleiben, und die Wettstruktur bleibt.</p>
          <p>
            Absicherungen wie Verlustbegrenzungen oder garantierte Stopps sind sinnvoller Verbraucherschutz. Sie machen aus einer Wette keinen Handel.</p>
          {/* SEO117 Runde 3 (wettbewerb-runde3.md, halal broker Punkt 4): Rückweg zum Abschnitt „Halal Broker“ im Depot-Vergleich. */}
          <p>
            Depot-Broker und CFD-Broker mit islamischem Konto nebeneinander: <TL to="/vergleich/depot#halal-broker">Halal Broker im Depot-Vergleich</TL>.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.zahlen.id}>{H.zahlen.text}</H2>
        <Fliesstext>
          <p>
            Bei IG verlieren laut{" "}
            <a href={QUELLEN.ig} rel="noopener">
              Risikohinweis
            </a>{" "}
            {QUELLEN.igVerlust} der Privatkundenkonten Geld mit CFDs.
          </p>
          <p>Es gibt bei diesem Thema eine Besonderheit: Die Anbieter müssen selbst veröffentlichen, wie es ihren Kunden ergeht.</p>
          <p>
            Wer in der EU CFDs anbietet, muss laut{" "}
            <a href={QUELLEN.esma} rel="noopener">
              ESMA
            </a>{" "}
            auf der eigenen Website angeben, welcher Anteil der Privatkonten mit Verlust handelt.
          </p>
          <p>Die Zahl von IG steht auf derselben Seite, auf der mit Freiheit und finanzieller Unabhängigkeit geworben wird.</p>
          <p>Es lohnt, sie einmal bewusst zu suchen, bevor man einer Anzeige glaubt.</p>
          <p>Das System lebt davon, dass laufend neue, meist junge Leute Geld hineintragen, das sie sich nicht leisten können zu verlieren.</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.daytrading.id}>{H.daytrading.text}</H2>
        <Fliesstext>
          <p>
            Ohne Hebel und ohne Leerverkauf kaufst du echte Anteile, das bleibt ein Kauf. Daytrading ist das kurzfristige Kaufen und Verkaufen von Aktien.
          </p>
          <p>
            Wer aber im Minutentakt handelt, tut es nicht mehr wegen der Firma, sondern wegen der Bewegung. Gelehrte bewerten das Verhalten kritisch, auch wenn das Geschäft selbst nicht das Urteil des
            Glücksspiels bekommt.
          </p>
          <p>Mit Hebel oder Leerverkauf gilt dagegen alles, was oben steht: Dann ist es keine Frage des Tempos mehr.</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.traden.id}>{H.traden.text}</H2>
        <Fliesstext>
          <p>Mit Hebel, CFDs, Leerverkäufen oder Forex gar nicht. Was bleibt, ist, echte Anteile ohne Hebel zu kaufen. Dafür brauchst du ein Depot.</p>
          {/* SEO117 R1: „halal trading“ 30, „halal trading app“ 20 (Landkarte 1c, live 0 Mal). */}
          <p>Halal Trading heißt also: echte Anteile ohne Hebel in einer App mit Depot kaufen. So ordnen sich die Fälle ein:</p>
        </Fliesstext>
        <div className={TABELLE_KLASSE}>
          <RuhigeTabelle
            merkmalTitel="Fall"
            beschriftung="Was vom Trading-Verbot betroffen ist und was nicht, mit Einordnung und Grund"
            spalten={["Einordnung", "Grund"]}
            zeilen={[
              {
                schluessel: "wechsel",
                merkmal: "Geld wechseln im Urlaub oder bei der Bank",
                werte: ["erlaubt", "Ein Tausch von Hand zu Hand, beide Seiten sofort. Das ist Sarf und hat mit Trading nichts zu tun."],
              },
              {
                schluessel: "aktien",
                merkmal: "Aktien oder ETFs kaufen und halten",
                werte: [
                  "eigene Frage",
                  <>
                    Du wirst Miteigentümer an einem echten Geschäft. Ob die einzelne Firma in Ordnung ist, steht in <TL to="/blog/sind-aktien-haram">{beitragName("/blog/sind-aktien-haram")}</TL>.
                  </>,
                ],
              },
              {
                schluessel: "daytrading",
                merkmal: "Daytrading mit echten Aktien",
                werte: ["fragwürdig", "Ohne Hebel bleibt es ein Kauf, Gelehrte bewerten das Verhalten aber kritisch."],
              },
              {
                schluessel: "hebelprodukte",
                merkmal: "Hebelprodukte auf Aktien, Gold oder Krypto",
                werte: ["nein", "Knock-outs, Optionsscheine, gehebelte ETPs und Perpetual Futures haben denselben Baukasten wie Forex."],
              },
              {
                schluessel: "leerverkauf",
                merkmal: "Wetten auf fallende Kurse",
                werte: ["nein", "Beim Leerverkauf verkaufst du etwas, das dir nicht gehört, und verdienst daran, dass es anderen schlechter geht. Gelehrte beurteilen das als besonders schwere Form der Wette."],
              },
              {
                schluessel: "krypto",
                merkmal: "Krypto kaufen und halten",
                werte: [
                  "eigene Frage",
                  <>
                    Das ist eine andere Debatte als das Trading damit. Sie steht in <TL to="/blog/ist-bitcoin-halal">{beitragName("/blog/ist-bitcoin-halal")}</TL>. Mit Hebel gilt dasselbe wie bei Forex.
                  </>,
                ],
              },
            ]}
          />
        </div>
        <H3 id={H.besser.id}>{H.besser.text}</H3>
        <Fliesstext>
          <p>
            Der Wunsch hinter dem Trading ist meistens berechtigt: aus wenig Geld mehr machen, unabhängig werden, nicht ewig auf dieselbe Lohnabrechnung schauen. Der Weg dorthin ist nur ein anderer, und er
            ist langweiliger.
          </p>
          <ul>
            <li>
              <strong>Anteile an echten Firmen kaufen und halten.</strong> Der Kuchen wächst, weil die Firmen arbeiten, nicht weil jemand anderes verliert. Geprüfte Anlagen mit Kosten und Prüfstelle stehen in
              der <TL to="/halal-anlagen">Datenbank der Halal-Anlagen</TL>.
            </li>
            <li>
              <strong>Regelmäßig einzahlen statt den richtigen Moment zu suchen.</strong> Wer nicht handelt, kann auch nicht falsch handeln.
            </li>
            <li>
              <strong>Kein Demokonto „nur zum Üben“.</strong> Es ist der Einstieg, den die Anbieter genau dafür anbieten.
            </li>
            <li>
              <strong>Keine Signalgruppen, keine Coachings, keine Kurse, die Trading beibringen.</strong> Dort wird an dir verdient, nicht mit dir.
            </li>
          </ul>
          <p>
            Und wenn schon Geld verloren ist: Das Verlorene ist verloren, das ändert kein weiterer Versuch. Der zweite Einsatz, mit dem man „es zurückholen“ will, ist genau das Muster, an dem Gelehrte den
            Suchtcharakter des Glücksspiels festmachen.
          </p>
          <p>Aufhören ist an der Stelle keine Niederlage, es ist der einzige Zug, der noch etwas rettet.</p>
        </Fliesstext>
      </section>

      <Base44Aufruf
        form="eins"
        titel={`Platz ${nr1.platz} von ${depotAnzahl} Depots: ${NR_EINS.name}`}
        satz={`${nrEinsEtf.x} von ${nrEinsEtf.y} Halal-ETFs und Fonds, ohne Zinsen aufs Guthaben.`}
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
      <Quellen eintraege={QUELLEN_LISTE} />
    </Base44Seite>
  </main>
);

export default TradingForexCfd;
