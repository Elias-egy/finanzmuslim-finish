import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, X } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  AppBilder,
  RH2,
  RH3,
  RHinweis,
  RKurzGesagt,
  RListe,
  RTabelle,
  RText,
  VergleichsRatgeber,
  VorNachteile,
  type RatgeberEintrag,
} from "./VergleichsRatgeber";
import { AngebotsKnopf } from "./VergleichsBausteine";
import { ANKER_VERGLEICH } from "@/data/ankertexte";
import { kostenKurz } from "@/data/kostenKurz";
import { APP_BILD_QUELLE, APP_BILDER_ERWARTET, DEPOT_APP_BILDER, EIGENE_APP_BILDER } from "@/data/depotAppBilder";
import {
  brokerText,
  depotAbgeraten,
  depotOffen,
  depotAnzahl,
  depotGebuehrFrei,
  depotHalalAbdeckung,
  depotNurDeutschland,
  depotSparplanFrei,
  depotSteuerAbgefuehrt,
  etfKostenBeispiel,
  sparplanStart,
  depotMeisteHalalId,
  depotOhneZinsen,
  depotOhneZinsenSatz,
  depotSiegerId,
  depotVorn,
  nachteil,
  sparplanVon,
  sparplanZeilen,
  depotSiegerSatz,
  vorteile,
} from "@/data/depotRatgeber";
import { DERIVATE, KAUF_FINANZEN, KAUF_GESCHAEFT, KREDIT_MARGIN, ZINS_RIBA, ZINS_SPENDEN } from "@/data/halalDepotSaetze";
import type { RohAnbieter } from "@/data/vergleichHelfer";
import { flatexWertHinweis } from "@/data/flatexHinweise";
import { FussnoteZeile } from "./VergleichsBausteine";
import { KiFragen, kiEintraege } from "./KiFragen";
import { ZinsCheckBlock, zinsCheckEintrag } from "./ZinsCheckBlock";
import { FaqAntwort } from "./FaqAntwort";
import { depotKiFragen } from "@/data/kiFragen";
import { beitragName } from "@/data/wissenBeitraege";
import { depotKurzGesagt, depotPasstZuReihe, depotWasPasst } from "@/data/zitierbar";
import { normalerLink } from "@/lib/anbieterZiel";

/* B4b: Fragen, wie Leute sie einer KI stellen (ki-fragen-kaufnah.tsv Nr. 3, 15, 48), nach „Was ist ein Depot?“. */
const KI_FRAGEN = depotKiFragen();

/** flatex (financeAds, 30.11.2026): unter „ohne Depotgebühr“ und „ETF-Sparplan 0 €“ die Pflichtzeile, bei allen anderen nur der Wert. */
const mitFussnote = (anbieterId: string, key: string, wert: string) => {
  const hinweis = wert === "–" ? undefined : flatexWertHinweis(anbieterId, key);
  return hinweis ? (
    <>
      {wert}
      <FussnoteZeile text={hinweis} />
    </>
  ) : (
    wert
  );
};

/* H9 (01.12.2026), Elias VG19-01: „guck auch nochmal den Blogbeitrag darunter von Finanzfluss an. Was ist ein Depot? Sowas. Da gibt es auch da ist
   so viel“. Neu nach Finanzfluss /vergleich/depot (9 H2, rund 2.050 Wörter, h7 Abschnitt 1): Was ist ein Depot?, Wie findest du das passende Depot?,
   Wo kannst du Halal-ETFs, Sukuk und Gold kaufen?, Kosten als Liste, Sicherheit, Depot kündigen, Filialbank, Direktbank oder Neobroker? */
/* VG23 (03.12.2026), Elias: „Die soll erstmal nur das Inhaltsverzeichnis anpassen“, einheitlich mit dem Blog (`Base44Inhalt`): keine Nummern,
   die vollen H2-Texte (bis 46 Zeichen, sonst eine Kurzform), dazu wenige wichtige H3 eingerückt: die drei vorderen Broker und der Halal-Sparplan. */
const EINTRAEGE: RatgeberEintrag[] = [
  { id: "beste-halal-depots", titel: "Die besten Halal-Depots 2026" },
  { id: "was-ist-ein-depot", titel: "Was ist ein Depot?" },
  ...kiEintraege(KI_FRAGEN),
  zinsCheckEintrag("Depots"),
  { id: "worauf-achten", titel: "Worauf achtest du als Muslim beim Depot?" },
  { id: "broker-vergleich", titel: "Welcher Broker passt?" },
  ...depotVorn.slice(0, 3).map((a) => ({ id: `broker-${a.id}`, titel: `${a.name} ${a.produkt}`, tief: true })),
  { id: "halal-broker", titel: "Halal Broker: Depot oder CFD-Konto?" },
  { id: "passendes-depot", titel: "Welches Depot passt zu dir?" },
  { id: "halal-anlagen-kaufen", titel: "Halal-ETFs, Sukuk und Gold kaufen" },
  { id: "depot-kosten", titel: "Depot-Kosten im Vergleich" },
  { id: "depot-sicher", titel: "Wie sicher ist dein Depot?" },
  // SEO117 R4 Prüfung A: H2 bleibt „So eröffnest du dein Depot“. „depot eröffnen“ (2.400) wird Hauptwort der geplanten Seite /blog/depot-eroeffnen
  // (Vault data/seo/seo117/writer/depot-eroeffnen-fassung.md: „Hauptwort zieht auf die neue Seite um“); hier nur einmal im Satz, kein Wort auf zwei Seiten (Regelbuch Nie).
  { id: "depot-eroeffnen", titel: "So eröffnest du dein Depot" },
  { id: "depot-wechseln", titel: "Depot wechseln oder kündigen" },
  { id: "filialbank-direktbank-neobroker", titel: "Filialbank, Direktbank oder Neobroker?" },
  { id: "nicht-empfohlen", titel: "Diese Depots empfehlen wir nicht" },
  { id: "so-vergleichen-wir", titel: "So vergleichen wir die Depots" },
  { id: "halal-sparplan", titel: "Halal-Sparplan: Halal ETFs besparen", tief: true },
  { id: "fazit", titel: "Fazit" },
  { id: "haeufige-fragen", titel: "Häufige Fragen" },
  { id: "unsere-vergleiche", titel: "Unsere Vergleiche" },
];

/** „A, B und C“ */
const reihe = (namen: string[]) =>
  namen.length < 2 ? (namen[0] ?? "") : `${namen.slice(0, -1).join(", ")} und ${namen[namen.length - 1]}`;

// SEO106 (Linkplan, Zeilen „Unsere Vergleiche“): Geschäftskonto und ETF-Sparplan fehlten in der Liste.
const VERGLEICHE = [
  { to: "/vergleich/girokonto", name: ANKER_VERGLEICH["/vergleich/girokonto"] },
  { to: "/vergleich/etf-sparplan", name: ANKER_VERGLEICH["/vergleich/etf-sparplan"] },
  { to: "/vergleich/edelmetalle", name: ANKER_VERGLEICH["/vergleich/edelmetalle"] },
  { to: "/vergleich/geschaeftskonto", name: ANKER_VERGLEICH["/vergleich/geschaeftskonto"] },
  { to: "/vergleich/krypto", name: "Krypto-Börsen für Muslime" },
  { to: "/vergleich/steuersoftware", name: "Steuersoftware im Vergleich" },
  { to: "/vergleich/screening-apps", name: "Halal Aktien prüfen 2026: die Apps im Vergleich" },
];

export const DepotRatgeber = ({
  auszeichnungen,
  kriterien,
  faq,
}: {
  auszeichnungen: { nummerEins: string; meisteHalal: string };
  kriterien: Array<{ titel: string; text: ReactNode }>;
  faq: Array<{ frage: string; antwort: string }>;
}) => {
  const sieger = depotVorn.find((a) => a.id === depotSiegerId) ?? null;
  const sparplan = sparplanZeilen();
  const siegerSatz = depotSiegerSatz();
  const start = sparplanStart();
  const etfs = depotHalalAbdeckung("halalEtfsFonds");
  const sukuk = depotHalalAbdeckung("halalSukuk");
  const gold = depotHalalAbdeckung("halalEdelmetalle");
  const beispiel = etfKostenBeispiel();
  return (
    <VergleichsRatgeber eintraege={EINTRAEGE} nummerEins={sieger} auszeichnung={auszeichnungen.nummerEins}>
      <RH2 id="beste-halal-depots" gross>
        Die besten Halal-Depots 2026
      </RH2>
      {siegerSatz && <RText>{siegerSatz}</RText>}
      <RText>Ich habe {depotAnzahl} Depots verglichen. Zwei Fragen stehen vorn.</RText>
      <RText>
        Kannst du ein Depot ohne Zinsen führen, und wie viele Halal-Anlagen kaufst du dort? Dazu kommen die Kosten.
      </RText>
      <RText>{depotOhneZinsenSatz()}</RText>
      {/* SEO115 U1: „Kurz gesagt“ wie beim Geschäftskonto, je Punkt eine Zahl aus den Daten (src/data/zitierbar.ts). */}
      <RKurzGesagt punkte={depotKurzGesagt()} />
      {/* VIDEO-PLATZ (SEO85-Prüfbericht): Hier gehört später Elias' Video „So eröffnest du dein Halal-Depot“ hin, als H3 mit VideoObject im Schema,
          ohne Marke oder mit der aktuellen Nummer 1 (SEO83-03: kein Video zu einem Anbieter, der nicht vorn liegt). Zweiter Platz: unter „So eröffnest du dein Depot“. */}

      {/* H9: wie Finanzfluss „Was ist ein Depot?“ als erste H2 nach dem Überblick. Der Kasten „Depot und Broker“ ist von oben hierher gezogen. */}
      <RH2 id="was-ist-ein-depot">Was ist ein Depot?</RH2>
      <RText>Ein Depot ist wie ein Konto für Wertpapiere. Darin liegen deine ETFs, Aktien, Sukuk und Gold-ETCs.</RText>
      <RText>
        Geld liegt im Depot selbst nicht. Dafür gehört zu jedem Depot ein Verrechnungskonto. Von dort geht das Geld ab, wenn
        du kaufst. Dorthin kommt es zurück, wenn du verkaufst.
      </RText>
      <RText>
        Auf dieses Verrechnungskonto schaust du als Muslim genau, denn dort zahlen viele Broker Zinsen. Worauf noch, steht im nächsten Abschnitt.
      </RText>
      <RHinweis titel="Depot und Broker meinen hier dasselbe">
        Der Broker führt deine Käufe aus, im Depot liegen deine Anlagen. Fast jeder Broker bietet beides an, darum
        vergleichen wir sie zusammen. Wer den besten Broker sucht, sucht also auch das beste Depot.
      </RHinweis>
      <RText>
        Ein Depot kostet dich bei den meisten Anbietern nichts. Bei {depotGebuehrFrei} der {depotAnzahl} Depots in unserem
        Vergleich ist die Depotführung kostenlos. Du zahlst dann nur, wenn du kaufst oder verkaufst.
      </RText>
      <RText>
        Ohne Depot kannst du keinen Halal-ETF und keinen Gold-ETC kaufen. Willst du jeden Monat einen festen Betrag anlegen,
        richtest du im Depot einen{" "}
        <Link to="/vergleich/etf-sparplan" className="font-semibold text-primary hover:underline">
          ETF-Sparplan
        </Link>{" "}
        ein.
      </RText>
      <RText>
        Ein Depot ist kein Sparbuch. Der Wert deiner Anlagen steigt und fällt mit der Börse. Mit einem Aktien-ETF bist du an
        Firmen beteiligt, statt Zinsen zu bekommen.
      </RText>

      {/* SEO96, Elias VG19-04: „Unten den Blog, das macht dann die SEO Session.“ und zu Österreich „Jetzt nur noch das mit Halal und so, ne? …
          Also wir dürfen es nicht nachmachen von Finanzfluss, aber relativ ähnliches Prinzip.“ Finanzfluss hat keinen Halal-Teil; hier steht unser
          eigener, jeder Halal-Satz mit Beleg in src/data/halalDepotSaetze.ts. Zahlen nur aus den Daten der Tabelle. */}
      {/* B4b: Fragen, wie Leute sie einer KI stellen, nach „Was ist ein Depot?“ (die zweite H2 bleibt wie bei Finanzfluss, Test beschreibungsBlock). */}
      <KiFragen fragen={KI_FRAGEN} />
      {/* SEO117 Runde 2 (messung-runde2.md 5.3): der Zins-Check als Antwort-Block, Zahlen aus src/data/zinsCheck.ts. */}
      <ZinsCheckBlock name="Depots" />

      <RH2 id="worauf-achten">Worauf achtest du als Muslim beim Depot?</RH2>
      <RText>
        Ein Depot ist nicht von sich aus halal. Bevor es um Kosten geht, prüfst du vier Dinge: wo dein Geld liegt, was du
        kaufst, ob du Kredit nimmst und welche Produkte du meidest.
      </RText>
      <RH3 id="ohne-zinsen">Liegt dein Geld ohne Zinsen?</RH3>
      <RText>
        {ZINS_RIBA} {ZINS_SPENDEN}
      </RText>
      <RText>
        {depotOhneZinsen} der {depotAnzahl} Depots in unserem Vergleich kannst du ohne Zinsen nutzen. Zahlt ein Broker Zinsen nur,
        wenn du sie selbst einschaltest, ist das bei uns kein Minuspunkt. Du schaltest sie einfach nicht ein.
      </RText>
      <RH3 id="was-du-kaufst">Was kaufst du im Depot?</RH3>
      <RText>{KAUF_GESCHAEFT}</RText>
      <RText>{KAUF_FINANZEN}</RText>
      <RText>
        {/* SEO117 Runde 6: „scharia konforme“ (Semrush On Page SEO Checker, vergleich-depot, Semantik) als „Scharia-konforme Firmen“; „scharia-konforme etfs“ bleibt Nebenwort von /blog/halal-etf. */}
        Am einfachsten ist ein Halal-ETF. Er enthält nur Scharia-konforme Firmen, die ein Gremium schon geprüft hat, und du kaufst mit einem
        Klick viele auf einmal. Wie du eine einzelne Aktie selbst prüfst, steht im Beitrag{" "}
        <Link to="/blog/sind-aktien-haram" className="font-semibold text-primary hover:underline">
          {beitragName("/blog/sind-aktien-haram")}
        </Link>
        .
      </RText>
      <RH3 id="kein-kredit">Kein Kredit vom Broker</RH3>
      <RText>{KREDIT_MARGIN}</RText>
      <RText>
        Richtet ein Broker so einen Kredit schon bei der Eröffnung ein, steht das unten beim Broker. Dort steht auch, wie du ihn
        abschaltest.
      </RText>
      <RH3 id="keine-derivate">Finger weg von Optionen und Futures</RH3>
      <RText>{DERIVATE}</RText>

      <RH2 id="broker-vergleich">Broker Vergleich: welcher Broker passt zu Muslimen?</RH2>
      <RText>
        Hier stehen die {depotVorn.length} Depots vorn: was du dort kaufst, was du für null Zinsen tust und was es kostet. Eine
        Order ist ein Kauf oder Verkauf.
      </RText>
      {depotVorn.map((a) => {
        const marke =
          a.id === depotSiegerId
            ? auszeichnungen.nummerEins
            : a.id === depotMeisteHalalId
              ? auszeichnungen.meisteHalal
              : null;
        const bilder = (a.haus && DEPOT_APP_BILDER[a.haus]) || [];
        return (
          <section key={a.id} aria-labelledby={`broker-${a.id}`}>
            <RH3 id={`broker-${a.id}`}>
              {a.name}
              {marke ? `: ${marke}` : ` ${a.produkt}`}
            </RH3>
            {brokerText(a).map((satz) => (
              <RText key={satz}>{satz}</RText>
            ))}
            <VorNachteile anbieter={a} vorteile={vorteile(a)} nachteil={nachteil(a)} />
            <AppBilder
              bilder={bilder}
              quelle={a.haus && EIGENE_APP_BILDER.has(a.haus) ? `Bilder: meine App von ${a.name}` : `Bilder: App von ${a.name} im ${APP_BILD_QUELLE}`}
              platzhalter={a.haus && APP_BILDER_ERWARTET.has(a.haus) ? `App-Bild ${a.name} (von Elias)` : undefined}
            />
          </section>
        );
      })}

      {/* SEO117 S1: Das Wort „trade republic alternative“ gehört der eigenen Seite /blog/trade-republic-alternative (Abgrenzung zur Halal-Seite, SEO116). Hier nur der Depotübertrag und ein Link darauf. */}
      <RH3 id="schon-trade-republic">Hast du schon Trade Republic?</RH3>
      <RHinweis titel="Der Depotübertrag ist kostenlos">
        Wechselst du innerhalb Deutschlands, ziehen deine Anlagen kostenlos ins neue Depot um. Du musst dafür nichts
        verkaufen.
      </RHinweis>
      <RText>
        Was bei Trade Republic fehlt und welche Depots du stattdessen eröffnest, steht auf der Seite{" "}
        <Link to="/blog/trade-republic-alternative" className="font-semibold text-primary hover:underline">
          {beitragName("/blog/trade-republic-alternative")}
        </Link>
        .
      </RText>

      {/*
        SEO117 Runde 3 (Vault data/seo/seo117/wettbewerb-runde3.md, halal broker Punkte 1 bis 4): „halal broker“ als H2. Satz 1 nach der FAQ „Was ist ein Halal-Broker?“ (depotRatgeber.ts),
        Satz 2 nach der FAQ „Gibt es beim Broker ein islamisches Konto?“ und /blog/ist-trading-haram, Abschnitt „Was ist ein islamisches Trading-Konto?“ („Darin fällt die Swap-Gebühr weg.
        Sonst ändert sich nichts.“, „Der Hebel bleibt“); Hebelgrenze 30:1 nach ESMA (Quelle dort). Zinsen der Nr. 1 aus den Daten (zinsfreiAbStart). Neue religiöse Sätze: keine.
      */}
      {(() => {
        const nr1 = depotVorn.find((a) => a.id === depotSiegerId) ?? depotVorn[0];
        if (!nr1) return null;
        const ohneZins = nr1.werte.zinsfreiAbStart === "gut";
        return (
          <>
            <RH2 id="halal-broker">Halal Broker: Depot-Broker oder CFD-Broker mit islamischem Konto?</RH2>
            <RText>
              Mit Halal Broker ist ein Broker gemeint, bei dem dein Depot ohne Zinsen läuft und du Halal ETFs oder Gold kaufst. Ein islamisches Konto bei einem CFD-Broker streicht nur die
              Swap-Gebühr, die über Nacht anfällt. Der Hebel bleibt, du handelst dort also weiter mit Geld vom Broker.
            </RText>
            <RH3 id="was-ist-ein-islamischer-broker">Was ist ein islamischer Broker?</RH3>
            <RText>
              So nennen manche Forex- und CFD-Broker ihr Konto ohne Swap-Gebühr. Für ein Depot mit Halal ETFs brauchst du es nicht, dort zählt, ob dein Guthaben ohne Zinsen liegt.
            </RText>
            <RTabelle
              unterschrift={`Depot-Broker wie ${nr1.name} und CFD-Broker mit islamischem Konto im Vergleich: Besitz, Hebel, Swap-Gebühr und Zinsen aufs Guthaben`}
              kopf={["Merkmal", `Depot-Broker (${nr1.name})`, "CFD-Broker mit islamischem Konto"]}
              zeilen={[
                ["Das Wertpapier gehört dir", "ja", "nein"],
                ["Hebel", "nein, ohne Kredit des Brokers", "ja, bei Währungen bis 30:1"],
                ["Swap-Gebühr über Nacht", "keine", "fällt weg"],
                ...(ohneZins ? [["Zinsen aufs Guthaben", "keine", "je nach Broker"]] : []),
              ]}
            />
            <RText>
              Was Gelehrte zu CFDs und zum Hebel sagen:{" "}
              <Link to="/blog/ist-trading-haram#islamisches-konto" className="font-semibold text-primary hover:underline">
                {beitragName("/blog/ist-trading-haram")}
              </Link>
              .
            </RText>
          </>
        );
      })()}

      {/* H9: wie Finanzfluss „Wie findest du das passende Depot?“. Die zwei Lesertypen nach Elias (Regelbuch vergleiche-und-rangfolge, Gilt, 07.11.:
          „Und es gibt halt entweder will einer einen simplen Broker haben.“). Zahlen aus den Daten, kein Platz, kein „das beste für dich“. */}
      {/* SEO96: Überschrift in eigenen Worten (vorher wortgleich Finanzfluss, Elias VG19-04 „nicht nachmachen“). */}
      <RH2 id="passendes-depot">Welches Depot passt zu dir?</RH2>
      <RText>
        Welches das beste Depot für dich ist, hängt davon ab, was du kaufen willst und wie oft. Die meisten Leser gehören zu einem von zwei
        Typen.
      </RText>
      {/* SEO115 U1: Tabelle „Wenn du …, nimm …“ wie beim Geschäftskonto; je Zeile das erste Depot ohne Zinsen und ohne Kredit-Hinweis, das dazu passt. */}
      {depotWasPasst().length > 0 && (
        <RTabelle
          unterschrift="Das Depot ohne Zinsen und ohne Kredit ab Start, das je Lage vorn liegt"
          kopf={["Wenn du …", "Nimm", "Order"]}
          zeilen={depotWasPasst().map(({ wenn, a, order }) => [wenn, a.name, order])}
        />
      )}
      <RH3 id="einfach-starten">Du willst einfach starten</RH3>
      <RText>
        Du legst jeden Monat einen kleinen Betrag in einen oder zwei Halal-ETFs. Dann zählen ein kostenloser Sparplan und eine
        App, mit der du gut klarkommst.
      </RText>
      {start && (
        <RText>
          Bei {reihe(start.namen)} startet der ETF-Sparplan schon ab {String(start.ab).replace(".", ",")} € im Monat. Du
          kannst also mit dem anfangen, was gerade übrig ist.
        </RText>
      )}
      <RText>
        Ein Beispiel: Mit 50 € im Monat hast du nach einem Jahr 600 € angelegt, ohne dass du je selbst eine Order aufgibst.
      </RText>
      <RH3 id="viel-auswahl">Du willst möglichst viel Auswahl</RH3>
      <RText>
        Du willst neben ETFs auch Sukuk und Gold im selben Depot haben. Dann zählt, wie viele Halal-Anlagen du dort kaufen
        kannst.
      </RText>
      <RText>
        So musst du später nicht für jede Anlage ein neues Depot eröffnen. Alles liegt an einem Ort, und du behältst den
        Überblick.
      </RText>
      {etfs.alle.length > 0 && (
        <RText>
          Alle {etfs.von} Halal-ETFs und Fonds aus unserem Vergleich bekommst du bei {reihe(etfs.alle.map((a) => a.name))}.
        </RText>
      )}
      <RText>Egal welcher Typ du bist, diese Fragen helfen dir bei der Wahl:</RText>
      <RListe
        punkte={[
          {
            titel: "Ohne Zinsen",
            text: "Liegt dein Geld auf dem Verrechnungskonto ohne Zinsen? Das steht in der ersten Zeile des Vergleichs.",
          },
          {
            titel: "Sparplan oder Einzelkauf",
            text: "Sparst du jeden Monat, zählen die Kosten des Sparplans. Kaufst du selten größere Beträge, zählen die Kosten pro Order.",
          },
          {
            titel: "Börsen im Ausland",
            text: `Willst du auch an Börsen im Ausland kaufen? Bei ${depotNurDeutschland} Depots handelst du nur an deutschen Handelsplätzen.`,
          },
          {
            titel: "App",
            text: "Nutzt du das Depot fast nur am Handy, schau auf die Bewertung der App. Sie steht im Vergleich bei jedem Depot.",
          },
          {
            titel: "Steuer",
            text: `Bei ${depotSteuerAbgefuehrt} der ${depotAnzahl} Depots führt der Broker die Steuer für dich ab. Sonst gibst du Gewinne selbst in der Steuererklärung an.`,
          },
        ]}
      />
      <RText>
        Du legst dich mit der Wahl nicht für immer fest. Du darfst mehrere Depots haben, und ein Depotübertrag innerhalb
        Deutschlands kostet nichts.
      </RText>

      {/* H9: Auftrag „Wo kannst du Halal-ETFs, Sukuk und Gold kaufen?“. Nur Zählungen aus den Zeilen halalEtfsFonds, halalSukuk, halalEdelmetalle;
          kein Halal-Urteil, „mind.“-Angaben zählen nur bei „mindestens eine“. */}
      <RH2 id="halal-anlagen-kaufen">Wo kannst du Halal-ETFs, Sukuk und Gold kaufen?</RH2>
      <RText>
        Ein Depot ohne Zinsen hilft dir wenig, wenn deine Halal-Anlagen dort fehlen. Darum zählen wir bei jedem Depot, was du
        dort kaufen kannst.
      </RText>
      <RListe
        punkte={[
          {
            titel: "Halal-ETFs und Fonds",
            text: `Alle ${etfs.von} aus unserem Vergleich gibt es bei ${etfs.alle.length} Depots. Mindestens einen bekommst du bei ${etfs.eins}.`,
          },
          {
            titel: "Sukuk",
            text: (
              <>
                Alle {sukuk.von} Sukuk-ETFs und Fonds gibt es bei {sukuk.alle.length} Depots, mindestens einen bei {sukuk.eins}.
                Was hinter Sukuk steckt, liest du im Beitrag{" "}
                <Link to="/blog/sukuk" className="font-semibold text-primary hover:underline">
                  {beitragName("/blog/sukuk")}
                </Link>
                .
              </>
            ),
          },
          {
            titel: "Gold und Silber",
            text: (
              <>
                Alle {gold.von} Gold- und Silber-ETCs bekommst du bei {gold.alle.length} Depots. Welche Depots beim Gold vorn
                liegen, zeigt der Vergleich{" "}
                <Link to="/vergleich/edelmetalle" className="font-semibold text-primary hover:underline">
                  {ANKER_VERGLEICH["/vergleich/edelmetalle"]}
                </Link>
                .
              </>
            ),
          },
        ]}
      />
      <RText>
        Die genaue Zahl je Depot steht oben in der Tabelle. Kosten und Rendite jedes Halal-ETFs findest du im Beitrag{" "}
        <Link to="/blog/halal-etf" className="font-semibold text-primary hover:underline">
          {beitragName("/blog/halal-etf")}
        </Link>
        .
      </RText>

      <RH2 id="depot-kosten">Depot-Kosten im Vergleich</RH2>
      {/* H9: wie Finanzfluss „Welche Kosten können entstehen?“ als Liste mit fettem Anfang. */}
      <RText>Bei einem Depot fallen nicht überall dieselben Kosten an. Diese fünf solltest du kennen.</RText>
      <RListe
        punkte={[
          {
            titel: "Depotgebühr",
            text: `Was die Verwahrung im Jahr kostet. Bei ${depotGebuehrFrei} der ${depotAnzahl} Depots ist sie 0 €.`,
          },
          {
            titel: "Orderkosten",
            text: "Was ein Kauf oder Verkauf kostet. Manche Broker nehmen einen festen Betrag, andere einen Anteil der Summe.",
          },
          {
            titel: "Sparplan",
            text: `Was eine einzelne Sparplan-Rate kostet. Bei ${depotSparplanFrei} Depots ist sie kostenlos.`,
          },
          {
            titel: "Fremdkosten",
            text: "Manche Börsen nehmen eine eigene Gebühr. Der Broker nennt sie Börsengebühr oder Fremdkostenpauschale.",
          },
          {
            titel: "Spread",
            text: "Der Unterschied zwischen Kauf- und Verkaufskurs. Er steht auf keiner Rechnung und kostet dich trotzdem bei jedem Kauf ein wenig.",
          },
        ]}
      />
      {beispiel && (
        <RText>
          Dazu kommen die laufenden Kosten des ETFs. Die zahlst du an die Fondsgesellschaft, egal bei welchem Broker du kaufst.
          Der {beispiel.name} kostet {beispiel.prozent} im Jahr, bei 10.000 € also {beispiel.euro}.
        </RText>
      )}
      <RText>So viel zahlst du bei den {depotVorn.length} Depots vorn im Vergleich.</RText>
      <RTabelle
        unterschrift="Kosten der Depots vorn im Vergleich"
        kopf={["Depot", "Depotgebühr", "Order", "ETF-Sparplan", "Passt zu"]}
        zeilen={depotVorn.map((a, i) => [
          a.name,
          mitFussnote(a.id, "depotgebuehr", String(a.werte.depotgebuehr ?? "–")),
          kostenKurz(a.id, "orderkosten") ?? String(a.werte.orderkosten ?? "–"),
          mitFussnote(a.id, "etfSparplanKosten", String(a.werte.etfSparplanKosten ?? "–")),
          depotPasstZuReihe(depotVorn)[i],
        ])}
      />

      {/* Wie Finanzfluss „Wie sicher ist ein Wertpapierdepot?“ (gelesen 06.11.2026, Vault
          raw/2026-11-06-fa1-rohdaten/fa1b/ff_depot.txt Z. 2671 bis 2677), in einfachen Worten (SEO78). */}
      <RH2 id="depot-sicher">Wie sicher ist dein Depot?</RH2>
      <RText>
        Deine ETFs und Aktien gehören dir, nicht dem Broker. Geht der Broker pleite, zählen sie nicht zu seinem Vermögen: Du
        ziehst sie einfach in ein anderes Depot um.
      </RText>
      <RText>
        Das Geld auf deinem Verrechnungskonto ist wie bei jeder Bank in der EU bis 100.000 € gesetzlich abgesichert.
      </RText>
      <RText>Fallen die Kurse, schützt dich das nicht: Der Wert deiner Anlagen kann schwanken.</RText>
      {/* Quelle: https://www.gesetze-im-internet.de/kagb/__92.html (§ 92 Abs. 1 KAGB, Sondervermögen getrennt vom Vermögen der
          Kapitalverwaltungsgesellschaft), gelesen 01.12.2026. */}
      <RText>
        Bei einem ETF gibt es eine zweite Trennung. Das Geld im Fonds ist Sondervermögen und liegt getrennt vom Vermögen der
        Fondsgesellschaft. Geht die Fondsgesellschaft pleite, gehört dein Anteil also nicht zu ihrem Vermögen.
      </RText>
      {/* Quelle: https://www.gesetze-im-internet.de/eaeg/__4.html (§ 4 Abs. 2 EAEG: „90 Prozent … und den Gegenwert von 20 000 Euro“),
          gelesen 01.12.2026. */}
      <RText>
        Kann ein Broker in Deutschland dein Geld oder deine Wertpapiere nicht zurückgeben, springt die gesetzliche
        Anlegerentschädigung ein. Sie zahlt 90 % des Betrags, höchstens 20.000 €.
      </RText>
      <RText>
        Welche Bank hinter deinem Depot steht, siehst du vor der Eröffnung im Vergleich in der Zeile „Depotführende Bank“.
      </RText>
      <RText>
        Im Alltag ist Betrug die größere Gefahr. Schalte die Bestätigung per App ein und gib dein Passwort nie am Telefon
        weiter. Dein Broker fragt danach nie.
      </RText>

      {/* PH1 (15.11.2026): wie Finanzfluss „Wie eröffnest du ein Depot?“ und „Wie kündigst und wechselst du deinen Broker?“. */}
      <RH2 id="depot-eroeffnen">So eröffnest du dein Depot</RH2>
      <RText>
        Willst du ein Depot eröffnen, brauchst du deinen Ausweis, deine Steuer-ID und ein Girokonto, von dem das Geld kommt. Hast du noch kein Konto ohne
        Zinsen, findest du eins bei den{" "}
        <Link to="/vergleich/girokonto" className="font-semibold text-primary hover:underline">
          {ANKER_VERGLEICH["/vergleich/girokonto"]}
        </Link>
        .
      </RText>
      <RListe
        punkte={[
          { titel: "Schritt 1", text: "Wähle das Depot im Vergleich oben und tippe auf den Knopf zum Anbieter." },
          { titel: "Schritt 2", text: "Fülle den Antrag aus und bestätige deinen Ausweis per Video oder online." },
          {
            titel: "Schritt 3",
            text: "Lehne Zinsen und Kredit ab, wo der Broker sie anbietet. Was das bei deinem Depot heißt, steht oben beim Broker.",
          },
          { titel: "Schritt 4", text: "Überweise Geld auf dein Verrechnungskonto und richte deinen Sparplan ein." },
        ]}
      />
      {/* SEO117 R5: „depot eröffnen“ (2.400) gehört /blog/depot-eroeffnen; hier ein Link mit dem Namen der Seite (beitragName), kein Hauptwort in H2/H3. */}
      <RText>
        Alles Schritt für Schritt, mit dem, was du je Depot auslässt:{" "}
        <Link to="/blog/depot-eroeffnen" className="font-semibold text-primary hover:underline">
          {beitragName("/blog/depot-eroeffnen")}
        </Link>
        .
      </RText>
      {/* GS1 Nr. 6 (13.12.2026): Altersvorsorge für Muslime gehört /blog/altersvorsorge-halal; hier nur der Link mit dem Namen der Seite (beitragName). */}
      <RText>
        Fürs Alter vorsorgen, mit Zulage vom Staat:{" "}
        <Link to="/blog/altersvorsorge-halal" className="font-semibold text-primary hover:underline">
          {beitragName("/blog/altersvorsorge-halal")}
        </Link>
        .
      </RText>
      {/* GS2 Nr. 7 (14.12.2026): VL für Muslime gehört /blog/vermoegenswirksame-leistungen-halal; hier nur der Link mit dem Namen der Seite (beitragName). */}
      <RText>
        Geld vom Arbeitgeber anlegen:{" "}
        <Link to="/blog/vermoegenswirksame-leistungen-halal" className="font-semibold text-primary hover:underline">
          {beitragName("/blog/vermoegenswirksame-leistungen-halal")}
        </Link>
        .
      </RText>

      <RH2 id="depot-wechseln">Depot wechseln oder kündigen</RH2>
      <RText>
        Der Depotübertrag innerhalb Deutschlands kostet nichts. Deine Anlagen ziehen um, wie sie sind.
      </RText>
      <RText>
        Für den Übertrag brauchst du die Depotnummer deines alten Depots. Beide Depots müssen auf deinen Namen laufen.
      </RText>
      <RText>
        Der Umzug dauert meist einige Tage, manchmal ein paar Wochen. Deine Kaufkurse gehen mit, damit die Steuer beim
        späteren Verkauf stimmt.
      </RText>
      <RListe
        punkte={[
          { titel: "Neues Depot zuerst", text: "Eröffne das neue Depot, bevor du das alte kündigst." },
          { titel: "Übertrag beauftragen", text: "Fülle beim neuen Broker den Auftrag für den Depotübertrag aus." },
          { titel: "Altes Depot kündigen", text: "Kündige erst, wenn alle Anlagen im neuen Depot angekommen sind." },
        ]}
      />
      {/* RN19: eine Erwähnung der Sammelseite, Elias RN18-20 („alles Mögliche findest du bei Dokumente“). */}
      <RText>
        Alle Formulare und Listen findest du bei{" "}
        <Link to="/dokumente" className="font-semibold text-primary hover:underline">
          Dokumente
        </Link>
        .
      </RText>
      {/* H9: wie Finanzfluss „Wie kündigst und wechselst du deinen Broker?“, Auftrag „Depot kündigen“. */}
      <RH3 id="depot-kuendigen">Depot kündigen</RH3>
      <RText>
        Willst du ein Depot ganz auflösen, muss es zuerst leer sein. Du überträgst deine Anlagen in das neue Depot oder
        verkaufst sie.
      </RText>
      <RText>
        Beende vorher deine Sparpläne, damit keine Rate mehr abgebucht wird. Dann kündigst du schriftlich oder im
        Online-Banking.
      </RText>
      <RText>
        Restgeld auf dem Verrechnungskonto überweist der Broker auf dein Girokonto. Erst danach ist das Depot wirklich zu.
      </RText>

      {/* H9: wie Finanzfluss „Filialbanken, Direktbanken, Neobanken“. Allgemein, kein Anbieter wird schlechtgeredet. */}
      <RH2 id="filialbank-direktbank-neobroker">Filialbank, Direktbank oder Neobroker?</RH2>
      <RText>
        Depots gibt es bei drei Arten von Anbietern. Sie unterscheiden sich vor allem bei Kosten und Service.
      </RText>
      <RH3 id="filialbank">Filialbank</RH3>
      <RText>
        Das ist die Bank mit Filiale in deiner Stadt, etwa die Sparkasse oder die Volksbank. Du bekommst Beratung vor Ort.
        Dafür kosten Depot und Order hier meist am meisten.
      </RText>
      <RH3 id="direktbank">Direktbank</RH3>
      <RText>
        Eine Direktbank hat keine Filialen und macht alles online. Oft bekommst du Girokonto und Depot aus einer Hand. Die
        Kosten liegen meist deutlich unter denen einer Filialbank.
      </RText>
      <RH3 id="neobroker">Neobroker</RH3>
      <RText>
        Ein Neobroker läuft vor allem über die App, darum heißt er oft einfach Trading-App. Eine Order kostet dort oft 0 € oder 1 €. Dafür gibt es kaum Beratung und
        manchmal weniger Handelsplätze.
      </RText>
      <RText>
        Für Muslime zählt bei allen drei dasselbe. Liegt dein Geld dort ohne Zinsen, und gibt es deine Halal-Anlagen dort? Die
        Art der Bank sagt darüber nichts, das zeigt dir nur der Vergleich oben.
      </RText>

      <RH2 id="nicht-empfohlen">Diese Depots empfehlen wir nicht</RH2>
      <RText>
        Hier bekommst du Zinsen auf dein Guthaben und kannst sie nicht abschalten. Darum stehen diese Depots ganz hinten.
      </RText>
      <ul className="mt-6">
        {depotAbgeraten.map(({ anbieter, grund }) => (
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

      <RH2 id="so-vergleichen-wir">So vergleichen wir die Depots</RH2>
      <RText>
        {/* SEO117 Runde 2, P12: „depotvergleich“ 1.100 (Karte vergleich-depot, R1 „kein Satz, der nicht gestopft wirkt“). */}
        Ein normaler Depotvergleich, ob ETF-Depot-Vergleich oder Aktien-Depot-Vergleich, schaut meist nur auf die Kosten. Für Muslime kommen zwei Fragen
        dazu, und alle drei zählen bei uns:
      </RText>
      <RListe
        punkte={[
          ...kriterien,
          {
            titel: "Kosten",
            text: "Depotgebühr, Order- und Sparplankosten, Steuerabführung, Handelsplätze, Kundenservice-Wege und Sitz der depotführenden Bank, die letzten drei nur mit Beleg vom Anbieter. Halal und Kosten zählen je zur Hälfte.",
          },
        ]}
      />
      {depotOffen > 0 && (
        <RText>
          Bei {depotOffen} Depots steht der Zins auf „Offen“. Wir fragen dort nach.
        </RText>
      )}
      <p className="mt-3 text-[18px] leading-[28px]">
        <Link to="/vergleiche/methodik" className="font-semibold text-primary hover:underline">
          So entsteht die Bewertung
        </Link>
      </p>

      <RH3 id="halal-sparplan">Halal-Sparplan: Wo kannst du Halal ETFs besparen?</RH3>
      <RText>Mit einem Sparplan kaufst du jeden Monat automatisch für einen festen Betrag, zum Beispiel 100 €.</RText>
      <RText>
        So viele der{" "}
        {sparplanVon} Halal ETFs aus unserem Beitrag{" "}
        <Link to="/blog/halal-etf" className="font-semibold text-primary hover:underline">
          {beitragName("/blog/halal-etf")}
        </Link>{" "}
        kannst du dort besparen:
      </RText>
      <RTabelle
        unterschrift="Halal ETFs im Sparplan je Depot"
        kopf={["Depot", "Halal ETFs im Sparplan", "Sparplan ab"]}
        zeilen={sparplan.map((z) => [z.anbieter.name, `${z.auf} von ${sparplanVon}`, z.ab ?? "–"])}
      />

      {sieger && (
        <>
          <RH2 id="fazit">Fazit</RH2>
          <RText>
            In unserem Depot-Vergleich liegt {sieger.name} vorn. Schau vor dem Abschluss oben beim Broker, was du für null
            Zinsen tun musst.
          </RText>
          {(sieger.link || normalerLink(sieger)) && (
            <div className="mt-6 max-w-sm">
              <AngebotsKnopf link={sieger.link} normal={normalerLink(sieger)} />
            </div>
          )}
        </>
      )}

      <RH2 id="haeufige-fragen">Häufige Fragen</RH2>
      {/* Wie Finanzfluss: je Frage ein hellgrauer Kasten, 24 px Abstand, Frage 18 px fett, Pfeil rechts. */}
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
