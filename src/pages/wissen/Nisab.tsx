import Seo from "@/components/Seo";
import { BIO, INSTAGRAM, LINKEDIN_FIRMA, PROFILE, SITE, TL, YOUTUBE } from "@/components/blog/bausteine";
import { Fliesstext, FragenOffen, H2, H3, MATCH_ZIEL, RuhigeTabelle, TOP3_ZIEL, brotkrumenSchema, faqSchema, topDrei, type Frage } from "@/components/blog/bausteine2";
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
import { IlluGold, IlluNisab } from "@/components/illu";
import nisabDaten from "@/data/nisab.json";
import { nisabEuro } from "@/lib/nisab";
import { beitragName } from "@/data/wissenBeitraege";

/**
 * /blog/nisab, Umbau in die Form „Wissensbeitrag und Erklärer“ (SEO107 Nacht, 06.12.2026, Bau-Helfer W5, Zeile L47 der Bauliste,
 * Blatt 05-system.md Abschnitt 3.4 und 4): Hauptwort „nisab 2026“ (110 Suchen, KD 24) wortgleich vorn in Title, H1 und erstem Satz,
 * Nebenwort „was ist nisab“ (20) und „zakat nisab“ (30) als Frage-H2 und im Text, drei Aufrufe (Top 3, Selbsttest, Platz 1 der Depots), Karte rechts, Schluss.
 * Gleiche Datei, gleicher Default-Export, gleiche Adresse. Die beiden Grenzen kommen live aus `src/data/nisab.json` (schreibt `kurse_holen.py`),
 * kein Eurobetrag steht von Hand im Text. Religiöse Aussagen sind die der alten Fassung (git c9296714) in Wortlaut und Sache, mit Hourani-Quelle,
 * wo es eine gibt (docs/blog/pruefer-seo106/nisab.txt.belege.md); was im alten Text keine Quelle hatte (Maßstab beibehalten, selbst genutzte Wohnung,
 * Schulden, Bereinigung zählt nicht als Zakat), steht wie alt und ist in bau-w5.md unter „Für Elias“ gelistet (Nacharbeit nach P2c).
 */

const PFAD = "/blog/nisab";
const URL_VOLL = `${SITE}${PFAD}`;
const DEPOT = "/vergleich/depot";
const VEROEFFENTLICHT = { text: "16.08.2026", iso: "2026-08-16T09:00:00+02:00" };
const AKTUALISIERT = { text: "06.12.2026", iso: "2026-12-06T09:00:00+01:00" };
const RECHTSHINWEIS =
  "Dieser Beitrag gibt bekannte Positionen wieder und dient ausschließlich zu Bildungszwecken. Er ist keine Fatwa und ersetzt nicht die Auskunft eines Gelehrten. Zur Wahl des Maßstabs, zur Behandlung unterjähriger Schwankungen, zur Bemessung von Wertpapieren und zur Verteilung an die Empfänger bestehen innerhalb der Rechtsschulen unterschiedliche Auffassungen. Die Eurobeträge beruhen auf Terminkursen für Gold und Silber und weichen meist ein bis zwei Prozent vom Spotpreis ab. Gelehrtenquelle: Sheikh Ibrahim Hourani.";
const TABELLE_KLASSE =
  "[&_tbody_th]:font-medium [&_tbody_th]:text-[hsl(var(--blog-dunkel))] dark:[&_tbody_th]:text-foreground [&_figcaption]:mt-3 [&_figcaption]:text-[16px] [&_figcaption]:leading-6 [&_figcaption]:text-[hsl(var(--blog-text))]";

/* ------------------------------------------------------------------ */
/* Daten                                                               */
/* ------------------------------------------------------------------ */

const eur = (n: number) => n.toLocaleString("de-DE", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).replace(/\s/g, " ");
const preis = (n: number) => `${n.toLocaleString("de-DE", { minimumFractionDigits: 2, maximumFractionDigits: 3 })} €`;
const SILBER = eur(nisabEuro("silber"));
const GOLD = eur(nisabEuro("gold"));

const nr1 = topDrei()[0];
const NR_EINS = nr1.anbieter;
const NR_EINS_LOGO = { id: NR_EINS.id, name: NR_EINS.name, domain: NR_EINS.domain };

/** Aussagen, die fest im Text stehen und nur gelten, solange die Daten sie tragen (Test nisab.test.tsx). */
export const DATEN_AUSSAGEN = {
  /** Die Nr. 1 des Depot-Vergleichs hat Partnerlink (Block 3, Karte rechts, Schluss) */
  nrEinsMitLink: Boolean(NR_EINS.link),
  /** „85 Gramm Gold, 595 Gramm Silber“ steht fest im Text */
  gewichte: nisabDaten.nisabGoldGramm === 85 && nisabDaten.nisabSilberGramm === 595,
  /** „Silber liegt deutlich unter Gold“ (Spalten, Antwortsatz) */
  silberUnterGold: nisabEuro("silber") < nisabEuro("gold"),
  /** Die Zahl der Depots ohne Zinsen laut Anbieter (Block 3) */
  depotZahlDa: depotOhneZinsen > 0 && depotOhneZinsen <= depotAnzahl,
};

/* ------------------------------------------------------------------ */
/* Titel, Meta                                                         */
/* ------------------------------------------------------------------ */

/** H1 und Title-Tag: das Hauptwort „Nisab 2026“ ist mit Jahr gemessen (titel.tsv, Variante 1), darum steht das Jahr auch im Title. Ab Januar auf 2027 drehen. */
export const TITEL = "Nisab 2026: ab welchem Vermögen Zakat fällig wird";
export const TITLE_TAG = TITEL;
export const META = "Nisab 2026: der Wert für 85 Gramm Gold und 595 Gramm Silber in Euro. Ab dieser Grenze zahlst du Zakat, wenn dein Vermögen ein volles Mondjahr darüber bleibt.";

const H = {
  kurz: { id: "kurz-gesagt", text: "Kurz gesagt" },
  hoch: { id: "nisab-2026", text: "Wie hoch ist der Nisab 2026?" },
  was: { id: "was-ist-nisab", text: "Was ist Nisab?" },
  welche: { id: "silber-oder-gold", text: "Zakat Nisab: Silber oder Gold, welche Grenze gilt?" },
  mondjahr: { id: "mondjahr", text: "Wie funktioniert das Mondjahr beim Nisab?" },
  unter: { id: "unter-den-nisab", text: "Was ist, wenn ich unter den Nisab falle?" },
  zaehlt: { id: "was-zaehlt", text: "Was zählt zum Vermögen für den Nisab?" },
  wohin: { id: "wohin", text: "An wen geht die Zakat?" },
  fragen: { id: "haeufige-fragen", text: "Häufige Fragen zum Nisab" },
} as const;

const INHALT: InhaltEintrag[] = [
  { id: H.kurz.id, titel: H.kurz.text },
  { id: H.hoch.id, titel: H.hoch.text },
  { id: H.was.id, titel: H.was.text },
  { id: H.welche.id, titel: H.welche.text },
  { id: H.mondjahr.id, titel: H.mondjahr.text },
  { id: H.unter.id, titel: H.unter.text, tief: true },
  { id: H.zaehlt.id, titel: H.zaehlt.text },
  { id: H.wohin.id, titel: H.wohin.text },
  { id: H.fragen.id, titel: H.fragen.text },
];

/* ------------------------------------------------------------------ */
/* Fragen                                                              */
/* ------------------------------------------------------------------ */

export const FRAGEN: Frage[] = [
  {
    frage: "Wie hoch ist der Nisab?",
    antwort: [
      `Der Nisab entspricht 85 Gramm Gold oder 595 Gramm Silber. Am ${nisabDaten.stand} sind das ${GOLD} nach Gold und ${SILBER} nach Silber.`,
      "In Euro ist er keine feste Größe, weil er am Tagespreis hängt.",
    ],
  },
  {
    frage: "Silber oder Gold, welcher Nisab gilt?",
    antwort: [
      "Beide werden vertreten. Drei der vier großen Rechtsschulen nehmen Gold, die Hanbaliten Silber.",
      "Die Silber-Seite führt an, dass die niedrigere Grenze besser für Arme und Bedürftige ist. Beides ist vertretbar, wichtig ist, den einmal gewählten Maßstab beizubehalten.",
    ],
  },
  {
    frage: "Warum liegen die beiden Grenzen so weit auseinander?",
    antwort: [
      "Zur Zeit der Festlegung waren 85 Gramm Gold und 595 Gramm Silber etwa gleich viel wert. Seitdem ist Silber im Verhältnis zu Gold stark gefallen.",
      "Die Gewichte sind gleich geblieben, das Wertverhältnis nicht.",
    ],
  },
  {
    frage: "Was ist, wenn ich unterjährig unter den Nisab falle?",
    antwort: [
      "Nach der Grundregel beginnt die Zählung von vorn, sobald du die Grenze wieder überschreitest. Nach hanafitischer Auffassung genügt es dagegen, wenn Anfang und Ende des Mondjahres über der Grenze liegen, dazwischen darf es schwanken.",
      "Fällst du nur deshalb darunter, weil der Nisab gestiegen ist und nicht wegen einer Ausgabe, empfiehlt eine Gelehrtenquelle die Meinung von Abu Hanifa. Dann beginnt das Jahr nicht neu.",
    ],
  },
  {
    frage: "Welches Datum nehme ich als Stichtag?",
    antwort: [
      "Den Tag, an dem dein Vermögen den Nisab erreicht hat, notiert im islamischen Kalender.",
      "Ein deutsches Datum wandert jedes Jahr um elf Tage, weil das Mondjahr kürzer ist.",
    ],
  },
  {
    frage: "Zählt mein Haus zum Nisab?",
    antwort: [
      "Die selbst genutzte Wohnung zählt nicht, ebenso wenig das eigene Auto, Möbel oder Arbeitsgeräte.",
      "Eine Immobilie, die du gekauft hast, um sie weiterzuverkaufen, gilt dagegen als Handelsware und zählt mit ihrem Marktwert mit.",
    ],
  },
  {
    frage: "Wie viel Zakat zahle ich, wenn ich über dem Nisab liege?",
    antwort: [
      <>
        2,5 Prozent, also ein Vierzigstel. Du zahlst auf dein Vermögen insgesamt, nicht nur auf den Betrag oberhalb der Grenze. Die ganze Rechnung steht unter <TL to="/blog/zakat">{beitragName("/blog/zakat")}</TL>.
      </>,
    ],
  },
  {
    frage: "An wen darf ich die Zakat geben?",
    antwort: [
      <>
        Der sichere Weg sind Arme und Bedürftige, falsch verteilte Zakat gilt als nicht gezahlt. Mehr dazu unter <TL to="/blog/zakat#zakat-spenden">{beitragName("/blog/zakat")}</TL>.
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
      knowsAbout: ["Nisab", "Zakat", "Islamic Finance", "Halal Investieren", "Depot"],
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

const Nisab = () => (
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
      {/* Antwort zuerst: Hauptwort wortgleich vorn, Name und Zahl aus den Daten, unter 300 Zeichen. */}
      <Fliesstext>
        <p data-antwort-zuerst="">
          Nisab 2026: Die Grenze für Zakat liegt nach Silber bei {SILBER}, nach Gold bei {GOLD} (Stand {nisabDaten.stand}). Fällig wird Zakat, wenn dein Vermögen ein volles Mondjahr darüber bleibt.
        </p>
        <p>
          Wie dein Depot in die Rechnung eingeht, zeigt der <TL to="/zakat-rechner">Zakat Rechner</TL>. Depots mit Halal-ETFs vergleichst du unter <TL to={DEPOT}>{ANKER_VERGLEICH[DEPOT]}</TL>.
        </p>
      </Fliesstext>

      <section>
        <H2 id={H.kurz.id}>{H.kurz.text}</H2>
        <Fliesstext>
          <ul>
            <li>Der Nisab ist die Untergrenze, ab der Zakat fällig wird.</li>
            <li>Er ist in Gewicht festgelegt: 85 Gramm Gold oder 595 Gramm Silber.</li>
            <li>
              Nach Silber sind das heute rund {SILBER}, nach Gold rund {GOLD}.
            </li>
            <li>Drei Rechtsschulen nehmen Gold, eine nimmt Silber. Beides ist vertretbar, nur nicht jedes Jahr im Wechsel.</li>
            <li>Zweite Bedingung: Das Vermögen bleibt ein volles Mondjahr über der Grenze.</li>
          </ul>
        </Fliesstext>
      </section>

      {/* Aufruf 1 (05-system Regel 15 a): Top 3 der Depots, führt zum Freebie. */}
      <Base44Aufruf erster form="top3" titel={`Meine Top 3 Halal-Depots aus ${depotAnzahl}`} knopfText="Zu meiner Top 3" ziel={TOP3_ZIEL} stelle="text-vorn" />

      <section>
        <H2 id={H.hoch.id}>{H.hoch.text}</H2>
        <Fliesstext>
          <p>
            Nach Silber liegt der Nisab bei {SILBER}, nach Gold bei {GOLD}. Gerechnet ist mit dem Stand vom {nisabDaten.stand}.
          </p>
        </Fliesstext>
        <div className={TABELLE_KLASSE}>
          <RuhigeTabelle
            merkmalTitel="Der Nisab"
            beschriftung={`Der Nisab nach Silber und nach Gold im Stand ${nisabDaten.stand}: Gewicht in Gramm, Preis je Gramm und Wert in Euro`}
            spalten={["Nach Silber", "Nach Gold"]}
            zeilen={[
              { schluessel: "gewicht", merkmal: "Gewicht", werte: [`${nisabDaten.nisabSilberGramm} Gramm`, `${nisabDaten.nisabGoldGramm} Gramm`] },
              { schluessel: "dinar", merkmal: "Alte Münzen", werte: ["200 Dirham", "20 Dinar"] },
              { schluessel: "preis", merkmal: "Preis je Gramm", werte: [preis(nisabDaten.silberPreisJeGramm), preis(nisabDaten.goldPreisJeGramm)] },
              { schluessel: "wert", merkmal: "Nisab in Euro", werte: [SILBER, GOLD] },
            ]}
          />
        </div>
        <Fliesstext>
          <figure data-vorlage="erklaerbild" className="my-8 max-w-[520px]">
            <IlluGold />
            <figcaption className="mt-3 text-[16px] leading-6">Der Nisab wird in Gramm bestimmt, nicht in Euro. Der Eurobetrag ist nur die Umrechnung von heute.</figcaption>
          </figure>
          <p>Der Nisab ist kein fester Eurobetrag. Er hängt am Gold- oder Silberpreis und ändert sich jeden Tag.</p>
          <p>
            Als Bezug gilt reines Gold, also 24 Karat. Ob 22 oder 24 Karat zählen, ist unter Gelehrten umstritten. Wer mit 22 Karat rechnet, liegt vertretbar.
          </p>
          <p>
            Die Preise stammen aus Terminkursen von {nisabDaten.quelle.split(",")[0]} und weichen meist ein bis zwei Prozent vom Spotpreis ab. Für eine taggenaue Berechnung nimm den Preis deines eigenen Stichtags.
          </p>
        </Fliesstext>
      </section>

      {/* Aufruf 2 (Regel 15 b): Selbsttest, unter der Überblick-Tabelle. */}
      <Base44Aufruf form="match" titel={selbsttestTitel("depot", depotAnzahl)} knopfText={SELBSTTEST_TEXT} ziel={MATCH_ZIEL} stelle="text-kurz" />

      <section>
        <H2 id={H.was.id}>{H.was.text}</H2>
        <Fliesstext>
          <p>Der Nisab ist die Vermögensgrenze, ab der Zakat überhaupt fällig wird. Wer darunter liegt, zahlt keine Zakat. Wer selbst wenig hat, soll nicht abgeben müssen.</p>
          <p>
            Festgelegt ist er in Gewicht, nicht in Geld: 20 Dinar Gold oder 200 Dirham Silber. Das sind 85 Gramm Gold oder 595 Gramm Silber.
          </p>
          <p>Weil Silber heute im Verhältnis viel billiger ist als Gold, liegen die beiden Grenzen weit auseinander. Daraus entsteht die Frage, welche der beiden Grenzen gilt.</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.welche.id}>{H.welche.text}</H2>
        <Fliesstext>
          <p>Beide Maßstäbe werden vertreten. Nach den Gelehrten nehmen drei der vier großen Rechtsschulen Gold, die Hanbaliten nehmen Silber.</p>
        </Fliesstext>
        <div className={TABELLE_KLASSE}>
          <RuhigeTabelle
            merkmalTitel="Punkt"
            beschriftung="Silber-Nisab und Gold-Nisab nebeneinander: wer ihn nimmt, was für ihn genannt wird und wie hoch die Grenze heute ist"
            spalten={["Silber-Nisab", "Gold-Nisab"]}
            zeilen={[
              { schluessel: "wer", merkmal: "Wer nimmt ihn?", werte: ["Die Hanbaliten.", "Die anderen drei Rechtsschulen."] },
              {
                schluessel: "grund",
                merkmal: "Was wird für ihn genannt?",
                werte: [
                  "Die niedrigere Grenze ist besser für Arme und Bedürftige und für die Wirtschaft.",
                  "Zur Zeit der Festlegung waren beide Grenzen etwa gleich viel wert. Die Zakat wird von den Reichen genommen und den Armen gegeben, und wer heute den Silber-Nisab hat, ist nicht reich.",
                ],
              },
              { schluessel: "heute", merkmal: "Grenze heute", werte: [SILBER, GOLD] },
            ]}
          />
        </div>
        <Fliesstext>
          <p>Beides ist vertretbar, und keiner von beiden Wegen ist ein Fehler.</p>
          <p>Wer sicher gehen will, dass er nicht zu wenig gibt, nimmt Silber, denn zu viel gegeben zu haben hat noch niemand bereut. Wer den Gedanken hinter der Grenze in den Vordergrund stellt, nimmt Gold.</p>
          <p>Was in beiden Fällen zählt: den einmal gewählten Maßstab beibehalten und nicht jedes Jahr wechseln, je nachdem, was gerade günstiger ausfällt.</p>
          <p>
            Im <TL to="/zakat-rechner">Zakat Rechner</TL> kannst du zwischen beiden umschalten und siehst sofort, was es ausmacht.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.mondjahr.id}>{H.mondjahr.text}</H2>
        <Fliesstext>
          <p>Ein Mondjahr hat rund 354 Tage, also etwa elf Tage weniger als das Kalenderjahr. Die Grenze allein reicht nicht: Dein Vermögen muss ein volles Mondjahr über ihr bleiben, erst dann wird die Zakat fällig.</p>
          <figure data-vorlage="erklaerbild" className="my-8 max-w-[520px]">
            <IlluNisab />
            <figcaption className="mt-3 text-[16px] leading-6">Zwei Bedingungen müssen zusammenkommen: über der Grenze, und das ein volles Mondjahr lang.</figcaption>
          </figure>
          <p>Der Stichtag ist der Tag, an dem dein Vermögen den Nisab erreicht hat. Notier ihn im islamischen Kalender, nicht im deutschen.</p>
          <p>Sonst wandert dein Termin jedes Jahr um elf Tage, und nach rund 33 Jahren hättest du ein ganzes Jahr übersprungen.</p>
          <p>Am Stichtag zählst du alle Finanzwerte zusammen.</p>
          <p>Gerechnet wird mit dem, was am Stichtag da ist. Nicht mit dem Durchschnitt des Jahres und nicht mit dem Einkommen.</p>
          <p>
            Streng genommen hätte jeder Betrag sein eigenes Jahr. Heute lässt sich aber nicht mehr nachvollziehen, aus welchem Geld welche Ausgabe bezahlt wurde. Darum gilt ein Stichtag für das ganze Vermögen, auch für den Lohn, der letzte
            Woche kam.
          </p>
          <p>Zu früh zu zahlen ist unproblematisch, zu spät nicht.</p>
        </Fliesstext>
        <H3 id={H.unter.id}>{H.unter.text}</H3>
        <Fliesstext>
          <p>Nach der Grundregel beginnt die Zählung von vorn, sobald du den Nisab wieder überschreitest.</p>
          <p>Nach hanafitischer Auffassung genügt es dagegen, wenn Anfang und Ende des Mondjahres über der Grenze liegen, dazwischen darf es schwanken.</p>
          <p>Es kommt darauf an, warum du darunter fällst. Fällst du wegen einer Ausgabe darunter, beginnt die Zählung neu.</p>
          <p>Fällst du nur deshalb darunter, weil der Nisab gestiegen ist, empfiehlt eine Gelehrtenquelle dafür die Meinung von Abu Hanifa. Dann beginnt das Jahr nicht neu.</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.zaehlt.id}>{H.zaehlt.text}</H2>
        <Fliesstext>
          <p>Verglichen wird der Nisab mit deinem zakatpflichtigen Vermögen, nicht mit deinem Konto allein. Dazu gehören Bargeld und Guthaben, Gold und Silber, Handelsware sowie Aktien, ETFs und Sukuk.</p>
          <p>Dein Girokonto zählt mit, weil du jederzeit darüber verfügen kannst.</p>
          <p>Nicht dazu zählt, was du selbst nutzt: die eigene Wohnung, das Auto, Möbel, Werkzeug. Kurzfristig fällige Schulden werden nach verbreiteter Auffassung vorher abgezogen.</p>
          <p>
            Bei langfristig gehaltenen Aktien und ETFs setzt unser <TL to="/zakat-rechner">Zakat Rechner</TL> nicht den vollen Wert an, sondern ein Viertel davon. Er nimmt dir diese Rechnung ab und zeigt dir gleich, ob du über der Grenze
            liegst.
          </p>
          {/* SEO106 K-Korr2 (Prüfung 4, S5): das Viertel ist Elias' Vorgabe für den Rechner (CV39P-16), keine Gelehrtenquelle; darum keine Zuschreibung an eine „verbreitete Auffassung“. */}
          <p>
            Wie Aktien, ETFs und Krypto genau zählen und welche Schulden du abziehst, steht unter <TL to="/blog/zakat-auf-aktien-etf-krypto">Zakat auf Aktien, ETFs und Krypto</TL>.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.wohin.id}>{H.wohin.text}</H2>
        <Fliesstext>
          <p>Der sichere Weg sind Arme und Bedürftige, falsch verteilte Zakat gilt als nicht gezahlt. Du müsstest sie dann noch einmal geben.</p>
          <p>
            Alles zu den Empfängern steht unter <TL to="/blog/zakat#zakat-spenden">{beitragName("/blog/zakat")}</TL>.
          </p>
          <p>Wenn du Aktien oder ETFs hast, kommt neben der Zakat ein zweiter Betrag auf dich zu, der unerlaubte Ertragsanteil. Er zählt nicht als Zakat und wird getrennt gerechnet.</p>
          <p>
            Wie das geht, steht unter <TL to="/blog/ertraege-reinigen">{beitragName("/blog/ertraege-reinigen")}</TL>.
          </p>
          <p>
            Den Begriff, um den sich alles dreht, klärt <TL to="/blog/zinsen-im-islam">Zinsen im Islam</TL>. Gold als Anlage findest du unter <TL to="/blog/halal-gold-kaufen">Halal Gold kaufen</TL>.
          </p>
        </Fliesstext>
      </section>

      {/* Aufruf 3: Platz 1 des Depot-Vergleichs, direkt zum Partner. Danach kein Aufruf mehr (05-system Regel 15 c). */}
      <Base44Aufruf
        form="eins"
        titel={`Platz ${nr1.platz} von ${depotAnzahl} Depots: ${NR_EINS.name}`}
        satz={`${depotOhneZinsen} von ${depotAnzahl} Depots nutzt du ohne Zinsen.`}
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

export default Nisab;
