import Seo from "@/components/Seo";
import { BIO, INSTAGRAM, LINKEDIN_FIRMA, PROFILE, SITE, TL, YOUTUBE, euro } from "@/components/blog/bausteine";
import { beitragName } from "@/data/wissenBeitraege";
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
import { depotAnzahl, depotOhneZinsen, anzahl, sparplanStart } from "@/data/depotRatgeber";
import { halalAnlagen } from "@/data/halalAnlagen";
import { POSITIONEN_STAND, etfListe } from "@/data/halalEtfListe";
import { FREEBIE_PDFS } from "@/data/freebiePdfs";
import { PRUEFSTAND, aktien } from "@/data/top100Aktien";
import { TITELBILD_F_JPG } from "@/data/titelbilder";
import { zinsHinweis } from "@/data/zinsHinweise";
import { SCREENER_TITEL } from "@/pages/VergleichScreener";
import { TITEL as TITEL_SIND_AKTIEN_HARAM } from "@/pages/wissen/SindAktienHalal";
import { TITEL as TITEL_HALAL_ETF } from "./HalalEtf";
import { TITEL as TITEL_HALAL_INVESTIEREN } from "./HalalInvestieren";
import { quellenVon } from "@/data/beitragQuellen";
import { DEPOT_TOP3_AUFRUF, DEPOT_TOP3_RECHTS, PLATZ_EINS_GRUND_DEPOT } from "@/pages/blog/aufrufEnde";

const QUELLEN_LISTE = quellenVon("halal-aktien");

/**
 * /blog/halal-aktien, neu am 06.12.2026 (SEO107 Nacht, Bau-Helfer N2, Zeile N03 der Bauliste, 05-system.md 3.5 Guide, Vorbild HalalInvestieren.tsx).
 * Hauptwort „halal aktien“ (140 im Monat, KD 13), Nebenwort „halal aktien liste“ (50). Elias SEO107-01: „Darf der neue Beitrag halal Aktien? Ja, na klar darf er das.“
 * und sein Ja, Namen aus der Liste der 100 Halal-Aktien zu zeigen: höchstens 20 Namen als Tabelle, genau mit Quelle und Stand (Musaffa-Einzelprüfung, Stand PRUEFSTAND),
 * für die ganze Liste der Link zum vorhandenen Freebie. Kein „beste Aktie“, keine Kaufempfehlung. Abgrenzung: „sind aktien haram“ gehört /blog/sind-aktien-haram,
 * die Datenbank der Fonds /halal-anlagen, diese Seite „halal aktien“ und „halal aktien liste“. Alle Zahlen und Namen stammen aus den Daten (top100Aktien.ts, depotRatgeber.ts,
 * halalAnlagen.ts, halalEtfListe.ts), keine ist abgetippt. Religiöse Sätze nur wortgleich aus halalDepotSaetze.ts und den geprüften Seiten, jede mit ihrer Belegzeile in
 * docs/blog/pruefer-seo106/halal-aktien.txt.belege.md.
 */

const PFAD = "/blog/halal-aktien";
const URL_VOLL = `${SITE}${PFAD}`;
const DEPOT = "/vergleich/depot";
const VEROEFFENTLICHT = { text: "06.12.2026", iso: "2026-12-06T09:00:00+01:00" };
/** SEO117 Runde 3: neue Tabelle der Grenzen von Musaffa, darum neues Datum. Die Zahlen der Depots stammen weiter vom 06.12.2026 (DEPOT_STAND). */
const AKTUALISIERT = { text: "09.12.2026", iso: "2026-12-09T09:00:00+01:00" };
const DEPOT_STAND = "06.12.2026";
export { VEROEFFENTLICHT, AKTUALISIERT, PFAD };
const TABELLE_KLASSE =
  "[&_tbody_th]:font-medium [&_tbody_th]:text-[hsl(var(--blog-dunkel))] dark:[&_tbody_th]:text-foreground [&_figcaption]:mt-3 [&_figcaption]:text-[16px] [&_figcaption]:leading-6 [&_figcaption]:text-[hsl(var(--blog-text))]";

/* ------------------------------------------------------------------ */
/* Daten                                                               */
/* ------------------------------------------------------------------ */

/** Der Auszug aus der Liste: die Ränge 1 bis AUSZUG_ANZAHL, so wie sie in top100Aktien.ts stehen (kein Eingriff in die Reihenfolge, keine Auswahl nach Kurs). Höchstens 20 (Elias SEO107). */
export const AUSZUG_ANZAHL = 15;
export const AUSZUG = aktien.slice(0, AUSZUG_ANZAHL);
export const LISTE_ANZAHL = aktien.length;
export const FREEBIE_SEITE = FREEBIE_PDFS.aktie.seite;
const FREEBIE_ANKER = "100 bekannte Aktien, einzeln geprüft";

const AKTIENFONDS = halalAnlagen.filter((a) => a.kategorie === "aktien");
const FONDS_ANZAHL = AKTIENFONDS.length;
const FONDS_AB = Math.min(...AKTIENFONDS.map((a) => a.kosten));
const FONDS_AB_TEXT = FONDS_AB.toLocaleString("de-DE", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const ETF_EINS = etfListe[0];

const TOP_DREI = topDrei();
const nr1 = TOP_DREI[0];
const NR_EINS = nr1.anbieter;
const NR_EINS_LOGO = { id: NR_EINS.id, name: NR_EINS.name, domain: NR_EINS.domain };
const euroZeichen = (s: string | undefined) => (s ?? "").replace(/(\d)\s?€/g, "$1 €");
const ORDER_NR_EINS = euroZeichen(String(NR_EINS.werte.orderkosten ?? ""));
const ZINS_NR_EINS = zinsHinweis("depot", NR_EINS) ?? "";
const NR_EINS_HALAL_ETF = anzahl(NR_EINS, "halalEtfsFonds");
const START = sparplanStart();

/**
 * SEO117 Runde 3 (Vault data/seo/seo117/wettbewerb-runde3.md, halal aktien Punkte 1 und 2): die Grenzen, mit denen Musaffa (Prüfer meiner Liste) prüft, wörtlich aus
 * seiner Methodik https://musaffa.com/shariah-compliance (gelesen 08.12.2026): „If non-permissible income exceeds 5 percent of total revenue …“, „If interest-bearing assets
 * exceed 30 percent of market cap …“, „If interest-bearing debt exceeds 30 percent of market cap …“ (je „÷ Trailing 36-Month Avg Market Value“), „A stock or ETF must pass all
 * three AAOIFI financial screening criteria“; Reinigung: „Any income the investor receives from this non-permissible portion must be purified by donating it to charity, as
 * required by AAOIFI.“ Die AAOIFI-Norm selbst (Shari'ah Standard 21) ist auf aaoifi.com nicht frei lesbar, darum steht sie als Bezug von Musaffa da, nicht als eigene Quelle.
 * Die Grenzen der AAOIFI erklärt /blog/sind-aktien-haram ausführlich; hier nur die drei Zahlen des Prüfers dieser Liste. Kein eigenes Urteil.
 */
export const MUSAFFA_METHODIK = "https://musaffa.com/shariah-compliance";
export const MUSAFFA_GRENZEN: { merkmal: string; werte: string[] }[] = [
  { merkmal: "Einnahmen aus verbotenen Geschäften und Zinsen", werte: ["höchstens 5 % des Umsatzes"] },
  { merkmal: "Geldanlagen mit Zinsen", werte: ["höchstens 30 % des Börsenwerts"] },
  { merkmal: "Schulden mit Zinsen", werte: ["höchstens 30 % des Börsenwerts"] },
];
/** Quelle der Aussagen zu halal und haram (ilmCast, ~/hourani/positionen/aktien.md). Folge und Zeit stehen als Kommentar über dem jeweiligen Satz, nicht im sichtbaren Text (Elias SEO110-01). */
const nennen = (l: string[]) => (l.length <= 1 ? (l[0] ?? "") : `${l.slice(0, -1).join(", ")} und ${l[l.length - 1]}`);

/** Aussagen, die fest im Text stehen und nur gelten, solange die Daten sie tragen (Test halalAktien.test.tsx). */
export const DATEN_AUSSAGEN = {
  /** Alle Aktien des Auszugs stehen in der Liste mit Status „Halal“ und Quelle Musaffa („M“) */
  auszugMusaffa: AUSZUG.length > 0 && AUSZUG.length <= 20 && AUSZUG.every((a) => a.status === "Halal" && a.quelle === "M"),
  /** Die Liste hat 100 Aktien, alle am Prüfstand nachgeprüft */
  liste100: LISTE_ANZAHL === 100,
  /** Der Prüfstand ist der 01.11.2026 (Musaffa-Einzelprüfung) */
  pruefstand: PRUEFSTAND === "01.11.2026",
  /** Die Nr. 1 des Depot-Vergleichs hat einen Partnerlink und ist ohne Zinsen nutzbar */
  nrEinsMitLink: Boolean(NR_EINS.link) && NR_EINS.werte.zinsfreiAbStart === "gut",
  /** Bei der Nr. 1 steht „0 % Zinsen“ in der Aussage laut Anbieter */
  nrEinsNullZins: /0 % Zinsen/.test(ZINS_NR_EINS),
  /** Die Nr. 1 führt Halal ETFs und Fonds laut Zählung */
  nrEinsEtfZahl: NR_EINS_HALAL_ETF !== null,
  /** Der erste ETF der Liste hat Positionen laut justETF */
  etfEinsPositionen: ETF_EINS.positionen > 0,
};

/* ------------------------------------------------------------------ */
/* Titel                                                               */
/* ------------------------------------------------------------------ */

/**
 * H1 nach 05-system 3.5 („{Hauptwort} in 2026: der komplette Guide …“), Hauptwort „Halal Aktien“ wortgleich vorn; der Title-Tag ohne Jahr (Muslim-Thema, Regel 4).
 * Bauliste N03, Vorschlag: „Halal Aktien: Liste, Kriterien und wo du sie kaufst“ und „Halal Aktien in 2026: der komplette Guide mit Liste“.
 */
export const TITEL = "Halal Aktien in 2026: der komplette Guide mit Liste";
export const TITLE_TAG = "Halal Aktien: der komplette Guide mit Liste";
export const META = `Halal Aktien: ${AUSZUG_ANZAHL} Namen aus meiner Liste mit Prüfung von Musaffa, wie du Aktien prüfst und das Depot, das ohne Zinsen aufs Guthaben läuft, ab Order ${ORDER_NR_EINS}.`;

export const H = {
  kurz: { id: "kurz-gesagt", text: "Kurz gesagt" },
  was: { id: "was-sind-halal-aktien", text: "Was sind Halal Aktien?" },
  liste: { id: "welche-aktien-sind-halal", text: "Welche Aktien sind halal und wo finde ich eine Liste?" },
  pruefen: { id: "wie-pruefe-ich-eine-aktie", text: "Wie prüfe ich, ob eine Aktie halal ist?" },
  kaufen: { id: "halal-aktien-kaufen", text: "Wie kann ich Halal Aktien kaufen?" },
  etf: { id: "islamkonforme-aktien-oder-etf", text: "Islamkonforme Aktien oder ein ETF?" },
  fragen: { id: "haeufige-fragen", text: "Häufige Fragen" },
} as const;

const INHALT: InhaltEintrag[] = Object.values(H).map((h) => ({ id: h.id, titel: h.text }));

const SCHLUSS = {
  titel: `Halal Aktien kaufen ohne Zinsen aufs Guthaben: mein Platz 1 unter ${depotAnzahl} Depots`,
  knopfText: "Ich möchte starten",
  ziel: NR_EINS.link!,
  partner: true,
  // SEO118-09: der Schluss erklärt, warum Platz 1 Platz 1 ist, bevor der Knopf zu ihm führt.
  grund: PLATZ_EINS_GRUND_DEPOT,
};

/* ------------------------------------------------------------------ */
/* Fragen                                                              */
/* ------------------------------------------------------------------ */

export const FRAGEN: Frage[] = [
  {
    frage: "Gibt es einen Katalog der Aktien, die man nach dem Islam kaufen kann?",
    antwort: [
      `Ja, meine Liste: ${LISTE_ANZAHL} bekannte Aktien, einzeln geprüft von Musaffa, Stand ${PRUEFSTAND}.`,
      <>
        Als Fonds stehen {FONDS_ANZAHL} Aktienfonds auf einer eigenen Seite, mit ISIN, Kosten und dem Nachweis, den wir dazu gefunden haben: <TL to="/halal-anlagen">Halal Anlagen Datenbank</TL>.
      </>,
    ],
  },
  {
    frage: "Wo finde ich die ganze Liste der Halal Aktien?",
    antwort: [
      <>
        Kostenlos hier: <TL to={FREEBIE_SEITE}>{FREEBIE_ANKER}</TL>.
      </>,
      `In dieser Liste stehen alle ${LISTE_ANZAHL} Namen mit dem Ergebnis von Musaffa, Stand ${PRUEFSTAND}.`,
    ],
  },
  {
    frage: "Gibt es eine App für Halal Aktien?",
    antwort: [
      "Ja, Prüf-Apps zeigen dir für einzelne Firmen, ob sie eine Prüfung bestehen.",
      <>
        Zu den Apps: <TL to="/vergleich/screening-apps">{SCREENER_TITEL}</TL>.
      </>,
    ],
  },
  {
    frage: "Wie viel Geld brauche ich für Halal Aktien?",
    antwort: [
      START ? `Wenig. Bei ${nennen(START.namen)} startet ein Sparplan auf einen Halal ETF schon mit ${START.ab} € im Monat.` : "Wenig.",
      `Eine einzelne Aktie kaufst du mit der Order deines Depots, bei ${NR_EINS.name} kostet sie ${ORDER_NR_EINS}.`,
    ],
  },
  {
    frage: "Sind Halal Aktien sicher?",
    antwort: "Nein, nicht vor Kursverlusten. Halal sagt, was du kaufst, nicht wie sich der Kurs bewegt.",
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
    brotkrumenSchema({ rubrik: "", titel: TITEL, url: URL_VOLL, pfadName: "Blog" }),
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
      knowsAbout: ["Halal Investieren", "Islamic Finance", "Aktien", "Halal Aktien"],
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

/* ------------------------------------------------------------------ */
/* Seite                                                               */
/* ------------------------------------------------------------------ */

const HalalAktien = () => (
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
          rubrik="Aktien"
          rubrikZiel={DEPOT}
        />
      }
      inhalt={<Base44Inhalt eintraege={INHALT} immerKleben />}
      rechts={<Base44AufrufRechts {...DEPOT_TOP3_RECHTS} />}
      schluss={<Base44Schluss {...SCHLUSS} anbieter={NR_EINS.name} logo={NR_EINS_LOGO} />}
    >
      {/* Hook (Elias SEO118-09), dann Antwort zuerst: Hauptwort wortgleich vorn, Zahl und Name aus den Daten, unter 300 Zeichen; die Money Page (Depot-Vergleich) im dritten Absatz. */}
      <Fliesstext>
        <p data-hook="">
          Viele Muslime kaufen Aktien und wissen nicht, ob die Firma halal ist. Hier siehst du, welche Aktien ein Prüfer als halal einstuft und in welchem Depot du sie ohne Zinsen kaufst.
        </p>
        <p data-antwort-zuerst="">
          Halal Aktien sind Aktien von Firmen, die ein Prüfer als halal einstuft. Meine Liste nennt {LISTE_ANZAHL} davon, geprüft von Musaffa, Stand {PRUEFSTAND}. Kaufen kannst du sie in einem Depot,
          das ohne Zinsen läuft, vorn liegt {NR_EINS.name}.
        </p>
        <p>
          Alle {depotAnzahl} Depots nebeneinander: <TL to={DEPOT}>{ANKER_VERGLEICH[DEPOT]}</TL>.
        </p>
      </Fliesstext>

      <section>
        <H2 id={H.kurz.id}>{H.kurz.text}</H2>
        <Fliesstext>
          <ul>
            <li>
              <strong>Zwei Schritte je Firma:</strong> nach einem Gelehrten zählt erst das Geschäft, dann wie die Firma mit Geld umgeht.
            </li>
            <li>
              <strong>Meine Liste:</strong> {LISTE_ANZAHL} Aktien, einzeln geprüft von Musaffa, Stand {PRUEFSTAND}. Hier siehst du {AUSZUG_ANZAHL} davon.
            </li>
            <li>
              <strong>Schon geprüft:</strong> {FONDS_ANZAHL} Aktienfonds mit Nachweis, der günstigste kostet {FONDS_AB_TEXT} Prozent im Jahr, bei 10.000&nbsp;€ also {euro(FONDS_AB * 100)}.
            </li>
            <li>
              <strong>Depot:</strong> {NR_EINS.name} liegt in unserem Vergleich vorn, die Order kostet {ORDER_NR_EINS}.
            </li>
            <li>
              <strong>Was nach einem Gelehrten wegfällt:</strong> Hebel, der Kredit des Brokers, Optionen, Futures und Swaps.
            </li>
          </ul>
        </Fliesstext>
      </section>

      {/* Aufruf 1 (05-system Regel 15 a): Top 3 der Depots, führt zum Freebie. */}
      <Base44Aufruf erster form="top3" titel={`Meine Top 3 Halal-Depots aus ${depotAnzahl}`} knopfText="Zu meiner Top 3" ziel={TOP3_ZIEL} stelle="text-frueh" />

      <section>
        <H2 id={H.was.id}>{H.was.text}</H2>
        <Fliesstext>
          {/* (ilmCast, Folge 18, 00:59:08) */}
          <p>Eine Aktie ist ein Anteil an einer Firma. Ob sie halal ist, hängt nach einer Gelehrtenquelle an zwei Schritten.</p>
          {/* (Folge 18, 00:19:56) */}
          <p>Der erste Schritt ist das Geschäft: Eine Aktie kaufst du nur von einer Firma, deren Geschäft erlaubt ist. Als Beispiele für Geschäfte, die wegfallen, nennt er Banken, Versicherungen, Alkohol, Tabak und Waffen.</p>
          {/* (Folge 18, 01:23:57) */}
          <p>Der zweite Schritt ist der Umgang mit Geld: etwa wie viele Schulden mit Zinsen die Firma hat. Passt beides, nennt er die Aktie halal. Prüfer wie Musaffa prüfen nach den AAOIFI-Kriterien.</p>
          {/* SEO117 R1: „islamische aktien“ 20 (Landkarte 4). */}
          <p>Aktien, die beide Schritte bestehen, heißen Halal Aktien oder auch islamische Aktien.</p>
          <p>
            Ob Aktien überhaupt erlaubt sind, beantwortet <TL to="/blog/sind-aktien-haram">{TITEL_SIND_AKTIEN_HARAM}</TL>.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.liste.id}>{H.liste.text}</H2>
        <Fliesstext>
          {/* SEO117 Runde 3 (halal aktien Punkt 5): Nebenwort „halal aktien liste“ (50) im ersten Satz des Abschnitts. */}
          <p>
            Meine Halal Aktien Liste hat {LISTE_ANZAHL} bekannte Aktien, einzeln geprüft von Musaffa. Hier siehst du einen Auszug, die Ränge 1 bis {AUSZUG_ANZAHL}.
          </p>
          <p>
            Meine Liste führt einzelne Aktien. Die Fonds mit Nachweis stehen auf einer eigenen Seite: <TL to="/halal-anlagen">Halal Anlagen Datenbank</TL>.
          </p>
        </Fliesstext>
        <div className={TABELLE_KLASSE}>
          <RuhigeTabelle
            merkmalTitel="Aktie"
            kompakt
            beschriftung={`Auszug aus meiner Liste der ${LISTE_ANZAHL} Aktien: Rang, Aktie, Kürzel, bekannt für und Prüfung von Musaffa`}
            spalten={["Rang", "Kürzel", "Bekannt für", "Prüfung von Musaffa, Stand"]}
            zeilen={AUSZUG.map((a) => ({ schluessel: a.ticker, merkmal: a.name, werte: [String(a.rang), a.ticker, a.bekanntFuer, `${a.status}, ${PRUEFSTAND}`] }))}
            quelle={`Halal-Screening: Musaffa-Einzelprüfung, Stand ${PRUEFSTAND}, Methodik auf Basis der AAOIFI-Kriterien. Auszug aus ${LISTE_ANZAHL} Aktien, Ränge 1 bis ${AUSZUG_ANZAHL} meiner Liste.`}
          />
        </div>
        <Fliesstext>
          <p>Halal-Screening und Boykottprüfung sind zwei getrennte Prüfungen, diese Liste bildet nur die erste ab.</p>
          <p>
            Alle {LISTE_ANZAHL} Namen bekommst du kostenlos: <TL to={FREEBIE_SEITE}>{FREEBIE_ANKER}</TL>.
          </p>
        </Fliesstext>
      </section>

      {/* Aufruf 2 (Regel 15 b): Selbsttest zum Check, unter der Liste. */}
      <Base44Aufruf form="match" titel={selbsttestTitel("depot", depotAnzahl)} knopfText={SELBSTTEST_TEXT} ziel={MATCH_ZIEL} stelle="text-kurz" />

      <section>
        <H2 id={H.pruefen.id}>{H.pruefen.text}</H2>
        <Fliesstext>
          <p>Du prüfst zwei Dinge: erst das Geschäft der Firma, dann wie sie mit Geld umgeht.</p>
          <p>
            Musaffa, der Prüfer meiner Liste, setzt dafür drei Grenzen nach dem Standard der AAOIFI. Reißt eine Firma eine davon, besteht ihre Aktie die Prüfung dort nicht.
          </p>
        </Fliesstext>
        <div className={TABELLE_KLASSE}>
          <RuhigeTabelle
            merkmalTitel="Prüfpunkt"
            beschriftung="Die drei Grenzen, mit denen Musaffa jede Aktie prüft: Einnahmen aus verbotenen Geschäften, Geldanlagen mit Zinsen und Schulden mit Zinsen"
            spalten={["Grenze bei Musaffa"]}
            zeilen={MUSAFFA_GRENZEN.map((z) => ({ schluessel: z.merkmal, merkmal: z.merkmal, werte: z.werte }))}
            quelle={
              <>
                <a href={MUSAFFA_METHODIK} target="_blank" rel="noopener noreferrer">
                  Methodik von Musaffa
                </a>
                , Börsenwert als Schnitt über 36 Monate, gelesen am 08.12.2026.
              </>
            }
          />
        </div>
        <Fliesstext>
          <p>
            Kommt ein kleiner Teil der Einnahmen aus Zinsen oder verbotenen Geschäften, spendest du nach diesem Standard denselben Anteil deiner Dividende. Wie das geht:{" "}
            <TL to="/blog/ertraege-reinigen">{beitragName("/blog/ertraege-reinigen")}</TL>.
          </p>
          <p>Selbst prüfen musst du nicht. Ein zertifizierter Halal ETF macht das für dich, bei einzelnen Aktien hilft eine App.</p>
          <p>Der Status einer Aktie kann sich ändern, darum steht bei meiner Liste der Stand der Prüfung dabei.</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.kaufen.id}>{H.kaufen.text}</H2>
        <Fliesstext>
          <p>
            {depotOhneZinsen} der {depotAnzahl} Depots aus unserem Vergleich kannst du ohne Zinsen nutzen. Die ersten drei kosten so viel:
          </p>
        </Fliesstext>
        <div className={TABELLE_KLASSE}>
          <RuhigeTabelle
            merkmalTitel="Depot"
            kompakt
            beschriftung="Die ersten drei Depots des Depot-Vergleichs in seiner Reihenfolge: Order und Zahl der Halal ETFs und Fonds"
            spalten={["Order", "Halal ETFs und Fonds"]}
            zeilen={TOP_DREI.map(({ anbieter }) => {
              const z = anzahl(anbieter, "halalEtfsFonds");
              return {
                schluessel: anbieter.id,
                merkmal: anbieter.name,
                werte: [euroZeichen(String(anbieter.werte.orderkosten ?? "")), z ? `${z.x} von ${z.y}` : "offen"],
              };
            })}
            quelle={`Preise und Zählung laut Depot-Vergleich, Stand ${DEPOT_STAND}.`}
          />
        </div>
        <Fliesstext>
          {DATEN_AUSSAGEN.nrEinsNullZins && (
            <p>
              Bei {NR_EINS.name} gilt: {ZINS_NR_EINS}
            </p>
          )}
          <p>
            Alle Depots nebeneinander: <TL to={DEPOT}>{ANKER_VERGLEICH[DEPOT]}</TL>.
          </p>
          {/* SEO117 Runde 8 (interne Links): Kontextlink auf eine schwach verlinkte Geldseite, Linktext = Name aus dem Register (beitragName). */}
          <p>
            Wie du dein Depot eröffnest: <TL to="/blog/depot-eroeffnen">{beitragName("/blog/depot-eroeffnen")}</TL>.
          </p>
          <p>Meinst du mit Traden den Kauf von Aktien, gehst du so vor: im selben Depot, das ohne Zinsen läuft, nur ohne Hebel und ohne Kredit des Brokers.</p>
          <p>Bei CFDs und Optionen besitzt du nichts. Beim Hebel leiht dir der Broker Geld gegen Zins.</p>
          {/* (ilmCast, Folge 17, 00:16:02) */}
          <p>Den Hebel nennen Gelehrte haram, nach der Gelehrtenquelle unten sogar einstimmig.</p>
          {/* (Folge 18, 01:18:56) */}
          <p>Manche Broker leihen dir Geld auf dein Depot, als Wertpapierkredit oder Margin. Das ist ein Darlehen mit Zinsen, nach ihm haram.</p>
          {/* (Folge 18, 01:15:04) */}
          <p>Optionen, Futures und Swaps sind nach ihm haram, nach seiner Aussage einstimmig. Das gilt auch, wenn dein Broker sie anbietet.</p>
          <p>
            Mehr zu Forex, CFDs und Daytrading: <TL to="/blog/ist-trading-haram">{beitragName("/blog/ist-trading-haram")}</TL>
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.etf.id}>{H.etf.text}</H2>
        <Fliesstext>
          <p>
            Für den Anfang ist ein Halal ETF meist leichter, weil er viele Firmen auf einmal hält: der {ETF_EINS.name} laut justETF {ETF_EINS.positionen}, Stand {POSITIONEN_STAND}.
          </p>
        </Fliesstext>
        <div className={TABELLE_KLASSE}>
          <RuhigeTabelle
            merkmalTitel="Merkmal"
            kompakt
            beschriftung="Einzelaktie und Halal ETF im Vergleich: Kosten und Zahl der Firmen"
            spalten={["Einzelaktie", "Halal ETF"]}
            zeilen={[
              {
                schluessel: "kosten",
                merkmal: "Kosten",
                werte: [`die Order beim Kauf, bei ${NR_EINS.name} ${ORDER_NR_EINS}`, `ab ${FONDS_AB_TEXT} Prozent im Jahr, bei 10.000 € also ${euro(FONDS_AB * 100)}`],
              },
              { schluessel: "firmen", merkmal: "Firmen", werte: ["eine", `beim ${ETF_EINS.name} ${ETF_EINS.positionen}`] },
            ]}
            quelle={`Kosten wie im Depot-Vergleich, Zahl der Firmen laut justETF, Stand ${POSITIONEN_STAND}.`}
          />
        </div>
        <Fliesstext>
          <p>
            Zu den Halal ETFs: <TL to="/blog/halal-etf">{TITEL_HALAL_ETF}</TL>.
          </p>
          <p>
            Zum Einstieg insgesamt: <TL to="/blog/halal-investieren">{TITEL_HALAL_INVESTIEREN}</TL>.
          </p>
        </Fliesstext>
      </section>

      {/* Aufruf 3 (SEO118-09, Elias: der Aufruf direkt zu Platz 1 in der Mitte ist „kein guter Call to Action“): Top-3-Block statt Platz 1. Der Grund für Platz 1 steht im Schluss. Danach kein Aufruf mehr. */}
      <Base44Aufruf {...DEPOT_TOP3_AUFRUF} />

      <PartnerHinweis />

      <section id="faq">
        <H2 id={H.fragen.id}>{H.fragen.text}</H2>
        <FragenOffen fragen={FRAGEN} />
      </section>
      <Quellen eintraege={QUELLEN_LISTE} />
    </Base44Seite>
  </main>
);

export default HalalAktien;
