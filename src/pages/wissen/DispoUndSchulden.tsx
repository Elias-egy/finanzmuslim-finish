import Seo from "@/components/Seo";
import { BIO, INSTAGRAM, LINKEDIN_FIRMA, PROFILE, SITE, TL, Video, YOUTUBE } from "@/components/blog/bausteine";
import { VIDEO_SCHULDEN } from "@/data/blogVideos";
import { Fliesstext, FragenOffen, H2, RuhigeTabelle, brotkrumenSchema, faqSchema, type Frage, Quellen, quellenZitate } from "@/components/blog/bausteine2";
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
import { giroOhneDispo } from "@/data/giroRatgeber";
import { TITELBILD_F_JPG } from "@/data/titelbilder";
import { TOP3_ZIEL_KONTO } from "@/config/top3Ziel";
import { ANKER_GIRO, GIRO, GIRO_LOGOS, MATCH_ZIEL_KONTO, NR_EINS, NR_EINS_LOGO, daten, giroAnzahl, platzVon, w } from "@/pages/blog/bankDaten";
import { beitragName } from "@/data/wissenBeitraege";
import { quellenVon } from "@/data/beitragQuellen";

const QUELLEN_LISTE = quellenVon("dispo-und-schulden");

/**
 * /blog/dispo-und-schulden, Umbau in die Form „Wissensbeitrag und Erklärer“ (SEO107 Nacht, 06.12.2026, Helfer W4, Zeile L31 der Bauliste,
 * Blatt 05-system.md Abschnitt 3.4 und 4): Hauptwort „dispo kündigen“ (20 Suchen im Monat, Semrush) wortgleich vorn in Title, H1 und erstem Satz,
 * Nebenwort „dispo sperren“ (20) im Text, Antwort zuerst, drei Aufrufe zum Girokonto-Vergleich (Top 3, Selbsttest, Platz 1), Karte rechts, Schluss.
 * Gleiche Datei, gleicher Export, gleiche Adresse. Zahlen kommen aus dem Girokonto-Vergleich (giroRatgeber, bankDaten), nie von Hand.
 * Religiöse Aussagen sind die des alten Beitrags in der Sache gleich, jede mit ihrer Quelle (Sheikh Ibrahim Hourani, ilmCast Ep. 10 und 13,
 * docs/blog/pruefer-seo106/dispo-und-schulden.txt.belege.md); neu ist keine. Nach P2b (06.12.2026) ist der alte Beitrag (git c9296714) das Maß: „verpflichtet“ steht wieder
 * nur dort, wo es alt stand (Weg 1 Schritt 1, FAQ), nicht als H2. Notiz: Vault data/seo/nacht-2026-12-06/bau-w4.md.
 */

const PFAD = "/blog/dispo-und-schulden";
const URL_VOLL = `${SITE}${PFAD}`;
const VEROEFFENTLICHT = { text: "05.09.2026", iso: "2026-09-05T09:00:00+02:00" };
const AKTUALISIERT = { text: "09.12.2026", iso: "2026-12-09T09:00:00+01:00" };
const RECHTSHINWEIS =
  "Die genannten monatlichen Beträge sind grobe Einschätzungen. Wer überschuldet ist, sucht zusätzlich eine anerkannte Schuldnerberatung auf.";
const TABELLE_KLASSE =
  "[&_tbody_th]:font-medium [&_tbody_th]:text-[hsl(var(--blog-dunkel))] dark:[&_tbody_th]:text-foreground [&_figcaption]:mt-3 [&_figcaption]:text-[16px] [&_figcaption]:leading-6 [&_figcaption]:text-[hsl(var(--blog-text))]";

const SCHLUSS = {
  titel: "Raus aus dem Dispo: ein Konto ohne Dispo und ohne Zinsen, für jeden kostenlos",
  knopfText: "Ich möchte starten",
  ziel: NR_EINS.link!,
  partner: true,
};

/* ------------------------------------------------------------------ */
/* Daten                                                               */
/* ------------------------------------------------------------------ */

/** Räumt die Nr. 1 des Girokonto-Vergleichs laut Anbieter ab Start keinen Dispo ein? Der Antwortsatz und der Platz-1-Block sagen es nur dann. */
const NR_EINS_OHNE_DISPO = w(daten(NR_EINS.id), "keinDispoAbStart") === "gut";

export const DATEN_AUSSAGEN = {
  zaehlerAusDenDaten: giroOhneDispo > 0 && giroOhneDispo <= giroAnzahl,
  nrEinsOhneDispo: NR_EINS_OHNE_DISPO,
};

/* ------------------------------------------------------------------ */
/* Titel, Meta                                                         */
/* ------------------------------------------------------------------ */

/** H1: Hauptwort „Dispo kündigen“ vorn (Bauliste L31), das Jahr nur in der H1 (05-system Regel 4, Muslim-Thema). */
export const TITEL = "Dispo kündigen 2026: Die zwei Wege aus dem Minus";
export const TITLE_TAG = "Dispo kündigen: Die zwei Wege aus dem Minus";
export const META = `Dispo kündigen: Auf null zu kommen reicht nicht. ${giroOhneDispo} von ${giroAnzahl} Girokonten räumen dir ab Start keinen Dispo ein. Sieh die zwei Wege aus dem Minus im Überblick.`;

const H = {
  kurz: { id: "kurz-gesagt", text: "Kurz gesagt" },
  null: { id: "dispo-auf-null", text: "Warum reicht es nicht, den Dispo auf null zu bringen?" },
  kuendigen: { id: "dispo-kuendigen", text: "Wie kann ich meinen Dispo kündigen oder sperren?" },
  berater: { id: "bankberater", text: "Was sagt der Bankberater, wenn ich kündigen will?" },
  schritte: { id: "in-schritten-heraus", text: "Wie komme ich in Schritten aus dem Minus?" },
  verboten: { id: "schulden-verboten", text: "Sind Schulden im Islam verboten?" },
  reihenfolge: { id: "reihenfolge", text: "In welcher Reihenfolge zahle ich mehrere Schulden zurück?" },
  vorbeugen: { id: "vorbeugen", text: "Wie verhindere ich, dass ich wieder ins Minus rutsche?" },
  fragen: { id: "haeufige-fragen", text: "Häufige Fragen zu Dispo und Schulden" },
} as const;

const INHALT: InhaltEintrag[] = [
  { id: H.kurz.id, titel: H.kurz.text },
  { id: H.null.id, titel: H.null.text },
  { id: H.kuendigen.id, titel: H.kuendigen.text },
  { id: H.berater.id, titel: H.berater.text },
  { id: H.schritte.id, titel: H.schritte.text },
  { id: H.verboten.id, titel: H.verboten.text },
  { id: H.reihenfolge.id, titel: H.reihenfolge.text },
  { id: H.vorbeugen.id, titel: H.vorbeugen.text },
  { id: H.fragen.id, titel: H.fragen.text },
];

/* ------------------------------------------------------------------ */
/* Fragen                                                              */
/* ------------------------------------------------------------------ */

export const FRAGEN: Frage[] = [
  {
    frage: "Ist ein Dispokredit haram?",
    antwort: [
      "Ihn zu nutzen schon, weil auf jeden Tag im Minus Zinsen anfallen. Damit entsteht nicht einmal eine Zinsschuld, sondern mit jedem erneuten Ins-Minus-Gehen eine neue.",
      "Der eingeräumte Rahmen allein kostet nichts, ist aber die offene Tür dorthin, weshalb Gelehrte empfehlen, ihn zu kündigen.",
    ],
  },
  {
    frage: "Muss ich mein Gold verkaufen, um den Dispo zu tilgen?",
    antwort: [
      "Nach verbreiteter Auffassung ja. Wer Vermögen hat, sei es Schmuck, altes Mahr-Gold oder eine Rücklage, ist verpflichtet, es einzusetzen, um aus der Zinsschuld herauszukommen.",
      "Das Argument, es sei eine Sparanlage, zählt dabei nicht, denn eine Rücklage neben einer laufenden Zinsschuld schiebt das Problem nur auf.",
    ],
  },
  {
    frage: "Reicht es, den Dispo auf null zu bringen?",
    antwort: [
      "Nein. Solange der Rahmen besteht, kannst du jederzeit wieder ins Minus gehen, und jedes erneute Ins-Minus-Gehen ist eine neue Zinsschuld.",
      "Der Rahmen muss aktiv gekündigt werden, mit dem Wechsel vom Kontokorrentkonto auf ein Girokonto ohne Dispo.",
    ],
  },
  {
    frage: "Wie komme ich aus dem Dispo raus?",
    antwort: [
      "Auf zwei Wegen. Der bessere löst den Dispo in einem Schritt ab, aus eigenem Vermögen oder mit einem zinslosen Darlehen von Bekannten, und kündigt ihn danach.",
      "Der zweite arbeitet dich in festen monatlichen Schritten heraus, lässt das Limit senken und kündigt am Ende ebenfalls.",
    ],
  },
  {
    frage: "Wie viel sollte ich im Monat zurückzahlen?",
    antwort: [
      "Gelehrte nennen Schritte von etwa 200 bis 300 € im Monat für eine Familie mit Kindern und etwa 400 bis 500 € für Alleinstehende oder Paare ohne Kinder. Das sind Erfahrungswerte, keine Vorgaben.",
      "Der Betrag muss über den monatlich auflaufenden Zinsen liegen, sonst sinkt das Minus nicht.",
    ],
  },
  {
    frage: "Befreit eine Privatinsolvenz von der Schuld?",
    antwort: [
      "Nach deutschem Recht endet die Forderung mit der Restschuldbefreiung. Nach Auffassung der Gelehrten befreit das im Diesseits, nicht im Jenseits.",
      "Der Grund: Eine Schuld ist das Recht eines Menschen und erlischt nur durch Zahlung oder durch Erlass des Gläubigers. Wer später wieder kann, sollte deshalb nachzahlen.",
    ],
  },
  {
    frage: "Was passiert mit meinen Schulden, wenn ich sterbe?",
    antwort: [
      "Aus dem Nachlass werden zuerst die Bestattungskosten gedeckt, danach die Schulden beglichen, und erst der Rest wird vererbt.",
      <>
        Darum gehört eine Liste deiner Schulden zu den Unterlagen, die deine Familie findet. Mehr dazu unter <TL to="/blog/erbe">{beitragName("/blog/erbe")}</TL>.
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
      video: { "@id": `${URL_VOLL}#video` },
    },
    {
      "@type": "VideoObject",
      "@id": `${URL_VOLL}#video`,
      name: VIDEO_SCHULDEN.titel,
      description: "Elias erklärt, wie du als Muslim aus den Schulden kommst, ohne etwas Verbotenes zu tun.",
      thumbnailUrl: `${SITE}${VIDEO_SCHULDEN.bild}`,
      uploadDate: VIDEO_SCHULDEN.hochgeladen,
      embedUrl: `https://www.youtube-nocookie.com/embed/${VIDEO_SCHULDEN.id}`,
      contentUrl: `https://www.youtube.com/watch?v=${VIDEO_SCHULDEN.id}`,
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
      knowsAbout: ["Halal Investieren", "Islamic Finance", "Girokonto", "Dispo", "Riba"],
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

const DispoUndSchulden = () => (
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
      fuss={
        <div className="max-w-[760px] space-y-4 text-[13px] leading-relaxed text-muted-foreground">
          <p>{RECHTSHINWEIS}</p>
        </div>
      }
    >
      {/* Antwort zuerst: Hauptwort wortgleich vorn, Name und Zahl aus den Daten, unter 300 Zeichen. */}
      <Fliesstext>
        <p data-antwort-zuerst="">
          Dispo kündigen: Auf null zu kommen reicht nicht, du kündigst den Rahmen. {giroOhneDispo} von {giroAnzahl} Konten räumen dir ab Start keinen Dispo ein.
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
              <strong>Dispo:</strong> Er wird tagesgenau verzinst, und jedes erneute Ins-Minus-Gehen ist eine neue Zinsschuld.
            </li>
            <li>
              <strong>Weg 1:</strong> Du löst den Dispo aus eigenem Vermögen oder mit einem zinslosen Darlehen ab und kündigst ihn.
            </li>
            <li>
              <strong>Weg 2:</strong> Du arbeitest dich in festen Schritten heraus, lässt das Limit senken und kündigst am Ende.
            </li>
            <li>
              <strong>Kündigen:</strong> Nur auf null zu kommen reicht nicht, solange der Rahmen steht.
            </li>
            <li>
              <strong>Schulden:</strong> Sie sind nicht verboten, aber verpönt, und sie erlöschen nur durch Zahlung oder Erlass.
            </li>
          </ul>
        </Fliesstext>
      </section>

      {/* Aufruf 1 (05-system Regel 15 a): Top 3 der Konten, führt zum Freebie. */}
      <Base44Aufruf
        erster
        form="top3"
        titel={`Meine Top 3 Konten für Muslime aus ${giroAnzahl}`}
        knopfText="Zu meiner Top 3"
        ziel={TOP3_ZIEL_KONTO}
        logos={GIRO_LOGOS}
        stelle="text-frueh"
      />

      <section>
        <H2 id={H.null.id}>{H.null.text}</H2>
        <Fliesstext>
          <p>Weil der Rahmen bleibt. Solange er eingeräumt ist, kannst du jederzeit wieder ins Minus gehen, und jedes erneute Ins-Minus-Gehen ist eine neue Zinsschuld.</p>
          <p>Der Dispo wird tagesgenau verzinst. Für jeden Tag, an dem dein Girokonto im Minus steht, entsteht ein neuer Zinsbetrag.</p>
          <p>Bei der Bank heißt der Dispo eingeräumte Kontoüberziehung. Gehst du über den vereinbarten Rahmen hinaus, ist das eine geduldete Überziehung. Auch dafür fallen Zinsen an.</p>
          <p>Es gibt keinen Freibetrag, keine Karenzzeit und keine Untergrenze.</p>
          <p>Wer dauerhaft im Minus lebt, macht damit nicht eine Zinsschuld, sondern jeden Tag eine neue. Was am Zins genau das Problem ist, steht unter <TL to="/blog/zinsen-im-islam">{beitragName("/blog/zinsen-im-islam")}</TL>.</p>
          <p>
            Welche Fehler am Anfang Geld kosten, steht unter <TL to="/blog/haeufige-fehler">{beitragName("/blog/haeufige-fehler")}</TL>.
          </p>
          <p>Der Weg heraus: vom Kontokorrentkonto auf ein Girokonto wechseln. Ohne Dispo kommst du kaum ins Minus.</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.kuendigen.id}>{H.kuendigen.text}</H2>
        <Fliesstext>
          <p>Es gibt zwei Wege aus dem Dispo. Beide enden im selben Schritt: Du kündigst den Dispo aktiv bei deiner Bank.</p>
          <p>
            Ob du den Dispo sperren kannst, etwa im Online-Banking, siehst du bei deiner Bank. Ein Dispo, den du nur nicht nutzt, bleibt eingeräumt. Es reicht nicht, ihn auf null zu
            lassen und dann mal zu schauen.
          </p>
        </Fliesstext>
        <div className={TABELLE_KLASSE}>
          <RuhigeTabelle
            merkmalTitel="Frage"
            beschriftung="Die zwei Wege aus dem Dispo nebeneinander"
            spalten={["Weg 1: ablösen und kündigen", "Weg 2: in Schritten heraus"]}
            zeilen={[
              { schluessel: "wann", merkmal: "Wann passt er?", werte: ["Du hast Vermögen oder Bekannte, die dir zinslos leihen", "Du hast beides nicht und es gibt keine andere Möglichkeit"] },
              { schluessel: "tun", merkmal: "Was tust du?", werte: ["Du löst den Dispo in einem Schritt ab", "Du senkst Ausgaben und baust das Minus in festen Beträgen ab"] },
              { schluessel: "zeit", merkmal: "Wie lange dauert es?", werte: ["Die Zinsuhr stoppt sofort", "Es dauert länger, auf null kommst du nicht in einem Monat"] },
              { schluessel: "ende", merkmal: "Was ist der letzte Schritt?", werte: ["Den Rahmen kündigen", "Bei null den Rahmen kündigen"] },
            ]}
          />
        </div>
        <Fliesstext>
          <p>Weg 1 ist die bessere Version, sagen Gelehrte: Du löst den Dispo in einem Schritt ab. So gehst du vor:</p>
          <ol>
            <li>
              <strong>Eigenes Vermögen einsetzen.</strong> Rücklagen, Goldschmuck, altes Mahr-Gold, ein Sparbuch: alles, was da ist. Gelehrte sagen deutlich: Wer Vermögen hat und im Dispo
              bleibt, ist verpflichtet, es einzusetzen.
            </li>
            <li>
              <strong>Ein zinsloses Darlehen aufnehmen.</strong> Reicht dein Vermögen nicht, frag Bekannte. Die Rückzahlung vereinbarst du mit ihnen, in Schritten oder in einem Jahr am
              Stück.
            </li>
            <li>
              <strong>Das Konto auf null bringen.</strong> Erst dann kommt der nächste Schritt.
            </li>
            <li>
              <strong>Den Dispo kündigen.</strong> Ruf bei der Bank an und sag: Ich möchte den Dispo kündigen und vom Kontokorrentkonto auf ein Girokonto wechseln.
            </li>
          </ol>
          <p>„Das ist meine Rücklage“ zählt hier nicht, denn eine Rücklage neben einer Zinsschuld ist keine Rücklage, sondern ein Aufschub.</p>
          <p>Nur auf null zu kommen reicht nicht. Solange der Rahmen steht, ist die Tür offen, und irgendwann geht jemand hindurch.</p>
        </Fliesstext>
      </section>

      {/* Aufruf 2: Selbsttest, führt zum Check der Konten. */}
      <Base44Aufruf form="match" art="konto" titel={selbsttestTitel("konto", giroAnzahl)} knopfText={SELBSTTEST_TEXT} ziel={MATCH_ZIEL_KONTO} stelle="text-kurz" />

      <section>
        <H2 id={H.berater.id}>{H.berater.text}</H2>
        <Fliesstext>
          <p>Er wird dir abraten, denn die Bank lebt von diesen Zinsen. Vielleicht hörst du, der Dispo sei gut für alle Fälle.</p>
          <p>Bleib beim Kündigen. Es ist dein Konto.</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.schritte.id}>{H.schritte.text}</H2>
        {/* SEO112 M12 (Prüfer A): Elias' Video „raus aus Schulden“ stand live auf /blog/halal-kredit, das offline geht; sonst wäre es nirgends mehr zu sehen. */}
        <Fliesstext>
          <p>Den ganzen Weg raus aus den Schulden zeige ich dir im Video.</p>
        </Fliesstext>
        <Video id={VIDEO_SCHULDEN.id} titel={VIDEO_SCHULDEN.titel} bild={VIDEO_SCHULDEN.bild} />
        <Fliesstext>
          <p>Weg 2 gilt, wenn du kein Vermögen hast und niemanden, der dir zinslos leiht. Du arbeitest dich dann selbst heraus.</p>
          <p>Plane realistisch. Du wirst nicht in einem Monat auf null kommen, denn du hast Fixkosten und laufende Ausgaben, und das Minus wächst währenddessen weiter.</p>
          <ol>
            <li>
              <strong>Ausgaben senken.</strong> Nicht alles auf einmal, aber ernsthaft: Streich Abos, Lieferdienste und Verträge, die niemand nutzt.
            </li>
            <li>
              <strong>Das Minus in festen Schritten abbauen.</strong> Gelehrte nennen etwa 200 bis 300 € im Monat für eine Familie mit Kindern und etwa 400 bis 500 € für Alleinstehende oder
              Paare ohne Kinder. Das sind Erfahrungswerte, keine Vorgaben.
            </li>
            <li>
              <strong>Das Limit senken lassen.</strong> Bist du dauerhaft unter einer Schwelle, bitte die Bank, dein Limit zu senken. Lüg dabei nicht. Eine Absprache mit einer Schuldnerberatung kannst du nennen, wenn sie stimmt.
            </li>
            <li>
              <strong>Bei null kündigen.</strong> Derselbe letzte Schritt wie bei Weg 1. Ohne ihn ist die Arbeit von Monaten nach einer teuren Reparatur wieder weg.
            </li>
          </ol>
          <p>
            Was dir im Monat frei bleibt, rechnet der <TL to="/budgetrechner">Haushaltsrechner</TL> in einer Minute aus. Dieser Teil holt dich aus dem Minus.
          </p>
          <p>
            Auf dein Minus laufen weiter Zinsen, während du tilgst. Zahlst du 100 € im Monat zurück und baust 30 € Zinsen auf, tilgst du in Wahrheit 70 €. Das Beispiel ist erfunden.
          </p>
          <p>Genau diese Differenz zieht Leute über Jahre bis an das Limit, das die Bank ihnen eingeräumt hat. Den Zinssatz findest du im Preis- und Leistungsverzeichnis deiner Bank.</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.verboten.id}>{H.verboten.text}</H2>
        <Fliesstext>
          <p>Nein. Schulden zu machen ist nicht verboten, aber auch nicht frei. Verboten ist der Zins, nicht die Schuld.</p>
          <p>Gelehrte sagen, dass das Urteil von Person zu Person abweicht und je nach Lage jedes der fünf Urteile annehmen kann.</p>
          <p>Es kann verpflichtend sein, sich Geld zu leihen, etwa um eine Familie zu ernähren. Es kann erlaubt sein. Und es kann verpönt sein.</p>
        </Fliesstext>
        <div className={TABELLE_KLASSE}>
          <RuhigeTabelle
            merkmalTitel="Lage"
            beschriftung="Wie Schulden je nach Lage meist eingeordnet werden"
            spalten={["Wie es meist eingeordnet wird"]}
            zeilen={[
              { schluessel: "grundbedarf", merkmal: "Grundbedarf, der anders nicht gedeckt werden kann", werte: ["Kann sogar Pflicht sein"] },
              { schluessel: "grund", merkmal: "Ein sachlicher Grund, mit klarer Rückzahlung", werte: ["Erlaubt"] },
              { schluessel: "gewohnheit", merkmal: "Ohne besonderen Grund, aus Gewohnheit", werte: ["Verpönt (Makruh)"] },
              { schluessel: "vorspielen", merkmal: "Für einen Lebensstandard, den man sich vorspielt", werte: ["Verpönt, und der häufigste Fall"] },
              { schluessel: "zins", merkmal: "Mit Zins, egal wofür", werte: ["Das eigentliche Verbot"] },
            ]}
          />
        </div>
        <Fliesstext>
          <p>Als Grundhaltung sagen Gelehrte: verpönt, weil Schulden gefährlich sind. Verboten sind sie nicht.</p>
          <p>Es sollte aber einen Grund geben, und man sollte sich dem Thema so weit wie möglich entziehen.</p>
          <p>
            <strong>Verpönt (Makruh):</strong> Eine Handlung, die nicht verboten ist, von der man aber besser lässt.
          </p>
          <p>Wer sie unterlässt, wird dafür belohnt; wer sie tut, wird nicht bestraft. Zwischen erlaubt und verboten liegt dieses Feld, und Schulden liegen als Grundhaltung darin.</p>
          <p>
            Eine Schuld ist das Recht eines anderen Menschen. Sie erlischt nur durch Begleichen oder durch Erlass des Gläubigers, eine dritte Möglichkeit gibt es nicht.
          </p>
          <p>
            Eine Restschuldbefreiung nach einem Insolvenzverfahren beendet die Forderung nach deutschem Recht. Nach Auffassung der Gelehrten befreit sie im Diesseits, nicht im Jenseits.
          </p>
          <p>Das ist kein Argument gegen ein Insolvenzverfahren, wenn es der einzige Weg ist. Es ist ein Argument dafür, später zu zahlen, wenn man wieder kann.</p>
          <p>
            Bei al-Buchari ist von Abu Huraira überliefert, dass Allah demjenigen erleichtert, der Schulden mit der Absicht aufnimmt, sie zurückzuzahlen, und demjenigen nicht, der sie
            ohne diese Absicht aufnimmt. Die Absicht ist also der Kern.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.reihenfolge.id}>{H.reihenfolge.text}</H2>
        <Fliesstext>
          <p>Frag bei jeder Schuld zwei Dinge: Läuft hier eine Zinsuhr, und wessen Recht ist das?</p>
          <ul>
            <li>Zuerst alles, was verzinst ist, etwa der Dispo oder ein Ratenkredit. Hier kostet jeder Tag Geld.</li>
            <li>Danach zinslose Schulden bei Menschen. Sie kosten nichts, sind aber das Recht einer Person.</li>
            <li>Kaufverträge in Raten ohne Zins laufen weiter wie vereinbart.</li>
            <li>Ein offener Mahr ist eine Schuld wie jede andere. Wer ihn versprochen hat, schuldet ihn, auch wenn nie darüber gesprochen wird.</li>
            <li>Nimm keine neue verzinste Schuld auf, um eine alte zu bedienen. Du verschiebst nur, was ohnehin fällig wird.</li>
          </ul>
          <p>Schreib auf, was du wem schuldest, mit Betrag und Datum. Nicht für die Bank, sondern für deine Familie. Was niemand weiß, kann niemand begleichen.</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.vorbeugen.id}>{H.vorbeugen.text}</H2>
        <Fliesstext>
          <p>Der Dispo entsteht selten durch eine große Ausgabe. Meist sind es drei kleine in einem Monat, in dem etwas kaputtgeht.</p>
          <ul>
            <li>Bau eine Rücklage auf, die etwa drei Monatsausgaben deckt, auf einem eigenen Konto ohne Karte.</li>
            <li>Führ ein Girokonto ohne Dispo. Ohne Rahmen kommst du kaum ins Minus.</li>
            <li>Leg Ausgaben, die sicher kommen, monatlich zurück: Versicherung, Reparaturen, Autosteuer, Reisen.</li>
            <li>
              Aktiviere bei der Kreditkarte keine Teilzahlung, sie arbeitet mit Zinsen. Mehr dazu unter <TL to="/blog/kreditkarte-halal">{beitragName("/blog/kreditkarte-halal")}</TL>.
            </li>
            <li>Spar nicht neben einer laufenden Zinsschuld. Erst tilgen, dann sparen.</li>
          </ul>
          <p>
            Welche Punkte bei einem Konto ohne Zinsen zählen, steht unter <TL to="/blog/girokonto-ohne-zinsen">{beitragName("/blog/girokonto-ohne-zinsen")}</TL>.
          </p>
          <p>
            Wie die KT Bank als einzige islamische Bank in Deutschland arbeitet, steht unter <TL to="/blog/islamische-bank-deutschland">die KT Bank als islamische Bank</TL>.
          </p>
          <p>
            <strong>Wer den Rahmen kündigt, muss nicht jeden Monat neu diszipliniert sein.</strong> Er hat die Entscheidung einmal getroffen.
          </p>
        </Fliesstext>
      </section>

      {/* Aufruf 3: Platz 1 des Girokonto-Vergleichs, direkt zum Partner. Danach kein Aufruf mehr (05-system Regel 15 c). */}
      <Base44Aufruf
        form="eins"
        titel={`Platz ${platzVon(NR_EINS.id)} von ${giroAnzahl} Konten: ${NR_EINS.name}`}
        satz={NR_EINS_OHNE_DISPO ? `${NR_EINS.name}: kein Dispo ab Start.` : undefined}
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
      <Quellen eintraege={QUELLEN_LISTE} />
    </Base44Seite>
  </main>
);

export default DispoUndSchulden;
