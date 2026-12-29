import type { ReactNode } from "react";
import Seo from "@/components/Seo";
import { BIO, INSTAGRAM, LINKEDIN_FIRMA, PROFILE, SITE, TL, YOUTUBE } from "@/components/blog/bausteine";
import { Fliesstext, FragenOffen, H2, H3, RuhigeTabelle, brotkrumenSchema, faqSchema, type Frage, Quellen, quellenZitate } from "@/components/blog/bausteine2";
import {
  Base44Aufruf,
  Base44AufrufRechts,
  Base44Foto,
  Base44Inhalt,
  Base44Kopf,
  Base44Link,
  Base44SatzAufruf,
  Base44Schluss,
  Base44Seite,
  Base44Titelbild,
  PartnerHinweis,
  SELBSTTEST_TEXT,
  type EintragFoto,
  type InhaltEintrag,
  selbsttestTitel,
} from "@/components/blog/bestenlisteBase44";
import { TITELBILD_F_JPG } from "@/data/titelbilder";
import { TOP3_ZIEL_KONTO } from "@/config/top3Ziel";
import { zinsHinweis } from "@/data/zinsHinweise";
import { TITEL as GIROKONTO_OHNE_ZINSEN_TITEL } from "@/pages/wissen/GirokontoOhneZinsen";
import { ANKER_GIRO, GIRO, GIRO_LOGOS, KT_ID, MATCH_ZIEL_KONTO, daten, geld, giroAnzahl, giroReihe, istNull, noteVon, platzVon, w } from "./bankDaten";
import { OHNE_ZINS_UND_DISPO, zeilenGegen } from "./bankZeilen";
import { TITLE_TAG as KT_SEITE_ANKER } from "./KtBankHalal";
import { type QuellenEintrag, quellenVon } from "@/data/beitragQuellen";
import { NORIS_BEWERTUNGEN } from "@/data/norisbankBewertungen";
import { GIRO_TOP3_RECHTS, GIRO_TOP3_TITEL, PLATZ_EINS_GRUND_GIRO } from "./aufrufEnde";
import { NORIS_EIGNUNG, NORIS_EIGNUNG_QUELLEN } from "@/data/norisEignung";

/**
 * /blog/norisbank-erfahrungen (SEO107 Nacht, Bau-Helfer N1, 06.12.2026), Zeile N04 der Bauliste, Art „Anbieter-Beitrag: Erfahrungen“ (05-system.md 3.3).
 * Hauptwort „norisbank erfahrungen“ (720 Suchen im Monat, KD 28, Semrush). Die Norisbank ist Platz 1 im Girokonto-Vergleich und Partner.
 *
 * SEO118 Runde 14 (Bau-Helfer A, 09.12.2026) nach Elias SEO118-07 (Vault raw/2026-12-09-elias-seo118-07-freigabe-feedback-fuenf-beitraege.md):
 * „Trustpilot kannst du raus“, „die Tabelle muss besser zitierbar sein“, „Kritische Anleger … ist ja keine richtige Quelle“, „Keine Gesamtnote“,
 * „lieber schon mit den anderen Redaktionen gehen“, „noch mehr Muslimenkontext“, „Es kommt ganz gut an, wenn du Screenshots hast“.
 * Darum: Trustpilot und Kritische Anleger ganz raus; die Tabelle nennt je Quelle Note, Grundlage und Stand, ganz oben unsere eigene Note aus dem
 * Girokonto-Vergleich (`noteVon`); Finanztip hat keine Gesamtnote und steht deshalb nur im Text. Echte Bildschirmfotos aus Elias' Chrome (09.12.2026) unter
 * public/blog/norisbank/. Kostenlos für jeden (Elias SEO118-08: „lass es auch für jeden“), Bestandskunden ab 01.01.2027 als kurzer Zusatz nach der Pressemitteilung vom 01.12.2026. Kein „laut“ (memory kein-laut-anbieter), die Quelle steckt im Link.
 * Nie „getestet“, nie „meine Erfahrung“: Ob Elias ein Konto hat, steht hier nicht (memory sag-was-elias-hat-nie-was-nicht).
 * Belege der Zahlen: Vault data/seo/seo118/r14a/belege.md.
 */

const PFAD = "/blog/norisbank-erfahrungen";
const URL_VOLL = `${SITE}${PFAD}`;
const BANK_SEITE = "/blog/islamische-bank-deutschland";
const GOZ_SEITE = "/blog/girokonto-ohne-zinsen";
const KT_SEITE = "/blog/kt-bank-erfahrungen";
/** Linktext gleich dem Titel der Zielseite (05-system.md Regel 27). */
const BANK_SEITE_ANKER = "Islamische Bank Deutschland";
/** Tag, an dem Noten, App-Bewertungen und Seiten der Bank gelesen wurden. */
const STAND = "09.12.2026";

/** Quellen der Seite, gelesen am 09.12.2026 (Finanztip-Zitate am 06.12.2026). */
export const NB_QUELLEN = {
  appStore: "https://apps.apple.com/de/app/norisbank-mobile/id425156857",
  googlePlay: "https://play.google.com/store/apps/details?id=com.db.mm.norisbank&hl=de",
  finanztip: "https://www.finanztip.de/erfahrungen/norisbank/",
  bankingcheck: "https://www.bankingcheck.de/banken/norisbank",
  finanzfluss: "https://www.finanzfluss.de/vergleich/girokonto/",
  startseite: "https://www.norisbank.de/",
  girokonto: "https://www.norisbank.de/girokonto/privatkunden/top-girokonto.html",
  presse: "https://www.norisbank.de/ueber-uns/presse/aktuelles/presseinformation-norisbank-top-girokonto-kostenlos.html",
  sicherheit: "https://www.norisbank.de/service/kontakt-und-wissen/haeufige-fragen/faq-sicherheit.html",
  /** SEO116: Preisaushang vom 01.12.2026 („Monatliche Grundgebühr (Kontoführung) 0,00 EUR“, Fußnote „Ab 18 Jahren, Bonität vorausgesetzt“). */
  preisaushang: "https://www.norisbank.de/dam/norisbank/de/shared/pdf/nb_Preisaushang.pdf",
} as const;

/** Zahlen aus den gelesenen Seiten (09.12.2026), Belege in src/data/norisbankBewertungen.ts; der Platz-1-Grund im Schluss aller Beiträge liest dieselben. */
export const BEWERTUNGEN = NORIS_BEWERTUNGEN;

export const TITEL = "Norisbank Erfahrungen 2026: was Kunden über Girokonto, App und Service sagen";
export const TITLE_TAG = "Norisbank Erfahrungen 2026: Kosten, Zinsen, App und Kritik";
export const META = `Norisbank Erfahrungen für Muslime: warum das Girokonto Platz 1 unter meinen ${giroAnzahl} Girokonten ist, was Kunden über App und Service sagen und was du auslässt.`;
const VEROEFFENTLICHT = { text: "06.12.2026", iso: "2026-12-06T09:00:00+01:00" };
const AKTUALISIERT = { text: "09.12.2026", iso: "2026-12-09T09:00:00+01:00" };
export { VEROEFFENTLICHT, AKTUALISIERT };
const RECHTSHINWEIS = `Bewertungen und Angaben der Bank wie am ${STAND} gelesen.`;
const TABELLE_KLASSE =
  "[&_tbody_th]:font-medium [&_tbody_th]:text-[hsl(var(--blog-dunkel))] dark:[&_tbody_th]:text-foreground [&_figcaption]:mt-3 [&_figcaption]:text-[16px] [&_figcaption]:leading-6 [&_figcaption]:text-[hsl(var(--blog-text))]";

export const NORIS_ID = "norisbank-top-girokonto";
const noris = daten(NORIS_ID);
export const NORIS_PLATZ = platzVon(NORIS_ID);
/** Unsere Note aus dem Girokonto-Vergleich, etwa „5,0“ (Elias SEO118-07: „Keine Gesamtnote“). */
export const NORIS_NOTE = noteVon(NORIS_ID);
const NORIS_LOGO = { id: noris.id, name: noris.name, domain: noris.domain };
const NORIS_ZINS_UND_DISPO = noris.werte.zinsfreiAbStart === "gut" && noris.werte.keinDispoAbStart === "gut";
const KT_PLATZ = platzVon(KT_ID);
const SCHLUSS = { titel: `Keine Zinsen, kein Dispo, für jeden kostenlos: mein Platz 1 unter ${giroAnzahl} Girokonten`, knopfText: "Ich möchte starten", ziel: noris.link!, partner: true, grund: PLATZ_EINS_GRUND_GIRO };
/** Kontoführung im Monat aus den Daten („0 €“). */
const KONTO_PREIS = geld(w(noris, "kontofuehrung"));
/** SEO116: „0 € ohne Bedingung“ nur, solange die Daten des Vergleichs 0 € ohne Bedingung führen (Beleg kontopreise.ts: Startseite und Preisaushang 01.12.2026). */
export const OHNE_BEDINGUNG = istNull(KONTO_PREIS) && /^0\s?€$/.test(w(noris, "kontofuehrung").trim());
const ZINS_SATZ = zinsHinweis("girokonto", noris) ?? "";
/** Tabelle „Was kostet das Girokonto?“: dieselben Zeilen wie auf der Bank-Seite, nur die Norisbank, ohne App-Bewertung (die Zahlen stehen oben) und ohne Filialen. */
const KOSTEN_ZEILEN = zeilenGegen(NORIS_ID, NORIS_ID).filter((z) => !z.merkmal.startsWith("App-Bewertung") && z.merkmal !== "Filialen" && z.merkmal !== "Platz im Vergleich");
const ALTERNATIVEN = [giroReihe[1].id, giroReihe[2].id];
const ALTERNATIVEN_OHNE_ZINS = ALTERNATIVEN.every((id) => daten(id).werte.zinsfreiAbStart === "gut" && daten(id).werte.keinDispoAbStart === "gut");
const KOSTENLOS_EINZAHLEN = /Kostenlos an Geldautomaten der Deutschen Bank/.test(w(noris, "bargeldEinzahlen"));

/** Echte Bildschirmfotos aus Elias' Chrome (09.12.2026, Skill chrome-arbeit), Zuschnitt 16 : 9 wie public/blog/versus/*.jpg; das dritte Bild liegt seit SEO112 im Repo. */
export const FOTOS: Record<"startseite" | "girokonto", EintragFoto> = {
  startseite: {
    src: "/blog/norisbank/norisbank-startseite-girokonto.jpg",
    alt: "Startseite der Norisbank: Dein Girokonto. 0 € Kontoführung. Du zahlst 0 € im Monat für die Kontoführung, auch ohne Mindestgeldeingang",
    breite: 1456,
    hoehe: 819,
  },

  girokonto: {
    src: "/blog/islamische-bank/norisbank-girokonto.jpg",
    alt: "Girokonto-Seite der Norisbank mit dem Satz Mehr Freiheit im Alltag, Girokonto inklusive",
    breite: 1440,
    hoehe: 810,
  },
};

/**
 * Quellen unten: das Register in beitragQuellen.ts ohne Trustpilot (Elias SEO118-07: „Trustpilot raus“), dazu die Quellen dieser Runde, sofern das Register
 * sie noch nicht führt (die Liste für beitragQuellen.ts steht im Bericht data/seo/seo118/runde14a.md).
 */
const REGISTER = quellenVon("norisbank-erfahrungen").filter((q) => !/trustpilot/i.test(`${q.url ?? ""} ${q.quelle}`));
const QUELLEN_LISTE: QuellenEintrag[] = REGISTER;

export const H = {
  kurz: { id: "kurz-gesagt", text: "Kurz gesagt" },
  note: { id: "warum-note-fuer-muslime", text: `Warum hat die Norisbank für Muslime die Note ${NORIS_NOTE}?` },
  kunden: { id: "was-sagen-kunden", text: "Was sagen Kunden über die Norisbank?" },
  lob: { id: "was-kunden-loben", text: "Was Kunden loben" },
  kritik: { id: "was-kunden-kritisieren", text: "Was Kunden kritisieren" },
  app: { id: "wie-gut-ist-die-app", text: "Wie gut ist die Norisbank App?" },
  service: { id: "wie-gut-ist-der-kundenservice", text: "Wie gut ist der Kundenservice der Norisbank?" },
  kosten: { id: "was-kostet-das-girokonto", text: "Was kostet das Girokonto der Norisbank?" },
  /* SEO116 (Lücke 3 aus Vault data/seo/seo116/dm-themen.md, ca. 29 Gespräche): die Fragen der Leute wörtlich als H3, erster Satz die Antwort. */
  kostenlos: { id: "ist-die-norisbank-wirklich-kostenlos", text: "Ist die Norisbank wirklich kostenlos?" },
  geldeingang: { id: "muss-geld-eingehen", text: "Muss bei der Norisbank Geld eingehen?" },
  tagesgeld: { id: "tagesgeld-angebot", text: "Was ist mit dem Tagesgeld-Angebot der Norisbank?" },
  finanzfluss: { id: "finanzfluss-note", text: "Wie schneidet die Norisbank bei Finanzfluss ab?" },
  zinsen: { id: "zinsen-aufs-guthaben", text: "Zahlt die Norisbank Zinsen aufs Guthaben?" },
  eroeffnen: { id: "konto-eroeffnen", text: "Wie eröffne ich ein Girokonto bei der Norisbank?" },
  wechsel: { id: "kontowechsel", text: "Wie gut klappt der Kontowechsel zur Norisbank?" },
  sicher: { id: "ist-mein-geld-sicher", text: "Ist mein Geld bei der Norisbank sicher?" },
  muslime: { id: "fuer-muslime-geeignet", text: "Ist die Norisbank für Muslime geeignet?" },
  fuerWen: { id: "fuer-wen-passt-die-norisbank", text: "Für wen passt die Norisbank?" },
  alternativen: { id: "alternativen", text: "Welche Alternativen zur Norisbank gibt es?" },
  fragen: { id: "haeufige-fragen", text: "Häufige Fragen" },
} as const;

const INHALT: InhaltEintrag[] = [
  { id: H.kurz.id, titel: H.kurz.text },
  { id: H.note.id, titel: H.note.text },
  { id: H.kunden.id, titel: H.kunden.text },
  { id: H.lob.id, titel: H.lob.text, tief: true },
  { id: H.kritik.id, titel: H.kritik.text, tief: true },
  { id: H.app.id, titel: H.app.text },
  { id: H.service.id, titel: H.service.text },
  { id: H.kosten.id, titel: H.kosten.text },
  { id: H.kostenlos.id, titel: H.kostenlos.text, tief: true },
  { id: H.geldeingang.id, titel: H.geldeingang.text, tief: true },
  { id: H.finanzfluss.id, titel: H.finanzfluss.text },
  { id: H.zinsen.id, titel: H.zinsen.text },
  { id: H.tagesgeld.id, titel: "Das Tagesgeld-Angebot", tief: true },
  { id: H.eroeffnen.id, titel: H.eroeffnen.text },
  { id: H.wechsel.id, titel: H.wechsel.text },
  { id: H.sicher.id, titel: H.sicher.text },
  { id: H.muslime.id, titel: H.muslime.text },
  { id: H.fuerWen.id, titel: H.fuerWen.text },
  { id: H.alternativen.id, titel: H.alternativen.text },
  { id: H.fragen.id, titel: H.fragen.text },
];

const extern = (href: string, text: ReactNode) => (
  <a href={href} target="_blank" rel="noopener noreferrer">
    {text}
  </a>
);

/** Name eines Kontos im Text: mit Partnerlink und Sternchen, wo die Daten einen haben, sonst als reiner Name. */
const NameLink = ({ datenId, name }: { datenId: string; name?: string }) => {
  const a = daten(datenId);
  const n = name ?? a.name;
  return a.link ? (
    <Base44Link href={a.link} partner>
      {n}*
    </Base44Link>
  ) : (
    <>{n}</>
  );
};

const FRAGEN: Frage[] = [
  {
    frage: "Ist die Norisbank seriös?",
    antwort: [
      <>
        Ja. Die Norisbank GmbH sitzt in Bonn und ist ein Unternehmen der Deutsche Bank Gruppe, so steht es auf ihrer {extern(NB_QUELLEN.startseite, "Startseite")}.
      </>,
      <>
        Einlagen sind bis 100.000 € je Kunde gesetzlich gesichert, siehe {extern(NB_QUELLEN.sicherheit, "Fragen zur Sicherheit")}.
      </>,
    ],
  },
  {
    frage: "Welche Note hat die Norisbank?",
    antwort: [
      `In meinem Girokonto-Vergleich hat die Norisbank die Note ${NORIS_NOTE} und Platz ${NORIS_PLATZ} von ${giroAnzahl}.`,
      <>
        {extern(NB_QUELLEN.finanzfluss, "Finanzfluss")} gibt ihr {BEWERTUNGEN.finanzfluss.note} ({BEWERTUNGEN.finanzfluss.wort}), {extern(NB_QUELLEN.bankingcheck, "Bankingcheck")}{" "}
        {BEWERTUNGEN.bankingcheck.note} von 5 (Stand {STAND}).
      </>,
    ],
  },
  {
    frage: "Hat die Norisbank Filialen?",
    antwort: [
      "Nein. Die Norisbank hat keine eigenen Filialen.",
      KOSTENLOS_EINZAHLEN ? "Bargeld einzahlen kannst du kostenlos an Geldautomaten der Deutschen Bank mit Einzahlfunktion." : "",
    ].filter(Boolean),
  },
  {
    frage: "Hat die Norisbank Apple Pay?",
    antwort: noris.werte.applePay === true ? ["Ja. Bei der Norisbank zahlst du mit Apple Pay und Google Pay.", "Finanzfluss führt zusätzlich Samsung Pay."] : "Nein.",
  },
  {
    frage: "Kostet das Abheben im Ausland etwas?",
    antwort: [
      `In meinem Vergleich kostet das Abheben im Euro-Ausland ${geld(w(noris, "auslandAbheben"))}, das Abheben in Fremdwährung ${geld(w(noris, "auslandFremdAbheben"))} und das Zahlen in Fremdwährung ${geld(w(noris, "auslandFremdZahlen"))}.`,
      <>
        Die Zahlen stammen von {extern(NB_QUELLEN.finanzfluss, "Finanzfluss")}, Stand 19.09.2026.
      </>,
    ],
  },
  {
    frage: "Hat die Norisbank einen Dispo?",
    antwort: NORIS_ZINS_UND_DISPO
      ? ["Nach der Eröffnung räumt dir die Norisbank keinen Dispo ein.", "Einen Dispo gibt es nur, wenn du ihn beantragst und die Bank deine Bonität prüft."]
      : "Das hängt vom Konto ab.",
  },
  {
    frage: "Kann ich bei der Norisbank ein Gemeinschaftskonto eröffnen?",
    antwort: [
      <>
        Ja. {extern(NB_QUELLEN.finanzfluss, "Finanzfluss")} nennt es: Bei einem Gemeinschaftskonto ist die Bestätigung nur per Post-Ident möglich.
      </>,
      "Kunden berichten bei Finanztip am 31.10.2026 und am 11.11.2026, dass bei Gemeinschaftskonten manche Schritte nur schriftlich gehen.",
    ],
  },
  {
    frage: "Gibt es bei der Norisbank eine Prämie für Neukunden?",
    antwort: [
      "In meinem Vergleich führe ich bei der Norisbank keine Prämie.",
      <>
        Alle {giroAnzahl} Konten mit ihren Kosten siehst du hier: <TL to={GIRO}>{ANKER_GIRO}</TL>.
      </>,
    ],
  },
];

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
      about: { "@type": "BankOrCreditUnion", name: "norisbank GmbH", url: "https://www.norisbank.de/" },
      datePublished: VEROEFFENTLICHT.iso,
      dateModified: AKTUALISIERT.iso,
      inLanguage: "de",
      citation: quellenZitate(QUELLEN_LISTE),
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
      email: "elias@finanzmuslim.com",
      worksFor: { "@id": `${SITE}/#organization` },
      knowsAbout: ["Halal Investieren", "Islamic Finance", "Islamic Banking", "Girokonto", "Riba"],
      sameAs: PROFILE,
    },
    {
      "@type": "Organization",
      "@id": `${SITE}/#organization`,
      name: "finanzmuslim",
      url: SITE,
      logo: `${SITE}/apple-touch-icon.png`,
      description: "Bildung für islamkonformes (halal) Investieren: Guides, Rechner und Kriterien-Checks für Muslime in Deutschland.",
      founder: { "@id": `${SITE}/ueber-mich#elias` },
      contactPoint: { "@type": "ContactPoint", email: "elias@finanzmuslim.com", contactType: "customer support" },
      sameAs: [INSTAGRAM, "https://www.tiktok.com/@finanz.muslim", YOUTUBE, LINKEDIN_FIRMA],
    },
  ],
});

const NorisbankErfahrungen = () => (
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
      rechts={<Base44AufrufRechts {...GIRO_TOP3_RECHTS} />}
      schluss={<Base44Schluss {...SCHLUSS} anbieter={noris.name} logo={NORIS_LOGO} />}
      fuss={<p className="max-w-[760px] text-[13px] leading-relaxed text-muted-foreground">{RECHTSHINWEIS}</p>}
    >
      {/* Hook zuerst, dann die Antwort (Elias SEO118-09: „der allererste Satz ist: Viele Muslime …“, „Finanzmuslim extra für Muslime getestet“; Muster Abschnitt 1 und 4). */}
      <Fliesstext>
        <p data-hook="">
          Viele Muslime suchen ein Girokonto, das keine Zinsen zahlt und keinen Dispo einräumt. Hier siehst du, warum die Norisbank dafür in meinem Vergleich vorn liegt und was du dort auslässt.
        </p>
        <p data-antwort-zuerst="">
          In meinem Vergleich von {giroAnzahl} Girokonten für Muslime hat die Norisbank die Note {NORIS_NOTE} und Platz {NORIS_PLATZ}: keine Zinsen aufs Guthaben, {KONTO_PREIS} Kontoführung. Allgemein
          bewertet gibt ihr {extern(NB_QUELLEN.finanzfluss, "Finanzfluss")} {BEWERTUNGEN.finanzfluss.note}, die App hat im {extern(NB_QUELLEN.appStore, "App Store")} {BEWERTUNGEN.appStore.note} Sterne (Stand {STAND}).
        </p>
      </Fliesstext>

      <section>
        <H2 id={H.kurz.id}>{H.kurz.text}</H2>
        <Fliesstext>
          <ul>
            <li>
              <strong>Note für Muslime:</strong> {NORIS_NOTE} in meinem Vergleich, Platz {NORIS_PLATZ} von {giroAnzahl}. Allgemein bewertet: Finanzfluss {BEWERTUNGEN.finanzfluss.note}, Bankingcheck{" "}
              {BEWERTUNGEN.bankingcheck.note}.
            </li>
            <li>
              <strong>Kosten:</strong> Das Top-Girokonto kostet {KONTO_PREIS} im Monat
              {OHNE_BEDINGUNG ? ", für jeden und ohne Bedingung. Wer schon Kunde ist, zahlt ab dem 1. Januar 2027 ebenfalls nichts" : ""}.
            </li>
            <li>
              <strong>Zinsen:</strong> Auf dem Girokonto gibt es keine. Das Tagesgeld, das automatisch dazukommt, lässt du als Muslim leer.
            </li>
            <li>
              <strong>Lob:</strong> Kunden loben vor allem die App und den Kontowechselservice.
            </li>
            <li>
              <strong>Kritik:</strong> Wartezeit an der Hotline und viele Briefe bei der Eröffnung.
            </li>
            <li>
              <strong>Für Muslime:</strong> ein Hauptkonto ohne Zinsen, mit dem du im Alltag mit Karte und Handy gut auskommst.
            </li>
          </ul>
          <p>
            Alle {giroAnzahl} Konten nebeneinander siehst du hier: <TL to={GIRO}>{ANKER_GIRO}</TL>.
          </p>
        </Fliesstext>
      </section>

      {/* Block 1 (05-system Regel 15 a): Top 3 der Konten, zum Freebie, vor der ersten H2 der Antworten. */}
      <Base44Aufruf erster form="top3" titel={GIRO_TOP3_TITEL} knopfText="Zu meiner Top 3" ziel={TOP3_ZIEL_KONTO} logos={GIRO_LOGOS} stelle="text-frueh" />

      {/* Elias SEO118-09: „Dann können wir auch besser erklären, warum die 5,0 zustande kommt. Und halt sagen bei anderen Redaktionen, die nicht Muslim … allgemein so und so gut“. */}
      <section>
        <H2 id={H.note.id}>{H.note.text}</H2>
        <Fliesstext>
          <p>
            Weil sie im Alltag ohne Zinsen funktioniert. Meine Note kommt aus denselben Kriterien wie der ganze Vergleich: Zinsen aufs Guthaben, Dispo, Kosten, Karten, Bargeld und Service.
          </p>
          <p>Zinsen und Dispo zählen bei mir, weil du sie als Muslim meidest. Ein Konto mit Zinsen aufs Guthaben oder einem Dispo ab Start rutscht in meinem Vergleich nach hinten.</p>
          <p>
            Die Norisbank zahlt auf dem Girokonto keine Zinsen{NORIS_ZINS_UND_DISPO ? " und räumt dir ab Start keinen Dispo ein" : ""}. Die Kontoführung kostet {KONTO_PREIS}
            {OHNE_BEDINGUNG ? ", für jeden und ohne Bedingung" : ""}. Das reicht für Platz {NORIS_PLATZ} von {giroAnzahl}.
          </p>
          <p>
            Finanzfluss, Bankingcheck und der App Store bewerten allgemein, für jeden Kunden. Für dich als Muslim zählt dazu: Das Tagesgeld, das zum Konto kommt, lässt du leer.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.kunden.id}>{H.kunden.text}</H2>
        <Fliesstext>
          <p>
            Allgemein bewerten Kunden und Redaktionen die Norisbank gut. Die Tabelle zeigt je Quelle die Note, worauf sie beruht und wann ich sie gelesen habe.
          </p>
        </Fliesstext>
        <div className={TABELLE_KLASSE}>
          <RuhigeTabelle
            merkmalTitel="Quelle"
            kompakt
            beschriftung="Noten der Norisbank nach Quelle: Note, Grundlage und Stand"
            spalten={["Note", "Grundlage", "Stand"]}
            zeilen={[
              {
                schluessel: "finanzmuslim",
                merkmal: <TL to={GIRO}>finanzmuslim</TL>,
                werte: [`${NORIS_NOTE} von 5`, `Für Muslime verglichen: Platz ${NORIS_PLATZ} von ${giroAnzahl} Girokonten`, STAND],
              },
              {
                schluessel: "finanzfluss",
                merkmal: extern(NB_QUELLEN.finanzfluss, "Finanzfluss"),
                werte: [`${BEWERTUNGEN.finanzfluss.note} von 5, ${BEWERTUNGEN.finanzfluss.wort}`, `Allgemein bewertet: Platz ${BEWERTUNGEN.finanzfluss.platz} von ${BEWERTUNGEN.finanzfluss.produkte} Produkten`, BEWERTUNGEN.finanzfluss.stand],
              },
              {
                schluessel: "bankingcheck",
                merkmal: extern(NB_QUELLEN.bankingcheck, "Bankingcheck"),
                werte: [`${BEWERTUNGEN.bankingcheck.note} von 5`, `Allgemein: ${BEWERTUNGEN.bankingcheck.anzahl} Kundenbewertungen, ${BEWERTUNGEN.bankingcheck.empfehlung} % empfehlen weiter`, STAND],
              },
              {
                schluessel: "app-store",
                merkmal: extern(NB_QUELLEN.appStore, "App Store"),
                werte: [`${BEWERTUNGEN.appStore.note} von 5`, `Allgemein: ${BEWERTUNGEN.appStore.anzahl} Bewertungen der App`, STAND],
              },
              {
                schluessel: "google-play",
                merkmal: extern(NB_QUELLEN.googlePlay, "Google Play"),
                werte: [`${BEWERTUNGEN.googlePlay.note} von 5`, `Allgemein: ${BEWERTUNGEN.googlePlay.anzahl} Rezensionen der App`, STAND],
              },
            ]}
            quelle="Die Note von finanzmuslim kommt aus meinem Girokonto-Vergleich für Muslime. Die anderen Noten bewerten allgemein und stehen so auf den verlinkten Seiten."
          />
        </div>
        <Fliesstext>
          <p>Finanzfluss setzt das Konto allgemein ebenfalls auf Platz 1.</p>
          <p>
            Bei {extern(NB_QUELLEN.finanztip, "Finanztip")} sind {BEWERTUNGEN.finanztip.positiv} % der {BEWERTUNGEN.finanztip.berichte} Kundenberichte positiv und {BEWERTUNGEN.finanztip.negativ} % negativ.
            Eine Gesamtnote gibt Finanztip nicht, darum steht es nicht in der Tabelle.
          </p>
        </Fliesstext>

        <H3 id={H.lob.id}>{H.lob.text}</H3>
        <Fliesstext>
          <p>
            Am häufigsten loben Kunden die App. Bei {extern(NB_QUELLEN.finanztip, "Finanztip")} schreibt ein Kunde am 23.11.2026: „Die App ist bedienerfreundlich, die Funktionen übersichtlich dargestellt.“
          </p>
          <p>
            Auch der Kontowechselservice bekommt Lob. Berichte vom 25.07.2026, 31.07.2026, 03.09.2026 und 23.11.2026 nennen den Wechsel problemlos oder hilfreich.
          </p>
          <p>
            Im {extern(NB_QUELLEN.appStore, "App Store")} schreibt ein Kunde am 27.10.2026: „Von Kontoeröffnung bis Online-Banking alles top. Sehr empfehlenswert!“
          </p>
        </Fliesstext>

        <H3 id={H.kritik.id}>{H.kritik.text}</H3>
        <Fliesstext>
          <p>
            Am häufigsten die Eröffnung. Bei {extern(NB_QUELLEN.finanztip, "Finanztip")} berichten Kunden von etwa zehn Briefen mit Zugangsdaten über zwei bis drei Wochen (27.07.2026) und von Wartezeiten
            an der Hotline über 20 Minuten (03.08.2026).
          </p>
          <p>Bei Gemeinschaftskonten gehen manche Schritte nur schriftlich (31.10.2026 und 11.11.2026).</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.app.id}>{H.app.text}</H2>
        {/* Elias SEO118-09: „das Bild ist auch nicht so geil geworden … Da kann man eher das Startseite-Bild nehmen“. */}
        <Base44Foto foto={FOTOS.startseite} />
        <Fliesstext>
          <p>
            Gut. Im {extern(NB_QUELLEN.appStore, "App Store")} hat die App {BEWERTUNGEN.appStore.note} von 5 Sternen aus {BEWERTUNGEN.appStore.anzahl} Bewertungen, bei{" "}
            {extern(NB_QUELLEN.googlePlay, "Google Play")} {BEWERTUNGEN.googlePlay.note} aus {BEWERTUNGEN.googlePlay.anzahl} Rezensionen (Stand {STAND}).
          </p>
          <p>Mit der App meldest du dich per Gesicht oder Fingerabdruck an, überweist in Echtzeit und schaltest deine Karten für Apple Pay oder Google Pay frei.</p>
          <p>
            Seit Herbst 2026 hat die App ein dunkles Design. Im App Store schreibt ein Kunde am 28.10.2026: „Seit der Umstellung kann man die Zahlen nicht mehr lesen.“ Ähnliche Stimmen gibt es im Oktober
            und November mehrere.
          </p>
          <p>
            Mehrere Kunden vermissten Push-Nachrichten bei Geldeingängen. Ein Kunde ergänzt am 13.11.2026, dass sie sich jetzt über die Info-Services einschalten lassen.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.service.id}>{H.service.text}</H2>
        <Fliesstext>
          <p>
            Zum Service gibt es Stimmen in beide Richtungen. Du erreichst die Norisbank per {w(noris, "kundenservice")}, und {extern(NB_QUELLEN.finanzfluss, "Finanzfluss")} nennt sie 24 Stunden am Tag erreichbar.
          </p>
          <p>
            {extern(NB_QUELLEN.bankingcheck, "Bankingcheck")} gibt für Service, Beratung und Support {BEWERTUNGEN.bankingcheck.note} von 5.
          </p>
          <p>
            Bei {extern(NB_QUELLEN.finanztip, "Finanztip")} schreiben Kunden am 31.07.2026 von 20 bis 30 Minuten bis zum Sachbearbeiter und am 08.08.2026 von Mitarbeitern, die auflegen, wenn sie nicht weiterwissen.
          </p>
          <p>
            Am 24.08.2026 und am 29.10.2026 nennen Berichte die Mitarbeiter am Telefon schnippisch oder unfreundlich. Am 27.07.2026 steht dagegen: Die Hotline war gut erreichbar, die Beratung kompetent.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.kosten.id}>{H.kosten.text}</H2>
        <Fliesstext>
          <p>
            Das Top-Girokonto kostet {KONTO_PREIS} im Monat. Die Bank schreibt auf ihrer {extern(NB_QUELLEN.startseite, "Startseite")}, das gelte auch ohne Mindestgeldeingang.
          </p>
        </Fliesstext>
        <div className={TABELLE_KLASSE}>
          <RuhigeTabelle
            merkmalTitel="Merkmal"
            kompakt
            beschriftung="Das Top-Girokonto der Norisbank: Kontoführung, Zinsen, Dispo, Karten, Apple Pay und Bargeld"
            spalten={["Norisbank"]}
            zeilen={KOSTEN_ZEILEN.map((z) => ({ schluessel: z.merkmal, merkmal: z.merkmal, werte: [z.werte[0]] }))}
            quelle={`Angaben der Bank aus meinem Girokonto-Vergleich, Stand ${STAND}.`}
          />
        </div>
        <Fliesstext>
          <p>
            Die Girocard und die Mastercard Debitkarte kosten {istNull(geld(w(noris, "girocard"))) ? "0 €" : geld(w(noris, "girocard"))} im Monat.
            {noris.werte.sepaKostenlos === true ? " SEPA-Überweisungen kosten nichts." : ""}
          </p>
          <p>
            Bargeld abheben kannst du {/^unbegrenzt$/i.test(w(noris, "abhebungen")) ? "ohne Grenze kostenlos" : `${w(noris, "abhebungen")} Mal im Monat kostenlos`}.
            {KOSTENLOS_EINZAHLEN ? " Einzahlen kannst du kostenlos an Geldautomaten der Deutschen Bank mit Einzahlfunktion." : ""}
          </p>
        </Fliesstext>
        {OHNE_BEDINGUNG && (
          <>
            <H3 id={H.kostenlos.id}>{H.kostenlos.text}</H3>
            <Fliesstext>
              <p>
                Ja, das Top-Girokonto kostet für jeden 0 € Kontoführung, ohne Bedingung. Wer schon Kunde ist, zahlt ab dem 1. Januar 2027 ebenfalls nichts. So steht es in der{" "}
                {extern(NB_QUELLEN.presse, "Pressemitteilung der Norisbank")} vom 1. Dezember 2026.
              </p>
              <p>
                Der {extern(NB_QUELLEN.preisaushang, "Preisaushang")} vom 1. Dezember 2026 nennt die monatliche Grundgebühr mit 0,00 €. Die Mastercard und Überweisungen kosten in meinem Vergleich ebenfalls 0 €.
              </p>
            </Fliesstext>
            <H3 id={H.geldeingang.id}>{H.geldeingang.text}</H3>
            <Fliesstext>
              <p>
                Nein, die Kontoführung kostet auch ohne Mindestgeldeingang 0 €. Das schreibt die Bank auf ihrer {extern(NB_QUELLEN.startseite, "Startseite")}.
              </p>
              <p>Eröffnen kannst du das Top-Girokonto ab 18 Jahren, die Bank prüft dabei deine Bonität.</p>
            </Fliesstext>
          </>
        )}
      </section>

      <Base44Aufruf form="match" art="konto" titel={selbsttestTitel("konto", giroAnzahl)} knopfText={SELBSTTEST_TEXT} ziel={MATCH_ZIEL_KONTO} stelle="text-kurz" />

      <section>
        <H2 id={H.finanzfluss.id}>{H.finanzfluss.text}</H2>
        <Fliesstext>
          <p>
            Sehr gut. {extern(NB_QUELLEN.finanzfluss, "Finanzfluss")} führt die Norisbank im Girokonto-Vergleich auf Platz 1, mit der Note sehr gut ({BEWERTUNGEN.finanzfluss.note}). Die Liste umfasst{" "}
            {BEWERTUNGEN.finanzfluss.produkte} Produkte, Stand 1. Dezember 2026.
          </p>
          <p>
            Finanzfluss führt für das Konto: Kontoführung, Girocard, Debitkarte und Kreditkarte für 0 € im Monat, unbegrenzt kostenlose Abhebungen, SEPA-Überweisungen ohne Kosten und Wero.
          </p>
          <p>Dazu nennt Finanzfluss Apple Pay, Google Pay und Samsung Pay. Abheben im Euro-Ausland und Zahlen in Fremdwährung kosten bei Finanzfluss 0 €.</p>
          <p>Eine Filiale hat die Norisbank bei Finanzfluss nicht. Bei einem Gemeinschaftskonto ist die Bestätigung nur per Post-Ident möglich.</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.zinsen.id}>{H.zinsen.text}</H2>
        <Fliesstext>
          <p>Nein. Das Top-Girokonto zahlt keine Zinsen aufs Guthaben. Du musst dafür nichts extra abstellen.</p>
          <p>{ZINS_SATZ}</p>
        </Fliesstext>
        <H3 id={H.tagesgeld.id}>{H.tagesgeld.text}</H3>
        <Fliesstext>
          <p>
            Das Tagesgeld-Angebot, das die Norisbank auf ihrer Seite zeigt, gehört zum Top-Zinskonto, einem eigenen Konto. Das kannst du ignorieren: Zahle dort nichts ein, dann fallen keine Zinsen
            an, und dein Girokonto bleibt ohne Zinsen.
          </p>
          <p>
            {extern(NB_QUELLEN.finanzfluss, "Finanzfluss")} führt das Top-Zinskonto als kostenloses Unterkonto mit Zinsen. Zinsen auf dem Girokonto selbst nennt es „nicht enthalten“.
          </p>
          <p>
            Wie du ein Girokonto ohne Zinsen nutzt, steht im Beitrag <TL to={GOZ_SEITE}>{GIROKONTO_OHNE_ZINSEN_TITEL}</TL>.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.eroeffnen.id}>{H.eroeffnen.text}</H2>
        <Fliesstext>
          <p>Du eröffnest das Top-Girokonto online oder in der App. Zur Bestätigung deiner Person gibt es Video-Ident oder Post-Ident.</p>
          <p>Halte deinen {extern(NORIS_EIGNUNG_QUELLEN.unterlagen, "Personalausweis oder Reisepass")} bereit. Du brauchst eine Meldeadresse in Deutschland und darfst nicht selbstständig sein.</p>
          {noris.werte.kontowechsel === true ? <p>Einen Kontowechselservice gibt es. Kunden loben ihn bei Finanztip.</p> : null}
          <p>Wie lange es bis zum fertigen Zugang dauert, nennt die Bank nicht. Kunden berichten von mehreren Briefen und von zwei bis drei Wochen. Mehr steht oben unter „{H.kritik.text}“.</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.wechsel.id}>{H.wechsel.text}</H2>
        <Fliesstext>
          <p>
            Meist gut. Die Norisbank bietet einen Kontowechselservice, und Finanzfluss führt ihn als enthalten. Du lässt damit Daueraufträge und Zahlungspartner auf das neue Konto umziehen.
          </p>
          <p>
            Bei {extern(NB_QUELLEN.finanztip, "Finanztip")} loben ihn Berichte vom 25.07.2026, 31.07.2026, 03.09.2026 und 23.11.2026. Ein Kunde schreibt am 25.07.2026, der automatisierte Online-Umzug habe perfekt geklappt.
          </p>
          <p>
            Es gibt auch Kritik. Am 31.07.2026 nennt ein Kunde den Online-Umzug schwierig: Er laufe nicht in der App, sondern brauche eine eigene Registrierung.
          </p>
          <p>Am 11.11.2026 berichtet ein Kunde, dass sich der Wechsel bei einem Zahlungspartner nicht abschließen ließ, weil der Login abgelehnt wurde.</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.sicher.id}>{H.sicher.text}</H2>
        <Fliesstext>
          <p>
            Ja. Dein Geld auf dem Konto ist bis 100.000 € je Kunde gesichert, über die Entschädigungseinrichtung deutscher Banken. Das steht in den {extern(NB_QUELLEN.sicherheit, "Fragen zur Sicherheit")} der Bank.
          </p>
          <p>
            Dazu ist die Norisbank freiwilliges Mitglied im Einlagensicherungsfonds des Bundesverbandes deutscher Banken. Einen Betrag nennt sie dafür nicht, die Grenze richtet sich nach dem Eigenkapital der Bank.
          </p>
          <p>Die Norisbank GmbH sitzt in Bonn und gehört zur Deutsche Bank Gruppe.</p>
        </Fliesstext>
      </section>

      {/*
        Elias SEO118-07: „Ist Nordisbank für Muslime geeignet? Okay, wenn du das sagst, das passt … noch mehr Muslimenkontext“. Kein eigenes Halal-Urteil: Zinsen meiden ist
        Elias' Wortlaut (woerter-und-ton: „als Muslim musst du Zinsen meiden“), das Gelehrten-Urteil zum Girokonto bei einer normalen Bank ist zugeschrieben
        (Sheikh Ibrahim Hourani, ilmCast Folge 13, transkripte/13_…txt Z. 506 bis 507: „Aber es ist schwer zu sagen, dass ein Girokonto bei einer herkömmlichen Bank Haram ist.“
        „Vor allem in unserer Situation, wo wir nicht wirklich eine Alternative haben.“), ohne Namen im Text (SEO110-03), der Name steht unten bei den Quellen.
        Sofort-Dispo: Seite Top-Girokonto der Bank, gelesen 09.12.2026: „Bis zu 500 Euro Sofort-Dispo (nach erfolgreicher Kontoeröffnung über das Onlinebanking möglich)“.
        Debitkarte: Entgeltinformation Top-Girokonto „Ausgabe einer Debitkarte“ (Feld karteOhneKredit, quellen in den Daten).
      */}
      <section>
        <H2 id={H.muslime.id}>{H.muslime.text}</H2>
        <Fliesstext>
          <p>
            Ja, als Girokonto für den Alltag passt sie zu dem, worauf du als Muslim achtest. Als Muslim musst du Zinsen meiden, und beim Girokonto stecken sie an zwei Stellen: im Zins aufs Guthaben und im Dispo.
          </p>
          <p>Das Top-Girokonto zahlt keine Zinsen aufs Guthaben. Zinsen gibt es nur auf dem Top-Zinskonto, einem eigenen Konto, das du leer lässt.</p>
          <p>
            Einen Dispo räumt dir die Bank ab Start nicht ein. Auf ihrer {extern(NB_QUELLEN.girokonto, "Girokonto-Seite")} bietet sie nach der Eröffnung einen Sofort-Dispo bis 500 € an. Den beantragst
            du einfach nicht, dann hat dein Konto keinen Kreditrahmen.
          </p>
          <p>Die Mastercard ist eine Debitkarte: Du zahlst damit nur von deinem eigenen Guthaben, auch mit Apple Pay oder Google Pay.</p>
          <p>
            Die Norisbank ist eine normale Bank. Gelehrte sagen, dass sich ein Girokonto bei einer normalen Bank schwer als haram bezeichnen lässt, vor allem, solange es keine echte Alternative gibt.
          </p>
          <p>
            Wie sich die KT Bank als islamische Bank von normalen Banken unterscheidet, steht im Beitrag <TL to={BANK_SEITE}>{BANK_SEITE_ANKER}</TL>.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.fuerWen.id}>{H.fuerWen.text}</H2>
        <Base44Foto foto={FOTOS.girokonto} />
        <Fliesstext>
          <p>
            Die Norisbank passt zu dir, wenn du als Muslim ein Hauptkonto für den Alltag ohne Zinsen willst. Karte und Bargeld kosten nichts, und du zahlst mit Apple Pay oder Google Pay.
          </p>
          <p>Hast du bisher ein Konto mit Zinsen oder Dispo, ist der Wechsel kurz: Den Umzug der Daueraufträge übernimmt der Kontowechselservice, das Tagesgeld lässt du leer.</p>
          <p>
            Für Selbstständige ist sie nicht gemacht: Sie nimmt nur {extern(NORIS_EIGNUNG_QUELLEN.fragen, "Privatpersonen, die nicht selbstständig sind")}. Konten für dich stehen dann im <TL to={NORIS_EIGNUNG.ziel}>Geschäftskonto-Vergleich</TL>.
          </p>
          <p>Weniger passt sie, wenn du Beratung vor Ort willst. Eine eigene Filiale hat sie nicht.</p>
          <p>Wenn du das Konto zu einem festen Termin brauchst, fang früh an. Kunden berichten von zwei bis drei Wochen, bis alle Briefe mit den Zugangsdaten da sind.</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.alternativen.id}>{H.alternativen.text}</H2>
        <Fliesstext>
          <p>
            Auf Platz {platzVon(ALTERNATIVEN[0])} und {platzVon(ALTERNATIVEN[1])} meines Vergleichs folgen <NameLink datenId={ALTERNATIVEN[0]} /> und <NameLink datenId={ALTERNATIVEN[1]} />.
            {ALTERNATIVEN_OHNE_ZINS ? " Beide zahlen keine Guthabenzinsen, und nach der Eröffnung wird dir kein Dispo eingeräumt." : ""}
          </p>
          <p>
            Bei {OHNE_ZINS_UND_DISPO} der {giroAnzahl} Konten in meinem Vergleich gibt es keine Guthabenzinsen und ab Start keinen Dispo.
          </p>
          <p>
            Wenn du eine islamische Bank willst, ist das die KT Bank. Sie liegt auf Platz {KT_PLATZ} von {giroAnzahl}. Was Kunden über sie sagen, steht im Beitrag <TL to={KT_SEITE}>{KT_SEITE_ANKER}</TL>.
          </p>
        </Fliesstext>
        <Base44SatzAufruf frage={`Willst du alle ${giroAnzahl} Konten nebeneinander sehen?`} linkText={ANKER_GIRO} ziel={GIRO} stelle="text-mitte" />
      </section>

      {/* Block 3 (Regel 15 c): Platz 1 direkt zum Partner, hier die Norisbank selbst; danach kein Aufruf mehr. */}
      <Base44Aufruf
        form="eins"
        titel={`Platz ${NORIS_PLATZ} von ${giroAnzahl} Konten: ${noris.name}`}
        satz={NORIS_ZINS_UND_DISPO ? "Ohne Guthabenzinsen und ohne Dispo ab Start." : undefined}
        knopfText={`Zur ${noris.name}`}
        ziel={noris.link!}
        partner
        logos={[NORIS_LOGO]}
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

export { PFAD };
export default NorisbankErfahrungen;
