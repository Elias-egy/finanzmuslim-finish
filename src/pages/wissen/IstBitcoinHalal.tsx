import { useMemo, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowDown, ChevronDown } from "lucide-react";
import Seo from "@/components/Seo";
import eliasPortrait from "@/assets/elias-autor.webp";
import { PLATZ1 } from "@/lib/polster";
import { etfListe, etfsBei } from "@/data/halalEtfListe";
import {
  AnbieterKasten,
  AutorAufruf,
  BIO,
  Etikett,
  GoogleKasten,
  H2,
  INSTAGRAM,
  Karte,
  KartenReihe,
  KartenTabelle,
  Kernsatz,
  LINKEDIN,
  LINKEDIN_FIRMA,
  Marke,
  PROFILE,
  Seitenleiste,
  SITE,
  Text,
  TL,
  useAktiv,
  YOUTUBE,
} from "@/components/blog/bausteine";
import { ANKER_VERGLEICH } from "@/data/ankertexte";

/**
 * „Ist Bitcoin halal?“, neu gebaut in SEO93 (01.12.2026) im Aufbau von /blog/ist-leasing-haram (Skill seo-beitrag, Beitragskarte
 * fundament/research/quellen/SEO-GUIDE-Z2aCQ5YKaTU/beitraege/ist-bitcoin-halal.seo.json im Vault). Hauptwort „ist bitcoin halal“
 * (Ahrefs DE 20, 01.12.2026). Jede Halal-Aussage aus ~/hourani/positionen/krypto.md, forex-trading.md und zakat.md (ilmCast Ep. 17)
 * und der Sharia-Analyse des Shariyah Review Bureau (shariyah.net, gelesen 01.12.2026); auf der Seite ohne Gelehrtennamen.
 * Begleitdatei docs/blog/pruefer-seo93/ist-bitcoin-halal.txt.belege.md. Werbung nur Depot (Regelbuch seo-und-blog Nie:
 * „Keine Werbung für Krypto und Prüf-Apps“).
 */

const PFAD = "/blog/ist-bitcoin-halal";
const TITEL = "Ist Bitcoin halal? Der komplette Guide 2026";
/** Title-Tag mit „| finanzmuslim“ 58 Zeichen; H1 ist derselbe Titel. */
const SEO_TITEL = TITEL;
const META =
  "Ist Bitcoin halal? Für Bitcoin gibt es eine Sharia-Analyse, doch Gelehrte sind uneins. Was erlaubt ist, was wegfällt, Ether, Meme-Coins und dein erster Schritt.";
const VEROEFFENTLICHT = { text: "15.08.2026", iso: "2026-08-15T09:00:00+02:00" };
const AKTUALISIERT = { text: "01.12.2026", iso: "2026-12-01T09:00:00+01:00" };
const LESEZEIT = 6;
const RECHTSHINWEIS =
  "Dieser Beitrag ist keine Fatwa und keine Anlageberatung. Zu Bitcoin gibt es abweichende Auffassungen. Kryptowährungen schwanken stark, ein Totalverlust ist möglich.";

/** Knopf aller Aufrufe (E17: einzeilig „Halal anlegen“). */
const KNOPF = "Halal anlegen";

type Abschnitt = { id: string; titel: string; leiste?: boolean; kurz?: string };
const ABSCHNITTE: Abschnitt[] = [
  /** Überschrift der Karten-Reihe (bausteine KartenReihe, id kurzer-vergleich), darum nur im Inhaltsverzeichnis. */
  { id: "kurzer-vergleich", titel: "3 Arten von Krypto auf einen Blick", leiste: true, kurz: "3 Arten von Krypto" },
  { id: "das-wichtigste", titel: "Das Wichtigste", leiste: true },
  { id: "uebersicht", titel: "Ist Bitcoin haram? Die Übersicht", leiste: true, kurz: "Was geht, was nicht" },
  { id: "wer-sagt-was", titel: "Ist Krypto haram? Wer erlaubt, wer verbietet", leiste: true, kurz: "Wer erlaubt, wer verbietet" },
  { id: "waehrung-oder-ware", titel: "Ist Bitcoin eine Währung oder eine Ware?", leiste: true, kurz: "Währung oder Ware" },
  { id: "argumente", titel: "Ist Krypto halal? Welche Argumente zählen", leiste: true, kurz: "Welche Argumente zählen" },
  { id: "wenn-du-kaufst", titel: "Wenn du Bitcoin kaufen willst", leiste: true, kurz: "Wenn du kaufen willst" },
  { id: "haeufige-fragen", titel: "Häufige Fragen", leiste: true },
  { id: "naechster-schritt", titel: "Dein nächster Schritt: das passende Depot" },
];
const titelVon = (id: string) => ABSCHNITTE.find((a) => a.id === id)!.titel;
const LEISTE = ABSCHNITTE.filter((a) => a.leiste);
const Ueber = ({ id }: { id: string }) => <H2 id={id}>{titelVon(id)}</H2>;

/* ------------------------------------------------------------------ */
/* Daten                                                               */
/* ------------------------------------------------------------------ */

type Ton = "gruen" | "gelb" | "rot";

/** Drei Arten von Krypto (ilmCast Ep. 17, 00:49:31 bis 00:53:16), Etiketten nach C6. */
const ARTEN: { art: string; marke: string; ton: Ton; was: string; warum: string; ziel: string }[] = [
  {
    art: "Digitales Zentralbankgeld",
    marke: "klar erlaubt",
    ton: "gruen",
    was: "Ein digitaler Euro oder Dollar, ausgegeben von einer Zentralbank",
    warum: "Der Staat steht für den Wert, also gelten die Regeln für Geld.",
    ziel: "waehrung-oder-ware",
  },
  {
    art: "Bitcoin und Ether",
    marke: "je nach Gelehrtem",
    ton: "gelb",
    was: "Die großen, bekannten Coins mit hohem Marktwert",
    warum: "Eine Sharia-Analyse findet keinen Einwand, Gremien sind trotzdem uneins.",
    ziel: "wer-sagt-was",
  },
  {
    art: "Meme-Coins",
    marke: "fällt weg",
    ton: "rot",
    was: "Coins ohne Projekt dahinter, oft aus Spaß gestartet",
    warum: "Eine Wette auf die Nachfrage. Der eine gewinnt, was der andere verliert.",
    ziel: "uebersicht",
  },
];

/** Was du mit Bitcoin machst. Einordnung je Zeile aus der Begleitdatei (ilmCast Ep. 17). */
const TUN: { tun: string; marke: string; ton: Ton; warum: string }[] = [
  {
    tun: "Bitcoin kaufen und behalten",
    marke: "je nach Gelehrtem",
    ton: "gelb",
    warum: "Es gibt Gelehrte, die es erlauben, und Gremien, die es verbieten.",
  },
  {
    tun: "Mit Hebel handeln",
    marke: "fällt weg",
    ton: "rot",
    warum: "Der Hebel ist ein Darlehen vom Broker. Die Gelehrten sind sich einig, dass er haram ist.",
  },
  {
    tun: "CFDs auf den Bitcoin-Kurs",
    marke: "fällt weg",
    ton: "rot",
    warum: "Ein CFD ist eine Wette auf den Kurs, ein Coin gehört dir dabei nie.",
  },
  {
    tun: "Meme-Coins kaufen",
    marke: "fällt weg",
    ton: "rot",
    warum: "Kein Projekt dahinter, nur die Hoffnung, dass nach dir jemand mehr zahlt.",
  },
];

const DREIER = [
  { name: "Traders Place", logo: "/bilder/blog/halal-etf/logos/traders-place-wortmarke.svg", out: "/out/traders-place" },
  { name: "Smartbroker+", logo: "/bilder/blog/halal-etf/logos/smartbroker.webp", out: "/out/smartbroker" },
  { name: "Scalable Capital", logo: "/bilder/blog/halal-etf/logos/scalable.webp", out: "/out/scalable" },
];
// Wie /blog/ist-leasing-haram: Sparplan auf Platz 1 aus sparplanBei der Liste, Traders Place nach Elias' eigenem Depot (SEO31).
const sparplanPlatz1 = (name: string) => name === "Traders Place" || PLATZ1.sparplanBei.some((s) => s.startsWith(name.split(" ")[0]));
const ANBIETER = DREIER.map((d) => ({
  ...d,
  zeilen: [
    sparplanPlatz1(d.name) ? `Sparplan auf ${PLATZ1.name}` : `Sparplan auf ${PLATZ1.name} noch nicht nachgesehen`,
    `Halal ETFs aus unserer Liste: ${etfsBei(d.name)} von ${etfListe.length}`,
    d.name === "Smartbroker+" ? "Zinsen nur auf eigenem Zinskonto" : "Zinsen aufs Guthaben: 0 %",
  ],
}));

const WICHTIGSTES: { lead: string; text: ReactNode }[] = [
  { lead: "Für Bitcoin gibt es eine Sharia-Analyse.", text: "Ein Prüfbüro aus Bahrain hat nichts gefunden, was gegen die Scharia spricht." },
  { lead: "Die Gelehrten sind trotzdem uneins.", text: "Manche erlauben Bitcoin, einige Fatwa-Räte verbieten es." },
  { lead: "Die Schwankung ist kein Grund.", text: "Etwas Erlaubtes kann genauso schwanken wie etwas Verbotenes." },
  { lead: "Hebel und Meme-Coins fallen weg.", text: "Den Hebel sehen alle Gelehrten als haram, Meme-Coins gelten als Wette." },
  { lead: "Erst das Depot, dann Krypto.", text: "Krypto schwankt am stärksten. Fang mit einem Sparplan an und misch Bitcoin höchstens dazu." },
];

const FRAGEN: { frage: string; antwort: string }[] = [
  {
    frage: "Ist Bitcoin halal oder haram?",
    antwort:
      "Beides wird vertreten. Eine Sharia-Analyse aus Bahrain findet keinen Einwand gegen Bitcoin, einige Fatwa-Räte verbieten es. Andere Gelehrte zählen es zu den zweifelhaften Dingen, solange kein großes Gremium entschieden hat.",
  },
  {
    frage: "Ist Krypto verboten?",
    antwort:
      "Nicht überall. Fatwa-Räte in einigen Ländern, etwa in Ägypten und der Türkei, haben Krypto verboten. Das große internationale Fiqh-Gremium hat sich noch nicht geäußert.",
  },
  {
    frage: "Ist Ethereum halal?",
    antwort:
      "Ether steht in derselben Gruppe wie Bitcoin. Dasselbe Prüfbüro aus Bahrain hat auch Ethereum geprüft und keinen Einwand gefunden, die Gelehrten sind sich aber genauso uneins.",
  },
  {
    frage: "Sind Meme-Coins halal?",
    antwort:
      "Nein. Hinter ihnen steht kein Projekt, der Preis hängt nur daran, ob nach dir noch jemand kauft. Die Gelehrten sehen das als Wette und damit als haram.",
  },
  {
    frage: "Ist Bitcoin eine Aktie?",
    antwort:
      "Nein. Mit einer Aktie kaufst du einen Teil einer Firma, hinter Bitcoin steht keine Firma. Wann Aktien halal sind, steht im Beitrag Sind Aktien haram.",
  },
  {
    frage: "Muss ich auf Bitcoin Zakat zahlen?",
    antwort:
      "Ja. Krypto zählt zur Zakat, mit 2,5 Prozent, egal ob man Bitcoin als Währung oder als Ware sieht. Fällig wird sie, wenn dein Vermögen ein volles Mondjahr über dem Nisab liegt.",
  },
];

const PASST_DAZU: { to: string; name: string; text: string }[] = [
  { to: "/halal-anlagen/bitcoin", name: "Bitcoin in der Anlagen-Datenbank", text: "Kurs und Sharia-Analyse auf einen Blick." },
  { to: "/blog/maysir", name: "Glücksspiel (Maysir)", text: "Warum Hebel und Wetten wegfallen." },
  { to: "/blog/sind-aktien-haram", name: "Sind Aktien haram?", text: "Der Weg, mit dem die meisten anfangen." },
  { to: "/zakat-rechner", name: "Zakat-Rechner", text: "Mit eigenem Feld für Krypto." },
];

/* ------------------------------------------------------------------ */
/* Schema                                                              */
/* ------------------------------------------------------------------ */

const graph = () => {
  const url = `${SITE}${PFAD}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${url}#beitrag`,
        headline: TITEL,
        description: META,
        mainEntityOfPage: url,
        url,
        author: { "@id": `${SITE}/ueber-mich#elias` },
        publisher: { "@id": `${SITE}/#organization` },
        isPartOf: { "@type": "Blog", "@id": `${SITE}/blog#blog`, name: "finanzmuslim Blog", url: `${SITE}/blog` },
        datePublished: VEROEFFENTLICHT.iso,
        dateModified: AKTUALISIERT.iso,
        inLanguage: "de-DE",
        image: `${SITE}/og/blog--ist-bitcoin-halal.jpg`,
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#fragen`,
        mainEntity: FRAGEN.map((f) => ({ "@type": "Question", name: f.frage, acceptedAnswer: { "@type": "Answer", text: f.antwort } })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Start", item: SITE },
          { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE}/blog` },
          { "@type": "ListItem", position: 3, name: TITEL, item: url },
        ],
      },
      {
        "@type": "Person",
        "@id": `${SITE}/ueber-mich#elias`,
        name: "Elias El-Gendy",
        jobTitle: "Gründer von finanzmuslim",
        description: BIO,
        url: `${SITE}/ueber-mich`,
        image: `${SITE}/elias-el-gendy.webp`,
        worksFor: { "@id": `${SITE}/#organization` },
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
  };
};

/* ------------------------------------------------------------------ */
/* Seite                                                               */
/* ------------------------------------------------------------------ */

const Fett = ({ children }: { children: ReactNode }) => <strong className="font-semibold text-foreground">{children}</strong>;

const IstBitcoinHalal = () => {
  const [offen, setOffen] = useState(false);
  const ids = useMemo(() => LEISTE.map((a) => a.id), []);
  const aktiv = useAktiv(ids);

  const inhalt = (
    <ol>
      {LEISTE.map((a) => (
        <li key={a.id}>
          <a
            href={`#${a.id}`}
            aria-current={aktiv === a.id ? "location" : undefined}
            className={`block border-l-2 py-[7px] pl-3 text-[15px] leading-snug transition-colors hover:text-primary ${
              aktiv === a.id ? "border-primary font-semibold text-primary" : "border-border text-foreground/70"
            }`}
          >
            {a.kurz ?? a.titel}
          </a>
        </li>
      ))}
    </ol>
  );

  return (
    <main className="bg-background">
      <Seo title={`${SEO_TITEL} | finanzmuslim`} description={META} path={PFAD} jsonLd={graph()} />
      <div className="container py-8 md:py-12">
        <div className="mx-auto max-w-[720px] xl:grid xl:max-w-[1048px] xl:grid-cols-[280px_minmax(0,720px)] xl:gap-12">
          <Seitenleiste
            inhalt={inhalt}
            etikett="Erst das Fundament"
            titel="Erst ein Depot, dann Krypto?"
            text="Ein Sparplan im Depot ist das Fundament. Im Vergleich siehst du, welches Depot keine Zinsen aufs Guthaben zahlt."
            ziel="/vergleich/depot"
            knopf={KNOPF}
          />

          <div className="min-w-0">
            <nav aria-label="Brotkrumen" className="flex flex-wrap items-center gap-2 font-mono text-[12px] uppercase tracking-[0.12em] text-muted-foreground">
              <Link to="/blog" className="text-primary hover:underline">
                Blog
              </Link>
              <span aria-hidden>/</span>
              <span>Ist Bitcoin halal?</span>
            </nav>

            <article className="mt-6">
              <h1 className="font-titel mt-2 text-[32px] leading-[1.1] text-foreground md:text-[42px]">{TITEL}</h1>
              <p className="mt-4 max-w-[600px] text-[18px] leading-[1.5] text-foreground/75">
                Was erlaubt ist, was sicher wegfällt und womit du besser anfängst.
              </p>
              <div data-vorlage="autorzeile" className="mt-6 flex items-start justify-between gap-4 border-b border-border pb-6">
                <div className="flex gap-3">
                  <img src={eliasPortrait} alt="Elias El-Gendy" width={48} height={48} className="h-12 w-12 shrink-0 object-cover" />
                  <div className="leading-snug">
                    <a href={LINKEDIN} rel="author noopener noreferrer" target="_blank" className="text-[15px] font-semibold text-foreground underline underline-offset-[3px] hover:text-primary">
                      Elias El-Gendy
                    </a>
                    <p className="mt-0.5 font-mono text-[12px] text-muted-foreground">{LESEZEIT} Min. Lesezeit</p>
                    <p className="mt-2 text-[14px] text-foreground/75">Gründer von finanzmuslim</p>
                  </div>
                </div>
                <div className="text-right font-mono text-[12px] leading-relaxed text-muted-foreground">
                  <p className="uppercase tracking-[0.12em]">Veröffentlicht</p>
                  <time dateTime={VEROEFFENTLICHT.iso}>{VEROEFFENTLICHT.text}</time>
                  <p className="mt-1.5 uppercase tracking-[0.12em]">Aktualisiert</p>
                  <time dateTime={AKTUALISIERT.iso}>{AKTUALISIERT.text}</time>
                </div>
              </div>

              {/* Kurzvergleich direkt nach der Autorzeile wie frontal (Tor S-REIHENFOLGE-KOPF, Skill seo-beitrag Schritt 10). */}
              <div className="mt-8">
                <KartenReihe etikett="Kurzer Vergleich" titel="3 Arten von Krypto auf einen Blick" anzahl={ARTEN.length}>
                  {ARTEN.map((a, i) => (
                    <Karte key={a.art} nummer={i + 1} kopf={a.art} erste={i === 0}>
                      <Marke ton={a.ton}>{a.marke}</Marke>
                      <Etikett className="mt-4">Was es ist</Etikett>
                      <p className="mt-1 text-[15px] leading-snug text-foreground">{a.was}</p>
                      <Etikett className="mt-3">Warum</Etikett>
                      <p className="mt-1 text-[15px] font-semibold leading-snug text-foreground">{a.warum}</p>
                      <a
                        href={`#${a.ziel}`}
                        className="mb-4 mt-5 flex min-h-[44px] items-center justify-center gap-1.5 border border-border bg-muted/60 py-2.5 font-mono text-[12px] uppercase tracking-[0.12em] text-foreground transition-colors hover:border-foreground sm:mt-auto"
                      >
                        Zum Abschnitt
                        <ArrowDown className="h-3.5 w-3.5" aria-hidden />
                      </a>
                    </Karte>
                  ))}
                </KartenReihe>
              </div>

              <nav aria-label="Auf dieser Seite" className="mt-7 border-y border-border xl:hidden">
                <button
                  type="button"
                  onClick={() => setOffen((v) => !v)}
                  aria-expanded={offen}
                  className="flex min-h-[48px] w-full items-center justify-between font-mono text-[12px] uppercase tracking-[0.14em] text-foreground"
                >
                  Auf dieser Seite
                  <ChevronDown className={`h-4 w-4 transition-transform ${offen ? "rotate-180" : ""}`} aria-hidden />
                </button>
                {offen && <div className="pb-3">{inhalt}</div>}
              </nav>

              {/* Einstieg als kleine Szene wie frontal, die Antwort in den ersten 100 Wörtern */}
              <div className="mt-8">
                <Text>
                  <p>
                    Dein Kumpel zeigt dir am Handy, was aus seinen 500 € in Bitcoin geworden ist. Du überlegst, ob du mitmachst. Aber darfst du das als
                    Muslim überhaupt?
                  </p>
                  <p>
                    Ist Bitcoin halal? Für Bitcoin gibt es eine Sharia-Analyse ohne Einwand, die Gelehrten sind sich trotzdem uneins. Sicher wegfallen der
                    Hebel und Meme-Coins.
                  </p>
                </Text>

                <section className="mt-10 border-l-2 border-primary bg-muted px-5 py-6 md:px-8 md:py-7">
                  <Ueber id="das-wichtigste" />
                  <ul className="mt-5 space-y-3.5 text-[16px] leading-[1.6] text-foreground/75">
                    {WICHTIGSTES.map((w) => (
                      <li key={w.lead} className="flex gap-3">
                        <span className="mt-[10px] h-1.5 w-1.5 shrink-0 bg-primary" aria-hidden />
                        <span>
                          <Fett>{w.lead}</Fett> {w.text}
                        </span>
                      </li>
                    ))}
                  </ul>
                </section>

                <section className="mt-14">
                  <Ueber id="uebersicht" />
                  <Text>
                    <p>Bei Bitcoin zählt, was du damit machst. Beim Kaufen sind die Gelehrten uneins, einiges andere fällt sicher weg.</p>
                  </Text>
                  <KartenTabelle
                    kopf={["Was du machst", "Einordnung", "Warum"]}
                    zeilen={TUN.map((t) => ({
                      schluessel: t.tun,
                      werte: [t.tun, <Marke ton={t.ton}>{t.marke}</Marke>, t.warum],
                    }))}
                  />
                  <Kernsatz>Ob Bitcoin erlaubt ist, ist offen. Dass Hebel und Wetten wegfallen, ist es nicht.</Kernsatz>
                </section>

                {/* Google-Kasten nach der ersten Tabelle wie /blog/ist-leasing-haram (SEO89). */}
                <GoogleKasten />

                <AnbieterKasten titel="Depots für dein Fundament" anbieter={ANBIETER} />

                <section className="mt-14">
                  <Ueber id="wer-sagt-was" />
                  <Text>
                    <p>
                      <Fett>Dafür:</Fett> Das Shariyah Review Bureau aus Bahrain hat Bitcoin geprüft und nichts gefunden, was gegen die Scharia spricht. Das Büro
                      nennt es selbst eine vorläufige Analyse, keine Fatwa. Es gibt auch Gelehrte und ein Gremium, die Bitcoin erlauben.
                    </p>
                    <p>
                      <Fett>Dagegen:</Fett> Fatwa-Räte in einigen Ländern, etwa in Ägypten und der Türkei, haben Krypto verboten. Andere Gelehrte zählen
                      Bitcoin zu den zweifelhaften Dingen und raten ab, solange kein großes Gremium entschieden hat.
                    </p>
                    <p>
                      Das große internationale Fiqh-Gremium hat sich noch nicht geäußert. Darum gibt es heute keine Antwort, die für alle gilt.
                    </p>
                  </Text>
                </section>

                <section className="mt-14">
                  <Ueber id="waehrung-oder-ware" />
                  <Text>
                    <p>An dieser Frage hängt fast alles. Die Gelehrten antworten verschieden.</p>
                    <p>
                      <Fett>Eher eine Währung.</Fett> Ein großer Gelehrter tendiert dazu, dass Bitcoin einer Währung am nächsten ist. Nur hat es kaum ein Land
                      als Geld anerkannt.
                    </p>
                    <p>
                      <Fett>Eher eine Ware.</Fett> Andere große Gelehrte sehen Bitcoin als virtuelle Handelsware, also als etwas, das man kaufen und verkaufen
                      kann.
                    </p>
                    <p>
                      Klar ist der Fall beim digitalen Zentralbankgeld. Gibt eine Zentralbank einen digitalen Euro aus, steht der Staat für den Wert. Dann ist es
                      Geld wie jedes andere und es gelten dieselben Regeln.
                    </p>
                  </Text>
                </section>

                <section className="mt-14">
                  <Ueber id="argumente" />
                  <Text>
                    <p>Drei Argumente hörst du oft. Zwei davon tragen nicht.</p>
                    <p>
                      <Fett>Die Schwankung.</Fett> Bitcoin schwankt heftig, das stimmt. Das macht es nicht haram, denn etwas Erlaubtes kann genauso
                      schwanken wie etwas Verbotenes.
                    </p>
                    <p>
                      <Fett>Keine Deckung, kein Staat.</Fett> Auch Papiergeld ist nicht durch einen echten Wert gedeckt. Gegen Bitcoin als Ware ist das kein
                      starkes Argument.
                    </p>
                    <p>
                      <Fett>Wohin es führt.</Fett> Das ist der Einwand mit Gewicht. Die Sorge: Gilt Bitcoin als erlaubt, greifen viele bald zu jeder Krypto bis
                      zu den Meme-Coins. Wer fragt, ob Krypto investieren haram ist, sollte diesen Punkt kennen.
                    </p>
                  </Text>
                </section>

                <AutorAufruf
                  bild={eliasPortrait}
                  etikett="In die Praxis"
                  titel="Erst das Fundament, dann die Beimischung"
                  text="Bevor du über Bitcoin nachdenkst, steht bei den meisten noch kein Depot. Ein Sparplan ist der ruhige Anfang. Im Vergleich siehst du, welches Depot dafür passt und keine Zinsen aufs Guthaben zahlt."
                  ziel="/vergleich/depot"
                  knopf={KNOPF}
                />

                <section className="mt-14">
                  <Ueber id="wenn-du-kaufst" />
                  <Text>
                    <p>
                      <Fett>Kauf echte Coins.</Fett> Bei einem CFD wettest du nur auf den Kurs, ein Coin gehört dir nie.
                    </p>
                    <p>
                      <Fett>Lass den Hebel weg.</Fett> Er ist ein Darlehen vom Broker und damit raus, egal wie Bitcoin selbst eingeordnet wird.
                    </p>
                    <p>
                      <Fett>Nur Geld, das du lange nicht brauchst.</Fett> Krypto schwankt am stärksten. Steht dein Depot noch nicht, fang dort an.
                    </p>
                    <p>
                      Kurs und Sharia-Analyse findest du unter <TL to="/halal-anlagen/bitcoin">Bitcoin in der Anlagen-Datenbank</TL>.
                    </p>
                  </Text>
                </section>

                <section className="mt-12">
                  <Ueber id="haeufige-fragen" />
                  <div className="mt-4 max-w-[664px] border-b border-border">
                    {FRAGEN.map((f, i) => (
                      <details key={f.frage} open={i === 0} className="group border-t border-border">
                        <summary className="flex min-h-[48px] cursor-pointer list-none items-start justify-between gap-4 py-4 [&::-webkit-details-marker]:hidden">
                          <h3 className="text-[18px] font-semibold leading-snug text-foreground">{f.frage}</h3>
                          <ChevronDown className="mt-1 h-4 w-4 shrink-0 text-foreground transition-transform group-open:rotate-180" aria-hidden />
                        </summary>
                        <p className="pb-5 text-[17px] leading-[1.65] text-foreground/75">{f.antwort}</p>
                      </details>
                    ))}
                  </div>
                </section>

                <section className="mt-12">
                  <Ueber id="naechster-schritt" />
                  <Text>
                    <p>
                      Leg zuerst einen Sparplan im Depot an. Welches Depot das kann und keine Zinsen aufs Guthaben zahlt, siehst du unter{" "}
                      <TL to="/vergleich/depot">{ANKER_VERGLEICH["/vergleich/depot"]}</TL>.
                    </p>
                  </Text>
                </section>

                <AnbieterKasten titel="Depots für dein Fundament" anbieter={ANBIETER} />

                <aside className="mt-12 border border-border p-5 md:p-6" aria-labelledby="ueber-den-autor">
                  <Etikett>
                    <span id="ueber-den-autor">Über den Autor</span>
                  </Etikett>
                  <div className="mt-3 flex flex-col gap-4 sm:flex-row">
                    <img src={eliasPortrait} alt="Elias El-Gendy" width={72} height={72} loading="lazy" className="h-[72px] w-[72px] shrink-0 object-cover" />
                    <div>
                      <p className="text-[17px] font-semibold text-foreground">
                        <Link to="/ueber-mich" className="hover:text-primary">
                          Elias El-Gendy
                        </Link>
                      </p>
                      <p className="mt-1 text-[15px] leading-relaxed text-foreground/75">{BIO}</p>
                      <p className="mt-1 flex flex-wrap gap-x-5 text-[15px] [&>a]:inline-flex [&>a]:min-h-[44px] [&>a]:items-center">
                        <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="font-medium text-primary hover:underline">
                          LinkedIn
                        </a>
                        <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" className="font-medium text-primary hover:underline">
                          Instagram
                        </a>
                        <a href={YOUTUBE} target="_blank" rel="noopener noreferrer" className="font-medium text-primary hover:underline">
                          YouTube
                        </a>
                      </p>
                    </div>
                  </div>
                </aside>

                <aside className="mt-10" aria-labelledby="passt-dazu">
                  <p id="passt-dazu" className="font-titel text-[22px] text-foreground">
                    Passt dazu
                  </p>
                  <ul className="mt-3 grid gap-3 sm:grid-cols-2">
                    {PASST_DAZU.map((p) => (
                      <li key={p.to}>
                        <Link to={p.to} className="block h-full border border-border p-4 transition-colors hover:border-primary">
                          <span className="block text-[16px] font-semibold text-foreground">{p.name}</span>
                          <span className="mt-1 block text-[14px] text-muted-foreground">{p.text}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </aside>

                <footer className="mt-8">
                  <p className="text-[13px] leading-relaxed text-muted-foreground">
                    * Werbung: Eröffnest du über meinen Link ein Depot, bekomme ich eine Provision, ohne Mehrkosten für dich.
                  </p>
                  <p className="mt-3 text-[13px] leading-relaxed text-muted-foreground">{RECHTSHINWEIS}</p>
                </footer>
              </div>
            </article>
          </div>
        </div>
      </div>
    </main>
  );
};

export default IstBitcoinHalal;
