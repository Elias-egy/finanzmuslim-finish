import { type ReactNode } from "react";
import { Link } from "react-router-dom";
import Seo from "@/components/Seo";
import eliasPortrait from "@/assets/elias-autor.webp";
import {
  BIO,
  Etikett,
  GoogleKasten,
  INSTAGRAM,
  LINKEDIN,
  LINKEDIN_FIRMA,
  PROFILE,
  SITE,
  TL,
  Werbung,
  YOUTUBE,
} from "@/components/blog/bausteine";
import {
  AufrufBlock,
  BeitragsKopf,
  BeitragsRahmen,
  BildMitUnterzeile,
  DasWichtigsteListe,
  Fliesstext,
  FragenOffen,
  H2,
  InhaltLinks,
  RuhigeTabelle,
  SchlussAufruf,
  TitelbildBlau,
  faqSchema,
  type Eintrag,
  type Frage,
} from "@/components/blog/bausteine2";
import { ANKER_BEITRAG, ANKER_VERGLEICH } from "@/data/ankertexte";
import { depotAnzeige } from "@/data/anzeige/depot";
import { DEPOT_APP_BILDER } from "@/data/depotAppBilder";
import { kostenKurz } from "@/data/kostenKurz";
import { zinsHinweis } from "@/data/zinsHinweise";
import type { RohAnbieter } from "@/data/vergleichHelfer";
import { anzahl, depotAnzahl, depotReihe, tradeRepublic } from "@/data/depotRatgeber";

/**
 * Muster 1 „Versus mit drei“ (SEO99, 02.12.2026): Scalable Capital vs Trade Republic vs S Broker auf den neuen Bausteinen aus bausteine2.tsx.
 * Text wortgleich aus ~/.claude/handoffs/seo99-setup/text-muster-1-versus.md. Karte: fundament/research/quellen/SEO-GUIDE-Z2aCQ5YKaTU/beitraege/
 * scalable-capital-vs-trade-republic.seo.json. Hauptwort „scalable capital vs trade republic“ (Ahrefs 26.11.2026: 1.500 Suchen).
 * Alle Zahlen kommen aus denselben Daten wie der Depot-Vergleich (depotAnzeige, zinsHinweise, kostenKurz); nichts ist abgetippt, was dort steht.
 * Kein Doppel (Kannibalisierung): „trade republic alternative“ gehört /blog/trade-republic-alternative, „depot vergleich“ gehört /vergleich/depot;
 * „s broker vs trade republic“ steht nur im Fließtext, nie als Überschrift. Kein Halal-Urteil über ein Depot im Text.
 * Partnerlinks: Scalable Capital und S Broker über ihren /out-Link aus den Daten; Trade Republic hat kein Partnerprogramm und führt in den Vergleich.
 */

const PFAD = "/blog/scalable-capital-vs-trade-republic";
const URL_VOLL = `${SITE}${PFAD}`;
const VEROEFFENTLICHT = { text: "26.11.2026", iso: "2026-11-26T09:00:00+01:00" };
const AKTUALISIERT = { text: "02.12.2026", iso: "2026-12-02T09:00:00+01:00" };
const RECHTSHINWEIS =
  "Dieser Beitrag ist keine Fatwa und keine Anlageberatung. Zahlen und Reihenfolge stammen aus unserem Depot-Vergleich. Investitionen in Wertpapiere sind mit Risiken verbunden, bis hin zum Totalverlust.";

/* ------------------------------------------------------------------ */
/* Daten                                                               */
/* ------------------------------------------------------------------ */

const finde = (id: string): RohAnbieter => {
  const a = depotAnzeige.find((x) => x.id === id) as RohAnbieter | undefined;
  if (!a) throw new Error(`${id} fehlt im Depot-Vergleich`);
  return a;
};
const sc = finde("scalable-capital-free-broker");
const tr = (tradeRepublic as RohAnbieter | undefined) ?? finde("trade-republic-depot");
const sb = finde("s-broker-direkt-depot");

const must = <T,>(x: T | null | undefined, was: string): T => {
  if (x == null) throw new Error(`Zählung fehlt: ${was}`);
  return x;
};
const scE = must(anzahl(sc, "halalEtfsFonds"), "Scalable Halal ETFs");
const trE = must(anzahl(tr, "halalEtfsFonds"), "Trade Republic Halal ETFs");
const sbE = must(anzahl(sb, "halalEtfsFonds"), "S Broker Halal ETFs");
const scS = must(anzahl(sc, "halalSukuk"), "Scalable Sukuk");
const trS = must(anzahl(tr, "halalSukuk"), "Trade Republic Sukuk");
const sbS = must(anzahl(sb, "halalSukuk"), "S Broker Sukuk");
const scG = must(anzahl(sc, "halalEdelmetalle"), "Scalable ETCs");
const trG = must(anzahl(tr, "halalEdelmetalle"), "Trade Republic ETCs");
const sbG = must(anzahl(sb, "halalEdelmetalle"), "S Broker ETCs");

const zahl = (n: { x: number; y: number }) => `${n.x} von ${n.y}`;
const reihe = (teile: string[]) => (teile.length > 1 ? `${teile.slice(0, -1).join(", ")} oder ${teile[teile.length - 1]}` : (teile[0] ?? ""));

/** Ordergebühr als „0,99 €“, die erste Zahl der Kostenangabe. */
const orderEuro = (a: RohAnbieter) => `${(kostenKurz(a.id, "orderkosten") ?? String(a.werte.orderkosten ?? "")).match(/\d+(?:,\d+)?/)?.[0] ?? ""} €`;
const euroZahl = (s: string) => Number(s.replace(/[^\d,]/g, "").replace(",", "."));
const euro = (n: number) => `${n.toFixed(2).replace(".", ",").replace(",00", "")} €`;
const zehnOrders = (a: RohAnbieter) => euro(euroZahl(orderEuro(a)) * 10);
const sparrateBis = (a: RohAnbieter) => /bis ([\d.]+)\s?€/.exec(String(a.werte.sparrate ?? ""))?.[1] ?? "";
const sparrateAb = (a: RohAnbieter) => /^([\d.,]+)\s?€/.exec(String(a.werte.sparrate ?? ""))?.[1] ?? "";
const RHYTHMUS: Record<string, string> = {
  Woche: "jede Woche",
  Zweiwöchentlich: "alle 2 Wochen",
  Monat: "jeden Monat",
  Zweimonatlich: "alle 2 Monate",
  Quartal: "jedes Quartal",
  Halbjahr: "jedes Halbjahr",
  Jahr: "einmal im Jahr",
};
const rhythmus = (a: RohAnbieter) =>
  reihe(
    String(a.werte.intervalle ?? "")
      .split(", ")
      .map((w) => RHYTHMUS[w] ?? w),
  );
const appIos = (a: RohAnbieter) => String(a.werte.appIos ?? "").replace(" / 5", "");
const appAndroid = (a: RohAnbieter) => String(a.werte.appAndroid ?? "").replace(" / 5", "");
const platz = (a: RohAnbieter) => depotReihe.findIndex((x) => x.id === a.id) + 1;

/** Abstand der Ordergebühr von `a` zu `b` in Cent, aus orderEuro() gerechnet (Prüfbericht Muster 1, Fund 3). */
const centUnter = (a: RohAnbieter, b: RohAnbieter) => Math.round((euroZahl(orderEuro(b)) - euroZahl(orderEuro(a))) * 100);
const centWort = (n: number, fall: "nom" | "akk" = "nom") => (n === 1 ? (fall === "nom" ? "ein Cent" : "einen Cent") : `${n} Cent`);
const sbFehlt = sbE.y - sbE.x;

/** Der Gewinner steht im Text nur, wenn die Daten ihn tragen (Test scalableVsTradeRepublic.test.tsx). */
export const scalableVorn = scE.x > trE.x && scS.x >= trS.x;

/** Aussagen im Text, die fest geschrieben sind und nur stimmen, solange die Daten sie tragen (Test). */
export const DATEN_AUSSAGEN = {
  /** „Bei der normalen Order ist S Broker am günstigsten“ */
  sbOrderAmGuenstigsten: centUnter(sb, sc) > 0 && centUnter(sb, tr) > 0,
  /** „Von den 12 Halal ETFs und Fonds fehlt dort nur einer“, „Nur der Invesco MSCI ACWI Islamic fehlt“ */
  sbFehltEiner: sbFehlt === 1,
  /** „genau wie Scalable Capital“, „Beide Apps haben bei iOS …“ */
  appsGleich: appIos(sc) === appIos(tr) && appAndroid(sc) === appAndroid(tr),
  /** „Sparplan läuft auch jede Woche … das kann von den dreien sonst keiner“ */
  nurTrWoechentlich: /Woche/.test(String(tr.werte.intervalle)) && ![sc, sb].some((a) => /Woche/.test(String(a.werte.intervalle))),
};

const BILD_SC = DEPOT_APP_BILDER.scalable.find((b) => b.src.endsWith("scalable-1.webp"))!;
const BILD_SBROKER: { src: string; breite: number; hoehe: number } | null = { src: "/blog/versus/sbroker-startseite.jpg", breite: 1440, hoehe: 721 };

const zinsSc = zinsHinweis("depot", sc) ?? "";
const zinsTr = zinsHinweis("depot", tr) ?? "";
const zinsSb = zinsHinweis("depot", sb) ?? "";
const zinsScName = zinsSc.replace(/^Dein Guthaben (.*) hat 0 % Zinsen/, "Bei Scalable Capital hat dein Guthaben $1 0 % Zinsen");

const ANDERE_DEPOTS = depotAnzahl - 3;
const ANKER_DEPOT = ANKER_VERGLEICH["/vergleich/depot"];

/* Titel, Meta, Adresse */
export const TITEL = "Scalable Capital vs Trade Republic vs S Broker 2026";
export const META = `Scalable Capital oder Trade Republic? Halal ETFs, Order, Sparplan und Zinsen im Vergleich 2026, dazu S Broker als dritte Wahl mit ${zahl(sbE)} Halal ETFs.`;

/** Kurze Einträge, damit alle 12 ohne inneres Scrollen im Verzeichnis stehen (Prüfbericht Muster 1, Fund 9). */
const EINTRAEGE: Eintrag[] = [
  { id: "das-wichtigste", titel: "Das Wichtigste" },
  { id: "ueberblick", titel: "Überblick" },
  { id: "scalable", titel: "Scalable Capital" },
  { id: "trade-republic", titel: "Trade Republic" },
  { id: "halal-etfs", titel: "Halal ETFs" },
  { id: "kosten", titel: "Kosten" },
  { id: "sparplan", titel: "Sparplan" },
  { id: "zinsen", titel: "Zinsen" },
  { id: "s-broker", titel: "S Broker" },
  { id: "was-passt", titel: "Was passt zu dir?" },
  { id: "oder", titel: "Scalable oder Trade Republic?" },
  { id: "haeufige-fragen", titel: "Häufige Fragen" },
];

const FRAGEN: Frage[] = [
  {
    frage: "Wer ist besser, Scalable Capital oder Trade Republic?",
    antwort: [
      `Scalable Capital ist besser, wenn du viele Halal ETFs willst. Dort kaufst du ${scE.x} der ${scE.y} Halal ETFs und Fonds aus unserem Vergleich und alle ${scS.y} Sukuk, bei Trade Republic ${trE.x} und ${trS.x}.`,
      `Trade Republic ist besser, wenn du jede Woche sparen willst. Die Kosten sind fast gleich, eine Order kostet ${orderEuro(sc)} gegen ${orderEuro(tr)}.`,
    ],
  },
  {
    frage: "Trade Republic oder Scalable für Anfänger?",
    antwort: [
      `Beide passen für Anfänger, denn bei beiden startet der ETF-Sparplan mit ${sparrateAb(sc)} € und kostet nichts. Für den Einstieg zählt, was du kaufen willst.`,
      `Willst du viele Halal ETFs, nimm Scalable Capital. Willst du jede Woche automatisch sparen, nimm Trade Republic. Beide Apps haben bei iOS ${appIos(sc)} von 5 Sternen.`,
    ],
  },
  {
    frage: "Welche Halal ETFs gibt es bei Trade Republic?",
    antwort: [
      <>
        Bei Trade Republic kaufst du {trE.x} der {trE.y} Halal ETFs und Fonds aus unserem Vergleich, dazu den iShares USD Sukuk. Was die Fonds kosten,
        steht unter <TL to="/blog/halal-etf">Beste Halal ETFs 2026</TL>.
      </>,
      <>
        Die {trE.x} heißen iShares MSCI World Islamic, iShares MSCI Emerging Markets Islamic, iShares MSCI USA Islamic, Invesco Dow Jones Islamic Global
        Developed Markets, Invesco MSCI ACWI Islamic und HANetf Saturna Al-Kawthar.
      </>,
    ],
  },
  {
    frage: "Wie schalte ich bei Trade Republic die Zinsen ab?",
    antwort: [
      "In der App gehst du auf den Tab Cash, dann auf die Kachel Zinsen, auf Verwalten und auf Deaktivieren. Danach bekommst du auf Geld, das nicht angelegt ist, keine Zinsen mehr.",
      "Trade Republic zahlt Zinsen auf dein Cash erst, wenn du die Zinsfunktion in der App einschaltest. Lass sie aus.",
    ],
  },
  {
    frage: "Kann ich von Trade Republic zu Scalable Capital wechseln?",
    antwort: [
      "Ja. Du eröffnest das Depot bei Scalable Capital und beantragst dort den Depotübertrag. Für den Übertrag darf dein altes Depot kein Entgelt verlangen.",
      "Oder du behältst beide: Trade Republic für das, was du dort schon hast, Scalable Capital für die fehlenden Halal ETFs. Zu S Broker geht es genauso.",
    ],
  },
  {
    frage: "Warum steht S Broker in diesem Vergleich?",
    antwort: [
      `Weil S Broker in unserem Depot-Vergleich auf Platz ${platz(sb)} steht. Wer Scalable Capital und Trade Republic vergleicht, sucht meist ein Depot für den ersten Sparplan.`,
      `S Broker führt dafür ${sbE.x} der ${sbE.y} Halal ETFs und Fonds, die Order kostet ${orderEuro(sb)}, und dein Guthaben hat 0 % Zinsen. Eröffnest du dort über meinen Link ein Depot, bekomme ich eine Provision.`,
    ],
  },
];

const PASST_DAZU: { to: string; name: string; text: string }[] = [
  { to: "/blog/trade-republic-alternative", name: ANKER_BEITRAG["/blog/trade-republic-alternative"], text: "Wenn du bei Trade Republic bleiben und nur ergänzen willst." },
  { to: "/blog/halal-etf", name: "Beste Halal ETFs 2026", text: "Welche Halal ETFs es gibt und was sie kosten." },
  { to: "/blog/girokonto-ohne-zinsen", name: "Girokonto ohne Zinsen", text: "Stell dein Konto in zehn Minuten um." },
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
      mainEntityOfPage: URL_VOLL,
      url: URL_VOLL,
      author: { "@id": `${SITE}/ueber-mich#elias` },
      publisher: { "@id": `${SITE}/#organization` },
      isPartOf: { "@type": "Blog", "@id": `${SITE}/blog#blog`, name: "finanzmuslim Blog", url: `${SITE}/blog` },
      datePublished: VEROEFFENTLICHT.iso,
      dateModified: AKTUALISIERT.iso,
      inLanguage: "de-DE",
      image: `${SITE}/og/blog--scalable-capital-vs-trade-republic.jpg`,
    },
    faqSchema(FRAGEN, URL_VOLL),
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Start", item: SITE },
        { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE}/blog` },
        { "@type": "ListItem", position: 3, name: TITEL, item: URL_VOLL },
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
});

/* ------------------------------------------------------------------ */
/* Kleine Teile dieser Seite                                           */
/* ------------------------------------------------------------------ */

/**
 * Schmaler Textlink-Knopf ohne Kasten am Ende eines Anbieter-Abschnitts. Partnerlinks tragen Sternchen im Text, sponsored im rel und
 * das Etikett „Werbung“ direkt daneben (Prüfbericht Muster 1, Fund 16).
 */
const AnbieterLink = ({ href, partner, children }: { href: string; partner?: boolean; children: ReactNode }) => {
  const klasse =
    "inline-flex min-h-[44px] items-center gap-2 text-[17px] font-semibold text-primary underline decoration-primary/40 underline-offset-[5px] transition-colors hover:decoration-primary";
  return (
    <div className="mt-3 flex flex-wrap items-center gap-x-3">
      {partner ? (
        <>
          <a href={href} rel="sponsored nofollow" className={klasse}>
            {children}
            <span aria-hidden>→</span>
          </a>
          <Werbung />
        </>
      ) : (
        <Link to={href} className={klasse}>
          {children}
          <span aria-hidden>→</span>
        </Link>
      )}
    </div>
  );
};

const Liste = ({ kopf, punkte }: { kopf: string; punkte: string[] }) => (
  <Fliesstext className="space-y-3">
    <p>{kopf}</p>
    <ul>
      {punkte.map((p) => (
        <li key={p}>{p}</li>
      ))}
    </ul>
  </Fliesstext>
);

/* ------------------------------------------------------------------ */
/* Seite                                                               */
/* ------------------------------------------------------------------ */

const ScalableVsTradeRepublic = () => {
  const logos = [sc, tr, sb].map((a) => ({ name: a.name, domain: a.domain }));

  return (
    <main className="bg-background">
      <Seo title={TITEL} description={META} path={PFAD} jsonLd={graph()} />
      <BeitragsRahmen
        kopf={
          <BeitragsKopf
            variante="bild-rechts"
            rubrik="Depot"
            titel={TITEL}
            untertitel="Was Scalable Capital und Trade Republic für deinen Halal-ETF-Sparplan trennt und warum S Broker als dritte Wahl dazugehört."
            bild={<TitelbildBlau zeilen={logos} trenner="vs" alt="Logos von Scalable Capital, Trade Republic und S Broker im Vergleich" />}
            veroeffentlicht={VEROEFFENTLICHT}
            aktualisiert={AKTUALISIERT}
            url={URL_VOLL}
          />
        }
        leiste={
          <InhaltLinks
            eintraege={EINTRAEGE}
            aufruf={{ titel: "Unsere Top 3 Depots im Vergleich", knopfText: "Top 3 Depots ansehen", ziel: "/vergleich/depot" }}
          />
        }
        schluss={
          <>
            <SchlussAufruf
              oberzeile="Dein nächster Schritt"
              titel={
                <>
                  Sieh dir die
                  <br />
                  {/* Festes Leerzeichen vor „an“: am Handy steht „an“ sonst allein in Zeile 3 (Prüfbericht Muster 1, Fund 18). */}
                  Top 3 Depots{"\u00a0"}an
                </>
              }
              satz={`Im Depot-Vergleich stehen alle ${depotAnzahl} Depots mit ihren Halal ETFs und Kosten. Die drei, die vorn liegen, findest du ganz oben.`}
              knopfText="Top 3 Depots ansehen"
              ziel="/vergleich/depot"
              danach="Öffnet unseren Depot-Vergleich."
            />
            <footer className="mx-auto mt-8 max-w-[720px] xl:ml-[390px] xl:mr-0">
              <p className="text-[15px] leading-relaxed text-foreground/80">
                * Werbung: Eröffnest du über meinen Link ein Depot, bekomme ich eine Provision, ohne Mehrkosten für dich.
              </p>
              <p className="mt-3 text-[15px] leading-relaxed text-foreground/80">{RECHTSHINWEIS}</p>
            </footer>
          </>
        }
      >
        <DasWichtigsteListe
          punkte={[
            <>
              Scalable Capital hat mehr Halal ETFs. Dort kaufst du {scE.x} der {scE.y} Halal ETFs und Fonds aus unserem Vergleich und alle {scS.y} Sukuk, bei
              Trade Republic sind es {trE.x} und {trS.x}.
            </>,
            <>
              Bei Trade Republic sparst du öfter. Der Sparplan läuft dort auch jede Woche oder alle 2 Wochen, bei Scalable Capital höchstens jeden Monat.
            </>,
            <>
              Die Kosten sind fast gleich. Depot und ETF-Sparplan kosten bei beiden 0 €, eine Order kostet bei Scalable Capital {orderEuro(sc)} und bei Trade
              Republic {orderEuro(tr)}.
            </>,
            <>
              S Broker ist die dritte Wahl. Dort kaufst du {sbE.x} der {sbE.y} Halal ETFs und Fonds für {orderEuro(sb)} je Order, im Depot-Vergleich steht S
              Broker auf Platz {platz(sb)}.
            </>,
            <>
              Zinsen lässt du bei allen drei aus. Bei Scalable Capital und S Broker hat dein Guthaben 0 % Zinsen, bei Trade Republic schaltest du die
              Zinsfunktion nicht ein.
            </>,
          ]}
        />

        <Fliesstext>
          <p>
            Scalable Capital passt besser, wenn du viele Halal ETFs und alle {scS.y} Sukuk willst. Trade Republic passt besser, wenn du jede Woche sparen
            willst. Die dritte Wahl ist S Broker mit {sbE.x} der {sbE.y} Halal ETFs aus unserem Vergleich.
          </p>
          <p>
            Ich habe Konten bei Scalable Capital und Trade Republic und habe beide nach denselben Punkten verglichen wie die {depotAnzahl} Depots in unserem
            Depot-Vergleich.
          </p>
          <p>
            Gezählt habe ich vor allem, was du dort halal kaufst und was es kostet. Dazu kommt die Frage, ob dein Guthaben Zinsen bringt.
          </p>
          <p>
            Trade Republic vs Scalable Capital ist bei den Kosten fast ein Unentschieden, dazwischen liegt {centWort(centUnter(sc, tr))} je Order. Bei der
            Auswahl an Halal ETFs ist der Abstand deutlich größer.
          </p>
        </Fliesstext>

        <section>
          <H2 id="ueberblick">Scalable Capital, Trade Republic und S Broker im Überblick</H2>
          <RuhigeTabelle
            beschriftung="Scalable Capital, Trade Republic und S Broker im Vergleich: Halal ETFs, Kosten, Sparplan, Zinsen und Platz"
            spalten={["Scalable Capital", "Trade Republic", "S Broker"]}
            hervorgehobeneSpalte={2}
            zeilen={[
              { schluessel: "etf", merkmal: "Halal ETFs und Fonds", werte: [zahl(scE), zahl(trE), zahl(sbE)] },
              { schluessel: "sukuk", merkmal: "Sukuk", werte: [zahl(scS), zahl(trS), zahl(sbS)] },
              { schluessel: "etc", merkmal: "Gold- und Silber-ETCs", werte: [zahl(scG), zahl(trG), zahl(sbG)] },
              { schluessel: "depot", merkmal: "Depot im Jahr", werte: ["0 €", "0 €", "0 €"] },
              {
                schluessel: "order",
                merkmal: "Order",
                werte: [`${orderEuro(sc)}, iShares-ETFs ab 250 € 0 €`, orderEuro(tr), orderEuro(sb)],
              },
              {
                schluessel: "sparplan",
                merkmal: "ETF-Sparplan",
                werte: [`0 €, von ${sparrateAb(sc)} € an`, `0 €, von ${sparrateAb(tr)} € an`, `0 €, von ${sparrateAb(sb)} € an`],
              },
              { schluessel: "rhythmus", merkmal: "Sparplan läuft", werte: ["monatlich bis jährlich", "wöchentlich bis vierteljährlich", "monatlich bis jährlich"] },
              {
                schluessel: "zinsen",
                merkmal: "Zinsen aufs Guthaben",
                werte: ["0 %, Tagesgeld nicht aktivieren", "erst nach Einschalten, Zinsfunktion aus lassen", "0 %, KontoPlus nicht beantragen"],
              },
              { schluessel: "platz", merkmal: "Platz im Depot-Vergleich", werte: [String(platz(sc)), String(platz(tr)), String(platz(sb))] },
            ]}
          />
          <Fliesstext>
            <p>
              Die Tabelle zeigt, was du bei den drei Depots kaufst und zahlst. Die Zahlen kommen aus unserem Depot-Vergleich, wo jedes Depot dieselben
              Punkte bekommt.
            </p>
            <p>Die Halal ETFs und Fonds haben wir je Depot beim Anbieter nachgesehen, im September und November 2026.</p>
            <p>
              Am meisten trennt die drei die Auswahl. Trade Republic fehlen {trE.y - trE.x} der {trE.y} Halal ETFs und Fonds, Scalable Capital fehlen{" "}
              {scE.y - scE.x}, S Broker nur {sbFehlt === 1 ? "einer" : sbFehlt}. Bei den Kosten liegen alle drei so nah, dass es bei einem Sparplan kaum zählt.
            </p>
            <p>
              Gold und Silber sind kein Unterschied. Alle drei führen die {scG.y} Gold- und Silber-ETCs aus unserem Vergleich. Wer neben dem ETF etwas Gold
              sparen will, bekommt es bei jedem der drei im selben Depot.
            </p>
            <p>
              Die Reihenfolge im Depot-Vergleich folgt nie der Rendite. Es zählt, ob du das Depot ohne Zinsen nutzen kannst und was du dort halal kaufst. Wie
              wir bewerten, steht in der <TL to="/vergleiche/methodik">Methodik unserer Vergleiche</TL>.
            </p>
          </Fliesstext>
        </section>

        <AufrufBlock
          variante="voll"
          oberzeile="Depot-Vergleich"
          titel={`Die Top 3 aus ${depotAnzahl} Depots`}
          satz="Im Depot-Vergleich siehst du, welche drei Depots vorn liegen und wie viele Halal ETFs du dort kaufst."
          knopfText="Top 3 Depots ansehen"
          ziel="/vergleich/depot"
          danach="Öffnet unseren Depot-Vergleich."
        />

        <section>
          <H2 id="scalable">Für wen Scalable Capital passt</H2>
          <Fliesstext>
            <p>
              Bei Scalable Capital kaufst du {scE.x} der {scE.y} Halal ETFs und Fonds aus unserem Vergleich, alle {scS.y} Sukuk und alle {scG.y} Gold- und
              Silber-ETCs.
            </p>
            <p>Comgest Growth Europe und den Franklin Shariah Technology Fund gibt es von den zwei bekannten Apps nur hier.</p>
            <p>
              Depot und ETF-Sparplan kosten im Free Broker, dem kostenlosen Tarif, nichts. Eine Order kostet {orderEuro(sc)}. ETFs von iShares, Amundi,
              Vanguard und Xtrackers kaufst du von 250 € an ohne Ordergebühr, der Verkauf kostet wieder {orderEuro(sc)}.
            </p>
            <p>
              Ich nutze Scalable Capital selbst. Das Bild unten ist aus meiner App und zeigt den iShares USD Sukuk mit den Knöpfen für Kauf und Sparplan.
              Diesen Sukuk bekommst du übrigens bei allen drei Depots hier.
            </p>
          </Fliesstext>
          <BildMitUnterzeile
            format="hoch"
            src={BILD_SC.src}
            breite={BILD_SC.breite}
            hoehe={BILD_SC.hoehe}
            alt="Scalable Capital App: ETF-Seite des iShares USD Sukuk mit den Knöpfen Kaufen und Sparplan"
            unterzeile="Den iShares USD Sukuk kaufst du bei Scalable Capital einzeln oder per Sparplan. Bild aus meiner App."
          />
          <Fliesstext>
            <p>
              Ein Minus hat Scalable Capital. Im Free Broker handelst du nur an deutschen Börsen. Für einen Halal-ETF-Sparplan spielt das kaum eine Rolle,
              wer einzelne Aktien an Börsen im Ausland kaufen will, merkt es aber.
            </p>
            <p>
              Passt zu dir, wenn du die größere Auswahl an Halal ETFs und alle {scS.y} Sukuk willst und jeden Monat sparst. Dann reicht dir ein Depot für
              alles, was du am Anfang brauchst.
            </p>
          </Fliesstext>
          <AnbieterLink href={sc.link ?? "/vergleich/depot"} partner={!!sc.link}>
            Scalable Capital eröffnen*
          </AnbieterLink>
        </section>

        <section>
          <H2 id="trade-republic">Für wen Trade Republic passt</H2>
          <Fliesstext>
            <p>
              Bei Trade Republic kaufst du {trE.x} der {trE.y} Halal ETFs und Fonds, {trS.x} der {trS.y} Sukuk und alle {trG.y} Gold- und Silber-ETCs. Dafür
              läuft der Sparplan auch jede Woche oder alle 2 Wochen, und das kann von den dreien sonst keiner.
            </p>
            <p>
              Ich habe auch ein Konto bei Trade Republic. Die App hat bei iOS {appIos(tr)} und bei Android {appAndroid(tr)} von 5 Sternen, genau wie
              Scalable Capital. Eine Order kostet {orderEuro(tr)}, Depot und ETF-Sparplan kosten nichts.
            </p>
            {/*
              Hier kommt Elias' Bildschirmfoto aus seiner Trade-Republic-App hin, sobald er es liefert (Textvorlage „Bilder, die Elias liefern
              muss“ Punkt 1): Tab Cash mit der Kachel Zinsen, am besten im Zustand „deaktiviert“, Hochformat wie das Scalable-Bild. Dann als
              <BildMitUnterzeile format="hoch" src=… alt="Trade-Republic-App: Tab Cash mit der Kachel Zinsen, Zinsfunktion aus"
              unterzeile="In der App siehst du unter Cash bei der Kachel Zinsen, ob die Zinsfunktion aus ist. Bild aus meiner App." />
              zwischen die zwei Fliesstext-Blöcke setzen. Bis dahin steht hier kein Bild und keine Unterzeile (Prüfbericht Muster 1, Fund 1).
            */}
          </Fliesstext>
          <Fliesstext>
            <p>
              Worauf du als Muslim achtest, sind die Zinsen. Trade Republic zahlt Zinsen auf dein Cash erst, wenn du die Zinsfunktion in der App
              einschaltest. Lass sie aus. Dazu fehlen dir hier {trE.y - trE.x} der {trE.y} Halal ETFs und Fonds.
            </p>
            <p>
              Passt zu dir, wenn du jede Woche sparen willst oder Trade Republic schon hast und dort bleiben möchtest. Für die fehlenden Halal ETFs kannst du
              später ein zweites Depot dazunehmen.
            </p>
          </Fliesstext>
          <AnbieterLink href={tr.link ?? "/vergleich/depot"} partner={!!tr.link}>
            Trade Republic im Vergleich
          </AnbieterLink>
        </section>

        <section>
          <H2 id="halal-etfs">Wo bekommst du mehr Halal ETFs?</H2>
          <Fliesstext>
            <p>
              Scalable Capital führt {scE.x} der {scE.y} Halal ETFs und Fonds und alle {scS.y} Sukuk. Sukuk sind islamische Anleihen. Es fehlen die vier HSBC
              Islamic ETFs, die es auch bei Trade Republic nicht gibt.
            </p>
            <p>
              Trade Republic führt {trE.x} der {trE.y} Halal ETFs und Fonds, darunter den iShares MSCI World Islamic. Bei den Sukuk gibt es nur den iShares
              USD Sukuk. Comgest Growth Europe und den Franklin Shariah Technology Fund findest du hier nicht.
            </p>
            <p>
              S Broker führt {sbE.x} der {sbE.y} Halal ETFs und Fonds, auch die vier HSBC Islamic ETFs. Nur der Invesco MSCI ACWI Islamic fehlt. Bei den Sukuk
              sind es {sbS.x} von {sbS.y}, der BNP Paribas Islamic Fund Hilal Income fehlt.
            </p>
            <p>
              Vorn liegt hier S Broker, mit nur einem fehlenden Halal ETF. Zwischen den zwei bekannten Apps gewinnt Scalable Capital, mit {scE.x - trE.x} Halal
              ETFs und Fonds und {scS.x - trS.x} Sukuk mehr als Trade Republic.
            </p>
          </Fliesstext>
        </section>

        <section>
          <H2 id="kosten">Was kosten Order und Sparplan?</H2>
          <Fliesstext>
            <p>
              Bei Scalable Capital kostet eine Order {orderEuro(sc)}. ETFs von iShares, Amundi, Vanguard und Xtrackers kaufst du von 250 € an ohne
              Ordergebühr, der Verkauf kostet wieder {orderEuro(sc)}. Depot und ETF-Sparplan kosten 0 €.
            </p>
            <p>
              Bei Trade Republic kostet jede Order {orderEuro(tr)}, egal wie groß sie ist. Depot und ETF-Sparplan kosten auch hier 0 €. Bei den Kosten ist
              Scalable vs Trade Republic also fast ein Unentschieden, es geht um {centWort(centUnter(sc, tr), "akk")}.
            </p>
            <p>
              Bei S Broker kostet eine Order {orderEuro(sb)}, Depot und ETF-Sparplan kosten 0 €. Rechne mit zehn einzelnen Orders im Jahr, dann zahlst du{" "}
              {zehnOrders(sb)} bei S Broker, {zehnOrders(sc)} bei Scalable Capital und {zehnOrders(tr)} bei Trade Republic.
            </p>
            <p>
              Bei der normalen Order ist S Broker am günstigsten. Mit {orderEuro(sb)} zahlst du {centWort(centUnter(sb, sc))} weniger als bei Scalable Capital
              und {centWort(centUnter(sb, tr))} weniger als bei Trade Republic.
            </p>
            <p>Sparst du nur per Sparplan, zahlst du bei allen drei 0 €, und die Kosten entscheiden dann nichts zwischen ihnen.</p>
          </Fliesstext>
          <GoogleKasten />
        </section>

        <section>
          <H2 id="sparplan">Wie oft läuft der Sparplan und ab welchem Betrag?</H2>
          <Fliesstext>
            <p>
              Bei Scalable Capital startet der ETF-Sparplan mit {sparrateAb(sc)} €, die Sparrate geht bis {sparrateBis(sc)} €. Er läuft {rhythmus(sc)}.
            </p>
            <p>
              Bei Trade Republic startet der Sparplan auch mit {sparrateAb(tr)} € und geht bis {sparrateBis(tr)} €. Er läuft {rhythmus(tr)}. Wer sein Geld in
              kleinen Stücken anlegen will, hat hier die meiste Freiheit.
            </p>
            <p>
              Bei S Broker startet der Sparplan mit {sparrateAb(sb)} €, die Sparrate geht bis {sparrateBis(sb)} €. Er läuft {rhythmus(sb)}, also wie bei
              Scalable Capital.
            </p>
            <p>
              Vorn liegt Trade Republic. Wenn du jede Woche sparen willst, ist es von den dreien das einzige Depot, das das kann. Für 100 € im Monat sind alle
              drei gleich gut.
            </p>
          </Fliesstext>
        </section>

        <section>
          <H2 id="zinsen">Bekommst du Zinsen auf dein Guthaben?</H2>
          <Fliesstext>
            <p>
              Zinsen sind Riba, und Riba ist im Islam verboten. Darum zählt bei jedem Depot, was mit dem Geld passiert, das noch nicht angelegt ist. Bei allen
              drei kannst du die Zinsen auslassen, nur der Weg ist anders.
            </p>
            <p>
              {zinsScName} Das Tagesgeld ist ein eigenes Konto mit eigener IBAN, das du aktiv wählst und befüllst.
            </p>
            <p>
              {zinsTr} Hast du sie schon an, schaltest du sie unter Cash, Kachel Zinsen, Verwalten und Deaktivieren wieder ab.
            </p>
            <p>
              Bei S Broker ist es genauso wie bei Scalable Capital, nur heißt das Zinsangebot anders. {zinsSb}
            </p>
            <p>
              Bei den Zinsen liegen alle drei gleich. Bei keinem bekommt dein Guthaben von selbst Zinsen, und bei jedem gibt es ein Zinsangebot, das du einfach
              nicht einschaltest oder gar nicht erst beantragst.
            </p>
          </Fliesstext>
        </section>

        <section>
          <H2 id="s-broker">Die dritte Option S Broker</H2>
          <Fliesstext>
            <p>
              S Broker ist der Sparkassen-Broker. In unserem Depot-Vergleich steht er auf Platz {platz(sb)}, vor allem wegen der Auswahl. Von den {sbE.y}{" "}
              Halal ETFs und Fonds fehlt dort nur {sbFehlt === 1 ? "einer" : sbFehlt}, von den {sbG.y} Gold- und Silber-ETCs keiner.
            </p>
            <p>
              Ein eigenes Konto habe ich bei S Broker nicht. Alles hier kommt aus dem Depot-Vergleich, die Halal ETFs haben wir am 11.11.2026 beim Anbieter
              nachgesehen. Das Bild zeigt die Startseite, von dort startest du die Eröffnung.
            </p>
          </Fliesstext>
          {BILD_SBROKER ? (
            <BildMitUnterzeile
              src={BILD_SBROKER.src}
              breite={BILD_SBROKER.breite}
              hoehe={BILD_SBROKER.hoehe}
              alt="Startseite von sbroker.de, erster Bildschirm am Laptop"
              unterzeile="So sieht die Startseite von S Broker aus. Bildschirmfoto von sbroker.de, aufgenommen am 02.12.2026."
            />
          ) : (
            <BildMitUnterzeile
              alt="Startseite von sbroker.de, erster Bildschirm am Laptop"
              platzhalter="Startseite sbroker.de, erster Bildschirm am Laptop"
              unterzeile="So sieht die Startseite von S Broker aus. Bildschirmfoto von sbroker.de, aufgenommen am 02.12.2026."
            />
          )}
          <Fliesstext>
            <p>
              Gegenüber den zwei Apps führt S Broker {sbE.x} statt {scE.x} oder {trE.x} Halal ETFs und Fonds. Die normale Order ist mit {orderEuro(sb)}{" "}
              die günstigste der drei, und du handelst auch an Börsen außerhalb Deutschlands.
            </p>
            <p>
              Dafür startet der Sparplan erst bei {sparrateAb(sb)} € und läuft höchstens jeden Monat. Die App hat bei iOS {appIos(sb)} und bei Android{" "}
              {appAndroid(sb)} von 5 Sternen. Passt zu dir, wenn du möglichst viele Halal ETFs in einem Depot willst.
            </p>
          </Fliesstext>
          <AnbieterLink href={sb.link ?? "/vergleich/depot"} partner={!!sb.link}>
            S Broker eröffnen*
          </AnbieterLink>
        </section>

        <section>
          <H2 id="was-passt">Was passt zu dir?</H2>
          <Liste
            kopf="Nimm Scalable Capital, wenn"
            punkte={[`du alle ${scS.y} Sukuk willst`, "du Comgest Growth Europe oder den Franklin Shariah Technology Fund sparen willst"]}
          />
          <Liste
            kopf="Nimm Trade Republic, wenn"
            punkte={["du jede Woche oder alle 2 Wochen sparen willst", `du Trade Republic schon hast und dir die ${trE.x} Halal ETFs dort reichen`]}
          />
          <Liste
            kopf="Nimm S Broker, wenn"
            punkte={[`du ${sbE.x} der ${sbE.y} Halal ETFs und Fonds in einem Depot willst`, "du einen der vier HSBC Islamic ETFs suchst"]}
          />
        </section>

        <section>
          <H2 id="oder">Scalable Capital oder Trade Republic?</H2>
          <Fliesstext>
            <p>
              Zwischen den zwei bekannten Apps liegt Scalable Capital für Muslime vorn, weil du dort mehr Halal ETFs und alle {scS.y} Sukuk kaufst. Trade
              Republic passt, wenn du jede Woche sparen willst oder es schon hast.
            </p>
            <p>
              Ist dir die Auswahl am wichtigsten, schau dir S Broker an. Und wenn du sehen willst, was die anderen {ANDERE_DEPOTS} Depots können, findest du
              alle unter <TL to="/vergleich/depot">{ANKER_DEPOT}</TL>.
            </p>
          </Fliesstext>
        </section>

        <section>
          <H2 id="haeufige-fragen">Häufige Fragen</H2>
          <FragenOffen fragen={FRAGEN} />
        </section>

        <aside className="mt-16 border border-border p-5 md:p-6" aria-labelledby="ueber-den-autor">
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
                  <span className="mt-1 block text-[16px] leading-snug text-foreground">{p.text}</span>
                </Link>
              </li>
            ))}
          </ul>
        </aside>
      </BeitragsRahmen>
    </main>
  );
};

export default ScalableVsTradeRepublic;
