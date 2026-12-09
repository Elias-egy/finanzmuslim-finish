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
import { beitragName } from "@/data/wissenBeitraege";
import { quellenVon } from "@/data/beitragQuellen";

const QUELLEN_LISTE = quellenVon("zakat-auf-aktien-etf-krypto");

/**
 * /blog/zakat-auf-aktien-etf-krypto, Umbau in die Form „Wissensbeitrag und Erklärer“ (SEO107 Nacht, 06.12.2026, Bau-Helfer W4, Zeile L32 der Bauliste,
 * Blatt 05-system.md Abschnitt 3.4 und 4): Hauptwort „zakat auf aktien“ (20 Suchen, Bauliste) wortgleich vorn in Title, H1 und erstem Satz, die Frage
 * „Wie berechne ich Zakat auf Aktien und ETFs?“ wortgleich als H2 mit der Antwort in den ersten Sätzen, drei Aufrufe zum Depot-Vergleich,
 * Karte rechts, Schluss. Gleiche Datei, gleicher Default-Export, gleiche Adresse. Zahlen der Depots kommen aus den Daten, nie von Hand.
 * Die Rechnung des Zakat Rechners bleibt unverändert (zwei Bemessungen, ein Viertel für langfristig gehaltene Anteile, Vorgabe Elias 10.11.2026).
 * Die Bauliste vermerkt eine Abweichung zu den Positionen von Hourani (Aktien bei Buy-and-Hold, Schulden): Entscheid Elias vor Ausbau.
 * Nach der Prüfung P2b (06.12.2026) gilt die alte Fassung als Maß: Aussagen, Gelehrten-Nennung und Schutzregeln stehen wie im alten Beitrag; die Notiz
 * steht in bau-w4.md (Vault data/seo/nacht-2026-12-06/), Abschnitt „Nacharbeit nach P2b“.
 * Religiöse Aussagen stehen mit ihrer Quelle in docs/blog/pruefer-seo106/zakat-auf-aktien-etf-krypto.txt.belege.md.
 */

const PFAD = "/blog/zakat-auf-aktien-etf-krypto";
const URL_VOLL = `${SITE}${PFAD}`;
const DEPOT = "/vergleich/depot";
const EDELMETALLE = "/vergleich/edelmetalle";
const VEROEFFENTLICHT = { text: "05.09.2026", iso: "2026-09-05T09:00:00+02:00" };
const AKTUALISIERT = { text: "09.12.2026", iso: "2026-12-09T09:00:00+01:00" };
const RECHTSHINWEIS =
  "Der Wert von einem Viertel für langfristig gehaltene Anteile ist eine Näherung, kein feststehender Wert. Die Zahlen in den Beispielen sind erfunden.";
const TABELLE_KLASSE =
  "[&_tbody_th]:font-medium [&_tbody_th]:text-[hsl(var(--blog-dunkel))] dark:[&_tbody_th]:text-foreground [&_figcaption]:mt-3 [&_figcaption]:text-[16px] [&_figcaption]:leading-6 [&_figcaption]:text-[hsl(var(--blog-text))]";

/* ------------------------------------------------------------------ */
/* Daten                                                               */
/* ------------------------------------------------------------------ */

/** Nr. 1 des Depot-Vergleichs (S Broker), Name, Partnerlink und Platz kommen aus den Daten. */
const nr1 = topDrei()[0];
const NR_EINS = nr1.anbieter;
const NR_EINS_LOGO = { id: NR_EINS.id, name: NR_EINS.name, domain: NR_EINS.domain };

/** Aussagen, die fest im Text stehen und nur gelten, solange die Daten sie tragen (Test zakatAufAktienEtfKrypto.test.tsx). */
export const DATEN_AUSSAGEN = {
  /** Die Nr. 1 des Depot-Vergleichs hat Partnerlink (Block 3, Karte rechts, Schluss) */
  nrEinsMitLink: Boolean(NR_EINS.link),
  /** Der zweite Absatz nennt eine Zahl der Depots ohne Zinsen laut Anbieter */
  depotZahlDa: depotOhneZinsen > 0 && depotOhneZinsen <= depotAnzahl,
};

/* ------------------------------------------------------------------ */
/* Titel, Meta                                                         */
/* ------------------------------------------------------------------ */

/** H1: Hauptwort „Zakat auf Aktien“ wortgleich vorn (Bauliste L32), Jahr nur in der H1 (05-system Regel 4: Muslim-Thema). */
export const TITEL = "Zakat auf Aktien, ETFs und Krypto 2026: So rechnest du";
/** Title-Tag ohne Jahr; „berechnen“ weicht „So rechnest du“, weil „zakat berechnen“ dem Zakat Rechner gehört (Bauliste N17, P2b Z9). */
export const TITLE_TAG = "Zakat auf Aktien, ETFs und Krypto: So rechnest du";
export const META =
  "Zakat auf Aktien: So rechnest du 2,5 Prozent auf Depot, ETFs, Krypto und Gold, wann dein Stichtag gilt, welche Schulden du abziehst und wohin das Geld geht.";

const H = {
  kurz: { id: "kurz-gesagt", text: "Kurz gesagt" },
  berechnen: { id: "zakat-berechnen", text: "Wie berechne ich Zakat auf Aktien und ETFs?" },
  zaehlt: { id: "was-zaehlt-mit", text: "Was zählt zur Zakat und was nicht?" },
  stichtag: { id: "ein-stichtag", text: "Braucht neues Geld ein eigenes Zakat-Jahr?" },
  krypto: { id: "krypto-sukuk-gold", text: "Wie ist es bei Krypto, Sukuk und Gold?" },
  schulden: { id: "welche-schulden", text: "Welche Schulden darf ich abziehen?" },
  wohin: { id: "wohin-zakat", text: "Wohin geht die Zakat?" },
  vorgehen: { id: "am-stichtag", text: "Wie gehe ich am Stichtag vor?" },
  fragen: { id: "haeufige-fragen", text: "Häufige Fragen zur Zakat auf Aktien und ETFs" },
} as const;

const INHALT: InhaltEintrag[] = Object.values(H).map((h) => ({ id: h.id, titel: h.text }));

/* ------------------------------------------------------------------ */
/* Fragen                                                              */
/* ------------------------------------------------------------------ */

export const FRAGEN: Frage[] = [
  {
    frage: "Muss man Zakat auf Aktien und ETFs zahlen?",
    antwort: [
      "Ja, Aktien und Fondsanteile gehören zum zakatpflichtigen Vermögen. Strittig ist nur die Bemessung.",
      "Wer die Anteile zum Weiterverkauf hält, zahlt nach verbreiteter Auffassung 2,5 Prozent auf den vollen Kurswert.",
      "Für langfristig gehaltene Anteile setzt unser Zakat Rechner ein Viertel des Depotwerts an.",
    ],
  },
  {
    frage: "Wie viel Zakat zahlt man auf Krypto?",
    antwort: [
      "2,5 Prozent vom Wert am Stichtag. Unter Gelehrten wird diskutiert, ob Krypto eine Währung oder eine Handelsware ist.",
      "Für die Zakat macht das keinen Unterschied, weil beide Einordnungen zakatpflichtig sind.",
    ],
  },
  {
    frage: "Wie viel Zakat zahlt man auf Gold?",
    antwort: [
      "Zakat auf Gold sind 2,5 Prozent vom Marktwert am Stichtag, nicht vom Kaufpreis. Das gilt für Barren, Münzen und physisch hinterlegte Wertpapiere.",
      "Bei getragenem Schmuck gehen die Auffassungen auseinander: Die hanafitische Schule zählt ihn mit, andere Schulen nehmen ihn aus.",
      /* SEO118 R10 B5 (bauliste-runde10.md; Runde 8b nahm den Link aus dem Absatz mit dem Edelmetall-Vergleich, weil er dort der vierte war): hier in der Gold-Frage allein.
         Inhalt aus der Frage „Braucht jedes neue Geld ein eigenes Zakat-Jahr?“ (ein Stichtag für das gesamte Vermögen) und der Gold-Zeile (Marktwert am Stichtag). */
      <>
        Kaufst du jeden Monat Gold dazu, gilt auch dafür der eine Stichtag, den Gelehrte für das gesamte Vermögen nehmen. Wie so ein Sparplan läuft, steht unter <TL to="/blog/goldsparplan">{beitragName("/blog/goldsparplan")}</TL>.
      </>,
    ],
  },
  {
    frage: "Braucht jedes neue Geld ein eigenes Zakat-Jahr?",
    antwort: [
      "Klassisch hatte neu hinzugekommenes Vermögen einen eigenen Zeitraum.",
      "Heute lässt sich nicht mehr nachvollziehen, aus welchem Geld welche Ausgabe bezahlt wurde, weil alles über dasselbe Konto läuft.",
      "Deshalb nehmen Gelehrte einen einzigen Stichtag für das gesamte Vermögen, auch für den Lohn vom Vormonat.",
    ],
  },
  {
    frage: "Darf ich die Zakat früher zahlen?",
    antwort: [
      "Ja. Zu früh zu zahlen ist unproblematisch, und bei der Sammelrechnung über einen einzigen Stichtag passiert das ohnehin für Teile des Vermögens.",
      "Zu spät zu zahlen ist dagegen ein Fehler, den Gelehrte einhellig rügen.",
    ],
  },
  {
    frage: "Welche Schulden darf ich abziehen?",
    antwort: [
      "Nach verbreiteter Auffassung die kurzfristig fälligen Verbindlichkeiten.",
      "Bei einem langlaufenden Vertrag wird üblicherweise nur der Teil abgezogen, der im kommenden Jahr fällig wird, nicht die gesamte Restschuld.",
    ],
  },
  {
    frage: "Kann ich die Zakat an eine Moschee geben?",
    antwort: [
      "Für den Bau oder den Unterhalt einer Moschee nicht. Der Koran nennt in Sure at-Tauba acht Empfängergruppen, und Bauprojekte gehören nicht dazu.",
      "In Deutschland ist der sichere Weg, sich an die ersten beiden Gruppen zu halten, also an Arme und Bedürftige.",
      "Falsch gegebene Zakat gilt als nicht gezahlt und muss erneut gegeben werden.",
    ],
  },
  {
    frage: "Ist die Bereinigung meiner Aktienerträge Teil der Zakat?",
    antwort: [
      "Nein, das sind zwei verschiedene Dinge. Zakat ist eine Pflicht auf dein Vermögen, für die du Lohn erwartest.",
      "Die Bereinigung gibt einen Ertragsanteil zurück, der dir nie zustand, und wird nicht angerechnet.",
      <>
        Beides fällt praktischerweise auf denselben Termin, weil du die Zahlen ohnehin vor dir hast. Mehr dazu steht unter <TL to="/blog/ertraege-reinigen">{beitragName("/blog/ertraege-reinigen")}</TL>.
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
      knowsAbout: ["Zakat", "Zakat auf Aktien", "Nisab", "Islamic Finance", "Halal Investieren", "Depot"],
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

const ZakatAufAktienEtfKrypto = () => (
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
      {/* Antwort zuerst: Hauptwort wortgleich vorn, Name und Zahl, unter 300 Zeichen. */}
      <Fliesstext>
        <p data-antwort-zuerst="">
          Zakat auf Aktien: 2,5 Prozent, wenn dein Vermögen ein volles Mondjahr über dem Nisab liegt. Zum Handel zählt der volle Depotwert, bei langfristigem Halten rechnet unser Zakat Rechner mit einem Viertel.
        </p>
        <p>
          Für dein Depot: {depotOhneZinsen} von {depotAnzahl} Depots nutzt du ohne Zinsen. Welche das sind, steht unter{" "}
          <TL to={DEPOT}>{ANKER_VERGLEICH[DEPOT]}</TL>.
        </p>
      </Fliesstext>

      <section>
        <H2 id={H.kurz.id}>{H.kurz.text}</H2>
        <Fliesstext>
          <ul>
            <li>Zakatpflichtig ist, was Geld ist oder wie Geld wirkt. Was du benutzt statt verkaufst, zählt nicht.</li>
            <li>Zwei Bedingungen: über dem Nisab, und das ein volles Mondjahr lang.</li>
            <li>Heute gilt ein einziger Stichtag für das gesamte Vermögen, auch für den Lohn vom Vormonat.</li>
            <li>Depot langfristig gehalten: im Zakat Rechner ein Viertel des Werts. Zum Handel: der volle Wert.</li>
            <li>Krypto ist mit 2,5 Prozent zakatpflichtig, unabhängig davon, ob man es als Währung oder Ware einordnet.</li>
          </ul>
        </Fliesstext>
      </section>

      {/* Aufruf 1 (05-system Regel 15 a): Top 3 der Depots, führt zum Freebie. */}
      <Base44Aufruf erster form="top3" titel={`Meine Top 3 Halal-Depots aus ${depotAnzahl}`} knopfText="Zu meiner Top 3" ziel={TOP3_ZIEL} stelle="text-vorn" />

      <section>
        <H2 id={H.berechnen.id}>{H.berechnen.text}</H2>
        <Fliesstext>
          <p>Du rechnest 2,5 Prozent auf den Wert deines Depots am Stichtag, der Zakat Rechner rechnet das für beide Fälle. Welcher Wert gilt, hängt davon ab, ob du die Anteile handelst oder langfristig hältst.</p>
          <p>Dass Aktien und Fondsanteile zakatpflichtig sind, ist unstrittig. Strittig ist nur, worauf du die 2,5 Prozent rechnest. Und das hängt daran, warum du sie hältst.</p>
        </Fliesstext>
        <div className={TABELLE_KLASSE}>
          <RuhigeTabelle
            merkmalTitel="Frage"
            beschriftung="Zwei Bemessungen für das Depot: Anteile zum Weiterverkauf gehalten gegenüber langfristig liegen gelassenen Anteilen"
            spalten={["Zum Weiterverkauf gehalten", "Langfristig liegen gelassen"]}
            zeilen={[
              { schluessel: "absicht", merkmal: "Deine Absicht", werte: ["Du kaufst, um bei Gelegenheit wieder zu verkaufen.", "Du bist Miteigentümer und willst es bleiben."] },
              {
                schluessel: "wie",
                merkmal: "Wie die Anteile zählen",
                werte: ["Die Anteile sind für dich Handelsware wie jede andere.", "Zakat fällt auf den Teil der Firma an, der selbst Geldcharakter hat."],
              },
              { schluessel: "bemessung", merkmal: "Bemessung", werte: ["Der volle Kurswert am Stichtag.", "Nur der zakatpflichtige Anteil des Unternehmens."] },
              { schluessel: "rechner", merkmal: "Im Zakat Rechner", werte: ["2,5 Prozent auf den ganzen Depotwert.", "Ein Viertel des Depotwerts, darauf 2,5 Prozent."] },
            ]}
          />
        </div>
        <Fliesstext>
          <p>
            Der Gedanke hinter der zweiten Bemessung: Eine Firma besteht nicht nur aus Geld. Sie hat Maschinen, Gebäude und Fahrzeuge, die sie benutzt und nicht verkauft.
          </p>
          <p>Auf Benutztes fällt keine Zakat an. Zakat fällt auf den Teil an, der Geld ist oder wie Geld wirkt: Kasse, Forderungen, Lagerbestand.</p>
          <p>
            Ein Beispiel mit erfundenen Zahlen: Dein Depot ist 8.000 € wert. Langfristig gehalten sind das 25 Prozent, also 2.000 €, und darauf 50 € Zakat. Zum Handel gehalten sind es
            8.000 €, und darauf 200 € Zakat.
          </p>
          <p>Derselbe Depotwert, zwei Bemessungen. Die Absicht entscheidet, nicht die Höhe.</p>
          {/* SEO117 Runde 6 (ChatGPT-Messung Runde 5: 25-Prozent-Ansatz als Schätzmethode mit Quelle): National Zakat Foundation (UK), „Zakat on shares“,
              nzf.org.uk/knowledge/zakat-on-shares/, gelesen 08.12.2026: „we recommend 25% of the market value as a suitable proxy … established by reviewing the
              balance sheets of the FTSE 100 companies. 66 out of 100 had net Zakatable assets below 25%. The other 34 were non-compliant companies.“, „Approved by Mufti Amjad 8th August 2023“.
              Prüfung R6 Teil B: die 34 übrigen waren nicht Shariah-konform, darum „bei allen 66“, sonst liest es sich, als läge ein Drittel über dem Viertel. */}
          <p>Das Viertel ist eine Näherung, kein feststehender Wert. Wer es genauer will, liest die Bilanz der Firma und rechnet den Anteil selbst aus.</p>
          <p>
            Die Schätzung kommt von der National Zakat Foundation in Großbritannien. Sie hat die Bilanzen der 100 größten Firmen der Londoner Börse geprüft. Bei allen 66 mit
            bestandener Shariah-Prüfung lag der zakatpflichtige Anteil unter 25 Prozent.
          </p>
          <p>Bei einem breiten ETF mit hunderten Positionen ist das nicht machbar, deshalb rechnet unser Zakat Rechner dort mit der Näherung.</p>
          <p>Im Zweifel nimmst du die höhere Bemessung. Zu viel gegeben zu haben ist der kleinere Fehler.</p>
          <p>Und wer wechselt, sollte es nicht jedes Jahr neu tun: eine Absicht, ein Weg, dabei bleiben.</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.zaehlt.id}>{H.zaehlt.text}</H2>
        <Fliesstext>
          <p>Alles, was Geld ist oder wie Geld wirkt: Bargeld, Guthaben, Fremdwährung, Gold und Silber, Handelsware, dazu Aktien, ETFs, Sukuk und Krypto.</p>
          <p>Nicht mit zählt, was du benutzt und nicht zum Verkauf hältst: die eigene Wohnung, das Auto, Möbel, Werkzeug.</p>
          <p>Die Regel dahinter heißt vollständiges Eigentum, und sie hat zwei Bedingungen: Dir muss die Sache gehören, und du musst über sie verfügen können. Beides zusammen.</p>
          <p>Vollständiges Eigentum ist Eigentum und Verfügungsgewalt in einer Hand. Was dir gehört, worüber du aber nicht verfügen kannst, zählt nicht mit.</p>
          <p>Umgekehrt zählt mit, worüber du jederzeit verfügen kannst.</p>
          <p>
            <strong>Warum das Girokonto mitzählt.</strong> Streng genommen liegt dein Geld nicht bei dir, sondern bei der Bank. Du kannst aber jederzeit überweisen, abheben und bezahlen.
          </p>
          <p>Diese Verfügung genügt, deshalb zählt das Konto vollständig mit. Dasselbe gilt für dein Depot.</p>
        </Fliesstext>
        <div className={TABELLE_KLASSE}>
          <RuhigeTabelle
            merkmalTitel="Was"
            beschriftung="Was in die Zakat-Rechnung geht und was nicht: Bargeld und Girokonto, Gold und Silber, Aktien, ETFs und Sukuk, Krypto, Handelsware, Wohnung, Auto, Betriebsmittel, gesperrte Guthaben, geliehenes Geld"
            spalten={["Zählt es mit?"]}
            zeilen={[
              { schluessel: "konto", merkmal: "Bargeld, Girokonto, Fremdwährung", werte: ["Ja"] },
              { schluessel: "gold", merkmal: "Gold und Silber, auch als physisch hinterlegtes Wertpapier", werte: ["Ja"] },
              { schluessel: "aktien", merkmal: "Aktien, ETFs, Sukuk", werte: ["Ja"] },
              { schluessel: "krypto", merkmal: "Krypto", werte: ["Ja"] },
              { schluessel: "handel", merkmal: "Handelsware, also alles zum Weiterverkauf", werte: ["Ja"] },
              { schluessel: "wohnung", merkmal: "Selbst bewohnte Wohnung oder Haus", werte: ["Nein"] },
              { schluessel: "auto", merkmal: "Auto, Möbel, Kleidung, Werkzeug", werte: ["Nein"] },
              { schluessel: "betrieb", merkmal: "Betriebsmittel, die du nutzt statt verkaufst", werte: ["Nein"] },
              { schluessel: "gesperrt", merkmal: "Eine Rente, auf die du noch nicht zugreifen kannst", werte: ["Nein"] },
              { schluessel: "geliehen", merkmal: "Geliehenes Geld, das du zurückgeben musst", werte: ["Nein"] },
            ]}
          />
        </div>
      </section>

      {/* Aufruf 2: Selbsttest der Depots (05-system Regel 15 b). */}
      <Base44Aufruf form="match" titel={selbsttestTitel("depot", depotAnzahl)} knopfText={SELBSTTEST_TEXT} ziel={MATCH_ZIEL} stelle="text-kurz" />

      <section>
        <H2 id={H.stichtag.id}>{H.stichtag.text}</H2>
        <Fliesstext>
          <p>
            Klassisch ja. Früher hatte jedes neu hinzugekommene Vermögen seinen eigenen Zeitraum: eine Schenkung, ein Erbe, der Lohn. Nur Gewinne aus vorhandenem Kapital blieben am
            ursprünglichen Stichtag hängen.
          </p>
          <p>
            In der Praxis funktioniert das heute nicht mehr. Alles läuft über dasselbe Konto, und niemand kann nachvollziehen, ob die Miete aus dem Gehalt von März oder aus dem
            Ersparten von vorletztem Jahr bezahlt wurde.
          </p>
          <p>Deshalb nehmen Gelehrte heute einen einzigen Stichtag für das gesamte Vermögen.</p>
          <p>
            <strong>Ein Stichtag, ein Betrag, alles zusammen.</strong> Auch das Geld, das erst vor einem Monat gekommen ist.
          </p>
          <p>
            <strong>Deshalb zahlst du eher zu früh als zu spät.</strong> Bei dieser Sammelrechnung zahlst du für einen Teil deines Vermögens, bevor dessen eigenes Jahr um wäre.
          </p>
          <p>Das ist unproblematisch: Gelehrte tadeln niemanden dafür, Zakat zu früh zu zahlen. Zu spät zu zahlen tadeln sie alle.</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.krypto.id}>{H.krypto.text}</H2>
        <Fliesstext>
          <p>Krypto zählt mit 2,5 Prozent vom Wert am Stichtag. Bei den anderen kommt es auf den Einzelfall an.</p>
        </Fliesstext>
        <div className={TABELLE_KLASSE}>
          <RuhigeTabelle
            merkmalTitel="Was"
            beschriftung="Zakat auf Krypto, Sukuk, Gold und Silber, eine Immobilie und gesperrte Guthaben wie die betriebliche Altersvorsorge"
            spalten={["Wie es zählt", "Was gilt"]}
            zeilen={[
              {
                schluessel: "krypto",
                merkmal: "Kryptowährungen",
                werte: [
                  "2,5 Prozent vom Wert",
                  "Unter Gelehrten wird diskutiert, ob Krypto eine Währung oder eine Handelsware ist. Für die Zakat spielt das keine Rolle: Beides ist zakatpflichtig.",
                ],
              },
              {
                schluessel: "sukuk",
                merkmal: "Sukuk",
                werte: ["Zählt mit", "Sukuk verbriefen einen Anteil an einem realen Vermögenswert. Sie zählen mit ihrem Wert am Stichtag zum zakatpflichtigen Vermögen."],
              },
              {
                schluessel: "gold",
                merkmal: "Gold und Silber",
                werte: [
                  "Marktwert",
                  "Barren, Münzen und physisch hinterlegte Wertpapiere zählen mit ihrem Marktwert am Stichtag, nicht mit dem Kaufpreis. Bei getragenem Schmuck gehen die Auffassungen auseinander: Die hanafitische Schule zählt ihn mit, andere Schulen nehmen ihn aus.",
                ],
              },
              {
                schluessel: "immo",
                merkmal: "Eine Immobilie",
                werte: [
                  "Kommt darauf an",
                  "Die selbst bewohnte Wohnung zählt nicht. Eine Wohnung, die du vermietest, zählt selbst auch nicht, wohl aber die Mieteinnahmen, die am Stichtag noch da sind. Eine Immobilie, die du zum Weiterverkauf gekauft hast, ist Handelsware und zählt mit dem vollen Wert.",
                ],
              },
              {
                schluessel: "bav",
                merkmal: "Betriebliche Altersvorsorge und gesperrte Guthaben",
                werte: ["Solange gesperrt, nein", "Solange du nicht darüber verfügen kannst, fehlt die zweite Bedingung des vollständigen Eigentums. Sobald das Geld verfügbar wird, zählt es ab dann mit."],
              },
            ]}
          />
        </div>
        <Fliesstext>
          <p>
            Ob eine bestimmte Münze in Frage kommt, ist eine andere Frage. Sie steht unter <TL to="/blog/ist-bitcoin-halal">{beitragName("/blog/ist-bitcoin-halal")}</TL>.
          </p>
          <p>
            Was ein Sukuk ist, steht unter <TL to="/blog/sukuk">{beitragName("/blog/sukuk")}</TL>. Wie du Gold als Wertpapier im Depot hältst, siehst du unter{" "}
            <TL to={EDELMETALLE}>{ANKER_VERGLEICH[EDELMETALLE]}</TL>.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.schulden.id}>{H.schulden.text}</H2>
        <Fliesstext>
          <p>Schulden mindern die Bemessung, aber nicht in voller Höhe. Abgezogen wird nach verbreiteter Auffassung das, was kurzfristig fällig ist.</p>
          <p>Bei einem langlaufenden Vertrag ist das der Teil, der im kommenden Jahr zu zahlen ist, nicht die ganze Restsumme.</p>
          <ul>
            <li>Ja: offene Rechnungen, ausstehende Miete, die Nachzahlung, die diesen Monat kommt.</li>
            <li>Ja: von einem laufenden Ratenvertrag der Teil, der im nächsten Jahr fällig wird.</li>
            <li>Nein: nicht die gesamte Restschuld eines langjährigen Vertrags. Sonst hätte fast niemand mehr eine Bemessung.</li>
            <li>Nein: kein Abzug für Ausgaben, die erst geplant sind. Ein Urlaub im Sommer ist keine Schuld.</li>
          </ul>
          <p>
            <strong>Wer im Minus lebt, hat eine andere Baustelle.</strong> Ein dauerhafter Dispo ist eine Zinsschuld, und die gehört vor die Zakat-Rechnung, nicht in sie.
          </p>
          <p>
            Wie du herauskommst, steht unter <TL to="/blog/dispo-und-schulden">{beitragName("/blog/dispo-und-schulden")}</TL>.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.wohin.id}>{H.wohin.text}</H2>
        <Fliesstext>
          <p>
            Der sichere Weg sind Arme und Bedürftige. Falsch gegebene Zakat gilt als nicht gezahlt, sie muss noch einmal gegeben werden. Alles zu den Empfängern steht unter{" "}
            <TL to="/blog/zakat#zakat-spenden">{beitragName("/blog/zakat")}</TL>.
          </p>
          <p>Der Unterschied zur Bereinigung ist wichtig genug, um ihn einmal auszuschreiben: Zakat ist eine Pflicht auf dein Vermögen, für die du Lohn erwartest.</p>
          <p>
            Die Bereinigung gibt einen Anteil zurück, der dir nie zustand. Beides wird getrennt gerechnet, siehe <TL to="/blog/ertraege-reinigen">{beitragName("/blog/ertraege-reinigen")}</TL>.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.vorgehen.id}>{H.vorgehen.text}</H2>
        <Fliesstext>
          <p>Am Stichtag zählst du alles Zakatpflichtige zusammen, ziehst kurzfristig fällige Schulden ab und gibst 2,5 Prozent davon. Dafür muss dein Vermögen ein volles Mondjahr über dem Nisab gelegen haben.</p>
          <p>Zakat wird erst fällig, wenn zwei Dinge zusammenkommen. Dein Vermögen liegt über einer Grenze, und es liegt dort ein volles Mondjahr lang.</p>
          <p>
            Die Grenze ist in Gewicht festgelegt, nicht in Euro. Der Tag, an dem du sie überschreitest, ist dein Stichtag. Welche Grenze gilt und warum es zwei gibt, steht unter{" "}
            <TL to="/blog/nisab">{beitragName("/blog/nisab")}</TL>.
          </p>
          <p>
            Das islamische Jahr ist rund elf Tage kürzer als das gregorianische. Der Stichtag wandert deshalb jedes Jahr im Kalender nach vorne. Notiere ihn im islamischen Kalender, nicht
            als „immer im März“.
          </p>
          <p>
            Fällst du zwischendurch unter den Nisab, beginnt die Zählung neu. Steigt dagegen nur der Nisab selbst, weil der Goldpreis steigt, gilt das nach verbreiteter Auffassung nicht als
            Unterschreiten aus eigenem Zutun.
          </p>
          <p>Es zählt der Stand an diesem Tag, nicht der Durchschnitt des Jahres. 2,5 Prozent sind ein Vierzigstel: Von vierzig Teilen gibst du einen ab, und neununddreißig bleiben.</p>
          <ol>
            <li>
              <strong>Depotauszug und Kontostand ziehen.</strong> Alles zum selben Tag. Wer das Datum jedes Jahr gleich hält, hat die Arbeit einmal und danach nie wieder.
            </li>
            <li>
              <strong>Zusammenzählen.</strong> Konto, Bargeld, Fremdwährung, Gold und Silber zum Marktwert, Depot nach der gewählten Bemessung, Krypto zum Kurs.
            </li>
            <li>
              <strong>Kurzfristige Schulden abziehen.</strong> Was im kommenden Jahr fällig ist, nicht mehr.
            </li>
            <li>
              <strong>Mit dem Nisab vergleichen.</strong> Liegt der Betrag darüber und lag er ein volles Mondjahr darüber, ist Zakat fällig.
            </li>
            <li>
              <strong>2,5 Prozent rechnen und zahlen.</strong> Am selben Tag, an dem du rechnest. Was aufgeschoben wird, wird vergessen.
            </li>
            <li>
              <strong>Direkt danach bereinigen.</strong> Die Zahlen liegen ohnehin auf dem Tisch. Das ist der günstigste Moment für den zweiten Termin im Jahr.
            </li>
          </ol>
          <p>
            Wer nicht selbst rechnen will, trägt die Beträge in den <TL to="/zakat-rechner">Zakat Rechner</TL> ein. Dort wählst du unter den Angaben aus, ob du dein Depot langfristig hältst
            oder handelst, und der Rechner nimmt die passende Bemessung.
          </p>
          <p>
            Was Zakat ist, wer sie zahlt und an wen sie geht, steht in <TL to="/blog/zakat">{beitragName("/blog/zakat")}</TL>.
          </p>
          <p>
            <strong>Und wenn du in den letzten Jahren nie Zakat gezahlt hast?</strong> Nachholen, so gut es geht. Zakat verjährt nicht, sie bleibt als Schuld bestehen.
          </p>
          <p>Schätze die vergangenen Jahre anhand alter Kontoauszüge und Jahressteuerbescheinigungen, rechne eher großzügig und zahle in Schritten, wenn es auf einmal nicht geht.</p>
          <p>Danach fängst du mit einem festen Stichtag sauber an. Mehr zum Depot steht unter <TL to="/blog/sind-aktien-haram">{beitragName("/blog/sind-aktien-haram")}</TL>.</p>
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
      <Quellen eintraege={QUELLEN_LISTE} />
    </Base44Seite>
  </main>
);

export default ZakatAufAktienEtfKrypto;
