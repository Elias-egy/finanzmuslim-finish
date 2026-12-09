import Seo from "@/components/Seo";
import { BIO, INSTAGRAM, LINKEDIN_FIRMA, PROFILE, SITE, TL, YOUTUBE } from "@/components/blog/bausteine";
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
import { IlluZins } from "@/components/illu";
import { TITELBILD_F_JPG } from "@/data/titelbilder";
import { giroOhneZinsen, giroVorn, kontofuehrung } from "@/data/giroRatgeber";
import { TOP3_ZIEL_KONTO } from "@/config/top3Ziel";
import { ANKER_GIRO, GIRO, GIRO_LOGOS, MATCH_ZIEL_KONTO, NR_EINS, NR_EINS_LOGO, geld, giroAnzahl, kontoGratis, platzVon } from "@/pages/blog/bankDaten";
import type { RohAnbieter } from "@/data/vergleichHelfer";
import { beitragName } from "@/data/wissenBeitraege";
import { quellenVon } from "@/data/beitragQuellen";
import { GIRO_TOP3_RECHTS, PLATZ_EINS_GRUND_GIRO } from "@/pages/blog/aufrufEnde";
import { GiroBruecke } from "@/pages/blog/GiroBruecke";

const QUELLEN_LISTE = quellenVon("kreditkarte-halal");

/**
 * /blog/kreditkarte-halal, Erklärer „Kreditkarte halal?“ im neuen Design (Nacht SEO107, 06.12.2026, Bau-Helfer W3, Bauliste L28).
 * Art 3.4 nach data/seo/nacht-2026-12-06/05-system.md (Abschnitt 3.4 und 4), Konto-Bündel: Antwort zuerst, Kurz gesagt, drei Blöcke mit den Konto-Zielen
 * (Top 3 Konten, Selbsttest `/check?art=konto`, Platz 1 von 57 Konten), Frage-H2, Tabellen aus den Daten des Girokonto-Vergleichs, Karte rechts, Schluss zur Nr. 1.
 *
 * Hauptwort „kreditkarte halal“ (20 Suchen, GSC Platz 5,9 bei 76 Einblendungen) vorn in Title, H1 und erstem Satz. Nicht auf „kreditkarte ohne zinsen“ (140)
 * umgestellt: Google meint dort kostenlose Karten (Bauliste, Befund). Die Antwort der Seite ist „Die Debitkarte reicht“ mit Konten ohne Zinsen.
 * Die Aussagen zu halal und haram stehen in der Sache wie im alten Beitrag und tragen Sheikh Ibrahim Hourani, ilmCast Folge 13 (Positionen
 * kreditkarte-debitkarte.md, Fundstellen in docs/blog/pruefer-seo106/kreditkarte-halal.txt.belege.md).
 */

const PFAD = "/blog/kreditkarte-halal";
const URL_VOLL = `${SITE}${PFAD}`;
const VEROEFFENTLICHT = { text: "05.09.2026", iso: "2026-09-05T09:00:00+02:00" };
const AKTUALISIERT = { text: "09.12.2026", iso: "2026-12-09T09:00:00+01:00" };
/** Stand der Anbieterdaten in den Tabellen (zuletzt am 06.12.2026 gesammelt); AKTUALISIERT ist das Datum der Textänderung (SEO117 Runde 4). */
const DATEN_STAND = "06.12.2026";
const RECHTSHINWEIS =
  "Beschreibungen von Kartenprodukten, Abrechnungsterminen und Zusatzleistungen beziehen sich auf den Marktstand 2026 und können sich je nach Bank unterscheiden.";

const TABELLE_KLASSE =
  "[&_tbody_th]:font-medium [&_tbody_th]:text-[hsl(var(--blog-dunkel))] dark:[&_tbody_th]:text-foreground [&_figcaption]:mt-3 [&_figcaption]:text-[16px] [&_figcaption]:leading-6 [&_figcaption]:text-[hsl(var(--blog-text))]";

/* ------------------------------------------------------------------ */
/* Daten                                                               */
/* ------------------------------------------------------------------ */

const NR_EINS_GRATIS = kontoGratis(NR_EINS.id);
const DEBIT_NR_EINS = String(NR_EINS.werte.debitkarte ?? "");
/** Kosten der Debitkarte der Nr. 1 im Monat laut Anbieter („Mastercard, 0€“ wird „0 €“). */
const DEBIT_KOSTEN = geld(/([\d.,]+\s?€)\s*$/.exec(DEBIT_NR_EINS)?.[1] ?? "");
const debitKurz = (a: RohAnbieter) => geld(String(a.werte.debitkarte ?? "").trim() || "keine Angabe").replace(/,\s*/, ", ");
const girocardKurz = (a: RohAnbieter) => {
  const g = String(a.werte.girocard ?? "").trim();
  return g === "" ? "keine Angabe" : geld(g);
};

/** Aussagen, die fest im Text stehen und nur gelten, solange die Daten sie tragen (Test kreditkarteHalal.test.tsx). */
export const DATEN_AUSSAGEN = {
  /** Die Nr. 1 des Girokonto-Vergleichs hat Partnerlink (Block 3, Karte rechts, Schluss) */
  nrEinsMitLink: Boolean(NR_EINS.link),
  /** Die Nr. 1 hat eine Debitkarte, im Antwortsatz mit Kosten */
  nrEinsDebitkarte: /^0\s?€$/.test(DEBIT_KOSTEN.replace(/\u00a0/g, " ")) && NR_EINS_GRATIS,
  /** Die Nr. 1 gibt die Karte ohne Kredit aus (Feld karteOhneKredit „gut“) */
  nrEinsKarteOhneKredit: NR_EINS.werte.karteOhneKredit === "gut",
};

/* ------------------------------------------------------------------ */
/* Titel, Meta                                                         */
/* ------------------------------------------------------------------ */

/** Title-Tag: Hauptwort vorn, ohne Jahr (titel.tsv, Variante des Zweigs; Regel 4 und 7). */
export const TITLE_TAG = "Kreditkarte halal? Kreditkarte ohne Zinsen oder Debitkarte";
/** H1: wie der Title, dazu das Jahr nur hier (Regel 4). */
export const TITEL = "Kreditkarte halal? Kreditkarte ohne Zinsen oder Debitkarte, was 2026 gilt";
export const META = `Kreditkarte halal? Dazu gibt es zwei Meinungen unter Gelehrten. Die Debitkarte reicht fast immer. ${giroOhneZinsen} von ${giroAnzahl} Girokonten nutzt du ohne Zinsen aufs Guthaben.`;

const H = {
  kurz: { id: "kurz-gesagt", text: "Kurz gesagt" },
  unterschied: { id: "debit-oder-kredit", text: "Was ist der Unterschied zwischen Debitkarte und Kreditkarte?" },
  debit: { id: "debitkarte", text: "Ist eine Debitkarte halal?" },
  kredit: { id: "kreditkarte-haram", text: "Ist eine Kreditkarte haram?" },
  meinungen: { id: "zwei-meinungen", text: "Was sagen die zwei Meinungen der Gelehrten?" },
  brauche: { id: "brauche-ich-eine-kreditkarte", text: "Brauche ich als Muslim eine Kreditkarte, oder reicht eine Debitkarte?" },
  konto: { id: "konto-mit-debitkarte", text: "Welches Girokonto hat eine Debitkarte ohne Zinsen?" },
  falle: { id: "schuldenfalle", text: "Warum ist die Kreditkarte eine Schuldenfalle?" },
  praktisch: { id: "praktisch", text: "Was machst du praktisch?" },
  fragen: { id: "haeufige-fragen", text: "Häufige Fragen zur Kreditkarte im Islam" },
} as const;

const INHALT: InhaltEintrag[] = [
  { id: H.kurz.id, titel: H.kurz.text },
  { id: H.unterschied.id, titel: H.unterschied.text },
  { id: H.debit.id, titel: H.debit.text },
  { id: H.kredit.id, titel: H.kredit.text },
  { id: H.meinungen.id, titel: H.meinungen.text, tief: true },
  { id: H.brauche.id, titel: H.brauche.text },
  { id: H.konto.id, titel: H.konto.text },
  { id: H.falle.id, titel: H.falle.text },
  { id: H.praktisch.id, titel: H.praktisch.text },
  { id: H.fragen.id, titel: H.fragen.text },
];

/* ------------------------------------------------------------------ */
/* Fragen                                                              */
/* ------------------------------------------------------------------ */

const FRAGEN: Frage[] = [
  {
    // SEO117 R4: Frage wortgleich aus Googles „Ähnliche Fragen“ (Funnel-Landkarte Abschnitt 4), vorher „Ist eine Kreditkarte haram?“ (steht als H2 schon da); Antwort unverändert.
    frage: "Ist es haram, eine Kreditkarte zu haben?",
    antwort: [
      "Dazu gibt es zwei Meinungen. Die erste sagt haram, weil du mit der Unterschrift zustimmst, dass die Bank in bestimmten Fällen Zinsen nehmen darf.",
      "Gelehrte empfehlen verbreitet, dieser Meinung zu folgen. Die zweite erlaubt die Karte bei einer echten Dringlichkeit. Bedingung ist, dass du nahezu sicher jede Abrechnung vollständig begleichen kannst.",
    ],
  },
  {
    frage: "Ist eine Debitkarte halal?",
    antwort: [
      "Nach verbreiteter Auffassung ja. Bei einer Debitkarte gibst du dein eigenes Guthaben aus, es entsteht kein Darlehen und keine Zinsmöglichkeit.",
      "Die Karte teilt das Urteil des Kontos, an dem sie hängt. Auch Ausstellungs- und Jahresgebühren gelten als unproblematisch, weil damit eine Dienstleistung bezahlt wird.",
    ],
  },
  {
    frage: "Woran erkenne ich, ob ich eine Debit- oder eine Kreditkarte habe?",
    antwort: [
      "Nicht am Visa- oder Mastercard-Logo, denn beide Anbieter geben beide Kartenarten heraus. Auf der Karte selbst steht meist klein Debit oder Credit.",
      "Der zweite Test: Wird der Betrag sofort vom Girokonto abgebucht, ist es eine Debitkarte. Kommt eine gesammelte Abrechnung im Folgemonat, ist es eine Kreditkarte.",
    ],
  },
  {
    frage: "Sind Zinsen auch dann ein Problem, wenn ich nie welche zahle?",
    antwort: [
      "Für die erste Meinung ja, weil der Vertrag die Zinsen erlaubt und damit als ungültig gilt.",
      "Für die zweite Meinung ist genau die vollständige und pünktliche Zahlung die Bedingung. Nur dann kommt die Karte in einer Dringlichkeitslage in Frage.",
      "Wer diese Bedingung nicht sicher erfüllen kann, für den bleibt sie auch nach der zweiten Meinung nicht erlaubt.",
    ],
  },
  {
    frage: "Kann eine Debitkarte eine Kreditkarte ersetzen?",
    antwort: [
      "In den allermeisten Fällen ja, weil sie am Visa- oder Mastercard-System teilnimmt und im Ausland, am Automaten und online funktioniert.",
      "Echte Lücken gibt es bei Kautionen, etwa beim Mietwagen, bei einzelnen Hotels und bei manchen Zahlterminals außerhalb Europas.",
    ],
  },
  {
    frage: "Was ist mit den Punkten und Versicherungen einer Kreditkarte?",
    antwort: [
      "Sie sind kein Argument. Reiseversicherungen lassen sich einzeln abschließen, und Punkte oder Meilen sind Komfort, keine Erschwernis.",
      "Die zweite Gelehrtenmeinung stellt ausdrücklich darauf ab, dass ohne die Karte eine echte Schwierigkeit entstehen muss.",
    ],
  },
  {
    frage: "Was ist die Teilzahlungsfunktion?",
    antwort: [
      "Die Möglichkeit, die Abrechnung nicht vollständig, sondern nur in Teilen zu zahlen. Der Rest läuft verzinst weiter, oft zu sehr hohen Sätzen.",
      "Das ist genau der Fall, in dem aus einer Kreditkarte ein Zinskredit wird, und deshalb sollte diese Funktion nicht aktiviert sein.",
    ],
  },
  {
    frage: "Wie werde ich eine Kreditkarte wieder los?",
    antwort: [
      "Zuerst die offene Abrechnung vollständig ausgleichen, dann die Karte schriftlich kündigen und eine Bestätigung verlangen.",
      "Danach prüfen, ob am Girokonto noch ein eingeräumter Dispo besteht, der wird dabei häufig übersehen und bleibt sonst bestehen.",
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
      knowsAbout: ["Kreditkarte", "Debitkarte", "Girokonto", "Islamic Finance", "Riba"],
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
  titel: `Keine Zinsen, kein Dispo, für jeden kostenlos: mein Platz 1 unter ${giroAnzahl} Girokonten`,
  knopfText: "Ich möchte starten",
  ziel: NR_EINS.link!,
  partner: true,
  grund: PLATZ_EINS_GRUND_GIRO,
};

/* ------------------------------------------------------------------ */
/* Seite                                                               */
/* ------------------------------------------------------------------ */

const KreditkarteHalal = () => (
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
      {/* Hook (Elias SEO118-09), dann die Antwort mit dem Hauptwort, Name und Zahl aus den Daten, unter 300 Zeichen. */}
      <Fliesstext>
        <p data-hook="">
          Auf Reisen wäre eine Kreditkarte praktisch, etwa beim Mietwagen, aber du fragst dich, ob sie für dich als Muslim erlaubt ist. Hier siehst du, wann die Debitkarte reicht.
        </p>
        <p data-antwort-zuerst="">
          Zur Frage „Kreditkarte halal?“ gibt es zwei Meinungen. Die Debitkarte reicht in den allermeisten Fällen: Bei vielen Konten kostet sie {DEBIT_KOSTEN} im Monat.
        </p>
        <p>
          Welche Konten ohne Zinsen und mit Debitkarte laufen, zeigt dir der Vergleich: <TL to={GIRO}>{ANKER_GIRO}</TL>.
        </p>
      </Fliesstext>

      <section>
        <H2 id={H.kurz.id}>{H.kurz.text}</H2>
        <Fliesstext>
          <ul>
            <li>
              <strong>Visa und Mastercard sind keine Kartenart.</strong> Darunter liegt entweder eine Debitkarte oder eine Kreditkarte.
            </li>
            <li>
              <strong>Die Debitkarte gibt dein eigenes Geld aus</strong> und teilt das Urteil deines Kontos. Gebühren dafür sind unproblematisch.
            </li>
            <li>
              <strong>Bei der Kreditkarte gibt es zwei Meinungen:</strong> haram wegen des Zinsvertrags, oder erlaubt bei echter Dringlichkeit.
            </li>
            <li>
              <strong>Die zweite Meinung verlangt,</strong> dass du jede Abrechnung nahezu sicher vollständig begleichen kannst.
            </li>
            <li>
              <strong>Ein Kreditrahmen ist kein Guthaben.</strong> Genau dieses Missverständnis macht die Karte zur Schuldenfalle.
            </li>
          </ul>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.unterschied.id}>{H.unterschied.text}</H2>
        <Fliesstext>
          <p>Mit der Debitkarte zahlst du von deinem Geld, mit der Kreditkarte von dem der Bank.</p>
          <p>Im Portemonnaie liegt eine Karte mit Visa-Logo. Ist das eine Kreditkarte? Vermutlich nicht.</p>
          <p>Was im Alltag alles „Kreditkarte“ genannt wird, sind zwei völlig verschiedene Produkte. Der Unterschied entscheidet über das islamische Urteil.</p>
        </Fliesstext>
        <div className={TABELLE_KLASSE}>
          <RuhigeTabelle
            merkmalTitel="Frage"
            beschriftung="Debitkarte und Kreditkarte im Vergleich: wessen Geld, wann abgebucht, was begrenzt und ob Zinsen möglich sind"
            spalten={["Debitkarte", "Kreditkarte"]}
            zeilen={[
              { schluessel: "geld", merkmal: "Wessen Geld gibst du aus?", werte: ["deines", "das der Bank"] },
              { schluessel: "abbuchung", merkmal: "Wann wird abgebucht?", werte: ["sofort", "gesammelt, meist Mitte des Folgemonats"] },
              { schluessel: "grenze", merkmal: "Was begrenzt dich?", werte: ["dein Kontostand", "ein Kreditrahmen, den die Bank festlegt"] },
              { schluessel: "zinsen", merkmal: "Kannst du in Zinsen geraten?", werte: ["nein", "ja, sobald du die Abrechnung aufschiebst"] },
            ]}
          />
        </div>
        <Fliesstext>
          <p>Visa und Mastercard sind keine Kartenart. Es sind Dienstleister für die Zahlungsabwicklung. Die Karte darunter ist entweder eine Debitkarte oder eine Kreditkarte.</p>
          <p>
            Deshalb hilft das Logo nicht weiter. Was du in der Hand hast, steht meist klein auf der Karte selbst oder im Konto-Vertrag: <strong>Debit</strong> oder <strong>Credit</strong>.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.debit.id}>{H.debit.text}</H2>
        <Fliesstext>
          <p>
            Nach verbreiteter Auffassung ja. Bei einer Debitkarte gibst du dein eigenes Geld aus. Der Rahmen der Karte ist dein Kontostand. Wenn du bezahlst, beauftragst du deine Bank, den Händler aus deinem Guthaben zu
            bezahlen.
          </p>
          <p>Es entsteht kein Darlehen und damit auch keine Zinsfrage.</p>
          <p>Die Debitkarte teilt das Urteil des Kontos, an dem sie hängt. Ist das Konto in Ordnung, ist die Karte es auch.</p>
          <p>
            Auch die Gebühren dafür sind nach Auffassung der Gelehrten unproblematisch, sowohl eine einmalige Ausstellungsgebühr als auch eine Jahresgebühr. Bezahlt wird damit eine Dienstleistung, nicht
            die Überlassung von Geld auf Zeit.
          </p>
          <p>Ob die Debitkarte kostenlos ist oder eine Jahresgebühr hat, ändert daran nichts.</p>
          <p>
            Was am Konto hängt, hängt an der Karte. Wenn dein Girokonto Habenzinsen zahlt oder einen Dispo hat, ist das eine Frage an das Konto, nicht an die Karte.
          </p>
          <p>
            Wie du dein Konto sauber aufstellst, steht in <TL to="/blog/girokonto-ohne-zinsen">{beitragName("/blog/girokonto-ohne-zinsen")}</TL>.
          </p>
          <p>
            Zur Debitkarte gehört ein Konto. Was die KT Bank bietet, steht unter <TL to="/blog/islamische-bank-deutschland">KT Bank und Islamic Banking</TL>.
          </p>
          <p>Nicht jedes Girokonto bietet überhaupt eine Debitkarte an, manche haben nur die reine Girocard.</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.kredit.id}>{H.kredit.text}</H2>
        <Fliesstext>
          <p>
            Dazu gibt es zwei Meinungen. Vorweg: Bei einer Kreditkarte wird von deinem Girokonto zunächst nichts abgebucht. Die Bank streckt vor, was du ausgibst, und stellt dir die Summe später in Rechnung.
          </p>
          <p>Bis zu diesem Tag läufst du bei der Bank in der Kreide, jeden Tag ein Stück mehr.</p>
        </Fliesstext>
        <figure data-vorlage="erklaerbild" className="my-8 max-w-[520px]">
          <IlluZins />
          <figcaption className="mt-3 text-[16px] leading-6">Geld gegen mehr Geld. Genau das steckt in der Kreditkarte, sobald eine Abrechnung nicht vollständig beglichen wird.</figcaption>
        </figure>
        <Fliesstext>
          <p>
            Eine Kreditkarte ohne Zinsen, oft als zinsfreie Kreditkarte beworben, gibt es nur, solange du die Rechnung am Stichtag vollständig begleichst. Dann verlangt die Bank meist nichts zusätzlich.
          </p>
          <p>Zinsen entstehen erst, wenn du die Abrechnung aufschiebst oder nur einen Teil zahlst.</p>
          <p>Nach der ersten Meinung ändert pünktliches Zahlen nichts an dem, was du unterschrieben hast.</p>
          <p>Genau diese Möglichkeit ist der Kern des Vertrags: Du unterschreibst, dass die Bank Zinsen nehmen darf, falls dieser Fall eintritt.</p>
          <p>
            Revolving heißt, die Abrechnung nicht vollständig zu zahlen, sondern nur einen Teil, und den Rest verzinst weiterlaufen zu lassen. In Deutschland heißt das oft Teilzahlungsfunktion. Es ist
            die teuerste Kreditform im Alltag.
          </p>
        </Fliesstext>
        <H3 id={H.meinungen.id}>{H.meinungen.text}</H3>
        <Fliesstext>
          <p>Wenn ich immer pünktlich alles zahle, ist die Karte dann in Ordnung? Genau an dieser Frage teilen sich zeitgenössische Gelehrte in zwei Lager.</p>
          <p>Beide gehen von derselben Tatsache aus, dass nämlich Zinsen anfallen können, aber nicht müssen.</p>
        </Fliesstext>
        <div className={TABELLE_KLASSE}>
          <RuhigeTabelle
            merkmalTitel="Frage"
            beschriftung="Die zwei Meinungen zeitgenössischer Gelehrter zur Kreditkarte: Urteil, Begründung, Bedingung und Vorsicht"
            spalten={["Erste Meinung: haram", "Zweite Meinung: bei echter Dringlichkeit"]}
            zeilen={[
              {
                schluessel: "urteil",
                merkmal: "Was gilt?",
                werte: [
                  "Ein Vertrag, der Zinsen erlaubt, ist für einen Muslim nicht gültig, unabhängig davon, ob der Fall eintritt.",
                  "Erlaubt nur, wenn ohne die Karte eine echte Erschwernis entsteht, nicht bei Bequemlichkeit.",
                ],
              },
              {
                schluessel: "grund",
                merkmal: "Warum?",
                werte: [
                  "Mit der Unterschrift stimmst du zu, dass die Bank unter bestimmten Umständen Zinsen von dir nehmen darf.",
                  "Bedingung: Du musst nahezu sicher sein, jeden Cent bei Rechnungsstellung begleichen zu können.",
                ],
              },
              {
                schluessel: "puenktlich",
                merkmal: "Was ändert pünktliches Zahlen?",
                werte: ["Nichts an dem, was du unterschrieben hast.", "Es ist die Bedingung dafür, dass die Karte überhaupt in Frage kommt."],
              },
              {
                schluessel: "vorsicht",
                merkmal: "Wie ist der Ton?",
                werte: ["Das ist die Grundsatzmeinung, und Gelehrte empfehlen verbreitet, ihr zu folgen.", "Strengere Vertreter setzen noch eine Grenze: nur für das, was anders wirklich nicht geht. Auch die Vertreter dieser Meinung formulieren sehr vorsichtig."],
              },
            ]}
          />
        </div>
        <Fliesstext>
          <p>
            Der Fachbegriff für die Dringlichkeit ist <strong>Hajah</strong>. Er meint eine spürbare Erschwernis, nicht eine Unannehmlichkeit. „Ich hätte gerne“ reicht ausdrücklich nicht, und der Wunsch
            nach Meilen oder Punkten erst recht nicht.
          </p>
          <p>
            Hajah steht eine Stufe unter der Notwendigkeit (Ḍarūra), bei der Leib, Leben oder Existenz auf dem Spiel stehen. Die Einordnung eines konkreten Falls nimmt ein Gelehrter vor, nicht der
            Betroffene selbst.
          </p>
          <p>Wer sich in einer Dringlichkeitslage sieht, fragt einen Gelehrten, dem er vertraut. Niemand gibt sich seine eigene Fatwa.</p>
        </Fliesstext>

        {/* Brücke zum Girokonto (Elias SEO118-09: bei fernen Themen vom Zinsproblem des Themas zum eigenen Girokonto, danach „Entdecke meine Top 3“). Kein Name von Platz 1 in den Absätzen. */}
        <GiroBruecke>
          <p>Zinsen stecken nicht nur in der Teilzahlung einer Kreditkarte, sondern oft auch im eigenen Girokonto.</p>
          <p>Die wenigsten Muslime wissen, dass sie tagtäglich mit Zinsen arbeiten, obwohl sie es mit einem kurzen Check und zehn Minuten Wechsel schon ändern können.</p>
        </GiroBruecke>
      </section>

      <section>
        <H2 id={H.brauche.id}>{H.brauche.text}</H2>
        <Fliesstext>
          <p>
            In den allermeisten Fällen reicht die Debitkarte und ersetzt die Kreditkarte vollständig.
          </p>
          <p>
            Sie nimmt am Visa- oder Mastercard-System teil. Damit kannst du im Ausland mit der Karte bezahlen und Bargeld abheben, auch in fremden Währungen. Auch Online-Einkäufe und die meisten Buchungen gehen damit.
          </p>
          <p>Es gibt aber echte Lücken, und die soll man kennen, statt sie zu bestreiten.</p>
        </Fliesstext>
        <div className={TABELLE_KLASSE}>
          <RuhigeTabelle
            merkmalTitel="Fall"
            beschriftung="Wo die Debitkarte an ihre Grenzen kommt: Mietwagen, Hotels, Zahlterminals und Zusatzleistungen mit Einordnung und Grund"
            spalten={["Einordnung", "Grund"]}
            zeilen={[
              {
                schluessel: "kaution",
                merkmal: "Kaution beim Mietwagen",
                werte: [
                  "geht meist nicht",
                  "Eine Kaution wird auf der Karte blockiert, nicht abgebucht. Bei einer Debitkarte kann der Vermieter nicht sicher sein, dass das Geld später noch da ist. Manche Banken können einen Betrag auf dem Konto sperren, nicht alle.",
                ],
              },
              {
                schluessel: "hotel",
                merkmal: "Hotels im Ausland",
                werte: ["unterschiedlich", "Viele Hotels akzeptieren Debitkarten, manche nicht, und einige verlangen zusätzlich eine Kreditkarte für die Kaution. Vorher schriftlich anfragen kostet fünf Minuten."],
              },
              {
                schluessel: "terminal",
                merkmal: "Einzelne Zahlterminals",
                werte: ["selten", "Nicht jedes Terminal nimmt jede Debitkarte an, vor allem außerhalb Europas. Wer viel reist, sollte eine zweite Karte einer anderen Bank dabeihaben."],
              },
              {
                schluessel: "punkte",
                merkmal: "Zusatzleistungen und Punkte",
                werte: [
                  "kein Grund",
                  "Reiserücktrittsversicherung, Meilen und Punkteprogramme gibt es bei Debitkarten meist nicht. Das ist ein Komfortverlust, keine Erschwernis. Eine Reiseversicherung lässt sich einzeln abschließen.",
                ],
              },
            ]}
          />
        </div>
      </section>

      <section>
        <H2 id={H.konto.id}>{H.konto.text}</H2>
        <Fliesstext>
          <p>
            Zum Beispiel die {NR_EINS.name}, Platz 1 von {giroAnzahl}, Debitkarte {DEBIT_KOSTEN} im Monat.
          </p>
          <p>
            Die Karte teilt das Urteil des Kontos. Hier stehen die fünf vorderen Konten unseres Vergleichs mit der
            Debitkarte.
          </p>
        </Fliesstext>
        <div className={TABELLE_KLASSE}>
          <RuhigeTabelle
            merkmalTitel="Konto"
            beschriftung="Die fünf vorderen Konten des Girokonto-Vergleichs in seiner Reihenfolge: Debitkarte, Girocard und Kontoführung"
            spalten={["Debitkarte", "Girocard", "Kontoführung"]} kompakt
            zeilen={giroVorn.map((a) => ({
              schluessel: a.id,
              merkmal: a.name,
              werte: [debitKurz(a), girocardKurz(a), geld(kontofuehrung(a))],
            }))}
            quelle={`Angaben der Anbieter laut Girokonto-Vergleich, Stand ${DATEN_STAND}.`}
          />
        </div>
        <Fliesstext>
          <p>
            Alle {giroAnzahl} Konten mit Kosten und Karten siehst du unter <TL to={GIRO}>{ANKER_GIRO}</TL>.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.falle.id}>{H.falle.text}</H2>
        <Fliesstext>
          <p>Weil sich ein Kreditrahmen wie Guthaben anfühlt und keins ist. Es gibt neben der islamischen Frage einen zweiten Grund, vorsichtig zu sein, und der trifft alle gleichermaßen.</p>
          <p>Ein Beispiel: Dein Kontostand ist 800 €, der Kreditrahmen der Karte 5.000 €. Dir gehören 800 €. Wer den Rahmen als Plus liest, gibt Geld aus, das er nicht hat.</p>
          <p>
            Der Rahmen ist eine Zusage der Bank, dir Geld zu leihen. Am Abrechnungstag steht die volle Summe auf einmal auf dem Konto zur Abbuchung. Wer dann nicht zahlen kann, landet in der
            Teilzahlung, und dort beginnen die Zinsen.
          </p>
          <p>
            Folgst du der zweiten Meinung und führst eine Karte, dann denk bei jedem Einkauf daran: Du leihst dir gerade Geld bei der Bank.
          </p>
          <p>
            Wie du aus dem Minus wieder herauskommst, steht in <TL to="/blog/dispo-und-schulden">{beitragName("/blog/dispo-und-schulden")}</TL>. Dieselbe Frage für Käufe an der Kasse beantwortet{" "}
            <TL to="/blog/ratenzahlung-haram">{beitragName("/blog/ratenzahlung-haram")}</TL>.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.praktisch.id}>{H.praktisch.text}</H2>
        <Fliesstext>
          <ul>
            <li>
              <strong>Eine Debitkarte zu einem Konto ohne Zinsen nehmen.</strong> Damit ist der Alltag vollständig abgedeckt.
            </li>
            <li>
              <strong>Nachsehen, was du hast.</strong> Auf der Karte oder im Vertrag steht Debit oder Credit. Das Visa-Logo sagt nichts.
            </li>
            <li>
              <strong>Für Reisen eine zweite Debitkarte einer anderen Bank mitnehmen,</strong> statt für den Ausnahmefall eine Kreditkarte zu beantragen.
            </li>
            <li>
              <strong>Bei Mietwagen vorher fragen,</strong> ob eine Kaution per Debitkarte oder in bar möglich ist. Manche Anbieter machen das, es steht nur nie auf der Startseite.
            </li>
            <li>
              <strong>Keine Teilzahlungsfunktion aktivieren, unter keinen Umständen.</strong> Das ist der Punkt, an dem aus einer Karte ein teurer Kredit wird.
            </li>
            <li>
              <strong>Keine Karte wegen Meilen, Punkten oder Versicherungen.</strong> Das ist Bequemlichkeit, keine Dringlichkeit.
            </li>
            <li>
              <strong>Wenn es in deiner Lage wirklich nicht ohne Kreditkarte geht:</strong> Frag einen Gelehrten, dem du vertraust. Entscheide es nicht allein.
            </li>
          </ul>
          <p>
            Du hast schon eine Kreditkarte und willst sie kündigen? Zahl erst die offene Abrechnung vollständig und kündige dann schriftlich. Prüf danach, ob am Girokonto noch ein Dispo hängt.
            Der wird beim Kündigen der Karte oft übersehen.
          </p>
          <p>
            Warum ein Zinsvertrag auch ohne gezahlte Zinsen ein Problem ist, erklärt <TL to="/blog/zinsen-im-islam">{beitragName("/blog/zinsen-im-islam")}</TL>
          </p>
        </Fliesstext>
      </section>

      <PartnerHinweis />

      <section>
        <H2 id={H.fragen.id}>{H.fragen.text}</H2>
        <FragenOffen fragen={FRAGEN} />
      </section>
      <Quellen eintraege={QUELLEN_LISTE} />
    </Base44Seite>
  </main>
);

export default KreditkarteHalal;
