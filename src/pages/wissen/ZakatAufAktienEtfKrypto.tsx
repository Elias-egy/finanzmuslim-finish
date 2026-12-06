import Seo from "@/components/Seo";
import { BIO, INSTAGRAM, LINKEDIN_FIRMA, PROFILE, SITE, TL, YOUTUBE } from "@/components/blog/bausteine";
import { Fliesstext, FragenOffen, H2, MATCH_ZIEL, RuhigeTabelle, TOP3_ZIEL, brotkrumenSchema, faqSchema, topDrei, type Frage } from "@/components/blog/bausteine2";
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
 * /blog/zakat-auf-aktien-etf-krypto, Umbau in die Form „Wissensbeitrag und Erklärer“ (SEO107 Nacht, 06.12.2026, Bau-Helfer W4, Zeile L32 der Bauliste,
 * Blatt 05-system.md Abschnitt 3.4 und 4): Hauptwort „zakat auf aktien“ (20 Suchen, Bauliste) wortgleich vorn in Title, H1 und erstem Satz, die Frage
 * „Wie berechne ich Zakat auf Aktien und ETFs?“ wortgleich als H2 mit der Antwort in den ersten Sätzen, drei Aufrufe zum Depot-Vergleich,
 * Karte rechts, Schluss. Gleiche Datei, gleicher Default-Export, gleiche Adresse. Zahlen der Depots kommen aus den Daten, nie von Hand.
 * Die Rechnung des Zakat Rechners bleibt unverändert (zwei Bemessungen, ein Viertel für langfristig gehaltene Anteile, Vorgabe Elias 10.11.2026).
 * Die Bauliste vermerkt eine Abweichung zu den Positionen von Hourani (Aktien bei Buy-and-Hold, Schulden): Entscheid Elias vor Ausbau.
 * Darum steht, was ohne Quelle war, als Aussage über den Rechner oder neutral; was wegfiel, steht in der Notiz bau-w4.md (Vault data/seo/nacht-2026-12-06/).
 * Religiöse Aussagen stehen mit ihrer Quelle in docs/blog/pruefer-seo106/zakat-auf-aktien-etf-krypto.txt.belege.md.
 */

const PFAD = "/blog/zakat-auf-aktien-etf-krypto";
const URL_VOLL = `${SITE}${PFAD}`;
const DEPOT = "/vergleich/depot";
const KRYPTO = "/vergleich/krypto";
const EDELMETALLE = "/vergleich/edelmetalle";
const VEROEFFENTLICHT = { text: "05.09.2026", iso: "2026-09-05T09:00:00+02:00" };
const AKTUALISIERT = { text: "06.12.2026", iso: "2026-12-06T09:00:00+01:00" };
const RECHTSHINWEIS =
  "Dieser Beitrag gibt bekannte Positionen wieder und dient ausschließlich zu Bildungszwecken. Er ist keine Fatwa und keine Steuer- oder Anlageberatung. Zur Wahl des Nisab-Maßstabs, zur Bemessung von Wertpapieren, zur Behandlung von Schmuck und zur Verteilung an die Empfänger bestehen unter Gelehrten unterschiedliche Auffassungen. Der Wert von einem Viertel für langfristig gehaltene Anteile ist eine Näherung, kein feststehender Wert. Die Zahlen in den Beispielen sind erfunden.";
const TABELLE_KLASSE =
  "[&_tbody_th]:font-extrabold [&_tbody_th]:text-[hsl(var(--blog-dunkel))] dark:[&_tbody_th]:text-foreground [&_figcaption]:mt-3 [&_figcaption]:text-[16px] [&_figcaption]:leading-6 [&_figcaption]:text-[hsl(var(--blog-text))]";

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
export const TITEL = "Zakat auf Aktien, ETFs und Krypto berechnen 2026";
/** Title-Tag wie bisher auf dem Zweig, ohne Jahr. */
export const TITLE_TAG = "Zakat auf Aktien, ETFs und Krypto berechnen";
export const META =
  "Zakat auf Aktien: So rechnest du 2,5 Prozent auf Depot, ETFs, Krypto und Gold, wann dein Stichtag gilt, welche Schulden du abziehst und wohin das Geld geht.";

const H = {
  kurz: { id: "kurz-gesagt", text: "Kurz gesagt" },
  berechnen: { id: "zakat-berechnen", text: "Wie berechne ich Zakat auf Aktien und ETFs?" },
  zaehlt: { id: "was-zaehlt-mit", text: "Was zählt zur Zakat und was nicht?" },
  ab: { id: "ab-wann-zakat", text: "Ab wann muss ich Zakat zahlen?" },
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
      "Unser Zakat Rechner rechnet Aktien und ETFs mit. Strittig ist, worauf du die 2,5 Prozent rechnest.",
      "Wer die Anteile zum Weiterverkauf hält, nimmt den vollen Kurswert. Für langfristig gehaltene Anteile setzt unser Zakat Rechner ein Viertel des Depotwerts an.",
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
    frage: "Zählt mein Girokonto mit?",
    antwort: [
      "Ja. Für die Zakat braucht es vollständiges Eigentum, also Eigentum und Verfügungsgewalt.",
      "Das Guthaben liegt zwar bei der Bank, du kannst aber jederzeit überweisen, abheben und bezahlen. Diese Verfügung genügt, deshalb zählt das Konto mit.",
    ],
  },
  {
    frage: "Welche Schulden darf ich abziehen?",
    antwort: [
      "Unser Zakat Rechner zieht kurzfristig fällige Schulden ab. Bei einem langlaufenden Vertrag ist das der Teil, der im kommenden Jahr fällig wird, nicht die gesamte Restschuld.",
    ],
  },
  {
    frage: "Kann ich die Zakat an eine Moschee geben?",
    antwort: [
      "Nein. Ein Gelehrter rät, die Zakat nicht selbst in ein Projekt zu geben. In Deutschland ist der sichere Weg, sich an die ersten beiden Gruppen zu halten, also an Arme und Bedürftige.",
      "Falsch gegebene Zakat gilt als nicht gezahlt.",
    ],
  },
  {
    frage: "Ist die Bereinigung meiner Aktienerträge Teil der Zakat?",
    antwort: [
      <>
        Nein, das sind zwei verschiedene Dinge. Die Bereinigung gibt einen Ertragsanteil weiter, der dir nie zustand. Mehr dazu steht unter{" "}
        <TL to="/blog/ertraege-reinigen">Aktienbereinigung</TL>.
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
  titel: "Dein erstes Halal-Depot, ohne Zinsen aufs Guthaben",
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
          Zakat auf Aktien: Die Zakat beträgt 2,5 Prozent, sobald dein Vermögen ein volles Mondjahr über dem Nisab liegt. Wie du dein Depot ansetzt, rechnet der Zakat Rechner für dich aus.
        </p>
        <p>
          Für dein Depot: {depotOhneZinsen} von {depotAnzahl} Depots nutzt du laut Anbieter ohne Zinsen, zum Beispiel bei {NR_EINS.name}. Welche das sind, steht unter{" "}
          <TL to={DEPOT}>{ANKER_VERGLEICH[DEPOT]}</TL>.
        </p>
      </Fliesstext>

      <section>
        <H2 id={H.kurz.id}>{H.kurz.text}</H2>
        <Fliesstext>
          <ul>
            <li>Zakatpflichtig sind Geld, Währungen, Gold und Silber, dazu Krypto. Unser Zakat Rechner rechnet auch Aktien, ETFs und Sukuk mit.</li>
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
          <p>Aktien und Fondsanteile rechnet unser Zakat Rechner mit. Strittig ist, worauf du die 2,5 Prozent rechnest. Und das hängt daran, warum du sie hältst.</p>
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
          <p>Das Viertel ist eine Näherung, kein feststehender Wert. Wer es genauer will, liest die Bilanz der Firma und rechnet den Anteil selbst aus.</p>
          <p>Bei einem breiten ETF mit hunderten Positionen ist das nicht machbar, deshalb rechnet unser Zakat Rechner dort mit der Näherung.</p>
          <p>Wer unsicher ist, nimmt die höhere Bemessung. Wer wechselt, sollte es nicht jedes Jahr neu tun: eine Absicht, ein Weg, dabei bleiben.</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.zaehlt.id}>{H.zaehlt.text}</H2>
        <Fliesstext>
          <p>Zakatpflichtig sind Geld, Währungen, Gold und Silber. Dazu zählt Krypto. Unser Zakat Rechner rechnet auch Aktien, ETFs und Sukuk mit.</p>
          <p>Die Regel dahinter heißt vollständiges Eigentum. Sie hat zwei Bedingungen: Dir muss die Sache gehören, und du musst über sie verfügen können.</p>
        </Fliesstext>
        <div className={TABELLE_KLASSE}>
          <RuhigeTabelle
            merkmalTitel="Was"
            beschriftung="Was in die Zakat-Rechnung geht: Bargeld und Girokonto, Fremdwährung, Gold und Silber, Krypto, Aktien und ETFs, Sachen, die du benutzt, und gesperrte Guthaben"
            spalten={["Zählt es mit?", "Warum"]}
            zeilen={[
              {
                schluessel: "konto",
                merkmal: "Bargeld und Girokonto",
                werte: ["Ja", "Das Konto liegt bei der Bank, du kannst aber jederzeit überweisen, bezahlen und abheben."],
              },
              { schluessel: "waehrung", merkmal: "Fremdwährung", werte: ["Ja", "Währungen gehören zu den Finanzmitteln."] },
              { schluessel: "gold", merkmal: "Gold und Silber", werte: ["Ja", "Gold und Silber gehören zu den Finanzmitteln."] },
              { schluessel: "krypto", merkmal: "Krypto", werte: ["Ja", "Ob Währung oder Handelsware, beides ist zakatpflichtig."] },
              { schluessel: "aktien", merkmal: "Aktien, ETFs, Sukuk", werte: ["Im Zakat Rechner ja", "Wie viel davon, hängt von deiner Absicht ab, siehe die zwei Bemessungen oben."] },
              {
                schluessel: "benutzt",
                merkmal: "Wohnung, Auto, Möbel, die du selbst nutzt",
                werte: ["Nicht im Zakat Rechner", "Was du benutzt und nicht verkaufst, geht dort nicht ein."],
              },
              {
                schluessel: "gesperrt",
                merkmal: "Eine Rente, auf die du noch nicht zugreifen kannst",
                werte: ["Nein, bis du verfügen kannst", "Dir fehlt die zweite Bedingung, die Verfügung."],
              },
            ]}
          />
        </div>
      </section>

      {/* Aufruf 2: Selbsttest der Depots (05-system Regel 15 b). */}
      <Base44Aufruf form="match" titel={selbsttestTitel("depot", depotAnzahl)} knopfText={SELBSTTEST_TEXT} ziel={MATCH_ZIEL} stelle="text-kurz" />

      <section>
        <H2 id={H.ab.id}>{H.ab.text}</H2>
        <Fliesstext>
          <p>Zakat wird erst fällig, wenn zwei Dinge zusammenkommen. Dein Vermögen liegt über einer Grenze, und es liegt dort ein volles Mondjahr lang.</p>
          <ol>
            <li>
              <strong>Der Nisab wird erreicht.</strong> Die Grenze ist in Gewicht festgelegt, nicht in Euro. Der Tag, an dem du sie überschreitest, ist dein Stichtag. Welche Grenze gilt,
              steht unter <TL to="/blog/nisab">Nisab 2026: ab welchem Vermögen Zakat fällig wird</TL>.
            </li>
            <li>
              <strong>Ein volles Mondjahr vergeht.</strong> Das islamische Jahr ist rund elf Tage kürzer als das gregorianische. Der Stichtag wandert deshalb jedes Jahr im Kalender
              nach vorne. Notiere ihn im islamischen Kalender, nicht als „immer im März“.
            </li>
            <li>
              <strong>Am Stichtag wird gerechnet.</strong> Alles zusammenzählen, was mitzählt, kurzfristig fällige Schulden abziehen, davon 2,5 Prozent.
            </li>
          </ol>
          <p>
            <strong>Mondjahr.</strong> Ein volles islamisches Jahr über dem Nisab. Fällst du zwischendurch darunter, beginnt die Zählung neu.
          </p>
          <p>Steigt dagegen nur der Nisab selbst, weil der Goldpreis steigt, rät ein Gelehrter, die Zählung nicht neu zu beginnen.</p>
          <p>
            <strong>2,5 Prozent sind ein Vierzigstel.</strong> Von vierzig Teilen gibst du einen ab, und neununddreißig bleiben.
          </p>
        </Fliesstext>
      </section>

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
              { schluessel: "sukuk", merkmal: "Sukuk", werte: ["Zählt im Depot mit", "Unser Zakat Rechner nimmt Sukuk mit ihrem Wert am Stichtag zum Depotwert."] },
              {
                schluessel: "gold",
                merkmal: "Gold und Silber",
                werte: ["Marktwert", "Barren, Münzen und physisch hinterlegte Wertpapiere zählen mit ihrem Marktwert am Stichtag, nicht mit dem Kaufpreis."],
              },
              {
                schluessel: "immo",
                merkmal: "Eine Immobilie",
                werte: ["Kommt darauf an", "Unser Zakat Rechner rechnet keine Immobilie mit. Ob und wie sie zählt, hängt davon ab, ob du sie bewohnst, vermietest oder zum Weiterverkauf hältst."],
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
            Ob du eine bestimmte Münze überhaupt halten solltest, ist eine andere Frage. Sie steht unter <TL to="/blog/ist-bitcoin-halal">{beitragName("/blog/ist-bitcoin-halal")}</TL>. Eine Übersicht der
            Börsen steht im <TL to={KRYPTO}>Krypto Börsen Vergleich</TL>.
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
          <p>
            Unser Zakat Rechner zieht kurzfristig fällige Schulden ab, aber nicht in voller Höhe. Bei einem langlaufenden Vertrag ist das der Teil, der im kommenden Jahr zu zahlen ist,
            nicht die ganze Restsumme.
          </p>
          <ul>
            <li>Abgezogen werden offene Rechnungen, ausstehende Miete und die Nachzahlung, die diesen Monat kommt.</li>
            <li>Von einem laufenden Ratenvertrag wird der Teil abgezogen, der im nächsten Jahr fällig wird.</li>
            <li>Nicht abgezogen wird die gesamte Restschuld eines langjährigen Vertrags.</li>
            <li>Nicht abgezogen werden Ausgaben, die erst geplant sind. Ein Urlaub im Sommer ist keine Schuld.</li>
          </ul>
          <p>
            Ein dauerhafter Dispo ist ein Zinsvertrag. Wie du herauskommst, steht unter <TL to="/blog/dispo-und-schulden">{beitragName("/blog/dispo-und-schulden")}</TL>.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.wohin.id}>{H.wohin.text}</H2>
        <Fliesstext>
          <p>
            Der Koran nennt in Sure at-Tauba acht Gruppen von Empfängern. Historisch hat ein Staat die Zakat eingesammelt und auf diese Gruppen verteilt, und die meisten klassischen
            Regeln setzen genau das voraus.
          </p>
          <p>
            Ohne diese Struktur rät ein Gelehrter, bei zwei Gruppen zu bleiben, den Armen und den Bedürftigen. Über sie entscheidet niemand für dich. Du selbst legst nicht fest, ob
            etwa Schuldner oder Reisende in Not bedacht werden.
          </p>
          <p>
            <strong>Falsch gegebene Zakat gilt als nicht gezahlt.</strong> Sie muss dann noch einmal gegeben werden.
          </p>
          <ul>
            <li>Ja: an Arme und Bedürftige, direkt oder über eine anerkannte Organisation mit Zakat-Verwendung.</li>
            <li>Nein: nicht in ein Projekt wie den Bau einer Moschee. Du gibst die Zakat nicht selbst in ein Projekt.</li>
            <li>Nein: nicht mit der Bereinigung deiner Aktienerträge verrechnen. Das sind zwei verschiedene Dinge.</li>
          </ul>
          <p>Der Unterschied zur Bereinigung ist wichtig genug, um ihn einmal auszuschreiben: Zakat ist eine Pflicht auf dein Vermögen, für die du Lohn erwartest.</p>
          <p>
            Die Bereinigung gibt einen Anteil weiter, der dir nie zustand. Beides wird getrennt gerechnet, siehe <TL to="/blog/ertraege-reinigen">Aktienbereinigung</TL>.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.vorgehen.id}>{H.vorgehen.text}</H2>
        <Fliesstext>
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
            <strong>Und wenn du in den letzten Jahren nie Zakat gezahlt hast?</strong> Nachholen, so gut es geht.
          </p>
          <p>Schätze die vergangenen Jahre anhand alter Kontoauszüge und Jahressteuerbescheinigungen, rechne eher großzügig und zahle in Schritten, wenn es auf einmal nicht geht.</p>
          <p>Danach fängst du mit einem festen Stichtag sauber an. Mehr zum Depot steht unter <TL to="/blog/sind-aktien-haram">{beitragName("/blog/sind-aktien-haram")}</TL>.</p>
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

export default ZakatAufAktienEtfKrypto;
