import type { ReactNode } from "react";
import Seo from "@/components/Seo";
import { BIO, INSTAGRAM, LINKEDIN_FIRMA, PROFILE, SITE, TL, YOUTUBE } from "@/components/blog/bausteine";
import { Fliesstext, FragenOffen, H2, H3, RuhigeTabelle, brotkrumenSchema, faqSchema, type Frage } from "@/components/blog/bausteine2";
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
import { ANKER_VERGLEICH } from "@/data/ankertexte";
import { TITELBILD_F_JPG } from "@/data/titelbilder";
import { TOP3_ZIEL_KONTO } from "@/config/top3Ziel";
import { ANKER_GIRO, GIRO, GIRO_LOGOS, KT_ID, MATCH_ZIEL_KONTO, NR_EINS, NR_EINS_LOGO, daten, giroAnzahl, giroReihe, istNull, geld, nennen, platzVon, w } from "./bankDaten";
import { KT_FILIALEN, KT_FILIALEN_QUELLE, karteMitPreis, ktExtraSaetze, zeilenGegen } from "./bankZeilen";

/**
 * /blog/kt-bank-erfahrungen (Datei und Export heißen weiter KtBankHalal), umgebaut am 06.12.2026 (SEO107 Nacht, Bau-Helfer G1) nach Bauzettel 2
 * (data/seo/nacht-2026-12-06/06-bauzettel-bank-und-kt.md) und Elias' Wortlaut vom 06.12. („Was die Bank selbst sagt, interessiert ja niemanden … Wir wollen ja wissen,
 * was Erfahrungsberichte sind und so.“). Die Adresse ist /blog/kt-bank-erfahrungen (früher /blog/kt-bank-halal, nie live; SEO107 E1).
 *
 * Art: Anbieter-Beitrag Erfahrungen (05-system.md 3.3). Halal-Seite und Erfahrungen sind eine Seite, damit sich nichts kannibalisiert.
 * Hauptwort „kt bank erfahrungen“ (210, KD 10). Elias hat kein Konto bei der KT Bank: keine Ich-Erfahrung, nie „getestet“, nie „meine Erfahrung“.
 * Quellen der Zahlen und Zitate: data/seo/nacht-2026-12-06/08-kt-bank-erfahrungen-quellen.md und eigener Abruf am 06.12.2026 (Trustpilot, App Store, Finanztip,
 * Seiten der Bank, drei BaFin-Meldungen). Höchstens drei wörtliche Zitate je Quelle, unter 25 Wörtern, mit Link und Datum, ohne Namen.
 * Werte der Tabelle „Was kostet das Girokonto?“ kommen aus den Daten des Girokonto-Vergleichs (bankZeilen.ts). Kein Partnerlink der KT Bank (es gibt keinen):
 * Die Aufrufe führen zur Norisbank. Der Abschnitt zur BaFin steht nur mit Sachangaben der BaFin-Seiten; Elias kann ihn mit einem Wort streichen.
 */

const PFAD = "/blog/kt-bank-erfahrungen";
const URL_VOLL = `${SITE}${PFAD}`;
const BANK_SEITE = "/blog/islamische-bank-deutschland";
const GESCHAEFT = "/vergleich/geschaeftskonto";
/** Linktext gleich dem Titel der Zielseite (05-system.md Regel 27). */
const BANK_SEITE_ANKER = "Islamische Bank Deutschland";
const STAND = "06.12.2026";

/** Quellen der Seite, alle am 06.12.2026 gelesen (Bank-Seiten teils am 05.12.2026, am 06.12.2026 erneut). */
export const KT_QUELLEN = {
  appStore: "https://apps.apple.com/de/app/kt-bank-mobile-banking/id1345993618",
  trustpilot: "https://de.trustpilot.com/review/www.kt-bank.de",
  trustpilotEinSterne: "https://de.trustpilot.com/review/www.kt-bank.de?stars=1",
  finanztip: "https://www.finanztip.de/erfahrungen/kt-bank/",
  finanzfluss: "https://www.finanzfluss.de/vergleich/girokonto/kostenlos-ohne-mindesteingang/",
  bankingcheck: "https://www.bankingcheck.de/banken/kt-bank",
  islamicBanking: "https://www.kt-bank.de/ueber-uns/islamic-banking/",
  ethikrat: "https://www.kt-bank.de/ueber-uns/ethikrat/",
  girokonto: "https://www.kt-bank.de/privatkunden/konten/girokonto/",
  mastercard: "https://www.kt-bank.de/privatkunden/konten/mastercard/",
  plv: "https://www.kt-bank.de/dokumente/preis-und-leistungsverzeichnis/",
  faqGirokonto: "https://www.kt-bank.de/kundenservice/faq/girokonto/",
  informationsbogen: "https://www.kt-bank.de/dokumente/informationsbogen-fuer-den-einleger/",
  beteiligungskonto: "https://www.kt-bank.de/privatkunden/sparen/beteiligungskonto/",
  festgeld: "https://www.kt-bank.de/privatkunden/sparen/festgeldkonto/",
  goldkonto: "https://www.kt-bank.de/privatkunden/konten/goldkonto/",
  filialen: KT_FILIALEN_QUELLE,
  ueberUns: "https://www.kt-bank.de/ueber-uns/",
  verivox: "https://www.verivox.de/geldanlage/nachrichten/kuveyt-tuerk-bank-erste-islamische-bank-in-deutschland-103855/",
  bafin2026: "https://www.bafin.de/SharedDocs/Veroeffentlichungen/DE/Massnahmen/60b_KWG_84_WpIG_und_57_GwG/meldung_2026_11_18_kt_bank_ag.html",
  bafin2025: "https://www.bafin.de/SharedDocs/Veroeffentlichungen/DE/Massnahmen/60b_KWG_84_WpIG_und_57_GwG/meldung_2025_01_23_KT_Bank_AG.html",
  bafin2023: "https://www.bafin.de/SharedDocs/Veroeffentlichungen/DE/Massnahmen/60b_KWG_84_WpIG_und_57_GwG/meldung_2023_11_24_KT_Bank.html",
} as const;

/** Zahlen aus den gelesenen Seiten (Abruf 06.12.2026), fest im Text; der Test hält sie gegen den Text. */
export const BEWERTUNGEN = {
  appStore: { note: "3,7", anzahl: "218" },
  trustpilot: { note: "4,0", anzahl: "1.242", fuenf: "61", eins: "22" },
  finanztip: { berichte: "28", positiv: "54", negativ: "43" },
  bankingcheck: { note: "3,2", anzahl: "24" },
} as const;

export const TITEL = "KT Bank Erfahrungen 2026: was Kunden über Girokonto, App und Kosten sagen";
export const TITLE_TAG = "KT Bank Erfahrungen 2026: Girokonto, Kosten, Finanzierung";
export const META = `KT Bank Erfahrungen: Was Kunden im App Store und bei Trustpilot sagen, was das Girokonto kostet und welchen Platz sie in meinem Vergleich von ${giroAnzahl} Konten hat.`;
const VEROEFFENTLICHT = { text: "05.12.2026", iso: "2026-12-05T09:00:00+01:00" };
const AKTUALISIERT = { text: "06.12.2026", iso: "2026-12-06T09:00:00+01:00" };
export { VEROEFFENTLICHT, AKTUALISIERT };
const RECHTSHINWEIS = `Dieser Beitrag dient zu Bildungszwecken und ist keine Bankberatung. Bewertungen und Angaben der Bank wie am ${STAND} gelesen. Preise und Bedingungen kann die Bank ändern, maßgeblich sind ihre Angaben.`;
const SCHLUSS = { titel: "Ein Girokonto, laut Anbieter ohne Guthabenzinsen und ohne eingeräumten Dispo", knopfText: "Ich möchte starten", ziel: NR_EINS.link!, partner: true };
const TABELLE_KLASSE =
  "[&_tbody_th]:font-medium [&_tbody_th]:text-[hsl(var(--blog-dunkel))] dark:[&_tbody_th]:text-foreground [&_figcaption]:mt-3 [&_figcaption]:text-[16px] [&_figcaption]:leading-6 [&_figcaption]:text-[hsl(var(--blog-text))]";

const kt = daten(KT_ID);
const KT_PLATZ = platzVon(KT_ID);
const NR_EINS_ZINS_UND_DISPO = NR_EINS.werte.zinsfreiAbStart === "gut" && NR_EINS.werte.keinDispoAbStart === "gut";
/** Was die Daten der KT Bank als fehlend führen. */
const KT_MINUS = {
  einzahlen: /nicht möglich/.test(w(kt, "bargeldEinzahlen")),
  pay: kt.werte.applePay === false,
};
const ktKarte = karteMitPreis(KT_ID).replace(/^Mastercard /, "");
/** Tabelle „Was kostet das Girokonto?“: dieselben Zeilen wie auf der Bank-Seite, nur die KT Bank, ohne App-Bewertung (die Zahl steht im Abschnitt zur App). */
const KOSTEN_ZEILEN = zeilenGegen(KT_ID, KT_ID).filter((z) => z.merkmal !== "App-Bewertung (App Store)" && z.merkmal !== "Filialen" && z.merkmal !== "Platz im Vergleich");

export const H = {
  kurz: { id: "kurz-gesagt", text: "Kurz gesagt" },
  kunden: { id: "was-sagen-kunden", text: "Was sagen Kunden über die KT Bank?" },
  lob: { id: "was-kunden-loben", text: "Was Kunden loben" },
  kritik: { id: "was-kunden-kritisieren", text: "Was Kunden kritisieren" },
  app: { id: "wie-gut-ist-die-app", text: "Wie gut ist die KT Bank App?" },
  kosten: { id: "was-kostet-das-girokonto", text: "Was kostet das Girokonto der KT Bank?" },
  eroeffnen: { id: "konto-eroeffnen", text: "Wie eröffne ich ein Girokonto bei der KT Bank?" },
  sicher: { id: "ist-mein-geld-sicher", text: "Ist mein Geld bei der KT Bank sicher?" },
  kuveyt: { id: "wer-steht-hinter-der-kt-bank", text: "Wer steht hinter der KT Bank?" },
  bafin: { id: "bafin-meldungen", text: "Was hat die BaFin zur KT Bank veröffentlicht?" },
  halal: { id: "ist-die-kt-bank-halal", text: "Ist die KT Bank halal?" },
  finanzierung: { id: "finanzierung", text: "Wie funktioniert die Finanzierung bei der KT Bank?" },
  fuerWen: { id: "fuer-wen-passt-die-kt-bank", text: "Für wen passt die KT Bank?" },
  alternativen: { id: "alternativen", text: "Welche Alternativen zur KT Bank gibt es?" },
  fragen: { id: "haeufige-fragen", text: "Häufige Fragen" },
} as const;

const INHALT: InhaltEintrag[] = [
  { id: H.kurz.id, titel: H.kurz.text },
  { id: H.kunden.id, titel: H.kunden.text },
  { id: H.lob.id, titel: H.lob.text, tief: true },
  { id: H.kritik.id, titel: H.kritik.text, tief: true },
  { id: H.app.id, titel: H.app.text },
  { id: H.kosten.id, titel: H.kosten.text },
  { id: H.eroeffnen.id, titel: H.eroeffnen.text },
  { id: H.sicher.id, titel: H.sicher.text },
  { id: H.kuveyt.id, titel: H.kuveyt.text, tief: true },
  { id: H.bafin.id, titel: H.bafin.text },
  { id: H.halal.id, titel: H.halal.text },
  { id: H.finanzierung.id, titel: H.finanzierung.text },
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

const ALTERNATIVEN = [giroReihe[1].id, giroReihe[2].id];

const FRAGEN: Frage[] = [
  {
    frage: "Ist die KT Bank seriös?",
    antwort: [
      <>
        Die KT Bank AG sitzt in Frankfurt am Main. Die BaFin erteilte ihr 2015 die Vollbanklizenz, laut einem {extern(KT_QUELLEN.verivox, "Verivox-Bericht")} vom 31.03.2015.
      </>,
      "Aufsicht führen die BaFin und die Europäische Zentralbank.",
      <>
        Guthaben auf dem GiroKonto ({extern(KT_QUELLEN.informationsbogen, "Informationsbogen")}) und im {extern(KT_QUELLEN.festgeld, "FestgeldKonto")} sind laut Bank bis 100.000 € über die Entschädigungseinrichtung deutscher Banken
        gesichert. Das {extern(KT_QUELLEN.beteiligungskonto, "BeteiligungsKonto")} ist laut Bank nicht gesetzlich gesichert.
      </>,
      <>
        Was die BaFin zur Bank veröffentlicht hat, steht oben unter „{H.bafin.text}“.
      </>,
    ],
  },
  {
    frage: "Wie gut ist die KT Bank bei Trustpilot?",
    antwort: [
      <>
        Bei {extern(KT_QUELLEN.trustpilot, "Trustpilot")} hat die KT Bank {BEWERTUNGEN.trustpilot.note} von 5 Sternen aus {BEWERTUNGEN.trustpilot.anzahl} Bewertungen (Stand {STAND}).
      </>,
      `${BEWERTUNGEN.trustpilot.fuenf} % der Bewertungen geben fünf Sterne, ${BEWERTUNGEN.trustpilot.eins} % einen Stern.`,
    ],
  },
  {
    frage: "Hat die KT Bank Filialen?",
    antwort: [
      <>
        Ja. Laut der {extern(KT_FILIALEN_QUELLE, "Filial-Seite der Bank")} gibt es Filialen in {nennen([...KT_FILIALEN])}.
      </>,
      "Die Filialen sind von Montag bis Freitag geöffnet, samstags nicht.",
    ],
  },
  {
    frage: "Hat die KT Bank eine Kreditkarte?",
    antwort: [
      <>
        Die {extern(KT_QUELLEN.mastercard, "Mastercard")} der KT Bank nennt die Bank Debit-Kreditkarte: Du zahlst damit nur von deinem Guthaben auf dem Girokonto.
      </>,
      `Als Plastikkarte kostet sie laut Preis- und Leistungsverzeichnis 30 € im Jahr, die virtuelle Karte nichts.`,
    ],
  },
  {
    frage: "Hat die KT Bank Apple Pay?",
    antwort: KT_MINUS.pay
      ? ["Nein. In meinem Vergleich hat die KT Bank weder Apple Pay noch Google Pay.", "Auf den Seiten der Bank zu Girokonto, Mastercard und FAQ steht dazu nichts. Mit der Plastikkarte zahlst du an der Kasse kontaktlos."]
      : "Ja, laut meinem Vergleich.",
  },
  {
    frage: "Kann ich die KT Bank als Zweitkonto behalten?",
    antwort: "Ja. Die KT Bank schreibt selbst, dass du ihr Konto kostenlos und ohne Mindestgeldeingang als Zweitkonto führen kannst.",
  },
  {
    frage: "Hat die KT Bank ein Festgeld?",
    antwort: [
      <>
        Ja. Das {extern(KT_QUELLEN.festgeld, "FestgeldKonto")} gibt es laut Bank ab 1.000 € mit Laufzeiten von 3 bis 60 Monaten.
      </>,
      "Die Konditionen stehen im Festgeldrechner der Bank und hängen von der Laufzeit ab.",
    ],
  },
  {
    frage: "Hat die KT Bank ein Goldkonto?",
    antwort: [
      <>
        Ja. Mit dem {extern(KT_QUELLEN.goldkonto, "GoldKonto")} kaufst du laut Bank digital physisches Gold, schon ab 1 €. Eine Lieferung ist ab 10 g möglich.
      </>,
      "Aufbewahrung, Kontoführung und Transaktionen kosten laut Bank nichts. Bei einer Lieferung trägst du die Lieferkosten. Verwahrt wird das Gold in Hochsicherheitstresoren in Deutschland.",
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
      about: { "@type": "BankOrCreditUnion", name: "KT Bank AG", url: "https://www.kt-bank.de/" },
      datePublished: VEROEFFENTLICHT.iso,
      dateModified: AKTUALISIERT.iso,
      inLanguage: "de",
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

const KtBankHalal = () => (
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
      {/* Antwort zuerst (Bauzettel 2, erster Absatz): Schnitt je Quelle mit Zahl, dann der Platz im Vergleich. */}
      <Fliesstext>
        <p data-antwort-zuerst="">
          KT Bank Erfahrungen: Im {extern(KT_QUELLEN.appStore, "App Store")} hat die KT Bank {BEWERTUNGEN.appStore.note} von 5 Sternen aus {BEWERTUNGEN.appStore.anzahl} Bewertungen, bei{" "}
          {extern(KT_QUELLEN.trustpilot, "Trustpilot")} {BEWERTUNGEN.trustpilot.note} aus {BEWERTUNGEN.trustpilot.anzahl} (Stand {STAND}). Zinsen aufs Guthaben zahlt sie laut Bank nicht. In
          meinem Vergleich von {giroAnzahl} Girokonten liegt sie auf Platz {KT_PLATZ}.
        </p>
      </Fliesstext>

      <section>
        <H2 id={H.kurz.id}>{H.kurz.text}</H2>
        <Fliesstext>
          <ul>
            <li>
              <strong>Bewertungen:</strong> App Store {BEWERTUNGEN.appStore.note} von 5, Trustpilot {BEWERTUNGEN.trustpilot.note} von 5. Bei Finanztip sind {BEWERTUNGEN.finanztip.positiv} % der{" "}
              {BEWERTUNGEN.finanztip.berichte} Berichte positiv.
            </li>
            <li>
              <strong>Lob:</strong> Kunden loben vor allem die Beratung und die Mitarbeiter. Das Konto kostet laut Bank 0 € im Monat.
            </li>
            <li>
              <strong>Kritik:</strong> Kunden nennen schwere Erreichbarkeit, eine lange Kontoeröffnung und Probleme mit der App. Apple Pay fehlt.
            </li>
            <li>
              <strong>Platz im Vergleich:</strong> {ktExtraSaetze(KT_PLATZ, giroAnzahl)?.[1] ?? `Die KT Bank liegt auf Platz ${KT_PLATZ} von ${giroAnzahl}.`}
            </li>
            {ktExtraSaetze(KT_PLATZ, giroAnzahl) && (
              <li>
                <strong>Halal-Extra:</strong> {ktExtraSaetze(KT_PLATZ, giroAnzahl)![0]}
              </li>
            )}
            <li>
              <strong>Für wen:</strong> Als Zweitkonto, wenn du Geld lagern willst.
            </li>
          </ul>
          <p>
            Alle {giroAnzahl} Konten nebeneinander siehst du unter <TL to={GIRO}>{ANKER_GIRO}</TL>.
          </p>
        </Fliesstext>
      </section>

      {/* Block 1 (05-system Regel 15 a): Top 3 der Konten, zum Freebie, vor der ersten H2 der Antworten. */}
      <Base44Aufruf erster form="top3" titel={`Meine Top 3 Konten für Muslime aus ${giroAnzahl}`} knopfText="Zu meiner Top 3" ziel={TOP3_ZIEL_KONTO} logos={GIRO_LOGOS} stelle="text-frueh" />

      <section>
        <H2 id={H.kunden.id}>{H.kunden.text}</H2>
        <Fliesstext>
          <p>
            Ich habe kein Konto bei der KT Bank. Darum stehen hier Bewertungen und Berichte von Kunden, jeweils mit Quelle. Gelesen habe ich sie am {STAND}.
          </p>
        </Fliesstext>
        <div className={TABELLE_KLASSE}>
          <RuhigeTabelle
            merkmalTitel="Quelle"
            kompakt
            beschriftung="Bewertungen der KT Bank nach Quelle: Schnitt und Zahl der Bewertungen"
            spalten={["Schnitt", "Zahl"]}
            zeilen={[
              { schluessel: "app-store", merkmal: "App Store", werte: [`${BEWERTUNGEN.appStore.note} von 5`, `${BEWERTUNGEN.appStore.anzahl} Bewertungen`] },
              { schluessel: "trustpilot", merkmal: "Trustpilot", werte: [`${BEWERTUNGEN.trustpilot.note} von 5`, `${BEWERTUNGEN.trustpilot.anzahl} Bewertungen`] },
              {
                schluessel: "finanztip",
                merkmal: "Finanztip",
                werte: ["keine Gesamtnote", `${BEWERTUNGEN.finanztip.berichte} Berichte: ${BEWERTUNGEN.finanztip.positiv} % positiv, ${BEWERTUNGEN.finanztip.negativ} % negativ`],
              },
              { schluessel: "bankingcheck", merkmal: "Bankingcheck", werte: [`${BEWERTUNGEN.bankingcheck.note} von 5`, `${BEWERTUNGEN.bankingcheck.anzahl} Bewertungen`] },
              { schluessel: "finanzfluss", merkmal: "Finanzfluss (Redaktion)", werte: ["Note 2,7, befriedigend", "Platz 13 in ihrer Liste „Girokonto ohne Mindesteingang“"] },
            ]}
            quelle={
              <>
                Abruf am {STAND}: {extern(KT_QUELLEN.appStore, "App Store")}, {extern(KT_QUELLEN.trustpilot, "Trustpilot")}, {extern(KT_QUELLEN.finanztip, "Finanztip")},{" "}
                {extern(KT_QUELLEN.bankingcheck, "Bankingcheck")} und {extern(KT_QUELLEN.finanzfluss, "Finanzfluss")}.
              </>
            }
          />
        </div>
        <Fliesstext>
          <p>
            Trustpilot zeigt zwei Lager: {BEWERTUNGEN.trustpilot.fuenf} % der Bewertungen geben fünf Sterne, {BEWERTUNGEN.trustpilot.eins} % einen Stern. Trustpilot vermerkt außerdem, dass das Unternehmen
            zuletzt nicht zu Bewertungen eingeladen hat. Die Zahlen sind deshalb womöglich nicht repräsentativ.
          </p>
          <p>Laut Trustpilot antwortet die Bank auf 88 % der negativen Bewertungen, meist innerhalb einer Woche.</p>
          <p>
            Die Seite von Bankingcheck führt die Bank widersprüchlich als Bausparkasse. Ihre {BEWERTUNGEN.bankingcheck.note} aus {BEWERTUNGEN.bankingcheck.anzahl} Bewertungen nehme ich deshalb nur als Hinweis.
          </p>
        </Fliesstext>

        <H3 id={H.lob.id}>{H.lob.text}</H3>
        <Fliesstext>
          <p>
            Am häufigsten loben Kunden die Beratung. Auf {extern(KT_QUELLEN.trustpilot, "Trustpilot")} nennen mehrere Rezensionen aus 2026 freundliche und kompetente Mitarbeiter. Eine vom 03.06.2026
            hebt die schnelle Reaktion auch am Wochenende hervor.
          </p>
          <p>
            Bei {extern(KT_QUELLEN.finanztip, "Finanztip")} schreibt ein Kunde am 04.07.2025: „Die Mitarbeiter sind sehr engagiert und arbeiten professionell.“
          </p>
          <p>Die Filiale in Berlin beschreibt eine Rezension vom 26.01.2026 als hell, modern und einladend.</p>
          <p>
            Ein Kunde lobt am 01.10.2026 das Girokonto und die digitale Karte im Online-Banking. Er wünscht sich nur Google Pay. Eine Kfz-Finanzierung nennt eine Rezension vom 27.03.2026 einfach und
            transparent.
          </p>
        </Fliesstext>

        <H3 id={H.kritik.id}>{H.kritik.text}</H3>
        <Fliesstext>
          <p>
            Am häufigsten ist die Klage über den Service. Eine Rezension vom 13.08.2026 nennt unbeantwortete E-Mails und Anrufe. Bei Finanztip schreibt ein Kunde am 28.10.2026: „Arbeiten und wichtige
            Erledigungen bleiben wochenlang liegen.“
          </p>
          <p>
            Mehrere Ein-Stern-Rezensionen auf {extern(KT_QUELLEN.trustpilotEinSterne, "Trustpilot")} berichten von einer Kündigung des Kontos ohne nachvollziehbaren Grund (01.11.2025 bis 25.09.2026). Eine Rezension vom 17.12.2025 nennt gesperrte Überweisungen ohne Vorwarnung.
          </p>
          <p>
            Zur Kontoeröffnung gehen die Berichte auseinander. Eine Rezension vom 13.05.2026 trägt den Titel „Eröffnen Sie auf keinen Fall ein Konto bei der KT BANK online …“.</p>
          <p>Bei Finanztip schreibt ein Kunde am 12.10.2020: „Ich habe 3 Wochen alles versucht ein Girokonto zu eröffnen.“ Ein anderer Trustpilot-Kunde berichtet dagegen von einer sehr schnellen Eröffnung.</p>
          <p>
            Fehlendes Apple Pay ist ein Dauerthema. Ein Bericht bei Finanztip vom 08.07.2024 nennt es als Erstes. Eine Rezension vom 01.10.2026 wünscht sich Google Pay, die Antwort der Bank vom 13.10.2026
            geht darauf nicht ein.
          </p>
          <p>
            Bei der Karte kritisiert eine Rezension die Gebühr für die physische Debitkarte. Eine andere schreibt am 07.07.2026, die Ersatzkarte sei erst kurz vor einer Reise angekommen.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.app.id}>{H.app.text}</H2>
        <Fliesstext>
          <p>
            Im {extern(KT_QUELLEN.appStore, "App Store")} steht die App „KT Bank Mobile Banking“ bei {BEWERTUNGEN.appStore.note} von 5 Sternen aus {BEWERTUNGEN.appStore.anzahl} Bewertungen, aktuell in Version 8.1.
            Bewertungen bei Google Play konnte ich am {STAND} nicht abrufen.
          </p>
          <p>
            Am 26.10.2026 hat die Bank laut {extern(KT_QUELLEN.appStore, "App Store")} eine überarbeitete App veröffentlicht (Version 8.0). Ein Teil der Bewertungen stammt aus der Zeit davor.
          </p>
          <p>
            Vor der neuen App lobten Nutzer im App Store 2022, dass die App übersichtlich ist und du dich mit dem Fingerabdruck anmeldest. Sie bemängelten damals unzuverlässige Push-Mitteilungen.
          </p>
          <p>
            Eine Rezension vom 21.12.2023 kritisiert, dass sich Daueraufträge nicht anlegen lassen. Eine auf Trustpilot vom 29.07.2026 nennt Umsätze, die verzögert erscheinen, und Daueraufträge, die nur am
            Laptop gehen.
          </p>
          <p>Zur neuen App gehen die Meinungen auseinander. Eine Rezension vom 27.10.2026 nennt sie schick und einfach.</p>
          <p>
            Eine vom 28.10.2026 nennt sie schöner, vermisst aber das automatische Ergänzen der IBAN. Rezensionen vom 02.11.2026 und 30.11.2026 berichten, dass die App hängt oder sich nicht öffnen lässt.
          </p>
          <p>
            Auf der Seite zum {extern(KT_QUELLEN.girokonto, "GiroKonto")} bewirbt die Bank die neue App unter anderem mit dem Verwalten von Daueraufträgen.
          </p>
          <p>In der App siehst du deine Ausgaben. Die Karte sperrst du dort selbst, auch die PIN änderst du in der App.</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.kosten.id}>{H.kosten.text}</H2>
        <Fliesstext>
          <p>
            Das {extern(KT_QUELLEN.girokonto, "GiroKonto")} kostet laut Bank 0 € im Monat. Einen Dispo gibt es nicht. Die Bank schreibt: „Kostenlos bedeutet bei uns kostenlos“.
          </p>
        </Fliesstext>
        <div className={TABELLE_KLASSE}>
          <RuhigeTabelle
            merkmalTitel="Merkmal"
            kompakt
            beschriftung="Das Girokonto der KT Bank: Kontoführung, Zinsen laut Anbieter, Dispo, Karten, Apple Pay und Bargeld"
            spalten={["KT Bank"]}
            zeilen={KOSTEN_ZEILEN.map((z) => ({ schluessel: z.merkmal, merkmal: z.merkmal, werte: [z.werte[0]] }))}
            quelle={`Angaben der Anbieter laut meinem Girokonto-Vergleich, Stand ${AKTUALISIERT.text}.`}
          />
        </div>
        <Fliesstext>
          <p>
            Die Mastercard kostet laut {extern(KT_QUELLEN.plv, "Preis- und Leistungsverzeichnis")} der Bank 30 € im Jahr. Das sind 2,50 € im Monat. Die virtuelle Karte kostet nichts. Beim Einsatz in einer
            Fremdwährung kostet das 1,50 %.
          </p>
          <p>
            Drei Bargeldauszahlungen im Monat in Euro sind kostenfrei, jede weitere kostet 3,00 €. An mehr als 2.500 Euronet-Automaten in Deutschland hebst du mit der Karte laut Bank kostenfrei ab.
          </p>
          <p>
            {KT_MINUS.einzahlen ? "Bargeld einzahlen geht nicht. Geld kommt nur per Überweisung von einem anderen Konto auf dein KT-Konto." : ""} Überweisungen im Online-Banking kosten nichts, in der Filiale
            sind es 1,50 €.
          </p>
        </Fliesstext>
      </section>

      <Base44Aufruf form="match" art="konto" titel={selbsttestTitel("konto", giroAnzahl)} knopfText={SELBSTTEST_TEXT} ziel={MATCH_ZIEL_KONTO} stelle="text-kurz" />

      <section>
        <H2 id={H.eroeffnen.id}>{H.eroeffnen.text}</H2>
        <Fliesstext>
          <p>Das GiroKonto eröffnest du laut Bank komplett online, in rund 10 Minuten.</p>
          <p>Du bestätigst dich per Video-Ident mit Personalausweis oder Reisepass, oder per Konto-Ident über das Online-Banking deines bisherigen Kontos.</p>
          <p>Laut Bank reicht zur Eröffnung ein Geldeingang von nur 1 €.</p>
          <p>Mit dem kostenlosen Kontowechselservice informiert die Bank deine Zahlungspartner über die neue Bankverbindung.</p>
          <p>Neben Euro führt die Bank das Konto auf Wunsch in anderen Währungen, etwa in US-Dollar oder Türkischer Lira.</p>
          <p>Wie lange es insgesamt bis zum fertigen Konto dauert, nennt die Bank nicht. Was Kunden erlebt haben, steht oben unter „Was Kunden kritisieren“.</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.sicher.id}>{H.sicher.text}</H2>
        <Fliesstext>
          <p>
            Dein Geld auf dem GiroKonto ist laut Bank bis 100.000 € je Kunde gesichert, über die Entschädigungseinrichtung deutscher Banken. Das steht im{" "}
            {extern(KT_QUELLEN.informationsbogen, "Informationsbogen für den Einleger")}.
          </p>
          <p>
            Anders beim BeteiligungsKonto. Auf der {extern(KT_QUELLEN.beteiligungskonto, "Produktseite")} steht: „Das KT BeteiligungsKonto unterliegt nicht der gesetzlichen Einlagensicherung.“
          </p>
          <p>Aufsicht führen die BaFin und die Europäische Zentralbank.</p>
        </Fliesstext>
        <H3 id={H.kuveyt.id}>{H.kuveyt.text}</H3>
        <Fliesstext>
          <p>
            Die KT Bank AG ist laut ihrer Seite {extern(KT_QUELLEN.ueberUns, "Über uns")} ein Unternehmen der Kuveyt Türk Beteiligungsbank A.Ş. Deren Hauptgesellschafter ist mit über 58 Prozent das Kuwait
            Finance House.
          </p>
          <p>
            Auf ihrer {extern(KT_QUELLEN.islamicBanking, "Seite zum Islamic Banking")} nennt die Bank das Kuwait Finance House ihre Muttergesellschaft, seit 1977 am Markt. Der Sitz der KT Bank ist in Frankfurt
            am Main, am Platz der Einheit 2.
          </p>
        </Fliesstext>
      </section>

      {/* Abschnitt zur BaFin: nur Sachangaben der drei BaFin-Meldungen mit Link und Datum, keine Wertung. Elias kann ihn mit einem Wort streichen (Bauzettel 2, Lücke Frage 3). */}
      <section>
        <H2 id={H.bafin.id}>{H.bafin.text}</H2>
        <Fliesstext>
          <p>Die BaFin veröffentlicht Maßnahmen gegen Banken auf ihrer Seite. Zur KT Bank stehen dort drei Meldungen. Ich gebe nur wieder, was dort steht.</p>
          <p>
            {extern(KT_QUELLEN.bafin2026, "Meldung vom 18.11.2026")}: Die BaFin hat bei der KT Bank erneut erhebliche Mängel bei der Prävention von Geldwäsche und Terrorismusfinanzierung festgestellt. Sie hat
            angeordnet, dass die Bank diese Mängel beseitigt.
          </p>
          <p>Außerdem muss die Bank ihre Kundendaten aktualisieren. Das Mandat des Sonderbeauftragten hat die BaFin erweitert. Für versäumte Fristen droht sie Zwangsgeld an.</p>
          <p>
            Dazu setzte die BaFin zwei Bußgelder fest: 140.000 € wegen Verstößen gegen das Geldwäschegesetz und 11.000 € wegen fehlerhafter und unterlassener Meldungen an den Kontenvergleich der BaFin sowie
            Verstößen gegen Informationspflichten.
          </p>
          <p>Das größere Bußgeld betrifft laut BaFin die Jahre 2024 und 2025: Die Bank habe Geschäftsbeziehungen nicht kontinuierlich überwacht und Geldwäscheverdachtsmeldungen verspätet abgegeben.</p>
          <p>Die beiden Bußgeldbescheide sind laut BaFin seit dem 22.05.2026 und dem 04.09.2026 rechtskräftig.</p>
          <p>Der Bescheid mit den Maßnahmen ist seit dem 14.10.2026 rechtskräftig.</p>
          <p>
            {extern(KT_QUELLEN.bafin2025, "Meldung vom 23.01.2025")}: Die BaFin hat 30 Bußgelder von je 20.000 € festgesetzt, zusammen 600.000 €, wegen Verstößen gegen das Geldwäschegesetz und das
            Kreditwesengesetz. Der Bescheid ist rechtskräftig.
          </p>
          <p>
            {extern(KT_QUELLEN.bafin2023, "Meldung vom 24.11.2023")}: Die BaFin verpflichtete die Bank zu einer ordnungsgemäßen Geschäftsorganisation und bestellte einen Sonderbeauftragten, der die Umsetzung
            überwacht.
          </p>
          <p>
            Dazu ordnete die BaFin 2023 an, dass die Bank zusätzliche Eigenmittel vorhält, bis die organisatorischen Mängel beseitigt sind. Ein Bußgeld über 7.500 € setzte die BaFin ebenfalls fest.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.halal.id}>{H.halal.text}</H2>
        <Fliesstext>
          <p>
            Ein Urteil fälle ich hier nicht. Wie die Bank selbst ihr Modell beschreibt, steht im Beitrag <TL to={BANK_SEITE}>{BANK_SEITE_ANKER}</TL>.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.finanzierung.id}>{H.finanzierung.text}</H2>
        <Fliesstext>
          <p>Zu den Finanzierungen gehen die Erfahrungen auseinander. Eine Kfz-Finanzierung nennt eine Rezension vom 27.03.2026 einfach und transparent.</p>
          <p>
            Andere berichten von Absagen nach Monaten und von abgelehnten Anträgen in der Probezeit (Mai bis Juli 2026, {extern(KT_QUELLEN.trustpilotEinSterne, "Trustpilot")}).
          </p>
          <p>
            Eine Rezension auf {extern(KT_QUELLEN.trustpilotEinSterne, "Trustpilot")} vom 02.01.2026 trägt den Titel „Die nehmen Zinsen“. Die Bank antwortet am 24.03.2026, sie arbeite nicht mit Zinsen im
            klassischen Sinn, sondern mit einem von Anfang an festen Finanzierungsaufschlag.
          </p>
          <p>
            Die Bank schreibt auf ihrer {extern(KT_QUELLEN.islamicBanking, "Seite zum Islamic Banking")}: „Die KT Bank AG verleiht kein Geld gegen Zins, sondern finanziert für ihre Kunden den Erwerb von
            Konsum- oder Investitionsgütern.“
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.fuerWen.id}>{H.fuerWen.text}</H2>
        <Fliesstext>
          <p>Die KT Bank passt, wenn du Geld nur lagern willst und eine islamische Bank möchtest. Dann ist sie meine Empfehlung.</p>
          <p>
            Als Zweitkonto kostet sie laut Bank 0 € im Monat.
            {KT_MINUS.pay && /^\d+$/.test(w(kt, "abhebungen")) ? ` Als Hauptkonto fehlt dir einiges: Apple Pay und Google Pay gibt es nicht, und kostenlos abheben kannst du nur ${w(kt, "abhebungen")} Mal im Monat.` : ""}
          </p>
          <p>
            Brauchst du ein Konto für dein Geschäft, schau unter <TL to={GESCHAEFT}>{ANKER_VERGLEICH[GESCHAEFT]}</TL>.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.alternativen.id}>{H.alternativen.text}</H2>
        <Fliesstext>
          <p>
            Die <NameLink datenId={NR_EINS.id} name="Norisbank" /> liegt in meinem Vergleich auf Platz {platzVon(NR_EINS.id)} von {giroAnzahl}. Das Konto kostet {istNull(geld(w(NR_EINS, "kontofuehrung"))) ? "0 €" : geld(w(NR_EINS, "kontofuehrung"))} im Monat.
            {NR_EINS_ZINS_UND_DISPO ? " Sie zahlt laut Anbieter keine Guthabenzinsen, und nach der Eröffnung wird dir kein Dispo eingeräumt." : ""}
          </p>
          <p>
            Anders als bei der KT Bank hebst du dort ohne Grenze kostenlos Bargeld ab. Du zahlst mit Apple Pay oder Google Pay, und einzahlen kannst du kostenlos an Automaten der Deutschen Bank.
          </p>
          <p>
            Auf Platz {platzVon(ALTERNATIVEN[0])} und {platzVon(ALTERNATIVEN[1])} folgen <NameLink datenId={ALTERNATIVEN[0]} /> und <NameLink datenId={ALTERNATIVEN[1]} />.
          </p>
        </Fliesstext>
        <Base44SatzAufruf frage={`Willst du alle ${giroAnzahl} Konten nebeneinander sehen?`} linkText={ANKER_GIRO} ziel={GIRO} stelle="text-mitte" />
      </section>

      {/* Block 3 (Regel 15 c): Platz 1 direkt zum Partner; danach kein Aufruf mehr. */}
      <Base44Aufruf
        form="eins"
        titel={`Platz 1 von ${giroAnzahl} Konten: ${NR_EINS.name}`}
        satz={NR_EINS_ZINS_UND_DISPO ? "Laut Anbieter ohne Guthabenzinsen, Dispo nur auf Antrag." : undefined}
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
    </Base44Seite>
  </main>
);

export { PFAD };
export default KtBankHalal;
