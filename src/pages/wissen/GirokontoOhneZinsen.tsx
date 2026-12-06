import Seo from "@/components/Seo";
import { BIO, INSTAGRAM, LINKEDIN_FIRMA, PROFILE, SITE, TL, YOUTUBE } from "@/components/blog/bausteine";
import { Fliesstext, FragenOffen, H2, H3, RuhigeTabelle, brotkrumenSchema, faqSchema, topDrei, type Frage } from "@/components/blog/bausteine2";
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
import { Bild } from "@/components/beitrag";
import { IlluDepot, IlluDispo } from "@/components/illu";
import { ANKER_VERGLEICH } from "@/data/ankertexte";
import { depotAnzahl } from "@/data/depotRatgeber";
import { giroOhneZinsen } from "@/data/giroRatgeber";
import { ZINSEN_ABSCHALTEN_FRAGE, zinsenAbschaltenJeBank } from "@/data/kiFragen";
import { TITELBILD_F_JPG } from "@/data/titelbilder";
import { zinsHinweis } from "@/data/zinsHinweise";
import { TOP3_ZIEL_KONTO } from "@/config/top3Ziel";
import { ANKER_GIRO, GIRO, GIRO_LOGOS, MATCH_ZIEL_KONTO, NR_EINS, NR_EINS_LOGO, daten, giroAnzahl, kontoGratis, platzVon } from "@/pages/blog/bankDaten";
import { beitragName } from "@/data/wissenBeitraege";

/**
 * /blog/girokonto-ohne-zinsen, Umbau in die Form „Wissensbeitrag und Erklärer“ (SEO107 Nacht, 06.12.2026, Helfer W1, Zeile L06 der Bauliste,
 * Blatt 05-system.md Abschnitt 3.4 und 4): Hauptwort „girokonto ohne zinsen“ (20 Suchen im Monat, Semrush) wortgleich vorn in Title, H1 und erstem Satz,
 * Antwort zuerst, die drei KI-Fragen der Zeile als H2 und FAQ, drei Aufrufe (Top 3, Selbsttest, Platz 1), Karte rechts, Schluss.
 * Gleiche Datei, gleicher Export, gleiche Adresse. Zahlen kommen aus dem Girokonto-Vergleich (giroRatgeber, bankDaten, kiFragen), nie von Hand.
 * Religiöse Aussagen sind die des alten Beitrags in der Sache gleich, mit ihrer Quelle (docs/blog/pruefer-seo106/girokonto-ohne-zinsen.txt.belege.md);
 * neu ist keine. Notiz: Vault data/seo/nacht-2026-12-06/bau-w1.md.
 */

const PFAD = "/blog/girokonto-ohne-zinsen";
const URL_VOLL = `${SITE}${PFAD}`;
const DEPOT = "/vergleich/depot";
const VEROEFFENTLICHT = { text: "16.08.2026", iso: "2026-08-16T09:00:00+02:00" };
const AKTUALISIERT = { text: "06.12.2026", iso: "2026-12-06T09:00:00+01:00" };
const RECHTSHINWEIS =
  "Dieser Beitrag dient zu Bildungszwecken, ist keine Fatwa und keine Rechts- oder Anlageberatung. Zu einzelnen Punkten, besonders zum Konto bei normalen Banken, gibt es unter Gelehrten abweichende Auffassungen.";
const TABELLE_KLASSE =
  "[&_tbody_th]:font-extrabold [&_tbody_th]:text-[hsl(var(--blog-dunkel))] dark:[&_tbody_th]:text-foreground [&_figcaption]:mt-3 [&_figcaption]:text-[16px] [&_figcaption]:leading-6 [&_figcaption]:text-[hsl(var(--blog-text))]";

const SCHLUSS = {
  titel: "Ein Girokonto ohne Zinsen auf dem Guthaben, laut Anbieter",
  knopfText: "Ich möchte starten",
  ziel: NR_EINS.link!,
  partner: true,
};

/* ------------------------------------------------------------------ */
/* Daten                                                               */
/* ------------------------------------------------------------------ */

const ZINS_ZEILEN = zinsenAbschaltenJeBank();
const NR_EINS_GRATIS = kontoGratis(NR_EINS.id);
const NR_EINS_ZINS = zinsHinweis("girokonto", daten(NR_EINS.id)) ?? "";
/** Erstes Depot des Depot-Vergleichs (Alternative zum Tagesgeld), nie von Hand. */
const DEPOT_EINS = topDrei()[0];
/** Rechenbeispiel Inflation: 10.000 € bei 2 % Teuerung nach 10 Jahren, gerundet auf 100 €. */
const KAUFKRAFT = Math.round(10000 / 1.02 ** 10 / 100) * 100;
const euroZahl = (n: number) => `${n.toLocaleString("de-DE")} €`;

/* ------------------------------------------------------------------ */
/* Titel, Meta                                                         */
/* ------------------------------------------------------------------ */

/**
 * H1: Hauptwort vorn (Bauliste L06: „girokonto ohne zinsen“ 20), danach das Versprechen der gemessenen Live-Fassung (titel.tsv: „so lassen“, 1 Klick bei
 * 24 Einblendungen, 4,2 % über dem Title), mit Jahr in der H1 (05-system Regel 4).
 */
export const TITEL = "Girokonto ohne Zinsen: Was du 2026 in zehn Minuten umstellst";
/** Title-Tag: die gemessene Live-Fassung (titel.tsv, Entscheid „so lassen“), 55 Zeichen. */
export const TITLE_TAG = "Girokonto ohne Zinsen: Was du in zehn Minuten umstellst";
export const META = `Girokonto ohne Zinsen: ${giroOhneZinsen} von ${giroAnzahl} Konten nutzt du laut Anbieter ohne Zinsen. So stellst du Dispo, Tagesgeld und Karte in zehn Minuten um, mit Tabelle je Bank.`;

const H = {
  kurz: { id: "kurz-gesagt", text: "Kurz gesagt" },
  abschalten: { id: "zinsen-abschalten-je-bank", text: ZINSEN_ABSCHALTEN_FRAGE },
  umstellen: { id: "in-zehn-minuten-umstellen", text: "Wie stelle ich mein Girokonto in zehn Minuten um?" },
  dispo: { id: "dispo-auf-null", text: "Warum ist der Dispo der wichtigste Handgriff?" },
  tagesgeld: { id: "ist-tagesgeld-haram", text: "Ist Tagesgeld haram und was ist die Alternative?" },
  bonus: { id: "neukundenbonus", text: "Darf ich einen Neukundenbonus mitnehmen?" },
  normal: { id: "normale-bank", text: "Darf ich bei einer normalen Bank bleiben?" },
  kt: { id: "kt-bank-alternative", text: "Gibt es eine Bank, die nach islamischen Grundsätzen arbeitet?" },
  inflation: { id: "inflation", text: "Schützt ein Girokonto ohne Zinsen vor Inflation?" },
  fragen: { id: "haeufige-fragen", text: "Häufige Fragen zum Girokonto ohne Zinsen" },
} as const;

const INHALT: InhaltEintrag[] = [
  { id: H.kurz.id, titel: H.kurz.text },
  { id: H.abschalten.id, titel: H.abschalten.text },
  { id: H.umstellen.id, titel: H.umstellen.text },
  { id: H.dispo.id, titel: H.dispo.text, tief: true },
  { id: H.tagesgeld.id, titel: H.tagesgeld.text },
  { id: H.bonus.id, titel: H.bonus.text },
  { id: H.normal.id, titel: H.normal.text },
  { id: H.kt.id, titel: H.kt.text },
  { id: H.inflation.id, titel: H.inflation.text },
  { id: H.fragen.id, titel: H.fragen.text },
];

/* ------------------------------------------------------------------ */
/* Fragen                                                              */
/* ------------------------------------------------------------------ */

/** FAQ: die Frage der Zeile zur Sparkasse (kein H2, damit sie nicht mit /blog/islamische-bank-deutschland um dieselbe Überschrift kämpft) und die Fragen des alten Beitrags. */
export const FRAGEN: Frage[] = [
  {
    frage: "Ich bin bei der Sparkasse. Ist mein Konto haram und wie mache ich es halal?",
    antwort: [
      "Ein Urteil über dein Konto fälle ich hier nicht. Prüf bei deiner Sparkasse, ob dein Guthaben Zinsen bekommt und ob dir ein Dispo eingeräumt ist, und stell beides ab.",
      <>
        Welche Konten du laut Anbieter ohne Zinsen nutzt, steht unter <TL to={GIRO}>{ANKER_GIRO}</TL>. Zur Hamburger Sparkasse steht mehr unter{" "}
        <TL to="/blog/islamische-bank-deutschland">{beitragName("/blog/islamische-bank-deutschland")}</TL>.
      </>,
    ],
  },
  {
    frage: "Ist ein Girokonto bei einer normalen Bank haram?",
    antwort: [
      "Nach der Auffassung der Mehrheit ist dein Guthaben rechtlich ein Darlehen an die Bank.",
      "Solange es keine ernsthafte Alternative gibt, die kann, was du brauchst, gilt das Konto nach dieser Sicht als nicht verboten, aber auch nicht als guter Zustand. Gibt es eine gleichwertige Alternative, fällt nach dieser Sicht der Grund weg.",
      "Was du selbst unterschreibst, etwa einen Dispo oder ein Festgeld, verantwortest du in jedem Fall selbst.",
    ],
  },
  {
    frage: "Ist der Dispo schon Zins, wenn ich nur zwei Tage im Minus bin?",
    antwort: [
      "Ja. Dispozinsen werden tagesgenau berechnet, es gibt keine Kulanzfrist. Wer Rücklagen hat, ist gehalten, damit auszugleichen. Der sicherste Weg ist, den Dispo aktiv auf null zu setzen, statt ihn nur nicht zu nutzen.",
    ],
  },
  {
    frage: "Darf ich einen Neukundenbonus mitnehmen?",
    antwort: [
      "Wenn die Prämie daran hängt, dass du Geld einzahlst, eine Summe liegen lässt oder die Karte oft benutzt, ist sie ein Zuschlag auf dein Guthaben und damit dasselbe wie Zins.",
      "Eine Weiterempfehlungsprämie ist etwas anderes, dort wird eine Leistung vergütet.",
    ],
  },
  {
    frage: "Reicht es, wenn ich die Zinsen vom Tagesgeldkonto weggebe?",
    antwort: [
      "Beim Girokonto fallen Zinsen an, ohne dass du sie wolltest. Ein Tagesgeld-, Festgeld- oder Sparkonto eröffnest du genau dafür.",
      "Die Zinsen wegzugeben ändert nichts an dem Vertrag, den du dafür geschlossen hast. Solche Konten werden aufgelöst.",
    ],
  },
  {
    frage: "Sind Kontoführungsgebühren erlaubt?",
    antwort: [
      "Ja. Eine monatliche Gebühr ist das Entgelt für eine Dienstleistung, kein Zins.",
      "Sie ist ein Kostenpunkt beim Vergleich, kein religiöses Problem.",
      <>
        {NR_EINS_GRATIS ? `Die ${NR_EINS.name} kostet 0 € im Monat, ohne Bedingung. ` : ""}
        Alle Preise siehst du unter <TL to={GIRO}>{ANKER_GIRO}</TL>.
      </>,
    ],
  },
  {
    frage: "Gibt es ein islamisches Girokonto in Deutschland?",
    antwort: [
      "Die KT Bank AG in Frankfurt nennt sich die erste Bank in Deutschland, die nach den Grundsätzen des islamischen Bankwesens arbeitet. Wir haben sie nicht selbst ausprobiert und empfehlen sie nicht.",
      "Die BaFin hat am 18.11.2026 gemeldet, dass sie Maßnahmen bei der Geldwäscheprävention angeordnet und zwei Bußgelder gegen die Bank festgesetzt hat.",
      <>
        Was Kunden über das Konto sagen, steht unter <TL to="/blog/kt-bank-erfahrungen">{beitragName("/blog/kt-bank-erfahrungen")}</TL>.
      </>,
    ],
  },
  {
    frage: "Ist eine Kreditkarte erlaubt?",
    antwort: [
      "Eine Karte, bei der der volle Betrag jeden Monat abgebucht wird und keine Zinsen anfallen, wird von vielen als unproblematisch angesehen. Andere halten schon die Unterschrift unter einen Vertrag mit Zinsklausel für das Problem.",
      "Die Teilzahlungsfunktion arbeitet in jedem Fall mit Zinsen.",
      <>
        Am einfachsten ist eine Debitkarte, die sofort vom Konto abbucht. Mehr dazu unter <TL to="/blog/kreditkarte-halal">{beitragName("/blog/kreditkarte-halal")}</TL>.
      </>,
    ],
  },
  {
    frage: "Sollte ich mein Geld dann lieber bar zu Hause haben?",
    antwort: [
      "Nein. Bargeld zu Hause verliert genauso an Wert und ist zusätzlich Diebstahl und Feuer ausgesetzt. Das Konto ist der sicherere Ort, nur nicht der richtige für Geld, das du lange nicht brauchst.",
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
    brotkrumenSchema({ rubrik: "", titel: TITEL, url: URL_VOLL, pfadName: "Blog" }),
    {
      "@type": "Person",
      "@id": `${SITE}/ueber-mich#elias`,
      name: "Elias El-Gendy",
      jobTitle: "Gründer von finanzmuslim",
      description: BIO,
      url: `${SITE}/ueber-mich`,
      image: `${SITE}/elias-el-gendy.webp`,
      worksFor: { "@id": `${SITE}/#organization` },
      knowsAbout: ["Halal Investieren", "Islamic Finance", "Girokonto", "Riba"],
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

const GirokontoOhneZinsen = () => (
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
          rubrik="Bankkonto"
          rubrikZiel={GIRO}
        />
      }
      inhalt={<Base44Inhalt eintraege={INHALT} immerKleben />}
      rechts={<Base44AufrufRechts {...SCHLUSS} logo={NR_EINS_LOGO} />}
      schluss={<Base44Schluss {...SCHLUSS} anbieter={NR_EINS.name} logo={NR_EINS_LOGO} />}
      fuss={
        <div className="max-w-[760px] space-y-4 text-[13px] leading-relaxed text-muted-foreground">
          <p>{RECHTSHINWEIS}</p>
          <p id="quellen-zinsen-je-bank">
            Quellen zur Tabelle je Bank:{" "}
            {ZINS_ZEILEN.map((z, i) => (
              <span key={z.bank}>
                {z.quelle.url ? (
                  <a href={z.quelle.url} target="_blank" rel="noopener noreferrer" className="hover:underline">
                    {z.quelle.titel}
                  </a>
                ) : (
                  z.quelle.titel
                )}
                , {z.quelle.stand}
                {i < ZINS_ZEILEN.length - 1 ? "; " : "."}
              </span>
            ))}
          </p>
        </div>
      }
    >
      {/* Antwort zuerst: Hauptwort wortgleich vorn, Name und Zahl aus den Daten, unter 300 Zeichen. */}
      <Fliesstext>
        <p data-antwort-zuerst="">
          Girokonto ohne Zinsen: {giroOhneZinsen} von {giroAnzahl} Konten nutzt du laut Anbieter ohne Zinsen, zum Beispiel die {NR_EINS.name}. Du setzt den Dispo auf null und
          lässt jedes Tagesgeld leer.
        </p>
        <p>
          Alle {giroAnzahl} Konten mit Kosten und Karten siehst du unter <TL to={GIRO}>{ANKER_GIRO}</TL>.
        </p>
      </Fliesstext>

      <section>
        <H2 id={H.kurz.id}>{H.kurz.text}</H2>
        <Fliesstext>
          <ul>
            <li>
              <strong>Dispo:</strong> Auf null setzen ist der wichtigste Handgriff, denn Dispozinsen laufen tagesgenau.
            </li>
            <li>
              <strong>Tagesgeld:</strong> Tagesgeld, Festgeld und Sparbuch löst du auf. Die Zinsen wegzugeben ändert nichts am Vertrag.
            </li>
            <li>
              <strong>Bonus:</strong> Eine Prämie für Einlagen oder Kartennutzung ist ein Zuschlag auf dein Guthaben, eine Empfehlungsprämie nicht.
            </li>
            <li>
              <strong>Gebühren:</strong> Kontoführung ist der Preis für eine Dienstleistung und kein Zins.
            </li>
            <li>
              <strong>Inflation:</strong> Ein Konto ohne Zinsen schützt nicht vor ihr, dafür brauchst du ein Depot.
            </li>
          </ul>
        </Fliesstext>
      </section>

      {/* Aufruf 1 (05-system Regel 15 a): Top 3 der Konten, führt zum Freebie. */}
      <Base44Aufruf
        erster
        form="top3"
        titel={`Meine Top 3 Konten aus ${giroAnzahl}`}
        knopfText="Zu meiner Top 3"
        ziel={TOP3_ZIEL_KONTO}
        logos={GIRO_LOGOS}
        stelle="text-frueh"
      />

      <section>
        <H2 id={H.abschalten.id}>{H.abschalten.text}</H2>
        <Fliesstext>
          <p>
            {giroOhneZinsen} der {giroAnzahl} Konten in unserem Vergleich nutzt du laut Anbieter ohne Zinsen. Bei der {NR_EINS.name} gilt: {NR_EINS_ZINS}
          </p>
          <p>Oft laufen Zinsen nur auf einem eigenen Tagesgeld- oder Extra-Konto. Das eröffnest du nicht oder lässt es leer. So geht es bei jeder Bank:</p>
        </Fliesstext>
        <div className={TABELLE_KLASSE}>
          <RuhigeTabelle
            merkmalTitel="Bank"
            beschriftung="Girokonten und was du tust, damit dein Guthaben keine Zinsen bekommt, laut Anbieter"
            spalten={["So bleibt dein Girokonto ohne Zinsen"]}
            zeilen={ZINS_ZEILEN.map((z) => ({ schluessel: z.bank, merkmal: z.bank, werte: [z.satz] }))}
          />
        </div>
      </section>

      {/* Aufruf 2: Selbsttest, führt zum Check der Konten. */}
      <Base44Aufruf form="match" art="konto" titel={selbsttestTitel("konto", giroAnzahl)} knopfText={SELBSTTEST_TEXT} ziel={MATCH_ZIEL_KONTO} stelle="text-kurz" />

      <section>
        <H2 id={H.umstellen.id}>{H.umstellen.text}</H2>
        <Fliesstext>
          <p>
            Ein Girokonto wickelt deinen Alltag ab. Du gibst dein Geld ab, die Bank hält es bereit, du holst es dir wieder. Ohne Konto ist ein Leben in Deutschland nicht möglich.</p>
          <p>
            Miete, Lohn, Versicherung, alles läuft darüber. Das Konto ist nicht das Problem. Fünf Funktionen daran sind es.
          </p>
          <p>Fünf Dinge an einem Girokonto bringen Zinsen ins Spiel: der Dispo, Zinsen aufs Guthaben, die Kreditkarte mit Teilzahlung, Boni für Einlagen und angehängte Verträge.</p>
          <p>Alle fünf stellst du meist in zehn Minuten im Online-Banking ab, ohne mit jemandem zu sprechen. Der Reihe nach:</p>
          <ol>
            <li>
              <strong>Dispo auf null setzen.</strong> Du findest ihn unter Dispositionskredit oder Überziehungsrahmen.
            </li>
            <li>
              <strong>Verzinste Konten auflösen.</strong> Kündige Tagesgeld, Festgeld und Sparbuch und wähle die Verzinsung am Girokonto ab. Kommen trotzdem Zinsen, gib sie weg, ohne
              eine Belohnung zu erwarten.
            </li>
            <li>
              <strong>Kreditkarte auf volle Abrechnung stellen.</strong> Schalte die Teilzahlung aus, dann bucht die Bank jeden Monat alles ab.
            </li>
            <li>
              <strong>Keine Bonusaktion für Einlagen mitnehmen.</strong> Mehr dazu weiter unten.
            </li>
            <li>
              <strong>Freistellungsauftrag prüfen.</strong> Er kostet nichts, ist nicht verboten und wird wichtig, sobald du ein Depot hast.
            </li>
            <li>
              <strong>Angehängte Verträge durchsehen.</strong> Bausparvertrag, Lebensversicherung und Riester ordnet der{" "}
              <TL to="/vorlagen/vertrags-ampel/voll-6kd2">Halal Vertrags-Check</TL> ein.
            </li>
          </ol>
        </Fliesstext>

        <H3 id={H.dispo.id}>{H.dispo.text}</H3>
        <Fliesstext>
          <p>Dispozinsen werden tagesgenau berechnet. Es gibt keinen Freibetrag von ein paar Tagen, schon der erste Tag im Minus kostet Zinsen.</p>
          <p>Den Dispo nur nicht zu nutzen reicht nicht, solange er eingeräumt ist. Setz den Rahmen aktiv auf null. Rechne damit, dass die Bank abrät, das ist ihr Geschäft. Es ist trotzdem dein Konto.</p>
          <Bild text="Im Minus läuft der Zins jeden Tag mit. Nicht erst ab einer bestimmten Summe und nicht erst ab einer bestimmten Dauer.">
            <IlluDispo />
          </Bild>
          <p>
            Hast du Rücklagen, Gold oder Geld auf einem anderen Konto, bist du gehalten, das Minus damit auszugleichen. Jeder neue Gang ins Minus zählt für sich. Wie du wieder herauskommst, steht unter{" "}
            <TL to="/blog/dispo-und-schulden">{beitragName("/blog/dispo-und-schulden")}</TL>.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.tagesgeld.id}>{H.tagesgeld.text}</H2>
        <Fliesstext>
          <p>Tagesgeld, Festgeld und Sparbuch löst du auf, denn sie zahlen dir einen festen Zins auf dein Geld.</p>
          <p>
            Beim Girokonto lässt sich mit der Unvermeidbarkeit argumentieren. Bei einem Tagesgeldkonto, einem Festgeldkonto oder einem Sparbuch nicht. </p>
          <p>
            Diese Konten haben genau einen Zweck, und der steht in ihrem Namen: Geld hinlegen, damit es mehr wird.
          </p>
          <p>
            Reicht es nicht, die Zinsen einfach wegzugeben? Nein. Die Zinsen wegzugeben heilt nicht den Vertrag, den du unterschrieben hast.
          </p>
          <p>
            Beim Girokonto fallen Zinsen an, ohne dass du sie wolltest. Ein Tagesgeldkonto eröffnest du dagegen genau dafür.
          </p>
          <p>
            Als Alternative brauchst du kein Konto, sondern ein Depot, und das ist etwas anderes. In unserem Vergleich liegt {DEPOT_EINS.anbieter.name} auf Platz {DEPOT_EINS.platz} von{" "}
            {depotAnzahl} Depots.
          </p>
          <p>
            Legt deine Bank ein Tagesgeld nur mit an, zahl dort nichts ein. Wo du statt Tagesgeld anlegst, siehst du unter <TL to={DEPOT}>{ANKER_VERGLEICH[DEPOT]}</TL>.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.bonus.id}>{H.bonus.text}</H2>
        <Fliesstext>
          <p>
            Es kommt darauf an, wofür du ihn bekommst. Zahlt die Bank dir Geld dafür, dass du Geld einzahlst, eine Summe liegen lässt oder die Karte oft benutzt, ist das ein Zuschlag auf
            dein Guthaben: Zins unter anderem Namen.
          </p>
          <p>Eine Weiterempfehlungsprämie ist etwas anderes. Du bekommst sie dafür, dass du jemanden vermittelt hast, also für eine Leistung.</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.normal.id}>{H.normal.text}</H2>
        <Fliesstext>
          <p>
            Nach der Auffassung der Mehrheit ist dein Girokonto rechtlich ein Darlehen an die Bank: Sie arbeitet mit deinem Geld und schuldet dir denselben Betrag zurück. Daraus folgt eine
            Abstufung:
          </p>
          <ul>
            <li>Gibt es keine ernsthafte Alternative für das, was du brauchst, gilt das Konto nicht als verboten, aber auch nicht als guter Zustand.</li>
            <li>Gibt es eine Alternative, die genauso professionell arbeitet und alles kann, was du brauchst, fällt der Grund weg, bei der Zinsbank zu bleiben.</li>
            <li>Kontoführungsgebühren sind kein Zins, sondern das Entgelt für eine Dienstleistung, und daran ist nichts auszusetzen.</li>
          </ul>
          <p>Bei der Bankwahl zählt nicht das Wort islamisch im Namen. Frag dich:</p>
          <ul>
            <li>Verlangt sie Kontoführungsgebühren?</li>
            <li>Vergibt sie selbst Kredite gegen Zinsen?</li>
            <li>Kann sie, was du brauchst, etwa Bargeld einzahlen für dein Gewerbe?</li>
          </ul>
          <p>
            Brauchst du ein Konto für dein Gewerbe, schau unter <TL to="/vergleich/geschaeftskonto">{ANKER_VERGLEICH["/vergleich/geschaeftskonto"]}</TL>.
          </p>
          <p>Beide Seiten sind sich in einem Punkt einig: Was du selbst unterschreibst, verantwortest du. Da hört jede Notwendigkeit auf.</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.kt.id}>{H.kt.text}</H2>
        <Fliesstext>
          <p>Die KT Bank AG in Frankfurt nennt sich die erste Bank in Deutschland, die nach den Grundsätzen des islamischen Bankwesens arbeitet.</p>
          <p>Sie gehört zur türkischen Kuveyt Türk und baut ihr Islamic Banking nach eigener Angabe seit 2015 in Deutschland auf.</p>
          <p>
            Vor einem Wechsel lies die{" "}
            <a
              href="https://www.bafin.de/SharedDocs/Veroeffentlichungen/DE/Massnahmen/60b_KWG_84_WpIG_und_57_GwG/meldung_2026_11_18_kt_bank_ag.html"
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
            >
              Meldung der BaFin vom 18.11.2026
            </a>
            : Sie hat bei der Bank „erneut erhebliche Mängel bei der Prävention von Geldwäsche und Terrorismusfinanzierung“
            festgestellt, Maßnahmen angeordnet und zwei Bußgelder festgesetzt.
          </p>
          <p>
            Wir empfehlen sie nicht, weil wir sie nicht selbst ausprobiert haben.
          </p>
          <p>
            Was das Konto kostet, steht unter <TL to="/blog/islamische-bank-deutschland">{beitragName("/blog/islamische-bank-deutschland")}</TL>. Was Kunden über Konto und App sagen,
            steht unter <TL to="/blog/kt-bank-erfahrungen">{beitragName("/blog/kt-bank-erfahrungen")}</TL>.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.inflation.id}>{H.inflation.text}</H2>
        <Fliesstext>
          <p>
            Nein. Ein Konto ohne Zinsen löst das Zinsproblem, aber nicht das Problem, dass Geld auf dem Konto jedes Jahr weniger wert wird. Bei 2 % Teuerung haben {euroZahl(10000)} nach zehn
            Jahren nur noch rund {euroZahl(KAUFKRAFT)} Kaufkraft.
          </p>
          <p>
            Mit deinem Betrag und deiner Zeit rechnet das der <TL to="/inflationsrechner">Inflationsrechner</TL> aus.
          </p>
          <p>Der Ausweg führt über Sachwerte wie Anteile an Firmen, Gold oder Immobilien, nicht über Zinsen. Dafür brauchst du ein Depot, und das ist etwas anderes als ein Konto.</p>
          <p>
            In unserem Vergleich liegt {DEPOT_EINS.anbieter.name} auf Platz {DEPOT_EINS.platz} von {depotAnzahl} Depots, alle siehst du unter <TL to={DEPOT}>{ANKER_VERGLEICH[DEPOT]}</TL>.
          </p>
          <Bild text="Auf dem Konto liegt Geld. Im Depot liegen Anteile. Der Unterschied entscheidet, ob dein Geld weniger wert wird oder nicht.">
            <IlluDepot />
          </Bild>
          <p>
            Welche Anlagen du im Depot kaufst, steht unter <TL to="/blog/halal-etf">{beitragName("/blog/halal-etf")}</TL>. Was beim Zins verboten ist, erklärt{" "}
            <TL to="/blog/zinsen-im-islam">{beitragName("/blog/zinsen-im-islam")}</TL>.
          </p>
          <p>
            Welche Fehler am Anfang Geld kosten, steht unter <TL to="/blog/haeufige-fehler">{beitragName("/blog/haeufige-fehler")}</TL>.
          </p>
        </Fliesstext>
      </section>

      {/* Aufruf 3: Platz 1 des Girokonto-Vergleichs, direkt zum Partner. Danach kein Aufruf mehr (05-system Regel 15 c). */}
      <Base44Aufruf
        form="eins"
        titel={`Platz 1 von ${giroAnzahl} Konten: ${NR_EINS.name}`}
        satz={NR_EINS_GRATIS ? `Laut Anbieter: ${NR_EINS_ZINS}` : undefined}
        knopfText={`Zur ${NR_EINS.name}`}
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

export default GirokontoOhneZinsen;
