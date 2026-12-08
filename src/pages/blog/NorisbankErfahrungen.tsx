import type { ReactNode } from "react";
import Seo from "@/components/Seo";
import { BIO, INSTAGRAM, LINKEDIN_FIRMA, PROFILE, SITE, TL, YOUTUBE } from "@/components/blog/bausteine";
import { Fliesstext, FragenOffen, H2, H3, RuhigeTabelle, brotkrumenSchema, faqSchema, type Frage, Quellen, quellenZitate } from "@/components/blog/bausteine2";
import {
  Base44Aufruf,
  Base44AufrufRechts,
  Base44Inhalt,
  Base44Kopf,
  Base44Link,
  Base44SatzAufruf,
  Base44Schluss,
  Base44Seite,
  Base44Titelbild,
  PartnerHinweis,
  SELBSTTEST_TEXT,
  type InhaltEintrag,
  selbsttestTitel,
} from "@/components/blog/bestenlisteBase44";
import { TITELBILD_F_JPG } from "@/data/titelbilder";
import { TOP3_ZIEL_KONTO } from "@/config/top3Ziel";
import { zinsHinweis } from "@/data/zinsHinweise";
import { TITEL as GIROKONTO_OHNE_ZINSEN_TITEL } from "@/pages/wissen/GirokontoOhneZinsen";
import { ANKER_GIRO, GIRO, GIRO_LOGOS, KT_ID, MATCH_ZIEL_KONTO, daten, geld, giroAnzahl, giroReihe, istNull, platzVon, w } from "./bankDaten";
import { OHNE_ZINS_UND_DISPO, zeilenGegen } from "./bankZeilen";
import { quellenVon } from "@/data/beitragQuellen";

const QUELLEN_LISTE = quellenVon("norisbank-erfahrungen");

/**
 * /blog/norisbank-erfahrungen (SEO107 Nacht, Bau-Helfer N1, 06.12.2026), Zeile N04 der Bauliste, Art „Anbieter-Beitrag: Erfahrungen“ (05-system.md 3.3),
 * gebaut im Aufbau von KtBankHalal.tsx (/blog/kt-bank-erfahrungen). Hauptwort „norisbank erfahrungen“ (720 Suchen im Monat, KD 28, Semrush).
 * Die Norisbank ist Platz 1 im Girokonto-Vergleich und Partner: Block 3, Karte rechts und Schluss führen direkt zu ihr.
 *
 * Erfahrungen nur aus öffentlichen Quellen, am 06.12.2026 selbst gelesen (Quellenblatt data/seo/nacht-2026-12-06/quellen-norisbank.md): App Store, Trustpilot,
 * Finanztip, Bankingcheck, Finanzfluss, Kritische Anleger, dazu die Seiten der Bank. Höchstens drei wörtliche Zitate je Quelle, unter 25 Wörtern, mit Datum und
 * ohne Namen. Nie „getestet“, nie „meine Erfahrung“: Ob Elias ein Konto hat, steht hier nicht (Auftrag N1).
 * Kosten, Karten, Zinsen laut Anbieter, Dispo und Platz kommen aus den Daten des Girokonto-Vergleichs (bankDaten.ts, bankZeilen.ts), nichts ist abgetippt.
 * Keine Prämie und kein Bonus: Die Daten des Vergleichs führen bei der Norisbank keine (Zinsprodukt). Kein Halal-Urteil.
 */

const PFAD = "/blog/norisbank-erfahrungen";
const URL_VOLL = `${SITE}${PFAD}`;
const BANK_SEITE = "/blog/islamische-bank-deutschland";
const GOZ_SEITE = "/blog/girokonto-ohne-zinsen";
/** Linktext gleich dem Titel der Zielseite (05-system.md Regel 27). */
const BANK_SEITE_ANKER = "Islamische Bank Deutschland";
const STAND = "06.12.2026";

/** Quellen der Seite, alle am 06.12.2026 gelesen. */
export const NB_QUELLEN = {
  appStore: "https://apps.apple.com/de/app/norisbank-mobile/id425156857",
  trustpilot: "https://de.trustpilot.com/review/www.norisbank.de",
  trustpilotEinSterne: "https://de.trustpilot.com/review/www.norisbank.de?stars=1",
  trustpilotFuenfSterne: "https://de.trustpilot.com/review/www.norisbank.de?stars=5",
  finanztip: "https://www.finanztip.de/erfahrungen/norisbank/",
  bankingcheck: "https://www.bankingcheck.de/banken/norisbank",
  finanzfluss: "https://www.finanzfluss.de/vergleich/girokonto/",
  kritischeAnleger: "https://www.kritische-anleger.de/norisbank/erfahrungen/",
  startseite: "https://www.norisbank.de/",
  sicherheit: "https://www.norisbank.de/service/kontakt-und-wissen/haeufige-fragen/faq-sicherheit.html",
  /** SEO116: Preisaushang vom 01.12.2026 („Monatliche Grundgebühr (Kontoführung) 0,00 EUR“, Fußnote „Ab 18 Jahren, Bonität vorausgesetzt“), gelesen 04.12.2026 (Vault raw/2026-12-04-dm3-recherche-schweiz-sparda-norisbank.md Abschnitt 4). */
  preisaushang: "https://www.norisbank.de/dam/norisbank/de/shared/pdf/nb_Preisaushang.pdf",
} as const;

/** Zahlen aus den gelesenen Seiten (Abruf 06.12.2026), fest im Text; der Test hält sie gegen den Text. */
export const BEWERTUNGEN = {
  appStore: { note: "4,6", anzahl: "35.907" },
  trustpilot: { note: "1,5", anzahl: "2.907", fuenf: "10", eins: "77" },
  finanztip: { berichte: "318", positiv: "32", negativ: "65" },
  bankingcheck: { note: "4,7", anzahl: "880", empfehlung: "96" },
  finanzfluss: { note: "4,8", produkte: "58" },
  kritischeAnleger: { note: "3,4", berichte: "45" },
} as const;

export const TITEL = "Norisbank Erfahrungen 2026: was Kunden über Girokonto, App und Service sagen";
export const TITLE_TAG = "Norisbank Erfahrungen 2026: Kosten, Zinsen, App und Kritik";
export const META = `Norisbank Erfahrungen: Was Kunden im App Store und bei Trustpilot sagen, was das Girokonto kostet und welchen Platz es in meinem Vergleich von ${giroAnzahl} Konten hat.`;
const VEROEFFENTLICHT = { text: "06.12.2026", iso: "2026-12-06T09:00:00+01:00" };
const AKTUALISIERT = { text: "08.12.2026", iso: "2026-12-08T09:00:00+01:00" };
export { VEROEFFENTLICHT, AKTUALISIERT };
const RECHTSHINWEIS =
  `Bewertungen und Angaben der Bank wie am ${STAND} gelesen.`;
const TABELLE_KLASSE =
  "[&_tbody_th]:font-medium [&_tbody_th]:text-[hsl(var(--blog-dunkel))] dark:[&_tbody_th]:text-foreground [&_figcaption]:mt-3 [&_figcaption]:text-[16px] [&_figcaption]:leading-6 [&_figcaption]:text-[hsl(var(--blog-text))]";

export const NORIS_ID = "norisbank-top-girokonto";
const noris = daten(NORIS_ID);
export const NORIS_PLATZ = platzVon(NORIS_ID);
const NORIS_LOGO = { id: noris.id, name: noris.name, domain: noris.domain };
const NORIS_ZINS_UND_DISPO = noris.werte.zinsfreiAbStart === "gut" && noris.werte.keinDispoAbStart === "gut";
const KT_PLATZ = platzVon(KT_ID);
const SCHLUSS = { titel: `Keine Zinsen, kein Dispo, für jeden kostenlos: mein Platz 1 unter ${giroAnzahl} Girokonten`, knopfText: "Ich möchte starten", ziel: noris.link!, partner: true };
const sterne = (s: unknown) => String(s ?? "").replace(" / 5", "");
/** Kontoführung im Monat aus den Daten („0 €“). */
const KONTO_PREIS = geld(w(noris, "kontofuehrung"));
/** SEO116: „0 € ohne Bedingung“ nur, solange die Daten des Vergleichs 0 € ohne Bedingung führen (Beleg kontopreise.ts: Startseite und Preisaushang 01.12.2026). */
export const OHNE_BEDINGUNG = istNull(KONTO_PREIS) && /^0\s?€$/.test(w(noris, "kontofuehrung").trim());
const ZINS_SATZ = zinsHinweis("girokonto", noris) ?? "";
/** Tabelle „Was kostet das Girokonto?“: dieselben Zeilen wie auf der Bank-Seite, nur die Norisbank, ohne App-Bewertung (die Zahl steht oben aus dem App Store) und ohne Filialen. */
const KOSTEN_ZEILEN = zeilenGegen(NORIS_ID, NORIS_ID).filter((z) => !z.merkmal.startsWith("App-Bewertung") && z.merkmal !== "Filialen" && z.merkmal !== "Platz im Vergleich");
const ALTERNATIVEN = [giroReihe[1].id, giroReihe[2].id];
const ALTERNATIVEN_OHNE_ZINS = ALTERNATIVEN.every((id) => daten(id).werte.zinsfreiAbStart === "gut" && daten(id).werte.keinDispoAbStart === "gut");
const KOSTENLOS_EINZAHLEN = /Kostenlos an Geldautomaten der Deutschen Bank/.test(w(noris, "bargeldEinzahlen"));

export const H = {
  kurz: { id: "kurz-gesagt", text: "Kurz gesagt" },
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
        Die Norisbank GmbH sitzt in Bonn und ist laut ihrer {extern(NB_QUELLEN.startseite, "Startseite")} ein Unternehmen der Deutsche Bank Gruppe.
      </>,
      <>
        Einlagen sind bis 100.000 € je Kunde gesetzlich gesichert, siehe {extern(NB_QUELLEN.sicherheit, "Fragen zur Sicherheit")}.
      </>,
    ],
  },
  {
    frage: "Wie gut ist die Norisbank bei Trustpilot?",
    antwort: [
      <>
        Bei {extern(NB_QUELLEN.trustpilot, "Trustpilot")} hat die Norisbank {BEWERTUNGEN.trustpilot.note} von 5 Sternen aus {BEWERTUNGEN.trustpilot.anzahl} Bewertungen (Stand {STAND}).
      </>,
      `${BEWERTUNGEN.trustpilot.eins} % der Bewertungen geben einen Stern, ${BEWERTUNGEN.trustpilot.fuenf} % fünf Sterne. Trustpilot vermerkt, dass das Unternehmen zuletzt nicht zu Bewertungen eingeladen hat.`,
    ],
  },
  {
    frage: "Hat die Norisbank Filialen?",
    antwort: [
      "Nein. Laut meinem Vergleich hat die Norisbank keine eigenen Filialen.",
      KOSTENLOS_EINZAHLEN ? "Bargeld einzahlen kannst du laut meinem Vergleich kostenlos an Geldautomaten der Deutschen Bank mit Einzahlfunktion." : "",
    ].filter(Boolean),
  },
  {
    frage: "Hat die Norisbank Apple Pay?",
    antwort: noris.werte.applePay === true ? ["Ja. In meinem Vergleich zahlst du bei der Norisbank mit Apple Pay und Google Pay.", "Finanzfluss führt zusätzlich Samsung Pay."] : "Nein, laut meinem Vergleich.",
  },
  {
    frage: "Kostet das Abheben im Ausland etwas?",
    antwort: [
      `Laut meinem Vergleich kostet das Abheben im Euro-Ausland ${geld(w(noris, "auslandAbheben"))}, das Abheben in Fremdwährung ${geld(w(noris, "auslandFremdAbheben"))} und das Zahlen in Fremdwährung ${geld(w(noris, "auslandFremdZahlen"))}.`,
      <>
        Die Zahlen stammen von {extern(NB_QUELLEN.finanzfluss, "Finanzfluss")}, Stand 19.09.2026.
      </>,
    ],
  },
  {
    frage: "Hat die Norisbank einen Dispo?",
    antwort: NORIS_ZINS_UND_DISPO
      ? ["Nach der Eröffnung räumt dir die Norisbank keinen Dispo ein.", "Laut den Vertragsbedingungen der Bank räumt sie einen Dispo nur auf Antrag und nach Prüfung ein."]
      : "Das hängt vom Konto ab, laut meinem Vergleich.",
  },
  {
    frage: "Kann ich bei der Norisbank ein Gemeinschaftskonto eröffnen?",
    antwort: [
      <>
        {extern(NB_QUELLEN.finanzfluss, "Finanzfluss")} nennt es: Bei einem Gemeinschaftskonto ist die Bestätigung nur per Post-Ident möglich.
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
      rechts={<Base44AufrufRechts {...SCHLUSS} logo={NORIS_LOGO} />}
      schluss={<Base44Schluss {...SCHLUSS} anbieter={noris.name} logo={NORIS_LOGO} />}
      fuss={<p className="max-w-[760px] text-[13px] leading-relaxed text-muted-foreground">{RECHTSHINWEIS}</p>}
    >
      {/* Antwort zuerst: Schnitt je Quelle mit Zahl, Zins laut Anbieter, dann der Platz im Vergleich. */}
      <Fliesstext>
        <p data-antwort-zuerst="">
          Norisbank Erfahrungen: Die App hat im {extern(NB_QUELLEN.appStore, "App Store")} {BEWERTUNGEN.appStore.note} von 5 Sternen aus {BEWERTUNGEN.appStore.anzahl} Bewertungen, die Bank bei{" "}
          {extern(NB_QUELLEN.trustpilot, "Trustpilot")} {BEWERTUNGEN.trustpilot.note} aus {BEWERTUNGEN.trustpilot.anzahl} (Stand {STAND}). Zinsen aufs Guthaben zahlt das Konto nicht. In
          meinem Vergleich von {giroAnzahl} Girokonten liegt es auf Platz {NORIS_PLATZ}.
        </p>
      </Fliesstext>

      <section>
        <H2 id={H.kurz.id}>{H.kurz.text}</H2>
        <Fliesstext>
          <ul>
            <li>
              <strong>Bewertungen:</strong> App Store {BEWERTUNGEN.appStore.note} von 5, Trustpilot {BEWERTUNGEN.trustpilot.note} von 5. Bei Finanztip sind {BEWERTUNGEN.finanztip.positiv} % der{" "}
              {BEWERTUNGEN.finanztip.berichte} Berichte positiv, {BEWERTUNGEN.finanztip.negativ} % negativ.
            </li>
            <li>
              <strong>Lob:</strong> Kunden loben die App und den Kontowechselservice.
            </li>
            <li>
              <strong>Kosten:</strong> Das Top-Girokonto kostet {KONTO_PREIS} im Monat{OHNE_BEDINGUNG ? ", seit dem 1. Dezember 2026 ohne Bedingung und auch ohne Geldeingang" : ""}.
            </li>
            <li>
              <strong>Kritik:</strong> Kunden klagen über die Eröffnung per Post, über die Hotline und über Probleme beim Login.
            </li>
            <li>
              <strong>Platz im Vergleich:</strong> Die Norisbank liegt auf Platz {NORIS_PLATZ} von {giroAnzahl}. Guthabenzinsen zahlt sie nicht.
            </li>
            <li>
              <strong>Für wen:</strong> Für den Alltag mit Karte, Apple Pay und kostenlosem Bargeld. Beim Service gehen die Meinungen weit auseinander.
            </li>
          </ul>
          <p>
            Alle {giroAnzahl} Konten nebeneinander siehst du hier: <TL to={GIRO}>{ANKER_GIRO}</TL>.
          </p>
        </Fliesstext>
      </section>

      {/* Block 1 (05-system Regel 15 a): Top 3 der Konten, zum Freebie, vor der ersten H2 der Antworten. */}
      <Base44Aufruf erster form="top3" titel={`Meine Top 3 Konten für Muslime aus ${giroAnzahl}`} knopfText="Zu meiner Top 3" ziel={TOP3_ZIEL_KONTO} logos={GIRO_LOGOS} stelle="text-frueh" />

      <section>
        <H2 id={H.kunden.id}>{H.kunden.text}</H2>
        <Fliesstext>
          <p>
            Ich zeige dir, was Kunden öffentlich schreiben, jeweils mit Quelle. Gelesen habe ich sie am {STAND}.
          </p>
        </Fliesstext>
        <div className={TABELLE_KLASSE}>
          <RuhigeTabelle
            merkmalTitel="Quelle"
            kompakt
            beschriftung="Bewertungen der Norisbank nach Quelle: Schnitt und Zahl der Bewertungen"
            spalten={["Schnitt", "Zahl"]}
            zeilen={[
              { schluessel: "app-store", merkmal: "App Store (App)", werte: [`${BEWERTUNGEN.appStore.note} von 5`, `${BEWERTUNGEN.appStore.anzahl} Bewertungen`] },
              { schluessel: "trustpilot", merkmal: "Trustpilot", werte: [`${BEWERTUNGEN.trustpilot.note} von 5`, `${BEWERTUNGEN.trustpilot.anzahl} Bewertungen`] },
              {
                schluessel: "finanztip",
                merkmal: "Finanztip",
                werte: ["keine Gesamtnote", `${BEWERTUNGEN.finanztip.berichte} Berichte: ${BEWERTUNGEN.finanztip.positiv} % positiv, ${BEWERTUNGEN.finanztip.negativ} % negativ`],
              },
              {
                schluessel: "bankingcheck",
                merkmal: "Bankingcheck",
                werte: [`${BEWERTUNGEN.bankingcheck.note} von 5`, `${BEWERTUNGEN.bankingcheck.anzahl} Bewertungen, ${BEWERTUNGEN.bankingcheck.empfehlung} % Weiterempfehlung`],
              },
              {
                schluessel: "finanzfluss",
                merkmal: "Finanzfluss (Redaktion)",
                werte: [`Note ${BEWERTUNGEN.finanzfluss.note}, sehr gut`, `Platz 1 von ${BEWERTUNGEN.finanzfluss.produkte} Produkten in ihrer Liste „Girokonto“, Stand 01.12.2026`],
              },
              {
                schluessel: "kritische-anleger",
                merkmal: "Kritische Anleger",
                werte: [`${BEWERTUNGEN.kritischeAnleger.note} von 5`, `${BEWERTUNGEN.kritischeAnleger.berichte} Berichte, die neuesten von 2021`],
              },
            ]}
            quelle={
              <>
                Abruf am {STAND}: {extern(NB_QUELLEN.appStore, "App Store")}, {extern(NB_QUELLEN.trustpilot, "Trustpilot")}, {extern(NB_QUELLEN.finanztip, "Finanztip")},{" "}
                {extern(NB_QUELLEN.bankingcheck, "Bankingcheck")}, {extern(NB_QUELLEN.finanzfluss, "Finanzfluss")} und {extern(NB_QUELLEN.kritischeAnleger, "Kritische Anleger")}.
              </>
            }
          />
        </div>
        <Fliesstext>
          <p>
            Bei Trustpilot liegt der Schnitt bei {BEWERTUNGEN.trustpilot.note} aus {BEWERTUNGEN.trustpilot.anzahl} Bewertungen: {BEWERTUNGEN.trustpilot.eins} % geben einen Stern und {BEWERTUNGEN.trustpilot.fuenf} % fünf Sterne. Bei
            Finanztip sind {BEWERTUNGEN.finanztip.negativ} % der {BEWERTUNGEN.finanztip.berichte} Berichte negativ. Bei Bankingcheck liegt der Schnitt bei {BEWERTUNGEN.bankingcheck.note} aus {BEWERTUNGEN.bankingcheck.anzahl}.
          </p>
          <p>
            Trustpilot vermerkt, dass das Unternehmen zuletzt nicht zu Bewertungen eingeladen hat. Die Zahlen sind deshalb womöglich nicht repräsentativ.
          </p>
          <p>Laut Trustpilot hat die Bank 96 % der negativen Bewertungen beantwortet, meist innerhalb von 24 Stunden.</p>
          <p>
            Bankingcheck zeigt nur Zahlen, keine einzelnen Bewertungstexte. Bei Kritische Anleger stammen die neuesten der {BEWERTUNGEN.kritischeAnleger.berichte} Berichte aus 2021. Beide nehme ich deshalb nur
            als Hinweis.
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
            Zur Eröffnung berichten einige Kunden, sie sei schnell und unkompliziert gewesen (Finanztip 20.11.2026, 23.11.2026). Ein Kunde nennt am 24.11.2026 die Karte kostenlos und problemlos bei
            Onlinekäufen.
          </p>
          <p>
            Auf {extern(NB_QUELLEN.trustpilotFuenfSterne, "Trustpilot")} schreibt ein Kunde am 01.10.2026: „Super Bank und Girokonto, bin nun mittlerweile mehr wie ein halbes Jahr dort und hatte nie
            Probleme.“
          </p>
        </Fliesstext>

        <H3 id={H.kritik.id}>{H.kritik.text}</H3>
        <Fliesstext>
          <p>
            Am häufigsten klagen Kunden über die Eröffnung. Bei Finanztip schreibt ein Kunde am 19.08.2026: „Komplizierter kann man ein Konto einfach nicht eröffnen.“
          </p>
          <p>
            Mehrere Berichte nennen viele einzelne Briefe mit Zugangsdaten. Am 27.07.2026 sind es etwa zehn Briefe über zwei bis drei Wochen. Am 24.11.2026 fehlt nach 19 Tagen noch die PIN für die App.
          </p>
          <p>
            Zum Service schreibt ein Kunde bei Finanztip am 03.08.2026: „Kundenhotline hat Wartezeiten von über 20 Minuten!“ Ein anderer berichtet am 27.07.2026 das Gegenteil: höchstens zwei Minuten in
            der Warteschleife.
          </p>
          <p>
            Auf {extern(NB_QUELLEN.trustpilotEinSterne, "Trustpilot")} steht am 04.12.2026: „Man wird mehrfach weiterverbunden, zum Schluss wird einfach aufgelegt.“ Am 03.12.2026 heißt es dort: „Der Kundenservice dieser Bank ist aus meiner Sicht stark verbesserungswürdig.“
          </p>
          <p>
            Weitere Themen sind Probleme beim Login und beim Laden der Konten (Finanztip 24.08.2026) sowie beim Gemeinschaftskonto, bei dem manche Schritte nur schriftlich gehen (Finanztip 31.10.2026 und
            11.11.2026).
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.app.id}>{H.app.text}</H2>
        <Fliesstext>
          <p>
            Im {extern(NB_QUELLEN.appStore, "App Store")} steht die App „norisbank“ bei {BEWERTUNGEN.appStore.note} von 5 Sternen aus {BEWERTUNGEN.appStore.anzahl} Bewertungen, aktuell in Version 3.38.0.
            Bewertungen bei Google Play konnte ich am {STAND} nicht abrufen.
          </p>
          <p>
            {extern(NB_QUELLEN.finanzfluss, "Finanzfluss")} führt für die Android-App {sterne(w(noris, "appAndroid"))} von 5, ohne die Zahl der Bewertungen zu nennen.
          </p>
          <p>Kunden loben bei Finanztip, dass die App einfach und übersichtlich ist und dass sie damit die Karte kontrollieren.</p>
          <p>
            Kritik gibt es an der Technik: Ein Bericht vom 24.08.2026 nennt eine Meldung, dass sich die Konten nicht laden ließen, am Handy und am PC. Auf Trustpilot beschreiben Ein-Stern-Bewertungen Probleme
            beim Login und fehlende Zugangsdaten.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.service.id}>{H.service.text}</H2>
        <Fliesstext>
          <p>
            Zum Service gibt es Stimmen in beide Richtungen. Laut meinem Vergleich erreichst du die Norisbank per {w(noris, "kundenservice")}, und {extern(NB_QUELLEN.finanzfluss, "Finanzfluss")} nennt sie 24 Stunden am Tag erreichbar.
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
          <p>
            Auf Trustpilot beschreiben Ein-Stern-Bewertungen Warteschleifen, Verbindungsabbrüche und E-Mails, die auf Post oder Telefon verweisen. Wie viele Kunden das trifft, sagt keine der Quellen.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.kosten.id}>{H.kosten.text}</H2>
        <Fliesstext>
          <p>
            Das Top-Girokonto kostet {KONTO_PREIS} im Monat. Die Bank schreibt auf ihrer {extern(NB_QUELLEN.startseite, "Startseite")}, das Konto gebe es ohne Geldeingang.
          </p>
        </Fliesstext>
        <div className={TABELLE_KLASSE}>
          <RuhigeTabelle
            merkmalTitel="Merkmal"
            kompakt
            beschriftung="Das Top-Girokonto der Norisbank: Kontoführung, Zinsen, Dispo, Karten, Apple Pay und Bargeld"
            spalten={["Norisbank"]}
            zeilen={KOSTEN_ZEILEN.map((z) => ({ schluessel: z.merkmal, merkmal: z.merkmal, werte: [z.werte[0]] }))}
            quelle={`Angaben der Anbieter laut meinem Girokonto-Vergleich, Stand ${STAND}.`}
          />
        </div>
        <Fliesstext>
          <p>
            Die Girocard und die Mastercard Debitkarte kosten {istNull(geld(w(noris, "girocard"))) ? "0 €" : geld(w(noris, "girocard"))} im Monat.
            {noris.werte.sepaKostenlos === true ? " SEPA-Überweisungen kosten laut meinem Vergleich nichts." : ""}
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
                Ja, das Top-Girokonto kostet seit dem 1. Dezember 2026 für jeden 0 € Kontoführung, ohne Bedingung. So steht es im {extern(NB_QUELLEN.preisaushang, "Preisaushang der Norisbank")} vom
                1. Dezember 2026.
              </p>
              <p>Girocard, Mastercard und Überweisungen kosten laut meinem Vergleich ebenfalls 0 €.</p>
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
            {extern(NB_QUELLEN.finanzfluss, "Finanzfluss")} führt die Norisbank im Girokonto-Vergleich auf Platz 1, mit der Note sehr gut ({BEWERTUNGEN.finanzfluss.note}). Die Liste umfasst {BEWERTUNGEN.finanzfluss.produkte} Produkte, Stand 1. Dezember 2026.
          </p>
          <p>
            Finanzfluss führt für das Konto: Kontoführung, Girocard, Debitkarte und Kreditkarte für 0 € im Monat, unbegrenzt kostenlose Abhebungen, SEPA-Überweisungen ohne Kosten und Wero.
          </p>
          <p>Dazu nennt Finanzfluss Apple Pay, Google Pay und Samsung Pay. Abheben im Euro-Ausland und Zahlen in Fremdwährung kosten bei Finanzfluss 0 €.</p>
          <p>Eine Filiale hat die Norisbank bei Finanzfluss nicht. Bei einem Gemeinschaftskonto ist die Bestätigung nur per Post-Ident möglich.</p>
          <p>Finanzfluss nennt {BEWERTUNGEN.finanzfluss.note}, Bankingcheck {BEWERTUNGEN.bankingcheck.note}, Trustpilot {BEWERTUNGEN.trustpilot.note}. Alle drei Zahlen stehen hier nebeneinander.</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.zinsen.id}>{H.zinsen.text}</H2>
        <Fliesstext>
          <p>Das Top-Girokonto zahlt keine Zinsen aufs Guthaben. Du musst dafür nichts extra abstellen.</p>
          <p>{ZINS_SATZ}</p>
        </Fliesstext>
        <H3 id={H.tagesgeld.id}>{H.tagesgeld.text}</H3>
        <Fliesstext>
          <p>
            Das Tagesgeld-Angebot, das die Norisbank auf ihrer Seite zeigt, gehört zum Top-Zinskonto, einem eigenen Konto. Das kannst du ignorieren: Zahle dort nichts ein, dann fallen keine Zinsen
            an, und dein Girokonto bleibt ohne Zinsen.
          </p>
        </Fliesstext>
        <Fliesstext>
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
          <p>Du eröffnest das Top-Girokonto bei der Norisbank. Zur Bestätigung deiner Person gibt es laut meinem Vergleich Video-Ident oder Post-Ident.</p>
          {noris.werte.kontowechsel === true ? <p>Einen Kontowechselservice gibt es. Kunden loben ihn bei Finanztip.</p> : null}
          <p>Wie lange es bis zum fertigen Zugang dauert, nennt die Bank nicht. Kunden berichten von mehreren Briefen und von zwei bis drei Wochen. Mehr steht oben unter „{H.kritik.text}“.</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.wechsel.id}>{H.wechsel.text}</H2>
        <Fliesstext>
          <p>
            Die Norisbank bietet laut meinem Vergleich einen Kontowechselservice, und Finanzfluss führt ihn als enthalten. Du lässt damit Daueraufträge und Zahlungspartner auf das neue Konto umziehen.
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
            Dein Geld auf dem Konto ist bis 100.000 € je Kunde gesichert, über die Entschädigungseinrichtung deutscher Banken. Das steht in den {extern(NB_QUELLEN.sicherheit, "Fragen zur Sicherheit")} der Bank.
          </p>
          <p>
            Dazu ist die Norisbank freiwilliges Mitglied im Einlagensicherungsfonds des Bundesverbandes deutscher Banken. Einen Betrag nennt sie dafür nicht, die Grenze richtet sich nach dem Eigenkapital der Bank.
          </p>
          <p>Die Norisbank GmbH sitzt in Bonn und gehört laut ihrer Startseite zur Deutsche Bank Gruppe.</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.muslime.id}>{H.muslime.text}</H2>
        <Fliesstext>
          <p>Ich zeige dir, wie das Konto mit Zinsen und Dispo umgeht.</p>
          <p>Das Top-Girokonto zahlt keine Zinsen aufs Guthaben. Zinsen gibt es nur auf dem Top-Zinskonto, einem eigenen Konto.</p>
          <p>Das Top-Zinskonto musst du nicht nutzen. Lässt du es leer, fallen dort keine Zinsen an, und dein Girokonto bleibt ganz ohne Zinsen.</p>
          <p>
            Die Norisbank ist eine normale Bank. Wie sich die KT Bank von normalen Banken unterscheidet, steht im Beitrag <TL to={BANK_SEITE}>{BANK_SEITE_ANKER}</TL>.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.fuerWen.id}>{H.fuerWen.text}</H2>
        <Fliesstext>
          <p>
            Die Norisbank passt für den Alltag. Karte und Bargeld kosten nichts, du zahlst mit Apple Pay oder Google Pay, und Bargeld einzahlen geht laut meinem Vergleich an Automaten der Deutschen Bank.
          </p>
          <p>Eine eigene Filiale hat sie laut meinem Vergleich nicht. Zum Service gibt es Stimmen in beide Richtungen, siehe oben.</p>
          <p>Weniger passt sie, wenn du Beratung vor Ort willst oder oft Bargeld einzahlst: Das geht nur an den Automaten der Deutschen Bank.</p>
          <p>Wenn du das Konto zu einem festen Termin brauchst, fang früh an. Kunden berichten von zwei bis drei Wochen, bis alle Briefe mit den Zugangsdaten da sind.</p>
          <p>
            Bevor du dich entscheidest, lies die Kritik oben und schau dir die anderen Konten an: <TL to={GIRO}>{ANKER_GIRO}</TL>.
          </p>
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
            Wenn du eine islamische Bank willst, ist das die KT Bank. Sie liegt auf Platz {KT_PLATZ} von {giroAnzahl}.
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
