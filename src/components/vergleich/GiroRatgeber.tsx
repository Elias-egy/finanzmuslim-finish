import { NORIS_EIGNUNG_SATZ } from "@/data/norisEignung";
import { KONTO_APP_BILDER } from "@/data/kontoAppBilder";
import { APP_BILD_QUELLE } from "@/data/depotAppBilder";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronRight, X } from "lucide-react";
import type { RohAnbieter } from "@/data/vergleichHelfer";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  RH2,
  RH3,
  RHinweis,
  RKurzGesagt,
  RListe,
  RTabelle,
  RText,
  VergleichsRatgeber,
  VorNachteile,
  type RatgeberEintrag, AppBilder } from "./VergleichsRatgeber";
import { AngebotsKnopf } from "./VergleichsBausteine";
import { KiFragen, kiEintraege } from "./KiFragen";
import { ZinsCheckBlock, zinsCheckEintrag } from "./ZinsCheckBlock";
import { FaqAntwort } from "./FaqAntwort";
import { giroKiFragen } from "@/data/kiFragen";
import { giroEinlagenZeilen, giroOhneEinlagensicherung, giroTeilweiseGesichert } from "@/data/giroEinlagensicherung";
import { ANKER_VERGLEICH } from "@/data/ankertexte";
import {
  altersGrenze,
  auslandKurz,
  auslandSatz,
  einzahlenKurz,
  girocardKurz,
  giroNoteText,
  auslandZeilen,
  giroAbgeraten,
  giroOffen,
  giroAuslandListe,
  giroBankFragen,
  giroSchufaFragen,
  giroAnzahl,
  giroAlterSpanne,
  giroApplePay,
  giroEingangSpanne,
  giroFotoIdent,
  giroOnlineIdent,
  giroMitFiliale,
  giroOhneEinzahlen,
  giroPostIdent,
  giroUnbegrenztAbheben,
  giroBeideKarten,
  giroIdents,
  giroJung,
  giroMerkmale,
  giroMitWechsel,
  giroOhneDispo,
  giroOhneMindesteingang,
  giroOhneMindesteingangAnzahl,
  giroOhneZinsen,
  giroOhneZinsenSatz,
  giroSiegerId,
  giroSiegerSatz,
  giroTop3,
  giroVorn,
  kontofuehrung,
  kontoText,
  mindestEingang,
  nachteil,
  sonstPreis,
  vorteile,
} from "@/data/giroRatgeber";
import { beitragName } from "@/data/wissenBeitraege";
import { Video } from "@/components/blog/bausteine";
import { KAPITEL_GIROKONTO, VIDEO_GIROKONTO } from "@/data/blogVideos";
import { giroKurzGesagt, giroPasstZuReihe, giroWasPasst } from "@/data/zitierbar";
import { normalerLink } from "@/lib/anbieterZiel";
import { KT_ID } from "@/pages/blog/bankDaten";
import { zeilenGegen } from "@/pages/blog/bankZeilen";
import { depotReihe } from "@/data/depotRatgeber";

/**
 * SEO117 Runde 3 (Vault data/seo/seo117/wettbewerb-runde3.md, Punkt 8.2): „Islamisches Girokonto: KT Bank oder normales Konto ohne Zinsen?“ mit der Tabelle der Bank-Seite,
 * gekürzt auf fünf Zeilen. Werte aus zeilenGegen (bankZeilen.ts, alle aus girokontoVergleich.ts mit Quelle je Feld); die Nr. 1 ist die erste Zeile der Reihenfolge.
 * „islamisch“ nur für die KT Bank (Elias SEO100-06), als ihre Selbstbeschreibung.
 */
const KT_ZEILEN_MERKMALE = ["Kontoführung", "Zinsen aufs Guthaben", "Dispo", "Apple Pay und Google Pay", "Bargeld einzahlen"];

/** „A, B und C“ */
const reihe = (namen: string[]) =>
  namen.length < 2 ? (namen[0] ?? "") : `${namen.slice(0, -1).join(", ")} und ${namen[namen.length - 1]}`;

/** Die drei Halal-Merkmale des Girokonto-Vergleichs (GIRO_ZEILEN, gruppe „halal“). */
const HALAL_KEYS = ["zinsfreiAbStart", "keinDispoAbStart", "karteOhneKredit"] as const;


/**
 * Kontoname als Partnerlink mit Stern, wo es einen Link gibt und die Zinsen nicht „schlecht“ stehen (SEO86 MUSS 7, Muster wie `Nimm` auf
 * /blog/trade-republic-halal). Sonst der Name als Text.
 */
const Nimm = ({ a, text }: { a: RohAnbieter; text?: string }) => {
  const name = text ?? a.name;
  if (!a.link || a.werte.zinsfreiAbStart === "schlecht") return <>{name}</>;
  return (
    <Link
      to={a.link}
      rel="sponsored nofollow"
      className="font-semibold text-primary underline underline-offset-[3px] hover:text-primary/80"
    >
      {name}*
    </Link>
  );
};

/**
 * Blogteil unter dem Girokonto-Vergleich, Aufbau wie `DepotRatgeber`: Die besten Konten, Konten im Test mit Häkchen,
 * Kosten, Sicherheit, Nicht empfohlen, So vergleichen wir, Fragen, Unsere Vergleiche (Finanzfluss-Girokonto:
 * „Konten im Test“, „Wie funktioniert unser Girokonto-Vergleich?“, „Häufig gestellte Fragen“; RN1, 12.11.2026).
 */

/* H9 (01.12.2026), Elias VG19-01: „guck auch nochmal den Blogbeitrag darunter von Finanzfluss an … Da gibt es auch da ist so viel“. Ergänzt, was
   Finanzfluss /vergleich/girokonto hat (17 H2, rund 4.100 Wörter, h7 Abschnitt 1) und wir nicht: ohne Mindesteingang und junge Leute als eigene H2,
   für Selbstständige, mit Schufa-Eintrag (Basiskonto), für Ausländer, Wie gehe ich vor, kündigen. „Girokonto ohne Zinsen“ bleibt beim Beitrag
   /blog/girokonto-ohne-zinsen (Landkarte D24), hier nur der Link; seit VG22 (SEO99) heißt die Überschrift „Guthaben ohne Zinsen“. */
/* VG23 (03.12.2026), Elias: „Die soll erstmal nur das Inhaltsverzeichnis anpassen“, einheitlich mit dem Blog (`Base44Inhalt`): keine Nummern,
   die vollen H2-Texte (bis 46 Zeichen, sonst eine Kurzform), dazu wenige wichtige H3 eingerückt: die drei Konten im Test und das Basiskonto. */
/* B4b: Fragen aus ki-fragen-kaufnah.tsv, Antworten aus den Daten des Vergleichs. */
const KI_FRAGEN = giroKiFragen();

const EINTRAEGE: RatgeberEintrag[] = [
  { id: "beste-halal-girokonten", titel: "Bestes Girokonto für Muslime im Überblick" },
  ...kiEintraege(KI_FRAGEN),
  zinsCheckEintrag("Girokonten"),
  { id: "was-ist-ein-girokonto", titel: "Was ist ein Girokonto?" },
  { id: "konten-im-test", titel: "Konten im Test" },
  { id: "fragen-zu-banken", titel: "Was ist mit meiner Bank?" },
  ...giroTop3.map((a) => ({ id: `konto-${a.id}`, titel: `${a.name} ${a.produkt}`, tief: true })),
  { id: "islamisches-girokonto", titel: "Islamisches Girokonto: KT Bank oder normales Girokonto?" },
  { id: "girokonto-kosten", titel: "Kostenloses Girokonto im Vergleich" },
  { id: "ohne-mindesteingang", titel: "Kostenloses Girokonto ohne Mindesteingang" },
  { id: "zinsen-und-dispo", titel: "Zinsen und Dispo beim Girokonto" },
  { id: "welche-karte", titel: "Welche Karte brauchst du?" },
  { id: "geld-abheben-im-ausland", titel: "Geld abheben im Ausland" },
  { id: "junge-leute", titel: "Girokonto für junge Leute und Studenten" },
  { id: "selbststaendige", titel: "Girokonto für Selbstständige" },
  { id: "schufa", titel: "Girokonto trotz Schufa-Eintrag" },
  { id: "basiskonto", titel: "Dein Recht auf ein Basiskonto", tief: true },
  { id: "auslaender", titel: "Girokonto für Ausländer und Neu in Deutschland" },
  { id: "welches-girokonto-passt", titel: "Welches Girokonto passt zu dir?" },
  { id: "girokonto-eroeffnen", titel: "So eröffnest du dein Girokonto" },
  { id: "girokonto-wechseln", titel: "Girokonto wechseln" },
  { id: "girokonto-kuendigen", titel: "Girokonto kündigen" },
  { id: "girokonto-sicher", titel: "Wie sicher ist dein Girokonto?" },
  { id: "nicht-empfohlen", titel: "Diese Girokonten empfehlen wir nicht" },
  { id: "so-vergleichen-wir", titel: "So vergleichen wir die Girokonten" },
  { id: "fazit", titel: "Fazit" },
  { id: "haeufige-fragen", titel: "Häufige Fragen" },
  { id: "unsere-vergleiche", titel: "Unsere Vergleiche" },
];

// SEO106 (Linkplan, Zeilen „Unsere Vergleiche“): der ETF-Sparplan fehlte in der Liste.
const VERGLEICHE = [
  { to: "/vergleich/depot", name: ANKER_VERGLEICH["/vergleich/depot"] },
  { to: "/vergleich/etf-sparplan", name: ANKER_VERGLEICH["/vergleich/etf-sparplan"] },
  { to: "/vergleich/edelmetalle", name: ANKER_VERGLEICH["/vergleich/edelmetalle"] },
  { to: "/vergleich/krypto", name: "Krypto-Börsen für Muslime" },
  { to: "/vergleich/steuersoftware", name: "Steuersoftware im Vergleich" },
  { to: "/vergleich/screening-apps", name: "Halal Aktien prüfen 2026: die Apps im Vergleich" },
];

export const GiroRatgeber = ({
  auszeichnung,
  kriterien,
  faq,
}: {
  auszeichnung: string;
  kriterien: Array<{ titel: string; text: string }>;
  faq: Array<{ frage: string; antwort: string }>;
}) => {
  const sieger = giroVorn.find((a) => a.id === giroSiegerId) ?? null;
  const siegerSatz = giroSiegerSatz();
  const spanne = giroEingangSpanne();
  const alter = giroAlterSpanne();
  return (
    <VergleichsRatgeber eintraege={EINTRAEGE} nummerEins={sieger} auszeichnung={auszeichnung}>
      <RH2 id="beste-halal-girokonten" gross>
        Bestes Girokonto für Muslime im Überblick
      </RH2>
      {siegerSatz && <RText>{siegerSatz}</RText>}
      <RText>Ich habe {giroAnzahl} Konten verglichen. Drei Fragen stehen vorn.</RText>
      <RText>
        Liegt dein Geld ab Start ohne Zinsen, wird dir kein Dispo eingeräumt, und kommt die Karte ohne Kredit? Dazu kommen die
        Kosten.
      </RText>
      <RText>{giroOhneZinsenSatz()}</RText>
      {/* SEO115 U1: „Kurz gesagt“ wie beim Geschäftskonto, je Punkt eine Zahl aus den Daten (src/data/zitierbar.ts). */}
      <RKurzGesagt punkte={giroKurzGesagt()} />
      {/* VG22 (SEO99, vg22/seo-vergleiche.md 2.3): Tabelle „Halal Girokonto: die drei Merkmale“ im ersten Abschnitt. Konten: `giroVorn` (höchstens fünf), Werte nur
          aus den Daten (zinsfreiAbStart, keinDispoAbStart, karteOhneKredit, Kontoführung), gleiche Spalten wie beim Geschäftskonto. */}
      <RH3 id="halal-girokonto">Halal Girokonto: die drei Merkmale</RH3>
      {/* SEO118 Runde 13 (Elias SEO118-03, 09.12.2026: „dass die Tabelle direkt auch das Endergebnis klar macht … warum ist Trade Republic 4. Platz? …
          Bargeld einzahlen … Ausland“): Die drei Halal-Merkmale stehen als Zähler in einer Spalte, dazu die Note und die Kosten im Alltag, die in der Note
          zählen (Girocard, Bargeld einzahlen, Ausland, Kontoführung ohne Bedingung; GIRO_FINANZ_MAX). Nur Anzeige aus den Daten, Note und Reihenfolge unverändert. */}
      <RText>
        Die {["", "ein", "zwei", "drei", "vier", "fünf"][giroVorn.length] ?? giroVorn.length} Konten vorn im Vergleich, mit den drei Merkmalen, auf die wir bei jedem Konto achten.
        {giroVorn.every((a) => HALAL_KEYS.every((k) => a.werte[k] === "gut"))
          ? " Alle erfüllen die drei Merkmale. Wo sie sich unterscheiden, zeigen die Spalten zu den Kosten im Alltag."
          : ""}
      </RText>
      <RTabelle
        unterschrift="Note, Halal-Merkmale und Kosten im Alltag der Girokonten vorn im Vergleich: Kontoführung, Girocard, Bargeld einzahlen und Gebühren im Ausland"
        kopf={["Konto", "Note", "Halal-Merkmale", "Kontoführung im Monat", "Girocard", "Bargeld einzahlen", "Im Ausland"]}
        zeilen={giroVorn.map((a) => [
          <Nimm key={a.id} a={a} text={`${a.name} ${a.produkt}`.trim()} />,
          giroNoteText(a),
          // „unbekannt“ bleibt sichtbar als „offen“ (Offen ist nicht draußen, VG2-04), nie still als fehlendes Merkmal gezählt.
          `${HALAL_KEYS.filter((k) => a.werte[k] === "gut").length} von 3` +
            (HALAL_KEYS.some((k) => a.werte[k] === "unbekannt")
              ? `, ${HALAL_KEYS.filter((k) => a.werte[k] === "unbekannt").length} offen`
              : ""),
          kontofuehrung(a) || "–",
          girocardKurz(a),
          einzahlenKurz(a),
          auslandKurz(a),
        ])}
      />
      <RHinweis titel="Ein Tagesgeld kommt oft dazu: ignoriere es">
        Oft legt die Bank mit dem Girokonto ein Tagesgeld an. Zahle dort nichts ein, dann bleibt dein Konto ohne Zinsen.
      </RHinweis>
      {/* SEO112-08: Elias' YouTube-Video zum Vergleich, dieselbe Bauform wie in den Beiträgen (lädt erst beim Abspielen, Bild liegt bei uns und lädt erst beim Scrollen). */}
      <RH3 id="video-girokonto-vergleich">Der Girokonto-Vergleich als Video</RH3>
      <Video id={VIDEO_GIROKONTO.id} titel={VIDEO_GIROKONTO.titel} bild={VIDEO_GIROKONTO.bild} kapitel={KAPITEL_GIROKONTO} />
      {/* VIDEO-PLATZ (SEO85-Prüfbericht): Hier gehört später Elias' Video „So stellst du dein Girokonto ohne Zinsen um“ hin (Dispo auf null, Tagesgeld leer lassen),
          ohne Anbieter oder mit der aktuellen Nummer 1 (SEO83-03). Zweiter Platz: unter „So eröffnest du dein Girokonto“. */}

      {/* B4b: Fragen, wie Leute sie einer KI stellen (ki-fragen-kaufnah.tsv Nr. 4, 43, 44), nach dem Überblick. */}
      <KiFragen fragen={KI_FRAGEN} />
      {/* SEO117 Runde 2 (messung-runde2.md 5.3): der Zins-Check als Antwort-Block, Zahlen aus src/data/zinsCheck.ts. */}
      <ZinsCheckBlock name="Girokonten" />

      <RH2 id="was-ist-ein-girokonto">Was ist ein Girokonto?</RH2>
      <RText>
        Ein Girokonto ist das Konto für deinen Alltag. Dein Gehalt kommt dort an, Miete und Lastschriften gehen von dort ab.
      </RText>
      {/* SEO117 R1 (Elias SEO117-15: Girokonto bleibt Hauptwort, Varianten als Secondary): „bankkonto“ 4.400, „konto“ (Landkarte 1a, Abschnitt 6 Punkt 1). */}
      <RText>Viele sagen auch Bankkonto oder einfach Konto dazu. Gemeint ist dasselbe.</RText>
      <RText>Mit der Karte zahlst du im Laden und hebst Bargeld ab.</RText>
      <RText>
        Das Wort kommt vom italienischen giro, also Kreislauf. Gemeint ist das Geld, das hereinkommt und wieder hinausgeht.
      </RText>
      <RText>
        Ohne Girokonto bekommst du kein Gehalt und zahlst keine Miete per Lastschrift. Auch für dein{" "}
        <Link to="/vergleich/depot" className="font-semibold text-primary hover:underline">
          Depot
        </Link>{" "}
        brauchst du eins, denn von dort überweist du das Geld, das du anlegen willst.
      </RText>
      <RText>
        Girokonto und Depot sind also zwei verschiedene Dinge. Auf dem Girokonto liegt Geld für den Alltag, im Depot liegen
        Wertpapiere wie Halal-ETFs. Viele haben beides, oft bei zwei verschiedenen Anbietern.
      </RText>
      <RText>
        Für Muslime kommt eine Frage dazu: Liegt dein Geld ohne Zinsen, und wird dir kein Dispo eingeräumt? Genau das
        prüfen wir bei jedem Konto.
      </RText>

      <RH2 id="konten-im-test">Konten im Test: Welches Girokonto passt zu Muslimen?</RH2>
      <RText>
        Hier stehen die {["", "ein", "zwei", "drei"][giroTop3.length] ?? giroTop3.length} Konten, die in unserem Vergleich vorn liegen: was du für null Zinsen tust, was das
        Konto kostet und was im Ausland anfällt.
      </RText>
      {giroTop3.map((a) => {
        const marke = a.id === giroSiegerId ? auszeichnung : null;
        const saetze = [...kontoText(a), auslandSatz(a) ?? ""].filter(Boolean); // je Satz ein Absatz, am Handy höchstens vier Zeilen
        return (
          <section key={a.id} aria-labelledby={`konto-${a.id}`}>
            <RH3 id={`konto-${a.id}`}>
              {a.name}
              {marke ? `: ${marke}` : ` ${a.produkt}`}
            </RH3>
            {saetze.map((satz) => (
              <RText key={satz}>{satz}</RText>
            ))}
            <VorNachteile anbieter={a} vorteile={vorteile(a)} nachteil={nachteil(a)} />
            <AppBilder bilder={(a.haus && KONTO_APP_BILDER[a.haus]) || []} quelle={`Bilder: App von ${a.name} im ${APP_BILD_QUELLE}`} />
          </section>
        );
      })}

      {/* SEO116 (Lücke 1 aus Vault data/seo/seo116/dm-themen.md): je Bank eine Frage, wie Leute sie in DMs und bei der KI stellen; erster Satz die Antwort, alles aus den Daten (giroBankFragen). */}
      <RH2 id="fragen-zu-banken">Was ist mit meiner Bank?</RH2>
      <RText>Diese Banken nennen mir Leute am häufigsten, wenn sie fragen, ob ihr Girokonto ohne Zinsen geht.</RText>
      {giroBankFragen().map((f) => (
        <section key={f.id} aria-labelledby={f.id} data-bank-frage={f.id}>
          <RH3 id={f.id}>{f.frage}</RH3>
          {f.antwort.map((satz) => (
            <RText key={satz}>{satz}</RText>
          ))}
        </section>
      ))}
      {sieger && (
        <RText>
          Vorn in unserem Vergleich liegt <Nimm a={sieger} />
          {giroMerkmale(sieger).length ? `: ${reihe(giroMerkmale(sieger))}` : ""}
          {String(sieger.werte.kontofuehrung ?? "").trim().match(/^0\s?€$/) ? ", die Kontoführung kostet 0 € ohne Bedingung" : ""}.
        </RText>
      )}

      {(() => {
        const nr1 = giroVorn[0];
        if (!nr1 || nr1.id === KT_ID || nr1.werte.zinsfreiAbStart !== "gut") return null;
        const zeilen = zeilenGegen(KT_ID, nr1.id).filter((z) => KT_ZEILEN_MERKMALE.includes(z.merkmal));
        return (
          <>
            <RH2 id="islamisches-girokonto">Islamisches Girokonto: KT Bank oder normales Girokonto ohne Zinsen?</RH2>
            <RText>
              {/* SEO117 Runde 6: „islamisches konto eröffnen“ (Checker, Semantik); nur eine islamische Bank (Regelbuch seo-und-blog, Nie 03.12.). */}
              Ein islamisches Girokonto führt in Deutschland nur die KT Bank, sie beschreibt sich selbst als Bank mit islamkonformem Geschäftsmodell. Willst du ein islamisches Konto
              eröffnen, geht das beim Girokonto also nur dort. Ein normales Girokonto ohne Guthabenzinsen hat zum Beispiel {nr1.name}, vorn in unserem Vergleich.
            </RText>
            <RText>Was im Alltag anders ist, zeigt die Tabelle.</RText>
            <RTabelle
              unterschrift={`Islamisches Girokonto der KT Bank gegen das Girokonto von ${nr1.name}: Kontoführung, Zinsen, Dispo, Apple Pay und Bargeld einzahlen`}
              kopf={["Merkmal", "KT Bank", nr1.name]}
              zeilen={zeilen.map((z) => [z.merkmal, z.werte[0], z.werte[1]])}
            />
            {/*
              SEO117 Runde 3 (wettbewerb-runde3.md, halal konto Punkt 1): „halal konto“ als H3 mit Tabelle der Kontoarten. Jede Zeile aus belegten Sätzen der Seiten: Girokonto wie die FAQ
              „Was ist ein halal Girokonto?“ (giroRatgeber.ts), Tagesgeld wie der Hinweis „Ein Tagesgeld kommt oft dazu: ignoriere es“ und das Top-Zinskonto der Nr. 1 (Bank-Seite,
              Preisverzeichnis Norisbank), Depot wie DEPOT_HALAL_SATZ (depotRatgeber.ts), Trading-Konto wie /blog/ist-trading-haram („Darin fällt die Swap-Gebühr weg … Der Hebel bleibt“).
            */}
            <RH3 id="halal-konto">Welche Kontoart ist ein Halal Konto: Girokonto, Tagesgeld, Depot oder Trading-Konto?</RH3>
            <RText>
              Ein Halal Konto ist eins, auf dem dein Geld ohne Zinsen liegt und dir kein Kredit eingeräumt wird. Das geht beim Girokonto und beim Depot, ein Tagesgeld lässt du leer.
            </RText>
            <RTabelle
              unterschrift="Welche Kontoart ist ein Halal Konto: Girokonto, Tagesgeld, Depot und Trading-Konto, worauf es ankommt und ein Beispiel aus unseren Vergleichen"
              kopf={["Konto", "Worauf es ankommt", "Beispiel"]}
              zeilen={[
                ["Girokonto", "Guthaben ohne Zinsen, kein Dispo ab Start, Karte ohne Kredit", `${nr1.name}, vorn im Girokonto-Vergleich`],
                ["Tagesgeld", "zahlt Zinsen, darum leer lassen", nr1.id === "norisbank-top-girokonto" ? "das Top-Zinskonto der Norisbank" : "das Tagesgeld zum Girokonto"],
                ["Depot", "Guthaben ohne Zinsen, kein Kredit des Brokers", depotReihe[0] ? `${depotReihe[0].name}, vorn im Depot-Vergleich` : "siehe Depot-Vergleich"],
                ["Trading-Konto", "ein islamisches Konto streicht nur die Swap-Gebühr, der Hebel bleibt", "CFD- und Forex-Broker"],
              ]}
            />
            <RText>
              Was eine Bank islamisch macht und ob du als Muslim zur KT Bank musst:{" "}
              <Link to="/blog/islamische-bank-deutschland" className="font-semibold text-primary hover:underline">
                {beitragName("/blog/islamische-bank-deutschland")}
              </Link>
              .
            </RText>
          </>
        );
      })()}

      <RH2 id="girokonto-kosten">Kostenloses Girokonto im Vergleich</RH2>
      <RText>
        Kostenlos heißt bei den meisten Banken: 0 € Kontoführung, wenn jeden Monat genug Geld eingeht oder du jung bist.
      </RText>
      {/* SEO117 R1: „girokonto ohne gebühren“ 1.900 (Landkarte 1a). */}
      <RText>Suchst du ein Girokonto ohne Gebühren, schau deshalb zuerst auf die Bedingung hinter den 0 €.</RText>
      {/* H9: Kostenarten als Liste wie im Depot-Block („Welche Kosten können entstehen?“ bei Finanzfluss). */}
      <RText>Beim Girokonto können diese Kosten anfallen:</RText>
      <RListe
        punkte={[
          {
            titel: "Kontoführung",
            // SEO117 Runde 6: „monatliche gebühr“ (Semrush On Page SEO Checker, vergleich-girokonto, Semantik).
            text: `Die monatliche Gebühr fürs Konto. Bei ${giroOhneMindesteingangAnzahl} Konten ohne Zinsen ist sie immer 0 €, bei vielen anderen nur mit Bedingung.`,
          },
          { titel: "Karten", text: "Girocard und Debitkarte kosten bei manchen Banken extra, oft ein bis zwei Euro im Monat." },
          { titel: "Bargeld", text: "Abheben an fremden Automaten und Einzahlen kosten bei vielen Konten eine Gebühr." },
          { titel: "Ausland", text: "Abheben und Bezahlen in einer anderen Währung kostet oft einen Anteil vom Betrag." },
        ]}
      />
      <RText>So viel zahlst du bei den {giroVorn.length} Konten vorn im Vergleich.</RText>
      <RTabelle
        unterschrift="Kosten der Girokonten vorn im Vergleich"
        kopf={["Konto", "Kontoführung", "Girocard", "Debitkarte", "Bargeld abheben", "Passt zu"]}
        zeilen={giroVorn.map((a, i) => [
          <Nimm key={a.id} a={a} />,
          kontofuehrung(a) || "–",
          String(a.werte.girocard ?? "–"),
          String(a.werte.debitkarte ?? "–"),
          String(a.werte.abhebungen ?? "–"),
          giroPasstZuReihe(giroVorn)[i],
        ])}
      />

      <RText>
        Schau dabei auch auf die Karten. Bei manchen Konten kostet die Girocard extra, bei anderen die Debitkarte. In der
        Tabelle steht beides in eigenen Spalten.
      </RText>

      {/* H9: wie Finanzfluss „ohne Mindestgehaltseingang“ als eigene H2 (vorher H3). */}
      {giroOhneMindesteingang.length > 0 && (
        <>
          <RH2 id="ohne-mindesteingang">Kostenloses Girokonto ohne Mindesteingang</RH2>
          <RText>
            Beim Mindesteingang muss jeden Monat ein bestimmter Betrag auf dem Konto ankommen, meist dein Gehalt. Kommt
            weniger, kostet die Kontoführung Geld.
          </RText>
          {spanne && (
            <RText>
              Bei den Konten vorn in unserem Vergleich liegt diese Grenze zwischen {spanne.von} und {spanne.bis} im Monat.
            </RText>
          )}
          <RText>
            Bei {giroOhneMindesteingangAnzahl} Konten ohne Zinsen kostet die Kontoführung 0 €, egal wie viel Geld eingeht.
            So ein kostenloses Konto passt, wenn dein Gehalt auf ein anderes Konto kommt, etwa als Zweitkonto.
          </RText>
          <RText>
            Auch wenn du wenig oder unregelmäßig Geld bekommst, etwa im Minijob, bist du mit einem solchen Konto auf der
            sicheren Seite.
          </RText>
          <ul className="mt-6">
            {giroOhneMindesteingang.map((a) => (
              <li key={a.id} className="relative pb-3 pl-7 text-[18px] leading-[28px] text-foreground">
                <ChevronRight className="absolute left-0 top-1 h-5 w-5 text-primary" strokeWidth={3} aria-hidden />
                <span className="font-semibold">
                  <Nimm a={a} text={`${a.name} ${a.produkt}`} />:
                </span>{" "}
                {nachteil(a)?.text ? `0 € Kontoführung. ${nachteil(a)?.text}.` : "0 € Kontoführung."}
              </li>
            ))}
          </ul>
          {giroOhneMindesteingang[0]?.link && giroOhneMindesteingang[0].werte.zinsfreiAbStart !== "schlecht" && (
            <div className="mt-6 max-w-sm">
              <AngebotsKnopf link={giroOhneMindesteingang[0].link} />
            </div>
          )}
        </>
      )}

      <RH2 id="zinsen-und-dispo">Zinsen und Dispo beim Girokonto</RH2>
      <RText>
        Für Muslime zählen zwei Dinge, die in normalen Vergleichen fehlen: Zinsen auf dein Guthaben und der Dispo. Beides
        steht in unserer Tabelle in eigenen Zeilen.
      </RText>
      <RH3 id="ohne-zinsen">Guthaben ohne Zinsen</RH3>
      {/* Beleg „Zinsen sind Riba“ (SEO86 MUSS 8): ~/hourani/positionen/bankkonten.md, Sheikh Ibrahim Hourani, ilmCast Ep. 13, 00:10:23 („Weil da geht es um Reba.“,
          „Reba“ = Ribā, zu Festgeld-, Tagesgeldkonto und Sparbuch) und 00:12:36 („Das ist Riba und Haram.“ zu jedem Konto, das für die Einlage einen festen Betrag zahlt). */}
      <RText>
        Manche Banken zahlen Zinsen auf das Guthaben, und Zinsen sind Riba. {giroOhneZinsen} der {giroAnzahl} Konten kannst
        du ohne Zinsen nutzen.
      </RText>
      <RText>
        Wirbt eine Bank mit Zinsen, gilt der Zins meist für ein Tagesgeld daneben und nicht für das Girokonto selbst. Schau
        darum in unserer Tabelle nach, was beim Konto gilt.
      </RText>
      <RText>
        Eine Bank mit islamischem Geschäftsmodell gibt es in Deutschland einmal. Was sie im Alltag kann, steht unter{" "}
        <Link to="/blog/islamische-bank-deutschland" className="font-semibold text-primary hover:underline">
          islamische Bank: was die KT Bank im Alltag kann
        </Link>
        .
      </RText>
      <RText>
        Kommt ein Tagesgeld mit dem Konto, zahle dort nichts ein. Wie du dein Konto in zehn Minuten umstellst, steht im
        Beitrag{" "}
        <Link to="/blog/girokonto-ohne-zinsen" className="font-semibold text-primary hover:underline">
          {beitragName("/blog/girokonto-ohne-zinsen")}
        </Link>
        .
      </RText>
      <RH3 id="ohne-dispo">Girokonto ohne Dispo</RH3>
      <RText>
        Der Dispo ist ein Kredit: Überziehst du dein Konto, zahlst du Zinsen.
      </RText>
      <RText>
        Bei {giroOhneDispo} der {giroAnzahl} Konten bekommst du ab Start keinen Dispo, bei den übrigen lässt er sich abschalten.
      </RText>
      <RText>
        Hast du schon einen Dispo, schreib der Bank, dass du ihn kündigen willst. Bei manchen Banken stellst du ihn auch in der
        App auf 0 €.
      </RText>
      <RText>
        Was du tun kannst, wenn schon ein Dispo im Minus steht, liest du in{" "}
        <Link to="/blog/dispo-und-schulden" className="font-semibold text-primary hover:underline">
          {beitragName("/blog/dispo-und-schulden")}
        </Link>
        .
      </RText>
      <RText>
        Auch bei der Karte geht es um Kredit. Welche Karte islamisch passt, steht im Beitrag{" "}
        <Link to="/blog/kreditkarte-halal" className="font-semibold text-primary hover:underline">
          {beitragName("/blog/kreditkarte-halal")}
        </Link>
        .
      </RText>

      <RH2 id="welche-karte">Welche Karte brauchst du?</RH2>
      <RText>Mit der Girocard zahlst du in fast jedem Laden in Deutschland und hebst Geld ab.</RText>
      <RText>Viele nennen sie noch EC-Karte. Gemeint ist dieselbe Karte, die du an der Kasse in den Leser steckst oder hinhältst.</RText>
      <RText>
        Die Debitkarte von Visa oder Mastercard brauchst du online, im Ausland und für Apple Pay oder Google Pay.
      </RText>
      {giroBeideKarten.length > 0 && (
        <RText>
          Beide Karten kostenlos und ohne Kreditrahmen bekommst du zum Beispiel bei{" "}
          {reihe(giroBeideKarten.slice(0, 3).map((a) => a.name))}.
        </RText>
      )}
      <RText>
        Für Online-Käufe und Zahlungen im Ausland reicht heute meist die Debitkarte. Sie zieht das Geld direkt von deinem
        Konto ab, einen Kreditrahmen brauchst du dafür nicht.
      </RText>
      <RH3 id="bargeld">Bargeld abheben und einzahlen</RH3>
      <RText>
        {/* SEO117 Runde 6: „kostenlos geld abheben“ (Checker, Semantik), Zahl aus den Daten wie vorher. */}
        Abheben ist meist kein Problem. Bei {giroUnbegrenztAbheben} der {giroAnzahl} Konten kannst du unbegrenzt kostenlos Geld abheben,
        bei vielen anderen einige Male im Monat.
      </RText>
      <RText>
        Einzahlen ist schwieriger. Bei {giroOhneEinzahlen} der {giroAnzahl} Konten kannst du gar kein Bargeld einzahlen.
        Andere nehmen dafür eine Gebühr, oft an der Kasse im Supermarkt.
      </RText>

      <RH2 id="geld-abheben-im-ausland">Geld abheben im Ausland</RH2>
      <RText>
        Auf Reisen, bei Umrah oder beim Besuch in der Heimat zählt, was Bargeld und Kartenzahlung im Ausland kosten.
      </RText>
      <RText>
        Die Tabelle zeigt die Konten vorn im Vergleich und Konten weiter hinten, bei denen Gebühren anfallen.
      </RText>
      <RTabelle
        unterschrift="Gebühren im Ausland, Finanzfluss-Vergleich, Stand 19.09.2026"
        kopf={["Konto", "Abheben im Euro-Ausland", "Abheben in Fremdwährung", "Bezahlen in Fremdwährung"]}
        zeilen={auslandZeilen(giroAuslandListe, (a) => (
          <Nimm key={a.id} a={a} text={`${a.name} ${a.produkt}`} />
        ))}
      />
      <RText>
        In unserer Note zählt jede dieser drei Gebühren ein Drittel des Kriteriums „Ausland“. Den vollen Punkt gibt es nur
        bei 0 €.
      </RText>
      <RText>
        Ein Tipp für den Automaten im Ausland: Wähle immer die Landeswährung, also Riyal oder Lira statt Euro. Sonst rechnet
        der Automat selbst um, und das ist meist teurer.
      </RText>
      <RText>
        Für die Umrah nimm am besten zwei Karten mit. Geht eine am Automaten nicht, hast du noch die andere.
      </RText>
      {/* SEO106 (Linkplan): Zubringer für den Auswanderungsrechner, Zielwort „auswandern türkei“. */}
      <RText>
        Willst du ganz wegziehen, rechne vorher durch, wie weit dein Netto reicht:{" "}
        <Link to="/auswanderungsrechner" className="font-semibold text-primary hover:underline">
          Auswandern in die Türkei
        </Link>
        .
      </RText>
      <RText>
        Kleine Prozente summieren sich. Nimmt dein Konto 1,5 % für Zahlungen in Fremdwährung, zahlst du bei 1.000 € Ausgaben auf
        der Reise 15 € extra.
      </RText>

      {/* H9: wie Finanzfluss „Girokonto für junge Leute“ als eigene H2 (vorher H3), mit „Studenten“ (die Adresse
          /vergleich/girokonto-studenten leitet seit VG8-02 hierher). Quelle Eltern-Satz: https://www.gesetze-im-internet.de/bgb/__107.html
          (§ 107 BGB, Einwilligung des gesetzlichen Vertreters), gelesen 01.12.2026. */}
      {giroJung.length > 0 && (
        <>
          <RH2 id="junge-leute">Girokonto für junge Leute und Studenten</RH2>
          <RText>
            Bist du jung, zahlst du bei diesen Konten nichts, auch ohne Gehalt. Danach gilt der Mindesteingang.
          </RText>
          {alter && (
            <RText>
              Die Altersgrenze liegt bei den Konten hier zwischen {alter.von} und {alter.bis} Jahren. Es zählt nur dein Alter,
              ein Studentenausweis ist keine Bedingung.
            </RText>
          )}
          <RTabelle
            unterschrift="Kostenlos für junge Leute"
            kopf={["Konto", "Kostenlos unter", "Danach 0 € ab", "Sonst"]}
            zeilen={giroJung.map((a) => [
              <Nimm key={a.id} a={a} />,
              `${altersGrenze(a)} Jahren`,
              mindestEingang(a) ? `${mindestEingang(a)} Eingang` : "–",
              sonstPreis(a) ? `${sonstPreis(a)} im Monat` : "–",
            ])}
          />
          <RText>
            Merk dir den Geburtstag, an dem die Grenze endet. Ab dann kostet das Konto Geld, wenn nicht genug Gehalt eingeht.
            Als Azubi zählt dein Ausbildungsgehalt dabei als Geldeingang.
          </RText>
          <RText>
            Bist du noch keine 18, brauchst du für das Konto die Zustimmung deiner Eltern. Das schreibt das Gesetz vor.
          </RText>
          <RText>
            Viele Eltern eröffnen das erste Konto zusammen mit ihrem Kind. So lernt es früh, mit eigenem Geld umzugehen.
          </RText>
        </>
      )}

      {/* H9: wie Finanzfluss „Girokonto für Selbstständige“. Keine Zahl aus dem Geschäftskonto-Vergleich, damit die Seite dessen Daten nicht lädt. */}
      <RH2 id="selbststaendige">Girokonto für Selbstständige</RH2>
      <RText>
        Du arbeitest als Freiberufler oder hast ein Gewerbe angemeldet. Dann fragst du dich, ob dein privates Girokonto
        reicht.
      </RText>
      <RText>
        Für Freiberufler und Einzelunternehmer ist ein eigenes Geschäftskonto keine Pflicht. Viele Banken verbieten in ihren
        Bedingungen aber, das private Konto geschäftlich zu nutzen. Lies das nach, bevor die erste Rechnung bezahlt wird.{" "}
        {NORIS_EIGNUNG_SATZ}
      </RText>
      <RText>
        Ein zweites Konto trennt Privates und Geschäftliches. Das spart dir Zeit bei der Steuer. Führst du eine GmbH oder UG,
        brauchst du ohnehin ein Konto auf den Namen der Firma.
      </RText>
      <RText>
        Ein Geschäftskonto kann auch mehr als ein Girokonto. Viele bieten Unterkonten für die Steuer und eine Verbindung zu
        deinem Buchhaltungsprogramm.
      </RText>
      <RText>
        Welche Geschäftskonten ohne Zinsen und ohne Dispo ab Start laufen, zeigt unser{" "}
        <Link to="/vergleich/geschaeftskonto" className="font-semibold text-primary hover:underline">
          Geschäftskonto-Vergleich
        </Link>
        .
      </RText>

      {/* H9: wie Finanzfluss „Girokonto mit Schufa-Eintrag“. Quellen, gelesen 01.12.2026:
          https://www.gesetze-im-internet.de/zkg/__31.html (Pflicht zum Basiskonto, Angebot spätestens zehn Geschäftstage nach dem Antrag),
          https://www.gesetze-im-internet.de/zkg/__34.html (Ablehnung nur aus den Gründen der §§ 35 bis 37, dort kein Schufa-Grund),
          https://www.gesetze-im-internet.de/zkg/__38.html („Zahlungsdienste ohne Kreditgeschäft“),
          https://www.gesetze-im-internet.de/zkg/__41.html (Entgelt „muss angemessen sein“). */}
      <RH2 id="schufa">Girokonto trotz Schufa-Eintrag</RH2>
      <RText>
        Viele Banken fragen bei der Eröffnung die Schufa ab. Steht dort ein negativer Eintrag, lehnen sie den Antrag oft ab.
      </RText>
      {/* SEO117 R4 (funnel-landkarte Rang 5): „konto trotz schufa“ 590 und „bankkonto ohne schufa“ 480 wortgleich (Elias SEO117-15: andere Begriffe als Secondary,
          SEO117-20: „keine schlechte Idee mit ohne Schufa“); „girokonto ohne schufa“ steht in der FAQ, „guthabenkonto“ als H3 unten. */}
      <RText>Dann suchst du ein Konto trotz Schufa, also ein Bankkonto ohne Schufa-Abfrage. Ein Girokonto bekommst du trotzdem.</RText>
      {/* SEO117 R1: „girokonto ohne schufa“ 1.600, KD 38 (Landkarte P4): steht als Frage in giroFragen (giroRatgeber.ts). */}
      <RH3 id="basiskonto">Dein Recht auf ein Basiskonto</RH3>
      <RText>
        Jede Bank, die Konten für Privatkunden anbietet, muss dir ein Basiskonto eröffnen.
      </RText>
      <RText>
        Ablehnen darf sie nur aus wenigen Gründen, die im Zahlungskontengesetz stehen. Ein schlechter Schufa-Eintrag gehört
        nicht dazu.
      </RText>
      <RText>
        Die Bank muss dir das Konto spätestens zehn Geschäftstage nach deinem Antrag anbieten. Frag dafür ausdrücklich nach
        dem Basiskonto.
      </RText>
      <RText>
        Mit dem Basiskonto bekommst du dein Gehalt und zahlst deine Rechnungen. Das Gesetz beschreibt es als Konto ohne
        Kreditgeschäft, einen Dispo bekommst du darauf in der Regel nicht.
      </RText>
      <RText>Kostenlos ist es oft nicht. Die Gebühr muss aber angemessen sein, auch das steht im Gesetz.</RText>
      {/* Quelle: https://www.gesetze-im-internet.de/zpo/__850k.html (§ 850k Abs. 1 ZPO: jederzeit, auch bei negativem Saldo, nur auf
          Guthabenbasis), gelesen 01.12.2026. */}
      <RH3 id="p-konto">Wenn eine Pfändung droht</RH3>
      <RText>
        Liegt eine Pfändung vor oder droht sie, kannst du jedes Girokonto in ein Pfändungsschutzkonto umwandeln lassen. Das
        geht jederzeit, auch wenn dein Konto im Minus steht.
      </RText>
      <RText>
        Ein Pfändungsschutzkonto läuft nur auf Guthabenbasis, also ohne Dispo. Ein Grundbetrag für deinen Alltag bleibt dann
        geschützt.
      </RText>
      <RText>
        Läuft dein Basiskonto eine Weile ohne Probleme, frag die Bank, ob sie es in ein normales Girokonto umwandelt.
      </RText>
      {/* SEO116 (Auftrag Punkt 5): die zwei Fragen der Leute wörtlich als H3, erster Satz die Antwort (giroSchufaFragen, Quellen dort). */}
      {giroSchufaFragen().map((f) => (
        <section key={f.id} aria-labelledby={f.id}>
          <RH3 id={f.id}>{f.frage}</RH3>
          {f.antwort.map((satz) => (
            <RText key={satz}>{satz}</RText>
          ))}
        </section>
      ))}

      {/* H9: wie Finanzfluss „Girokonto für Ausländer“. Quelle Basiskonto für alle mit rechtmäßigem Aufenthalt in der EU, auch Asylsuchende:
          https://www.gesetze-im-internet.de/zkg/__31.html (§ 31 Abs. 1 ZKG), gelesen 01.12.2026. Ident-Zahlen aus der Zeile „Ident-Verfahren“. */}
      <RH2 id="auslaender">Girokonto für Ausländer und Neu in Deutschland</RH2>
      <RText>
        Du bist neu in Deutschland, zum Studium oder zur Arbeit. Ein Girokonto brauchst du fast sofort, oft schon für den
        Mietvertrag.
      </RText>
      <RText>
        Dafür brauchst du einen gültigen Ausweis oder Reisepass und eine Adresse in Deutschland. Die Steuer-ID kommt nach
        der Anmeldung per Post, du kannst sie meist nachreichen.
      </RText>
      <RText>
        Kommst du aus einem Land außerhalb der EU, will die Bank manchmal auch deinen Aufenthaltstitel sehen. Halte ihn bei der
        Eröffnung bereit.
      </RText>
      <RText>
        Bei {giroFotoIdent} der {giroAnzahl} Konten reicht ein Foto von Ausweis und Gesicht in der App. Bei {giroPostIdent}{" "}
        Konten geht auch Post-Ident in einer Filiale der Post. Klappt die Prüfung per Video mit deinem Pass nicht, frag nach
        diesem Weg.
      </RText>
      <RText>
        Lehnt dich jede Bank ab, hilft das Basiskonto. Das Recht darauf hat jeder, der sich rechtmäßig in der EU aufhält,
        auch Asylsuchende.
      </RText>
      <RText>
        Schickst du Geld an deine Familie in der Heimat, schau auf die{" "}
        <a href="#geld-abheben-im-ausland" className="font-semibold text-primary hover:underline">
          Gebühren im Ausland
        </a>{" "}
        weiter oben.
      </RText>

      {/* H9: wie Finanzfluss „Wie gehe ich vor?“, als Fragen an den Leser. Zahlen aus den Daten. */}
      <RH2 id="welches-girokonto-passt">Welches Girokonto passt zu dir?</RH2>
      <RText>
        Beantworte dir vor der Eröffnung diese Fragen. Dann findest du in der Tabelle oben schnell dein Konto.
      </RText>
      {/* SEO115 U1: Tabelle „Wenn du …, nimm …“ wie beim Geschäftskonto; je Zeile das erste Konto ohne Zinsen und ohne Dispo, das laut Daten dazu passt. */}
      {giroWasPasst().length > 0 && (
        <RTabelle
          unterschrift="Das Girokonto ohne Zinsen, das je Lage vorn liegt"
          kopf={["Wenn du …", "Nimm", "Kontoführung"]}
          zeilen={giroWasPasst().map(({ wenn, a, fuehrung }) => [wenn, <Nimm key={wenn} a={a} />, fuehrung])}
        />
      )}
      <RListe
        punkte={[
          {
            titel: "Wie viel Geld kommt jeden Monat an?",
            text: "Liegt dein Gehalt unter der Grenze für den Mindesteingang, nimm ein Konto, das ohne Bedingung 0 € kostet.",
          },
          ...(alter
            ? [{ titel: "Wie alt bist du?", text: `Unter ${alter.bis} Jahren sind einige Konten kostenlos, auch ohne Gehalt.` }]
            : []),
          {
            titel: "Zahlst du Bargeld ein?",
            text: `Bei ${giroOhneEinzahlen} der ${giroAnzahl} Konten geht das nicht. Brauchst du es, achte auf die Zeile „Bargeld einzahlen“.`,
          },
          {
            titel: "Brauchst du eine Filiale?",
            text: `${giroMitFiliale} der ${giroAnzahl} Konten haben Filialen. Der Filter „Mit Filialen“ zeigt dir nur diese.`,
          },
          {
            titel: "Reist du oft?",
            text: "Für Umrah oder den Urlaub zählen die Gebühren im Ausland mehr als die Kontoführung.",
          },
          {
            titel: "Zahlst du mit dem Handy?",
            text: `Apple Pay oder Google Pay gibt es bei ${giroApplePay} der ${giroAnzahl} Konten.`,
          },
          {
            titel: "Willst du auch anlegen?",
            text: "Manche Banken bieten Girokonto und Depot zusammen. Ob du das Depot dort ohne Zinsen nutzen kannst, zeigt der Depot-Vergleich.",
          },
        ]}
      />
      <RText>
        Am meisten zählen meist die ersten beiden Fragen. Sie entscheiden, ob dich das Konto jeden Monat etwas kostet oder
        nicht.
      </RText>

      <RH2 id="girokonto-eroeffnen">So eröffnest du dein Girokonto</RH2>
      {/* SEO117 Runde 3 (halal konto Punkt 2): „Halal Konto eröffnen“, Schritte wie die KI-Frage „Wie kann ich als Muslim ein Konto eröffnen?“ (giroKiFragen); eine Dauer steht in den Daten nicht. */}
      <RText>
        Ein Halal Konto eröffnest du wie jedes Girokonto online. Danach lässt du das Tagesgeld leer und beantragst keinen Dispo.
      </RText>
      {/* SEO117 R1: „bankkonto online eröffnen“ 1.300, „bankkonto eröffnen“ 2.900 (Landkarte 1a); Zahl wie im Abschnitt „Girokonto für Ausländer“. */}
      <RText>
        Ein Bankkonto online eröffnen geht bei {giroOnlineIdent === giroAnzahl ? `allen ${giroAnzahl}` : `${giroOnlineIdent} der ${giroAnzahl}`} Konten, zum Beispiel per Video in der App. Bei {giroFotoIdent} der {giroAnzahl} reicht sogar ein Foto von Ausweis und Gesicht.
      </RText>
      <RText>
        Du brauchst deinen Ausweis oder Reisepass, eine Adresse in Deutschland und ein Handy mit Kamera. Die Steuer-ID fragt
        die Bank im Antrag ab.
      </RText>
      <RListe
        punkte={[
          { titel: "Schritt 1", text: "Wähle das Konto im Vergleich oben und tippe auf den Knopf zum Anbieter." },
          { titel: "Schritt 2", text: "Fülle den Antrag mit Name, Adresse und Steuer-ID aus. Einen Dispo beantragst du nicht." },
          {
            titel: "Schritt 3",
            text: `Bestätige deinen Ausweis${giroIdents.length ? `, je nach Bank per ${reihe(giroIdents).replace(/ und ([^ ]+)$/, " oder $1")}` : ""}.`,
          },
          { titel: "Schritt 4", text: "Nach ein paar Tagen kommen Karte und Zugang per Post. Ein Tagesgeld, das mitkommt, lässt du leer." },
        ]}
      />

      <RH2 id="girokonto-wechseln">Girokonto wechseln</RH2>
      <RText>
        Bei {giroMitWechsel} der {giroAnzahl} Konten gibt es einen Kontowechsel-Service. Er meldet Arbeitgeber, Lastschriften
        und Daueraufträge für dich um.
      </RText>
      {/* SEO117 R1: „bank wechseln“ 2.400, KD 31 (Landkarte 1a). */}
      <RText>Mit diesem Service musst du beim Bank wechseln nicht jede Lastschrift selbst umstellen.</RText>
      {/* Quelle: https://www.gesetze-im-internet.de/zkg/__20.html (§ 20 ZKG, Kontenwechselhilfe, nicht bei Banken außerhalb Deutschlands),
          gelesen 01.12.2026. */}
      <RText>
        Banken mit Sitz in Deutschland müssen dir beim Wechsel helfen, so steht es im Zahlungskontengesetz. Bei Banken aus
        anderen Ländern meldest du deine neue IBAN selbst.
      </RText>
      <RText>
        Lass das alte Konto nach dem Wechsel noch ein paar Wochen offen. So fängst du Zahlungen auf, die noch dorthin gehen.
      </RText>
      <RListe
        punkte={[
          { titel: "Neues Konto zuerst", text: "Eröffne das neue Konto, bevor du das alte kündigst." },
          { titel: "Wechsel-Service starten", text: "Starte ihn im Online-Banking des neuen Kontos und melde dort dein altes Konto an." },
          { titel: "Altes Konto kündigen", text: "Kündige erst, wenn Gehalt und Lastschriften auf dem neuen Konto ankommen." },
        ]}
      />

      {/* H9: wie Finanzfluss „Wie kündige ich mein Girokonto?“. Quelle: https://www.gesetze-im-internet.de/bgb/__675h.html (§ 675h Abs. 1:
          jederzeit, Frist höchstens ein Monat; Abs. 4: kein Entgelt für die Kündigung), gelesen 01.12.2026. „sparkasse alternative“ aus der
          Keyword-Landkarte (Nebenwort von /vergleich/girokonto). */}
      <RH2 id="girokonto-kuendigen">Girokonto kündigen</RH2>
      <RText>
        Ein Girokonto kannst du jederzeit kündigen. Eine Frist von mehr als einem Monat darf die Bank nicht verlangen, und für
        die Kündigung selbst darf sie kein Geld nehmen.
      </RText>
      <RText>
        Kündige erst, wenn alles auf dem neuen Konto läuft. Prüfe vorher, ob noch Lastschriften oder Daueraufträge vom alten
        Konto abgehen.
      </RText>
      <RText>
        Steht das alte Konto im Minus, gleiche es vorher aus. Ein Restguthaben überweist dir die Bank auf das neue Konto.
        Kam mit dem Konto ein Tagesgeld, kündigst du es gleich mit.
      </RText>
      <RText>
        Suchst du eine{" "}
        <Link to="#haeufige-fragen" className="font-semibold text-primary hover:underline">
          Sparkasse Alternative
        </Link>{" "}
        oder eine Alternative zu deiner Hausbank, findest du in der Tabelle oben Konten mit 0 € Kontoführung.
      </RText>

      <RH2 id="girokonto-sicher">Wie sicher ist dein Girokonto?</RH2>
      {/* SEO117 Runde 6 (ChatGPT-Messung Runde 5: Einleitung nicht pauschal): Grenze je Kunde und Bank, alle Konten bei derselben Bank zusammen (§ 7 Abs. 3 EinSiG),
          E-Geld-Anbieter ohne oder nur mit teilweiser Sicherung stehen darunter aus den Daten. */}
      <RText>Bei einer Bank in der EU ist dein Guthaben auf dem Girokonto bis 100.000 € gesetzlich abgesichert.</RText>
      <RText>
        Geht die Bank pleite, bekommst du dein Geld bis zu dieser Summe zurück. Die Grenze gilt je Bank für alle deine Konten dort zusammen, auch wenn du sie
        über verschiedene Apps eröffnet hast.
      </RText>
      {/* Quelle: https://www.gesetze-im-internet.de/einsig/__8.html (§ 8 Abs. 1 EinSiG, 100 000 Euro) und Richtlinie 2014/49/EU Art. 6
          (gleiche Deckungssumme in jedem EU-Land), https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32014L0049, gelesen 01.12.2026. */}
      <RText>
        Sitzt die Bank in einem anderen EU-Land, greift die Einlagensicherung dieses Landes. Auch dort sind es bis zu 100.000 €
        je Kunde und Bank.
      </RText>
      {/* SEO117 Runde 5 (ChatGPT-Prüfung Runde 3, „Einlagensicherung je Anbieter“): je Bank der belegte Wert aus src/data/giroEinlagensicherung.ts,
          Beleg und Abrufdatum in den Daten. Ohne Beleg bleibt die Zelle leer („–“). */}
      {giroOhneEinlagensicherung.length > 0 && (
        <RText>
          {giroOhneEinlagensicherung.length === 1 ? "Eine Ausnahme ist" : "Ausnahmen sind"} {reihe(giroOhneEinlagensicherung)}. Dort gibt es keine
          Einlagensicherung, dein Geld wird getrennt vom Geld des Anbieters verwahrt.
        </RText>
      )}
      {/* SEO117 Runde 6: Vivid ist ein E-Geld-Institut, gesichert ist nur der Teil bei der Partnerbank Natixis (Beleg in giroEinlagensicherung.ts). */}
      {giroTeilweiseGesichert.length > 0 && (
        <RText>
          Bei {reihe(giroTeilweiseGesichert)} ist nur der Teil deines Guthabens gesetzlich gesichert, der bei der Partnerbank liegt. Den Rest verwahrt{" "}
          {giroTeilweiseGesichert.length === 1 ? "der Anbieter" : "jeder Anbieter"} getrennt vom eigenen Geld.
        </RText>
      )}
      <RTabelle
        unterschrift="Einlagensicherung je Bank im Girokonto-Vergleich"
        kopf={["Bank", "Einlagensicherung"]}
        zeilen={giroEinlagenZeilen.map(({ bank, beleg }) => [bank, beleg?.wert ?? "–"])}
      />
      <RText>
        Die größere Gefahr im Alltag ist Betrug. Gib deine PIN und deine TAN nie am Telefon oder per Mail weiter. Deine Bank
        fragt danach nie.
      </RText>
      <RText>
        Schalte die Bestätigung per App ein und schau regelmäßig in deine Umsätze. Siehst du eine fremde Abbuchung, ruf sofort
        bei deiner Bank an und lass die Karte sperren.
      </RText>

      <RH2 id="nicht-empfohlen">Diese Girokonten empfehlen wir nicht</RH2>
      <RText>
        Hier bekommst du Zinsen auf dein Guthaben und kannst sie nicht abschalten. Darum stehen diese Konten ganz hinten.
      </RText>
      <ul className="mt-6">
        {giroAbgeraten.map(({ anbieter, grund }) => (
          <li key={anbieter.id} className="relative pb-3 pl-7 text-[18px] leading-[28px] text-foreground">
            <span className="absolute left-0 top-1 flex h-5 w-5 items-center justify-center rounded-full bg-destructive">
              <X className="h-3.5 w-3.5 text-destructive-foreground" strokeWidth={3} aria-hidden />
            </span>
            <span className="font-semibold">
              {anbieter.name} {anbieter.produkt}
            </span>
            : {grund}
          </li>
        ))}
      </ul>

      <RH2 id="so-vergleichen-wir">So vergleichen wir die Girokonten</RH2>
      <RText>
        Ein Girokonto-Vergleich schaut meist nur auf die Kosten. Für Muslime kommen drei Fragen dazu, und Halal und Kosten
        zählen bei uns je zur Hälfte:
      </RText>
      <RListe
        punkte={[
          ...kriterien,
          {
            titel: "Kosten",
            text: "Kontoführung, Girocard und Debitkarte, Bargeld abheben und einzahlen, Gebühren im Ausland, Apple Pay und Google Pay, Überweisung, Support, Kontowechsel, App und Ident-Verfahren.",
          },
          /* VL1 (06.12.2026): Halal-Extra, Regel 19 der Rangfolge. */
          {
            titel: "Halal-Extra",
            text: "0,5 Punkte für ein Halal-Angebot, das es höchstens bei zwei Banken gibt. Heute die KT Bank mit Islamic Banking.",
          },
        ]}
      />
      {giroOffen > 0 && (
        <RText>
          Bei {giroOffen} Konten steht der Zins auf „Offen“. Wir fragen dort nach.
        </RText>
      )}
      <p className="mt-3 text-[18px] leading-[28px]">
        <Link to="/vergleiche/methodik" className="font-semibold text-primary hover:underline">
          So entsteht die Bewertung
        </Link>
      </p>

      {sieger && (
        <>
          <RH2 id="fazit">Fazit</RH2>
          <RText>
            In unserem Girokonto-Vergleich liegt {sieger.name} vorn
            {giroMerkmale(sieger).length ? `: ${reihe(giroMerkmale(sieger))}` : ""}
            .
          </RText>
          <RText>Prüfe vor dem Abschluss nur, ob du die Bedingung für 0 € Kontoführung erfüllst.</RText>
          <RText>
            Für die meisten reicht ein Konto mit 0 € Kontoführung, einer kostenlosen Karte und ohne Dispo ab Start. Welches
            das für dich ist, hängt vor allem an deinem Geldeingang und deinem Alter.
          </RText>
          {(sieger.link || normalerLink(sieger)) && sieger.werte.zinsfreiAbStart !== "schlecht" && (
            <div className="mt-6 max-w-sm">
              <AngebotsKnopf link={sieger.link} normal={normalerLink(sieger)} />
            </div>
          )}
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
            <AccordionContent forceMount className="px-4 text-[18px] leading-[28px] text-foreground"><FaqAntwort text={item.antwort} /></AccordionContent>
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
