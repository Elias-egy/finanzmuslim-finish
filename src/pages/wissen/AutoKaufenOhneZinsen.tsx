import Seo from "@/components/Seo";
import { BIO, INSTAGRAM, LINKEDIN_FIRMA, PROFILE, SITE, TL, Video, YOUTUBE, videoClips } from "@/components/blog/bausteine";
import { Fliesstext, FragenOffen, H2, H3, MATCH_ZIEL, RuhigeTabelle, TOP3_ZIEL, brotkrumenSchema, faqSchema, topDrei, type Frage, Quellen, quellenZitate } from "@/components/blog/bausteine2";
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
import { KAPITEL_LEASING, VIDEO_LEASING } from "@/data/blogVideos";
import { ANKER_VERGLEICH } from "@/data/ankertexte";
import { anzahl, depotAnzahl, depotOhneZinsen } from "@/data/depotRatgeber";
import { TITELBILD_F_JPG } from "@/data/titelbilder";
import { beitragName } from "@/data/wissenBeitraege";
import { Bild } from "@/components/beitrag";
import { IlluRaten } from "@/components/illu";
import { quellenVon } from "@/data/beitragQuellen";

const QUELLEN_LISTE = quellenVon("auto-kaufen-ohne-zinsen");

/**
 * /blog/auto-kaufen-ohne-zinsen, Umbau in die Form „Guide“ (SEO107 Nacht, 06.12.2026, Helfer W2, Zeile L17 der Bauliste, Blatt 05-system.md Abschnitt 3.5 und 4).
 * Hauptwort „auto kaufen ohne zinsen halal“ (210 Suchen, KD 25, Semrush) steht wortgleich vorn in Title, H1, Meta und erstem Satz (titel.tsv Z. 40, Empfehlung variante_1).
 * Die Adresse bleibt (Entscheid der Hauptsitzung 05.12.: keine Adressumzüge live stehender Seiten, nur der Title ändert sich). Das größere Wort „auto finanzieren ohne zinsen“
 * (1.000, KD 27) passt nicht mehr unter 60 Zeichen und steht darum als H2 auf der Seite; „halal auto finanzieren“ (140) und „kt bank autofinanzierung“ (210) ebenfalls als H2.
 * Zwei ki_fragen als H2 wörtlich. Aufruf-Ziel Depot-Vergleich (Bündel Depot), drei Blöcke, Karte rechts, Schluss. Gleiche Datei, gleicher Export, gleiche Adresse.
 * Alle religiösen Aussagen stammen aus Hourani Ep. 21 (Autofinanzierung, ~/hourani/positionen/autofinanzierung.md), Ep. 02 (Riba) und Ep. 13 (Darlehen), die Angaben zur KT Bank aus
 * deren eigener Seite (raw/2026-12-06-kt-bank-fahrzeugfinanzierung-seite.md), je Satz in docs/blog/pruefer-seo106/auto-kaufen-ohne-zinsen.txt.belege.md.
 * Aussagen des alten Beitrags ohne Quelle sind gestrichen oder neutral gefasst (bau-w2.md).
 */

export const PFAD = "/blog/auto-kaufen-ohne-zinsen";
const URL_VOLL = `${SITE}${PFAD}`;
const DEPOT = "/vergleich/depot";
const VEROEFFENTLICHT = { text: "05.09.2026", iso: "2026-09-05T09:00:00+02:00" };
const AKTUALISIERT = { text: "09.12.2026", iso: "2026-12-09T09:00:00+01:00" };
const RECHTSHINWEIS =
  "Angaben zum Anbietermarkt beziehen sich auf den Stand Ende 2025.";
const TABELLE_KLASSE =
  "[&_tbody_th]:font-medium [&_tbody_th]:text-[hsl(var(--blog-dunkel))] dark:[&_tbody_th]:text-foreground [&_figcaption]:mt-3 [&_figcaption]:text-[16px] [&_figcaption]:leading-6 [&_figcaption]:text-[hsl(var(--blog-text))]";

/* ------------------------------------------------------------------ */
/* Daten                                                               */
/* ------------------------------------------------------------------ */

const nr1 = topDrei()[0];
const NR_EINS = nr1.anbieter;
const NR_EINS_LOGO = { id: NR_EINS.id, name: NR_EINS.name, domain: NR_EINS.domain };
const nrEinsEtf = anzahl(NR_EINS, "halalEtfsFonds");
const orderNrEins = String(NR_EINS.werte.orderkosten ?? "").replace(/\s?€$/, " €");

const SCHLUSS = {
  titel: "Spar dein Auto im Depot an, ohne Zinsen aufs Guthaben",
  knopfText: "Ich möchte starten",
  ziel: NR_EINS.link!,
  partner: true,
};

/* ------------------------------------------------------------------ */
/* Titel, Meta                                                         */
/* ------------------------------------------------------------------ */

/** H1 nach titel.tsv Z. 40 (Spalte H1, Empfehlung variante_1): Hauptwort vorn, Jahr in der H1 (05-system Regel 4). */
export const TITEL = "Auto kaufen ohne Zinsen halal? Der komplette Guide 2026";
/**
 * Title-Tag (SEO117 Runde 4, Funnel-Landkarte Rang 20, Variante 1): Hauptwort vorn wie bisher, dazu „halal auto finanzieren“ (140, KD 10; GSC 14 Einblendungen) und
 * damit „halal auto finanzierung“ (50, GSC 12), Jahr als Frische-Zeichen, 58 Zeichen. Strategie runternischen: die allgemeinen 6.000 Suchen „auto finanzieren ohne zinsen“
 * zeigen Händler mit 0-%-Angeboten. Vorher „Auto kaufen ohne Zinsen halal? Alle Wege im Vergleich“ (titel.tsv Z. 40).
 */
export const TITLE_TAG = "Auto kaufen ohne Zinsen halal? Halal Auto finanzieren 2026";
export const META =
  "Auto kaufen ohne Zinsen halal? Bankkredit und 0 % über die Bank fallen weg. Ratenkauf beim Händler, Murabaha und der Test für echte Anbieter: so geht es.";

const H = {
  kurz: { id: "kurz-gesagt", text: "Kurz gesagt" },
  wege: { id: "auto-kaufen-ohne-zinsen-halal", text: "Auto kaufen ohne Zinsen halal: welche Möglichkeiten gibt es?" },
  bank: { id: "bank-haram", text: "Warum ist eine Autofinanzierung über die Bank haram?" },
  nullProzent: { id: "null-prozent", text: "Was steckt hinter 0 Prozent im Autohaus?" },
  finanzieren: { id: "auto-finanzieren-ohne-zinsen", text: "Wie kann ich ein Auto ohne Zinsen finanzieren?" },
  murabaha: { id: "zwischenhaendler", text: "Wie kaufst du ein Auto über einen Zwischenhändler?" },
  echt: { id: "echte-halal-finanzierung", text: "Woran erkenne ich eine echte Halal-Autofinanzierung?" },
  deutschland: { id: "halal-auto-finanzieren", text: "Gibt es in Deutschland eine halal Autofinanzierung?" },
  kt: { id: "kt-bank-autofinanzierung", text: "Kann ich über die KT Bank ein Auto finanzieren?" },
  leasing: { id: "leasing", text: "Ist Leasing eine Lösung statt Kauf?" },
  sonder: { id: "sonderfaelle", text: "Welche Sonderfälle begegnen mir beim Autokauf?" },
  sparen: { id: "sparen-ohne-zinsen", text: "Wie spare ich auf ein Auto, ohne dass Zinsen anfallen?" },
  fragen: { id: "haeufige-fragen", text: "Häufige Fragen" },
} as const;

const INHALT: InhaltEintrag[] = [
  { id: H.kurz.id, titel: H.kurz.text },
  { id: H.wege.id, titel: H.wege.text },
  { id: H.bank.id, titel: H.bank.text },
  { id: H.nullProzent.id, titel: H.nullProzent.text },
  { id: H.finanzieren.id, titel: H.finanzieren.text },
  { id: H.murabaha.id, titel: H.murabaha.text },
  { id: H.echt.id, titel: H.echt.text },
  { id: H.deutschland.id, titel: H.deutschland.text },
  { id: H.kt.id, titel: H.kt.text, tief: true },
  { id: H.leasing.id, titel: H.leasing.text },
  { id: H.sonder.id, titel: H.sonder.text },
  { id: H.sparen.id, titel: H.sparen.text },
  { id: H.fragen.id, titel: H.fragen.text },
];

/** Muster der Daten: jede fest geschriebene Aussage des Beitrags wird von den Daten getragen (Test). */
export const DATEN_AUSSAGEN = {
  "Platz 1 des Depot-Vergleichs hat einen Partnerlink": Boolean(NR_EINS.link) && nr1.platz === 1,
  "Die Halal ETFs und Fonds der Nr. 1 stehen in den Daten": nrEinsEtf != null && orderNrEins.length > 0,
  "Depots ohne Zinsen liegen unter allen Depots": depotOhneZinsen > 0 && depotOhneZinsen <= depotAnzahl,
};

/* ------------------------------------------------------------------ */
/* Fragen                                                              */
/* ------------------------------------------------------------------ */

export const FRAGEN: Frage[] = [
  {
    // SEO117 R4: Frage wortgleich aus Googles „Ähnliche Fragen“ (Funnel-Landkarte Abschnitt 4). Fundstellen: Hourani Ep. 21, 00:33:18 (Händler verkauft in Raten),
    // 00:35:58 (höherer Ratenpreis vor Vertragsschluss gestattet), 00:32:30 (0 % über die Bank bleibt haram); Murabaha wie Abschnitt „Zwischenhändler“.
    frage: "Ist es möglich, ein Auto halal zu finanzieren?",
    antwort: [
      "Ja, ohne Bank. Nach einem Gelehrten geht der Ratenkauf direkt beim Händler, auch zu einem höheren Ratenpreis, wenn er vor der Unterschrift feststeht.",
      "Eine Murabaha geht, wenn der Anbieter das Auto wirklich kauft. Ein Kredit der Bank bleibt nach ihm haram, auch mit 0 %.",
    ],
  },
  {
    frage: "Darf ein Auto in Raten teurer sein als bar?",
    antwort: [
      // Fundstelle: Hourani sagt: Es ist gestattet, einen höheren Preis zu verlangen, wenn jemand einen Ratenkauf macht, solange das vor Vertragsschluss passiert (ilmCast Folge 21)
      "Ja, wenn der Händler selbst verkauft. Ein Gelehrter sagt: Es ist gestattet, einen höheren Preis zu verlangen, wenn jemand einen Ratenkauf macht, solange das vor Vertragsschluss passiert.",
      "Du wählst einen der beiden Preise, und dabei bleibt es. Während des Vertrags kannst du nicht wechseln. Später dürfen keine zusätzlichen Kosten für verspätete Zahlung anfallen.",
    ],
  },
  {
    frage: "Muss ein muslimischer Händler mir das Auto in Raten verkaufen?",
    antwort: [
      // Fundstelle: Hourani sagt, dass ein Händler Muslim ist, heißt nicht, dass er dir das Auto in Raten verkaufen muss (ilmCast Folge 21)
      "Nein. Dass ein Händler Muslim ist, heißt nicht, dass er dir das Auto in Raten verkaufen muss. Es gehört nicht zu seinem Geschäftsmodell.",
      "Auf Bekanntschaftsebene klappt es manchmal, etwa mit einer Zahlung in drei Schritten. Fremden Käufern verkaufen Händler so eher nicht.",
    ],
  },
  {
    frage: "Zählt eine Garantieversicherung als Beweis für Eigentum?",
    antwort: [
      "Nein. Manche Anbieter verkaufen Autos nur mit einer Garantieabsicherung über eine Versicherung. Die Gewährleistung bleibt trotzdem beim Händler und nicht bei der Bank.",
      "Dann war die Bank nicht der Eigentümer, sondern nur der Geldgeber, der jetzt mehr Geld bekommen hat.",
    ],
  },
  {
    frage: "Darf ich einen Leasing-Rückläufer von der Bank in Raten kaufen?",
    antwort: [
      "Gehört das Auto nach dem Leasing wirklich der Bank und verkauft sie es dir in Raten, wäre das nach einem Gelehrten okay, weil es zwischen zwei Personen ist.",
      "Die Verträge der Banken bleiben aber problematisch, weil sie Verzugszinsen und Eigentumsvorbehalt enthalten. Lies den Vertrag, bevor du unterschreibst.",
    ],
  },
  {
    frage: "Was mache ich, wenn ich das Auto beruflich brauche?",
    antwort: [
      "Zuerst den Preis senken: Ein günstigeres Auto bar zu kaufen löst die Frage. Danach kommen der Ratenkauf direkt beim Händler und ein zinsloses Darlehen von Bekannten.",
      "Ob bei dir eine Notlage vorliegt, beurteilt nur ein qualifizierter Gelehrter, der deine Lage kennt.",
    ],
  },
  {
    frage: "Ist eine Autofinanzierung über die Bank haram?",
    antwort: [
      "Nach verbreiteter Auffassung ja. Die Bank überweist dem Händler den Kaufpreis und bekommt von dir mehr Geld zurück.",
      "Geld gegen mehr Geld ist genau die Struktur, die Gelehrte als Riba beschreiben, bei der eigenen Hausbank ebenso wie bei der Autobank eines Herstellers.",
      "Ein Angebot mit 0 % über die Bank ändert daran nichts, weil der Aufschlag dann im Kaufpreis steckt.",
    ],
  },
  {
    frage: "Woran erkenne ich, ob eine Halal-Autofinanzierung echt ist?",
    antwort: [
      "An der Gewährleistung. Frag, an wen du dich bei einem Mangel am Auto wendest. Ist das der Anbieter, war er Eigentümer und Verkäufer.",
      "Ist es das Autohaus, hat der Anbieter nur Geld gegeben. Dann ist es ein umbenanntes Darlehen.",
    ],
  },
  {
    frage: "Halal Finanzierung Auto: gibt es das in Deutschland?",
    antwort: [
      "Ein Gelehrter kannte Ende 2025 in Deutschland kein Unternehmen, das ihm gezeigt hat, dass es ein Auto halal finanziert. Möglich wäre ein solches Angebot.",
      "Behauptet jemand, eine Halal-Fahrzeugfinanzierung anzubieten, frag nach dem Zertifikat einer anerkannten Stelle.",
    ],
  },
  {
    frage: "Ist Leasing die bessere Lösung als der Kauf?",
    antwort: [
      "Leasing ist Miete und wird deshalb anders beurteilt als ein Kredit. Es hat aber eigene Probleme, vor allem die Frage, wer bei einem unverschuldeten Schaden haftet.",
      "Ob ein konkreter Leasingvertrag geht, hängt an fünf Punkten im Vertrag und wird im Beitrag zum Leasing durchgegangen.",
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
      video: { "@id": `${URL_VOLL}#video` },
    },
    {
      "@type": "VideoObject",
      "@id": `${URL_VOLL}#video`,
      name: VIDEO_LEASING.titel,
      description: "Elias zeigt, wie Leasing als Muslim geprüft wird.",
      duration: `PT${Math.floor(VIDEO_LEASING.dauer / 60)}M${VIDEO_LEASING.dauer % 60}S`,
      hasPart: videoClips(VIDEO_LEASING.id, KAPITEL_LEASING, VIDEO_LEASING.dauer),
      thumbnailUrl: `${SITE}${VIDEO_LEASING.bild}`,
      uploadDate: VIDEO_LEASING.hochgeladen,
      embedUrl: `https://www.youtube-nocookie.com/embed/${VIDEO_LEASING.id}`,
      contentUrl: `https://www.youtube.com/watch?v=${VIDEO_LEASING.id}`,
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
      knowsAbout: ["Halal Investieren", "Islamic Finance", "Autofinanzierung", "Riba"],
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

const AutoKaufenOhneZinsen = () => (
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
      {/* Antwort zuerst: Hauptwort wortgleich vorn, Name und Zahl aus den Daten, unter 240 Zeichen. */}
      <Fliesstext>
        <p data-antwort-zuerst="">
          Auto kaufen ohne Zinsen halal? Über einen Bankkredit nach einer Gelehrtenquelle nicht, auch nicht mit 0 %.
        </p>
        <p>Bar bezahlen, der Ratenkauf direkt beim Händler und Murabaha gehen, wenn der Anbieter das Auto wirklich besitzt.</p>
        <p>
          Alle {depotAnzahl} Depots mit Kosten siehst du unter <TL to={DEPOT}>{ANKER_VERGLEICH[DEPOT]}</TL>.
        </p>
      </Fliesstext>

      <section>
        <H2 id={H.kurz.id}>{H.kurz.text}</H2>
        <Fliesstext>
          <ul>
            <li>
              <strong>Bank:</strong> Eine Autofinanzierung über die eigene Bank oder die Bank des Herstellers ist nach einem Gelehrten haram, auch mit 0 % über die Bank.
            </li>
            <li>
              <strong>Ratenkauf:</strong> Beim Händler ohne Bank darf der Ratenpreis höher sein als der Barpreis, wenn er vor Vertragsschluss feststeht.
            </li>
            <li>
              <strong>Murabaha:</strong> Möglich, wenn der Anbieter das Auto wirklich kauft und Eigentümer wird. Die Gewährleistung zeigt, ob er es ist.
            </li>
            <li>
              <strong>Anbieter:</strong> Ein Gelehrter kannte Ende 2025 in Deutschland kein Unternehmen, das ihm gezeigt hat, dass es ein Auto halal finanziert.
            </li>
            <li>
              <strong>Ansparen:</strong> {depotOhneZinsen} von {depotAnzahl} Depots in unserem Vergleich nutzt du ohne Zinsen auf dem Guthaben.
            </li>
          </ul>
        </Fliesstext>
      </section>

      {/* Aufruf 1 (05-system Regel 15 a): Top 3 der Depots, führt zum Freebie. */}
      <Base44Aufruf erster form="top3" titel={`Meine Top 3 Halal-Depots aus ${depotAnzahl}`} knopfText="Zu meiner Top 3" ziel={TOP3_ZIEL} stelle="text-frueh" />

      <section>
        <H2 id={H.wege.id}>{H.wege.text}</H2>
        <Fliesstext>
          <p>
            Es gibt fünf Wege, ein Auto zu bezahlen. Zwei führen über einen Zinskredit, drei nicht.
          </p>
          <p>Die Tabelle zeigt, wer dir bei jedem Weg das Geld gibt und wie er islamisch eingeordnet wird.</p>
        </Fliesstext>
        {/* Fundstelle der Quelle unter der Tabelle: ilmCast Folge 21 */}
        <div className={TABELLE_KLASSE}>
          <RuhigeTabelle
            merkmalTitel="Weg"
            kompakt
            beschriftung="Die fünf Wege, ein Auto zu bezahlen, und wie sie islamisch eingeordnet werden"
            spalten={["Wer gibt dir das Geld?", "Einordnung"]}
            zeilen={[
              { schluessel: "bar", merkmal: "Bar kaufen", werte: ["Niemand, du zahlst selbst.", "Erlaubt."] },
              { schluessel: "raten", merkmal: "Ratenkauf beim Händler", werte: ["Der Händler selbst.", "Gestattet, wenn der Preis vor Vertragsschluss feststeht."] },
              { schluessel: "murabaha", merkmal: "Murabaha", werte: ["Ein Unternehmen, das das Auto kauft und weiterverkauft.", "Möglich, wenn es wirklich Eigentümer wird."] },
              { schluessel: "bank", merkmal: "Kredit der Bank", werte: ["Deine Bank oder die Bank des Herstellers.", "Haram."] },
              { schluessel: "null", merkmal: "0 % über die Bank", werte: ["Eine Bank, der Zins steckt im Preis.", "Haram."] },
            ]}
            quelle="Quelle: die Gelehrtenquelle unten im Beitrag, Stand Ende 2025."
          />
        </div>
        <Fliesstext>
          <p>Wenn dir jemand Geld gibt, damit du das Auto bezahlen kannst, und mehr Geld zurückhaben will, ist das ein verzinstes Darlehen.</p>
          <p>Wenn dir jemand das Auto gibt und dafür in Raten bezahlt werden will, ist das ein Kaufvertrag. Der Unterschied sieht auf dem Kontoauszug fast gleich aus und ist islamisch der ganze Unterschied.</p>
          <p>Die drei Wege ohne Zinskredit stehen unten Schritt für Schritt. Was hinter den zwei anderen steckt, siehst du in den nächsten Abschnitten.</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.bank.id}>{H.bank.text}</H2>
        <Fliesstext>
          <p>Die klassische Autofinanzierung ist ein verzinster Kredit. Eine Bank gibt dir Geld, und du zahlst es ihr mit mehr Geld zurück.</p>
          <p>Eine Gelehrtenquelle sagt, im Endeffekt ist es haram, ein Auto über eine hausinterne oder eine externe Bank zu finanzieren.</p>
          <p>Läuft es über eine externe Bank, ist es nach ihm Riba, ganz klar und haram.</p>
          <p>Bei der Autobank eines Herstellers gibt es unter Gelehrten eine Debatte. Es geht darum, ob eine Tochterbank eine eigene Person ist oder nur der Geldbeutel des Konzerns.</p>
          <p>Wäre sie nur der Geldbeutel des Konzerns, wäre es kein Geschäft zwischen zwei Personen und damit keine Riba im engeren Sinn.</p>
          <p>Beide Auffassungen kommen beim Käufer trotzdem am selben Punkt heraus. Der Vertrag enthält in beiden Fällen einen Zinssatz, Verzugszinsen und einen Eigentumsvorbehalt: Das Auto gehört bis zur letzten Rate der Bank.</p>
          <p>Er bleibt deshalb auch dann nicht in Ordnung, wenn die Riba-Frage im Konzern offen bleibt.</p>
          <p>Im Autohaus begegnet dir die Debatte so: Manche Verkäufer sagen, die Hausbank sei nur der Hersteller selbst und deshalb unproblematisch. Das ändert nichts an dem Papier, das du unterschreibst.</p>
          <p>
            Wie das Verbot begründet wird, steht unter <TL to="/blog/zinsen-im-islam">{beitragName("/blog/zinsen-im-islam")}</TL>.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.nullProzent.id}>{H.nullProzent.text}</H2>
        <Fliesstext>
          <p>Ein Ausweg ist es nicht, wenn eine Bank dahintersteht. Ein Gelehrter nennt die Masche mit der Null-Prozent-Aktion auch haram.</p>
          <p>Bei dieser Masche rechnet das Autohaus aus, was die Bank an Zinsen verdient hätte, und schlägt diesen Betrag auf den Kaufpreis auf.</p>
          {/* Das Beispiel stammt von Hourani: */}
          <p>Ein Beispiel dazu:</p>
          <ul>
            <li>Das Auto kostet 10.000 Euro.</li>
            <li>Die Bank hätte 2.000 Euro an Zinsen verdient.</li>
            <li>Im Angebot kostet das Auto 12.000 Euro bei einem Zinssatz von 0 %.</li>
          </ul>
          <p>Weil da 0 % Zinsen steht, denken die Leute, es sei halal. Das ist nicht so, es bleibt trotzdem haram, sagt er.</p>
          <p>Der Grund: Es ist egal, ob der Aufschlag als jährlicher Prozentsatz läuft oder gleich im Preis steht. Die Bank gibt Geld und bekommt mehr Geld zurück.</p>
          <p>
            Ein höherer Preis allein ist es nicht. Beim Ratenkauf direkt beim Händler ist er gestattet.
          </p>
          <p>
            Ob eine 0 % Finanzierung haram ist, hängt also daran, ob eine Bank dir das Geld gibt. Mehr dazu steht unter <TL to="/blog/ratenzahlung-haram">{beitragName("/blog/ratenzahlung-haram")}</TL>.
          </p>
        </Fliesstext>
      </section>

      {/* Aufruf 2: Selbsttest, führt zum Check der Depots. */}
      <Base44Aufruf form="match" titel={selbsttestTitel("depot", depotAnzahl)} knopfText={SELBSTTEST_TEXT} ziel={MATCH_ZIEL} stelle="text-kurz" />

      <section>
        <H2 id={H.finanzieren.id}>{H.finanzieren.text}</H2>
        <Fliesstext>
          <p>
            Ein Auto finanzieren ohne Zinsen geht am einfachsten ohne Bank: Du kaufst direkt beim Händler. Er macht den Vertrag mit dir und verkauft dir das Auto in Ratenzahlung.
          </p>
          <p>Der Preis in Raten darf höher sein als der Barpreis. Das Auto kostet zum Beispiel 10.000 Euro bar oder 12.000 Euro, wenn du in Raten zahlst.</p>
          <p>Der wesentliche Unterschied zum Kredit: Die 12.000 Euro sind der Kaufpreis des Autos selbst. Sie bleiben über die gesamte Laufzeit gleich.</p>
          <p>Zeit darf in einem Kaufvertrag Geld kosten, weil der Händler länger auf sein Geld wartet und in der Zwischenzeit das Auto nicht mehr hat.</p>
          <p>Drei Punkte müssen stimmen:</p>
          <ol>
            <li>
              <strong>Der Preis steht vor der Unterschrift fest.</strong> Der Händler nennt beide Preise, bevor irgendetwas unterschrieben wird. Ein Aufschlag, der erst später dazukommt, ist nicht erlaubt.
            </li>
            <li>
              <strong>Du entscheidest dich einmal.</strong> Du wählst einen der beiden Preise, und dabei bleibt es. Ein Wechsel während der Laufzeit oder ein Preis, der sich mit der Zeit verändert, macht aus dem Kaufvertrag wieder ein Zinsgeschäft.
            </li>
            <li>
              <strong>Später zahlen darf nichts kosten.</strong> Bei Verzug darf keine Gebühr und kein Aufschlag anfallen, der sich nach der Verzugsdauer richtet. Genau das ist der Punkt, an dem viele sonst ordentliche Verträge kippen.
            </li>
          </ol>
        </Fliesstext>
        <Bild text="Ein Beispiel mit kleineren Zahlen: ein Preis in bar, ein höherer in Raten. Beide stehen vor der Unterschrift fest, du wählst einmal.">
          <IlluRaten />
        </Bild>
        <H3 id="warum-kaum-ein-haendler">Warum bietet das kaum ein Händler an?</H3>
        <Fliesstext>
          <p>Weil er sein Geld erst nach und nach zurückbekommt. Dadurch verliert er seine Liquidität. Er will das Geld sofort haben, um neue Autos einzukaufen.</p>
          <p>Dazu kommen Erinnerungen und Mahnungen, wenn jemand nicht zahlt. Banken machen das als Tagesgeschäft, Händler nicht.</p>
          <p>Ein muslimischer Händler muss dir das Auto deshalb nicht in Raten verkaufen. Es gehört nicht zu seinem Geschäftsmodell.</p>
          <p>Auf Bekanntschaftsebene klappt es manchmal, etwa mit einer Zahlung in drei Schritten. Fragen kostet nichts.</p>
          <p>Brauchst du Geld, ist ein zinsloses Darlehen von Bekannten die bessere Version.</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.murabaha.id}>{H.murabaha.text}</H2>
        <Fliesstext>
          <p>Bei einer Murabaha kauft ein Unternehmen das Auto, das du haben willst, und verkauft es dir mit einem Aufschlag in Raten weiter.</p>
          <p>Das ist das, was ein ganz normaler Händler macht. Der Fachname lautet al-Murabaha lil-amir bi-sch-schira.</p>
          <p>Murabaha kommt von Ribh, das heißt Gewinn. Es ist ein Weiterverkauf mit einem Gewinnaufschlag für den, der einen Auftrag gibt, etwas zu kaufen.</p>
          <p>So läuft es ab:</p>
          <ol>
            <li>
              <strong>Du suchst dir ein Auto aus.</strong> Du kommst und möchtest ein bestimmtes Auto haben.
            </li>
            <li>
              <strong>Das Unternehmen kauft es.</strong> Es zahlt den Kaufpreis und wird vollständiger Eigentümer. Nicht auf dem Papier, sondern wirklich: Es trägt ab jetzt das Risiko am Auto.
            </li>
            <li>
              <strong>Es verkauft es dir weiter.</strong> Mit einem offengelegten Aufschlag und in Raten. Du weißt, was das Auto gekostet hat und was der Aufschlag ist. Beides steht vor der Unterschrift fest.
            </li>
          </ol>
          <p>Bei Autos ist das einfacher als bei Immobilien. Die Steuern zahlt erst der Endverbraucher bei der Anmeldung, nicht der Zwischenhändler.</p>
          <p>Es ist eine Möglichkeit, die existiert und die auch nach deutschem Recht möglich wäre.</p>
          <p>In der arabischen und islamischen Welt laufen die meisten Fahrzeugfinanzierungen über Murabaha.</p>
          <p>Ein Beteiligungsmodell wie die abnehmende Musharaka wäre bei Autos theoretisch möglich. Die Rentabilität ist aber sehr gering.</p>
          <p>Ein Auto hat viele laufende Kosten, die der Partner mittragen müsste. Dazu kommt der hohe Wertverlust, vor allem bei Neuwagen.</p>
          <p>
            Wie die abnehmende Musharaka und die Murabaha unter ihren Bedingungen beim Haus funktionieren, steht unter <TL to="/blog/haus-kaufen-ohne-zinsen">{beitragName("/blog/haus-kaufen-ohne-zinsen")}</TL>.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.echt.id}>{H.echt.text}</H2>
        <Fliesstext>
          <p>An der Gewährleistung. Diese Gewährleistungsgarantie muss der Verkäufer tragen.</p>
          <p>Ist die Bank wirklich Eigentümerin, gehst du bei einem Mangel zur Bank und nicht zum Händler.</p>
          <p>Frag den Anbieter deshalb: Wenn mit dem Auto etwas passiert, zu wem gehe ich? An solchen Fragen lassen sich die Haftungs- und Eigentumsverhältnisse festmachen.</p>
          <p>Eine Garantieabsicherung über eine Versicherung ändert daran nichts. Die Gewährleistung bleibt beim Händler, die Bank war dann nur Geldgeber.</p>
          <p>Hat der Anbieter das Auto nie besessen, hat er dir kein Auto verkauft, sondern Geld geliehen. Dann ist der Aufschlag Zins, egal wie er im Vertrag heißt.</p>
        </Fliesstext>
        {/* Quelle: Sheikh Ibrahim Hourani, ilmCast Folge 21, Stand Ende 2025. */}
        <div className={TABELLE_KLASSE}>
          <RuhigeTabelle
            merkmalTitel="Frage"
            kompakt
            beschriftung="Ein echter Verkauf gegen ein umbenanntes Darlehen, an vier Fragen geprüft"
            spalten={["Echter Verkauf", "Umbenanntes Darlehen"]}
            zeilen={[
              { schluessel: "eigentum", merkmal: "Wem gehört das Auto zuerst?", werte: ["Dem Anbieter: Er kauft es und wird vollständiger Eigentümer.", "Dem Händler: Der Anbieter überweist nur Geld."] },
              { schluessel: "mangel", merkmal: "Wohin gehst du bei einem Mangel?", werte: ["Zum Anbieter als Verkäufer.", "Zum Autohaus."] },
              { schluessel: "vertrag", merkmal: "Was steht im Vertrag?", werte: ["Einkaufspreis und Aufschlag, beides offen.", "Nur andere Wörter: Statt Zins steht dort Profit."] },
              { schluessel: "verzug", merkmal: "Was passiert bei einer späten Zahlung?", werte: ["Der Preis ändert sich nicht mehr, egal wie lange du zahlst.", "Es gibt eine Klausel für den Fall, dass du zu spät zahlst."] },
            ]}
          />
        </div>
        <Fliesstext>
          <p>Vor Verträgen, in denen nur das Wort Zins durch Profit ersetzt wurde und so getan wird, als ob, warnt ein Gelehrter. Er nennt das die Katastrophe.</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.deutschland.id}>{H.deutschland.text}</H2>
        <Fliesstext>
          <p>Nicht als geprüftes Angebot, soweit ein Gelehrter es kennt. Sein Stand Ende 2025: Er kennt kein Unternehmen, das halal ein Auto finanziert.</p>
          <p>Es gibt Unternehmen, die es behaupten. Ein Anbieter, der von einem Gelehrten begleitet wurde, existiert nicht mehr.</p>
          <p>Er hat Anbieter selbst angeschrieben und sehr oft keine Antwort bekommen. Einmal hieß es nur, er solle in die FAQ auf der Website schauen.</p>
          <p>Es wäre möglich, so ein Unternehmen zu gründen. Er hofft, dass irgendwann eines kommt, das sich Halal-Autofinanzierungen zum Ziel macht.</p>
          <p>Man kann nach seinen Worten nicht darauf hoffen, dass man zufällig ein Halal-Produkt findet. Es braucht jemanden, der es zertifiziert.</p>
          <p>
            <strong>Behauptet jemand, eine Halal-Fahrzeugfinanzierung anzubieten, frag nach dem Zertifikat.</strong>
          </p>
          <p>Es muss von einer qualifizierten Stelle stammen, hinter der vertrauenswürdige Gelehrte stecken. Hat es keins, sagt er: Finger weg davon.</p>
          <p>Der Grund: Der Name Halal ist in Deutschland nicht geschützt.</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.kt.id}>{H.kt.text}</H2>
        <Fliesstext>
          <p>
            Was die KT Bank über sich sagt, liest du hier: <TL to="/blog/islamische-bank-deutschland">{beitragName("/blog/islamische-bank-deutschland")}</TL>.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.leasing.id}>{H.leasing.text}</H2>
        <Fliesstext>
          <p>Leasing ist kein Kredit, sondern Miete, und wird deshalb anders beurteilt. Der Knackpunkt ist, wer bei einem Schaden haftet. Der halal Weg ist meist ein Auto-Abo.</p>
          <p>Wie Leasing geprüft wird und was das Auto-Abo ist, zeige ich dir im Video.</p>
        </Fliesstext>
        <Video id={VIDEO_LEASING.id} titel={VIDEO_LEASING.titel} bild={VIDEO_LEASING.bild} kapitel={KAPITEL_LEASING} />
        <Fliesstext>
          <p>
            Wie du einen Leasingvertrag Punkt für Punkt prüfst, steht unter <TL to="/blog/ist-leasing-haram">{beitragName("/blog/ist-leasing-haram")}</TL>.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.sonder.id}>{H.sonder.text}</H2>
        <Fliesstext>
          <p>Vier Fälle begegnen dir im Autohaus oder in Angeboten.</p>
          <ul>
            <li>
              <strong>Leasing-Rückläufer der Bank:</strong> Gehört das Auto wirklich der Bank und verkauft sie es in Raten, wäre das nach einem Gelehrten okay. Ihre Verträge bleiben problematisch, weil sie Verzugszinsen und Eigentumsvorbehalt enthalten.
            </li>
            <li>
              <strong>Ballonrate und Schlussrate:</strong> Niedrige Monatsraten und am Ende eine höhere Schlussrate. Steht eine Bank dahinter, bleibt es ein verzinstes Darlehen. Kommt der Vertrag vom Händler ohne Bank, gelten die drei Punkte des Ratenkaufs.
            </li>
            <li>
              <strong>Leasing statt Kauf:</strong> Leasing ist kein Kredit, sondern Miete, und wird anders beurteilt. Der Knackpunkt ist, wer bei einem Schaden haftet, den niemand verschuldet hat. Das steht unter <TL to="/blog/ist-leasing-haram">{beitragName("/blog/ist-leasing-haram")}</TL>.
            </li>
            <li>
              <strong>Der Händler vermittelt dir die Bank:</strong> Kommt das Geld von einer Bank und bekommt der Händler dafür eine Provision, ist es eine Bankfinanzierung mit einem Verkäufer als Vermittler.
            </li>
          </ul>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.sparen.id}>{H.sparen.text}</H2>
        <Fliesstext>
          <p>
            Du legst das Geld in ein Depot oder Konto, auf dem dein Guthaben keine Zinsen bekommt. In unserem Vergleich liegt {NR_EINS.name} auf Platz {nr1.platz} von {depotAnzahl} Depots.
          </p>
          <p>
            {depotOhneZinsen} von {depotAnzahl} Depots nutzt du ohne Zinsen auf dem Guthaben.
          </p>
          <p>Brauchst du das Geld in den nächsten ein, zwei Jahren, liegt es auf einem Girokonto ohne Zinsen sicher. Hast du mehr Zeit, kann es im Depot arbeiten.</p>
          {/* SEO117 Runde 8 (interne Links): Kontextlink auf eine schwach verlinkte Geldseite, Linktext = Name aus dem Register (beitragName). */}
          <p>
            Was ein Girokonto ohne Zinsen ausmacht: <TL to="/blog/girokonto-ohne-zinsen">{beitragName("/blog/girokonto-ohne-zinsen")}</TL>.
          </p>
          <p>Praktisch gehen die meisten diese Wege, in dieser Reihenfolge:</p>
          <ol>
            <li>Ein günstigeres Auto bar kaufen. Das ist der Weg ohne Kleingedrucktes.</li>
            <li>Sparen und später bar kaufen. Bis dahin ein sehr günstiges Fahrzeug fahren oder öffentliche Verkehrsmittel nutzen.</li>
            <li>Den Händler nach einem Ratenkauf ohne Bank fragen. Beim kleinen Gebrauchtwagenhändler klappt das eher als beim Vertragshaus.</li>
            <li>Ein zinsloses Darlehen im Umfeld, bei Familie oder Freunden, ohne Aufschlag.</li>
            <li>Ein Auto von privat kaufen und in Raten zahlen, wenn der Verkäufer mitmacht. Selten, aber islamisch unproblematisch.</li>
          </ol>
          <p>Keine Bankfinanzierung, auch nicht mit 0 % über die Bank. Keine Halal-Finanzierung ohne Zertifikat einer anerkannten Stelle.</p>
          <p>
            Wann du den gesamten Kaufpreis ohne Kredit bar zahlen kannst, rechnet dir der <TL to="/sparzielrechner">Sparrechner</TL> aus.
          </p>
          <p>
            Prüf auch den Vertrag, den du im Autohaus bekommst: Der <TL to="/vorlagen/vertrags-ampel/voll-6kd2">Halal Vertrags-Check</TL> ordnet Kredit, Ratenkauf und Leasing ein.
          </p>
          <p>Ein Auto hat laufende Kosten: Versicherung, Tankkosten, Steuern und eventuell Reparaturen. Plane sie neben der Rate mit ein.</p>
          <p>
            Zur Versicherung steht mehr unter <TL to="/blog/sind-versicherungen-haram">{beitragName("/blog/sind-versicherungen-haram")}</TL>.
          </p>
          <p>Der Preisunterschied zwischen Neu- und Gebrauchtwagen ist extrem. Ein Gebrauchtwagen kostet nach einer Schätzung 10 bis 15 % weniger.</p>
          <p>Wie du als Anfänger mit dem Anlegen anfängst, steht unter <TL to="/blog/halal-investieren">{beitragName("/blog/halal-investieren")}</TL>.</p>
        </Fliesstext>
      </section>

      {/* Aufruf 3: Platz 1 des Depot-Vergleichs, direkt zum Partner. Danach kein Aufruf mehr (05-system Regel 15 c). */}
      <Base44Aufruf
        form="eins"
        titel={`Platz ${nr1.platz} von ${depotAnzahl} Depots: ${NR_EINS.name}`}
        satz={nrEinsEtf ? `${nrEinsEtf.x} von ${nrEinsEtf.y} Halal ETFs und Fonds, Order ab ${orderNrEins}.` : undefined}
        knopfText={`Zu ${NR_EINS.name}`}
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

export default AutoKaufenOhneZinsen;
