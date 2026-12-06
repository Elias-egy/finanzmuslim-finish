import type { ReactNode } from "react";
import Seo from "@/components/Seo";
import { BIO, INSTAGRAM, LINKEDIN_FIRMA, PROFILE, SITE, TL, YOUTUBE } from "@/components/blog/bausteine";
import { Fliesstext, FragenOffen, H2, H3, RuhigeTabelle, brotkrumenSchema, faqSchema, type Frage } from "@/components/blog/bausteine2";
import {
  Base44Aufruf,
  Base44AufrufRechts,
  Base44Eintrag,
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
import { ANKER_VERGLEICH } from "@/data/ankertexte";
import { TITELBILD_F_JPG } from "@/data/titelbilder";
import { zinsHinweis } from "@/data/zinsHinweise";
import { fotoDa } from "@/lib/blogFotos";
import { TOP3_ZIEL_KONTO } from "@/config/top3Ziel";
import { TITEL as TITEL_GIRO_OHNE_ZINSEN } from "@/pages/wissen/GirokontoOhneZinsen";
import {
  ANKER_GIRO,
  GIRO,
  GIRO_LOGOS,
  KT_EINZIGE_QUELLE,
  KT_ID,
  MATCH_ZIEL_KONTO,
  NR_EINS,
  NR_EINS_LOGO,
  daten,
  geld,
  giroAnzahl,
  giroReihe,
  istNull,
  kontoGratis,
  nennen,
  platzVon,
  w,
} from "./bankDaten";
import { KT_FILIALEN, KT_FILIALEN_QUELLE, OHNE_ZINS_UND_DISPO, karteMitPreis, zeilenGegen } from "./bankZeilen";

/**
 * /blog/islamische-bank-deutschland, umgebaut am 06.12.2026 (SEO107 Nacht, Bau-Helfer G1) nach Bauzettel 1 (data/seo/nacht-2026-12-06/06-bauzettel-bank-und-kt.md)
 * und Elias' Wortlaut vom 06.12. (raw/2026-12-06-elias-seo107-01-feedback-intern-kt-bank-struktur-alle-beitraege-nacht-durcharbeiten.md Z. 8).
 *
 * Art: Erklärer (05-system.md 3.4). Denkordnung des Lesers wie Elias sie vorgibt: Gibt es die eine islamische Bank, was macht sie islamisch, viele normale Konten
 * sind laut Anbieter ohne Guthabenzinsen nutzbar, wo liegt die KT Bank im Vergleich, muss ich sie nehmen, für wen passt sie, welches Konto für den Alltag.
 * Hauptwort „islamische bank deutschland“ (260 im Monat, KD 36, Bauliste Z01). Nur die KT Bank heißt „islamische Bank“ (Elias SEO100-06; Regelbuch seo-und-blog Nie).
 * Keine Liste „Beste islamische Bank“, keine sieben Einträge mehr: Die Norisbank steht als Platz 1 für den Alltag, die anderen Konten stehen im Girokonto-Vergleich.
 * Der Abschnitt „Muss ich als Muslim zur KT Bank?“ steht in Elias' Ich-Form ohne Urteil, ohne Pflicht und ohne Gelehrte (Elias Z. 8).
 * Jede Zahl kommt aus den Daten des Girokonto-Vergleichs (bankDaten.ts, bankZeilen.ts), die Seite der KT Bank trägt die Selbstaussagen mit Link.
 */

const PFAD = "/blog/islamische-bank-deutschland";
const URL_VOLL = `${SITE}${PFAD}`;
/** Seite der Bank, auf der sie sich „erste Bank in Deutschland“ nach islamischem Bankwesen nennt und ihr Prinzip beschreibt (gelesen 05.12.2026, am 06.12.2026 erneut). */
export const KT_QUELLE = "https://www.kt-bank.de/ueber-uns/islamic-banking/";
/** Seite des Ethikrats der KT Bank (gelesen 06.12.2026): „Das überprüft und überwacht der Ethikrat, welcher sich an den international anerkannten AAOIFI-Standards orientiert.“ */
export const KT_ETHIKRAT_QUELLE = "https://www.kt-bank.de/ueber-uns/ethikrat/";
/** Deutsche Bundesbank, Monatsbericht April 2019, „Zinsweitergabe im Niedrigzinsumfeld“, S. 48 (Abruf 06.12.2026). */
export const BUNDESBANK_QUELLE = "https://www.bundesbank.de/resource/blob/794132/adf33ddb2ee5562b097d1725637f213d/mL/2019-04-niedrigzinsumfeld-data.pdf";
/** Die Seite zur KT Bank, nach dem Umzug der Adresse durch die Hauptsitzung (Auftrag G1, 06.12.2026). */
export const KT_SEITE = "/blog/kt-bank-erfahrungen";
/** Linktext gleich dem Titel der Zielseite (05-system.md Regel 27); der Seitentitel wechselt nur, wenn die Hauptsitzung ihn ändert. */
export const KT_SEITE_ANKER = "KT Bank Erfahrungen";
const GESCHAEFT = "/vergleich/geschaeftskonto";
const KT_PLATZ = platzVon(KT_ID);

const NR_EINS_ZINS_UND_DISPO = NR_EINS.werte.zinsfreiAbStart === "gut" && NR_EINS.werte.keinDispoAbStart === "gut";
const SCHLUSS = {
  titel: "Ein Bankkonto, laut Anbieter ohne Guthabenzinsen und ohne eingeräumten Dispo",
  knopfText: "Ich möchte starten",
  ziel: NR_EINS.link!,
  partner: true,
};
const TABELLE_KLASSE =
  "[&_tbody_th]:font-extrabold [&_tbody_th]:text-[hsl(var(--blog-dunkel))] dark:[&_tbody_th]:text-foreground [&_figcaption]:mt-3 [&_figcaption]:text-[16px] [&_figcaption]:leading-6 [&_figcaption]:text-[hsl(var(--blog-text))]";
const foto = (src: string, alt: string, breite: number, hoehe: number): EintragFoto | null => (fotoDa(src) ? { src, alt, breite, hoehe } : null);
const NORIS_FOTO = foto("/blog/islamische-bank/norisbank-ohne-zins.jpg", "Bildschirmfoto der Seite der Norisbank mit den Bankkonten im Überblick", 1456, 827);

/** Aussagen, die fest im Text stehen und nur gelten, solange die Daten sie tragen (Test islamischeBankDeutschland.test.tsx). */
export const DATEN_AUSSAGEN = {
  /** KT Bank: keine Guthabenzinsen und kein Dispo ab Start laut den Daten (Quelle je Konto in `quellen`) */
  ktOhneZinsUndDispo: daten(KT_ID).werte.zinsfreiAbStart === "gut" && daten(KT_ID).werte.keinDispoAbStart === "gut",
  /** Die Nr. 1 ist die Norisbank, ohne Zinsen und ohne Dispo ab Start, mit Partnerlink */
  nrEinsNoris: NR_EINS.id === "norisbank-top-girokonto" && NR_EINS_ZINS_UND_DISPO && Boolean(NR_EINS.link),
  /** Beide Konten kosten 0 € im Monat */
  beideGratis: kontoGratis(KT_ID) && kontoGratis(NR_EINS.id),
  /** Die KT Bank hat kein Apple Pay, nimmt kein Bargeld an und führt keine Girocard */
  ktOhneApplePay: daten(KT_ID).werte.applePay === false,
  ktOhneEinzahlen: w(daten(KT_ID), "bargeldEinzahlen") === "nicht möglich",
  /** Die KT Bank hat laut Daten Filialen */
  ktFilialen: (daten(KT_ID).werte as Record<string, unknown>).filialen === true,
};

/* ------------------------------------------------------------------ */
/* Titel                                                               */
/* ------------------------------------------------------------------ */

/** H1 und Title nach Bauzettel 1: Hauptwort wortgleich vorn; Jahr nur in der H1 (05-system Regel 4, Muslim-Thema); keine andere Bank im Titel (Elias SEO100-06). */
export const TITEL = "Islamische Bank Deutschland 2026: Es gibt nur eine, die KT Bank";
export const TITLE_TAG = "Islamische Bank Deutschland: Es gibt nur eine, die KT Bank";
export const META = `Islamische Bank Deutschland: die KT Bank. Was sie islamisch macht, wo sie in meinem Vergleich der Girokonten liegt und welches Konto für den Alltag passt.`;
const VEROEFFENTLICHT = { text: "06.12.2026", iso: "2026-12-06T09:00:00+01:00" };
const AKTUALISIERT = { text: "06.12.2026", iso: "2026-12-06T09:00:00+01:00" };
export { VEROEFFENTLICHT, AKTUALISIERT, PFAD };
const RECHTSHINWEIS =
  "Dieser Beitrag dient zu Bildungszwecken und ist keine Bankberatung. Die Reihenfolge folgt unserem Girokonto-Vergleich. Preise und Bedingungen kann die Bank ändern, maßgeblich sind ihre Angaben.";

/** Überschriften: die KI-Fragen wörtlich (ki_fragen der Bauliste Z01; ki-fragen-kaufnah.tsv Nr. 9 und 18), die Nebenwörter als Fragen und Zwischentitel. */
export const H = {
  kurz: { id: "kurz-gesagt", text: "Kurz gesagt" },
  gibtEs: { id: "gibt-es-eine-islamische-bank", text: "Gibt es in Deutschland eine islamische Bank?" },
  muslimisch: { id: "muslimische-bank", text: "Muslimische Bank: nur für Muslime?" },
  was: { id: "was-macht-die-kt-bank-islamisch", text: "Was macht die KT Bank zur islamischen Bank?" },
  normal: { id: "normales-konto-ohne-zinsen", text: "Kann ich ein normales Konto ohne Zinsen nutzen?" },
  unterschied: { id: "was-ist-dann-der-unterschied", text: "Was ist dann der Unterschied?" },
  tabelle: { id: "kt-bank-gegen-norisbank", text: "Wie unterscheiden sich KT Bank und Norisbank?" },
  platz: { id: "kt-bank-im-vergleich", text: "Wo liegt die KT Bank im Vergleich?" },
  muss: { id: "muss-ich-zur-kt-bank", text: "Muss ich als Muslim zur KT Bank?" },
  fuerWen: { id: "fuer-wen-passt-die-kt-bank", text: "Für wen passt die KT Bank?" },
  alltag: { id: "welches-konto-fuer-den-alltag", text: "Welches Konto passt für den Alltag?" },
  noris: { id: "norisbank", text: "Norisbank" },
  fragen: { id: "haeufige-fragen", text: "Häufige Fragen" },
} as const;

const INHALT: InhaltEintrag[] = [
  { id: H.kurz.id, titel: H.kurz.text },
  { id: H.gibtEs.id, titel: H.gibtEs.text },
  { id: H.muslimisch.id, titel: H.muslimisch.text, tief: true },
  { id: H.was.id, titel: H.was.text },
  { id: H.normal.id, titel: H.normal.text, tief: true },
  { id: H.unterschied.id, titel: H.unterschied.text, tief: true },
  { id: H.tabelle.id, titel: H.tabelle.text },
  { id: H.platz.id, titel: H.platz.text },
  { id: H.muss.id, titel: H.muss.text },
  { id: H.fuerWen.id, titel: H.fuerWen.text },
  { id: H.alltag.id, titel: H.alltag.text },
  { id: H.fragen.id, titel: H.fragen.text },
];

/* ------------------------------------------------------------------ */
/* Bausteine aus den Daten                                             */
/* ------------------------------------------------------------------ */

const LINK_KLASSE = "font-semibold text-foreground hover:text-primary";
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

const kt = daten(KT_ID);
/** Platz 2 und 3 des Vergleichs (BBBank, Consorsbank), nur aus der Rangfolge der Daten. */
const ALTERNATIVEN = [giroReihe[1].id, giroReihe[2].id];
const ALTERNATIVEN_OHNE_ZINS = ALTERNATIVEN.every((id) => daten(id).werte.zinsfreiAbStart === "gut" && daten(id).werte.keinDispoAbStart === "gut");
/** Was der KT Bank im Alltag laut den Daten fehlt, in Sachsätzen (Elias Z. 8: „kein Apple Pay, nur drei Abhebungen pro Monat und Kosten“). */
const ktMinus = (() => {
  const t: string[] = [];
  if (DATEN_AUSSAGEN.ktOhneApplePay) t.push("Apple Pay und Google Pay gibt es nicht");
  if (/^\d+$/.test(w(kt, "abhebungen"))) t.push(`kostenlos abheben kannst du nur ${w(kt, "abhebungen")} Mal im Monat`);
  return t;
})();
/** Wofür ein anderes Konto besser passt: nur, was die Daten der KT Bank als fehlend führen. */
const FUER_ANDERE = (() => {
  const t: string[] = [];
  if (DATEN_AUSSAGEN.ktOhneApplePay) t.push("mit Apple Pay zahlen");
  if (!/^unbegrenzt$/i.test(w(kt, "abhebungen"))) t.push("ohne Grenze abheben");
  return t.length > 0 ? `Willst du ${nennen(t)}, passt ein anderes Konto besser.` : "";
})();
const ktKarte = karteMitPreis(KT_ID).replace(/^Mastercard /, "");
const NORIS_ZEILE = zeilenGegen(KT_ID, NR_EINS.id);

const n26 = daten("n26-standard");
const revolut = daten("revolut-standard");
const haspa = daten("hamburger-sparkasse-haspajoker");
const n26Zins = zinsHinweis("girokonto", n26) ?? "";
const revolutZins = zinsHinweis("girokonto", revolut) ?? "";
// B7 (Prüfung 10 M2): „Du musst nichts einstellen“ fällt bei der Haspa weg, die Bank nennt in derselben E-Mail die Überziehungssperre.
const haspaZins = (zinsHinweis("girokonto", haspa) ?? "").replace(/ Du musst nichts einstellen\.$/, "");

/** Die Norisbank als einziger langer Eintrag (Bauzettel 1 Abschnitt 11): Texte nur nach den Vergleichsdaten, Preis nach den Daten der Bank (KONTOPREISE). */
const NORIS_ABSAETZE: ReactNode[] = [
  <>
    Die <NameLink datenId={NR_EINS.id} name="Norisbank" /> liegt in meinem Vergleich auf Platz {platzVon(NR_EINS.id)} von {giroAnzahl}.
  </>,
  "Das Konto selbst zahlt laut Anbieter keine Zinsen, und nach der Eröffnung wird dir kein Dispo eingeräumt.",
  "Mit dem Konto legt die Bank ein Top-Zinskonto an, ein eigenes Tagesgeld. Zinsen gibt es laut Anbieter nur dort. Zahl dort nichts ein, dann bleibt es leer.",
];
const NORIS_PUNKTE = ["Girocard und Mastercard Debitkarte kosten 0 €", "Bargeld abheben ohne Grenze kostenlos", "Apple Pay oder Google Pay, im Ausland kosten Abheben und Bezahlen nichts"];

/* ------------------------------------------------------------------ */
/* Fragen                                                              */
/* ------------------------------------------------------------------ */

const FRAGEN: Frage[] = [
  {
    frage: "Welche Bank ist halal in Deutschland?",
    antwort: "Ein Halal-Urteil über einzelne Banken gebe ich nicht ab. Eine islamische Bank ist in Deutschland nur die KT Bank. Bei den anderen zeige ich dir, was der Anbieter zu Zinsen und Dispo sagt.",
  },
  {
    frage: "Ist N26 halal?",
    antwort: [
      <>
        Laut Anbieter gilt bei <NameLink datenId="n26-standard" />: {n26Zins}
      </>,
      `Einen Dispo bekommst du bei N26 nur, wenn du ihn selbst in der App beantragst. N26 liegt in meinem Vergleich auf Platz ${platzVon("n26-standard")} von ${giroAnzahl}.`,
    ],
  },
  {
    frage: "Ist Revolut halal?",
    antwort: [
      <>
        Laut Anbieter gilt bei <NameLink datenId="revolut-standard" />: {revolutZins}
      </>,
      `Einen Dispo bietet Revolut in Deutschland nicht an. Revolut liegt in meinem Vergleich auf Platz ${platzVon("revolut-standard")} von ${giroAnzahl}.`,
    ],
  },
  {
    frage: "Ist die Sparkasse islamisch?",
    antwort: [
      "Nein. Nur die KT Bank nennt sich islamische Bank.",
      `In meinem Vergleich steht die Hamburger Sparkasse. Beim HaspaJoker gilt laut Bank: ${haspaZins} Bei deiner Sparkasse kann es anders sein, frag dort nach Zinsen aufs Guthaben und nach dem Dispo.`,
    ],
  },
  {
    frage: "Was ist eine gute N26 Alternative für Muslime ohne Zinsen?",
    antwort: [
      <>
        Die <NameLink datenId={NR_EINS.id} name="Norisbank" /> liegt in meinem Vergleich auf Platz {platzVon(NR_EINS.id)} von {giroAnzahl}.
        {NR_EINS_ZINS_UND_DISPO ? " Sie zahlt laut Anbieter keine Guthabenzinsen, und nach der Eröffnung wird dir kein Dispo eingeräumt." : ""}
      </>,
      <>
        Mehr dazu: <TL to="/blog/girokonto-ohne-zinsen">{TITEL_GIRO_OHNE_ZINSEN}</TL>.
      </>,
    ],
  },
  {
    frage: "Kann ich die KT Bank als Hauptkonto nutzen?",
    antwort: [
      "Ja, aber mit Einschränkungen im Alltag. Bargeld einzahlen geht nicht, Geld kommt nur per Überweisung aufs Konto.",
      "Die KT Bank schreibt selbst, dass du ihr Konto kostenlos und ohne Mindestgeldeingang als Zweitkonto führen kannst.",
    ],
  },
  {
    frage: "Wo lege ich Geld an, wenn mein Konto keine Zinsen bringt?",
    antwort: [
      <>
        Dein Bankkonto ist zum Bezahlen da. Vermehren kannst du dein Geld zum Beispiel mit einem <TL to="/blog/halal-etf">Halal ETF</TL> in einem Depot.
      </>,
      <>
        Das Depot dafür: <TL to="/vergleich/depot">{ANKER_VERGLEICH["/vergleich/depot"]}</TL>.
      </>,
    ],
  },
  {
    frage: "Gibt es islamische Banken in Frankfurt und Köln?",
    antwort: [
      "Ja, die KT Bank AG. Sie sitzt in Frankfurt am Main, am Platz der Einheit 2, und hat dort eine Filiale.",
      <>
        Eine {extern(KT_FILIALEN_QUELLE, "Filiale in Köln")} gibt es laut ihrer Seite auch, dazu in {nennen(KT_FILIALEN.filter((s) => s !== "Köln" && s !== "Frankfurt"))}.
      </>,
    ],
  },
  {
    frage: "Gibt es mehrere islamische Banken in Deutschland?",
    antwort: "Nein. Die KT Bank schreibt über sich, sie sei die erste und einzige Bank in Deutschland mit islamkonformem Geschäftsmodell.",
  },
];

/* ------------------------------------------------------------------ */
/* Schema als ein @graph                                               */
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
      email: "elias@finanzmuslim.com",
      worksFor: { "@id": `${SITE}/#organization` },
      knowsAbout: ["Halal Investieren", "Islamic Finance", "Islamic Banking", "Bankkonto", "Riba"],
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

/* ------------------------------------------------------------------ */
/* Seite                                                               */
/* ------------------------------------------------------------------ */

const IslamischeBankDeutschland = () => (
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
      fuss={<p className="max-w-[760px] text-[13px] leading-relaxed text-muted-foreground">{RECHTSHINWEIS}</p>}
    >
      {/* Antwort zuerst (Bauzettel 1, erster Absatz): Name, Zahl und Link auf die Selbstaussage der Bank. */}
      <Fliesstext>
        <p data-antwort-zuerst="">
          Eine islamische Bank gibt es in Deutschland genau einmal: die KT Bank in Frankfurt. Sie {extern(KT_QUELLE, "verzichtet nach eigener Angabe auf verzinslichen Geldverleih")}. Für dein
          Alltagskonto liegt in meinem Vergleich von {giroAnzahl} Konten trotzdem die Norisbank vorn.
        </p>
      </Fliesstext>

      <section>
        <H2 id={H.kurz.id}>{H.kurz.text}</H2>
        <Fliesstext>
          <ul>
            <li>
              <strong>Nur eine:</strong> Die KT Bank ist die einzige islamische Bank in Deutschland. Das schreibt sie selbst.
            </li>
            <li>
              <strong>Was sie islamisch macht:</strong> Sie verleiht nach eigener Angabe kein Geld gegen Zins.
            </li>
            <li>
              <strong>Normale Konten:</strong> Bei {OHNE_ZINS_UND_DISPO} der {giroAnzahl} Konten in meinem Vergleich zahlt der Anbieter laut eigener Angabe keine Guthabenzinsen und räumt dir
              ab Start keinen Dispo ein.
            </li>
            <li>
              <strong>Für den Alltag:</strong> Die Norisbank liegt auf Platz 1, die KT Bank auf Platz {KT_PLATZ}. Zum Geld lagern kann die KT Bank reichen.
            </li>
          </ul>
          <p>
            Alle {giroAnzahl} Konten nebeneinander siehst du unter <TL to={GIRO}>{ANKER_GIRO}</TL>.
          </p>
        </Fliesstext>
      </section>

      {/* Block 1 (05-system Regel 15 a): Top 3 der Konten, zum Freebie, vor der ersten H2 der Antworten. */}
      <Base44Aufruf erster form="top3" titel={`Meine Top 3 Konten aus ${giroAnzahl}`} knopfText="Zu meiner Top 3" ziel={TOP3_ZIEL_KONTO} logos={GIRO_LOGOS} stelle="text-frueh" />

      <section>
        <H2 id={H.gibtEs.id}>{H.gibtEs.text}</H2>
        <Fliesstext>
          <p>Ja, eine: die KT Bank AG in Frankfurt am Main. Ihre Muttergesellschaft ist laut Bank das Kuwait Finance House, seit 1977 am Markt.</p>
          <p>
            Die Bank schreibt über sich: „{extern(KT_EINZIGE_QUELLE, "Als erste und einzige Bank in Deutschland und in der Eurozone mit islamkonformem Geschäftsmodell")}“.
          </p>
          <p>
            {extern(KT_FILIALEN_QUELLE, "Filialen")} hat sie in {nennen([...KT_FILIALEN])}. Aufsicht führen die Europäische Zentralbank und die BaFin.
          </p>
        </Fliesstext>
        <H3 id={H.muslimisch.id}>{H.muslimisch.text}</H3>
        <Fliesstext>
          <p>Nein. Die KT Bank schreibt, sie sei offen für alle Kunden, unabhängig von Nationalität oder Religionszugehörigkeit.</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.was.id}>{H.was.text}</H2>
        <Fliesstext>
          <p>Die KT Bank verleiht nach eigener Angabe kein Geld gegen Zins.</p>
        </Fliesstext>
        <H3 id={H.normal.id}>{H.normal.text}</H3>
        <Fliesstext>
          <p>
            Viele normale Konten nutzt du laut Anbieter ohne Guthabenzinsen. Bei {OHNE_ZINS_UND_DISPO} der {giroAnzahl} Konten in meinem Vergleich zahlt der Anbieter laut eigener Angabe keine
            Guthabenzinsen und räumt dir ab Start keinen Dispo ein.
          </p>
          <p>
            Mehr dazu: <TL to="/blog/girokonto-ohne-zinsen">{TITEL_GIRO_OHNE_ZINSEN}</TL>.
          </p>
        </Fliesstext>
        <H3 id={H.unterschied.id}>{H.unterschied.text}</H3>
        <Fliesstext>
          <p>
            Der Unterschied liegt hinter deinem Konto: Normale Banken finanzieren sich laut der {extern(BUNDESBANK_QUELLE, "Deutschen Bundesbank")} zum Teil mit den Einlagen ihrer Kunden und
            vergeben Kredite mit einem Kreditzins.
          </p>
          <p>
            Auch wenn du selbst keine Zinsen bekommst, arbeitet die Bank mit dem Geld auf deinem Konto weiter. Daran bist du nicht aktiv beteiligt. Die KT Bank sagt öffentlich, dass sie auf
            Geldverleih gegen Zins verzichtet.
          </p>
          <p>
            Auf ihrer {extern(KT_QUELLE, "Seite zum Islamic Banking")} steht: „konsequenter Verzicht auf verzinslichen Geldverleih (auf Arabisch ‚Riba‘)“.
          </p>
          <p>
            Und weiter: „Die KT Bank AG verleiht kein Geld gegen Zins, sondern finanziert für ihre Kunden den Erwerb von Konsum- oder Investitionsgütern.“
          </p>
          <p>
            Wie das geht, beschreibt die Bank so: „Dazu kauft die KT Bank AG das entsprechende Gut direkt vom Händler und verkauft es mit einem individuell vereinbarten
            Finanzierungsaufschlag an den Kunden weiter.“
          </p>
          <p>
            Für Einlagen im Beteiligungsmodell schreibt sie: „Auf Grund der Islamkonformität können wir keine festgelegten Renditen für die Einlagen zusagen.“
          </p>
          <p>
            Ein Ethikrat prüft das laut Bank. {extern(KT_ETHIKRAT_QUELLE, "Er orientiert sich nach ihrer Angabe an den AAOIFI-Standards")}.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.tabelle.id}>{H.tabelle.text}</H2>
        <Fliesstext>
          <p>
            {DATEN_AUSSAGEN.beideGratis ? "Beide Konten kosten 0 € im Monat. " : ""}Bei Karte und Bargeld liegen sie auseinander.
          </p>
        </Fliesstext>
        <div className={TABELLE_KLASSE}>
          <RuhigeTabelle
            merkmalTitel="Merkmal"
            kompakt
            beschriftung="KT Bank und Norisbank im Vergleich: Kontoführung, Zinsen laut Anbieter, Dispo, Karten, Apple Pay, Bargeld, App, Filialen und Platz"
            spalten={["KT Bank", "Norisbank"]}
            zeilen={NORIS_ZEILE.map((z) => ({ schluessel: z.merkmal, merkmal: z.merkmal, werte: z.werte }))}
            quelle={`Angaben der Anbieter laut meinem Girokonto-Vergleich, Stand ${AKTUALISIERT.text}.`}
          />
        </div>
      </section>

      {/* Block 2 (Regel 15 b): Selbsttest zum Check, unter der Tabelle. */}
      <Base44Aufruf form="match" art="konto" titel={selbsttestTitel("konto", giroAnzahl)} knopfText={SELBSTTEST_TEXT} ziel={MATCH_ZIEL_KONTO} stelle="text-kurz" />

      <section>
        <H2 id={H.platz.id}>{H.platz.text}</H2>
        <Fliesstext>
          <p>
            Nach den allgemeinen Kriterien liegt die KT Bank in meinem Vergleich auf Platz {KT_PLATZ} von {giroAnzahl}. Der Vergleich rechnet das islamische Konzept nicht mit.
          </p>
          {ktMinus.length > 0 && (
            <p>
              Im Alltag fällt das auf: {nennen(ktMinus)}.{DATEN_AUSSAGEN.ktOhneEinzahlen ? " Bargeld einzahlen geht nicht." : ""}
            </p>
          )}
          {DATEN_AUSSAGEN.ktOhneZinsUndDispo && <p>Ihr Konto zahlt laut Bank keine Guthabenzinsen, und einen Dispo gibt es nicht.</p>}
          <p>
            Die Karte kostet {ktKarte}. Die App steht im App Store bei {w(kt, "appIos")} (Stand {AKTUALISIERT.text}).
          </p>
        </Fliesstext>
      </section>

      {/* Elias' Ich-Sicht ohne Urteil (Z. 8): kein halal, haram, Pflicht, erlaubt, verboten, kein Gelehrter. */}
      <section>
        <H2 id={H.muss.id}>{H.muss.text}</H2>
        <Fliesstext>
          <p>Ich sehe das so: Nur weil es eine einzige islamische Bank gibt, musst du sie nicht nehmen.</p>
          <p>Viele normale Konten kannst du laut Anbieter ohne Zinsen nutzen.</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.fuerWen.id}>{H.fuerWen.text}</H2>
        <Fliesstext>
          <p>
            Die KT Bank passt, wenn du Geld nur lagern willst und eine islamische Bank möchtest. Dann ist sie meine Empfehlung.
          </p>
          <p>{FUER_ANDERE}</p>
          <p>
            Als Zweitkonto kostet sie laut Bank 0 € und braucht keinen Mindestgeldeingang. Was Kunden über sie sagen, steht unter <TL to={KT_SEITE}>{KT_SEITE_ANKER}</TL>.
          </p>
          <p>
            Brauchst du ein Konto für dein Geschäft, schau unter <TL to={GESCHAEFT}>{ANKER_VERGLEICH[GESCHAEFT]}</TL>.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.alltag.id}>{H.alltag.text}</H2>
        <Fliesstext>
          <p>
            Als Hauptkonto fehlt bei der KT Bank vieles. Darum habe ich geschaut, welche normalen Konten laut Anbieter ohne Guthabenzinsen gehen und im Alltag mehr leisten.
          </p>
        </Fliesstext>
        <Base44Eintrag
          id={H.noris.id}
          nummer={1}
          name="Norisbank"
          foto={NORIS_FOTO}
          absaetze={NORIS_ABSAETZE}
          passtZu="deinem Hauptkonto, auch wenn du Bargeld einzahlen willst."
          punkte={NORIS_PUNKTE}
          kosten={istNull(geld(w(NR_EINS, "kontofuehrung"))) ? "0 € im Monat, ohne Bedingung und für jedes Alter." : `${geld(w(NR_EINS, "kontofuehrung"))} im Monat`}
        />
        <Fliesstext>
          <p>
            Auf Platz {platzVon(ALTERNATIVEN[0])} und {platzVon(ALTERNATIVEN[1])} folgen <NameLink datenId={ALTERNATIVEN[0]} /> und <NameLink datenId={ALTERNATIVEN[1]} />.
            {ALTERNATIVEN_OHNE_ZINS ? " Beide zahlen laut Anbieter keine Guthabenzinsen, und nach der Eröffnung wird dir kein Dispo eingeräumt." : ""}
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

export default IslamischeBankDeutschland;
