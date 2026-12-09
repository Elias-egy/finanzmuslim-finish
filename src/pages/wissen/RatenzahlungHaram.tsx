import Seo from "@/components/Seo";
import { BIO, INSTAGRAM, LINKEDIN_FIRMA, PROFILE, SITE, TL, YOUTUBE } from "@/components/blog/bausteine";
import { Bild } from "@/components/beitrag";
import { IlluHandel } from "@/components/illu";
import { Fliesstext, FragenOffen, H2, H3, RuhigeTabelle, brotkrumenSchema, faqSchema, type Frage, Quellen, quellenZitate } from "@/components/blog/bausteine2";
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
import { giroOhneDispo, giroOhneZinsen } from "@/data/giroRatgeber";
import { TITELBILD_F_JPG } from "@/data/titelbilder";
import { zinsHinweis } from "@/data/zinsHinweise";
import { TOP3_ZIEL_KONTO } from "@/config/top3Ziel";
import { ANKER_GIRO, GIRO, GIRO_LOGOS, MATCH_ZIEL_KONTO, NR_EINS, NR_EINS_LOGO, daten, giroAnzahl, platzVon } from "@/pages/blog/bankDaten";
import { beitragName } from "@/data/wissenBeitraege";
import { quellenVon } from "@/data/beitragQuellen";

const QUELLEN_LISTE = quellenVon("ratenzahlung-haram");

/**
 * /blog/ratenzahlung-haram, Umbau in die Form „Erklärer“ (SEO107 Nacht, 06.12.2026, Helfer W2, Zeile L15 der Bauliste, Blatt 05-system.md Abschnitt 3.4 und 4).
 * Hauptwort „ratenzahlung haram“ (20 Suchen, Semrush) steht wortgleich vorn im ersten Satz und als Frage in Title und H1. Nebenwörter der Zeile: „ist klarna haram“ (20)
 * und „paypal ratenzahlung ohne zinsen“ (140) als H2. Title bleibt die gemessene Live-Fassung (titel.tsv Z. 27, „so lassen“, beste Klickrate der Seite, 3,1 %), die H1 trägt
 * Klarna und PayPal. Aufruf-Ziel Girokonto-Vergleich (Bündel Konto), drei Blöcke, Karte rechts, Schluss. Gleiche Datei, gleicher Export, gleiche Adresse.
 * Aussagen zu Klarna und PayPal stehen nur als „laut Anbieter“ mit Stand, aus der Rohablage raw/2026-09-16-paypal-klarna-bedingungen.md (Anbieterseiten am 16.09.2026
 * gelesen); Zinssätze der Anbieter stehen bewusst nicht auf der Seite. Religiöse Aussagen sind die des alten Beitrags in der Sache gleich, mit ihrer Quelle
 * (docs/blog/pruefer-seo106/ratenzahlung-haram.txt.belege.md). Die Stellen ohne Quelle im alten Text („Zinsbetrag in der Marge des Händlers“, „Für viele Gelehrte ist die
 * Vereinbarung das Problem“, „Rückabwickeln muss man nichts“, „älteste Form des verbotenen Zinses“, „unproblematisch“) stehen wortgleich wie alt (P5), Liste für Elias in bau-w2.md.
 * Bankennamen im Kleingedruckten (alt) stehen nicht mehr da.
 */

const PFAD = "/blog/ratenzahlung-haram";
const URL_VOLL = `${SITE}${PFAD}`;
const VEROEFFENTLICHT = { text: "15.08.2026", iso: "2026-08-15T09:00:00+02:00" };
const AKTUALISIERT = { text: "09.12.2026", iso: "2026-12-09T09:00:00+01:00" }; // SEO118 R12: Beschluss 51 der Fiqh-Akademie
const RECHTSHINWEIS =
  "Angaben zu Zahlungsdiensten stammen von deren eigenen Seiten, Stand 16.09.2026. Die Zahlen in den Beispielen sind erfunden.";
const TABELLE_KLASSE =
  "[&_tbody_th]:font-medium [&_tbody_th]:text-[hsl(var(--blog-dunkel))] dark:[&_tbody_th]:text-foreground [&_figcaption]:mt-3 [&_figcaption]:text-[16px] [&_figcaption]:leading-6 [&_figcaption]:text-[hsl(var(--blog-text))]";

/* ------------------------------------------------------------------ */
/* Daten                                                               */
/* ------------------------------------------------------------------ */

/*
 * SEO112 (06.12.2026), Elias SEO111-02 (raw/2026-12-06-elias-seo111-02-cta-top3-ok-bankfragen-eigene-beitraege-dann-live.md): „die CTAs können rein mit entdecke
 * meine Top 3 Konten für Muslime. Aber ich meine nicht in den Text rein.“ Wer statt in Raten zu zahlen spart, braucht das Geld in wenigen Monaten wieder
 * (Sofa, Handy, „zwei Monate sparen“): das gehört auf ein Konto ohne Zinsen, nicht ins Depot. Darum führen die Aufruf-Blöcke wieder zu den Konten;
 * ein Bank-Name steht nur in den Blöcken, nie im Fließtext (SEO111-01: „Die Norris Bank musst du nicht jedes Mal einbringen, wenn sie einfach keinen Sinn macht“).
 */
const NR_EINS_ZINS = zinsHinweis("girokonto", daten(NR_EINS.id)) ?? "";

const SCHLUSS = {
  titel: "Spar statt in Raten: keine Zinsen, kein Dispo, für jeden kostenlos",
  knopfText: "Ich möchte starten",
  ziel: NR_EINS.link!,
  partner: true,
};

/** Beispiel Sofa (Beispielzahlen, keine Daten eines Anbieters): bar, in zwölf Raten, Rate. */
const SOFA = { bar: 1000, raten: 1200, anzahl: 12 };
const SOFA_RATE = SOFA.raten / SOFA.anzahl;
const euroZahl = (n: number) => `${n.toLocaleString("de-DE")} €`;

/* ------------------------------------------------------------------ */
/* Titel, Meta                                                         */
/* ------------------------------------------------------------------ */

/** H1: Hauptwort vorn, Klarna und PayPal als Nebenwörter, Jahr in der H1 (titel.tsv Z. 27, Spalte H1; 05-system Regel 4). */
export const TITEL = "Ist Ratenzahlung haram? Klarna, PayPal und die eine Frage, die 2026 entscheidet";
/** Title-Tag: die gemessene Live-Fassung, „so lassen“ (titel.tsv Z. 27, Platz 6,8, Klickrate 3,1 %), 55 Zeichen. */
export const TITLE_TAG = "Ist Ratenzahlung haram? Die eine Frage, die entscheidet";
export const META =
  "Ist Ratenzahlung haram? Nicht automatisch: Es zählt, ob der Händler dir eine Ware verkauft oder eine Bank Geld leiht. So prüfst du Klarna und PayPal selbst.";

const H = {
  kurz: { id: "kurz-gesagt", text: "Kurz gesagt" },
  haram: { id: "ist-ratenzahlung-haram", text: "Ist Ratenzahlung haram?" },
  preis: { id: "ratenpreis-hoeher", text: "Darf der Ratenpreis höher sein als der Barpreis?" },
  // SEO117 R4: H2 wortgleich wie Googles „Ähnliche Fragen“ (in 7 von 44 Suchseiten, Funnel-Landkarte Abschnitt 4); vorher „Ist eine Null-Prozent-Finanzierung halal?“ (bleibt in der FAQ).
  null: { id: "null-prozent", text: "Ist eine 0% Finanzierung haram?" },
  bank: { id: "bank-erkennen", text: "Woran erkenne ich, ob eine Bank dabei ist?" },
  klarna: { id: "ist-klarna-haram", text: "Ist Klarna haram?" },
  paypal: { id: "paypal-ratenzahlung-ohne-zinsen", text: "Gibt es bei PayPal eine Ratenzahlung ohne Zinsen?" },
  kasse: { id: "pruefung-an-der-kasse", text: "Wie prüfe ich es an der Kasse in dreißig Sekunden?" },
  sparen: { id: "sparen-statt-raten", text: "Wie spare ich statt in Raten zu zahlen?" },
  fragen: { id: "haeufige-fragen", text: "Häufige Fragen" },
} as const;

const INHALT: InhaltEintrag[] = [
  { id: H.kurz.id, titel: H.kurz.text },
  { id: H.haram.id, titel: H.haram.text },
  { id: H.preis.id, titel: H.preis.text },
  { id: H.null.id, titel: H.null.text },
  { id: H.bank.id, titel: H.bank.text, tief: true },
  { id: H.klarna.id, titel: H.klarna.text },
  { id: H.paypal.id, titel: H.paypal.text },
  { id: H.kasse.id, titel: H.kasse.text },
  { id: H.sparen.id, titel: H.sparen.text },
  { id: H.fragen.id, titel: H.fragen.text },
];

/** Produkte laut Anbieter, Stand der Seiten 16.09.2026 (Rohablage raw/2026-09-16-paypal-klarna-bedingungen.md). Keine Zinssätze, nur was der Anbieter zum Vertrag schreibt. */
const PRODUKTE: { id: string; produkt: string; anbieter: string }[] = [
  { id: "klarna-30", produkt: "Klarna: Bezahle in 30 Tagen", anbieter: "30 Tage ab Versand. In den AGB vom 10.07.2026 sind keine Zinsen erwähnt. Das Geld schuldest du danach der Klarna Bank AB, nicht mehr dem Shop." },
  { id: "klarna-3", produkt: "Klarna: Bezahle in 3 Raten", anbieter: "Klarna nennt es zinsfrei. Die erste Zahlung beim Versand, dann nach 30 und 60 Tagen. Keine Gebühren bei pünktlicher Zahlung." },
  { id: "klarna-rate", produkt: "Klarna: Ratenkauf", anbieter: "Bis zu 36 Raten. Klarna prüft deine Bonität, der Zinssatz steht in den AGB." },
  { id: "paypal-30", produkt: "PayPal: Bezahlung nach 30 Tagen", anbieter: "In den Bedingungen (Stand August 2025) steht keine Zinsbestimmung. PayPal prüft deine Kreditwürdigkeit." },
  { id: "paypal-rate", produkt: "PayPal: Ratenzahlung", anbieter: "3, 6, 12 oder 24 Monate. PayPal ist dabei selbst der Kreditgeber. Einzelne Händler bieten 0 % effektiven Jahreszins an." },
  { id: "paypal-frist", produkt: "PayPal: Frist verlängern", anbieter: "Auf insgesamt 60 oder 84 Tage, gegen Gebühr. Die Höhe zeigt PayPal erst im Konto." },
];

/** Die fünf Fälle des alten Beitrags (Abschnitt „Klarna, PayPal und die Bezahlseite im Onlineshop“), Einordnung und Grund wie dort. */
const FAELLE: { id: string; fall: string; wort: string; warum: string }[] = [
  {
    id: "spaeter-summe",
    fall: "Später zahlen, in einer Summe",
    wort: "meist unproblematisch",
    warum: "Du zahlst in 14 oder 30 Tagen denselben Betrag. Der Händler lässt dir nur mehr Zeit, das ist kein Kredit. Achte nur darauf, was bei Verzug passiert.",
  },
  { id: "raten-gleich", fall: "Raten beim Händler, Preis unverändert", wort: "in Ordnung", warum: "Die Summe aller Raten entspricht dem Preis, und es steht kein Kreditvertrag dahinter." },
  {
    id: "raten-aufschlag",
    fall: "Raten mit Aufschlag beim Händler",
    wort: "erlaubt, wenn der Preis vorher feststand",
    warum: "Der höhere Ratenpreis ist zulässig, solange du vor der Unterschrift beide Preise kanntest und sich danach nichts mehr ändert.",
  },
  {
    id: "partnerbank",
    fall: "Ratenkauf über die Partnerbank",
    wort: "Kreditvertrag",
    warum: "Erkennbar an Bonitätsprüfung, Einkommensangaben und einem Bankennamen im Kleingedruckten. Mit einer Bank dazwischen bleibt es ein Kredit, auch wenn 0 % draufsteht.",
  },
  { id: "verzug", fall: "Verzugszinsen in den Bedingungen", wort: "fällt weg", warum: "Wächst die Schuld, wenn du zu spät zahlst, ist die Zinsklausel schon vereinbart. Für viele Gelehrte ist schon die Unterschrift unter diese Klausel das Problem, auch wenn du nie zu spät zahlst." },
];

/** Muster der Daten: jede fest geschriebene Aussage des Beitrags wird von den Daten getragen (Test). */
export const DATEN_AUSSAGEN = {
  "Platz 1 der Konten hat einen Partnerlink": Boolean(NR_EINS.link) && platzVon(NR_EINS.id) === 1,
  "Die Zinsangabe des Anbieters zu Platz 1 steht in den Daten": NR_EINS_ZINS.length > 0,
  "Konten ohne Zinsen liegen unter allen Konten": giroOhneZinsen > 0 && giroOhneZinsen <= giroAnzahl,
  "Konten ohne Dispo ab Start liegen unter allen Konten": giroOhneDispo > 0 && giroOhneDispo <= giroAnzahl,
  "Der Ratenpreis im Beispiel liegt über dem Barpreis, die Rate geht auf": SOFA.raten > SOFA.bar && SOFA_RATE * SOFA.anzahl === SOFA.raten,
  "Sechs Produkte von zwei Anbietern": PRODUKTE.length === 6,
  "Fünf Fälle wie im alten Beitrag": FAELLE.length === 5,
};

/* ------------------------------------------------------------------ */
/* Fragen                                                              */
/* ------------------------------------------------------------------ */

export const FRAGEN: Frage[] = [
  {
    frage: "Ist Ratenzahlung im Islam erlaubt?",
    antwort: [
      "Beim Händler ja. Ein Verkäufer darf für dieselbe Ware einen Barpreis und einen höheren Ratenpreis nennen, solange du beide vor der Unterschrift kennst und sich danach nichts mehr ändert.",
      "Sobald eine Bank dazwischentritt und dir Geld leiht, ist es ein Darlehen und damit ein anderer Fall.",
    ],
  },
  {
    frage: "Darf der Ratenpreis höher sein als der Barpreis?",
    antwort: "Ja, wenn beide Preise vor Vertragsschluss feststehen und du wählen konntest. Danach ist der Preis endgültig: kein Rabatt bei früherer Zahlung, kein Aufschlag bei Verzug.",
  },
  {
    frage: "Ist eine Null-Prozent-Finanzierung halal?",
    antwort: [
      "Läuft sie über eine Bank, nach verbreiteter Auffassung nicht. Du unterschreibst einen Kreditvertrag, auch wenn der Zins bei null steht. Der Zinsbetrag ist dabei nicht verschwunden: Der Händler zahlt ihn der Bank von seinem Gewinn.",
      "Ein Ratenkauf direkt beim Händler ohne Bank ist der saubere Weg.",
    ],
  },
  {
    frage: "Ist Ratenzahlung bei Otto, Amazon oder Klarna haram?",
    antwort: [
      "Das hängt von der gewählten Variante ab, nicht vom Namen des Anbieters.",
      "Reiner Zahlungsaufschub und Ratenkauf beim Händler sind unproblematisch.",
      "Sobald im Bezahlvorgang eine Bonitätsprüfung, Einkommensangaben oder ein Bankenname auftauchen, unterschreibst du einen Kreditvertrag. Wer dir das Geld gibt, siehst du in den Bedingungen.",
    ],
  },
  {
    frage: "Was ist mit dem Handyvertrag, bei dem das Gerät dabei ist?",
    antwort: [
      "Vergleiche den Tarif mit Gerät und denselben Tarif ohne Gerät. Der Unterschied mal die Zahl der Monate ist das, was du für das Gerät zahlst. Ein Beispiel: 40 € mit Gerät, 15 € ohne, 24 Monate, dann zahlst du 600 € für das Gerät.",
      "Solange das ein Vertrag mit dem Anbieter ist und der Preis feststeht, ist es ein Ratenkauf. Wird das Gerät über eine Bank finanziert, gilt das Gleiche wie im Laden.",
    ],
  },
  {
    frage: "Darf ich eine Kreditkarte für Ratenzahlung nutzen?",
    antwort: [
      "Bei der Teilzahlung, oft Revolving genannt, zahlst du die Rechnung in Teilen ab, und auf den Rest kommen Zinsen. Das ist einer der klarsten Fälle.",
      "Bei der Karte selbst gibt es zwei Auffassungen: Manche halten sie für unproblematisch, solange der volle Betrag jeden Monat ausgeglichen wird, andere sehen schon in der Unterschrift unter einen Vertrag mit Zinsklausel das Problem.",
      <>
        Mehr dazu unter <TL to="/blog/kreditkarte-halal">{beitragName("/blog/kreditkarte-halal")}</TL>.
      </>,
    ],
  },
  {
    frage: "Ich habe schon etwas auf Raten gekauft. Was mache ich jetzt?",
    antwort: [
      "Prüf zuerst, mit wem du den Vertrag hast: mit dem Händler oder mit einer Bank. Zinsen und Aufschläge stehen im Vertrag.",
      "Die verbreitete Empfehlung ist, den Rest so schnell wie möglich ganz zu zahlen, wenn Zinsen oder Aufschläge anfallen. Wo das nicht geht, zahlt man wie vereinbart weiter und vermeidet solche Verträge künftig. Rückabwickeln muss man nichts.",
      <>
        Wie du aus dem Minus kommst, steht unter <TL to="/blog/dispo-und-schulden">{beitragName("/blog/dispo-und-schulden")}</TL>. Wie du deinen Fall einordnest, klärst du mit einem Gelehrten.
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
    brotkrumenSchema({ rubrik: "Girokonto", rubrikZiel: GIRO, titel: TITEL, url: URL_VOLL, pfadName: "Blog" }),
    {
      "@type": "Person",
      "@id": `${SITE}/ueber-mich#elias`,
      name: "Elias El-Gendy",
      jobTitle: "Gründer von finanzmuslim",
      description: BIO,
      url: `${SITE}/ueber-mich`,
      image: `${SITE}/elias-el-gendy.webp`,
      worksFor: { "@id": `${SITE}/#organization` },
      knowsAbout: ["Halal Investieren", "Islamic Finance", "Ratenzahlung", "Riba"],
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

const RatenzahlungHaram = () => (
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
          rubrik="Girokonto"
          rubrikZiel={GIRO}
        />
      }
      inhalt={<Base44Inhalt eintraege={INHALT} immerKleben />}
      rechts={<Base44AufrufRechts {...SCHLUSS} logo={NR_EINS_LOGO} />}
      schluss={<Base44Schluss {...SCHLUSS} anbieter={NR_EINS.name} logo={NR_EINS_LOGO} />}
      fuss={<p className="max-w-[760px] text-[13px] leading-relaxed text-muted-foreground">{RECHTSHINWEIS}</p>}
    >
      {/* Antwort zuerst: Hauptwort wortgleich vorn, unter 300 Zeichen. Name aus der H1 (Klarna, PayPal), kein Bank-Name im Fließtext (SEO112, Elias SEO111-02). */}
      <Fliesstext>
        <p data-antwort-zuerst="">
          Ist Ratenzahlung haram? Beim Händler nicht, wenn der Preis vor der Unterschrift feststeht. Über eine Bank ist sie ein Kredit, auch bei 0 %. Bei Klarna und PayPal zählt das einzelne Produkt.
        </p>
        <p>
          Wer spart, statt in Raten zu zahlen, legt das Geld auf ein Girokonto ohne Zinsen. Alle {giroAnzahl} Konten siehst du unter <TL to={GIRO}>{ANKER_GIRO}</TL>.
        </p>
      </Fliesstext>

      <section>
        <H2 id={H.kurz.id}>{H.kurz.text}</H2>
        <Fliesstext>
          <ul>
            <li>
              <strong>Nicht automatisch verboten.</strong> Entscheidend ist, wer dir das Geld gibt: der Händler oder eine Bank.
            </li>
            <li>
              <strong>Beim Händler</strong> darf der Ratenpreis höher sein, solange du beide Preise vor der Unterschrift kanntest. Danach ist der Preis fix.
            </li>
            <li>
              <strong>Über eine Bank</strong> ist es ein Darlehen, auch bei null Prozent.
            </li>
            <li>
              <strong>Bonitätsprüfung und Einkommensangaben</strong> sind ein sicheres Zeichen für einen Kreditvertrag.
            </li>
            <li>
              <strong>Klarna und PayPal</strong> haben mehrere Produkte. Es zählt das Produkt, nicht die Marke.
            </li>
          </ul>
        </Fliesstext>
      </section>

      {/* Aufruf 1 (05-system Regel 15 a): Top 3 der Konten, führt zum Freebie (Elias SEO111-02: „Top 3 Konten für Muslime“ als Block). */}
      <Base44Aufruf erster form="top3" titel={`Meine Top 3 Konten für Muslime aus ${giroAnzahl}`} knopfText="Zu meiner Top 3" ziel={TOP3_ZIEL_KONTO} logos={GIRO_LOGOS} stelle="text-frueh" />

      <section>
        <H2 id={H.haram.id}>{H.haram.text}</H2>
        <Fliesstext>
          <p>
            Ratenzahlung ist nicht automatisch verboten. Beim Händler darf der Ratenpreis höher sein als der Barpreis. Läuft die Ratenzahlung über eine Bank, ist es ein Kredit.
          </p>
          <p>Die meisten fangen an der falschen Stelle an zu prüfen. Sie rechnen die Raten zusammen und vergleichen mit dem Barpreis. Wichtiger ist eine andere Frage, die du an jeder Kasse beantworten kannst:</p>
          <p>
            <strong>Verkauft mir der Händler eine Ware, oder leiht mir eine Bank Geld?</strong>
          </p>
          <p>Das sind zwei völlig verschiedene Geschäfte, auch wenn sie im Laden gleich aussehen und beide „in Raten“ heißen.</p>
        </Fliesstext>
        <div className={TABELLE_KLASSE}>
          <RuhigeTabelle
            merkmalTitel="Frage"
            kompakt
            beschriftung="Der Händler verkauft dir die Ware oder eine Bank leiht dir das Geld, im Vergleich"
            spalten={["Der Händler verkauft dir die Ware", "Eine Bank leiht dir das Geld"]}
            zeilen={[
              { schluessel: "vertrag", merkmal: "Was unterschreibst du?", werte: ["Einen Kaufvertrag, sonst nichts.", "Zusätzlich einen Kreditvertrag."] },
              {
                schluessel: "geld",
                merkmal: "Wer bekommt dein Geld?",
                werte: ["Der Händler wartet auf sein Geld und darf dafür einen höheren Preis nehmen.", "Die Bank zahlt dem Händler, du zahlst der Bank zurück."],
              },
              {
                schluessel: "art",
                merkmal: "Was ist es?",
                werte: ["Handel, und Handel ist ausdrücklich erlaubt.", "Geld gegen mehr Geld über Zeit. Das ist genau der Fall, den das Zinsverbot meint."],
              },
            ]}
          />
        </div>
        <Bild text="Beim Kauf tauschst du Geld gegen Ware, beide Seiten geben etwas her. Genau das unterscheidet ihn vom Darlehen.">
          <IlluHandel />
        </Bild>
      </section>

      {/* Aufruf 2: Selbsttest, führt zum Check der Konten. */}
      <Base44Aufruf form="match" art="konto" titel={selbsttestTitel("konto", giroAnzahl)} knopfText={SELBSTTEST_TEXT} ziel={MATCH_ZIEL_KONTO} stelle="text-kurz" />

      <section>
        <H2 id={H.preis.id}>{H.preis.text}</H2>
        <Fliesstext>
          <p>
            Ja, solange du vor dem Vertrag wählen konntest. Ein Verkäufer darf für dieselbe Ware zwei Preise nennen, einen für sofort und einen für später.
          </p>
          <p>Du entscheidest dich für einen davon, und damit ist der Preis fest. Was du kaufst, ist eine Ware, kein Geld.</p>
          <p>
            <strong>Ein Beispiel.</strong> Das Sofa kostet bar {euroZahl(SOFA.bar)} und in {SOFA.anzahl} Raten zu {euroZahl(SOFA_RATE)} zusammen {euroZahl(SOFA.raten)}. Du wählst die Raten, dann ist der Gesamtpreis
            endgültig.
          </p>
          <p>Zahlst du im achten Monat alles auf einmal, bleibt es bei {euroZahl(SOFA.raten)}. Zahlst du einen Monat zu spät, bleibt es ebenfalls bei {euroZahl(SOFA.raten)}. Der Preis ist der Preis.</p>
          <p>Damit das trägt, müssen drei Dinge stimmen:</p>
          <ol>
            <li>
              <strong>Der Preis steht vor der Unterschrift fest.</strong> Beide Zahlen liegen auf dem Tisch, bevor du dich entscheidest. Was nicht geht: erst unterschreiben und danach schauen, was die
              Ratenzahlung kostet.
            </li>
            <li>
              <strong>Danach ändert sich nichts mehr.</strong> Der vereinbarte Gesamtpreis ist fix. Es gibt keinen Rabatt, wenn du früher fertig bist, und keinen Aufschlag, wenn du später bist.
            </li>
            <li>
              <strong>Bei Verzug kommt nichts dazu.</strong> Steht in den Bedingungen, dass die Schuld bei verspäteter Zahlung wächst, ist es kein reiner Kaufvertrag mehr. Genau diese Erhöhung bei Verzug ist
              die älteste Form des verbotenen Zinses.
            </li>
          </ol>
          {/* SEO118 R12 (ChatGPT-Messung Runde 5, Abschnitt 3: IIFA 51 verlinken): Beschluss Nr. 51 (2/6) „Installment Sales“, iifa-aifi.org/en/32398.html, am 09.12.2026 gelesen:
              First „It is permissible to fix an increased price for a commodity sold on deferred payment … But the sale cannot take place until the parties agree to contract a
              particular mode of payment“; Third „it is not permissible to charge any amount in addition to his principal liability … because it is Ribā“.
              Prüfung R12: „Punkt 1 und 3 so“ statt „das so“, weil Beschluss 51 den Rabatt bei früherer Zahlung (Punkt 2 der Liste) nicht entscheidet, sondern vertagt
              („Recommendation … Payment of the debt before its due date in exchange for a rebate“). */}
          <p>
            Die{" "}
            <a href="https://iifa-aifi.org/en/32398.html" target="_blank" rel="noopener noreferrer">
              Internationale Islamische Fiqh-Akademie
            </a>{" "}
            hat Punkt 1 und 3 so beschlossen (Beschluss 51): Ein höherer Ratenpreis ist erlaubt, wenn vor dem Kauf feststeht, ob du bar oder in Raten zahlst. Jeder Aufschlag bei
            Verzug ist für sie Riba.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.null.id}>{H.null.text}</H2>
        <Fliesstext>
          {/* Fundstellen: Hourani Ep. 21, 00:32:30 („Und weil da 0% Zinsen steht, denken die Leute, es ist halal. Aber das ist nicht so. Es bleibt trotzdem haram.“),
              00:33:18 (Händler verkauft direkt in Raten) und 00:35:58 (höherer Ratenpreis vor Vertragsschluss gestattet). */}
          <p>Läuft sie über eine Bank, ja. Weil da 0 % Zinsen steht, denken die Leute, es sei halal, sagt ein Gelehrter. Es bleibt trotzdem haram.</p>
          <p>Verkauft dir der Händler die Ware selbst in Raten, ist es Handel und kein Kredit.</p>
          <p>
            Eine Bank überweist dem Händler sofort den vollen Betrag, und du hast danach einen Vertrag mit dieser Bank. Damit hat dir nicht der Händler Zeit zum Zahlen gegeben, sondern die Bank
            hat dir Geld geliehen.
          </p>
          <p>
            Es bleibt ein Kreditvertrag, egal ob die Bank mehr zurückbekommt oder gleich viel.
          </p>
          <p>
            Bei einer Null-Prozent-Finanzierung ist der Zinsbetrag nicht verschwunden, er ist im Preis eingerechnet: Der Händler zahlt ihn der Bank von seinem Gewinn, damit er mit 0 % werben kann.
          </p>
          <p>
            Hier hören die meisten Erklärungen im Internet auf. Du unterschreibst einen Kreditvertrag mit einer Bank, und darauf kommt es an, nicht auf die Zahl, die auf dem Werbeschild steht.
          </p>
          <p>
            <strong>Null Prozent macht einen Kreditvertrag nicht zu einem Kaufvertrag. Es macht ihn nur billiger.</strong>
          </p>
          <p>
            Wann du das Geld für den Kauf ohne Kredit zusammen hast, rechnet der <TL to="/sparzielrechner">Sparrechner</TL> aus.
          </p>
          <p>
            Wie du ein Auto ohne Zinsen kaufst: <TL to="/blog/auto-kaufen-ohne-zinsen">{beitragName("/blog/auto-kaufen-ohne-zinsen")}</TL>
          </p>
        </Fliesstext>

        <H3 id={H.bank.id}>{H.bank.text}</H3>
        <Fliesstext>
          <p>Vier Zeichen sagen dir an der Kasse, dass ein Kreditvertrag dahintersteht:</p>
          <ul>
            <li>Du musst Angaben zu deinem Einkommen machen.</li>
            <li>Es wird eine Bonitätsprüfung erwähnt.</li>
            <li>Im Kleingedruckten steht der Name einer Bank, den du nicht erwartet hast.</li>
            <li>In den Unterlagen steht „Widerrufsrecht für Verbraucherdarlehen“. Darlehen heißt Kredit.</li>
          </ul>
          <p>Jedes dieser Zeichen heißt: Das ist ein Kreditvertrag.</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.klarna.id}>{H.klarna.text}</H2>
        <Fliesstext>
          <p>
            Das hängt vom Produkt ab, nicht von der Marke. Diese Anbieter haben mehrere Varianten und ändern sie regelmäßig. Darum kann dir niemand pauschal sagen, ob ein Dienst erlaubt ist.
          </p>
          <p>Die Tabelle zeigt, was Klarna und PayPal zu ihren Produkten selbst schreiben, Stand der Seiten 16.09.2026:</p>
        </Fliesstext>
        <div className={TABELLE_KLASSE}>
          <RuhigeTabelle
            merkmalTitel="Produkt"
            kompakt
            beschriftung="Produkte von Klarna und PayPal mit dem, was der Anbieter selbst zum Vertrag schreibt"
            spalten={["Bedingungen"]}
            zeilen={PRODUKTE.map((p) => ({ schluessel: p.id, merkmal: p.produkt, werte: [p.anbieter] }))}
            quelle="Stand der Anbieterseiten: 16.09.2026. Zinssätze nennen wir hier nicht, sie ändern sich je Händler und Laufzeit. Maßgeblich sind die Angaben des Anbieters im Bezahlvorgang."
          />
        </div>
        <Fliesstext>
          <p>Dazu kommen fünf Fälle, die im Bezahlvorgang am häufigsten vorkommen.</p>
        </Fliesstext>
        <div className={TABELLE_KLASSE}>
          <RuhigeTabelle
            merkmalTitel="Fall"
            kompakt
            beschriftung="Fünf Fälle bei Ratenzahlung mit Einordnung und Grund"
            spalten={["Einordnung", "Warum"]}
            zeilen={FAELLE.map((f) => ({ schluessel: f.id, merkmal: f.fall, werte: [f.wort, f.warum] }))}
          />
        </div>
        <Fliesstext>
          <p>Bei Klarna kommt es darauf an, welchen Knopf du drückst. Entscheidest du dich für den Ratenkauf, prüft Klarna deine Bonität. Den Zinssatz findest du in den AGB.</p>
          <p>Beim Kauf auf Rechnung gibt dir Klarna 30 Tage ab Versand (AGB, Stand 16.09.2026). Verspätungs- und Mahngebühren stehen in den AGB, prüf sie vorher.</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.paypal.id}>{H.paypal.text}</H2>
        <Fliesstext>
          <p>
            PayPal Ratenzahlung ohne Zinsen gibt es nur bei einzelnen Händlern: Sie bieten die Ratenzahlung mit 0 % effektivem Jahreszins an.
          </p>
          <p>Du schließt den Vertrag aber mit PayPal ab, und PayPal schreibt selbst, dass es dabei der Kreditgeber ist.</p>
          <p>Bei „Bezahlung nach 30 Tagen“ steht in den Bedingungen nichts von Zinsen.</p>
          <p>
            Verlängerst du die Frist, verlangt PayPal dafür eine Gebühr. Welche, siehst du erst im Konto. Was beim Zins verboten ist, erklärt <TL to="/blog/zinsen-im-islam">{beitragName("/blog/zinsen-im-islam")}</TL>.
          </p>
          <p>
            Was beim Leasing eines Autos gilt, steht in <TL to="/blog/ist-leasing-haram">{beitragName("/blog/ist-leasing-haram")}</TL>.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.kasse.id}>{H.kasse.text}</H2>
        <Fliesstext>
          <ul>
            <li>
              <strong>Wer bekommt mein Geld?</strong> Der Händler oder eine Bank. Das ist die wichtigste Frage.
            </li>
            <li>
              <strong>Muss ich Einkommen angeben oder wird die Schufa geprüft?</strong> Dann ist es ein Kredit.
            </li>
            <li>
              <strong>Kannte ich beide Preise vor der Unterschrift?</strong> Bar und in Raten, beide auf dem Tisch.
            </li>
            <li>
              <strong>Steht irgendwo ein Zinssatz oder eine Gebühr?</strong> Dann ist es ein Zinsgeschäft.
            </li>
            <li>
              <strong>Was passiert, wenn ich zu spät zahle?</strong> Wächst die Summe durch den Verzug, ist es ein Zinsvertrag.
            </li>
          </ul>
          <p>
            Und die ehrlichste Frage zum Schluss: Brauchst du es jetzt, oder könntest du zwei Monate sparen und es bar kaufen? In den allermeisten Fällen lautet die Antwort: Du könntest. Schulden sind auch ohne Zins nichts, was man ohne Grund aufnimmt.
          </p>
          <p>
            Prüf auch den Vertrag, den du schon hast: Der <TL to="/vorlagen/vertrags-ampel/voll-6kd2">Halal Vertrags-Check</TL> ordnet Ratenzahlung, Leasing und Kreditkarte ein.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.sparen.id}>{H.sparen.text}</H2>
        <Fliesstext>
          <p>
            Du legst die Rate auf ein Konto ohne Zinsen und kaufst später bar. {giroOhneZinsen} von {giroAnzahl} Konten in unserem Vergleich nutzt du ohne Zinsen auf dem Guthaben, bei{" "}
            {giroOhneDispo} wird dir nach der Eröffnung kein Dispo eingeräumt, also kein Rahmen fürs Minus.
          </p>
          <p>
            Alle Konten und ihre Preise siehst du unter <TL to={GIRO}>{ANKER_GIRO}</TL>.
          </p>
          {/* SEO108: eigener Absatz, weil der neue Titel der Zielseite (Linktext) den Absatz über 240 Zeichen brachte. */}
          <p>
            Wie du dein Girokonto in zehn Minuten umstellst, steht unter <TL to="/blog/girokonto-ohne-zinsen">{beitragName("/blog/girokonto-ohne-zinsen")}</TL>.
          </p>
          <p>
            Der Dispo ist die teuerste Form, später zu zahlen. Wie du aus dem Minus kommst, steht unter <TL to="/blog/dispo-und-schulden">{beitragName("/blog/dispo-und-schulden")}</TL>.
          </p>
          <p>
            Wer die Rate lieber in ein Depot ansparen will, findet die Anbieter unter <TL to="/vergleich/depot">{ANKER_VERGLEICH["/vergleich/depot"]}</TL>.
          </p>
          <p>
            Wie die KT Bank Käufe in Raten ohne Zinsen finanziert, liest du unter <TL to="/blog/islamische-bank-deutschland#islamischer-kredit">Gibt es einen islamischen Kredit?</TL>
          </p>
          <p>
            Dieselbe Frage bei der größten Anschaffung findest du unter <TL to="/blog/haus-kaufen-ohne-zinsen">{beitragName("/blog/haus-kaufen-ohne-zinsen")}</TL>.
          </p>
        </Fliesstext>
      </section>

      {/* Aufruf 3: Platz 1 des Girokonto-Vergleichs, direkt zum Partner. Danach kein Aufruf mehr (05-system Regel 15 c). */}
      <Base44Aufruf
        form="eins"
        titel={`Platz 1 von ${giroAnzahl} Konten: ${NR_EINS.name}`}
        satz={NR_EINS_ZINS ? NR_EINS_ZINS : undefined}
        knopfText={`Zur ${NR_EINS.name}`}
        ziel={NR_EINS.link!}
        partner
        logos={[NR_EINS_LOGO]}
        stelle="text-nr1"
      />

      <PartnerHinweis />

      <section>
        <H2 id={H.fragen.id}>{H.fragen.text}</H2>
        <FragenOffen fragen={FRAGEN} />
      </section>
      <Quellen eintraege={QUELLEN_LISTE} />
    </Base44Seite>
  </main>
);

export default RatenzahlungHaram;
