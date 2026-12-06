import Seo from "@/components/Seo";
import { BIO, INSTAGRAM, LINKEDIN_FIRMA, PROFILE, SITE, TL, YOUTUBE } from "@/components/blog/bausteine";
import { Fliesstext, FragenOffen, H2, H3, MATCH_ZIEL, TOP3_ZIEL, brotkrumenSchema, faqSchema, topDrei, type Frage } from "@/components/blog/bausteine2";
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
import { beitragName } from "@/data/wissenBeitraege";

/**
 * /blog/haeufige-fehler, Umbau in die Form „Wissensbeitrag und Erklärer“ (SEO107 Nacht, 06.12.2026, Bau-Helfer W5, Zeile L50 der Bauliste,
 * Blatt 05-system.md Abschnitt 3.4 und 4). Kein gemessenes Hauptwort: Der Titel der Seite „Die häufigsten Fehler beim halal investieren“ bleibt, wie er live stand,
 * Antwort zuerst, Links zu den Geschwistern und zur Money Page, drei Aufrufe (Top 3, Selbsttest, Platz 1 der Depots), Karte rechts, Schluss.
 * Nacharbeit nach P2c: alle zwölf Fehler der alten Fassung (c9296714) sind wieder da, in der Sache und mit der Zuschreibung wie alt. Dazu stehen nur Hourani-Sätze,
 * die alt dieselbe Aussage trugen (Streuung Ep. 18, Erträge Ep. 18, Zakat-Termin Ep. 07). Begleitdatei docs/blog/pruefer-seo106/haeufige-fehler.txt.belege.md,
 * Pflicht-Tabelle in bau-w5.md. Nicht zurück: die Beispiele zu Cannabis-Firmen und Rüstungskonzern bei der Screening-App (Notiz, Für Elias).
 */

const PFAD = "/blog/haeufige-fehler";
const URL_VOLL = `${SITE}${PFAD}`;
const DEPOT = "/vergleich/depot";
const VEROEFFENTLICHT = { text: "16.08.2026", iso: "2026-08-16T09:00:00+02:00" };
const AKTUALISIERT = { text: "06.12.2026", iso: "2026-12-06T09:00:00+01:00" };
const RECHTSHINWEIS =
  "Dieser Beitrag gibt Positionen von Sheikh Ibrahim Hourani wieder und dient ausschließlich zu Bildungszwecken. Er ist weder Anlageberatung noch Fatwa und ersetzt keinen Gelehrten. Was für deine Lage gilt, klärt ein Gelehrter. Investitionen in Wertpapiere sind mit Risiken verbunden, bis hin zum Totalverlust.";

/* ------------------------------------------------------------------ */
/* Daten                                                               */
/* ------------------------------------------------------------------ */

const nr1 = topDrei()[0];
const NR_EINS = nr1.anbieter;
const NR_EINS_LOGO = { id: NR_EINS.id, name: NR_EINS.name, domain: NR_EINS.domain };

/** Aussagen, die fest im Text stehen und nur gelten, solange die Daten sie tragen (Test haeufigeFehler.test.tsx). */
export const DATEN_AUSSAGEN = {
  /** Die Nr. 1 des Depot-Vergleichs hat Partnerlink (Block 3, Karte rechts, Schluss) */
  nrEinsMitLink: Boolean(NR_EINS.link),
  /** Antwortsatz, Abschnitt Verrechnungskonto und Block 3 nennen die Zahl der Depots im Vergleich */
  depotZahlDa: depotAnzahl > 0 && depotOhneZinsen > 0 && depotOhneZinsen <= depotAnzahl,
};

/* ------------------------------------------------------------------ */
/* Titel, Meta                                                         */
/* ------------------------------------------------------------------ */

/** Kein gemessenes Hauptwort (Bauliste L50): der Titel, der live stand, bleibt. Title und H1 gleich, 44 Zeichen. */
export const TITEL = "Die häufigsten Fehler beim halal investieren";
export const TITLE_TAG = TITEL;
export const META =
  "Die häufigsten Fehler beim halal investieren: Dispo, der Name Islamic, eine einzelne Aktie, Zinsen aufs Verrechnungskonto, unreine Erträge, Zakat und Bonus.";

const H = {
  kurz: { id: "kurz-gesagt", text: "Kurz gesagt" },
  vorher: { id: "vor-dem-anlegen", text: "Welche Fehler passieren, bevor du überhaupt anlegst?" },
  auswahl: { id: "bei-der-auswahl", text: "Welche Fehler passieren bei der Auswahl?" },
  danach: { id: "nach-dem-kauf", text: "Welche Fehler passieren nach dem Kauf?" },
  alltag: { id: "neben-dem-depot", text: "Welche Fehler passieren neben dem Depot?" },
  reihenfolge: { id: "reihenfolge", text: "In welcher Reihenfolge räumst du die Fehler ab?" },
  fragen: { id: "haeufige-fragen", text: "Häufige Fragen zu Fehlern beim halal investieren" },
} as const;

const INHALT: InhaltEintrag[] = [
  { id: H.kurz.id, titel: H.kurz.text },
  { id: H.vorher.id, titel: H.vorher.text },
  { id: H.auswahl.id, titel: H.auswahl.text },
  { id: H.danach.id, titel: H.danach.text },
  { id: H.alltag.id, titel: H.alltag.text },
  { id: H.reihenfolge.id, titel: H.reihenfolge.text },
  { id: H.fragen.id, titel: H.fragen.text },
];

/* ------------------------------------------------------------------ */
/* Fragen                                                              */
/* ------------------------------------------------------------------ */

export const FRAGEN: Frage[] = [
  {
    frage: "Was ist der häufigste Fehler beim halal investieren?",
    antwort: [
      "Zu lange warten. Wer zwei Jahre recherchiert, statt mit einem kleinen Betrag anzufangen, verliert in dieser Zeit still Kaufkraft.",
      "Der zweite häufige Fehler ist, das Verrechnungskonto beim Broker zu vergessen, während der Fonds selbst geprüft ist.",
    ],
  },
  {
    frage: "Soll ich erst Schulden tilgen oder investieren?",
    antwort: [
      "Erst tilgen, wenn es sich um verzinste Schulden handelt. Ein Dispo kostet sicher, eine Anlage bringt nur vielleicht.",
      "Wer Rücklagen oder Gold hat, ist zudem gehalten, damit zu tilgen, statt das Minus laufen zu lassen.",
    ],
  },
  {
    frage: "Wie viel Geld sollte ich als Rücklage behalten?",
    antwort: [
      "Üblich sind drei bis sechs Monatsausgaben, jederzeit erreichbar.",
      "Dieses Geld verliert zwangsläufig an Kaufkraft, und das ist der Preis dafür, bei einer unerwarteten Ausgabe nicht verkaufen zu müssen.",
    ],
  },
  {
    frage: "Reicht es, wenn Islamic im Namen des Fonds steht?",
    antwort: [
      "Nein. Entscheidend ist, wer geprüft hat, wann zuletzt und ob sich der Nachweis auf das Produkt oder nur auf den Index bezieht.",
      "Dazu kommen Fragen an den Fonds selbst, etwa zur Wertpapierleihe.",
    ],
  },
  {
    frage: "Kann ich mich auf eine Screening-App verlassen?",
    antwort: [
      "Als Rechenhilfe ja, als Freibrief nicht. Die Apps wenden Filter auf Bilanzzahlen an und liegen manchmal falsch, etwa wenn eine Firma in der falschen Branche geführt wird.",
      "Der Blick auf das Geschäft der Firma bleibt bei dir.",
    ],
  },
  {
    frage: "Darf ich einen Neukundenbonus der Bank mitnehmen?",
    antwort: [
      "Wenn die Prämie daran hängt, dass du Geld einzahlst oder eine Summe liegen lässt, ist sie ein Zuschlag auf dein Guthaben und damit dasselbe wie Zins.",
      "Eine Weiterempfehlungsprämie ist etwas anderes, dort wird eine Leistung vergütet.",
    ],
  },
  {
    frage: "Was mache ich, wenn mein Depot im Minus ist?",
    antwort: [
      "Nichts überstürzen. Ein Buchverlust wird erst durch den Verkauf zu einem echten Verlust.",
      "Wichtiger ist die Frage vorher: Ist der Betrag so gewählt, dass du einen Rückgang aushalten kannst, ohne das Geld zu brauchen?",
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
      inLanguage: "de-DE",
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
      knowsAbout: ["Halal Investieren", "Islamic Finance", "Depot", "Halal ETF", "Zakat"],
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
  titel: "Dein erstes Halal-Depot, laut Anbieter ohne Zinsen aufs Guthaben",
  knopfText: "Ich möchte starten",
  ziel: NR_EINS.link!,
  partner: true,
};

/* ------------------------------------------------------------------ */
/* Seite                                                               */
/* ------------------------------------------------------------------ */

const HaeufigeFehler = () => (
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
      {/* Antwort zuerst: Titel der Seite vorn, Name und Zahl, unter 300 Zeichen. */}
      <Fliesstext>
        <p data-antwort-zuerst="">
          Die häufigsten Fehler beim halal investieren sind Warten und ein offener Dispo. Zu Streuung, Erträgen und Zakat zitiert die Seite Sheikh Ibrahim Hourani. Wer startet, vergleicht {depotAnzahl} Depots.
        </p>
        <p>
          Welches Depot zu dir passt, siehst du unter <TL to={DEPOT}>{ANKER_VERGLEICH[DEPOT]}</TL>.
        </p>
      </Fliesstext>

      <section>
        <H2 id={H.kurz.id}>{H.kurz.text}</H2>
        <Fliesstext>
          <ul>
            <li>Der teuerste Fehler ist Warten. Er kostet kein Geld, sondern Jahre.</li>
            <li>Erst Dispo und teure Raten weg, dann anlegen. Wer Rücklagen hat, tilgt damit.</li>
            <li>Das Etikett Islamic ersetzt keinen Nachweis mit Datum, und die App ist kein Freibrief.</li>
            <li>Der geprüfte Fonds nützt wenig, wenn das Konto daneben Zinsen zahlt.</li>
            <li>Der Neukundenbonus fürs Einzahlen ist ein Zuschlag auf dein Guthaben.</li>
          </ul>
        </Fliesstext>
      </section>

      {/* Aufruf 1 (05-system Regel 15 a): Top 3 der Depots, führt zum Freebie. */}
      <Base44Aufruf erster form="top3" titel={`Meine Top 3 Halal-Depots aus ${depotAnzahl}`} knopfText="Zu meiner Top 3" ziel={TOP3_ZIEL} stelle="text-vorn" />

      <section>
        <H2 id={H.vorher.id}>{H.vorher.text}</H2>
        <Fliesstext>
          <p>Drei, und die teuersten stehen ganz am Anfang. Sie kosten kein Geld, sie kosten Jahre.</p>
        </Fliesstext>
        <H3 id="fehler-1">1. Warten, bis alles geklärt ist</H3>
        <Fliesstext>
          <p>Der Fehler: Erst noch dieses Video, dann diese Frage, dann noch eine Meinung einholen. Nach zwei Jahren liegt das Geld immer noch auf dem Konto und hat still an Kaufkraft verloren.</p>
          <p>Besser: Mit einem kleinen Betrag anfangen, den du zur Not entbehren kannst, und mit einer Anlage, deren Nachweis du gelesen hast.</p>
          <p>Wie viel das Warten kostet, zeigt der <TL to="/inflationsrechner">Inflationsrechner</TL>.</p>
        </Fliesstext>
        <H3 id="fehler-2">2. Investieren, bevor die Schulden weg sind</H3>
        <Fliesstext>
          <p>Der Fehler: Wer einen Dispo oder einen Ratenkredit laufen hat und gleichzeitig anlegt, zahlt auf der einen Seite sicher Zinsen und hofft auf der anderen auf Rendite.</p>
          <p>Die Rechnung geht selten auf, und das Zinsgeschäft läuft weiter.</p>
          <p>Besser: Zuerst den Dispo auf null, dann teure Raten ablösen, danach anlegen. Das ist keine Anlagestrategie, das ist Aufräumen.</p>
          <p>Und es ist mehr als eine Empfehlung: Wer Rücklagen oder Gold hat, ist gehalten, damit zu tilgen, statt das Minus laufen zu lassen.</p>
          <p>Beide Wege aus dem Minus stehen unter <TL to="/blog/dispo-und-schulden">{beitragName("/blog/dispo-und-schulden")}</TL>.</p>
        </Fliesstext>
        <H3 id="fehler-3">3. Keine Rücklage haben</H3>
        <Fliesstext>
          <p>Der Fehler: Wer alles anlegt, muss bei der ersten kaputten Waschmaschine wieder verkaufen. Oft genau dann, wenn die Kurse gerade unten sind.</p>
          <p>Besser: Drei bis sechs Monatsausgaben bleiben erreichbar auf dem Konto. Erst was darüber liegt, wird angelegt.</p>
        </Fliesstext>
      </section>

      {/* Aufruf 2 (Regel 15 b): Selbsttest, nach den ersten Fehlern. */}
      <Base44Aufruf form="match" titel={selbsttestTitel("depot", depotAnzahl)} knopfText={SELBSTTEST_TEXT} ziel={MATCH_ZIEL} stelle="text-kurz" />

      <section>
        <H2 id={H.auswahl.id}>{H.auswahl.text}</H2>
        <Fliesstext>
          <p>Vier, von der Wahl des Fonds bis zum Blick auf die Rendite.</p>
        </Fliesstext>
        <H3 id="fehler-4">4. Dem Etikett vertrauen statt dem Nachweis</H3>
        <Fliesstext>
          <p>Der Fehler: Im Namen steht Islamic, also passt es. Manchmal stimmt das, manchmal bezieht sich der Nachweis nur auf den Index und nicht auf das Produkt, und manchmal ist er zwei Jahre alt.</p>
          <p>Besser: Nachsehen, wer geprüft hat und wann. Bei jeder Anlage in der <TL to="/halal-anlagen">Datenbank</TL> steht das mit dabei, samt Link auf das Zertifikat, wo es eines gibt.</p>
          <p>Welche ETFs es gibt, steht unter <TL to="/blog/halal-etf">{beitragName("/blog/halal-etf")}</TL>.</p>
        </Fliesstext>
        <H3 id="fehler-5">5. Die Screening-App als Freibrief nehmen</H3>
        <Fliesstext>
          <p>Der Fehler: Die App sagt grün, also ist die Sache erledigt. Diese Werkzeuge wenden Filter auf Bilanzzahlen an, sie sehen sich nicht jede Firma einzeln an.</p>
          <p>Besser: Die Zahlen aus der App nehmen, den Blick aufs Geschäft der Firma selbst behalten. Bei einem Namen, den du nicht kennst, kurz nachlesen, womit die Firma ihr Geld verdient.</p>
          <p>Welche Apps es gibt, steht im <TL to="/vergleich/screening-apps">Vergleich der Screening-Apps</TL>.</p>
        </Fliesstext>
        <H3 id="fehler-6">6. Alles auf eine Aktie setzen</H3>
        <Fliesstext>
          <p>Der Fehler: Eine Firma besteht den Halal-Test, also fließt alles dorthin. Halal sagt aber nichts über die Qualität des Geschäfts und nichts über den Preis. Eine einzelne Firma kann jederzeit die Hälfte verlieren.</p>
          <p>Besser: Breit streuen. Ein Fonds hält hunderte geprüfte Firmen gleichzeitig, und das für einen Bruchteil der Arbeit.</p>
          <p>Sheikh Ibrahim Hourani nennt die Strategie: Wer streut, rutscht nicht aus. Auf Arabisch sagt man: Leg nicht alle Eier in einen Korb.</p>
        </Fliesstext>
        <H3 id="fehler-7">7. Nur auf die Rendite der letzten Jahre schauen</H3>
        <Fliesstext>
          <p>Der Fehler: Was zuletzt am stärksten gestiegen ist, wirkt am überzeugendsten. Genau das ist der häufigste Grund, teuer einzusteigen.</p>
          <p>Besser: Auf Kosten, Fondsgröße und Nachweis schauen. Die vergangene Rendite ist die Zahl mit der geringsten Aussagekraft für morgen.</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.danach.id}>{H.danach.text}</H2>
        <Fliesstext>
          <p>Drei, vom Konto neben dem Depot bis zum Verkauf bei Kursrückgang.</p>
        </Fliesstext>
        <H3 id="fehler-8">8. Das Verrechnungskonto vergessen</H3>
        <Fliesstext>
          <p>Der Fehler: Der ETF ist geprüft, das Geld daneben liegt auf einem verzinsten Verrechnungskonto. Damit läuft genau das Zinsgeschäft mit, das vermieden werden sollte.</p>
          <p>Besser: Beim Broker die Verzinsung abschalten, wo es geht. Bei {depotOhneZinsen} von {depotAnzahl} Depots läuft das Guthaben laut Anbieter ohne Zinsen.</p>
          <p><TL to={DEPOT}>{ANKER_VERGLEICH[DEPOT]}</TL> zeigt, welche das sind. Mehr zum Konto steht unter <TL to="/blog/girokonto-ohne-zinsen">{beitragName("/blog/girokonto-ohne-zinsen")}</TL>.</p>
        </Fliesstext>
        <H3 id="fehler-9">9. Die Erträge nicht reinigen</H3>
        <Fliesstext>
          <p>Der Fehler: Auch geprüfte Firmen haben kleine Zinserträge. Der Anteil ist gering, aber er verschwindet nicht dadurch, dass ein Gremium den Fonds freigegeben hat.</p>
          <p>Besser: Einmal im Jahr den ausgewiesenen Satz auf deine Erträge rechnen und weitergeben, ohne dafür eine Belohnung zu erwarten.</p>
          <p>Der <TL to="/bereinigungsrechner">Bereinigungsrechner</TL> macht das in dreißig Sekunden. Zusammen mit der Zakat erledigt, vergisst man es nicht.</p>
          <p>Hourani sagt: Tut die Firma es nicht, muss der Aktionär das Haram-Geld abführen. Alles dazu steht unter <TL to="/blog/ertraege-reinigen">{beitragName("/blog/ertraege-reinigen")}</TL>.</p>
        </Fliesstext>
        <H3 id="fehler-10">10. Beim ersten Rückgang verkaufen</H3>
        <Fliesstext>
          <p>Der Fehler: Der Kurs fällt um zwanzig Prozent, das Bauchgefühl sagt raus. Wer unten verkauft, macht aus einem Buchverlust einen echten.</p>
          <p>Das ist der teuerste Fehler überhaupt, und fast jeder macht ihn einmal.</p>
          <p>Besser: Vorher festlegen, wie lange das Geld liegen bleiben soll, und den Betrag so wählen, dass ein Rückgang auszuhalten ist. Wer nicht hinsehen muss, hält leichter durch.</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.alltag.id}>{H.alltag.text}</H2>
        <Fliesstext>
          <p>Zwei, der Bonus der Bank und der Termin der Zakat.</p>
        </Fliesstext>
        <H3 id="fehler-11">11. Den Neukundenbonus mitnehmen</H3>
        <Fliesstext>
          <p>Der Fehler: 100 Euro dafür, dass du ein Konto eröffnest und eine Summe einzahlst. Das fühlt sich an wie ein Geschenk, ist aber ein Zuschlag auf dein Guthaben, und damit dasselbe wie Zins.</p>
          <p>Dasselbe gilt für Prämien, die daran hängen, wie oft du die Karte benutzt.</p>
          <p>Besser: Solche Aktionen liegen lassen. Eine Weiterempfehlungsprämie ist etwas anderes, dort wird eine Leistung vergütet.</p>
          <p>Mehr dazu in <TL to="/blog/girokonto-ohne-zinsen">{beitragName("/blog/girokonto-ohne-zinsen")}</TL>.</p>
        </Fliesstext>
        <H3 id="fehler-12">12. Die Zakat erst am Stichtag ausrechnen</H3>
        <Fliesstext>
          <p>Der Fehler: Wer anlegt, erhöht sein Vermögen, und damit steigt auch die Zakat. Viele merken das erst, wenn der Stichtag da ist und das Geld im Depot steckt.</p>
          <p>Besser: Einen festen Stichtag wählen, im islamischen Kalender notiert, und den Betrag vorher ausrechnen, damit er bereitliegt.</p>
          <p>Wie viel es wird, zeigt der <TL to="/zakat-rechner">Zakat Rechner</TL>, die Grenze erklärt <TL to="/blog/nisab">{beitragName("/blog/nisab")}</TL>.</p>
          <p>Kein Gelehrter würde dich tadeln, wenn du die Zakat zu früh bezahlst, sagt Hourani. Alle Gelehrten tadeln dich, wenn du sie zu spät bezahlst.</p>
        </Fliesstext>
        <Fliesstext>
          <p>Zwölf Fehler, und elf davon kosten nichts, wenn man sie vorher kennt. Der zwölfte kostet nur Aufmerksamkeit einmal im Jahr.</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.reihenfolge.id}>{H.reihenfolge.text}</H2>
        <Fliesstext>
          <p>Von oben nach unten. Die Reihenfolge ist nicht beliebig: Was weiter oben steht, macht alles darunter wirkungslos, wenn du es überspringst.</p>
          <p>Die kurze Fassung: Dispo auf null. Rücklage aufbauen. Verzinste Konten auflösen. Erst dann anlegen, mit einem kleinen Betrag und einem geprüften Fonds.</p>
          <p>Danach das Verrechnungskonto einstellen und einmal im Jahr Zakat und Bereinigung erledigen. Fertig.</p>
        </Fliesstext>
      </section>

      {/* Aufruf 3: Platz 1 des Depot-Vergleichs, direkt zum Partner. Danach kein Aufruf mehr (05-system Regel 15 c). */}
      <Base44Aufruf
        form="eins"
        titel={`Platz ${nr1.platz} von ${depotAnzahl} Depots: ${NR_EINS.name}`}
        satz={`${depotOhneZinsen} von ${depotAnzahl} Depots nutzt du laut Anbieter ohne Zinsen.`}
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

export default HaeufigeFehler;
