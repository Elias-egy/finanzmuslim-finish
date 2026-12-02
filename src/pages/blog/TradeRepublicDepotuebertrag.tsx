import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import Seo from "@/components/Seo";
import eliasPortrait from "@/assets/elias-autor.webp";
import { BIO, INSTAGRAM, LINKEDIN, LINKEDIN_FIRMA, PROFILE, SITE, TL, YOUTUBE, Werbung } from "@/components/blog/bausteine";
import {
  AufrufBlock,
  BeitragsKopf,
  BeitragsRahmen,
  DasWichtigsteListe,
  Fliesstext,
  FragenOffen,
  H2,
  InhaltLinks,
  RuhigeTabelle,
  SchlussAufruf,
  SchrittKopf,
  TitelbildBlau,
  faqSchema,
  topDrei,
  type Eintrag,
  type Frage,
} from "@/components/blog/bausteine2";
import { kostenKurz } from "@/data/kostenKurz";
import { anzahl, tradeRepublic } from "@/data/depotRatgeber";
import { SPITZE_SATZ_DEPOT } from "@/data/reihenfolgeText";
import type { RohAnbieter } from "@/data/vergleichHelfer";

/**
 * Muster 2, Wechsel-Anleitung „Trade Republic Depotübertrag“ (SEO99). Text nach ~/.claude/handoffs/seo99-setup/text-muster-2-wechsel-anleitung.md,
 * berichtigt nach pruefer-muster-2.md (02.12.2026). Nur Vorschau: noindex, nicht in der Sitemap.
 *
 * Regeln dieser Fassung:
 * - Jede Tatsache steht mit Quelle im Kommentar darüber. Alle Seiten am 02.12.2026 per curl neu gelesen.
 * - Kein Anbieter wird im Fließtext bevorzugt: Namen, Halal-Zählung, Order, Depot und Sparplan der drei vorderen Depots stehen nur in
 *   der Depot-Tabelle und kommen aus den Depot-Daten (topDrei, depotRatgeber, kostenKurz). Der Aufruf führt zum Depot-Vergleich.
 * - Wo nur Elias' eigene Trade-Republic-App die Antwort zeigt (Menüname, Ort), steht kein Menüname, sondern ein neutraler Satz und
 *   ein Kommentar „Foto und Menüname von Elias“. Bildplätze ohne echtes Foto sind herausgenommen; der Kommentar sagt, welches Foto dorthin kommt.
 *
 * Quellen (Kürzel in den Kommentaren):
 * BAFIN  bafin.de/SharedDocs/FAQs/DE/Verbraucher/GeldanlageWertpapiere/Wertpapierhandel/02_depotuebertrag.html
 * VZ     verbraucherzentrale.de/wissen/geld-versicherungen/sparen-und-anlegen/wertpapierdepot-so-fuehren-sie-es-so-koennen-sie-es-wechseln-5847 (Stand 04.02.2025)
 * VZPDF  verbraucherzentrale.de/sites/default/files/migration_files/media143261A.pdf (Checkliste „Schritt für Schritt zum neuen Wertpapierdepot“)
 * FTTR   finanztip.de/wertpapierdepot/depotwechsel/depotuebertrag-trade-republic/ (Stand 15.01.2026)
 * FTDW   finanztip.de/wertpapierdepot/depotwechsel/ (Stand 10.12.2025)
 * TRSUP  traderepublic.com/de-de/support (Seiten-Payload _payload.json, Abschnitt Bruchteile)
 * TRZINS traderepublic.com/de-de/zinsen (Seiten-Payload _payload.json, Frage „Kann ich die Zinsen deaktivieren?“)
 * SBP    smartbrokerplus.de/de-de/depotuebertrag/ (FAQ „Wie erfolgt der Depotübertrag von Trade Republic zu SMARTBROKER+?“, März 2026)
 * ESTG   gesetze-im-internet.de/estg/__43a.html
 * REPO   src/data/brokerVergleich.ts, kostenKurz.ts, zinsHinweise.ts, rangfolge.ts (DEPOT_SPITZE), reihenfolgeText.ts
 */

const PFAD = "/blog/trade-republic-depotuebertrag";
const URL_VOLL = `${SITE}${PFAD}`;
const DATUM = { text: "02.12.2026", iso: "2026-12-02T09:00:00+01:00" };

const TITEL = "Trade Republic Depotübertrag 2026 Schritt für Schritt zum neuen Broker";
const TITLE_TAG = "Trade Republic Depotübertrag 2026 Schritt für Schritt";
// Meta ohne „in der App starten“ (Menüweg ist nicht belegt, Prüfer S2); 150 bis 160 Zeichen, Hauptwort vorn, kein Doppelpunkt.
const META =
  "Trade Republic Depotübertrag 2026 in fünf Schritten. Warum er dich keinen Cent kostet und was du vor dem Umzug in dein neues Depot noch verkaufen musst.";
const UNTERZEILE = "Wie du dein Depot von Trade Republic zu einem neuen Broker umziehst und was du vorher verkaufen musst.";

/* ------------------------------------------------------------------ */
/* Daten aus dem Depot-Vergleich                                       */
/* ------------------------------------------------------------------ */

const must = <T,>(x: T | null | undefined, was: string): T => {
  if (x == null) throw new Error(`Depot-Daten fehlen: ${was}`);
  return x;
};
const tr: RohAnbieter = must(tradeRepublic as RohAnbieter | undefined, "Trade Republic");
const drei = topDrei();
if (drei.length < 3) throw new Error("Weniger als drei Depots mit Partnerlink vorn im Depot-Vergleich");

const euroText = (s: string) => s.replace(/(\d)\s?€/g, "$1 €");
const etf = (a: RohAnbieter) => must(anzahl(a, "halalEtfsFonds"), `Halal-ETFs ${a.name}`);
const GESAMT = etf(tr).y;
const vorneEtf = drei.map((d) => etf(d.anbieter).x);
const [VORNE_MIN, VORNE_MAX] = [Math.min(...vorneEtf), Math.max(...vorneEtf)];
const VORNE_SPANNE = VORNE_MIN === VORNE_MAX ? `je ${VORNE_MIN}` : `${VORNE_MIN} bis ${VORNE_MAX}`;

/** Order als Text: „1€, ab 500€: 0€“ wird „1 € unter 500 €, ab 500 € 0 €“, sonst die Kurzform mit Leerzeichen vor dem Euro-Zeichen. */
const orderText = (a: RohAnbieter) => {
  const kurz = kostenKurz(a.id, "orderkosten");
  if (!kurz) {
    // Ohne Kurzform steht die Zahl der Order aus dem Vergleich; S Broker nennt „ab“ so (sbroker.de „bereits ab 0,95 Euro“).
    return `ab ${euroText(String(a.werte.orderkosten ?? ""))}`;
  }
  const m = /^(\d+(?:,\d+)?)€, ab (\d+)€: 0€$/.exec(kurz);
  return m ? `${m[1]} € unter ${m[2]} €, ab ${m[2]} € 0 €` : euroText(kurz);
};
const sparplanText = (a: RohAnbieter) => {
  const ab = /^([\d.,]+)\s?€/.exec(String(a.werte.sparrate ?? ""))?.[1] ?? "";
  return `${euroText(String(a.werte.etfSparplanKosten ?? "0€"))}, ab ${ab} €`;
};

/**
 * Was du bei den Zinsen einstellst, je Depot (REPO zinsHinweise.ts): sbroker „Dein Guthaben auf dem Verrechnungskonto hat 0 % Zinsen.
 * Das KontoPlus ist ein eigenes Konto: Beantrage es nicht.“; smartbroker „Zinsen gibt es nur auf dem Zinskonto, das du eigens eröffnen
 * müsstest. Eröffne es nicht.“; flatex „flatex räumt dir mit dem Depot automatisch einen Kredit ein, Zinsen fallen nur an, wenn du ihn
 * nutzt. Lehne ihn in Textform ab.“
 */
const ZINSEN: Record<string, string> = {
  "s-broker-direkt-depot": "Verrechnungskonto mit 0 %, KontoPlus nicht beantragen",
  "smartbroker-plus-depot": "Zinsen nur auf eigenem Zinskonto, das nicht eröffnen",
  "flatex-depot": "Kredit kommt automatisch, in Textform ablehnen",
};

/**
 * Wie das Depot Überträge von anderen Banken annimmt. sbroker.de/service/leistungen/depotuebertrag: „Am einfachsten übertragen Sie Ihre
 * Wertpapiere zum S Broker online mit dem Depotübertrags-Service“; SBP: „die Beauftragung des Depotübertrags erfolgt über die SMARTBROKER+
 * App sowie Webapp“; flatex.de/service/formulare: „Konto-/Depotübertrag an die flatexDEGIRO Bank SE“ (Formular).
 */
const UEBERTRAG_ZU: Record<string, string> = {
  "s-broker-direkt-depot": "online mit dem Übertrags-Service",
  "smartbroker-plus-depot": "in der App",
  "flatex-depot": "mit eigenem Formular",
};

const depotZeilen = [
  { schluessel: "etf", merkmal: "Halal-ETFs und Fonds aus unserem Vergleich", werte: drei.map((d) => `${etf(d.anbieter).x} von ${etf(d.anbieter).y}`) },
  { schluessel: "depot", merkmal: "Depot im Jahr", werte: drei.map((d) => euroText(String(d.anbieter.werte.depotgebuehr ?? ""))) },
  { schluessel: "order", merkmal: "Order", werte: drei.map((d) => orderText(d.anbieter)) },
  { schluessel: "sparplan", merkmal: "ETF-Sparplan", werte: drei.map((d) => sparplanText(d.anbieter)) },
  { schluessel: "zinsen", merkmal: "Was du bei den Zinsen einstellst", werte: drei.map((d) => ZINSEN[d.anbieter.id] ?? "") },
  { schluessel: "uebertrag", merkmal: "Übertrag zu diesem Depot", werte: drei.map((d) => UEBERTRAG_ZU[d.anbieter.id] ?? "") },
  {
    schluessel: "link",
    merkmal: "Depot eröffnen",
    werte: drei.map((d) => (
      <a key={d.anbieter.id} href={d.anbieter.link} rel="sponsored nofollow" className="font-semibold text-primary underline underline-offset-[3px] hover:text-primary/80">
        {d.anbieter.name}*
      </a>
    )),
  },
];

/* ------------------------------------------------------------------ */
/* Kleinteile                                                          */
/* ------------------------------------------------------------------ */

/** Fett nur für Menü- und Knopfnamen, die eine Quelle wortgleich nennt. */
const F = ({ children }: { children: ReactNode }) => <strong className="font-semibold">{children}</strong>;

const EINTRAEGE: Eintrag[] = [
  { id: "das-wichtigste", titel: "Das Wichtigste" },
  { id: "wohin", titel: "Wohin übertragen?" },
  { id: "fuenf-schritte", titel: "Depotübertrag in fünf Schritten" },
  { id: "schritt-1", titel: "01 Neues Depot eröffnen", tief: true },
  { id: "schritt-2", titel: "02 Bruchstücke und Sparpläne", tief: true },
  { id: "schritt-3", titel: "03 Abrechnungen sichern", tief: true },
  { id: "schritt-4", titel: "04 Übertrag beauftragen", tief: true },
  { id: "schritt-5", titel: "05 Abwarten und prüfen", tief: true },
  { id: "laenger", titel: "Wenn es länger dauert" },
  { id: "danach", titel: "Nach dem Umzug" },
  { id: "fehler", titel: "Typische Fehler" },
  { id: "haeufige-fragen", titel: "Häufige Fragen" },
];

/** „Das Wichtigste“: steht nach dem ersten Absatz und wiederholt ihn nicht (Prüfer M3, M4). */
const WICHTIGSTES: string[] = [
  // VZPDF Schritt 2 und 3: „Der zweite Schritt ist die Eröffnung eines neuen Depots.“ / „Ist das neue Depot eröffnet, steht der Umzug Ihrer Wertpapiere … an.“
  "Zuerst eröffnest du das neue Depot, danach beauftragst du den Übertrag.",
  // TRSUP: „Nur ganze Aktien … können an andere Depots übertragen werden.“; FTDW: „Um den Sparplan zu übertragen, musst Du ihn zunächst bei Deinem alten Depot beenden. Anschließend kannst Du ihn direkt bei Deinem neuen Depot wieder erstellen.“
  "Nur ganze Stücke ziehen um. Bruchstücke verkaufst du vorher, deinen Sparplan legst du im neuen Depot neu an.",
  // VZPDF: „In dieser Zeit können Sie nicht über die übertragenen Wertpapiere verfügen. Also sind weder Käufe noch Verkäufe möglich.“
  "Während des Übertrags kannst du die Papiere weder kaufen noch verkaufen.",
  // REPO brokerVergleich.ts halalEtfsFonds: TR „6 von 12“ (Stand 15.09.2026), drei vordere Depots aus topDrei().
  `Von den ${GESAMT} Halal-ETFs und Fonds aus unserem Vergleich kaufst du bei Trade Republic ${etf(tr).x}, bei unseren drei vorderen Depots ${VORNE_SPANNE}.`,
];

const FRAGEN: Frage[] = [
  {
    frage: "Wie lange dauert der Depotübertrag bei Trade Republic?",
    antwort: [
      // BAFIN: „innerhalb von längstens drei Wochen ausgeführt werden soll. Ist eine Ausführung innerhalb dieser Frist nicht möglich, hat das Institut dem Kunden eine Zwischennachricht zu erteilen, in der es auch den Grund für die Verzögerung darlegt.“
      "Längstens drei Wochen soll ein Depotübertrag nach Vorgabe der BaFin dauern. Ist er dann nicht fertig, muss dir die Bank eine Zwischennachricht mit dem Grund schicken.",
      // BAFIN: „innerhalb von weiteren fünf Arbeitstagen keine (nachvollziehbare) Zwischennachricht … bei Ihrer Bank über die Verzögerung beschweren … auch an die BaFin wenden“
      "Kommt auch nach fünf weiteren Arbeitstagen keine, beschwerst du dich bei der Bank und danach bei der BaFin.",
    ],
  },
  {
    frage: "Was kostet der Depotübertrag bei Trade Republic?",
    antwort: [
      // VZ: „Ihre alte Bank darf Ihnen keine Gebühren für den Wechsel in Rechnung stellen. Das hat der Bundesgerichtshof im Jahr 2004 entschieden.“ / „falls sich wegen des Depotwechsels die Lagerstelle für ausländische Wertpapiere ändert“
      "Nichts. Der Bundesgerichtshof hat 2004 entschieden, dass eine Bank für den Depotwechsel keine Gebühren verlangen darf. Kosten von Dritten darf sie aber weitergeben.",
      // FTTR: „Nach Aussage von Trade Republic kommt dies aber nur sehr selten vor. Wenn Du unsicher bist und beispielsweise viele exotische Wertpapiere hast, frag lieber vor dem Umzugsauftrag beim Kundenservice nach.“
      "Das kommt laut Trade Republic sehr selten vor. Hast du viele exotische Papiere, frag vor dem Übertrag beim Kundenservice nach.",
    ],
  },
  {
    frage: "Kann ich mein Trade Republic Depot übertragen, ohne zu verkaufen?",
    antwort: [
      // FTDW: „Beim Depotübertrag fallen keine Steuern an, weil sich nur der Lagerort ändert.“
      "Ja. Deine ganzen Wertpapiere ziehen ins neue Depot um, ohne dass du sie verkaufst. Steuern fallen dabei nicht an, weil sich nur der Lagerort ändert.",
      // TRSUP und FTTR („4,7 oder 0,9 Anteile … Diese musst Du daher vorher bei Deinem alten Anbieter verkaufen.“)
      "Verkaufen musst du nur die Bruchstücke, also die Anteile hinter dem Komma aus deinen Sparplänen. Die werden nicht übertragen.",
    ],
  },
  {
    frage: "Wie kann ich ein Depot zu Trade Republic übertragen?",
    antwort: [
      // FTTR: „Unter „Wertpapierdepot transferieren“ findest Du ein Formular, das für Deinen bisherigen Anbieter gedacht ist. Du lädst es herunter … Unterschrieben sendest Du es anschließend per Mail oder Post an Deinen bisherigen Anbieter.“
      "Mit dem Formular von Trade Republic. Laut Finanztip lädst du es in der App herunter und schickst es unterschrieben an deine bisherige Bank.",
      // FTTR: „Du kannst zu Trade Republic alle Wertpapiere übertragen, die dort handelbar sind.“ / „Aktiv gemanagte Fonds sind nicht handelbar und lassen sich daher nicht übertragen.“
      "Übertragen kannst du nur Wertpapiere, die bei Trade Republic handelbar sind. Aktiv gemanagte Fonds gehen nicht, Bruchstücke verkaufst du vorher.",
    ],
  },
  {
    frage: "Werden meine Kaufkurse beim Depotübertrag mitgeschickt?",
    antwort: [
      // ESTG Abs. 2 Satz 3 (Anschaffungsdaten mitteilen) und Satz 7 („nach 30 Prozent der Einnahmen aus der Veräußerung“)
      "Ja. Das Einkommensteuergesetz verpflichtet die alte Bank, der neuen die Kaufdaten mitzuteilen. Fehlen sie, bemisst die Bank die Steuer beim Verkauf pauschal nach 30 Prozent des Erlöses.",
      // FTDW: „Es kann daher passieren, dass die Bank die Kurse erst ein paar Tage nach den Papieren in Dein Depot einbucht.“
      "Prüf deshalb nach dem Übertrag die Kaufkurse und heb deine Kaufabrechnungen auf. Die Daten kommen oft ein paar Tage nach den Papieren.",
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
      mainEntityOfPage: URL_VOLL,
      url: URL_VOLL,
      author: { "@id": `${SITE}/ueber-mich#elias` },
      publisher: { "@id": `${SITE}/#organization` },
      isPartOf: { "@type": "Blog", "@id": `${SITE}/blog#blog`, name: "finanzmuslim Blog", url: `${SITE}/blog` },
      datePublished: DATUM.iso,
      dateModified: DATUM.iso,
      inLanguage: "de-DE",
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

/** Autorbox vor dem Schluss (Bauplan Ablauf Wechsel-Anleitung „11. Autorbox“, Prüfer M8); Aufbau wie in GeschaeftskontoFuerMuslime. */
const Autorbox = () => (
  <aside className="mt-12 max-w-[760px] border border-border p-5 md:p-6" aria-labelledby="ueber-den-autor">
    <p id="ueber-den-autor" className="text-[14px] font-extrabold uppercase tracking-[0.14em] text-foreground">
      Über den Autor
    </p>
    <div className="mt-3 flex flex-col gap-4 sm:flex-row">
      <img src={eliasPortrait} alt="Elias El-Gendy" width={72} height={72} loading="lazy" className="h-[72px] w-[72px] shrink-0 object-cover" />
      <div>
        <p className="text-[17px] font-semibold text-foreground">
          <Link to="/ueber-mich" className="hover:text-primary">
            Elias El-Gendy
          </Link>
        </p>
        <p className="mt-1 text-[16px] leading-[26px] text-foreground">{BIO}</p>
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
);

/* ------------------------------------------------------------------ */
/* Seite                                                               */
/* ------------------------------------------------------------------ */

const TradeRepublicDepotuebertrag = () => (
  <main className="bg-background">
    <Seo title={TITLE_TAG} description={META} path={PFAD} noindex jsonLd={graph()} />
    <BeitragsRahmen
      kopf={
        <BeitragsKopf
          variante="bild-rechts"
          rubrik="Depot"
          titel={TITEL}
          untertitel={UNTERZEILE}
          bild={<TitelbildBlau zeilen={["Trade Republic", "neues Depot"]} trenner="→" alt="Umzug des Depots von Trade Republic in ein neues Depot" />}
          veroeffentlicht={DATUM}
          aktualisiert={DATUM}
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
        <SchlussAufruf
          oberzeile="Dein nächster Schritt"
          titel={
            <>
              Erst das Ziel,
              <br />
              dann der Umzug
            </>
          }
          satz="Sieh dir unsere vorderen Depots an und eröffne das, in das deine Wertpapiere ziehen sollen."
          knopfText="Depots vergleichen"
          ziel="/vergleich/depot"
          danach="Öffnet unseren Depot-Vergleich."
        />
      }
    >
      <Fliesstext>
        {/* VZPDF (erst neues Depot, dann Umzug); VZ („Das hat der Bundesgerichtshof im Jahr 2004 entschieden“); BAFIN („längstens drei Wochen“). */}
        <p>
          Den Trade Republic Depotübertrag beauftragst du, sobald dein neues Depot steht. Für dich ist er kostenlos. Nach Vorgabe der BaFin
          soll er längstens drei Wochen dauern.
        </p>
      </Fliesstext>

      <DasWichtigsteListe punkte={WICHTIGSTES} />

      <Fliesstext>
        {/* VZ: „Ein häufiger Grund … ist die Höhe der Gebühren.“; REPO brokerVergleich.ts TR „orderkosten“: „1€“. */}
        <p>
          Warum ziehen Leute überhaupt mit ihrem Depot um? Die Verbraucherzentrale nennt die Höhe der Gebühren als häufigen Grund. Bei Trade
          Republic kostet eine Order {euroText(String(tr.werte.orderkosten ?? ""))}.
        </p>
        <p>
          Für Muslime zählt zusätzlich die Auswahl. Wer einen bestimmten Halal ETF als Sparplan will, braucht ein Depot, das ihn führt.
        </p>
        {/* TRZINS: „Aktiviere die Zinsfunktion in der App und erhalte Zinsen auf dein gesamtes Cash.“; REPO zinsHinweise trade-republic „Lass sie aus.“ */}
        <p>
          Dazu kommen die Zinsen. Trade Republic zahlt Zinsen auf dein Cash, sobald du die Zinsfunktion in der App einschaltest. Wer keine
          Zinsen will, lässt sie aus.
        </p>
      </Fliesstext>

      <RuhigeTabelle
        beschriftung="Die fünf Schritte des Depotübertrags"
        merkmalTitel="Schritt"
        spalten={["Was du tust"]}
        zeilen={[
          { schluessel: "01", merkmal: "01 Neues Depot eröffnen", werte: ["Prüfen, ob es deine Papiere handelt, und die Depotnummer notieren"] },
          { schluessel: "02", merkmal: "02 Aufräumen", werte: ["Bruchstücke verkaufen, Sparpläne und offene Limit-Orders beenden"] },
          { schluessel: "03", merkmal: "03 Abrechnungen sichern", werte: ["Kaufabrechnungen und Portfolioauszüge herunterladen"] },
          { schluessel: "04", merkmal: "04 Übertrag beauftragen", werte: ["Den Weg mit dem neuen Broker klären, Antrag ausfüllen, Angaben prüfen"] },
          { schluessel: "05", merkmal: "05 Abwarten und prüfen", werte: ["Einbuchung abwarten, dann die Kaufkurse im neuen Depot prüfen"] },
        ]}
      />

      <Fliesstext>
        {/* VZPDF: „In dieser Zeit können Sie nicht über die übertragenen Wertpapiere verfügen.“ */}
        <p>
          Die ersten vier Schritte erledigst du selbst. Danach arbeiten die Banken, und du wartest, bis deine Papiere im neuen Depot ankommen.
        </p>
        {/* VZ: Gebührenverbot BGH 2004; „Herausgabe der Wertpapiere, die sie im Auftrag des Kunden verwahrt hat“. */}
        <p>
          Ein Depotwechsel bei Trade Republic kostet dich nichts. Der Bundesgerichtshof hat 2004 entschieden, dass die alte Bank dafür keine
          Gebühren verlangen darf.
        </p>
        {/* VZ: Lagerstelle für ausländische Wertpapiere; FTTR: „Nach Aussage von Trade Republic kommt dies aber nur sehr selten vor.“ */}
        <p>
          Kosten, die Dritte in Rechnung stellen, darf sie weitergeben. Das kann passieren, wenn sich für ausländische Wertpapiere die
          Lagerstelle ändert.
        </p>
      </Fliesstext>

      <section>
        <H2 id="wohin">Wohin übertragen?</H2>
        <Fliesstext>
          {/* Aufbau nach Prüfer S8: erst das Ziel wählen, dann die Schritte. */}
          <p>
            Bevor du etwas beauftragst, brauchst du das neue Depot. In der Tabelle stehen die drei vorderen Depots aus unserem Depot-Vergleich.
          </p>
          {/* Wortgleich wie im Depot-Vergleich (REPO reihenfolgeText.ts SPITZE_SATZ_DEPOT), Prüfer S6. */}
          <p>{SPITZE_SATZ_DEPOT}</p>
        </Fliesstext>
        <RuhigeTabelle
          beschriftung="Die drei vorderen Depots: Halal-ETFs, Kosten, Zinsen und wie der Übertrag zu ihnen läuft"
          spalten={drei.map((d) => d.anbieter.name)}
          zeilen={depotZeilen}
          quelle={
            <span className="flex flex-wrap items-center gap-x-2">
              <Werbung />
              <span>* Eröffnest du über meinen Link ein Depot, bekomme ich eine Provision, ohne Mehrkosten für dich.</span>
            </span>
          }
        />
        <Fliesstext>
          {/* REPO brokerVergleich.ts: Stände 15.09. bis 11.11.2026; TR „6 von 12“ und „orderkosten“ „1€“ (Prüfer L3). */}
          <p>
            Zahlen aus unserem Depot-Vergleich, nachgesehen zwischen September und November 2026. Bei Trade Republic sind es {etf(tr).x} von{" "}
            {etf(tr).y} Halal-ETFs und Fonds, eine Order kostet dort {euroText(String(tr.werte.orderkosten ?? ""))}.
          </p>
          <p>
            Wie sich die Depots von Trade Republic unterscheiden, steht in unserem Beitrag zur{" "}
            <TL to="/blog/trade-republic-alternative">Trade Republic Alternative</TL>.
          </p>
        </Fliesstext>
      </section>

      <AufrufBlock
        variante="voll"
        oberzeile="Bevor du überträgst"
        titel="Wohin mit deinem Depot?"
        satz="Im Depot-Vergleich siehst du alle Depots mit Orderkosten und der Zahl der Halal-ETFs."
        knopfText="Ziel-Depot wählen"
        ziel="/vergleich/depot"
        danach="Öffnet unseren Depot-Vergleich."
      />

      <section>
        <H2 id="fuenf-schritte">Depotübertrag Trade Republic in fünf Schritten</H2>
        <Fliesstext>
          <p>So ziehst du deine Wertpapiere von Trade Republic in dein neues Depot.</p>
        </Fliesstext>

        <SchrittKopf id="schritt-1" nummer={1} titel="Neues Depot eröffnen und Depotnummer notieren" />
        <Fliesstext>
          {/* FTDW: „Die meisten Banken und Broker akzeptieren nur Wertpapiere, die bei ihnen handelbar sind“ / „Prüfe daher vor dem Depotwechsel, ob Deine Wertpapiere beim neuen Anbieter handelbar sind.“ */}
          <p>
            Eröffne zuerst dein neues Depot. Prüf vorher, ob es deine Wertpapiere handelt. Was ein Broker nicht handelt, nimmt er beim Übertrag
            meist nicht an.
          </p>
          {/* SBP: „Im nächsten Schritt gibst du die Empfängerdaten deines … Depots ein.“; FTTR (Formular): „Du trägst nur noch Deine neue Depotnummer ein.“ */}
          <p>Notier dir danach die Depotnummer deines neuen Depots. Du trägst sie im Antrag als Empfänger ein.</p>
        </Fliesstext>
        {/* Bild entfernt (Prüfer S5, L4). Hierher kommt: Elias' Bildschirmfoto der App seines neuen Brokers mit der Depotnummer, Nummer geschwärzt. */}

        <SchrittKopf id="schritt-2" nummer={2} titel="Bruchstücke verkaufen und Sparpläne beenden" />
        <Fliesstext>
          {/* FTTR: „beispielsweise 4,7 oder 0,9 Anteile eines Wertpapiers“; TRSUP: „Nur ganze Aktien bieten Stimmrechte und können an andere Depots übertragen werden.“ */}
          <p>
            Über Sparpläne kaufst du bei Trade Republic oft Bruchteile, etwa 4,7 Anteile. Laut Trade Republic können nur ganze Aktien an andere
            Depots übertragen werden.
          </p>
          {/* FTTR: „Diese musst Du daher vorher bei Deinem alten Anbieter verkaufen.“ */}
          <p>Willst du bei Trade Republic ganz aufhören, verkaufst du die Bruchstücke vorher.</p>
          {/* FTTR: „Beende Sparpläne oder offene Limit-Orders im alten Depot, wenn Du die betreffenden Wertpapiere übertragen willst.“ / „Was Du bisher im Rahmen des Sparplans gekauft hast, gilt als Dein normaler Wertpapierbestand“ */}
          <p>
            Beende auch die Sparpläne und offenen Limit-Orders für die Papiere, die umziehen. Was dein Sparplan bisher gekauft hat, ist normaler
            Bestand und zieht mit um.
          </p>
        </Fliesstext>
        {/* Bild entfernt (Prüfer S5, L4). Hierher kommt: Elias' Bildschirmfoto einer Position im Trade-Republic-Portfolio mit Nachkommastellen in der Stückzahl. */}

        <SchrittKopf id="schritt-3" nummer={3} titel="Kaufabrechnungen sichern" />
        <Fliesstext>
          {/* FTTR: „Du findest sie unter „Dokumente“, wenn Du auf Dein Profil … in der App klickst und runterscrollst. Relevant für Dein Depot sind die „Portfolioauszüge“.“ Links oder rechts oben ist strittig (FTTR „oben links“, SBP „oben rechts“), darum ohne Ortsangabe. Foto und Menüname von Elias. */}
          <p>
            Lade deine Kaufabrechnungen und Portfolioauszüge herunter. Laut Finanztip findest du sie in der App in deinem Profil unter{" "}
            <F>Dokumente</F>.
          </p>
          {/* FTTR: „nach der Depotkündigung hast Du oft keinen Zugriff mehr auf Dein Postfach. Die Abrechnungen brauchst Du, um die steuerlichen Einstandskurse … nachweisen zu können“ */}
          <p>
            Nach einer Kündigung kommst du oft nicht mehr an dein Postfach. Mit den Abrechnungen weist du später nach, zu welchen Kursen du
            gekauft hast.
          </p>
        </Fliesstext>
        {/* Bild entfernt. Hierher kommt: Elias' Bildschirmfoto von Profil, Dokumente mit den Portfolioauszügen in seiner Trade-Republic-App. */}

        <SchrittKopf id="schritt-4" nummer={4} titel="Übertrag beauftragen" />
        <Fliesstext>
          {/* VZPDF: „Manche Institute bieten einen Depot-Umzugsservice an … Sie können den Übertrag der Wertpapiere aber auch selbst bei Ihrem alten Anbieter veranlassen.“ */}
          <p>
            Für den Auftrag gibt es zwei Wege. Manche Broker bieten einen Umzugsservice an. Du kannst den Übertrag aber auch selbst bei Trade
            Republic veranlassen.
          </p>
          {/* FTTR: „Willst Du von Trade Republic zu einem anderen Depotanbieter wechseln, nutzt Du dafür am besten das Formular des neuen Anbieters.“ */}
          <p>
            Welcher Weg bei Trade Republic gilt, beschreiben die Ratgeber nicht gleich. Finanztip rät auf seiner Seite zu Trade Republic zum
            Formular deines neuen Brokers.
          </p>
          {/* FTDW: „Manche Depotanbieter wie Trade Republic bestehen darauf, dass Du ihr eigenes Formular nutzt, wenn Du Wertpapiere von ihnen weg übertragen willst.“
              Ebenso SBP: „Der Depotübertrag muss zwingend bei Trade Republic erfasst und beauftragt werden.“ Trade Republics eigene Hilfe ließ sich am 02.12.2026 nicht lesen
              (support.traderepublic.com leitet auf die allgemeine Support-Seite um). Foto und Menüname von Elias: ob und wo die App einen Wertpapierübertrag nach außen anbietet. */}
          <p>
            In seinem Ratgeber zum Depotwechsel schreibt Finanztip dagegen, dass Trade Republic auf dem eigenen Formular besteht. Frag deshalb
            vorher deinen neuen Broker, welchen Weg er vorsieht.
          </p>
          {/* FTTR: „Hat dieser keines, kannst Du Dich auch an den Kundenservice von Trade Republic wenden. Dort erhältst Du dann ein Formular zum Wechsel. Das kannst Du ausdrucken, unterschreiben und dann eingescannt per E-Mail an Trade Republic senden.“ */}
          <p>
            Hat dein neuer Broker kein Formular, bekommst du eins beim Kundenservice von Trade Republic. Du unterschreibst es und schickst es
            eingescannt per Mail an Trade Republic.
          </p>
          {/* SBP: „ob du dein gesamtes Depot oder nur einzelne Positionen übertragen möchtest“ / „die Empfängerdaten“; FTDW: „solltest Du die Angaben in Deinem Wechselantrag sorgfältig prüfen“ */}
          <p>
            Im Antrag legst du fest, ob dein ganzes Depot umzieht oder nur einzelne Papiere. Als Empfänger trägst du dein neues Depot aus Schritt
            01 ein.
          </p>
          <p>Prüf alle Angaben genau, bevor du den Antrag abschickst. So verzögert sich der Übertrag nicht wegen eines Tippfehlers.</p>
          {/* ESTG Abs. 3 Satz 6: „Überträgt der Gläubiger … vollständig auf ein anderes Depot, hat die abgebende auszahlende Stelle … auf Verlangen des Gläubigers … die Höhe des nicht ausgeglichenen Verlusts mitzuteilen“ */}
          <p>
            Ziehst du alle Wertpapiere um, kann dein Verlusttopf mit. Darin merkt sich die Bank Verluste und verrechnet sie mit späteren Gewinnen.
            Das musst du bei der Bank verlangen.
          </p>
        </Fliesstext>
        {/* Bild entfernt (Prüfer S2, S5). Hierher kommen: Elias' Bildschirmfotos aus seiner Trade-Republic-App vom Weg zum Übertrag nach außen
            (falls es ihn gibt) und von der Wahl „ganzes Depot oder einzelne Positionen“ mit Empfängerdaten, Nummern geschwärzt, nicht absenden. */}

        <SchrittKopf id="schritt-5" nummer={5} titel="Einbuchung abwarten und Kaufkurse prüfen" />
        <Fliesstext>
          {/* VZPDF: „Also sind weder Käufe noch Verkäufe möglich.“ */}
          <p>Jetzt arbeiten die Banken. In dieser Zeit kannst du die Papiere, die umziehen, weder kaufen noch verkaufen.</p>
          {/* ESTG Abs. 2 Satz 3 (Anschaffungsdaten mitteilen); FTDW: „Der Übertrag der Einstandskurse geschieht getrennt von den Wertpapieren … erst ein paar Tage nach den Papieren“ */}
          <p>
            Sind die Papiere im neuen Depot, prüf die Kaufkurse. Die alte Bank muss sie der neuen mitteilen, oft kommen sie ein paar Tage nach den
            Papieren.
          </p>
          {/* FTDW: „frag nach drei Wochen bei der abgebenden Bank nach. Sie muss Dir erklären, woran es liegt und ist auch erster Ansprechpartner, wenn etwas nicht korrekt übertragen wurde.“ */}
          <p>
            Stimmt ein Kurs nicht, wendest du dich zuerst an die abgebende Bank, also an Trade Republic. Deine Abrechnungen aus Schritt 03 zeigen
            den richtigen Kurs.
          </p>
          {/* FTDW: „Dafür musst Du nicht warten, bis das Wertpapier dort eingebucht wurde. Denn ein Wertpapiersparplan bezieht sich immer auf zukünftige Käufe“ */}
          <p>
            Deinen Sparplan legst du im neuen Depot neu an. Dafür musst du nicht warten, bis die Papiere eingebucht sind, denn ein Sparplan
            betrifft nur künftige Käufe.
          </p>
        </Fliesstext>
        {/* Bild entfernt. Hierher kommt: Elias' Bildschirmfoto einer Bestätigung oder eines Status des Übertrags (Mail oder App), falls es eins gibt. */}
      </section>

      <AufrufBlock
        variante="zeile"
        titel="Noch unsicher, welches Depot es wird?"
        satz="Im Depot-Vergleich siehst du alle Depots nebeneinander."
        knopfText="Depots vergleichen"
        ziel="/vergleich/depot"
      />

      <section>
        <H2 id="laenger">Wenn der Übertrag länger dauert</H2>
        <Fliesstext>
          {/* FTDW: „Die größte deutsche Verwahrstelle ist Clearstream … Ist ein Wertpapier dort hinterlegt, klappt der Übertrag in der Regel sehr schnell“ */}
          <p>
            Wie schnell es geht, hängt davon ab, wo deine Wertpapiere lagern. Liegen sie bei Clearstream, der größten deutschen Verwahrstelle,
            klappt der Übertrag laut Finanztip meist schnell.
          </p>
          {/* FTTR: „Laut Bafin kommt es vor allem dann zu Verzögerungen, wenn ausländischer Partner beteiligt sind“ / „So stimmen Depotanbieter die Lieferwege einer Wertpapierübertragung per manuell verfassten E-Mails mit Abwicklungsdienstleistern im Ausland ab.“ */}
          <p>
            Langsamer wird es, wenn Stellen im Ausland beteiligt sind. Laut BaFin stimmen Banken solche Überträge oft noch per Mail von Hand ab.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id="danach">Nach dem Umzug</H2>
        <Fliesstext>
          {/* VZPDF Schritt 4: „Schließen Sie das alte Depot nach dem Wechsel. Nach dem Übertrag Ihrer Wertpapiere können Sie das Depot bei Ihrer alten Bank … kündigen.“ / „Die Fristen für eine Kündigung des alten Depots entnehmen Sie bitte dem Depotvertrag.“ */}
          <p>
            Ob du dein Depot bei Trade Republic danach kündigst, entscheidest du selbst. Die Verbraucherzentrale nennt die Kündigung als letzten
            Schritt, nach dem Übertrag.
          </p>
          {/* VZPDF (Fristen im Depotvertrag); FTTR: „nach der Kündigung kommst Du nicht mehr an sie heran“ */}
          <p>Die Frist steht in deinem Depotvertrag. Sichere vorher deine Kaufabrechnungen wie in Schritt 03.</p>
          {/* TRZINS: „Aktiviere die Zinsfunktion in der App und erhalte Zinsen auf dein gesamtes Cash.“ Ob das Guthaben beim Übertrag mitgeht, steht in keiner Quelle (Frage an Elias). */}
          <p>
            Behältst du dein Konto bei Trade Republic, sieh nach, ob die Zinsfunktion aus ist. Zinsen gibt es dort nur, wenn du sie einschaltest.
          </p>
          {/* TRZINS: „indem du zum Tab „Cash“ > Kachel „Zinsen“ > „Verwalten“ > „Deaktivieren“ navigierst. Wenn du sie deaktivierst, erhältst du auf nicht investiertes Cash keine Zinsen mehr.“ */}
          <p>
            Abschalten kannst du sie laut Trade Republic unter <F>Cash</F>, dann die Kachel <F>Zinsen</F>, dann <F>Verwalten</F> und{" "}
            <F>Deaktivieren</F>. Danach bekommst du auf nicht investiertes Cash keine Zinsen mehr.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id="fehler">Typische Fehler beim Übertrag</H2>
        <Fliesstext>
          <ul>
            {/* FTDW und FTTR beschreiben den Weg verschieden, siehe Schritt 04. */}
            <li>Den Weg nicht vorher mit dem neuen Broker klären.</li>
            {/* TRSUP, FTTR */}
            <li>Bruchstücke vergessen. Sie ziehen nicht mit um.</li>
            {/* FTTR: Sparpläne beenden */}
            <li>Den Sparplan bei Trade Republic weiterlaufen lassen.</li>
            {/* FTDW: „Wertpapiere, die Du zeitnah verkaufen willst, solltest Du nicht übertragen.“ */}
            <li>Ein Papier übertragen, das du in den nächsten Wochen verkaufen willst.</li>
            {/* FTDW: nur Handelbares */}
            <li>Ein Papier übertragen, das der neue Broker nicht handelt.</li>
            {/* FTTR: Kaufabrechnungen vor der Kündigung sichern */}
            <li>Das alte Depot kündigen, bevor die Kaufabrechnungen gesichert sind.</li>
          </ul>
        </Fliesstext>
      </section>

      <section>
        <H2 id="haeufige-fragen">Häufige Fragen</H2>
        <FragenOffen fragen={FRAGEN} />
      </section>

      <Autorbox />
    </BeitragsRahmen>
  </main>
);

export default TradeRepublicDepotuebertrag;
