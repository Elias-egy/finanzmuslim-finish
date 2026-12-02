import { useMemo, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { ChevronDown } from "lucide-react";
import Seo from "@/components/Seo";
import { kursFuerKrypto, kursStand, renditeText } from "@/lib/kurse";
import eliasPortrait from "@/assets/elias-autor.webp";
import { PLATZ1 } from "@/lib/polster";
import { etfListe, etfsBei } from "@/data/halalEtfListe";
import {
  AnbieterKasten,
  BIO,
  Bildschirm,
  DasWichtigste,
  Etikett,
  GoogleKasten,
  H2,
  INSTAGRAM,
  Kernsatz,
  LINKEDIN,
  LINKEDIN_FIRMA,
  Marke,
  MATCH_TITEL,
  MatchAufruf,
  MatchKnopf,
  PROFILE,
  Seitenleiste,
  SITE,
  Tabelle,
  Text,
  Themenwort,
  Titelbild,
  TL,
  UrteilTabelle,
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
 * SEO94 (h6, 01.12.2026): 11 Ersatzsätze des Halal-Prüfers wortgleich (~/.claude/handoffs/seo93-pruefberichte/halal-ist-bitcoin-halal.md),
 * Seiten-Prüfer M1 (eigene Zahl aus src/data/kurse.json im Einstieg und als Tabelle), M2 (Gelehrte als Tabelle, kürzer), S1, S2, S3, S5, S8, S9, S10;
 * Nebenwörter „ist bitcoin haram“ (60) und „ist krypto haram“ (50) als H2 (h4-chance-je-seite.md).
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

/* SEO97: Der Knopf „Halal anlegen“ entfällt; Seitenleiste und Aufruf führen zum Match („Finde dein Match“, Elias SEO96-03). */

type Abschnitt = { id: string; titel: string; leiste?: boolean; kurz?: string };
const ABSCHNITTE: Abschnitt[] = [
  /* SEO97 (Muster): Karten-Reihe „3 Arten von Krypto“ entfällt, die drei Arten stehen als Tabelle unter „Ist Krypto haram?“ (Konzept 3c). */
  { id: "das-wichtigste", titel: "Das Wichtigste", leiste: true },
  { id: "uebersicht", titel: "Ist Bitcoin haram?", leiste: true, kurz: "Was geht, was nicht" },
  { id: "wer-sagt-was", titel: "Ist Krypto haram?", leiste: true, kurz: "Wer erlaubt, wer verbietet" },
  { id: "waehrung-oder-ware", titel: "Ist Bitcoin eine Währung?", leiste: true, kurz: "Währung oder Ware" },
  { id: "argumente", titel: "Ist Krypto halal?", leiste: true, kurz: "Welche Argumente zählen" },
  /* SEO97: H2 als Leserfrage (Konzept 6c), vorher „Wenn du Bitcoin kaufen willst“; der Abschnitt nennt drei Dinge, auf die du achtest. */
  { id: "wenn-du-kaufst", titel: "Worauf musst du beim Kauf achten?", leiste: true, kurz: "Wenn du kaufen willst" },
  { id: "haeufige-fragen", titel: "Häufige Fragen", leiste: true },
  { id: "naechster-schritt", titel: "Dein nächster Schritt" },
];
const titelVon = (id: string) => ABSCHNITTE.find((a) => a.id === id)!.titel;
const LEISTE = ABSCHNITTE.filter((a) => a.leiste);
const Ueber = ({ id }: { id: string }) => <H2 id={id}>{titelVon(id)}</H2>;

/* ------------------------------------------------------------------ */
/* Daten                                                               */
/* ------------------------------------------------------------------ */

type Ton = "gruen" | "gelb" | "rot";

/** Drei Arten von Krypto (ilmCast Ep. 17, 00:49:31 bis 00:53:16), Etiketten nach C6. Reihenfolge nach Seiten-Prüfer S3: was der Leser sucht zuerst. */
const ARTEN: { art: string; marke: string; ton: Ton; was: string; warum: string; ziel: string }[] = [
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
  {
    art: "Digitales Zentralbankgeld",
    marke: "klar erlaubt",
    ton: "gruen",
    was: "Ein digitaler Euro oder Dollar, ausgegeben von einer Zentralbank",
    warum: "Der Staat steht für den Wert, also gelten die Regeln für Geld.",
    ziel: "waehrung-oder-ware",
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
    warum: "Der Hebel ist ein Darlehen vom Broker. Ein Gelehrter nennt das haram, egal in welcher Form. Beim Devisenhandel spricht er sogar von Einstimmigkeit der Gelehrten.",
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
  {
    lead: "Für Bitcoin gibt es eine Sharia-Analyse.",
    text: "Drei Gelehrte eines Prüfbüros aus Bahrain haben nach ihren eigenen Maßstäben nichts gefunden, was gegen die Scharia spricht.",
  },
  { lead: "Die Gelehrten sind trotzdem uneins.", text: "Manche erlauben Bitcoin, einige Fatwa-Räte verbieten es." },
  { lead: "Die Schwankung ist kein Grund.", text: "Etwas Erlaubtes kann genauso schwanken wie etwas Verbotenes." },
  { lead: "Hebel und Meme-Coins fallen weg.", text: "Den Hebel nennt ein Gelehrter haram, weil der Broker dir Geld leiht. Meme-Coins sieht er als Wette." },
  {
    lead: "Erst das Depot, dann Krypto.",
    text: (
      <>
        Krypto schwankt am stärksten. Fang mit einem Sparplan an und misch Bitcoin höchstens dazu. Welche Depots dafür passen, siehst du unter{" "}
        <TL to="/vergleich/depot">{ANKER_VERGLEICH["/vergleich/depot"]}</TL>.
      </>
    ),
  },
];

/** `link` erscheint nur auf der Seite hinter der Antwort, das Schema bleibt reiner Text (Seiten-Prüfer S8). */
const FRAGEN: { frage: string; antwort: string; link?: { to: string; text: string } }[] = [
  {
    frage: "Ist Bitcoin halal oder haram?",
    antwort:
      "Beides wird vertreten. Eine Sharia-Analyse aus Bahrain findet keinen Einwand gegen Bitcoin, einige Fatwa-Räte verbieten es. Ein Gelehrter zählt es zu den zweifelhaften Dingen, bis ein großes Gremium endgültig entschieden hat.",
  },
  {
    frage: "Ist Krypto verboten?",
    antwort:
      "Nicht nach allen Gelehrten. Fatwa-Räte in einigen Ländern, etwa in Ägypten und der Türkei, haben Krypto verboten. Das große internationale Fiqh-Gremium hatte sich nach Aussage eines Gelehrten (Stand Januar 2026) noch nicht dazu geäußert.",
  },
  {
    frage: "Ist Ethereum halal?",
    antwort:
      "Ether steht in derselben Gruppe wie Bitcoin. Die Gelehrten desselben Prüfbüros aus Bahrain haben auch Ethereum geprüft und nach ihren Maßstäben keinen Einwand gefunden. Unter Gelehrten ist die Frage aber genauso offen.",
  },
  {
    frage: "Sind Meme-Coins halal?",
    antwort:
      "Nein. Hinter ihnen steht kein Projekt, der Preis hängt nur daran, ob nach dir noch jemand kauft. Ein Gelehrter nennt das eine Wette, bei der die einen durch den Verlust der anderen gewinnen, und damit haram. Nach seinen Worten nennen die Gelehrten Meme-Coins generell haram.",
  },
  {
    frage: "Ist Bitcoin eine Aktie?",
    antwort:
      "Nein. Mit einer Aktie kaufst du einen Teil einer Firma, hinter Bitcoin steht keine Firma. Wann Aktien halal sind, steht im Beitrag Sind Aktien haram.",
    link: { to: "/blog/sind-aktien-haram", text: "Sind Aktien haram?" },
  },
  {
    frage: "Muss ich auf Bitcoin Zakat zahlen?",
    antwort:
      "Ja. Krypto zählt zur Zakat, mit 2,5 Prozent, egal ob man Bitcoin als Währung oder als Ware sieht.",
    link: { to: "/blog/zakat-auf-aktien-etf-krypto", text: "Zakat auf Krypto" },
  },
];

/** Seiten-Prüfer M1: eigene Zahl statt erfundener Szene. Bitcoin in Euro aus src/data/kurse.json (Yahoo Finance), zur Bauzeit gerechnet
 *  wie beispielWert() in IstLeasingHaram.tsx. 500 € vor einem Jahr, heute auf 10 € gerundet. */
const BTC = kursFuerKrypto("Bitcoin");
const BTC_500 = BTC?.r1j != null ? `${(Math.round((500 * (1 + BTC.r1j / 100)) / 10) * 10).toLocaleString("de-DE")} €` : null;

/** Vier Stimmen zu Bitcoin, je Zeile wortgleich die Sätze aus dem Halal-Prüfbericht SEO93 (Seiten-Prüfer M2: Tabelle statt Fließtext). */
const STIMMEN: { wer: string; wie: string; warum: string }[] = [
  {
    wer: "Shariyah Review Bureau, Bahrain",
    wie: "kein Einwand",
    warum:
      "Drei Gelehrte für das Shariyah Review Bureau aus Bahrain haben Bitcoin geprüft und nach ihren Maßstäben nichts gefunden, was gegen die Scharia spricht. Sie nennen es selbst eine vorläufige Analyse, keine Fatwa.",
  },
  { wer: "Einzelne Gelehrte und ein Gremium", wie: "erlauben", warum: "Es gibt auch Gelehrte und ein Gremium, die Bitcoin erlauben." },
  {
    wer: "Fatwa-Räte in Ägypten und der Türkei",
    wie: "verbieten",
    warum: "Fatwa-Räte in einigen Ländern, etwa in Ägypten und der Türkei, haben Krypto verboten.",
  },
  {
    wer: "Andere Gelehrte",
    wie: "raten ab",
    warum: "Andere Gelehrte raten ab. Ein Gelehrter zählt Bitcoin zu den zweifelhaften Dingen, bis ein großes Gremium endgültig entschieden hat.",
  },
  {
    wer: "Internationales Fiqh-Gremium",
    wie: "noch offen",
    warum: "Das große internationale Fiqh-Gremium hatte sich nach Aussage eines Gelehrten (Stand Januar 2026) noch nicht dazu geäußert.",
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
          {/* SEO97 (Elias SEO96-03 „guck die Posts für dein Fundament … lieber die Match-Animation“): Kasten am Rand führt zum Match,
              vorher „Erst das Fundament / Erst ein Depot, dann Krypto?“ mit „Halal anlegen“. */}
          <Seitenleiste
            inhalt={inhalt}
            etikett="Dein Match"
            titel={MATCH_TITEL.broker}
            ziel="/check?art=depot"
            knopf="Finde dein Match"
            knopfKnoten={<MatchKnopf seite={PFAD} stelle="leiste" className="mt-4 w-full" />}
          />

          <div className="min-w-0">
            <nav aria-label="Brotkrumen" className="flex flex-wrap items-center gap-2 font-mono text-[12px] uppercase tracking-[0.12em] text-muted-foreground">
              <Link to="/blog" className="text-primary hover:underline">
                Blog
              </Link>
              <span aria-hidden>/</span>
              <span>Ist Bitcoin halal?</span>
            </nav>

            <article>
              {/* SEO97 Muster (Elias SEO94-02 „Bild vorne, Key Takeaways und dann geht es einfach los“): Kopf wie
                  frontal.so/blog/linkedin-b2b-lead-generation. Der graue Satz unter der H1 entfällt wie bei Frontal; derselbe Satz
                  steht wortgleich im Einstieg und in „Das Wichtigste“. */}
              <Themenwort>Krypto</Themenwort>
              <h1 className="font-titel mt-3 text-[32px] leading-[1.07] tracking-[-0.03em] text-foreground [text-wrap:balance] md:text-[42px]">{TITEL}</h1>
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

              <Titelbild themenwort="Krypto" titel={TITEL} alt="Titelbild: Ist Bitcoin halal? Der komplette Guide 2026, finanzmuslim Blog" />

              <nav aria-label="Auf dieser Seite" className="mt-6 border-y border-border xl:hidden">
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

              <DasWichtigste id="das-wichtigste" titel={titelVon("das-wichtigste")} punkte={WICHTIGSTES} />

              {/* Einstieg als kleine Szene wie frontal, die Antwort in den ersten 100 Wörtern */}
              <div className="mt-8">
                <Text>
                  <p>
                    {BTC_500
                      ? `Dein Kumpel zeigt dir am Handy seine Bitcoin. Aus 500 €, die er vor einem Jahr gekauft hat, sind heute rund ${BTC_500} geworden.`
                      : "Dein Kumpel zeigt dir am Handy seine Bitcoin."}{" "}
                    Du überlegst, ob du mitmachst. Aber darfst du das als Muslim überhaupt?
                  </p>
                  <p>
                    Ist Bitcoin halal? Für Bitcoin gibt es eine Sharia-Analyse ohne Einwand, die Gelehrten sind sich trotzdem uneins. Sicher wegfallen der
                    Hebel und Meme-Coins.
                  </p>
                </Text>

                <section className="mt-14">
                  <Ueber id="uebersicht" />
                  <Text>
                    <p>Bei Bitcoin zählt, was du damit machst. Beim Kaufen sind die Gelehrten uneins, einiges andere fällt sicher weg.</p>
                  </Text>
                  {/* SEO97: Tabelle auch am Handy als Tabelle ohne Wischen (vorher KartenTabelle, am Handy je Zeile eine Karte). */}
                  <UrteilTabelle
                    kopf={["Was du machst", "Einordnung", "Warum"]}
                    zeilen={TUN.map((t) => ({ schluessel: t.tun, name: t.tun, marke: <Marke ton={t.ton}>{t.marke}</Marke>, warum: t.warum }))}
                  />
                  <Kernsatz>Ob Bitcoin erlaubt ist, ist offen. Dass Hebel und Wetten wegfallen, ist es nicht.</Kernsatz>
                </section>

                {/* Google-Kasten nach der ersten Tabelle wie /blog/ist-leasing-haram (SEO89). */}
                <GoogleKasten />

                {/* SEO97 (Elias SEO96-03): Match-Animation statt Anbieter-Kasten „Depots für dein Fundament“, an derselben Stelle
                    zwischen einem Viertel und einem Drittel (Elias SEO67). */}
                <MatchAufruf id="match-broker" titel={MATCH_TITEL.broker} seite={PFAD} stelle="drittel" />

                <section className="mt-14">
                  <Ueber id="wer-sagt-was" />
                  {/* SEO97: die drei Arten aus der früheren Karten-Reihe oben, Sätze wortgleich aus ARTEN (Konzept 3c: Tabelle statt Kacheln). */}
                  <Text>
                    <p>Krypto ist nicht gleich Krypto. Bei drei Arten fällt die Antwort verschieden aus:</p>
                  </Text>
                  <UrteilTabelle
                    kopf={["Art", "Einordnung", "Warum"]}
                    zeilen={ARTEN.map((a) => ({ schluessel: a.art, name: a.art, unter: a.was, marke: <Marke ton={a.ton}>{a.marke}</Marke>, warum: a.warum }))}
                  />
                  <Text>
                    <p>Bei Bitcoin selbst gehen die Stimmen auseinander:</p>
                  </Text>
                  <UrteilTabelle
                    kopf={["Wer", "Einordnung", "Warum"]}
                    zeilen={STIMMEN.map((z) => ({ schluessel: z.wer, name: z.wer, marke: z.wie, warum: z.warum }))}
                  />
                  <Kernsatz>Darum gibt es heute keine Antwort, die für alle gilt.</Kernsatz>
                </section>

                <section className="mt-14">
                  <Ueber id="waehrung-oder-ware" />
                  <Text>
                    <p>
                      <Fett>Eher eine Währung.</Fett> Ein großer Gelehrter tendiert dazu, dass Bitcoin einer Währung am nächsten ist. Nur hat es kaum ein Land
                      als Geld anerkannt.
                    </p>
                    <p>
                      <Fett>Eher eine Ware.</Fett> Andere große Gelehrte tendieren dazu, dass Bitcoin eine virtuelle Handelsware ist, also eine Ware und kein Geld.
                    </p>
                    <p>
                      Klar ist der Fall beim digitalen Zentralbankgeld. Der Staat steht für den Wert, also gelten die Regeln für Geld.
                    </p>
                  </Text>
                </section>

                {/* SEO97: der Kasten „Erst das Fundament, dann die Beimischung“ mit Knopf „Halal anlegen“ entfällt, sein Ziel trägt jetzt die
                    Match-Animation weiter oben (Elias SEO96-03). */}

                <section className="mt-14">
                  <Ueber id="argumente" />
                  <Text>
                    <p>Drei Argumente hörst du oft. Die Schwankung zählt nicht, die fehlende Deckung nur, wenn man Bitcoin als Währung sieht.</p>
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
                      zu den Meme-Coins.
                    </p>
                  </Text>
                </section>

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
                      <Fett>Nur Geld, das du lange nicht brauchst.</Fett> Krypto schwankt am stärksten. Steht dein Depot noch nicht, fang dort an. Das Depot
                      ist für deinen Sparplan, nicht für Bitcoin.
                    </p>
                  </Text>
                  {/* SEO97: echter Bildschirm (Konzept 3d Art 1). Quelle: google.com/search?q=bitcoin+kurs+euro, Zeitraum 1 J., in Elias' Chrome
                      am 01.12.2026 aufgenommen (Ausschnitt der Kursanzeige, 2-fach). */}
                  <Text>
                    <p>So stark schwankte Bitcoin im letzten Jahr:</p>
                  </Text>
                  <Bildschirm
                    src="/blog/muster/bitcoin-kurs-ein-jahr-google.webp"
                    alt="Bitcoin-Kurs in Euro über ein Jahr bei Google: 55.938,77 Euro am 1. Dezember 2026, 24,33 Prozent weniger als vor einem Jahr, dazwischen zwischen rund 52.000 und 83.000 Euro"
                    breite={1368}
                    hoehe={848}
                    quelle="Bitcoin in Euro über ein Jahr, Kursanzeige bei Google, aufgenommen am 01.12.2026."
                  />
                  {BTC && (
                    <Tabelle
                      kopf={[{ titel: "Kurs" }, { titel: "6 Monate", rechts: true }, { titel: "1 Jahr", rechts: true }, { titel: "5 Jahre", rechts: true }]}
                      zeilen={[
                        {
                          schluessel: "bitcoin",
                          name: "Bitcoin",
                          unter: "in Euro",
                          zellen: [BTC.r6m, BTC.r1j, BTC.r5j].map((w, i) => (
                            <span key={i} className={w == null ? "text-muted-foreground" : w < 0 ? "text-loss" : "text-gain"}>
                              {renditeText(w) ?? "–"}
                            </span>
                          )),
                        },
                      ]}
                      quelle={`Yahoo Finance, Kurse in Euro, Stand ${kursStand}.`}
                    />
                  )}
                  <Text>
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
                        <p className="pb-5 text-[17px] leading-[1.65] text-foreground/75">
                          {f.antwort}
                          {f.link && (
                            <>
                              {" "}
                              Mehr dazu: <TL to={f.link.to}>{f.link.text}</TL>
                            </>
                          )}
                        </p>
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

                {/* SEO97: Titel wie im Aktien-Muster statt „Depots für dein Fundament“ (Elias SEO96-03 stellte das Wort in Frage). */}
                <AnbieterKasten titel="Depots für deinen Halal ETF" anbieter={ANBIETER} />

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
