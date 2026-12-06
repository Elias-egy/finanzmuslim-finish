import Seo from "@/components/Seo";
import { BIO, INSTAGRAM, LINKEDIN_FIRMA, PROFILE, SITE, TL, YOUTUBE } from "@/components/blog/bausteine";
import { Fliesstext, FragenOffen, H2, H3, RuhigeTabelle, brotkrumenSchema, faqSchema, type Frage } from "@/components/blog/bausteine2";
import {
  Base44AufrufRechts,
  Base44Inhalt,
  Base44Kopf,
  Base44SatzAufruf,
  Base44Schluss,
  Base44Seite,
  Base44Titelbild,
  type InhaltEintrag,
} from "@/components/blog/bestenlisteBase44";
import { ANKER_VERGLEICH } from "@/data/ankertexte";
import { TITELBILD_F_JPG } from "@/data/titelbilder";
import nisabDaten from "@/data/nisab.json";
import { nisabEuro } from "@/lib/nisab";
import { beitragName } from "@/data/wissenBeitraege";

/**
 * /blog/zakat, neue Seite im Muster Wissensbeitrag (Nacht SEO107, 06.12.2026, Bau-Helfer N3, Zeile N17 der Bauliste, Blatt 05-system.md Abschnitt 3.4).
 * Hauptwort „zakat“ (1.900 Suchen, KD 21) wortgleich vorn in Title-Tag, H1 und erstem Satz. Die Seite erklärt das Grundwort und verteilt auf ihre drei
 * Geschwister: /zakat-rechner („zakat rechner“), /blog/nisab („nisab 2026“) und /blog/zakat-auf-aktien-etf-krypto („zakat auf aktien“). Sie wiederholt deren
 * Inhalt nicht, kein Abschnitt zu Zakat al-Fitr.
 * Religiöse Aussagen sind die des Entwurfs data/seo/quellen/semrush-2026-12/beitragsplan/entwuerfe/zakat.md (Belege B1 bis B35) in der Sache unverändert,
 * ohne den gesperrten Zusatz im Titel (Regel 32) und ohne Namen des Gelehrten. Belege je Satz: docs/blog/pruefer-seo106/zakat.txt.belege.md.
 * Der Aufruf führt zum Zakat Rechner (Spalte aufruf_ziel der Bauliste, kein Partner): fetter Satz im ersten Drittel, Karte rechts und Schluss. Den Weg in den
 * Depot-Vergleich nehmen der Textlink im zweiten Absatz und der Beitrag zu Aktien und ETFs.
 * Euro-Werte und Datum kommen aus src/data/nisab.json über src/lib/nisab.ts, das Rechenbeispiel aus dem Code.
 */

const PFAD = "/blog/zakat";
const URL_VOLL = `${SITE}${PFAD}`;
const DEPOT = "/vergleich/depot";
const RECHNER = "/zakat-rechner";
const VEROEFFENTLICHT = { text: "06.12.2026", iso: "2026-12-06T09:00:00+01:00" };
const AKTUALISIERT = { text: "06.12.2026", iso: "2026-12-06T09:00:00+01:00" };
const RECHTSHINWEIS =
  "Dieser Beitrag gibt die Positionen eines Gelehrten wieder und ist keine Fatwa. Für deinen eigenen Fall frag einen Gelehrten. Keine Anlageberatung. Die Eurobeträge beruhen auf Terminkursen für Gold und Silber und weichen meist ein bis zwei Prozent vom Spotpreis ab.";
const TABELLE_KLASSE =
  "[&_tbody_th]:font-extrabold [&_tbody_th]:text-[hsl(var(--blog-dunkel))] dark:[&_tbody_th]:text-foreground [&_figcaption]:mt-3 [&_figcaption]:text-[16px] [&_figcaption]:leading-6 [&_figcaption]:text-[hsl(var(--blog-text))]";

/** Linktexte gleich dem Titel der Zielseite (05-system.md Regel 27); der Test prüft sie gegen die Seiten. */
export const LINKTEXT = {
  nisab: beitragName("/blog/nisab"),
  aktien: beitragName("/blog/zakat-auf-aktien-etf-krypto"),
  spenden: beitragName("/blog/spenden-im-islam"),
  bereinigung: beitragName("/blog/ertraege-reinigen"),
  investieren: beitragName("/blog/halal-investieren"),
  rechner: "Zakat Rechner",
};

/* ------------------------------------------------------------------ */
/* Daten                                                               */
/* ------------------------------------------------------------------ */

const eur = (n: number) => n.toLocaleString("de-DE", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).replace(/\s/g, " ");
const GOLD = eur(nisabEuro("gold"));
const SILBER = eur(nisabEuro("silber"));
const GOLD_GRAMM = nisabDaten.nisabGoldGramm;
const SILBER_GRAMM = nisabDaten.nisabSilberGramm;
/** Zakat ist ein Vierzigstel, also 2,5 Prozent (Entwurf B23). */
const SATZ = 0.025;
const SATZ_TEXT = `${(SATZ * 100).toLocaleString("de-DE")} Prozent`;
/** Rechenbeispiel des Entwurfs: zehntausend Euro am Stichtag. Es trägt nur, solange der Gold-Nisab darunter liegt (DATEN_AUSSAGEN). */
const BEISPIEL = 10000;
const BEISPIEL_ZAKAT = BEISPIEL * SATZ;
const BEISPIEL_TEXT = eur(BEISPIEL);
const BEISPIEL_ZAKAT_TEXT = eur(BEISPIEL_ZAKAT);

/** Aussagen, die fest im Text stehen und nur gelten, solange die Daten sie tragen (Test zakat.test.tsx). */
export const DATEN_AUSSAGEN = {
  /** „85 Gramm Gold oder 595 Gramm Silber“ steht aus den Daten im Text (B15) */
  gewichte: GOLD_GRAMM === 85 && SILBER_GRAMM === 595,
  /** Das Beispiel mit zehntausend Euro liegt über dem Gold-Nisab, sonst stimmt der Satz „Das liegt über dem Nisab“ nicht */
  beispielUeberNisab: BEISPIEL > nisabEuro("gold"),
  /** Silber liegt unter Gold (Tabelle, Antwortsatz) */
  silberUnterGold: nisabEuro("silber") < nisabEuro("gold"),
  /** Zakat ist ein Vierzigstel (B23) */
  vierzigstel: SATZ === 1 / 40,
};

/* ------------------------------------------------------------------ */
/* Titel, Meta                                                         */
/* ------------------------------------------------------------------ */

/** H1: Hauptwort „Zakat“ vorn, Jahr nur hier (05-system.md Regel 4, Muslim-Thema); titel.tsv Variante 1 ohne den gesperrten Zusatz (Regel 32). */
export const TITEL = "Zakat in 2026: was es ist, wer zahlt, wie viel und an wen";
/** Title-Tag nach Plan v3 (Z2, phase2-liste Zeile p2-zakat): „Zakat: wer zahlt, wie viel und an wen“, ohne Jahr, 37 Zeichen. */
export const TITLE_TAG = "Zakat: wer zahlt, wie viel und an wen";
export const META = "Zakat ist die dritte Säule des Islams. Du erfährst, wer sie zahlt, ab welchem Vermögen, wie viel es ist, an wen sie geht und wie du sie selbst berechnest.";

const H = {
  kurz: { id: "kurz-gesagt", text: "Kurz gesagt" },
  was: { id: "was-ist-zakat", text: "Was ist Zakat im Islam?" },
  wer: { id: "wer-zahlt-zakat", text: "Wer zahlt Zakat?" },
  nisab: { id: "ab-welchem-vermoegen", text: "Ab welchem Vermögen zahlst du Zakat?" },
  wieviel: { id: "wie-viel-zakat", text: "Wie viel Zakat muss man geben?" },
  berechnen: { id: "zakat-berechnen", text: "Wie berechne ich meine Zakat?" },
  aktien: { id: "zakat-auf-aktien", text: "Wie berechne ich Zakat auf Aktien und ETFs?" },
  wohin: { id: "zakat-spenden", text: "Zakat spenden in Deutschland: an wen geht sie?" },
  sadaqa: { id: "zakat-und-sadaqa", text: "Was ist der Unterschied zwischen Zakat und Sadaqa?" },
  fragen: { id: "haeufige-fragen", text: "Häufige Fragen zu Zakat" },
} as const;

const INHALT: InhaltEintrag[] = [
  { id: H.kurz.id, titel: H.kurz.text },
  { id: H.was.id, titel: H.was.text },
  { id: H.wer.id, titel: H.wer.text },
  { id: H.nisab.id, titel: H.nisab.text },
  { id: H.wieviel.id, titel: H.wieviel.text },
  { id: H.berechnen.id, titel: H.berechnen.text, tief: true },
  { id: H.aktien.id, titel: H.aktien.text },
  { id: H.wohin.id, titel: H.wohin.text },
  { id: H.sadaqa.id, titel: H.sadaqa.text },
  { id: H.fragen.id, titel: H.fragen.text },
];

/* ------------------------------------------------------------------ */
/* Fragen                                                              */
/* ------------------------------------------------------------------ */

export const FRAGEN: Frage[] = [
  {
    frage: "Was ist Zakat?",
    antwort: [`Die dritte Säule des Islams. Sie ist Pflicht auf Geld, Gold, Silber und Krypto, sobald ihr Wert ein Mondjahr über dem Nisab liegt.`],
  },
  {
    frage: "Wie viel Zakat muss ich zahlen?",
    antwort: [`${SATZ_TEXT}, also ein Vierzigstel. Bei ${BEISPIEL_TEXT} sind das ${BEISPIEL_ZAKAT_TEXT}.`],
  },
  {
    frage: "Ab welchem Vermögen zahle ich Zakat?",
    antwort: [
      `Ab dem Nisab: ${GOLD_GRAMM} Gramm Gold oder ${SILBER_GRAMM} Gramm Silber. In Euro hängt er am Goldpreis.`,
      `Nach den Preisen vom ${nisabDaten.stand} sind das rund ${GOLD} nach Gold und rund ${SILBER} nach Silber.`,
    ],
  },
  {
    frage: "Zählt mein Girokonto zur Zakat?",
    antwort: ["Ja. Du hast die Verfügung darüber und kannst jederzeit überweisen, bezahlen und abheben."],
  },
  {
    frage: "Zahle ich am Stichtag auch für Geld, das erst kurz da ist?",
    antwort: ["Ja. Dafür tadelt dich kein Gelehrter, zu spät zahlen tadeln alle."],
  },
  {
    frage: "Muss ich auf Krypto Zakat zahlen?",
    antwort: [`Ja. Ob Bitcoin eine Währung ist oder eine Handelsware, beides ist zakatpflichtig, mit ${SATZ_TEXT}.`],
  },
  {
    frage: "An wen gebe ich Zakat in Deutschland?",
    antwort: ["Gibt es keinen Staat, der sie organisiert, rät der Gelehrte zu den Armen und den Bedürftigen. Zakat, die nicht rechtmäßig ankommt, gilt als nicht gezahlt."],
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
    brotkrumenSchema({ rubrik: "Zakat", rubrikZiel: RECHNER, titel: TITEL, url: URL_VOLL, pfadName: "Blog" }),
    {
      "@type": "Person",
      "@id": `${SITE}/ueber-mich#elias`,
      name: "Elias El-Gendy",
      jobTitle: "Gründer von finanzmuslim",
      description: BIO,
      url: `${SITE}/ueber-mich`,
      image: `${SITE}/elias-el-gendy.webp`,
      worksFor: { "@id": `${SITE}/#organization` },
      knowsAbout: ["Zakat", "Nisab", "Islamic Finance", "Halal Investieren", "Depot"],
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
  titel: "Rechne deine Zakat aus",
  knopfText: "Ich möchte starten",
  ziel: RECHNER,
};

/** Grafik zum Rechenbeispiel (Entwurf, Bilder): ein Block mit dem Stichtagswert, davon ein schmaler Streifen als Zakat. Maße aus dem Satz, keine feste Zahl. */
const BeispielGrafik = () => {
  const breite = 520;
  const streifen = Math.max(8, Math.round(breite * SATZ));
  return (
    <figure data-vorlage="erklaerbild" className="my-8 max-w-[520px]">
      <svg
        role="img"
        aria-label={`Ein Block steht für ${BEISPIEL_TEXT}. Ein schmaler Streifen daran markiert ${SATZ_TEXT}, das sind ${BEISPIEL_ZAKAT_TEXT}.`}
        viewBox={`0 0 ${breite} 120`}
        className="h-auto w-full text-foreground"
      >
        <rect x="1" y="1" width={breite - 2} height="72" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="8 6" rx="4" />
        <rect x={breite - 1 - streifen} y="1" width={streifen} height="72" fill="currentColor" rx="3" />
        <text x="14" y="44" fontSize="22" fontWeight="700" fill="currentColor">
          {BEISPIEL_TEXT}
        </text>
        <text x={breite - 1} y="104" fontSize="18" fontWeight="700" textAnchor="end" fill="currentColor">
          {`${SATZ_TEXT.replace(" Prozent", " %")} von ${BEISPIEL_TEXT} = ${BEISPIEL_ZAKAT_TEXT}`}
        </text>
      </svg>
      <figcaption>Der schmale Streifen ist die Zakat.</figcaption>
    </figure>
  );
};

/* ------------------------------------------------------------------ */
/* Seite                                                               */
/* ------------------------------------------------------------------ */

const Zakat = () => (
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
          rubrik="Zakat"
          rubrikZiel={RECHNER}
        />
      }
      inhalt={<Base44Inhalt eintraege={INHALT} immerKleben />}
      rechts={<Base44AufrufRechts {...SCHLUSS} />}
      schluss={<Base44Schluss {...SCHLUSS} logos={[]} anbieter="Zakat Rechner" />}
      fuss={<p className="max-w-[760px] text-[13px] leading-relaxed text-muted-foreground">{RECHTSHINWEIS}</p>}
    >
      {/* Antwort zuerst: Hauptwort vorn, Nisab in Euro aus den Daten, 2,5 Prozent, unter 300 Zeichen (B1, B21, B23). */}
      <Fliesstext>
        <p data-antwort-zuerst="">
          Zakat ist die dritte Säule des Islams. Sie ist Pflicht, wenn dein Vermögen ein Mondjahr lang über dem Nisab bleibt, nach Gold derzeit ab {GOLD}. Dann gibst du {SATZ_TEXT}.
        </p>
        <p>
          Ob du über dem Nisab liegst, zeigt der <TL to={RECHNER}>{LINKTEXT.rechner}</TL>. Wenn du dein Geld danach anlegen willst, vergleichst du Depots im{" "}
          <TL to={DEPOT}>{ANKER_VERGLEICH[DEPOT]}</TL>.
        </p>
      </Fliesstext>

      <section>
        <H2 id={H.kurz.id}>{H.kurz.text}</H2>
        <Fliesstext>
          <ul>
            <li>Zakat ist die dritte Säule des Islams und eine Pflicht, die Allah gesetzt hat.</li>
            <li>Du zahlst auf Geld, Währungen, Gold und Silber. Krypto zählt auch.</li>
            <li>
              Die Grenze heißt Nisab: {GOLD_GRAMM} Gramm Gold oder {SILBER_GRAMM} Gramm Silber, nach Gold rund {GOLD}.
            </li>
            <li>Du zahlst, wenn dein Vermögen ein Mondjahr über dem Nisab bleibt.</li>
            <li>Es sind {SATZ_TEXT}, also ein Vierzigstel.</li>
          </ul>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.was.id}>{H.was.text}</H2>
        <Fliesstext>
          <p>Zakat ist die dritte Säule des Islams. Die Säulen sind Schahada, Gebet, Zakat, Fasten und Hajj.</p>
          <p>Die Zakat ist eine Säule so komplex wie das Gebet.</p>
          <p>Allah hat die Zakat zur Pflicht gemacht. Sie ist ein Recht von Allah und ein Recht der Empfänger.</p>
          <p>Wer sie vernachlässigt, verletzt deshalb gleich zwei Rechte.</p>
          <p>Wer die Zakat zurückhält, ist geizig gegenüber den Pflichten, die Allah einem auferlegt hat.</p>
          <p>Bei der Zakat geht es um mehr als Salam geben und zusammen beten. Du hilfst den Menschen wirklich.</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.wer.id}>{H.wer.text}</H2>
        <Fliesstext>
          <p>Zakat zahlt, wessen Finanzmittel eine bestimmte Grenze erreichen. Zu den Finanzmitteln zählen Geld, Währungen, Gold und Silber, und zwar ihr Gesamtwert.</p>
          <p>Krypto gehört dazu. Egal ob du Bitcoin als Währung oder als Handelsware siehst, beides ist zakatpflichtig.</p>
          <p>Mitgezählt wird, was dir ganz gehört. Dafür zählen zwei Dinge: Es gehört dir, und du kannst darüber verfügen.</p>
          <p>Dein Girokonto gehört dir, ist aber nicht in deinem Besitz. Du hast trotzdem die Verfügung darüber.</p>
          <p>Du kannst jederzeit überweisen, bezahlen und abheben. Darum zählt es mit.</p>
        </Fliesstext>
      </section>

      {/* Aufruf (aufruf_ziel N17): fetter Satz im ersten Drittel zum Zakat Rechner. Kein Partner, kein Depot-Block. */}
      <Base44SatzAufruf frage="Liegst du über dem Nisab? Trag Konto, Gold und Krypto ein." linkText="Zum Zakat Rechner" ziel={RECHNER} stelle="text-drittel" />

      <section>
        <H2 id={H.nisab.id}>{H.nisab.text}</H2>
        <Fliesstext>
          <p>
            Die Grenze heißt Nisab. Sie liegt bei 20 Dinar oder 200 Dirham, das sind {GOLD_GRAMM} Gramm Gold oder {SILBER_GRAMM} Gramm Silber.
          </p>
        </Fliesstext>
        <div className={TABELLE_KLASSE}>
          <RuhigeTabelle
            merkmalTitel="Maßstab"
            beschriftung={`Der Nisab nach Gold und nach Silber im Stand ${nisabDaten.stand}: Gewicht in Gramm und Wert in Euro`}
            spalten={["Gewicht", `In Euro (${nisabDaten.stand})`]}
            zeilen={[
              { schluessel: "gold", merkmal: "Gold", werte: [`${GOLD_GRAMM} Gramm`, `rund ${GOLD}`] },
              { schluessel: "silber", merkmal: "Silber", werte: [`${SILBER_GRAMM} Gramm`, `rund ${SILBER}`] },
            ]}
          />
        </div>
        <Fliesstext>
          <p>Einen festen Eurobetrag gibt es nicht, der Nisab hängt am Goldpreis.</p>
          <p>Bei der Wahl der Grenze gehen die Rechtsschulen auseinander. Nur die hanbalitische Schule richtet sich nach dem Silber-Nisab, die anderen drei nach dem Gold-Nisab.</p>
          <p>Für Silber spricht nach dieser Sicht, dass es besser für die Armen und Bedürftigen ist. Der Gelehrte, dem dieser Beitrag folgt, nimmt Gold.</p>
          <p>Gerechnet wird mit dem Reingehalt, also 24 Karat. Manche rechnen mit 22 Karat. Beide Seiten haben hier starke Argumente, der Gelehrte nimmt den Reingehalt.</p>
          <p>Der Tag, an dem du den Nisab erreichst, ist dein Stichtag. Notier ihn im islamischen Kalender, denn das islamische Jahr ist rund elf Tage kürzer.</p>
          <p>Vergeht ein Mondjahr über dem Nisab, ist die Zakat Pflicht.</p>
          <p>Als Grundregel gilt: Fällst du zwischendurch unter den Nisab, fängst du wieder bei null an.</p>
          <p>
            Die Sonderfälle stehen im Beitrag <TL to="/blog/nisab">{LINKTEXT.nisab}</TL>.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.wieviel.id}>{H.wieviel.text}</H2>
        <Fliesstext>
          <p>Die Zakat ist ein Vierzigstel, also {SATZ_TEXT}.</p>
          <p>
            Ein Beispiel: Du hast am Stichtag {BEISPIEL_TEXT} auf dem Konto und in Gold. Das liegt über dem Nisab, und ein Mondjahr ist um. Dann gibst du {BEISPIEL_ZAKAT_TEXT} Zakat.
          </p>
        </Fliesstext>
        <BeispielGrafik />
        <H3 id={H.berechnen.id}>{H.berechnen.text}</H3>
        <Fliesstext>
          <p>Du zählst am Stichtag alles zusammen und zahlst ein Mondjahr später die Zakat für alles.</p>
          <p>Heute rechnest du an einem Stichtag für alles, weil sich digital nicht mehr nachvollziehen lässt, von welchem Geld du was bezahlt hast.</p>
          <p>Auch Geld, das erst vor einem Monat kam, ist dabei.</p>
          <p>Zahlst du am Stichtag auch für Geld, das erst kurz da ist, tadelt dich kein Gelehrter dafür. Zu spät zahlen tadeln alle Gelehrten.</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.aktien.id}>{H.aktien.text}</H2>
        <Fliesstext>
          <p>
            Wie Aktien und ETFs in die Rechnung eingehen, erklärt der Beitrag <TL to="/blog/zakat-auf-aktien-etf-krypto">{LINKTEXT.aktien}</TL>.
          </p>
          <p>
            Zur Bereinigung von Aktienerträgen steht mehr unter <TL to="/blog/ertraege-reinigen">{LINKTEXT.bereinigung}</TL>. Wie du dein Depot aufbaust, steht unter{" "}
            <TL to="/blog/halal-investieren">{LINKTEXT.investieren}</TL>.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.wohin.id}>{H.wohin.text}</H2>
        <Fliesstext>
          <p>Der Koran nennt in Sure at-Tauba acht Gruppen, die Zakat empfangen können. Früher war die Zakat eine staatlich organisierte Angelegenheit.</p>
          <p>In Deutschland gibt es keinen Staat, der die Zakat organisiert. Für diesen Fall rät der Gelehrte: Bleib bei den Armen und den Bedürftigen.</p>
          <p>Achte darauf, dass deine Zakat wirklich rechtmäßig ankommt. Kommt sie nicht rechtmäßig an, gilt sie islamisch als nicht gezahlt.</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.sadaqa.id}>{H.sadaqa.text}</H2>
        <Fliesstext>
          <p>Die Zakat ist Pflicht, die Sadaqa ist freiwillig. Für die freiwillige Spende gibt es keine feste Vorgabe, wie viel du gibst.</p>
          <p>Beide reinigen. So wie die Zakat dich reinigt und deine Seele läutert, macht es die Sadaqa auch.</p>
          <p>Zinsgeld, das du weggibst, gilt nicht als Sadaqa, du gibst es einfach weg.</p>
          <p>
            Mehr dazu steht unter <TL to="/blog/spenden-im-islam">{LINKTEXT.spenden}</TL>.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.fragen.id}>{H.fragen.text}</H2>
        <FragenOffen fragen={FRAGEN} />
      </section>
    </Base44Seite>
  </main>
);

export default Zakat;
