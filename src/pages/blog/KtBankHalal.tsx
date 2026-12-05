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
import { TITELBILD_F_JPG } from "@/data/titelbilder";
import { TOP3_ZIEL_KONTO } from "@/config/top3Ziel";
import {
  ANKER_GIRO,
  GIRO,
  GIRO_LOGOS,
  KT_EINZIGE_QUELLE,
  KT_FAQ_ALLGEMEIN,
  KT_FILIAL_STAEDTE,
  KT_ID,
  KT_MASTERCARD_QUELLE,
  MATCH_ZIEL_KONTO,
  NR_EINS,
  NR_EINS_LOGO,
  daten,
  einzahlenStufe,
  geld,
  giroAnzahl,
  giroReihe,
  hatGirocard,
  istNull,
  kontoGratis,
  nennen,
  platzVon,
  tabellenZeile,
  w,
} from "./bankDaten";

/**
 * /blog/kt-bank-halal, KT-Bank-Seite nach Top-Level-Plan v3 Zeile B5 (SEO106 B4a, 05.12.2026). Ersetzt die Liste /blog/kt-bank-alternative (nie live).
 * Nur Sachangaben mit Quelle: was die Bank auf kt-bank.de selbst schreibt (gelesen 05.12.2026, Begleitdatei docs/blog/pruefer-seo106/kt-bank-halal*.belege.md,
 * Beleg-Datei beitragsplan/belege/kt-bank-erfahrungen.md) und was unser Girokonto-Vergleich führt (Platz, Girocard, Apple Pay, Abheben in Fremdwährung).
 * Kein Erfahrungsbericht, kein „Erfahrungen“ in Title oder Zwischentitel (Elias hat dort kein Konto). Nicht auf der Seite (offene Entscheide von Elias,
 * Notiz bank-seiten-bau.md): BaFin-Meldungen, Finanzierungen der Bank (Haus, Auto, Kredit), Festgeld und Goldkonto, Ethikrat, Gelehrte. Kein Partnerlink
 * der KT Bank (es gibt keinen); der Weg führt in den Girokonto-Vergleich.
 * Gemessene Kaufwörter als Zwischentitel (nische-woerter.tsv, bestand-antwort.md, Semrush 05.12.2026): kt bank halal 50, kt bank konto eröffnen 90,
 * kt bank kreditkarte 70, kuveyt türk almanya 320, kt bank girokonto 20, kt bank gebühren 20, kt bank app 20, kt bank kosten (unter 10).
 */

const PFAD = "/blog/kt-bank-halal";
const URL_VOLL = `${SITE}${PFAD}`;
const BANK_SEITE = "/blog/islamische-bank-deutschland";
/** Seiten der Bank, gelesen am 05.12.2026. */
export const KT_QUELLEN = {
  islamicBanking: "https://www.kt-bank.de/ueber-uns/islamic-banking/",
  girokonto: "https://www.kt-bank.de/privatkunden/konten-karten/girokonto/",
} as const;

export const TITEL = "KT Bank halal? Was die Bank selbst sagt";
export const TITLE_TAG = "KT Bank halal? Was die Bank sagt und welche Konten passen";
/** Prüfung 9 S3: ohne Dreierreihe. */
export const META =
  "KT Bank halal? Was die Bank selbst über Zinsen und Dispo sagt und was ihr Girokonto mit Karte kostet. Dazu passende Konten aus unserem Girokonto-Vergleich.";
const VEROEFFENTLICHT = { text: "05.12.2026", iso: "2026-12-05T09:00:00+01:00" };
const AKTUALISIERT = { text: "05.12.2026", iso: "2026-12-05T09:00:00+01:00" };
export { VEROEFFENTLICHT, AKTUALISIERT };
const RECHTSHINWEIS =
  "Dieser Beitrag dient zu Bildungszwecken und ist keine Bankberatung. Angaben zur KT Bank wie auf ihrer Seite am 05.12.2026. Preise und Bedingungen kann die Bank ändern, maßgeblich sind ihre Angaben.";
const SCHLUSS = { titel: "Ein Bankkonto ohne Guthabenzinsen und ohne eingeräumten Dispo", knopfText: "Ich möchte starten", ziel: NR_EINS.link!, partner: true };
const TABELLE_KLASSE =
  "[&_tbody_th]:font-extrabold [&_tbody_th]:text-[hsl(var(--blog-dunkel))] dark:[&_tbody_th]:text-foreground [&_figcaption]:mt-3 [&_figcaption]:text-[16px] [&_figcaption]:leading-6 [&_figcaption]:text-[hsl(var(--blog-text))]";

const kt = daten(KT_ID);
const KT_PLATZ = platzVon(KT_ID);
const ktFremd = geld(w(kt, "auslandFremdAbheben")).replace(" + ", " plus ");
const KT_MINUS = {
  einzahlen: /nicht möglich/.test(w(kt, "bargeldEinzahlen")),
  giro: !hatGirocard(KT_ID),
  pay: kt.werte.applePay === false,
};

export const H = {
  blick: { id: "auf-einen-blick", text: "KT Bank auf einen Blick" },
  halal: { id: "ist-die-kt-bank-halal", text: "Ist die KT Bank halal?" },
  girokonto: { id: "kt-bank-girokonto", text: "KT Bank Girokonto" },
  kosten: { id: "kt-bank-kosten", text: "KT Bank Kosten und Gebühren" },
  abheben: { id: "kt-bank-geld-abheben", text: "KT Bank Geld abheben" },
  karte: { id: "kt-bank-kreditkarte", text: "KT Bank Kreditkarte" },
  app: { id: "kt-bank-app", text: "KT Bank App" },
  eroeffnen: { id: "kt-bank-konto-eroeffnen", text: "KT Bank Konto eröffnen" },
  nicht: { id: "was-nicht-geht", text: "Was bei der KT Bank nicht geht" },
  fuerWen: { id: "fuer-wen", text: "Für wen die KT Bank passt" },
  anderes: { id: "anderes-konto", text: "Wann ein anderes Konto besser passt" },
  kuveyt: { id: "kuveyt-tuerk-almanya", text: "Kuveyt Türk Almanya: wer hinter der KT Bank steht" },
  sicherung: { id: "kt-bank-einlagensicherung", text: "KT Bank Einlagensicherung" },
  fragen: { id: "haeufige-fragen", text: "Häufige Fragen zur KT Bank" },
} as const;

const INHALT: InhaltEintrag[] = [
  { id: H.blick.id, titel: H.blick.text },
  { id: H.halal.id, titel: H.halal.text },
  { id: H.girokonto.id, titel: H.girokonto.text },
  { id: H.kosten.id, titel: H.kosten.text },
  { id: H.abheben.id, titel: H.abheben.text, tief: true },
  { id: H.karte.id, titel: H.karte.text },
  { id: H.app.id, titel: H.app.text, tief: true },
  { id: H.eroeffnen.id, titel: H.eroeffnen.text },
  { id: H.nicht.id, titel: H.nicht.text },
  { id: H.fuerWen.id, titel: H.fuerWen.text },
  { id: H.anderes.id, titel: H.anderes.text },
  { id: H.kuveyt.id, titel: H.kuveyt.text },
  { id: H.sicherung.id, titel: H.sicherung.text, tief: true },
  { id: H.fragen.id, titel: H.fragen.text },
];

/**
 * Die Tabelle „auf einen Blick“: Angaben der Bank, drei Zeilen aus unseren Daten (so beschriftet). Karte und Abheben nach der Mastercard-Seite der Bank
 * (05.12.2026, Prüfung 9 M3): virtuell 0 €, Plastikkarte 30 € im Jahr, kostenlos abheben nur mit der Plastikkarte und nur Euro. Filialen nach der FAQ (M2).
 */
export const BLICK: { merkmal: string; wert: string }[] = [
  { merkmal: "Kontoführung", wert: "0 € im Monat" },
  { merkmal: "Zinsen aufs Guthaben", wert: "keine" },
  { merkmal: "Dispo", wert: "keiner" },
  { merkmal: "Karte", wert: "Mastercard virtuell 0 €, als Plastikkarte 30 € im Jahr, zahlt nur vom Guthaben" },
  { merkmal: "Bargeld abheben", wert: "mit der Plastikkarte 3 Mal im Monat Euro an jedem Automaten weltweit kostenlos, an Euronet-Automaten in Deutschland kostenfrei" },
  { merkmal: "Bargeld einzahlen", wert: "nicht möglich, nur per Überweisung" },
  { merkmal: "Konto eröffnen", wert: "online, per Video-Ident oder Konto-Ident" },
  { merkmal: "Währungen", wert: "Euro, auf Wunsch auch US-Dollar oder Türkische Lira" },
  { merkmal: "Einlagensicherung", wert: "gesetzlich bis 100.000 €" },
  { merkmal: "Filialen", wert: nennen([...KT_FILIAL_STAEDTE]) },
  { merkmal: "Girocard¹", wert: KT_MINUS.giro ? "keine" : geld(w(kt, "girocard")) },
  { merkmal: "Apple Pay, Google Pay¹", wert: KT_MINUS.pay ? "nein" : "ja" },
  { merkmal: "Platz in unserem Vergleich¹", wert: `${KT_PLATZ} von ${giroAnzahl}` },
];

/** Die drei vorderen Konten des Vergleichs; je höchstens zwei Punkte, die sie anders haben als die KT Bank (keine Dreierreihe), nur aus den Daten. */
const VORN = giroReihe.slice(0, 3).map((a) => a.id);
export const andersAlsKt = (id: string): string[] => {
  const a = daten(id);
  const out: string[] = [];
  if (einzahlenStufe(id) > einzahlenStufe(KT_ID)) out.push(`Bargeld einzahlen ${tabellenZeile(id).einzahlen}`);
  if (hatGirocard(id) && !hatGirocard(KT_ID)) out.push(`eine Girocard für ${geld(w(a, "girocard"))}${istNull(w(a, "girocard")) ? "" : " im Monat"}`);
  if (a.werte.applePay === true && kt.werte.applePay === false) out.push("Apple Pay oder Google Pay");
  return out.slice(0, 2);
};
const VORN_OHNE_ZINS_DISPO = VORN.every((id) => daten(id).werte.zinsfreiAbStart === "gut" && daten(id).werte.keinDispoAbStart === "gut");

const FRAGEN: Frage[] = [
  {
    frage: "Wie eröffne ich ein Konto bei der KT Bank und was kostet es?",
    antwort: [
      "Online in rund 10 Minuten, per Video-Ident oder per Konto-Ident über dein bisheriges Konto.",
      "Das GiroKonto kostet laut Bank 0 € im Monat. Die Mastercard kostet virtuell 0 €, als Plastikkarte 30 € im Jahr.",
    ],
  },
  {
    frage: "Kann ich die KT Bank als Zweitkonto behalten?",
    antwort: "Ja. Die KT Bank schreibt selbst, dass du ihr Konto kostenlos und ohne Mindestgeldeingang als Zweitkonto führen kannst.",
  },
  {
    frage: "Hat die KT Bank Apple Pay?",
    antwort: KT_MINUS.pay ? "In unseren Daten nicht. Mit der Mastercard zahlst du an der Kasse kontaktlos." : "Ja, laut unseren Daten.",
  },
  {
    frage: "Gibt es neben der KT Bank noch eine islamische Bank in Deutschland?",
    antwort: [
      <>
        Nein. Die KT Bank schreibt über sich, sie sei die{" "}
        <a href={KT_EINZIGE_QUELLE} target="_blank" rel="noopener noreferrer">
          erste und einzige Bank in Deutschland
        </a>{" "}
        mit islamkonformem Geschäftsmodell.
      </>,
      <>
        In unserem Vergleich mit {giroAnzahl} Konten ist sie die einzige mit Islamic-Konto. Mehr dazu: <TL to={BANK_SEITE}>Islamische Bank Deutschland</TL>.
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
      about: { "@type": "BankOrCreditUnion", name: "KT Bank AG", url: "https://www.kt-bank.de/" },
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
          rubrik="Bankkonto"
          rubrikZiel={GIRO}
        />
      }
      inhalt={<Base44Inhalt eintraege={INHALT} immerKleben />}
      rechts={<Base44AufrufRechts {...SCHLUSS} logo={NR_EINS_LOGO} />}
      schluss={<Base44Schluss {...SCHLUSS} anbieter={NR_EINS.name} logo={NR_EINS_LOGO} />}
      fuss={<p className="max-w-[760px] text-[13px] leading-relaxed text-muted-foreground">{RECHTSHINWEIS}</p>}
    >
      {/* Antwort zuerst (Plan v3 A-Kauf): Name, Zahl und Link auf die Angabe der Bank im ersten Absatz. */}
      <Fliesstext>
        <p data-antwort-zuerst="">
          KT Bank halal? Die KT Bank sagt über sich,{" "}
          <a href={KT_QUELLEN.islamicBanking} target="_blank" rel="noopener noreferrer">
            sie verzichte auf verzinslichen Geldverleih
          </a>
          . Ihr GiroKonto kostet laut Bank 0 € im Monat, ohne Zinsen und ohne Dispo.
        </p>
        <p>
          {/* Prüfung 9 M2: kein Grund für den Platz, der nicht aus den Daten folgt. */}
          In unserem <TL to={GIRO}>{ANKER_GIRO}</TL> liegt sie auf Platz {KT_PLATZ} von {giroAnzahl}.
        </p>
      </Fliesstext>

      <Base44Aufruf
        erster
        form="top3"
        titel={`Die Top 3 aus ${giroAnzahl} Konten in unserem Vergleich`}
        knopfText="Zeig mir den Vergleich"
        ziel={TOP3_ZIEL_KONTO}
        logos={GIRO_LOGOS}
        stelle="text-frueh"
      />

      <section>
        <H2 id={H.blick.id}>{H.blick.text}</H2>
        <div className={TABELLE_KLASSE}>
          <RuhigeTabelle
            merkmalTitel="Merkmal"
            kompakt
            beschriftung="Die KT Bank auf einen Blick: Kosten, Zinsen, Dispo, Karte, Bargeld und Konto eröffnen"
            spalten={["KT Bank"]}
            zeilen={BLICK.map((z) => ({ schluessel: z.merkmal, merkmal: z.merkmal, werte: [z.wert] }))}
            quelle="Angaben der KT Bank auf ihrer Seite, gelesen am 05.12.2026. ¹ aus unserem Girokonto-Vergleich."
          />
        </div>
      </section>

      <section>
        <H2 id={H.halal.id}>{H.halal.text}</H2>
        <Fliesstext>
          <p>Die KT Bank schreibt, sie pflege ein zinsfreies Bankwesen und verzichte auf verzinslichen Geldverleih.</p>
          <p>Für ihr GiroKonto nennt sie keine Zinsen und keinen Dispositionskredit. Ihre Mastercard zahlt nur von deinem Guthaben.</p>
          <p>Ein Urteil, ob das für dich halal ist, fälle ich hier nicht.</p>
        </Fliesstext>
      </section>

      <Base44Aufruf form="match" art="konto" titel={selbsttestTitel("konto", giroAnzahl)} knopfText={SELBSTTEST_TEXT} ziel={MATCH_ZIEL_KONTO} stelle="text-kurz" />

      <section>
        <H2 id={H.girokonto.id}>{H.girokonto.text}</H2>
        <Fliesstext>
          <p>
            Das{" "}
            <a href={KT_QUELLEN.girokonto} target="_blank" rel="noopener noreferrer">
              GiroKonto der KT Bank
            </a>{" "}
            kostet laut Bank 0 € im Monat und braucht keinen Mindestgeldeingang. Du kannst es kostenlos als Zweitkonto führen.
          </p>
          <p>Neben Euro führt die Bank es auf Wunsch in anderen Währungen, etwa in US-Dollar oder Türkischer Lira. Echtzeitüberweisungen kosten 0 €.</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.kosten.id}>{H.kosten.text}</H2>
        <Fliesstext>
          <p>
            Die Kontoführung kostet 0 € im Monat. Die{" "}
            <a href={KT_MASTERCARD_QUELLE} target="_blank" rel="noopener noreferrer">
              Mastercard
            </a>{" "}
            kostet virtuell 0 €, als Plastikkarte 30 € im Jahr.
          </p>
        </Fliesstext>
        <H3 id={H.abheben.id}>{H.abheben.text}</H3>
        <Fliesstext>
          <p>
            Mit der Plastikkarte hebst du laut Bank 3 Mal im Monat an jedem Geldautomaten weltweit kostenlos Euro ab. An mehr als 2.500 Euronet-Automaten in Deutschland
            ist Abheben ebenfalls kostenfrei.
          </p>
          <p>Andere Währungen kosten laut unseren Daten {ktFremd}.</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.karte.id}>{H.karte.text}</H2>
        <Fliesstext>
          <p>Die Karte der KT Bank ist eine Mastercard. Die Bank nennt sie Debit-Kreditkarte: Du zahlst damit nur von deinem Guthaben auf dem Girokonto.</p>
          <p>Kontaktlos zahlst du an der Kasse mit der Plastikkarte. Die virtuelle Karte ist laut Bank ideal für Online-Einkäufe.</p>
        </Fliesstext>
        <H3 id={H.app.id}>{H.app.text}</H3>
        <Fliesstext>
          <p>In der KT Banking App siehst du deine Ausgaben. Die Karte sperrst du dort selbst, auch die PIN änderst du in der App.</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.eroeffnen.id}>{H.eroeffnen.text}</H2>
        <Fliesstext>
          <p>Das GiroKonto eröffnest du laut Bank komplett online, in rund 10 Minuten.</p>
          <p>Du bestätigst dich per Video-Ident mit Personalausweis oder Reisepass, oder per Konto-Ident über das Online-Banking deines bisherigen Kontos.</p>
          <p>Mit dem kostenlosen Kontowechselservice informiert die Bank deine Zahlungspartner über die neue Bankverbindung.</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.nicht.id}>{H.nicht.text}</H2>
        <Fliesstext>
          {KT_MINUS.einzahlen && <p>Bargeld einzahlen geht nicht. Geld kommt nur per Überweisung von einem anderen Konto auf dein KT-Konto.</p>}
          {(KT_MINUS.giro || KT_MINUS.pay) && (
            <p>
              {KT_MINUS.giro ? "Eine Girocard gibt es laut unseren Daten nicht" : ""}
              {KT_MINUS.giro && KT_MINUS.pay ? ", Apple Pay und Google Pay auch nicht." : KT_MINUS.pay ? "Apple Pay und Google Pay gibt es laut unseren Daten nicht." : "."}
            </p>
          )}
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.fuerWen.id}>{H.fuerWen.text}</H2>
        <Fliesstext>
          <p>
            Willst du dein Geld bei einer Bank haben, die sich islamisch nennt, passt die KT Bank als Zweitkonto: Sie kostet {kontoGratis(KT_ID) ? "0 €" : geld(w(kt, "kontofuehrung"))} im
            Monat und braucht keinen Mindestgeldeingang.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.anderes.id}>{H.anderes.text}</H2>
        <Fliesstext>
          <p>
            Willst du Bargeld einzahlen oder brauchst du eine Girocard, schau auf die vorderen Konten unseres Vergleichs.
            {VORN_OHNE_ZINS_DISPO ? " Alle drei nutzt du laut Anbieter ohne Guthabenzinsen, und nach der Eröffnung wird dir kein Dispo eingeräumt." : ""}
          </p>
          <ul data-liste="anders-als-kt">
            {VORN.map((id) => {
              const a = daten(id);
              const u = andersAlsKt(id);
              return (
                <li key={id}>
                  {a.link ? (
                    <Base44Link href={a.link} partner>
                      {a.name}*
                    </Base44Link>
                  ) : (
                    a.name
                  )}
                  : Platz {platzVon(id)}
                  {u.length > 0 ? `, ${u.join(" und ")}` : ""}.
                </li>
              );
            })}
          </ul>
        </Fliesstext>
        <Base44SatzAufruf frage={`Willst du alle ${giroAnzahl} Konten nebeneinander sehen?`} linkText={ANKER_GIRO} ziel={GIRO} stelle="text-mitte" />
      </section>

      <Base44Aufruf
        form="eins"
        titel={`Platz 1 von ${giroAnzahl} Konten: ${NR_EINS.name}`}
        satz={NR_EINS.werte.zinsfreiAbStart === "gut" && NR_EINS.werte.keinDispoAbStart === "gut" ? "Ohne Guthabenzinsen, Dispo nur auf Antrag." : undefined}
        knopfText={`Zur ${NR_EINS.name}`}
        ziel={NR_EINS.link!}
        partner
        logos={[NR_EINS_LOGO]}
        stelle="text-nr1"
      />

      <section>
        <H2 id={H.kuveyt.id}>{H.kuveyt.text}</H2>
        <Fliesstext>
          <p>Laut Bank ist das Kuwait Finance House die Muttergesellschaft der KT Bank AG und der Kuveyt Türk Beteiligungsbank, seit 1977 am Markt.</p>
          <p>Die KT Bank AG sitzt in Frankfurt am Main. Aufsicht führen die Europäische Zentralbank und die BaFin.</p>
          <p>
            <a href={KT_FAQ_ALLGEMEIN} target="_blank" rel="noopener noreferrer">
              Filialen
            </a>{" "}
            hat die KT Bank in {nennen([...KT_FILIAL_STAEDTE])}.
          </p>
        </Fliesstext>
        <H3 id={H.sicherung.id}>{H.sicherung.text}</H3>
        <Fliesstext>
          <p>Dein Geld auf dem GiroKonto ist gesetzlich bis 100.000 € gesichert, über die Entschädigungseinrichtung deutscher Banken.</p>
        </Fliesstext>
      </section>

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
