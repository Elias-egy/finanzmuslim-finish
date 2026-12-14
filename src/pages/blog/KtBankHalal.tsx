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
import { Base44AppBilder } from "@/components/blog/appBilderPaar";
import { ANKER_VERGLEICH } from "@/data/ankertexte";
import { KONTO_APP_BILDER } from "@/data/kontoAppBilder";
import { TITELBILD_F_JPG } from "@/data/titelbilder";
import { TOP3_ZIEL_KONTO } from "@/config/top3Ziel";
import { ANKER_GIRO, GIRO, GIRO_LOGOS, KT_ID, MATCH_ZIEL_KONTO, NR_EINS, NR_EINS_LOGO, daten, giroAnzahl, istNull, geld, nennen, noteVon, ohneHalalExtra, platzVon, w } from "./bankDaten";
import { KT_FILIALEN, KT_FILIALEN_QUELLE, OHNE_ZINS_UND_DISPO, zeilenGegen } from "./bankZeilen";
import { type QuellenEintrag, quellenVon } from "@/data/beitragQuellen";
import { GIRO_TOP3_AUFRUF, GIRO_TOP3_RECHTS, PLATZ_EINS_GRUND_GIRO } from "./aufrufEnde";
import { giroReihe } from "@/data/giroRatgeber";

/**
 * /blog/kt-bank-erfahrungen (Datei und Export heißen weiter KtBankHalal), Art Anbieter-Beitrag Erfahrungen (05-system.md 3.3), Hauptwort „kt bank erfahrungen“ (210, KD 10).
 * Halal-Seite und Erfahrungen sind eine Seite, damit sich nichts kannibalisiert. Kein Partnerlink der KT Bank (es gibt keinen): Die Aufrufe führen zur Nummer 1.
 *
 * SEO118 Runde 14 (Bau-Helfer A, 09.12.2026) nach Elias SEO118-07 (Vault raw/2026-12-09-elias-seo118-07-freigabe-feedback-fuenf-beitraege.md):
 * „Trustpilot hier wieder raus“, „Dass du 0,5 Prozentpunkte Extras gut, dass du es schreibst“, „Die App wird schlecht bewertet … aus meiner Halal-Community …
 * oft gesagt, dass man es benutzt, weil es das einzige komplette Konto ist“, „nach vielen Anfragen immer noch kein Apple Pay“, „Reicht Halal aus? … Es gibt andere,
 * die auch komplett zinsfrei nutzbar sind“, „es lohnt für Leute, die wirklich nur Geld lagern wollen … viele Muslime logischerweise auch ein Zweitkonto brauchen …
 * Platz eins ist dann Norisbank und dann erzählst du ein bisschen warum“, „ohne dass sich jetzt es mit einem anderen Blog konkurriert“.
 * Darum: Trustpilot ganz raus (Zahlen, Zitate, Finanzierungs-Abschnitt, der nur auf Trustpilot stand); Tabelle mit Note, Grundlage und Stand je Quelle, oben unsere
 * Note (`noteVon`); Platz mit und ohne Halal-Extra aus den Daten (`ohneHalalExtra`); Community-Satz ohne Zitat, nur mit Elias' Inhalt; Schwächen mit Quelle;
 * Fragen, die auf /blog/islamische-bank-deutschland Überschrift sind (Sicherheit, Alternative), hier nur als Satz mit Link. Ich-Satz „kein Konto“ raus
 * (memory sag-was-elias-hat-nie-was-nicht). Kein „laut“. Zinsen an die EZB: kein Beleg der Bank gefunden (Bericht runde14a.md, Lücke), darum nicht im Text.
 * Belege der Zahlen: Vault data/seo/seo118/r14a/belege.md.
 */

const PFAD = "/blog/kt-bank-erfahrungen";
const URL_VOLL = `${SITE}${PFAD}`;
const BANK_SEITE = "/blog/islamische-bank-deutschland";
const GESCHAEFT = "/vergleich/geschaeftskonto";
/** Linktext gleich dem Titel der Zielseite (05-system.md Regel 27). */
const BANK_SEITE_ANKER = "Islamische Bank Deutschland";
/** Tag, an dem Noten, App-Bewertungen und Seiten der Bank gelesen wurden. */
const STAND = "09.12.2026";

/** Quellen der Seite (Bank-Seiten und Finanztip am 06.12.2026, Noten, App-Bewertungen und FAQ am 09.12.2026). */
export const KT_QUELLEN = {
  appStore: "https://apps.apple.com/de/app/kt-bank-mobile-banking/id1345993618",
  googlePlay: "https://play.google.com/store/apps/details?id=de.kuveytturk.mobil&hl=de",
  finanztip: "https://www.finanztip.de/erfahrungen/kt-bank/",
  finanzfluss: "https://www.finanzfluss.de/vergleich/girokonto/kostenlos-ohne-mindesteingang/",
  bankingcheck: "https://www.bankingcheck.de/banken/kt-bank",
  islamicBanking: "https://www.kt-bank.de/ueber-uns/islamic-banking/",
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

/**
 * Zahlen aus den gelesenen Seiten (09.12.2026), fest im Text; der Test hält sie gegen den Text. App Store über die Apple-Schnittstelle (lookup id 1345993618:
 * averageUserRating 3,699, userRatingCount 219), Google Play wie angezeigt („3,0 star 652 Rezensionen“), Bankingcheck („Gesamtbewertung 3.2“, „Bewertungsanzahl 24“,
 * „Weiterempfehlung: 54 %“), Finanzfluss („13 KT GiroKonto Befriedigend (2,7)“, „14 Ergebnisse“ in „Kostenloses Girokonto ohne Mindesteingang“, „Aktualisiert am:
 * 1. Dezember 2026“), Finanztip („54% Positiv (15) 4% Neutral (1) 43% Negativ (12) Erfahrungsberichte (28)“).
 */
export const BEWERTUNGEN = {
  appStore: { note: "3,7", anzahl: "219" },
  googlePlay: { note: "3,0", anzahl: "652" },
  bankingcheck: { note: "3,2", anzahl: "24", empfehlung: "54" },
  finanzfluss: { note: "2,7", wort: "befriedigend", platz: "13", von: "14", stand: "01.12.2026" },
  finanztip: { berichte: "28", positiv: "54", negativ: "43" },
} as const;

export const TITEL = "KT Bank Erfahrungen 2026: was Kunden über Girokonto, App und Kosten sagen";
export const TITLE_TAG = "KT Bank Erfahrungen 2026: Girokonto, App und Halal";
export const META = `KT Bank Erfahrungen: Noten von Kunden und Finanzfluss, was das Girokonto kostet, wo es im Alltag hakt und ob Halal allein reicht. Mit Platz unter ${giroAnzahl} Konten.`;
const VEROEFFENTLICHT = { text: "05.12.2026", iso: "2026-12-05T09:00:00+01:00" };
const AKTUALISIERT = { text: "09.12.2026", iso: "2026-12-09T09:00:00+01:00" };
export { VEROEFFENTLICHT, AKTUALISIERT };
const RECHTSHINWEIS = `Bewertungen und Angaben der Bank wie am ${STAND} gelesen.`;
const SCHLUSS = { titel: `Keine Zinsen, kein Dispo, für jeden kostenlos: mein Platz 1 unter ${giroAnzahl} Girokonten`, knopfText: "Ich möchte starten", ziel: NR_EINS.link!, partner: true, grund: PLATZ_EINS_GRUND_GIRO };
/** Platz 2 und 3 der Girokonten (SEO118-09: „zu wenig Alternativen“), aus den Daten. */
const PLATZ_ZWEI_DREI = [giroReihe[1], giroReihe[2]];
const ZWEI_DREI_OHNE_ZINS = PLATZ_ZWEI_DREI.every((a) => a.werte.zinsfreiAbStart === "gut" && a.werte.keinDispoAbStart === "gut");
const TABELLE_KLASSE =
  "[&_tbody_th]:font-medium [&_tbody_th]:text-[hsl(var(--blog-dunkel))] dark:[&_tbody_th]:text-foreground [&_figcaption]:mt-3 [&_figcaption]:text-[16px] [&_figcaption]:leading-6 [&_figcaption]:text-[hsl(var(--blog-text))]";

const kt = daten(KT_ID);
export const KT_PLATZ = platzVon(KT_ID);
/** Unsere Note aus dem Girokonto-Vergleich mit Halal-Extra, etwa „4,2“. */
export const KT_NOTE = noteVon(KT_ID);
/** Elias SEO118-07: „schiebt das KT Bank nur vom Platz … auf Platz …“: Note und Platz ohne das Halal-Extra, aus denselben Daten gerechnet. */
export const KT_OHNE = ohneHalalExtra(KT_ID);
const EXTRA_TEXT = String(KT_OHNE.extra).replace(".", ",");
const NR_EINS_ZINS_UND_DISPO = NR_EINS.werte.zinsfreiAbStart === "gut" && NR_EINS.werte.keinDispoAbStart === "gut";
const NR_EINS_NOTE = noteVon(NR_EINS.id);
/** Normale Girokonten ohne Guthabenzinsen und ohne Dispo ab Start: alle gezählten ohne die KT Bank selbst. */
export const OHNE_ZINS_NORMAL = OHNE_ZINS_UND_DISPO - (kt.werte.zinsfreiAbStart === "gut" && kt.werte.keinDispoAbStart === "gut" ? 1 : 0);
/** Was die Daten der KT Bank als fehlend führen. */
const KT_MINUS = {
  einzahlen: /nicht möglich/.test(w(kt, "bargeldEinzahlen")),
  pay: kt.werte.applePay === false,
};
/** Tabelle „Was kostet das Girokonto?“: dieselben Zeilen wie auf der Bank-Seite, nur die KT Bank, ohne App-Bewertung (die Zahlen stehen oben). */
const KOSTEN_ZEILEN = zeilenGegen(KT_ID, KT_ID).filter((z) => z.merkmal !== "App-Bewertung (App Store)" && z.merkmal !== "Filialen" && z.merkmal !== "Platz im Vergleich");

/** Echte Bildschirmfotos aus Elias' Chrome (09.12.2026, Skill chrome-arbeit), Zuschnitt 16 : 9; kt-bank.jpg liegt seit SEO112 im Repo, die App-Bilder aus dem App Store. */
export const FOTOS: Record<"startseite" | "vorteile" | "girokonto", EintragFoto> = {
  startseite: {
    src: "/blog/islamische-bank/kt-bank.jpg",
    alt: "Startseite der KT Bank: Hallo, neues Banking. Unsere neue Mobile Banking App ist da",
    breite: 1438,
    hoehe: 818,
  },
  vorteile: {
    src: "/blog/kt-bank/kt-bank-girokonto-vorteile.jpg",
    alt: "GiroKonto-Seite der KT Bank: Kostenlos bedeutet bei uns kostenlos, keine Gebühren, keine Zinsen, kein Dispositionskredit, dazu kein Mindestgeldeingang",
    breite: 1456,
    hoehe: 819,
  },
  girokonto: {
    src: "/blog/kt-bank/kt-bank-girokonto.jpg",
    alt: "GiroKonto-Seite der KT Bank: Ihr Konto für jeden Tag. Einfach digital eröffnet",
    breite: 1456,
    hoehe: 820,
  },
};
const KT_APP_BILDER = KONTO_APP_BILDER["kt-bank"] ?? [];

/** Quellen unten: das Register in beitragQuellen.ts ohne Trustpilot (Elias SEO118-07), dazu die Quellen dieser Runde, sofern das Register sie noch nicht führt. */
const REGISTER = quellenVon("kt-bank-erfahrungen").filter((q) => !/trustpilot/i.test(`${q.url ?? ""} ${q.quelle}`));
const QUELLEN_LISTE: QuellenEintrag[] = REGISTER;

export const H = {
  kurz: { id: "kurz-gesagt", text: "Kurz gesagt" },
  kunden: { id: "was-sagen-kunden", text: "Was sagen Kunden über die KT Bank?" },
  lob: { id: "was-kunden-loben", text: "Was Kunden loben" },
  kritik: { id: "was-kunden-kritisieren", text: "Was Kunden kritisieren" },
  app: { id: "wie-gut-ist-die-app", text: "Wie gut ist die KT Bank App?" },
  kosten: { id: "was-kostet-das-girokonto", text: "Was kostet das Girokonto der KT Bank?" },
  eroeffnen: { id: "konto-eroeffnen", text: "Wie eröffne ich ein Girokonto bei der KT Bank?" },
  kuveyt: { id: "wer-steht-hinter-der-kt-bank", text: "Wer steht hinter der KT Bank?" },
  bafin: { id: "bafin-meldungen", text: "Was hat die BaFin zur KT Bank veröffentlicht?" },
  halal: { id: "ist-die-kt-bank-halal", text: "Ist die KT Bank halal?" },
  reicht: { id: "reicht-halal", text: "Reicht es, dass die KT Bank islamisch ist?" },
  alltag: { id: "schwaechen-im-alltag", text: "Wo hakt es im Alltag?" },
  fuerWen: { id: "fuer-wen-lohnt-sich-die-kt-bank", text: "Für wen lohnt sich die KT Bank?" },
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
  { id: H.kuveyt.id, titel: H.kuveyt.text },
  { id: H.bafin.id, titel: H.bafin.text },
  { id: H.halal.id, titel: H.halal.text },
  { id: H.reicht.id, titel: H.reicht.text },
  { id: H.alltag.id, titel: H.alltag.text, tief: true },
  { id: H.fuerWen.id, titel: H.fuerWen.text },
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
    frage: "Ist die KT Bank seriös?",
    antwort: [
      <>
        Ja. Die KT Bank AG sitzt in Frankfurt am Main und hat seit 2015 eine Vollbanklizenz der BaFin, so berichtete {extern(KT_QUELLEN.verivox, "Verivox")} am 31.03.2015.
      </>,
      "Aufsicht führen die BaFin und die Europäische Zentralbank.",
      <>
        Guthaben auf dem GiroKonto ({extern(KT_QUELLEN.informationsbogen, "Informationsbogen")}) und im {extern(KT_QUELLEN.festgeld, "FestgeldKonto")} sind bis 100.000 € über die Entschädigungseinrichtung deutscher Banken
        gesichert. Das {extern(KT_QUELLEN.beteiligungskonto, "BeteiligungsKonto")} ist nicht gesetzlich gesichert.
      </>,
      <>
        Was die BaFin zur Bank veröffentlicht hat, steht oben unter „{H.bafin.text}“.
      </>,
    ],
  },
  {
    frage: "Welche Note hat die KT Bank?",
    antwort: [
      `In meinem Girokonto-Vergleich hat die KT Bank die Note ${KT_NOTE} und Platz ${KT_PLATZ} von ${giroAnzahl}, mit ${EXTRA_TEXT} Punkten Halal-Extra.`,
      <>
        {extern(KT_QUELLEN.finanzfluss, "Finanzfluss")} gibt ihr {BEWERTUNGEN.finanzfluss.note} ({BEWERTUNGEN.finanzfluss.wort}), {extern(KT_QUELLEN.bankingcheck, "Bankingcheck")} {BEWERTUNGEN.bankingcheck.note} von 5
        (Stand {STAND}).
      </>,
    ],
  },
  {
    frage: "Hat die KT Bank Filialen?",
    antwort: [
      <>
        Ja. Die {extern(KT_FILIALEN_QUELLE, "Filial-Seite der Bank")} nennt Filialen in {nennen([...KT_FILIALEN])}.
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
      <>
        Als Plastikkarte kostet sie 30 € im Jahr, die virtuelle Karte nichts. So steht es im {extern(KT_QUELLEN.plv, "Preis- und Leistungsverzeichnis")}.
      </>,
    ],
  },
  {
    frage: "Hat die KT Bank Apple Pay?",
    antwort: KT_MINUS.pay
      ? ["Nein. Die KT Bank hat weder Apple Pay noch Google Pay.", "Mit der Plastikkarte zahlst du an der Kasse kontaktlos."]
      : "Ja.",
  },
  {
    frage: "Kann ich die KT Bank als Zweitkonto behalten?",
    antwort: [
      <>
        Ja. In ihren {extern(KT_QUELLEN.faqGirokonto, "Fragen zum GiroKonto")} schreibt die KT Bank, dass du ihr Konto kostenfrei und ohne Mindestgeldeingang als Zweitkonto führen kannst.
      </>,
    ],
  },
  {
    frage: "Hat die KT Bank ein Festgeld?",
    antwort: [
      <>
        Ja. Das {extern(KT_QUELLEN.festgeld, "FestgeldKonto")} gibt es ab 1.000 € mit Laufzeiten von 3 bis 60 Monaten.
      </>,
      "Die Konditionen stehen im Festgeldrechner der Bank und hängen von der Laufzeit ab.",
    ],
  },
  {
    frage: "Hat die KT Bank ein Goldkonto?",
    antwort: [
      <>
        Ja. Mit dem {extern(KT_QUELLEN.goldkonto, "GoldKonto")} kaufst du digital physisches Gold, schon ab 1 €. Eine Lieferung ist ab 10 g möglich.
      </>,
      "Aufbewahrung, Kontoführung und Transaktionen kosten nichts. Bei einer Lieferung trägst du die Lieferkosten. Verwahrt wird das Gold in Hochsicherheitstresoren in Deutschland.",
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
      rechts={<Base44AufrufRechts {...GIRO_TOP3_RECHTS} />}
      schluss={<Base44Schluss {...SCHLUSS} anbieter={NR_EINS.name} logo={NR_EINS_LOGO} />}
      fuss={<p className="max-w-[760px] text-[13px] leading-relaxed text-muted-foreground">{RECHTSHINWEIS}</p>}
    >
      {/* Hook zuerst, dann die Antwort (Elias SEO118-09: „ist der erste Satz auch KT Bank Erfahrung Doppelpunkt? Ich dachte, der erste Satz sollte immer eine Hook sein“). */}
      <Fliesstext>
        <p data-hook="">
          Viele Muslime glauben, ihr Girokonto müsse bei der KT Bank sein, weil sie sich als einzige Bank in Deutschland islamisch nennt. Hier siehst du, was Kunden über sie sagen und welche Girokonten
          im Alltag besser passen.
        </p>
        <p data-antwort-zuerst="">
          In meinem Vergleich von {giroAnzahl} Girokonten für Muslime hat die KT Bank die Note {KT_NOTE} und Platz {KT_PLATZ}. Allgemein bewertet gibt ihr {extern(KT_QUELLEN.finanzfluss, "Finanzfluss")}{" "}
          {BEWERTUNGEN.finanzfluss.note}, die App hat im {extern(KT_QUELLEN.appStore, "App Store")} {BEWERTUNGEN.appStore.note} von 5 Sternen (Stand {STAND}). Zinsen aufs Guthaben zahlt sie nicht.
        </p>
      </Fliesstext>

      <section>
        <H2 id={H.kurz.id}>{H.kurz.text}</H2>
        <Fliesstext>
          <ul>
            <li>
              <strong>Note:</strong> {KT_NOTE} in meinem Vergleich, Platz {KT_PLATZ} von {giroAnzahl}. Ohne die {EXTRA_TEXT} Punkte Halal-Extra wäre es Platz {KT_OHNE.platz}.
            </li>
            <li>
              <strong>Kosten:</strong> Das Girokonto kostet 0 € im Monat, die Plastikkarte 30 € im Jahr.
            </li>
            <li>
              <strong>Lob:</strong> Kunden loben die Beratung und das kostenlose Konto.
            </li>
            <li>
              <strong>Kritik:</strong> Die App und die Erreichbarkeit schneiden schwach ab. Apple Pay fehlt.
            </li>
            <li>
              <strong>Für wen:</strong> Zum Geld lagern bei einer islamischen Bank, gern als Zweitkonto neben einem Konto für den Alltag.
            </li>
          </ul>
          <p>
            Alle {giroAnzahl} Konten nebeneinander siehst du unter <TL to={GIRO}>{ANKER_GIRO}</TL>.
          </p>
        </Fliesstext>
      </section>


      <section>
        <H2 id={H.kunden.id}>{H.kunden.text}</H2>
        <Fliesstext>
          <p>
            Kunden bewerten die KT Bank eher mittelmäßig. Die Tabelle zeigt je Quelle die Note, worauf sie beruht und wann ich sie gelesen habe.
          </p>
        </Fliesstext>
        <div className={TABELLE_KLASSE}>
          <RuhigeTabelle
            merkmalTitel="Quelle"
            kompakt
            beschriftung="Noten der KT Bank nach Quelle: Note, Grundlage und Stand"
            spalten={["Note", "Grundlage", "Stand"]}
            zeilen={[
              {
                schluessel: "finanzmuslim",
                merkmal: <TL to={GIRO}>finanzmuslim</TL>,
                werte: [`${KT_NOTE} von 5`, `Platz ${KT_PLATZ} von ${giroAnzahl} Girokonten, mit ${EXTRA_TEXT} Punkten Halal-Extra`, STAND],
              },
              {
                schluessel: "finanzfluss",
                merkmal: extern(KT_QUELLEN.finanzfluss, "Finanzfluss"),
                werte: [
                  `${BEWERTUNGEN.finanzfluss.note} von 5, ${BEWERTUNGEN.finanzfluss.wort}`,
                  `Platz ${BEWERTUNGEN.finanzfluss.platz} von ${BEWERTUNGEN.finanzfluss.von} Produkten ohne Mindestgeldeingang`,
                  BEWERTUNGEN.finanzfluss.stand,
                ],
              },
              {
                schluessel: "bankingcheck",
                merkmal: extern(KT_QUELLEN.bankingcheck, "Bankingcheck"),
                werte: [`${BEWERTUNGEN.bankingcheck.note} von 5`, `${BEWERTUNGEN.bankingcheck.anzahl} Kundenbewertungen, ${BEWERTUNGEN.bankingcheck.empfehlung} % empfehlen weiter`, STAND],
              },
              {
                schluessel: "app-store",
                merkmal: extern(KT_QUELLEN.appStore, "App Store"),
                werte: [`${BEWERTUNGEN.appStore.note} von 5`, `${BEWERTUNGEN.appStore.anzahl} Bewertungen der App`, STAND],
              },
              {
                schluessel: "google-play",
                merkmal: extern(KT_QUELLEN.googlePlay, "Google Play"),
                werte: [`${BEWERTUNGEN.googlePlay.note} von 5`, `${BEWERTUNGEN.googlePlay.anzahl} Rezensionen der App`, STAND],
              },
            ]}
            quelle="Die Note von finanzmuslim kommt aus meinem Girokonto-Vergleich. Die anderen Noten stehen so auf den verlinkten Seiten."
          />
        </div>
        <Fliesstext>
          <p>
            Bei {extern(KT_QUELLEN.finanztip, "Finanztip")} sind {BEWERTUNGEN.finanztip.positiv} % der {BEWERTUNGEN.finanztip.berichte} Kundenberichte positiv und {BEWERTUNGEN.finanztip.negativ} % negativ.
            Eine Gesamtnote gibt Finanztip nicht, darum steht es nicht in der Tabelle.
          </p>
          {/* Elias SEO118-07 (Nachsatz): „bei uns auch in der Community oft schlechtes Feedback … du musst auch nicht zitieren“; Inhalt nur, was er nennt: App schlecht bewertet,
              man nutzt sie, weil sie die einzige islamische Bank ist. Maßvoll, ohne Zitat und ohne Kraftwort. */}
          <p>
            Auch in der finanzmuslim-Community bekommen wir zur KT Bank oft dasselbe Feedback: Die App und der Service kommen schlecht weg. Viele nutzen sie trotzdem, weil sie die einzige islamische Bank in
            Deutschland ist.
          </p>
        </Fliesstext>

        <H3 id={H.lob.id}>{H.lob.text}</H3>
        <Fliesstext>
          <p>
            Am häufigsten loben Kunden die Beratung. Bei {extern(KT_QUELLEN.finanztip, "Finanztip")} schreibt ein Kunde am 04.07.2025: „Die Mitarbeiter sind sehr engagiert und arbeiten professionell.“
          </p>
          <p>
            Gelobt wird auch das kostenlose Konto. Im {extern(KT_QUELLEN.appStore, "App Store")} schreibt ein Kunde am 23.11.2026, Überweisungen und Goldkonto seien kostenfrei.
          </p>
          <p>Ein Kunde lobt am 15.04.2026, dass die Bank seine Werte vertritt. Für viele Muslime ist genau das der Grund, ein Konto dort zu eröffnen.</p>
        </Fliesstext>

        <H3 id={H.kritik.id}>{H.kritik.text}</H3>
        <Fliesstext>
          <p>
            Am häufigsten ist die Klage über den Service. Bei {extern(KT_QUELLEN.finanztip, "Finanztip")} schreibt ein Kunde am 28.10.2026: „Arbeiten und wichtige Erledigungen bleiben wochenlang liegen.“
          </p>
          <p>
            Im {extern(KT_QUELLEN.appStore, "App Store")} nennen Kunden am 14.01.2025 und am 27.03.2026 einen Kundenservice, den man mehrmals anrufen oder anschreiben muss.
          </p>
          <p>
            Zur Kontoeröffnung schreibt ein Kunde bei Finanztip am 12.10.2020: „Ich habe 3 Wochen alles versucht ein Girokonto zu eröffnen.“ Im App Store berichtet ein Kunde am 29.08.2025 von
            einem Fehler bei der SMS-Bestätigung.
          </p>
          <p>Fehlendes Apple Pay ist ein Dauerthema. Ein Bericht bei Finanztip vom 08.07.2024 nennt es als Erstes, im App Store kommt es 2026 mehrfach.</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.app.id}>{H.app.text}</H2>
        <Base44Foto foto={FOTOS.startseite} />
        <Fliesstext>
          <p>
            Eher schwach. Im {extern(KT_QUELLEN.appStore, "App Store")} hat die App „KT Bank Mobile Banking“ {BEWERTUNGEN.appStore.note} von 5 Sternen aus {BEWERTUNGEN.appStore.anzahl} Bewertungen, bei{" "}
            {extern(KT_QUELLEN.googlePlay, "Google Play")} {BEWERTUNGEN.googlePlay.note} aus {BEWERTUNGEN.googlePlay.anzahl} Rezensionen (Stand {STAND}).
          </p>
          <p>
            Am 26.10.2026 kam eine neue App heraus. Auf ihrer {extern(KT_QUELLEN.girokonto, "GiroKonto-Seite")} wirbt die Bank damit, dass du Daueraufträge verwaltest und Devisen und Gold kaufst.
          </p>
          <p>
            Viele finden das neue Design besser. Im {extern(KT_QUELLEN.appStore, "App Store")} schreibt ein Kunde am 27.10.2026: „Die neue App ist super! Sieht sehr schick aus und einfach zu bedienen!“
          </p>
          <p>
            Andere berichten von Problemen. Am 02.11.2026 schreibt ein Kunde: „Seit dem letzten Update hängt die App sehr häufig.“ Am 03.11.2026 und 30.11.2026 lässt sich die App bei Kunden gar nicht öffnen.
          </p>
          <p>Am 28.10.2026 vermisst ein Kunde, dass die App den Namen des Empfängers bei einer Überweisung vorschlägt. So sieht die App im App Store aus:</p>
        </Fliesstext>
        {KT_APP_BILDER.length > 0 && <Base44AppBilder bilder={KT_APP_BILDER} />}
      </section>

      <section>
        <H2 id={H.kosten.id}>{H.kosten.text}</H2>
        <Fliesstext>
          <p>
            Das {extern(KT_QUELLEN.girokonto, "GiroKonto")} kostet 0 € im Monat. Einen Dispo gibt es nicht. Die Bank schreibt: „Kostenlos bedeutet bei uns kostenlos“.
          </p>
        </Fliesstext>
        <Base44Foto foto={FOTOS.vorteile} />
        <div className={TABELLE_KLASSE}>
          <RuhigeTabelle
            merkmalTitel="Merkmal"
            kompakt
            beschriftung="Das Girokonto der KT Bank: Kontoführung, Zinsen, Dispo, Karten, Apple Pay und Bargeld"
            spalten={["KT Bank"]}
            zeilen={KOSTEN_ZEILEN.map((z) => ({ schluessel: z.merkmal, merkmal: z.merkmal, werte: [z.werte[0]] }))}
            quelle={`Angaben der Bank aus meinem Girokonto-Vergleich, Stand ${STAND}.`}
          />
        </div>
        <Fliesstext>
          <p>
            Die Mastercard kostet 30 € im Jahr, so steht es im {extern(KT_QUELLEN.plv, "Preis- und Leistungsverzeichnis")} der Bank. Das sind 2,50 € im Monat. Die virtuelle Karte kostet nichts. Beim
            Einsatz in einer Fremdwährung kostet das 1,50 %.
          </p>
          <p>
            Drei Bargeldauszahlungen im Monat in Euro sind kostenfrei, jede weitere kostet 3,00 €. An mehr als 2.500 Euronet-Automaten in Deutschland hebst du mit der Karte kostenfrei ab.
          </p>
          <p>
            {KT_MINUS.einzahlen ? "Bargeld einzahlen geht nicht. Geld kommt nur per Überweisung von einem anderen Konto auf dein KT-Konto." : ""} Überweisungen im Online-Banking kosten nichts, in der Filiale
            sind es 1,50 €.
          </p>
        </Fliesstext>
      </section>

      <Base44Aufruf erster form="match" art="konto" titel={selbsttestTitel("konto", giroAnzahl)} knopfText={SELBSTTEST_TEXT} ziel={MATCH_ZIEL_KONTO} stelle="text-kurz" />

      <section>
        <H2 id={H.eroeffnen.id}>{H.eroeffnen.text}</H2>
        <Base44Foto foto={FOTOS.girokonto} />
        <Fliesstext>
          <p>Das GiroKonto eröffnest du komplett online, in rund 10 Minuten.</p>
          <p>Du bestätigst dich per Video-Ident mit Personalausweis oder Reisepass, oder per Konto-Ident über das Online-Banking deines bisherigen Kontos.</p>
          <p>Zur Eröffnung reicht ein Geldeingang von nur 1 €. Einen Mindestgeldeingang im Monat gibt es nicht.</p>
          <p>Mit dem kostenlosen Kontowechselservice informiert die Bank deine Zahlungspartner über die neue Bankverbindung.</p>
          <p>Neben Euro führt die Bank das Konto auf Wunsch in anderen Währungen, etwa in US-Dollar oder Türkischer Lira.</p>
          <p>Wie lange es insgesamt bis zum fertigen Konto dauert, nennt die Bank nicht. Was Kunden erlebt haben, steht oben unter „Was Kunden kritisieren“.</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.kuveyt.id}>{H.kuveyt.text}</H2>
        <Fliesstext>
          <p>
            Die KT Bank AG ist ein Unternehmen der Kuveyt Türk Beteiligungsbank A.Ş. ({extern(KT_QUELLEN.ueberUns, "Über uns")}). Deren Hauptgesellschafter ist mit über 58 Prozent das Kuwait
            Finance House.
          </p>
          <p>
            Auf ihrer {extern(KT_QUELLEN.islamicBanking, "Seite zum Islamic Banking")} nennt die Bank das Kuwait Finance House ihre Muttergesellschaft, seit 1977 am Markt. Der Sitz der KT Bank ist in Frankfurt
            am Main, am Platz der Einheit 2.
          </p>
          {/* Kein eigenes H2 zur Sicherheit: „Ist die KT Bank sicher?“ ist Überschrift auf /blog/islamische-bank-deutschland (Elias SEO118-07, kein Kannibalisieren). */}
          <p>
            Dein Geld auf dem GiroKonto ist bis 100.000 € gesichert, das BeteiligungsKonto nicht. Wie sicher die Bank ist, steht im Beitrag <TL to={BANK_SEITE}>{BANK_SEITE_ANKER}</TL>.
          </p>
        </Fliesstext>
      </section>

      {/* Abschnitt zur BaFin: nur Sachangaben der drei BaFin-Meldungen mit Link und Datum, keine Wertung. */}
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
          <p>Das größere Bußgeld betrifft die Jahre 2024 und 2025: Die Bank habe Geschäftsbeziehungen nicht kontinuierlich überwacht und Geldwäscheverdachtsmeldungen verspätet abgegeben.</p>
          <p>Die beiden Bußgeldbescheide sind seit dem 22.05.2026 und dem 04.09.2026 rechtskräftig, der Bescheid mit den Maßnahmen seit dem 14.10.2026.</p>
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
            Die KT Bank arbeitet nach eigener Angabe islamkonform. Auf ihrer {extern(KT_QUELLEN.islamicBanking, "Seite zum Islamic Banking")} schreibt sie: „Die KT Bank AG verleiht kein Geld gegen Zins,
            sondern finanziert für ihre Kunden den Erwerb von Konsum- oder Investitionsgütern.“
          </p>
          <p>
            Wie die Bank ihr Modell beschreibt und was Gelehrte dazu sagen, steht im Beitrag <TL to={BANK_SEITE}>{BANK_SEITE_ANKER}</TL>.
          </p>
        </Fliesstext>
      </section>

      {/*
        Elias SEO118-07: „Reicht Halal aus? … Es gibt andere, die auch komplett zinsfrei nutzbar sind … ich habe den Halal-Punkt trotzdem einbezogen mit 0,5. Dennoch …
        schiebt das KT Bank nur vom Platz … auf Platz … es lohnt für Leute, die wirklich nur Geld lagern wollen … viele Muslime logischerweise auch ein Zweitkonto brauchen …
        Platz eins ist dann Norisbank und dann erzählst du ein bisschen warum“. Plätze und Noten aus den Daten (KT_PLATZ, KT_OHNE, OHNE_ZINS_NORMAL), nie abgetippt.
      */}
      <section>
        <H2 id={H.reicht.id}>{H.reicht.text}</H2>
        <Fliesstext>
          {/* Elias SEO118-09: „muss ich benutzen als Muslim? … in meinem Vergleich extra für Muslime ist es trotzdem unten“. Die Frage selbst ist Überschrift auf /blog/islamische-bank-deutschland (kein Kannibalisieren), hier steht nur die Logik. */}
          <p>
            Für ein Konto zum Geld lagern ja. Musst du als Muslim zur KT Bank? Gelehrte sagen, dass sich ein Girokonto bei einer normalen Bank schwer als haram bezeichnen lässt, vor allem, solange es
            keine echte Alternative gibt.
          </p>
          <p>Wichtig ist nach ihnen, dass du keine Zinsen bekommst und keinen Dispo nutzt.</p>
          <p>Zum Geld lagern ist die KT Bank gut. Für den Alltag ist sie für viele Muslime nicht nutzbar, denn da zählen auch Karte, Bargeld und App.</p>
          <p>
            Ohne Zinsen nutzen kannst du auch normale Girokonten. Bei {OHNE_ZINS_NORMAL} der {giroAnzahl} Girokonten in meinem Vergleich gibt es keine Guthabenzinsen und ab Start keinen Dispo.
          </p>
          <p>
            Die KT Bank bekommt bei mir trotzdem {EXTRA_TEXT} Punkte Halal-Extra, weil sie als einzige Bank im Vergleich Islamic Banking anbietet. Damit hat sie die Note {KT_NOTE} und Platz {KT_PLATZ} von{" "}
            {giroAnzahl}.
          </p>
          <p>
            Ohne das Extra hätte sie die Note {KT_OHNE.note} und läge auf Platz {KT_OHNE.platz}. Der Punkt schiebt sie also {KT_OHNE.platz - KT_PLATZ} Plätze nach vorn, in meinem Vergleich für Muslime
            steht sie trotzdem weiter unten.
          </p>
        </Fliesstext>
        <H3 id={H.alltag.id}>{H.alltag.text}</H3>
        <Fliesstext>
          <p>
            <strong>Kein Apple Pay:</strong> Die KT Bank hat weder Apple Pay noch Google Pay. Im {extern(KT_QUELLEN.appStore, "App Store")} schreibt ein Kunde am 30.05.2026: „Von Anfang an wird mir
            versprochen, dass Apple Pay ‚bald verfügbar‘ sein wird.“
          </p>
          <p>
            <strong>Kein Bargeld einzahlen:</strong> In ihren {extern(KT_QUELLEN.faqGirokonto, "Fragen zum GiroKonto")} schreibt die Bank, dass du Geld zurzeit ausschließlich per Überweisung von einem
            anderen Konto einzahlen kannst.
          </p>
          <p>
            <strong>Wenig freies Abheben:</strong> Kostenlos abheben kannst du mit der Mastercard {w(kt, "abhebungen")} Mal im Monat, an Euronet-Automaten öfter.
          </p>
          <p>
            <strong>Die App:</strong> {BEWERTUNGEN.appStore.note} im App Store und {BEWERTUNGEN.googlePlay.note} bei Google Play. Seit dem Update im Oktober 2026 melden Kunden, dass sie hängt.
          </p>
        </Fliesstext>
        <Fliesstext>
          <p>
            Deswegen habe ich {giroAnzahl} Girokonten für Muslime verglichen: Welche sind ohne Zinsen im Alltag gut nutzbar, mit Apple Pay, Bargeld und einer App, die läuft?
          </p>
        </Fliesstext>
        <Base44Aufruf {...GIRO_TOP3_AUFRUF} stelle="text-mitte" />
      </section>

      <section>
        <H2 id={H.fuerWen.id}>{H.fuerWen.text}</H2>
        <Fliesstext>
          <p>Die KT Bank lohnt sich, wenn du Geld nur lagern willst und eine islamische Bank möchtest. Dann ist sie meine Empfehlung.</p>
          <p>
            Viele Muslime brauchen für den Alltag trotzdem ein zweites Girokonto, etwa zum Bezahlen mit dem Handy und zum Bargeld einzahlen. Die KT Bank kannst du dafür kostenfrei als Zweitkonto
            behalten.
          </p>
          <p>
            Mein Platz 1 für den Alltag ist die <NameLink datenId={NR_EINS.id} name="Norisbank" />, mit der Note {NR_EINS_NOTE}. Das Konto kostet{" "}
            {istNull(geld(w(NR_EINS, "kontofuehrung"))) ? "0 €" : geld(w(NR_EINS, "kontofuehrung"))} im Monat.
            {NR_EINS_ZINS_UND_DISPO ? " Sie zahlt keine Guthabenzinsen, und nach der Eröffnung wird dir kein Dispo eingeräumt." : ""}
          </p>
          {ZWEI_DREI_OHNE_ZINS && (
            <p>
              Auf Platz 2 und 3 folgen <NameLink datenId={PLATZ_ZWEI_DREI[0].id} /> und <NameLink datenId={PLATZ_ZWEI_DREI[1].id} />. Auch dort bekommst du keine Guthabenzinsen und ab Start keinen
              Dispo.
            </p>
          )}
          <p>
            Anders als bei der KT Bank hebst du dort ohne Grenze kostenlos Bargeld ab. Du zahlst mit Apple Pay oder Google Pay, und einzahlen kannst du kostenlos an Automaten der Deutschen Bank.
          </p>
          <p>
            Welche normalen Girokonten sonst als Alternative zur KT Bank passen, steht im Beitrag <TL to={BANK_SEITE}>{BANK_SEITE_ANKER}</TL>. Brauchst du ein Konto für dein Geschäft, schau unter{" "}
            <TL to={GESCHAEFT}>{ANKER_VERGLEICH[GESCHAEFT]}</TL>.
          </p>
        </Fliesstext>
        <Base44SatzAufruf frage={`Willst du alle ${giroAnzahl} Konten nebeneinander sehen?`} linkText={ANKER_GIRO} ziel={GIRO} stelle="text-mitte" />
      </section>

      {/* Block 3 (Regel 15 c): Platz 1 direkt zum Partner; danach kein Aufruf mehr. */}
      <Base44Aufruf
        form="eins"
        titel={`Platz 1 von ${giroAnzahl} Konten: ${NR_EINS.name}`}
        satz={NR_EINS_ZINS_UND_DISPO ? "Ohne Guthabenzinsen und ohne Dispo ab Start." : undefined}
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

export { PFAD };
export default KtBankHalal;
