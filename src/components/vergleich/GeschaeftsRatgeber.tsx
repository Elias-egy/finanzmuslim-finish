import { KONTO_APP_BILDER } from "@/data/kontoAppBilder";
import { APP_BILD_QUELLE } from "@/data/depotAppBilder";
import { Link } from "react-router-dom";
import { beitragName } from "@/data/wissenBeitraege";
import { ArrowRight } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { AnbieterLogo } from "@/components/AnbieterLogo";
import { GESCHAEFT_KI_FRAGE, geschaeftKiAntwort } from "@/data/kiFragen";
import {
  RH2,
  RH3,
  RHinweis,
  RListe,
  RTabelle,
  RText,
  VergleichsRatgeber,
  VorNachteile,
  type RatgeberEintrag, AppBilder } from "./VergleichsRatgeber";
import { zahlwort } from "@/data/anzahlen";
import { ZinsCheckBlock, zinsCheckEintrag } from "./ZinsCheckBlock";
import {
  bestFuer,
  fuerWen,
  geschaeftsAnbieter,
  geschaeftsAnzahl,
  geschaeftsBuchungenFrei,
  geschaeftsFuerFreiberufler,
  geschaeftsFuerGbr,
  geschaeftsFuerGewerbe,
  geschaeftsFuerKapital,
  geschaeftsOhneEinzahlen,
  geschaeftsKostenlos,
  geschaeftsKarteOhneKredit,
  geschaeftsKt,
  geschaeftsName,
  geschaeftsOffen,
  geschaeftsOhneZinsen,
  geschaeftsSieger,
  geschaeftsTop,
  geschaeftsWasPasst,
  geschaeftsJeSuche,
  geschaeftsGmbhKostenlos,
  kontoText,
  nachteil,
  siegerMerkmale,
  vorteile,
} from "@/data/geschaeftsRatgeber";

/** „A, B und C“ */
const reihe = (namen: string[]) =>
  namen.length < 2 ? (namen[0] ?? "") : `${namen.slice(0, -1).join(", ")} und ${namen[namen.length - 1]}`;

const wert = (a: { werte: Record<string, unknown> }, k: string) => String(a.werte[k] ?? "").trim() || "Nicht angegeben";

/** Ein Halal-Merkmal aus den Daten als Wort für die Tabelle: „gut“ ist Ja, „unbekannt“ ist Offen (der Anbieter schreibt nichts Ausdrückliches). */
const merkmal = (a: { werte: Record<string, unknown> }, k: string) =>
  a.werte[k] === "gut" ? "Ja" : a.werte[k] === "unbekannt" ? "Offen" : a.werte[k] === "teils" ? "Teils" : "Nein";

/**
 * Blogteil unter dem Geschäftskonto-Vergleich, Aufbau wie `GiroRatgeber`. Der Inhalt ist der Beitrag „Bestes Geschäftskonto für
 * Muslime“ (SEO84), den Elias unter den Vergleich statt auf eine eigene Seite legen ließ (SEO84-03).
 */

/* H9 (01.12.2026), Elias VG19-01: „guck auch nochmal den Blogbeitrag darunter von Finanzfluss an … Da gibt es auch da ist so viel“. Neu nach dem
   Aufbau der Finanzfluss-Vergleiche: Was ist ein Geschäftskonto?, Brauchst du ein Geschäftskonto?, Bargeld, Buchungen und Unterkonten,
   Geschäftskonto kündigen oder wechseln. */
/* VG23 (03.12.2026), Elias: „Die soll erstmal nur das Inhaltsverzeichnis anpassen“, einheitlich mit dem Blog (`Base44Inhalt`): keine Nummern,
   die vollen H2-Texte (bis 46 Zeichen, sonst eine Kurzform), dazu die drei vorderen Konten im Test als eingerückte H3. */
/* B4b: Antwort unter der Frage, aus demselben ersten Platz wie die Liste. */
const KI_ANTWORT = geschaeftKiAntwort();

const EINTRAEGE: RatgeberEintrag[] = [
  /* B4b (Plan v3 K11, ki-fragen-kaufnah.tsv Nr. 20): die Frage wörtlich statt „Bestes Geschäftskonto für Muslime im Überblick“. */
  { id: "beste-geschaeftskonten", titel: GESCHAEFT_KI_FRAGE },
  zinsCheckEintrag("Geschäftskonten"),
  { id: "was-ist-ein-geschaeftskonto", titel: "Was ist ein Geschäftskonto?" },
  { id: "fuer-wen-geschaeftskonto", titel: "Für wen ist ein Geschäftskonto für Muslime?" },
  { id: "konten-im-test", titel: "Konten im Test" },
  ...geschaeftsTop.slice(0, 3).map((a) => ({ id: `konto-${a.id}`, titel: `${a.name} Geschäftskonto`, tief: true })),
  { id: "geschaeftskonto-kosten", titel: "Was kostet ein Geschäftskonto?" },
  { id: "worauf-achten", titel: "Worauf du als Muslim achtest" },
  { id: "kostenloses-geschaeftskonto", titel: "Kostenloses Geschäftskonto im Vergleich" },
  { id: "bargeld-buchungen", titel: "Bargeld, Buchungen und Unterkonten" },
  { id: "geschaeftskonto-sicher", titel: "Wie sicher ist dein Geschäftskonto?" },
  { id: "kt-bank", titel: "Das KT Bank Geschäftskonto als Islamic-Konto" },
  { id: "welches-konto", titel: "Welches Konto passt zu dir?" },
  { id: "geschaeftskonto-eroeffnen", titel: "So eröffnest du dein Geschäftskonto" },
  { id: "geschaeftskonto-wechseln", titel: "Geschäftskonto kündigen oder wechseln" },
  { id: "so-vergleichen-wir", titel: "So vergleichen wir die Geschäftskonten" },
  { id: "fazit", titel: "Fazit" },
  { id: "haeufige-fragen", titel: "Häufige Fragen" },
  { id: "unsere-vergleiche", titel: "Unsere Vergleiche" },
];

// SEO106 (Linkplan, Zeilen „Unsere Vergleiche“): Zielwort statt Jahreszahl, dazu der ETF-Sparplan.
const VERGLEICHE = [
  { to: "/vergleich/girokonto", name: "Halal Girokonto Vergleich" },
  { to: "/vergleich/depot", name: "Halal Depot Vergleich" },
  { to: "/vergleich/etf-sparplan", name: "ETF Sparplan Vergleich" },
  { to: "/vergleich/edelmetalle", name: "Edelmetalle kaufen: Depots im Vergleich" },
  { to: "/vergleich/krypto", name: "Krypto-Börsen für Muslime" },
  { to: "/vergleich/steuersoftware", name: "Steuersoftware im Vergleich" },
];

export const GeschaeftsRatgeber = ({
  auszeichnung,
  kriterien,
  faq,
}: {
  auszeichnung: string;
  kriterien: Array<{ titel: string; text: string }>;
  faq: Array<{ frage: string; antwort: string }>;
}) => {
  const sieger = geschaeftsSieger;
  /* Kasten „Nummer 1“ und Auszeichnung für Platz 1 der Formel, mit Partnerlink oder mit normalem Link (Regel 20, 07.12.2026; vorher nur mit Partnerlink). */
  const siegerKasten = sieger ?? null;
  const kt = geschaeftsKt;
  return (
    <VergleichsRatgeber eintraege={EINTRAEGE} nummerEins={siegerKasten} auszeichnung={auszeichnung}>
      <RH2 id="beste-geschaeftskonten" gross>
        {GESCHAEFT_KI_FRAGE}
      </RH2>
      {KI_ANTWORT && <RText>{KI_ANTWORT}</RText>}
      <RText>
        Du hast dich selbstständig gemacht oder eine GmbH gegründet. Die Bank will dir ein Geschäftskonto mit Tagesgeld und
        Dispo geben. Du fragst dich: Geht das auch ohne Zinsen?
      </RText>
      {sieger && (
        <RText>
          Kurz gesagt: Ja. Das beste Geschäftskonto für Muslime in unserem Vergleich ist {geschaeftsName(sieger)}. Das
          Guthaben wird nicht verzinst, und ab Start gibt es keinen Dispo.
        </RText>
      )}
      <RText>
        Für diesen Vergleich haben wir {geschaeftsAnzahl} Geschäftskonten von {geschaeftsAnbieter} Anbietern angesehen. Bei
        jedem zählen vier Dinge: Zinsen auf dem Guthaben, Dispo ab Start, eine Karte ohne Kredit und die Kosten. Bei{" "}
        {geschaeftsOhneZinsen} der {geschaeftsAnzahl} Konten zahlt das Hauptkonto keinen
        Guthabenzins.
        {geschaeftsOffen > 0 && ` Bei ${geschaeftsOffen} steht der Zins auf „Offen“, und wir fragen nach.`}
      </RText>
      {/* VG22 (SEO99, vg22/seo-vergleiche.md 1.3): Tabelle „Geschäftskonto halal: die drei Merkmale“ im ersten Abschnitt. Nur Werte aus den Daten
          (zinsfreiAbStart, keinDispoAbStart, karteOhneKredit, kontofuehrung), die Konten sind `geschaeftsTop`. */}
      <RH3 id="geschaeftskonto-halal">Geschäftskonto halal: die drei Merkmale</RH3>
      <RText>
        Die {zahlwort(geschaeftsTop.length)} Konten vorn im Vergleich, mit den drei Merkmalen, auf die wir bei jedem Konto achten.
      </RText>
      <RTabelle
        unterschrift="Die drei Halal-Merkmale und die Kontoführung der Geschäftskonten vorn im Vergleich"
        kopf={["Konto", "Ohne Guthabenzins", "Kein Dispo ab Start", "Karte ohne Kredit", "Kontoführung im Monat"]}
        zeilen={geschaeftsTop.map((a) => [
          geschaeftsName(a),
          merkmal(a, "zinsfreiAbStart"),
          merkmal(a, "keinDispoAbStart"),
          merkmal(a, "karteOhneKredit"),
          wert(a, "kontofuehrung"),
        ])}
      />
      <RHinweis titel="Ein Zinskonto daneben? Eröffne es nicht">
        Bei vielen Geschäftskonten kommt der Zins nur über ein Tagesgeld, ein Zinskonto oder einen Geldmarktfonds daneben. Die
        eröffnest du nicht. Bei den fünf Konten vorn entsteht ein solches Konto nur, wenn du es selbst eröffnest.
      </RHinweis>

      {/* SEO117 Runde 2 (messung-runde2.md 5.3): der Zins-Check als Antwort-Block, Zahlen aus src/data/zinsCheck.ts. */}
      <ZinsCheckBlock name="Geschäftskonten" />

      {/* H9: wie Finanzfluss „Was ist ein Girokonto?“ / „Was ist ein Depot?“ als erste H2 nach dem Überblick. Zahlen aus den Daten. */}
      <RH2 id="was-ist-ein-geschaeftskonto">Was ist ein Geschäftskonto?</RH2>
      <RText>
        Ein Geschäftskonto ist ein Girokonto für deine Firma. Darüber laufen die Zahlungen deiner Kunden und deine Ausgaben
        für das Geschäft.
      </RText>
      <RText>Je nach Bank heißt es auch Firmenkonto, Businesskonto oder Gewerbekonto.</RText>
      <RText>
        Im Alltag funktioniert es wie ein privates Konto. Du hast eine IBAN und eine Karte, und du überweist im
        Online-Banking.
      </RText>
      <RText>
        Der Unterschied liegt bei den Kosten und den Extras. Viele Banken berechnen beim Geschäftskonto jede Buchung. Bei{" "}
        {geschaeftsBuchungenFrei} der {geschaeftsAnzahl} Konten in unserem Vergleich sind Buchungen unbegrenzt kostenlos.
      </RText>
      <RText>
        Dafür bekommst du Dinge, die ein privates Konto selten hat. Dazu gehören Unterkonten für die Steuer und eine
        Verbindung zu deinem Buchhaltungsprogramm oder Steuerberater.
      </RText>
      <RText>
        Das Konto läuft auf deinen Namen oder auf den Namen deiner Firma. Das hängt von deiner Rechtsform ab.
      </RText>
      <RText>
        Für Muslime zählen beim Geschäftskonto dieselben Fragen wie beim privaten Konto. Liegt das Guthaben ohne Zinsen, und
        wird dir kein Dispo eingeräumt? Beides steht im Vergleich bei jedem Konto.
      </RText>

      {/* H9: Auftrag „Brauchst du ein Geschäftskonto? (Einzelunternehmer, Freiberufler, GmbH)“, seit VG22 (SEO99) als „Für wen ist ein Geschäftskonto für Muslime?“. Quelle Stammkapital vor der Anmeldung:
          https://www.gesetze-im-internet.de/gmbhg/__7.html (§ 7 Abs. 2 GmbHG), gelesen 01.12.2026. Satz „keine Pflicht“ wie in GESCHAEFT_FAQ. */}
      <RH2 id="fuer-wen-geschaeftskonto">Für wen ist ein Geschäftskonto für Muslime?</RH2>
      <RText>
        Ob du eins brauchst, hängt an deiner Rechtsform, ob als Konto für Selbstständige, als Kleinunternehmer, mit Kleingewerbe, mit
        Nebengewerbe oder als Gründer. So sieht es für die häufigsten aus.
      </RText>
      {/* SEO117 R5: „geschäftskonto selbstständige“ (140, Growth Actions) und „selbstständige und freiberufler“ (On Page SEO Checker, Semantik). */}
      <RH3 id="freiberufler-einzelunternehmer">Geschäftskonto Selbstständige und Freiberufler</RH3>
      <RText>
        Ein Geschäftskonto für Selbstständige ist keine Pflicht. Viele Banken verbieten in ihren Bedingungen aber, ein privates
        Konto geschäftlich zu nutzen. Lies dort nach, bevor du loslegst.
      </RText>
      <RText>
        Ein eigenes Konto lohnt sich trotzdem. Du siehst auf einen Blick, was dein Geschäft bringt, und die Steuererklärung
        wird einfacher.
      </RText>
      <RText>
        Viele starten mit einem kostenlosen Geschäftskonto und wechseln später, wenn das Geschäft wächst. Ein kostenloses Konto für
        Selbstständige ohne Zinsen findest du unten in der Tabelle zum kostenlosen Geschäftskonto.
      </RText>
      <RText>
        In unserem Vergleich nehmen {geschaeftsFuerFreiberufler} Konten Freiberufler und {geschaeftsFuerGewerbe} Konten ein
        Gewerbe.
      </RText>
      {/* SEO117 R5: „günstiges geschäftskonto für kleinunternehmer“ (70) und „kostenloses geschäftskonto kleinunternehmer“ (480, Zeile in der Tabelle unten).
          Quelle Kleinunternehmer: https://www.gesetze-im-internet.de/ustg_1980/__19.html (§ 19 UStG „Besteuerung der Kleinunternehmer“), gelesen 08.12.2026. */}
      <RH3 id="kleinunternehmer">Günstiges Geschäftskonto für Kleinunternehmer</RH3>
      <RText>
        Kleinunternehmer ist keine Rechtsform, sondern eine Regel im Umsatzsteuergesetz für kleine Umsätze (§ 19 UStG). Du bist
        also Freiberufler oder hast ein Gewerbe, und es gelten dieselben Konten wie oben.
      </RText>
      <RText>
        Bei wenig Umsatz reicht meist ein Konto mit 0 € Kontoführung. Welches vorn liegt, steht in der Tabelle zum kostenlosen
        Geschäftskonto.
      </RText>
      <RH3 id="gbr">GbR</RH3>
      <RText>
        Gründest du mit einem Partner eine GbR, ist ein gemeinsames Konto der GbR sinnvoll. So zahlt keiner von euch Firmengeld
        über sein privates Konto. Eine GbR nehmen {geschaeftsFuerGbr} der {geschaeftsAnzahl} Konten.
      </RText>
      {/* SEO117 Runde 2, P10: „geschäftskonto gmbh“ 720, „geschäftskonto ug“ 590, „geschäftskonto gründer“ 170 (Karte vergleich-geschaeftskonto). */}
      <RH3 id="gmbh-ug">Geschäftskonto für GmbH und UG</RH3>
      <RText>
        Als Gründer einer GmbH oder UG brauchst du ein Geschäftskonto auf den Namen der Gesellschaft. Darauf zahlst du das Stammkapital ein,
        noch bevor die Firma im Handelsregister steht.
      </RText>
      <RText>
        Erst danach darf die Gesellschaft zur Eintragung angemeldet werden. Als UG oder GmbH eröffnen kannst du bei{" "}
        {geschaeftsFuerKapital} der {geschaeftsAnzahl} Konten.
      </RText>
      {/* SEO117 R5: „kostenloses gmbh konto“ (90). Zahl und Name aus den Daten (`geschaeftsGmbhKostenlos`). */}
      {geschaeftsGmbhKostenlos.length > 0 && (
        <RText>
          Für ein kostenloses GmbH Konto ohne Zinsen hast du {geschaeftsGmbhKostenlos.length} Geschäftskonten zur Wahl. Vorn liegt{" "}
          {geschaeftsName(geschaeftsGmbhKostenlos[0])}.
        </RText>
      )}

      <RH2 id="konten-im-test">Konten im Test: Welches Geschäftskonto passt zu Muslimen?</RH2>
      <RText>
        Hier stehen die {zahlwort(geschaeftsTop.length)} Anbieter, die in unserem Vergleich vorn liegen, jeder mit seinem besten Konto. Bei
        allen gibt es keine Zinsen auf dem Guthaben und keinen Dispo ab Start.
      </RText>
      {geschaeftsTop.map((a) => {
        const marke = siegerKasten && a.id === siegerKasten.id ? auszeichnung : null;
        return (
          <section key={a.id} aria-labelledby={`konto-${a.id}`}>
            <RH3 id={`konto-${a.id}`}>
              {a.name} Geschäftskonto
              {marke ? `: ${marke}` : ""}
            </RH3>
            <RText>{kontoText(a).join(" ")}</RText>
            <VorNachteile anbieter={a} vorteile={vorteile(a)} nachteil={nachteil(a)} />
            <AppBilder bilder={(a.haus && KONTO_APP_BILDER[a.haus]) || []} quelle={`Bilder: App von ${a.name} im ${APP_BILD_QUELLE}`} />
          </section>
        );
      })}

      <RH2 id="geschaeftskonto-kosten">Was kostet ein Geschäftskonto?</RH2>
      <RText>
        Die Tabelle zeigt die {zahlwort(geschaeftsTop.length)} Konten vorn nach Kosten und Rechtsform. Alle {geschaeftsAnzahl} Konten
        mit Filter nach deiner Rechtsform stehen im Vergleich oben.
      </RText>
      <RTabelle
        unterschrift="Kosten und Rechtsform der Geschäftskonten vorn im Vergleich"
        kopf={["Konto", "Kontoführung", "Buchungen", "Debitkarte", "Unterkonten", "Für"]}
        zeilen={geschaeftsTop.map((a) => [
          geschaeftsName(a),
          wert(a, "kontofuehrung"),
          wert(a, "buchungen"),
          wert(a, "debitkarte"),
          wert(a, "unterkonten"),
          fuerWen(a),
        ])}
      />

      {/* H9: Kostenarten als Liste wie im Depot- und Girokonto-Block. */}
      <RText>Beim Geschäftskonto können diese Kosten anfallen:</RText>
      <RListe
        punkte={[
          { titel: "Kontoführung", text: "Der feste Preis im Monat. Bei manchen Konten ist er 0 €, bei anderen ein zweistelliger Betrag." },
          { titel: "Buchungen", text: "Manche Banken nehmen für jede Überweisung und jeden Zahlungseingang ein paar Cent." },
          { titel: "Karten", text: "Die erste Debitkarte ist oft dabei, weitere Karten für Mitarbeiter kosten extra." },
          { titel: "Bargeld", text: "Einzahlen kostet bei vielen Konten eine Gebühr oder einen Anteil vom Betrag." },
        ]}
      />
      <RText>
        Ein Konto mit Grundgebühr lohnt sich, wenn du viel Bargeld einzahlst oder sehr viele Buchungen hast. Rechne kurz nach,
        was dich im Monat mehr kostet.
      </RText>

      <RH2 id="worauf-achten">Worauf achtest du als Muslim beim Geschäftskonto?</RH2>
      <RH3 id="zinsen-auf-dem-guthaben">Zinsen auf dem Guthaben</RH3>
      <RText>
        Zinsen sind Riba, und Riba ist im Islam verboten. Zahlt ein Geschäftskonto Zinsen auf dein Guthaben, steht es in
        unserem Vergleich ganz hinten.
      </RText>
      <RH3 id="dispo-und-kreditrahmen">Dispo und Kreditrahmen</RH3>
      <RText>
        Ein Dispo ist ein Kredit mit Sollzinsen. Ob es beim Geschäftskonto Dispo ab der Eröffnung gibt, steht in den
        Bedingungen der Bank. Bei den Konten vorn in unserem Vergleich gibt es keinen: Einen Kredit gibt es dort höchstens auf
        deinen Antrag.
      </RText>
      <RH3 id="kreditkarte-oder-debitkarte">Kreditkarte oder Debitkarte</RH3>
      <RText>
        Eine Kreditkarte ist ein Kredit, den du später zurückzahlst. Mit einer Debitkarte zahlst du nur von deinem Guthaben.
        Alle {zahlwort(geschaeftsTop.length)} Konten vorn haben eine Debitkarte.
      </RText>
      {/* SEO118 Runde 10, A5b: „geschäftskonto mit kreditkarte“ 320 (Karte vergleich-geschaeftskonto, Platz Text), Zahl aus der Zeile „Karte ohne Kredit“,
          Link auf den Beitrag mit seinem Namen aus dem Register (Linktext = Titel der Zielseite). */}
      <RText>
        Ein Geschäftskonto mit Kreditkarte brauchst du nicht: Bei {geschaeftsKarteOhneKredit} von {geschaeftsAnzahl} Konten in unserem Vergleich
        kommt die Karte ohne Kredit. Was bei Karten islamisch gilt, steht im Beitrag{" "}
        <Link to="/blog/kreditkarte-halal" className="font-semibold text-primary hover:underline">
          {beitragName("/blog/kreditkarte-halal")}
        </Link>
        .
      </RText>

      {/* SEO90 K4: „kostenloses geschäftskonto“ (2.400 Suchen) als eigener Abschnitt, gleicher Aufbau wie „Kostenloses Girokonto im Vergleich“.
          Der zweite Satz steht wortgleich in der Antwort auf „Was kostet ein Geschäftskonto?“. Zwischen den beiden Tabellen steht Text. */}
      {geschaeftsKostenlos.length > 0 && (
        <>
          <RH2 id="kostenloses-geschaeftskonto">Kostenloses Geschäftskonto im Vergleich</RH2>
          <RText>
            Ein Geschäftskonto kostenlos führen, also ohne monatliche Kontoführungsgebühr, kannst du bei {geschaeftsKostenlos.length} Konten ohne Zinsen.
            Zusätzliche Gebühren kommen je nach Konto für Buchungen, Bargeld und weitere Karten dazu.
          </RText>
          {/* SEO117 R5 (Growth Actions): „kostenloses geschäftskonto vergleich“ (210) in der Unterschrift, „geschäftskonto ohne gebühren“ (260),
              „geschäftskonto kostenfrei“ (110), „kostenloses business konto“ (260) im Text. */}
          <RTabelle
            unterschrift="Kostenloses Geschäftskonto Vergleich: Konten ohne Zinsen und ohne Kontoführungsgebühr"
            kopf={["Konto", "Buchungen", "Debitkarte", "Unterkonten", "Für"]}
            zeilen={geschaeftsKostenlos.map((a) => [geschaeftsName(a), wert(a, "buchungen"), wert(a, "debitkarte"), wert(a, "unterkonten"), fuerWen(a)])}
          />
          <RText>
            Suchst du ein Geschäftskonto ohne Gebühren, schau neben der Kontoführung auf Buchungen und Bargeld. Ein Geschäftskonto
            kostenfrei zu führen klappt, wenn du wenig Bargeld einzahlst und keine Karten für Mitarbeiter brauchst.
          </RText>
          <RText>
            Ob die Bank es kostenloses Business Konto oder Firmenkonto nennt, ist egal. Für dich zählen 0 € im Monat und kein Zins auf
            dem Guthaben.
          </RText>
          {geschaeftsJeSuche.length > 0 && (
            <>
              <RH3 id="konto-je-suche">Welches Konto liegt für dich vorn?</RH3>
              <RText>Je Zeile steht das erste Geschäftskonto ohne Zinsen aus unserer Rangfolge, das zu deiner Suche passt.</RText>
              <RTabelle
                unterschrift="Das Geschäftskonto vorn je Suche, nur Konten ohne Zinsen"
                kopf={["Du suchst", "Vorn im Vergleich", "Kontoführung"]}
                zeilen={geschaeftsJeSuche.map(({ suche, a }) => [suche, geschaeftsName(a), wert(a, "kontofuehrung")])}
              />
            </>
          )}
        </>
      )}

      {/* H9: praktische Fragen aus den Zeilen „Bargeld einzahlen“, „Buchungen“, „Unterkonten“, „Buchhaltung“ des Vergleichs. */}
      <RH2 id="bargeld-buchungen">Bargeld, Buchungen und Unterkonten</RH2>
      <RText>Neben Zinsen und Kosten entscheiden im Alltag ein paar praktische Fragen.</RText>
      <RListe
        punkte={[
          {
            titel: "Bargeld einzahlen",
            text: `Nimmst du Bargeld ein, etwa im Laden oder im Restaurant, brauchst du ein Konto mit Einzahlung. Bei ${geschaeftsOhneEinzahlen} der ${geschaeftsAnzahl} Konten geht das nicht.`,
          },
          {
            titel: "Buchungen",
            text: `Viele Banken nehmen Geld je Buchung. Hast du viele kleine Zahlungen, nimm ein Konto mit freien Buchungen. Das sind ${geschaeftsBuchungenFrei} der ${geschaeftsAnzahl}.`,
          },
          {
            titel: "Unterkonten",
            text: "Auf Unterkonten legst du Geld für Umsatzsteuer und Einkommensteuer beiseite. So gibst du es nicht aus Versehen aus.",
          },
          {
            titel: "Buchhaltung",
            text: "Eine Verbindung zu Buchhaltungsprogramm oder Steuerberater spart dir jeden Monat Zeit. Die Zeile „Buchhaltung“ im Vergleich zeigt, was ein Konto anbindet.",
          },
        ]}
      />
      <RText>
        Verkaufst du online, zählt eher die Verbindung zu deinem Shop und zu Zahlungsanbietern. Frag beim Anbieter nach, wenn
        sie im Vergleich nicht steht.
      </RText>

      {/* H9: wie Finanzfluss „Wie sicher …?“. Quellen, gelesen 01.12.2026: https://www.gesetze-im-internet.de/einsig/__8.html (§ 8 Abs. 1
          EinSiG, 100 000 Euro), https://www.gesetze-im-internet.de/einsig/__6.html (ausgenommen sind Banken, Finanzinstitute und ähnliche,
          nicht gewöhnliche Firmen). Zeile „Einlagensicherung“ im Vergleich: Angabe von Finanzfluss je Konto. */}
      <RH2 id="geschaeftskonto-sicher">Wie sicher ist dein Geschäftskonto?</RH2>
      <RText>
        Auch das Guthaben deiner Firma ist bei einer Bank in der EU bis 100.000 € gesetzlich abgesichert. Ausgenommen sind nur
        Banken und andere Finanzfirmen selbst.
      </RText>
      <RText>
        Manche Anbieter sind keine Bank, sondern arbeiten mit einer Partnerbank. Dann kommt es darauf an, wo dein Geld liegt.
        Die Zeile „Einlagensicherung“ im Vergleich zeigt es je Konto.
      </RText>
      <RText>
        Liegt mehr als 100.000 € auf dem Konto, verteile es auf zwei Banken. So bleibt alles abgesichert.
      </RText>

      {kt && (
        <>
          <RH2 id="kt-bank">Das KT Bank Geschäftskonto als Islamic-Konto</RH2>
          <div className="mt-4">
            <AnbieterLogo name={kt.name} domain={kt.domain} gross />
          </div>
          <RText>
            Die KT Bank schreibt über sich, sie sei die „erste und einzige Bank in Deutschland und in der Eurozone mit
            islamkonformem Geschäftsmodell“. In unserem Vergleich ist ihr Geschäftskonto als Islamic-Konto markiert. Es läuft
            unverzinslich, und im Antrag steht: „Ein Dispositionskredit wird nicht eingeräumt.“
          </RText>
          <RText>
            Die Kontoführung kostet {String(kt.werte.kontofuehrung ?? "")}, beleglose Buchungen sind frei. Die Debitkarte:{" "}
            {String(kt.werte.debitkarte ?? "")}. Eröffnen kannst du das Konto nur in einer Filiale.
          </RText>
          {/* SEO108 (Elias SEO108-01: KT Bank Erfahrungen geht erst mit seinem eigenen Test live): Weg zur Bank-Seite statt zur KT-Bank-Seite, Linktext ihr Titel. */}
          <RText>
            Was die Bank über sich sagt und was ihr privates Girokonto kostet:{" "}
            <Link to="/blog/islamische-bank-deutschland" className="font-semibold text-primary hover:underline">
              {beitragName("/blog/islamische-bank-deutschland")}
            </Link>
          </RText>
          <AppBilder bilder={KONTO_APP_BILDER["kt-bank"]} quelle={`Bilder: App der KT Bank im ${APP_BILD_QUELLE}, gilt für alle Konten der Bank`} />
        </>
      )}

      {geschaeftsWasPasst.length > 0 && (
        <>
          <RH2 id="welches-konto">Welches Geschäftskonto ohne Zinsen passt zu dir?</RH2>
          <RText>Das passende Konto hängt vor allem an deiner Rechtsform und daran, ob du Bargeld einzahlst.</RText>
          <RTabelle
            unterschrift="Das Konto mit dem besten Platz je Bedarf"
            kopf={["Wenn du …", "Nimm", "Kontoführung"]}
            zeilen={geschaeftsWasPasst.map(({ wenn, a }) => [wenn, geschaeftsName(a), wert(a, "kontofuehrung")])}
          />
          {kt && (
            <RText>
              Willst du ein Konto bei der KT Bank und hast eine Filiale in der Nähe, lies oben, wie das{" "}
              <a href="#kt-bank" className="font-semibold text-primary hover:underline">
                KT Bank Geschäftskonto
              </a>{" "}
              läuft.
            </RText>
          )}
        </>
      )}

      <RH2 id="geschaeftskonto-eroeffnen">So eröffnest du dein Geschäftskonto</RH2>
      {/* H9: Der frühere Absatz zu Pflicht und Rechtsform steht jetzt ausführlich unter „Brauchst du ein Geschäftskonto?“. */}
      <RText>
        Willst du ein Geschäftskonto eröffnen, brauchst du deinen Ausweis und Unterlagen zu deiner Firma. Welche, hängt von der Rechtsform und der
        Bank ab.
      </RText>
      <RText>
        Als Freiberufler reicht oft deine Steuernummer, mit Gewerbe die Gewerbeanmeldung. Eine GmbH oder UG zeigt den
        Gesellschaftsvertrag und später den Auszug aus dem Handelsregister. Nicht jedes Konto nimmt jede Rechtsform.
      </RText>
      {/* SEO117 R5: „geschäftskonto eröffnen kostenlos“ (590). Der Filter „Kontoführung kostenlos“ steht im Vergleich oben (FILTER in VergleichGeschaeftskonto). */}
      <RText>
        Du willst ein Geschäftskonto eröffnen, kostenlos geführt? Dann wähle oben den Filter „Kontoführung kostenlos“.
      </RText>
      <RListe
        punkte={[
          { titel: "Schritt 1", text: "Filtere im Vergleich oben nach deiner Rechtsform. Die Zeile „Für wen“ zeigt, wer das Konto eröffnen darf." },
          { titel: "Schritt 2", text: "Wähle das Konto und tippe auf den Knopf zum Anbieter." },
          { titel: "Schritt 3", text: "Eröffne dein Geschäftskonto online beim Anbieter. Das KT Bank Geschäftskonto eröffnest du nur persönlich in einer Filiale." },
          { titel: "Schritt 4", text: "Ein Tagesgeld, Zinskonto oder einen Geldmarktfonds, der mitkommt, eröffnest du nicht." },
        ]}
      />
      {/* SEO117 Runde 2, P10: „geschäftskonto ohne schufa“ 1.000 (Karte vergleich-geschaeftskonto). Quelle, gelesen 08.12.2026:
          https://www.gesetze-im-internet.de/zkg/__31.html (§ 31 Abs. 1 ZKG: „Berechtigter ist jeder Verbraucher mit rechtmäßigem Aufenthalt in der Europäischen Union“). */}
      <RH3 id="geschaeftskonto-ohne-schufa">Gibt es ein Geschäftskonto ohne Schufa?</RH3>
      <RText>
        Ein Recht darauf gibt es nicht. Das Basiskonto, das dir jede Bank auch mit Schufa-Eintrag eröffnen muss, steht nach § 31
        Zahlungskontengesetz nur Verbrauchern zu, nicht deiner Firma. Ob eine Bank beim Geschäftskonto die Schufa fragt, entscheidet sie selbst.
      </RText>

      {/* H9: Auftrag „Geschäftskonto kündigen oder wechseln“. Quellen, gelesen 01.12.2026: https://www.gesetze-im-internet.de/zkg/__20.html
          (§ 20 ZKG, Kontenwechselhilfe nur für Verbraucher), https://www.gesetze-im-internet.de/bgb/__675e.html (§ 675e Abs. 4 BGB: bei
          Nicht-Verbrauchern darf von § 675h, Kündigung, abgewichen werden). */}
      <RH2 id="geschaeftskonto-wechseln">Geschäftskonto kündigen oder wechseln</RH2>
      <RText>
        Ein Geschäftskonto wechselst du zum großen Teil selbst. Die gesetzliche Hilfe beim Kontowechsel gilt nur für
        Privatkunden.
      </RText>
      <RText>
        Auch die Kündigungsfrist steht in den Bedingungen deiner Bank. Bei Geschäftskunden darf sie davon freier abweichen
        als beim privaten Girokonto.
      </RText>
      <RListe
        punkte={[
          { titel: "Neues Konto zuerst", text: "Eröffne das neue Konto und warte, bis deine neue IBAN da ist." },
          {
            titel: "IBAN überall ändern",
            text: "Auf deinen Rechnungen, im Shop, bei Zahlungsanbietern und auf deiner Webseite steht ab jetzt die neue IBAN.",
          },
          {
            titel: "Finanzamt und Partner informieren",
            text: "Gib die neue IBAN dem Finanzamt und allen Kunden, die dir per Dauerauftrag zahlen.",
          },
          {
            titel: "Lastschriften umziehen",
            text: "Lieferanten und Dienstleister brauchen ein neues Lastschriftmandat für das neue Konto.",
          },
          { titel: "Buchhaltung umstellen", text: "Verbinde das neue Konto mit deinem Buchhaltungsprogramm oder sag deinem Steuerberater Bescheid." },
          { titel: "Altes Konto kündigen", text: "Kündige erst, wenn ein, zwei Monate lang nichts mehr darauf eingeht." },
        ]}
      />
      <RText>
        Wechsle am besten zum Anfang eines Monats oder Quartals. Dann sind die Buchungen für die Steuer sauber getrennt.
      </RText>
      <RText>
        Lass das alte Konto eine Weile parallel laufen. Manche Kunden zahlen noch Wochen später auf die alte IBAN.
      </RText>

      <RH2 id="so-vergleichen-wir">So vergleichen wir die Geschäftskonten</RH2>
      <RText>
        Ein Geschäftskonto-Vergleich schaut meist nur auf die Kosten. Für Muslime kommen drei Fragen dazu, und Halal und Kosten
        zählen bei uns je zur Hälfte:
      </RText>
      <RListe
        punkte={[
          ...kriterien,
          /* VL1 (06.12.2026): Halal-Extra, Regel 19 der Rangfolge. */
          { titel: "Halal-Extra", text: "0,5 Punkte für ein Halal-Angebot, das es höchstens bei zwei Banken gibt. Heute die KT Bank mit Islamic Banking." },
        ]}
      />
      <p className="mt-3 text-[18px] leading-[28px]">
        <Link to="/vergleiche/methodik" className="font-semibold text-primary hover:underline">
          So entsteht die Bewertung
        </Link>
      </p>

      {sieger && (
        <>
          <RH2 id="fazit">Fazit</RH2>
          <RText>
            In unserem Geschäftskonto-Vergleich liegt {sieger.name} vorn
            {siegerMerkmale(sieger).length ? `: ${reihe(siegerMerkmale(sieger))}` : ""}. Such dir das Konto für deine Rechtsform
            aus und eröffne es online. Es ist für {bestFuer(sieger)}.
          </RText>
          <RText>
            Bist du Freiberufler, schau zuerst auf die Konten ohne Grundgebühr. Führst du eine GmbH oder UG, filtere oben nach
            deiner Rechtsform.
          </RText>
        </>
      )}

      <RH2 id="haeufige-fragen">Häufige Fragen</RH2>
      {/* Wie Finanzfluss und der Depot-Vergleich: je Frage ein hellgrauer Kasten, 24 px Abstand, Frage 18 px fett, Pfeil rechts. */}
      <Accordion type="single" collapsible className="mt-6 space-y-6">
        {faq.map((item) => (
          <AccordionItem key={item.frage} value={item.frage} className="rounded-lg border border-border bg-card">
            <AccordionTrigger className="gap-4 px-4 py-3.5 text-left text-[18px] font-semibold leading-6 hover:no-underline [&>svg]:h-5 [&>svg]:w-5">
              {item.frage}
            </AccordionTrigger>
            <AccordionContent forceMount className="px-4 text-[18px] leading-[28px] text-foreground">{item.antwort}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>

      <RH2 id="unsere-vergleiche">Unsere Vergleiche</RH2>
      <ul className="mt-4 divide-y divide-border rounded-lg border border-border">
        {VERGLEICHE.map((v) => (
          <li key={v.to}>
            <Link
              to={v.to}
              className="flex min-h-[52px] items-center justify-between gap-3 px-4 py-3 text-[16px] font-semibold text-foreground transition-colors hover:text-primary"
            >
              {v.name}
              <ArrowRight className="h-5 w-5 shrink-0 text-primary" aria-hidden />
            </Link>
          </li>
        ))}
      </ul>
    </VergleichsRatgeber>
  );
};
