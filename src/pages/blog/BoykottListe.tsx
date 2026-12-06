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
import {
  AUCH_GENANNT,
  BOYKOTT_PFAD,
  BOYKOTT_STAND,
  VERSTECKT,
  WARE,
  alleFirmen,
  artVon,
  bdsFirmen,
  bereiche,
  boykottQuellen,
  starkeFirmen,
  type BoykottFirma,
} from "@/data/boykottListe";

/**
 * /blog/boykott-liste, neue Seite im Muster Listen-Beitrag (Nacht SEO107, 06.12.2026, Bau-Helfer N3, Zeile N09 der Bauliste, Blatt 05-system.md Abschnitt 3.7).
 * Hauptwort „boykott liste“ (1.000 Suchen, KD 47) wortgleich vorn in Title-Tag, H1 und erstem Satz; Nebenwort „boykottliste“ (590) steht als H2 und im Text,
 * die Marken Coca-Cola, Zara und Amazon als Fragen im FAQ (nur die, die in den Daten stehen).
 * Grundlage ist allein, was das Repo schon trägt: src/data/boykottListe.ts (29 Firmen, BDS-Seite „What to boycott“ und vier Firmen mit eigener Quelle) mit den
 * Belegen in docs/freebies/boykott-liste.belege.md und den gesicherten Quellen in docs/freebies/quellen/. Keine eigene Einstufung, keine neue Marke, kein Satz ohne
 * Quelle, kein Aufruf zum Boykott. Jede Zeile der Tabelle nennt ihre Quelle mit Stand („laut …, Stand …“).
 * Der Aufruf führt zum bestehenden Boykott-Freebie (FREEBIE_ZIEL): fetter Satz im ersten Drittel, Karte rechts und Schluss. Das Freebie liegt unter einem versteckten
 * Pfad mit noindex (src/data/routen.ts); ob eine öffentliche Seite darauf zeigen soll, ist eine Haltungsfrage der Hauptsitzung (bau-n3.md). Zum Tauschen genügt diese Konstante.
 * Belege je Satz mit Halal-Wort: docs/blog/pruefer-seo106/boykott-liste.txt.belege.md.
 * Nacharbeit nach P3 (06.12.2026): Titel und H1 nennen nicht mehr „die BDS-Liste“, weil vier von 29 Firmen nicht auf der Seite „What to boycott“ stehen. Jede
 * Zeile nennt die Quelle, die sie trägt. Die Aussage „Boykott und haram sind zwei Fragen“ steht mit Zuschreibung an Elias El-Gendy (28.10.2026). Kein Satz zu
 * Zinsen eines Anbieters auf dieser Seite, deshalb kein „laut Anbieter“ nötig. Verweis zum Depot-Vergleich so gebaut, dass der Linktext allein steht (Regel 48).
 */

const PFAD = "/blog/boykott-liste";
const URL_VOLL = `${SITE}${PFAD}`;
const DEPOT = "/vergleich/depot";
/** Ziel des Aufrufs: das bestehende Boykott-Freebie (Auftrag N3). */
const FREEBIE_ZIEL = BOYKOTT_PFAD;
const VEROEFFENTLICHT = { text: "06.12.2026", iso: "2026-12-06T09:00:00+01:00" };
const AKTUALISIERT = { text: "06.12.2026", iso: "2026-12-06T09:00:00+01:00" };
const RECHTSHINWEIS =
  "Die Liste und die Gründe geben die genannten Quellen wieder, kein eigenes Urteil. Dieser Beitrag ruft nicht zum Boykott auf und gibt keine Anlageberatung.";
const TABELLE_KLASSE =
  "[&_tbody_th]:font-extrabold [&_tbody_th]:text-[hsl(var(--blog-dunkel))] dark:[&_tbody_th]:text-foreground [&_figcaption]:mt-3 [&_figcaption]:text-[16px] [&_figcaption]:leading-6 [&_figcaption]:text-[hsl(var(--blog-text))]";

/** Linktexte gleich dem Namen der Zielseite. */
export const LINKTEXT = {
  freebie: "Zur Boykott-Liste",
  depot: ANKER_VERGLEICH[DEPOT],
} as const;

/* ------------------------------------------------------------------ */
/* Daten                                                               */
/* ------------------------------------------------------------------ */

const firma = (name: string): BoykottFirma => {
  const f = alleFirmen.find((x) => x.name === name);
  if (!f) throw new Error(`Firma fehlt in boykottListe.ts: ${name}`);
  return f;
};

const anzahl = (gruppe: BoykottFirma["gruppe"]) => alleFirmen.filter((f) => f.gruppe === gruppe).length;
const ZIEL = anzahl("ziel");
const VON_UNTEN = anzahl("vonUnten");
const DRUCK = anzahl("druck");

const EINSTUFUNG = {
  boykott: "Boykott",
  untenGestuetzt: "Boykott von unten, von BDS unterstützt",
  meiden: "Meiden, wo es geht",
  stark: "Starker Befund",
} as const;
/** Fund 11 der Prüfung P3: Firmen im Boykott von unten tragen eine eigene Einstufung, BDS hat diesen Boykott nicht gestartet, sondern unterstützt ihn. */
const einstufung = (f: BoykottFirma) => (f.gruppe === "vonUnten" ? EINSTUFUNG.untenGestuetzt : EINSTUFUNG[artVon(f)]);
/** Die Quellen der Firmen außerhalb der BDS-Seite, je Quelle mit den Firmen (aus den Daten). */
const STARK_QUELLEN = [...new Set(starkeFirmen.map((f) => f.quelle))]
  .map((q) => `${q} (${starkeFirmen.filter((f) => f.quelle === q).map((f) => f.name).join(", ")})`)
  .join(" und ");

/** Quelle je Zeile: BDS-Seite mit Stand; die vier Firmen mit eigener Quelle nennen diese und ihren Stand aus `boykottQuellen`. */
const STAND_AUS_QUELLE = (suche: string): string => {
  const q = boykottQuellen.find((x) => x.titel.includes(suche));
  const m = q?.titel.match(/Stand (\d{2}\.\d{2}\.\d{4})/);
  return m ? `Stand ${m[1]}` : `abgerufen ${BOYKOTT_STAND}`;
};
export const quelleVon = (f: BoykottFirma): string => {
  if (f.gruppe === "stark") {
    const stand = STAND_AUS_QUELLE(f.name === "ExxonMobil" ? "Exxon Mobil" : f.name);
    return f.name === "Zara" ? `laut ${f.quelle}, Stand ${BOYKOTT_STAND}` : `laut ${f.quelle}, ${stand}`;
  }
  if (f.name === "McDonald's") return `laut BDS-Bewegung, Stand ${BOYKOTT_STAND}, und Al Jazeera, 05.04.2024`;
  return `laut BDS-Bewegung, Stand ${BOYKOTT_STAND}`;
};

/** Aussagen, die fest im Text stehen und nur gelten, solange die Daten sie tragen (Test boykottListe.test.tsx). */
export const DATEN_AUSSAGEN = {
  /** „in vier Bereichen“ */
  vierBereiche: bereiche.length === 4,
  /** „vier weitere“ mit eigener Quelle */
  vierStarke: starkeFirmen.length === 4,
  /** drei Stufen: Boykott, Meiden, Starker Befund */
  dreiStufen: new Set(alleFirmen.map(artVon)).size === 3,
  /** Die Zählung der BDS-Seite im Kopfkommentar der Daten: 13 Boykott-Ziel, 7 von unten, 5 Druck-Ziel */
  bdsZaehlung: ZIEL + VON_UNTEN + DRUCK === bdsFirmen.length,
  /** Die Firmen im Text (Coca-Cola, Zara, Amazon, Starbucks) stehen in den Daten */
  firmenDa: ["Coca-Cola", "Zara", "Amazon"].every((n) => alleFirmen.some((f) => f.name === n)) && AUCH_GENANNT.name === "Starbucks",
  /** Teva-Hinweis der Liste steht an der Firma */
  tevaHinweis: Boolean(firma("Teva").hinweis),
  /** Der Starbucks-Satz der Daten trägt Malaysia, Indonesien und den Rekordverlust, die Quelle Malay Mail steht in den Quellen */
  starbucks: AUCH_GENANNT.satz.includes("Malaysia und Indonesien") && AUCH_GENANNT.satz.includes("Rekordverlust") && boykottQuellen.some((q) => q.titel.includes("Malay Mail") && q.titel.includes("28.08.2025")),
};

/* ------------------------------------------------------------------ */
/* Titel, Meta                                                         */
/* ------------------------------------------------------------------ */

/** H1: Hauptwort „Boykott Liste“ vorn, Jahr nur hier (05-system.md Regel 4); Vorschlag der Bauliste (title_heute, Variante 1). */
export const TITEL = "Boykott Liste 2026: welche Marken BDS und andere Quellen nennen";
/** Title-Tag: ohne Jahr, unter 60 Zeichen. */
export const TITLE_TAG = "Boykott Liste: welche Marken BDS und andere Quellen nennen";
export const META = `Boykott Liste mit ${alleFirmen.length} Firmen und Marken aus dem Alltag: Grund und Quelle mit Stand in jeder Zeile, nach der Seite der BDS-Bewegung und weiteren Quellen.`;

const H = {
  kurz: { id: "kurz-gesagt", text: "Kurz gesagt" },
  was: { id: "was-ist-die-boykott-liste", text: "Was ist die Boykott Liste?" },
  marken: { id: "marken-auf-der-boykottliste", text: "Welche Marken stehen auf der Boykottliste?" },
  konzern: { id: "marken-hinter-firmen", text: "Welche Marken gehören zu einer Firma auf der Liste?" },
  starbucks: { id: "starbucks", text: "Steht Starbucks auf der Boykott Liste?" },
  haram: { id: "boykott-haram", text: "Ist Boykott dasselbe wie haram?" },
  aktuell: { id: "wie-aktuell", text: "Woher stammen die Angaben und wie aktuell sind sie?" },
  fragen: { id: "haeufige-fragen", text: "Häufige Fragen zur Boykott Liste" },
} as const;

const INHALT: InhaltEintrag[] = [
  { id: H.kurz.id, titel: H.kurz.text },
  { id: H.was.id, titel: H.was.text },
  { id: H.marken.id, titel: H.marken.text },
  ...bereiche.map((b) => ({ id: `bereich-${b.id}`, titel: b.titel, tief: true })),
  { id: H.konzern.id, titel: H.konzern.text },
  { id: H.starbucks.id, titel: H.starbucks.text },
  { id: H.haram.id, titel: H.haram.text },
  { id: H.aktuell.id, titel: H.aktuell.text },
  { id: H.fragen.id, titel: H.fragen.text },
];

/* ------------------------------------------------------------------ */
/* Fragen                                                              */
/* ------------------------------------------------------------------ */

const grundVon = (f: BoykottFirma) => `Mit der Einstufung „${einstufung(f)}“ ${quelleVon(f)}. ${f.grund}`;

export const FRAGEN: Frage[] = [
  {
    frage: "Was steht auf der Boykott Liste?",
    antwort: [`${alleFirmen.length} Firmen aus dem Alltag in ${bereiche.length} Bereichen: ${bereiche.map((b) => b.titel).join("; ")}. Stand ${BOYKOTT_STAND}.`],
  },
  {
    frage: "Wer legt fest, was auf der Liste steht?",
    antwort: [
      `${bdsFirmen.length} Firmen nennt die Seite „What to boycott“ der BDS-Bewegung.`,
      `${starkeFirmen.length} weitere stehen mit anderen Quellen auf der Liste und tragen die Einstufung „${EINSTUFUNG.stark}“: ${STARK_QUELLEN}.`,
    ],
  },
  { frage: "Steht Coca-Cola auf der Boykott Liste?", antwort: [`Ja. ${grundVon(firma("Coca-Cola"))}`] },
  { frage: "Steht Zara auf der Boykott Liste?", antwort: [`Ja. ${grundVon(firma("Zara"))}`] },
  { frage: "Steht Amazon auf der Boykott Liste?", antwort: [`Ja. ${grundVon(firma("Amazon"))}`] },
  {
    frage: "Steht Starbucks auf der Boykott Liste?",
    antwort: ["Nein, nicht auf der Seite der BDS-Bewegung. In Malaysia und Indonesien boykottieren ihn trotzdem viele."],
  },
  {
    frage: "Ist Boykott dasselbe wie haram?",
    antwort: [
      "Nach Elias El-Gendy, dem Gründer von finanzmuslim, sind Boykott und haram zwei verschiedene Fragen (Aussage vom 28.10.2026).",
      "Diese Liste urteilt über keine von beiden und gibt nur ihre Quellen wieder.",
    ],
  },
  {
    frage: "Wie aktuell ist die Boykott Liste?",
    antwort: [`Die Seite der BDS-Bewegung ist am ${BOYKOTT_STAND} neu gelesen. Jede Zeile nennt ihre Quelle mit Stand.`],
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
    brotkrumenSchema({ rubrik: "Boykott", rubrikZiel: "/blog", titel: TITEL, url: URL_VOLL, pfadName: "Blog" }),
    {
      "@type": "Person",
      "@id": `${SITE}/ueber-mich#elias`,
      name: "Elias El-Gendy",
      jobTitle: "Gründer von finanzmuslim",
      description: BIO,
      url: `${SITE}/ueber-mich`,
      image: `${SITE}/elias-el-gendy.webp`,
      worksFor: { "@id": `${SITE}/#organization` },
      knowsAbout: ["Boykott Liste", "BDS-Bewegung", "Islamic Finance", "Halal Investieren"],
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
  titel: "Die Boykott-Liste mit Logos und Alternativen",
  knopfText: "Zur Boykott-Liste",
  ziel: FREEBIE_ZIEL,
};

/* ------------------------------------------------------------------ */
/* Seite                                                               */
/* ------------------------------------------------------------------ */

const BoykottListe = () => (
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
          rubrik="Boykott"
          rubrikZiel="/blog"
        />
      }
      inhalt={<Base44Inhalt eintraege={INHALT} immerKleben />}
      rechts={<Base44AufrufRechts {...SCHLUSS} />}
      schluss={<Base44Schluss {...SCHLUSS} logos={[]} anbieter="Boykott-Liste" />}
      fuss={
        <div className="max-w-[760px] space-y-2 text-[13px] leading-relaxed text-muted-foreground">
          <p>{RECHTSHINWEIS}</p>
          <p>Quellen:</p>
          <ul className="space-y-1">
            {boykottQuellen.map((q) => (
              <li key={q.url}>
                <a href={q.url} className="underline underline-offset-2 hover:text-primary" rel="noopener noreferrer" target="_blank">
                  {q.titel}
                </a>
              </li>
            ))}
          </ul>
        </div>
      }
    >
      {/* Antwort zuerst: Hauptwort vorn, Zahl der Firmen, BDS-Bewegung als Name, unter 300 Zeichen. */}
      <Fliesstext>
        <p data-antwort-zuerst="">
          Boykott Liste: {alleFirmen.length} Firmen aus dem Alltag. {bdsFirmen.length} nennt die BDS-Bewegung auf ihrer Seite „What to boycott“, {starkeFirmen.length} weitere stehen mit anderen Quellen
          darauf (Stand {BOYKOTT_STAND}).
        </p>
        <p>
          Jede Zeile nennt Grund und Quelle mit Stand. Wer sein Geld anlegen will, findet diesen Vergleich: <TL to={DEPOT}>{LINKTEXT.depot}</TL>.
        </p>
      </Fliesstext>

      <section>
        <H2 id={H.kurz.id}>{H.kurz.text}</H2>
        <Fliesstext>
          <ul>
            <li>
              {alleFirmen.length} Firmen in {bereiche.length} Bereichen, Stand {BOYKOTT_STAND}.
            </li>
            <li>
              {bdsFirmen.length} stehen auf der Seite „What to boycott“ der BDS-Bewegung, {starkeFirmen.length} haben andere Quellen.
            </li>
            <li>Die Liste gibt ihre Quellen wieder und urteilt nicht selbst.</li>
            <li>Nach Elias El-Gendy sind Boykott und haram zwei verschiedene Fragen (28.10.2026).</li>
          </ul>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.was.id}>{H.was.text}</H2>
        <Fliesstext>
          <p>
            Die Boykott Liste führt Firmen auf, die im Alltag vorkommen. Grundlage ist die Seite „What to boycott“ der BDS-Bewegung, die zum Boykott dieser Firmen aufruft. Die Seite teilt in drei Stufen
            ein.
          </p>
          <p>
            {ZIEL} Firmen sind als Boykott-Ziel eingestuft, {VON_UNTEN} im unterstützten Boykott von unten und {DRUCK} als Druck-Ziel.
          </p>
          <p>
            Bei den Druck-Zielen ruft BDS zum Boykott auf, wenn es vernünftige Alternativen gibt. In der Tabelle heißen die Stufen „Boykott“, „{EINSTUFUNG.untenGestuetzt}“ und „Meiden, wo es geht“.
          </p>
          <p>Dazu kommen {starkeFirmen.length} Firmen mit der Einstufung „{EINSTUFUNG.stark}“. Sie stehen nicht auf der Seite „What to boycott“, aber andere Quellen nennen die Verwicklung.</p>
          <p>Diese Quellen sind: {STARK_QUELLEN}. Die Quelle steht in jeder Zeile.</p>
        </Fliesstext>
      </section>

      {/* Aufruf (aufruf_ziel N09, Auftrag N3): fetter Satz im ersten Drittel zum bestehenden Boykott-Freebie. Kein Partner, kein Depot-Block. */}
      <Base44SatzAufruf frage="Die ganze Liste mit Logos, Gründen und Alternativen gibt es auch als Freebie." linkText={LINKTEXT.freebie} ziel={FREEBIE_ZIEL} stelle="text-drittel" />

      <section>
        <H2 id={H.marken.id}>{H.marken.text}</H2>
        <Fliesstext>
          <p>Die Liste ist nach Bereichen geordnet, wie man die Marken im Alltag trifft. Jede Zeile nennt Einstufung, Grund und Quelle.</p>
        </Fliesstext>
        {bereiche.map((b) => (
          <div key={b.id}>
            <H3 id={`bereich-${b.id}`}>{b.titel}</H3>
            <div className={TABELLE_KLASSE}>
              <RuhigeTabelle
                kompakt
                merkmalTitel="Firma"
                beschriftung={`Boykott Liste, Bereich ${b.titel}: Firma, was man kennt, Einstufung, Grund und Quelle mit Stand`}
                spalten={["Was du kennst", "Einstufung", "Grund laut Quelle", "Quelle"]}
                zeilen={b.firmen.map((f) => ({
                  schluessel: f.name,
                  merkmal: f.name,
                  werte: [f.alltag, einstufung(f), f.grund, quelleVon(f)],
                }))}
              />
            </div>
            {b.firmen.some((f) => f.hinweis) && (
              <Fliesstext>
                <p>
                  {b.firmen
                    .filter((f) => f.hinweis)
                    .map((f) => `Zu ${f.name}: ${f.hinweis}`)
                    .join(" ")}
                </p>
              </Fliesstext>
            )}
          </div>
        ))}
        <Fliesstext>
          <p>
            Dazu nennt BDS eine Ware, keine Firma: {WARE.name}. {WARE.grund} Das steht auf der Seite „What to boycott“ der BDS-Bewegung, Stand {BOYKOTT_STAND}.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.konzern.id}>{H.konzern.text}</H2>
        <Fliesstext>
          <p>Manche Marken sieht man dem Konzern dahinter nicht an. Diese drei stehen in den Quellen der Liste.</p>
        </Fliesstext>
        <div className={TABELLE_KLASSE}>
          <RuhigeTabelle
            kompakt
            merkmalTitel="Marke"
            beschriftung="Marken, die zu einer Firma auf der Boykott Liste gehören, mit Quelle"
            spalten={["Gehört zu", "Quelle"]}
            zeilen={VERSTECKT.map((v) => ({
              schluessel: v.name,
              merkmal: v.name,
              werte: [
                v.konzern,
                v.name === "ratiopharm" ? "laut ratiopharm.de, abgerufen 28.10.2026" : `laut BDS-Bewegung, Stand ${BOYKOTT_STAND}`,
              ],
            }))}
          />
        </div>
      </section>

      <section>
        <H2 id={H.starbucks.id}>{H.starbucks.text}</H2>
        <Fliesstext>
          <p>Nein. Starbucks steht nicht auf der Seite der BDS-Bewegung. {AUCH_GENANNT.satz.replace("Steht nicht auf der BDS-Liste. ", "")}</p>
          <p>Das berichtet Malay Mail am 28.08.2025.</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.haram.id}>{H.haram.text}</H2>
        <Fliesstext>
          <p>Nach Elias El-Gendy, dem Gründer von finanzmuslim, sind Boykott und haram zwei verschiedene Fragen (Aussage vom 28.10.2026).</p>
          <p>Diese Liste urteilt über keine von beiden und gibt nur ihre Quellen wieder.</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.aktuell.id}>{H.aktuell.text}</H2>
        <Fliesstext>
          <p>
            Die Liste und die Gründe geben die Seite der BDS-Bewegung wieder. Sie ist am {BOYKOTT_STAND} neu gelesen, es stand unverändert dieselbe Liste darauf. Der Grund bei McDonald's stammt von Al Jazeera.
          </p>
          <p>
            Bei den Firmen mit der Einstufung „{EINSTUFUNG.stark}“ nennt die Zeile die Quelle und ihren Stand:{" "}
            {STARK_QUELLEN}. Die Links stehen unten auf der Seite.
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

export default BoykottListe;
