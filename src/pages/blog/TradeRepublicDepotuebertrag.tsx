import type { ReactNode } from "react";
import Seo from "@/components/Seo";
import { BIO, INSTAGRAM, LINKEDIN_FIRMA, PROFILE, SITE, TL, YOUTUBE, DasWichtigste, H2, Werbung } from "@/components/blog/bausteine";
import {
  AufrufBlock,
  BeitragsKopf,
  BeitragsRahmen,
  BildMitUnterzeile,
  Fliesstext,
  FragenOffen,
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
import type { RohAnbieter } from "@/data/vergleichHelfer";

/**
 * Muster 2, Wechsel-Anleitung „Trade Republic Depotübertrag“ (SEO99, Text: ~/.claude/handoffs/seo99-setup/text-muster-2-wechsel-anleitung.md,
 * wortgleich übernommen). Nur Vorschau: noindex, nicht in der Sitemap. Namen, Halal-Zählung, Order, Depot und Sparplan der drei vorderen
 * Depots kommen aus den Depot-Daten (topDrei, depotRatgeber, kostenKurz), nicht aus dem Text. Stellen „[Elias: …]“ und „[LINK: …]“
 * stehen als sichtbar markierte Lücke im Text, die fünf Bild-Plätze zeigen den Platzhalter von BildMitUnterzeile.
 */

const PFAD = "/blog/trade-republic-depotuebertrag";
const URL_VOLL = `${SITE}${PFAD}`;
const DATUM = { text: "02.12.2026", iso: "2026-12-02T09:00:00+01:00" };

const TITEL = "Trade Republic Depotübertrag 2026 Schritt für Schritt zum neuen Broker";
const TITLE_TAG = "Trade Republic Depotübertrag 2026 Schritt für Schritt";
const META =
  "Trade Republic Depotübertrag 2026 in fünf Schritten. Wo du ihn in der App startest und warum Bruchstücke und Sparpläne nicht mit ins neue Depot umziehen.";
const UNTERZEILE = "Wie du dein Depot aus der Trade-Republic-App zu einem neuen Broker umziehst und was du vorher verkaufen musst.";

/* ------------------------------------------------------------------ */
/* Daten aus dem Depot-Vergleich                                       */
/* ------------------------------------------------------------------ */

const must = <T,>(x: T | null | undefined, was: string): T => {
  if (x == null) throw new Error(`Depot-Daten fehlen: ${was}`);
  return x;
};
const tr: RohAnbieter = must(tradeRepublic as RohAnbieter | undefined, "Trade Republic");
const drei = topDrei();
const [d1, d2, d3] = [drei[0]?.anbieter, drei[1]?.anbieter, drei[2]?.anbieter];
if (!d1 || !d2 || !d3) throw new Error("Weniger als drei Depots mit Partnerlink vorn im Depot-Vergleich");

const reihe = (teile: string[]) => (teile.length > 1 ? `${teile.slice(0, -1).join(", ")} und ${teile[teile.length - 1]}` : (teile[0] ?? ""));
const euroText = (s: string) => s.replace(/(\d)\s?€/g, "$1 €");
const etf = (a: RohAnbieter) => must(anzahl(a, "halalEtfsFonds"), `Halal-ETFs ${a.name}`);
/** „11“ oder „alle 12“, wie der Satz „bei S Broker 11 und bei flatex alle 12“ es braucht. */
const kaufstBei = (a: RohAnbieter) => (etf(a).x === etf(a).y ? `alle ${etf(a).y}` : String(etf(a).x));
const GESAMT = etf(d1).y;

/** Order als Text: „1€, ab 500€: 0€“ wird „1 € unter 500 €, ab 500 € 0 €“, sonst die Kurzform mit Leerzeichen vor dem Euro-Zeichen. */
const orderText = (a: RohAnbieter) => {
  const kurz = kostenKurz(a.id, "orderkosten");
  if (!kurz) {
    // Ohne Kurzform steht die Zahl der Order aus dem Vergleich; S Broker nennt „ab“ so im Text (Q10 „bereits ab 0,95 Euro“).
    return `ab ${euroText(String(a.werte.orderkosten ?? ""))}`;
  }
  const m = /^(\d+(?:,\d+)?)€, ab (\d+)€: 0€$/.exec(kurz);
  return m ? `${m[1]} € unter ${m[2]} €, ab ${m[2]} € 0 €` : euroText(kurz);
};
const sparplanText = (a: RohAnbieter) => {
  const ab = /^([\d.,]+)\s?€/.exec(String(a.werte.sparrate ?? ""))?.[1] ?? "";
  return `${euroText(String(a.werte.etfSparplanKosten ?? "0€"))}, ab ${ab} €`;
};
const EINSTELLEN: Record<string, string> = {
  "s-broker-direkt-depot": "KontoPlus nicht beantragen",
  "smartbroker-plus-depot": "Zinskonto nicht eröffnen",
  "flatex-depot": "Kredit in Textform ablehnen",
};

const depotZeilen = [
  { schluessel: "etf", merkmal: "Halal-ETFs und Fonds aus unserem Vergleich", werte: drei.map((d) => `${etf(d.anbieter).x} von ${etf(d.anbieter).y}`) },
  { schluessel: "depot", merkmal: "Depot im Jahr", werte: drei.map((d) => euroText(String(d.anbieter.werte.depotgebuehr ?? ""))) },
  { schluessel: "order", merkmal: "Order", werte: drei.map((d) => orderText(d.anbieter)) },
  { schluessel: "sparplan", merkmal: "ETF-Sparplan", werte: drei.map((d) => sparplanText(d.anbieter)) },
  { schluessel: "einstellen", merkmal: "Was du einstellst", werte: drei.map((d) => EINSTELLEN[d.anbieter.id] ?? "") },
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

/** Sichtbar markierte Lücke für Elias („[Elias: …]“, „[LINK: …]“), fällt beim Ausfüllen weg. */
const Luecke = ({ children }: { children: ReactNode }) => (
  <span data-luecke className="rounded bg-accent px-1 text-primary">
    [{children}]
  </span>
);
const F = ({ children }: { children: ReactNode }) => <strong className="font-semibold">{children}</strong>;

const EINTRAEGE: Eintrag[] = [
  { id: "das-wichtigste", titel: "Das Wichtigste" },
  { id: "fuenf-schritte", titel: "Depotübertrag Trade Republic in fünf Schritten" },
  { id: "schritt-1", titel: "Neues Depot eröffnen und Depotnummer notieren", tief: true },
  { id: "schritt-2", titel: "Bruchstücke verkaufen und Sparpläne beenden", tief: true },
  { id: "schritt-3", titel: "Übertrag in der Trade-Republic-App starten", tief: true },
  { id: "schritt-4", titel: "Wertpapiere wählen und Empfänger eintragen", tief: true },
  { id: "schritt-5", titel: "Einbuchung abwarten und Kaufkurse prüfen", tief: true },
  { id: "nicht-mit", titel: "Was nicht mit umzieht" },
  { id: "wohin", titel: "Wohin übertragen?" },
  { id: "fehler", titel: "Typische Fehler beim Übertrag" },
  { id: "erst-depot", titel: "Erst das neue Depot, dann der Übertrag" },
  { id: "haeufige-fragen", titel: "Häufige Fragen" },
];

const WICHTIGSTES: { lead: string; text: ReactNode }[] = [
  {
    lead: "Den Übertrag weg von Trade Republic startest du selbst in der Trade-Republic-App, sobald dein neues Depot steht.",
    text: "Ein Antrag nur beim neuen Broker reicht nicht.",
  },
  {
    lead: "Für dich ist der Übertrag kostenlos.",
    text: "Nur Kosten von Dritten, etwa bei Wertpapieren mit Lagerstelle im Ausland, darf eine Bank weitergeben.",
  },
  {
    lead: "Nach Vorgabe der BaFin soll ein Depotübertrag längstens drei Wochen dauern.",
    text: "So lange kannst du die Papiere nicht verkaufen.",
  },
  {
    lead: "Nur ganze Stücke ziehen um.",
    text: "Bruchstücke aus Sparplänen verkaufst du vorher, deinen Sparplan legst du im neuen Depot neu an.",
  },
  {
    lead: `Von den ${GESAMT} Halal-ETFs und Fonds aus unserem Vergleich kaufst du bei Trade Republic ${etf(tr).x}, bei ${d1.name} ${kaufstBei(d1)} und bei ${d3.name} ${kaufstBei(d3)}.`,
    text: "",
  },
];

const FRAGEN: Frage[] = [
  {
    frage: "Wie lange dauert der Depotübertrag bei Trade Republic?",
    antwort:
      "Längstens drei Wochen soll ein Depotübertrag nach Vorgabe der BaFin dauern. Smartbroker+ nennt für Überträge im Inland in der Regel zwei bis drei Wochen. Ist der Übertrag nach drei Wochen nicht fertig, muss dir die Bank eine Zwischennachricht mit Grund schicken. Kommt auch nach fünf weiteren Arbeitstagen keine, beschwerst du dich bei der Bank und danach bei der BaFin.",
  },
  {
    frage: "Was kostet der Depotübertrag bei Trade Republic?",
    antwort:
      "Nichts. Der Bundesgerichtshof hat 2004 entschieden, dass eine Bank für den Depotwechsel keine Gebühren verlangen darf. Kosten von Dritten darf sie aber weitergeben, etwa wenn sich für ausländische Wertpapiere die Lagerstelle ändert. Das kommt selten vor. Hast du viele exotische Papiere, frag vor dem Übertrag beim Kundenservice nach.",
  },
  {
    frage: "Kann ich mein Trade Republic Depot übertragen, ohne zu verkaufen?",
    antwort:
      "Ja. Deine ganzen Wertpapiere ziehen ins neue Depot um, ohne dass du sie verkaufst. Steuern fallen dabei nicht an, weil sich nur der Lagerort ändert. Verkaufen musst du nur die Bruchstücke, also die Anteile hinter dem Komma aus deinen Sparplänen. Die werden nicht übertragen.",
  },
  {
    frage: "Wie kann ich ein Depot zu Trade Republic übertragen?",
    antwort:
      "Mit dem Formular von Trade Republic. Du lädst es in der App herunter und schickst es ausgefüllt und unterschrieben an deine bisherige Bank. Übertragen kannst du nur Wertpapiere, die bei Trade Republic handelbar sind, aktiv gemanagte Fonds gehen nicht. Bruchstücke verkaufst du vorher beim alten Anbieter.",
  },
  {
    frage: "Werden meine Kaufkurse beim Depotübertrag mitgeschickt?",
    antwort:
      "Ja. Das Einkommensteuergesetz verpflichtet die alte Bank, der neuen die Anschaffungsdaten mitzuteilen. Fehlen sie, bemisst die Bank die Steuer beim Verkauf pauschal nach 30 Prozent des Verkaufserlöses. Prüfe deshalb nach dem Übertrag die Kaufkurse und heb deine Kaufabrechnungen auf. Die Daten kommen oft ein paar Tage nach den Papieren.",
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
          bild={<TitelbildBlau logos={drei.map((d) => ({ name: d.anbieter.name, domain: d.anbieter.domain }))} alt="Logos der drei vorderen Depots im Vergleich" />}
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
          titel={
            <>
              <span className="mb-4 block font-sans text-[16px] font-semibold leading-6 tracking-normal opacity-90">Dein nächster Schritt</span>
              Erst das Ziel,
              <br />
              dann der Umzug
              <span className="mx-auto mt-5 block max-w-[560px] font-sans text-[18px] font-normal leading-[27px] tracking-normal">
                Sieh dir unsere drei vorderen Depots an und eröffne das, in das deine Wertpapiere ziehen sollen.
              </span>
            </>
          }
          knopfText="Depots vergleichen"
          ziel="/vergleich/depot"
        />
      }
    >
      <DasWichtigste id="das-wichtigste" titel="Das Wichtigste" punkte={WICHTIGSTES} />

      <Fliesstext className="mt-10">
        <p>
          Den Trade Republic Depotübertrag startest du in der Trade-Republic-App unter Wertpapierübertrag, nachdem du dein neues Depot eröffnet
          hast. Für dich ist er kostenlos, nur Kosten von Dritten können in Ausnahmefällen anfallen. Nach Vorgabe der BaFin soll er längstens drei
          Wochen dauern.
        </p>
        <p>
          Warum ziehen Leute überhaupt mit ihrem Depot um? Die Verbraucherzentrale nennt die Höhe der Gebühren als häufigen Grund. Bei Trade
          Republic kostet eine Order {euroText(String(tr.werte.orderkosten ?? ""))}. Für Muslime zählt zusätzlich die Auswahl, und die ist von
          Depot zu Depot sehr verschieden.
        </p>
        <p>
          Von den {GESAMT} Halal-ETFs und Fonds aus unserem Vergleich bekommst du bei Trade Republic {etf(tr).x} (nachgesehen im September 2026).
          Bei {d1.name} sind es {etf(d1).x}, bei {d3.name} {kaufstBei(d3)}. Wer einen bestimmten Halal ETF als Sparplan will, braucht ein Depot, das
          ihn führt.
        </p>
        <p>
          Dazu kommen die Zinsen. Trade Republic zahlt Zinsen auf dein Cash, sobald du die Zinsfunktion in der App einschaltest. Wer keine Zinsen
          will, lässt die Funktion einfach aus. Bei anderen Depots achtest du auf andere Dinge, dazu mehr weiter unten.{" "}
          <Luecke>Elias: Warum hast du dein Trade-Republic-Depot behalten oder umgezogen, in einem Satz?</Luecke>
        </p>
      </Fliesstext>

      <RuhigeTabelle
        beschriftung="Die fünf Schritte des Depotübertrags und wie lange sie dauern"
        merkmalTitel="Schritt"
        spalten={["Was du tust", "Wie lange"]}
        zeilen={[
          {
            schluessel: "01",
            merkmal: "01",
            werte: ["Neues Depot eröffnen und die Depotnummer notieren", <Luecke key="l">Elias: Minuten bei deiner Eröffnung</Luecke>],
          },
          {
            schluessel: "02",
            merkmal: "02",
            werte: ["Bruchstücke verkaufen, Sparpläne beenden, Kaufabrechnungen sichern", <Luecke key="l">Elias: Minuten in der App</Luecke>],
          },
          {
            schluessel: "03",
            merkmal: "03",
            werte: ["In der Trade-Republic-App den Wertpapierübertrag öffnen", <Luecke key="l">Elias: Minuten in der App</Luecke>],
          },
          {
            schluessel: "04",
            merkmal: "04",
            werte: ["Ganzes Depot oder einzelne Papiere wählen, Empfänger eintragen, bestätigen", <Luecke key="l">Elias: Minuten in der App</Luecke>],
          },
          {
            schluessel: "05",
            merkmal: "05",
            werte: ["Einbuchung abwarten und die Kaufkurse im neuen Depot prüfen", "längstens drei Wochen, Kaufkurse oft ein paar Tage später"],
          },
        ]}
      />

      <Fliesstext>
        <p>
          Die ersten vier Schritte erledigst du selbst in den Apps. Danach arbeiten die Banken, und du wartest. In dieser Zeit liegen deine
          Wertpapiere fest. Kaufen oder verkaufen kannst du sie erst wieder, wenn sie im neuen Depot angekommen sind.
        </p>
        <p>
          Ein Depotwechsel bei Trade Republic kostet dich nichts. Der Bundesgerichtshof hat 2004 entschieden, dass die alte Bank dafür keine
          Gebühren verlangen darf. Sie gibt nur heraus, was sie für dich verwahrt hat, und dazu ist sie ohnehin verpflichtet.
        </p>
        <p>
          Eine Ausnahme gibt es. Kosten, die Dritte in Rechnung stellen, darf die Bank weitergeben. Das kann passieren, wenn sich für ausländische
          Wertpapiere die Lagerstelle ändert. Das kommt selten vor. Hast du viele exotische Papiere, frag vorher beim Kundenservice nach.
        </p>
        <p>
          Wichtig ist die Reihenfolge. Erst eröffnest du das neue Depot, dann ziehst du um. Ohne Ziel gibt es keinen Übertrag. Welches Depot dafür
          passt, entscheidest du also, bevor du in der Trade-Republic-App irgendetwas anklickst.
        </p>
      </Fliesstext>

      <AufrufBlock
        variante="voll"
        oberzeile="Bevor du überträgst"
        titel="Wohin mit deinem Depot?"
        satz="Im Depot-Vergleich siehst du unsere drei vorderen Depots, jeweils mit Orderkosten und der Zahl der Halal-ETFs."
        knopfText="Top 3 Depots ansehen"
        ziel="/vergleich/depot"
      />

      <section>
        <H2 id="fuenf-schritte">Depotübertrag Trade Republic in fünf Schritten</H2>
        <Fliesstext>
          <p>
            Die Schritte unten gelten für jedes deutsche Depot als Ziel. Was sich zwischen den Brokern unterscheidet, ist nur Schritt 01. Alles
            andere passiert bei Trade Republic, denn dort muss der Übertrag laut Smartbroker+ zwingend beauftragt werden.
          </p>
        </Fliesstext>

        <SchrittKopf id="schritt-1" nummer={1} titel="Neues Depot eröffnen und Depotnummer notieren" />
        <Fliesstext>
          <p>
            Eröffne zuerst das Depot, in das deine Wertpapiere ziehen sollen. Bei Smartbroker+ läuft die Eröffnung komplett in der App. Prüfe
            vorher, ob der neue Broker deine Papiere handelt. Was er nicht handelt, nimmt er beim Übertrag meist nicht an.
          </p>
          <p>
            Für den Übertrag brauchst du später die Depotnummer des neuen Depots. Bei Smartbroker+ findest du sie in der App unter <F>Profil</F> und
            dann <F>Konto- und Depotnummern</F>. Bei anderen Brokern steht sie im Profil oder in den Unterlagen zur Eröffnung. Schreib sie dir ab.
          </p>
          <p>
            Halte außerdem deine Steuer-ID bereit, Smartbroker+ fragt sie für den Übertrag ab. Achte darauf, dass Name und Adresse beim neuen
            Broker genauso hinterlegt sind wie bei Trade Republic. Weichen sie ab, gleichst du sie vorher an.{" "}
            <Luecke>Elias: Bei welchem Broker hast du selbst ein Depot, von dem wir die Depotnummer zeigen können?</Luecke>
          </p>
        </Fliesstext>
        <BildMitUnterzeile
          format="hoch"
          alt="Bildschirm der App des neuen Brokers mit der Depotnummer, Nummer geschwärzt"
          platzhalter="Bildschirm der App des neuen Brokers mit der Depotnummer, Nummer geschwärzt"
          unterzeile="Die Depotnummer deines neuen Depots ist die einzige Angabe, die du in Schritt 04 abtippst."
        />

        <SchrittKopf id="schritt-2" nummer={2} titel="Bruchstücke verkaufen und Sparpläne beenden" />
        <Fliesstext>
          <p>
            Bei Trade Republic kaufst du über Sparpläne oft Bruchteile eines Wertpapiers, etwa 4,7 Anteile. Übertragen werden nur ganze Stücke,
            Bruchstücke bleiben laut Smartbroker+ ausgeschlossen. Verkauf den Rest vorher bei Trade Republic, wenn du dort ganz aufhören willst.
          </p>
          <p>
            Beende auch deine Sparpläne bei Trade Republic für die Papiere, die umziehen. Sonst kauft der Sparplan im alten Depot weiter. Alles,
            was dein Sparplan bisher gekauft hat, ist normaler Bestand und zieht mit um. Den neuen richtest du in Schritt 05 beim neuen Broker ein.
          </p>
          <p>
            Sichere zum Schluss deine Kaufabrechnungen und Portfolioauszüge. Du findest sie in der App unter <F>Profil</F> und <F>Dokumente</F>.
            Nach einer Kündigung kommst du oft nicht mehr an dein Postfach, und mit den Abrechnungen korrigierst du später falsche Kaufkurse.
          </p>
        </Fliesstext>
        <BildMitUnterzeile
          format="hoch"
          alt="Position im Trade-Republic-Portfolio mit Stückzahl und Nachkommastellen, zum Beispiel 4,7 Anteile"
          platzhalter="Position im Trade-Republic-Portfolio mit Stückzahl und Nachkommastellen, zum Beispiel 4,7 Anteile"
          unterzeile="Alles hinter dem Komma ist ein Bruchstück, und das bleibt bei Trade Republic."
        />

        <SchrittKopf id="schritt-3" nummer={3} titel="Übertrag in der Trade-Republic-App starten" />
        <Fliesstext>
          <p>
            Jetzt öffnest du die Trade-Republic-App. Tippe oben rechts auf dein <F>Profil</F>, dann auf <F>Hilfe</F> und auf <F>Vermögen</F>. Scroll
            nach unten bis zum Abschnitt <F>Wertpapierübertrag</F>. Dort wählst du den ausgehenden Übertrag, also von Trade Republic weg.
          </p>
          <p>
            Diesen Weg beschreibt Smartbroker+ in der eigenen Hilfe vom März 2026. Heißt ein Menü in deiner App anders, halte dich an den Abschnitt
            Wertpapierübertrag. Dort beginnt der Antrag, und von da an führt dich die App bis zur Bestätigung.
          </p>
          <p>
            Wer sein Depot übertragen will, macht das bei Trade Republic also selbst. Stellst du den Antrag nur beim neuen Broker, bearbeitet
            Trade Republic ihn laut Smartbroker+ nicht. Wohin die Papiere gehen, erfährt Trade Republic aus deinen Empfängerdaten in Schritt 04.
          </p>
        </Fliesstext>
        <BildMitUnterzeile
          format="hoch"
          alt="Trade-Republic-App, Profil, Hilfe, Vermögen, Abschnitt Wertpapierübertrag mit der Wahl ausgehend"
          platzhalter="Trade-Republic-App, Profil, Hilfe, Vermögen, Abschnitt Wertpapierübertrag mit der Wahl ausgehend"
          unterzeile="Den Übertrag weg von Trade Republic startest du hier, nicht beim neuen Broker."
        />

        <SchrittKopf id="schritt-4" nummer={4} titel="Wertpapiere wählen und Empfänger eintragen" />
        <Fliesstext>
          <p>
            Im nächsten Schritt der App legst du fest, ob dein ganzes Depot umzieht oder nur einzelne Positionen. Willst du einen Teil bei Trade
            Republic behalten, wählst du einzeln. Das Depot dort bleibt dann bestehen, und du kannst es weiter nutzen.
          </p>
          <p>
            Danach trägst du die Empfängerdaten ein, also dein neues Depot aus Schritt 01. Prüfe Name und Nummer genau, damit sich der Übertrag
            nicht wegen eines Tippfehlers verzögert. Dann bestätigst du den Antrag. Ab jetzt veranlasst Trade Republic den Übertrag.
          </p>
          <p>
            Bei einem Gesamtübertrag kannst du deinen Verlusttopf mitnehmen. Darin merkt sich die Bank Verluste aus Verkäufen und verrechnet sie
            mit späteren Gewinnen. Laut Einkommensteuergesetz geht das, wenn du alle Wertpapiere vollständig überträgst und es verlangst.{" "}
            <Luecke>Elias: Fragt die App das beim Gesamtübertrag ab, und wo?</Luecke>
          </p>
        </Fliesstext>
        <BildMitUnterzeile
          format="hoch"
          alt="Eingabe der Empfängerdaten im Wertpapierübertrag, Nummern geschwärzt"
          platzhalter="Eingabe der Empfängerdaten im Wertpapierübertrag, Nummern geschwärzt"
          unterzeile="Hier trägst du dein neues Depot ein, danach veranlasst Trade Republic den Übertrag."
        />

        <SchrittKopf id="schritt-5" nummer={5} titel="Einbuchung abwarten und Kaufkurse prüfen" />
        <Fliesstext>
          <p>
            Jetzt arbeiten die Banken. Die BaFin erwartet, dass ein Depotübertrag längstens drei Wochen dauert. Klappt das nicht, muss die Bank
            dir eine Zwischennachricht schicken und den Grund nennen. Smartbroker+ nennt für Überträge im Inland in der Regel zwei bis drei Wochen.
          </p>
          <p>
            Sind die Papiere im neuen Depot, prüfe die Kaufkurse. Die alte Bank muss der neuen die Anschaffungsdaten mitteilen. Diese Daten kommen
            getrennt von den Wertpapieren, oft ein paar Tage später. Stimmen sie nicht, meldest du dich mit deinen Kaufabrechnungen beim neuen
            Broker.
          </p>
          <p>
            Danach legst du deinen Sparplan im neuen Depot neu an. Dafür musst du nicht auf die Einbuchung warten, weil ein Sparplan nur künftige
            Käufe betrifft. Du kannst ihn also schon während des Übertrags einrichten, damit kein Monat ausfällt.
          </p>
        </Fliesstext>
        <BildMitUnterzeile
          format="hoch"
          alt="Bestätigung oder Status des Wertpapierübertrags in der Trade-Republic-App"
          platzhalter="Bestätigung oder Status des Wertpapierübertrags in der Trade-Republic-App"
          unterzeile="Nach der Bestätigung liegt der Übertrag bei den Banken, längstens drei Wochen nach Vorgabe der BaFin."
        />
      </section>

      <section className="mt-14">
        <H2 id="nicht-mit">Was nicht mit umzieht</H2>
        <Fliesstext>
          <p>
            Ein Depotübertrag bewegt deine Wertpapiere. Der alte Broker muss dir dabei nur ganze Anteile übertragen, keine Bruchstücke. Darum
            verkaufst du die Reste vorher, wie in Schritt 02. Willst du ein Papier bald verkaufen, überträgst du es besser gar nicht erst.
          </p>
          <p>
            Deine Sparpläne ziehen ebenfalls nicht mit. Der Plan selbst ist ein Auftrag an Trade Republic für künftige Käufe. Du beendest ihn dort
            und legst ihn beim neuen Broker neu an. Die Anteile, die er bisher gekauft hat, kommen ganz normal mit.
          </p>
          <p>
            Dein Cash ist kein Wertpapier. <Luecke>Elias: Ist dein Guthaben bei deinem Übertrag mitgekommen, oder hast du es selbst auf dein Girokonto überwiesen?</Luecke>{" "}
            Bleibt nach dem Umzug Geld bei Trade Republic liegen, sieh nach, ob die Zinsfunktion aus ist. Zinsen gibt es dort nur, wenn du sie
            einschaltest.
          </p>
          <p>
            Abschalten kannst du sie laut Trade Republic in der App unter <F>Cash</F>, dann die Kachel <F>Zinsen</F>, dann <F>Verwalten</F> und{" "}
            <F>Deaktivieren</F>. Danach bekommst du auf nicht investiertes Cash keine Zinsen mehr. Mehr dazu steht in unserem Beitrag zu den Zinsen
            bei Trade Republic. <Luecke>LINK: späterer Beitrag zum Thema trade republic zinsen</Luecke>
          </p>
        </Fliesstext>
      </section>

      <section className="mt-14">
        <H2 id="wohin">Wohin übertragen?</H2>
        <Fliesstext>
          <p>
            Ziehst du um, brauchst du zuerst ein Ziel. In unserem Depot-Vergleich stehen {reihe(drei.map((d) => d.anbieter.name))} vorn. Die
            Reihenfolge richtet sich danach, ob du das Depot ohne Zinsen nutzen kannst und was du dort halal kaufst, nicht nach Rendite.
          </p>
          <p>
            Alle drei kosten 0 € im Jahr und führen ETF-Sparpläne ohne Gebühr. Unterschiede gibt es bei den Orderkosten und bei der Zahl der
            Halal-ETFs. Bei jedem gibt es eine Sache, auf die du bei den Zinsen achtest.
          </p>
        </Fliesstext>
        <RuhigeTabelle
          beschriftung="Die drei vorderen Depots: Halal-ETFs, Kosten und was du bei den Zinsen einstellst"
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
          <p>
            Zahlen aus unserem Depot-Vergleich, nachgesehen zwischen September und November 2026. Bei {d1.name} liegt dein Guthaben auf dem
            Verrechnungskonto mit 0 % Zinsen, das KontoPlus ist ein eigenes Konto. Bei {d2.name} gibt es Zinsen nur auf einem Zinskonto, das du
            eigens eröffnen müsstest.
          </p>
          <p>
            {d3.name} räumt dir mit dem Depot automatisch einen Kredit ein. Zinsen fallen nur an, wenn du ihn nutzt, und ablehnen kannst du ihn in
            Textform. Für Überträge von anderen Banken hat {d3.name} ein eigenes Formular.
          </p>
          <p>
            {d2.name} bietet den Übertrag zu sich in der App an, {d1.name} online. Von Trade Republic weg gilt trotzdem Schritt 03. Wie sich die
            Depots von Trade Republic unterscheiden, steht in unserem Beitrag zur <TL to="/blog/trade-republic-alternative">Trade Republic Alternative</TL>.
          </p>
        </Fliesstext>
      </section>

      <section className="mt-14">
        <H2 id="fehler">Typische Fehler beim Übertrag</H2>
        <Fliesstext>
          <ul>
            <li>Den Übertrag nur beim neuen Broker beantragen. Trade Republic will ihn in der eigenen App.</li>
            <li>Bruchstücke vergessen. Sie bleiben im alten Depot liegen.</li>
            <li>Den Sparplan bei Trade Republic weiterlaufen lassen.</li>
            <li>Ein Papier übertragen, das du in den nächsten Wochen verkaufen willst.</li>
            <li>Ein Papier übertragen, das der neue Broker nicht handelt.</li>
            <li>Das alte Depot kündigen, bevor die Kaufabrechnungen gesichert sind.</li>
          </ul>
        </Fliesstext>
      </section>

      <section className="mt-14">
        <H2 id="erst-depot">Erst das neue Depot, dann der Übertrag</H2>
        <Fliesstext>
          <p>
            Der Übertrag selbst kostet dich nichts und läuft nach dem Absenden größtenteils ohne dich. Die eigentliche Entscheidung fällt davor,
            beim Ziel. Dort entscheidet sich, welche Halal-ETFs du kaufen kannst und worauf du bei den Zinsen achtest.
          </p>
          <p>
            Unsere Reihenfolge und alle Zahlen je Depot findest du im <TL to="/vergleich/depot">Depot-Vergleich</TL>. Such dir dort dein Ziel aus,
            eröffne das Depot und starte dann den Übertrag in der Trade-Republic-App.
          </p>
        </Fliesstext>
      </section>

      <section className="mt-14">
        <H2 id="haeufige-fragen">Häufige Fragen</H2>
        <FragenOffen fragen={FRAGEN} />
      </section>
    </BeitragsRahmen>
  </main>
);

export default TradeRepublicDepotuebertrag;
