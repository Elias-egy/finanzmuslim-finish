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
import { IlluNullsumme } from "@/components/illu";
import { quellenVon } from "@/data/beitragQuellen";
import { DepotBruecke } from "@/pages/blog/GiroBruecke";
import { DEPOT_TOP3_RECHTS, PLATZ_EINS_GRUND_DEPOT } from "@/pages/blog/aufrufEnde";

const QUELLEN_LISTE = quellenVon("maysir");

/**
 * /blog/maysir, Umbau in die Form „Wissensbeitrag und Erklärer“ (SEO107 Nacht, 06.12.2026, Bau-Helfer W5, Zeile L39 der Bauliste,
 * Blatt 05-system.md Abschnitt 3.4 und 4): Hauptwort „sportwetten haram“ (110 Suchen, KD 14) wortgleich vorn in Title, H1 und erstem Satz,
 * Nebenwörter „glücksspiel haram“ (20) und „ist lotto haram“ (20) als Frage-H2, Titel und Adresse passen zusammen („Maysir“ steht im Title und in der H1, die
 * Adresse /blog/maysir bleibt), drei Aufrufe (Top 3, Selbsttest, Platz 1 der Depots), Karte rechts, Schluss.
 * Religiöse Aussagen sind die der alten Fassung (git c9296714) in Wortlaut und Sache, mit Hourani-Quelle, wo es eine gibt (docs/blog/pruefer-seo106/maysir.txt.belege.md);
 * was im alten Text keine Quelle hatte (Lootboxen, Gewinnspiele ohne Einsatz), steht wie alt und ist in bau-w5.md unter „Für Elias“ gelistet (Nacharbeit nach P2c).
 */

const PFAD = "/blog/maysir";
const URL_VOLL = `${SITE}${PFAD}`;
const DEPOT = "/vergleich/depot";
const VEROEFFENTLICHT = { text: "16.08.2026", iso: "2026-08-16T09:00:00+02:00" };
const AKTUALISIERT = { text: "09.12.2026", iso: "2026-12-09T09:00:00+01:00" };
const RECHTSHINWEIS =
  "Der Betrag im Bild ist ein erfundenes Beispiel.";
const TABELLE_KLASSE =
  "[&_tbody_th]:font-medium [&_tbody_th]:text-[hsl(var(--blog-dunkel))] dark:[&_tbody_th]:text-foreground [&_figcaption]:mt-3 [&_figcaption]:text-[16px] [&_figcaption]:leading-6 [&_figcaption]:text-[hsl(var(--blog-text))]";

/* ------------------------------------------------------------------ */
/* Daten                                                               */
/* ------------------------------------------------------------------ */

const nr1 = topDrei()[0];
const NR_EINS = nr1.anbieter;
const NR_EINS_LOGO = { id: NR_EINS.id, name: NR_EINS.name, domain: NR_EINS.domain };

/** Aussagen, die fest im Text stehen und nur gelten, solange die Daten sie tragen (Test maysir.test.tsx). */
export const DATEN_AUSSAGEN = {
  /** Die Nr. 1 des Depot-Vergleichs hat Partnerlink (Block 3, Karte rechts, Schluss) */
  nrEinsMitLink: Boolean(NR_EINS.link),
  /** Der Antwortsatz und Block 3 nennen die Zahl der Depots im Vergleich */
  depotZahlDa: depotAnzahl > 0 && depotOhneZinsen > 0 && depotOhneZinsen <= depotAnzahl,
};

/* ------------------------------------------------------------------ */
/* Titel, Meta                                                         */
/* ------------------------------------------------------------------ */

/** H1: Hauptwort „Sportwetten haram?“ vorn (Bauliste L39), danach der Name der Adresse, „Maysir“, damit Titel und Adresse zusammenpassen. Das Hauptwort ist ohne Jahr gemessen, darum steht kein Jahr im Titel. */
export const TITEL = "Sportwetten haram? Was Maysir ist und was im Islam als Glücksspiel gilt";
/** Title-Tag, 51 Zeichen, beginnt mit dem Hauptwort. */
export const TITLE_TAG = "Sportwetten haram? Maysir: was als Glücksspiel gilt";
export const META = "Sportwetten haram? Maysir ist Glücksspiel: Einsatz, Zufall und der Gewinn des einen ist der Verlust des anderen. Neun Fälle und die Grenze zum Investieren.";

const H = {
  kurz: { id: "kurz-gesagt", text: "Kurz gesagt" },
  sportwetten: { id: "sind-sportwetten-haram", text: "Sind Sportwetten haram?" },
  was: { id: "was-ist-maysir", text: "Was ist Maysir?" },
  lotto: { id: "ist-lotto-haram", text: "Ist Lotto haram?" },
  gluecksspiel: { id: "ist-gluecksspiel-haram", text: "Ist Glücksspiel haram und warum?" },
  faelle: { id: "neun-faelle", text: "Welche neun Fälle zählen als Glücksspiel und welche nicht?" },
  sucht: { id: "sucht", text: "Warum ist die Sucht ein eigener Punkt?" },
  wette: { id: "investieren-oder-wetten", text: "Kann Investieren zur Wette werden?" },
  fragen: { id: "haeufige-fragen", text: "Häufige Fragen zu Maysir" },
} as const;

const INHALT: InhaltEintrag[] = [
  { id: H.kurz.id, titel: H.kurz.text },
  { id: H.sportwetten.id, titel: H.sportwetten.text },
  { id: H.was.id, titel: H.was.text },
  { id: H.lotto.id, titel: H.lotto.text },
  { id: H.gluecksspiel.id, titel: H.gluecksspiel.text },
  { id: H.faelle.id, titel: H.faelle.text },
  { id: H.sucht.id, titel: H.sucht.text },
  { id: H.wette.id, titel: H.wette.text },
  { id: H.fragen.id, titel: H.fragen.text },
];

/** Die neun Fälle des alten Beitrags, jeder mit seiner Quelle in der Begleitdatei. Lootboxen und Gewinnspiele stehen wie in der alten Fassung (ohne Hourani-Quelle, Für Elias). */
const FAELLE: { schluessel: string; fall: string; einordnung: string; warum: string }[] = [
  {
    schluessel: "lotto",
    fall: "Lotto, Sportwetten, Casino",
    einordnung: "Glücksspiel",
    warum: "Einsatz, Zufall und der Gewinn des einen ist der Verlust des anderen. Das ist der klare Fall. Darüber besteht Einigkeit.",
  },
  {
    schluessel: "lootbox",
    fall: "Lootboxen und Gewinnkisten in Spielen",
    einordnung: "Maysir",
    warum: "Echtes Geld für einen zufälligen Inhalt. Dieselbe Bauweise wie ein Spielautomat, nur mit Grafik. Dass es sich um ein Spiel handelt, ändert nichts am Vertrag.",
  },
  {
    schluessel: "forex",
    fall: "Forex und Daytrading",
    einordnung: "Glücksspiel",
    warum: "Forex ist nach einem Gelehrten ein Casino, in das du zum Wetten gehst. Eine Strategie ändert das nicht: Auch Poker spielt man strategisch.",
  },
  {
    schluessel: "cfd",
    fall: "Optionen, Futures und CFDs",
    einordnung: "Maysir",
    warum: "Ein Gelehrter nennt Optionen, Futures und CFDs haram, CFDs dazu eine Spekulation in einer Wette. Gewettet wird auf eine Kursbewegung, ohne dass jemand die Sache besitzt.",
  },
  {
    schluessel: "short",
    fall: "Wetten auf fallende Kurse",
    einordnung: "Glücksspiel",
    warum: "Wer darauf wettet, verdient daran, dass die eigentlichen Aktionäre verlieren. Ein Gelehrter nennt das einfach nur Glücksspiel.",
  },
  {
    schluessel: "meme",
    fall: "Meme-Coins",
    einordnung: "Maysir",
    warum: "Meme-Coins sind nach einem Gelehrten Spielspaß, auf den man setzt und wettet. Die einen gewinnen durch den Verlust der anderen.",
  },
  {
    schluessel: "aktien",
    fall: "Aktien kaufen",
    einordnung: "Nicht das Urteil des Glücksspiels",
    warum: "Ein Gelehrter sagt ausdrücklich, dass der Aktienkauf nicht das Urteil von Glücksspiel hat. Ob die Firma geprüft ist, ist eine eigene Frage.",
  },
  {
    schluessel: "gewinnspiel",
    fall: "Gewinnspiele ohne Einsatz",
    einordnung: "Kein Maysir",
    warum: "Wer nichts einsetzt, kann nichts verlieren. Ein Gewinnspiel, bei dem Teilnahme und Kauf getrennt sind, gilt verbreitet als unproblematisch. Sobald ein Kauf Bedingung ist, sieht es anders aus.",
  },
  {
    schluessel: "versicherung",
    fall: "Versicherungen",
    einordnung: "Kommt darauf an",
    warum: "Glücksspiel ist die höchste Form von Gharar. Das Geschäft der Versicherung nennt ein Gelehrter wirkliches Zocken. Bei Pflichtversicherungen kann man nach ihm ein Auge zudrücken.",
  },
];

/* ------------------------------------------------------------------ */
/* Fragen                                                              */
/* ------------------------------------------------------------------ */

export const FRAGEN: Frage[] = [
  {
    // SEO117 R4: Frage wortgleich aus Googles „Ähnliche Fragen“ (Funnel-Landkarte Abschnitt 4). Fundstelle: Hourani Ep. 01, 00:07:29 („Das sind alles Dinge, die der Islam
    // kategorisch ablehnt und verbietet, beziehungsweise zu einer der großen Sünden macht.“), Ep. 01 auch zu Spielotheken, Wetten und Lotterie als heutigen Formen.
    frage: "Dürfen Muslime Glücksspiele spielen?",
    antwort: [
      "Nein. Glücksspiel lehnt der Islam nach einem Gelehrten kategorisch ab und macht es zu einer der großen Sünden. Dazu zählen heute etwa Wetten und Lotto.",
    ],
  },
  {
    frage: "Was bedeutet Maysir?",
    antwort: [
      "Glücksspiel. Gemeint ist eine Transaktion, bei der eine Person auf Kosten der anderen einen Gewinn erzielt.",
      "Es wird ein Einsatz gegeben, der Zufall entscheidet, und eine Person geht komplett leer aus. Es entsteht dabei nichts, Geld wechselt nur die Seite.",
    ],
  },
  {
    // SEO118 R10 (D36, Plan trading-halal-pruefung.md Schritt 6): Frage im Maysir-Winkel statt „Ist Forex-Trading haram?“, das gehört /blog/ist-trading-haram.
    // Fundstelle wie die Tabellenzeile „Forex und Daytrading“: Hourani Ep. 17 00:15:37 (haram), 00:16:37 („das ist ein Casino, in das du reingehst, weil du wettest“).
    frage: "Gilt Forex als Glücksspiel?",
    antwort: [
      <>
        Nach einer Gelehrtenquelle ja: Forex ist ein Casino, in das du zum Wetten gehst, und damit haram. Alles zu Forex steht unter{" "}
        <TL to="/blog/ist-trading-haram">Ist Trading haram?</TL>
      </>,
    ],
  },
  {
    frage: "Ist Aktienhandel Glücksspiel?",
    antwort: [
      "Der Kauf von Anteilen an einer geprüften Firma ist kein Glücksspiel, weil du Miteigentümer wirst.",
      "Ein Gelehrter sagt ausdrücklich, dass der Aktienkauf nicht das Urteil von Glücksspiel hat. Sehr fragwürdig nennt er, wie manche Anleger sich dabei verhalten.",
    ],
  },
  {
    frage: "Sind Optionen, Futures und CFDs Maysir?",
    antwort: [
      <>
        Ein Gelehrter nennt Optionen, Futures und CFDs haram, CFDs dazu eine Spekulation in einer Wette. Mehr dazu unter{" "}
        <TL to="/blog/ist-trading-haram">Ist Trading haram?</TL>
      </>,
    ],
  },
  {
    frage: "Warum ist eine Wette auf fallende Kurse besonders kritisch?",
    antwort: [
      "Weil du daran verdienst, dass die eigentlichen Aktionäre alles verlieren. Ein Gelehrter nennt das einfach nur Glücksspiel.",
    ],
  },
  {
    frage: "Sind Lootboxen in Spielen haram?",
    antwort: [
      "Nach verbreiteter Auffassung fallen sie unter Maysir. Es wird echtes Geld für einen zufälligen Inhalt eingesetzt, das ist die Bauweise eines Glücksspiels.",
      "Dass es in einem Spiel stattfindet, ändert am Vertrag nichts.",
    ],
  },
  {
    frage: "Was ist der Unterschied zwischen Maysir und Gharar?",
    antwort: [
      <>
        Maysir ist das Glücksspiel selbst, Gharar die Unklarheit im Vertrag. Der Unterschied steht ausführlich unter <TL to="/blog/gharar">Was ist Gharar?</TL>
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
      knowsAbout: ["Maysir", "Glücksspiel im Islam", "Islamic Finance", "Halal Investieren", "Depot"],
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

const Maysir = () => (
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
          Viele Muslime wissen nicht, ob Lotto, Sportwetten oder ein Aktienkauf schon als Glücksspiel zählen. Hier siehst du, welche Fälle Maysir sind und welche nicht.
        </p>
        <p data-antwort-zuerst="">
          Sportwetten sind nach den Gelehrten haram: Wetten zählen als Glücksspiel, auf Arabisch Maysir, und der Islam lehnt es kategorisch ab. Wer lieber anlegt als wettet, vergleicht {depotAnzahl} Depots.
        </p>
        <p>
          Welche Fälle als Glücksspiel zählen, zeigt die Übersicht weiter unten. Wer Anteile kaufen statt wetten will, findet Depots unter <TL to={DEPOT}>{ANKER_VERGLEICH[DEPOT]}</TL>.
        </p>
      </Fliesstext>

      <section>
        <H2 id={H.kurz.id}>{H.kurz.text}</H2>
        <Fliesstext>
          <ul>
            <li>Maysir heißt Glücksspiel: Einsatz, Zufall und der Gewinn des einen ist der Verlust des anderen.</li>
            <li>Lotto, Sportwetten und Casino sind der klare Fall.</li>
            <li>Der Aktienkauf hat nicht das Urteil des Glücksspiels. Fragwürdig kann das Verhalten sein.</li>
            <li>Optionen, Futures und CFDs nennt ein Gelehrter haram, Forex und Wetten auf fallende Kurse Glücksspiel.</li>
            <li>Neben dem Vertrag ist die Sucht ein eigener Kritikpunkt.</li>
          </ul>
        </Fliesstext>
      </section>

      {/* Aufruf 1 (05-system Regel 15 a): Top 3 der Depots, führt zum Freebie. */}
      <Base44Aufruf erster form="top3" titel={`Meine Top 3 Halal-Depots aus ${depotAnzahl}`} knopfText="Zu meiner Top 3" ziel={TOP3_ZIEL} stelle="text-vorn" />

      <section>
        <H2 id={H.sportwetten.id}>{H.sportwetten.text}</H2>
        <Fliesstext>
          <p>Wetten zählen zum Glücksspiel, und das lehnt der Islam laut einem Gelehrten kategorisch ab. Der Islam macht es zu einer der großen Sünden.</p>
          <p>Zwei Dinge müssen zusammenkommen: ein Einsatz und ein Zufall, der über den Ausgang entscheidet. Manche Rechtsschulen verlangen zusätzlich eine Wettkampfform.</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.was.id}>{H.was.text}</H2>
        <Fliesstext>
          <p>Maysir ist das Wort des Korans für Glücksspiel. Fachlich ist es eine Transaktion, bei der eine Person auf Kosten der anderen einen Gewinn erzielt.</p>
          <figure data-vorlage="erklaerbild" className="my-8 max-w-[520px]">
            <IlluNullsumme />
            <figcaption className="mt-3 text-[16px] leading-6">Ein Topf, zwei Hände, und am Ende geht einer leer aus.</figcaption>
          </figure>
          <p>Das Grundmuster: Es wird ein Einsatz gegeben, und der Zufall entscheidet. Eine Person geht komplett leer aus, die andere gewinnt alles.</p>
          <p>Bei den Schafiiten gilt: Gibt es einen Einsatz und bekommt der Gewinner alles, zählt es dazu.</p>
          <p>
            Maysir und <TL to="/blog/gharar">Gharar</TL> treten oft zusammen auf. Gharar ist Unklarheit im Vertrag, Maysir ist der Wettcharakter. Glücksspiel ist die höchste Form von Gharar.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.lotto.id}>{H.lotto.text}</H2>
        <Fliesstext>
          <p>Ja, Lotto ist Glücksspiel. Lotterien zählen zusammen mit Spielotheken und Wetten zu den heutigen Formen davon.</p>
          <p>Die Merkmale von Glücksspiel stehen oben unter „Was ist Maysir?“.</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.gluecksspiel.id}>{H.gluecksspiel.text}</H2>
        <Fliesstext>
          <p>Der Islam lehnt Glücksspiel kategorisch ab und macht es zu einer der großen Sünden, sagen die Gelehrten.</p>
          <p>Beim Glücksspiel entsteht nichts. Geld wechselt nur die Seite, und der Zufall entscheidet, welche.</p>
          <p>Bei jedem erlaubten Geschäft können beide Seiten gewinnen, beim Glücksspiel nur eine.</p>
          <p>Dazu kommt der Suchtfaktor, den der Islam zusätzlich kritisiert.</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.faelle.id}>{H.faelle.text}</H2>
        <Fliesstext>
          <p>Die Frage kommt selten bei Lotto. Sie kommt bei Dingen, die harmlos aussehen. Hier stehen neun Fälle mit ihrer Einordnung.</p>
        </Fliesstext>
        <div className={TABELLE_KLASSE}>
          <RuhigeTabelle
            merkmalTitel="Fall"
            beschriftung="Neun Fälle, von Lotto bis Versicherung, mit Einordnung und Begründung"
            spalten={["Einordnung", "Warum"]}
            zeilen={FAELLE.map((f) => ({ schluessel: f.schluessel, merkmal: f.fall, werte: [f.einordnung, f.warum] }))}
          />
        </div>
        <Fliesstext>
          <p>
            Zu den Einzelfällen lies <TL to="/blog/ist-trading-haram">Ist Trading haram?</TL>, <TL to="/blog/sind-aktien-haram">Sind Aktien haram?</TL> und <TL to="/blog/sind-versicherungen-haram">Sind Versicherungen haram?</TL>
          </p>
        </Fliesstext>
      </section>

      {/* Aufruf 2 (Regel 15 b): Selbsttest, unter der Übersicht. */}
      <Base44Aufruf form="match" titel={selbsttestTitel("depot", depotAnzahl)} knopfText={SELBSTTEST_TEXT} ziel={MATCH_ZIEL} stelle="text-kurz" />

      <section>
        <H2 id={H.sucht.id}>{H.sucht.text}</H2>
        <Fliesstext>
          <p>Beim Glücksspiel wird nicht nur der Vertrag kritisiert, sondern auch das, was es mit Menschen macht.</p>
          <p>Ein Gelehrter sagt, man sieht Leute, die durch diese Sucht ihr komplettes Geld verloren haben. Manche verlieren dabei auch ihre Familie und ihren Verstand.</p>
          <p>Auch bei neuen Anlegern sieht er ein krasses Suchtverhalten, als ob sie ins Casino gehen.</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.wette.id}>{H.wette.text}</H2>
        <Fliesstext>
          <p>Der Aktienkauf bekommt nicht das Urteil des Glücksspiels. Es bleibt ein zulässiger Vertrag. Die Art und Weise, wie Menschen sich dabei verhalten, nennt ein Gelehrter sehr fragwürdig.</p>
          <p>Er beschreibt es so: Wer neu in Aktien geht, ist ständig am Handy, schaut auf Charts und versucht Analysen. Das ist wie so eine Art Glücksspiel.</p>
          <p>
            Bei Wetten auf fallende Kurse ist es anders. Er nennt sie einfach nur Glücksspiel. Mehr zu Anteilen an Firmen steht unter <TL to="/blog/sind-aktien-haram">Sind Aktien haram?</TL>
          </p>
        </Fliesstext>
      </section>

      {/* Brücke zum Depot (SEO118-09, Elias: bei fernen Themen vom Thema zum eigenen Depot, danach der Top-3-Block). Kein Name von Platz 1 im Text. Der Grund für Platz 1 steht im Schluss. */}
      <DepotBruecke>
        <p>Wer sein Geld vermehren will, ohne zu wetten, kauft echte Anteile an Firmen im Depot. Dabei zählen auch die Zinsen: Auf dem Guthaben im Depot können sie laufen.</p>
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

export default Maysir;
