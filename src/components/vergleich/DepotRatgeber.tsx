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
  RListe,
  RTabelle,
  RText,
  VergleichsRatgeber,
  VorNachteile,
  type RatgeberEintrag,
} from "./VergleichsRatgeber";
import { AngebotsKnopf } from "./VergleichsBausteine";
import { ANKER_BEITRAG, ANKER_VERGLEICH } from "@/data/ankertexte";
import { kostenKurz } from "@/data/kostenKurz";
import { APP_BILD_QUELLE, APP_BILDER_ERWARTET, DEPOT_APP_BILDER, EIGENE_APP_BILDER } from "@/data/depotAppBilder";
import {
  brokerText,
  depotAbgeraten,
  depotOffen,
  depotAnzahl,
  depotMeisteHalalId,
  depotOhneZinsenSatz,
  depotSiegerId,
  depotVorn,
  nachteil,
  sparplanVon,
  sparplanZeilen,
  depotSiegerSatz,
  vorteile,
} from "@/data/depotRatgeber";
import type { RohAnbieter } from "@/data/vergleichHelfer";
import { flatexWertHinweis } from "@/data/flatexHinweise";
import { FussnoteZeile } from "./VergleichsBausteine";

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

const EINTRAEGE: RatgeberEintrag[] = [
  { id: "beste-halal-depots", titel: "Die besten Halal-Depots" },
  { id: "broker-vergleich", titel: "Welcher Broker passt?" },
  { id: "depot-kosten", titel: "Depot-Kosten im Vergleich" },
  { id: "depot-sicher", titel: "Wie sicher ist dein Depot?" },
  { id: "depot-eroeffnen", titel: "Depot eröffnen" },
  { id: "depot-wechseln", titel: "Depot wechseln" },
  { id: "nicht-empfohlen", titel: "Nicht empfohlen" },
  { id: "so-vergleichen-wir", titel: "So vergleichen wir" },
  { id: "fazit", titel: "Fazit" },
  { id: "haeufige-fragen", titel: "Häufige Fragen" },
  { id: "unsere-vergleiche", titel: "Unsere Vergleiche" },
];

const VERGLEICHE = [
  { to: "/vergleich/girokonto", name: ANKER_VERGLEICH["/vergleich/girokonto"] },
  { to: "/vergleich/edelmetalle", name: ANKER_VERGLEICH["/vergleich/edelmetalle"] },
  { to: "/vergleich/krypto", name: "Krypto-Börsen für Muslime" },
  { to: "/vergleich/steuersoftware", name: "Steuersoftware im Vergleich" },
  { to: "/vergleich/screening-apps", name: "Halal-Aktien prüfen: die Apps im Vergleich" },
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
      <RHinweis titel="Depot und Broker meinen hier dasselbe">
        Der Broker führt deine Käufe aus, im Depot liegen deine Anlagen. Fast jeder Broker bietet beides an, darum
        vergleichen wir sie zusammen.
      </RHinweis>
      {/* VIDEO-PLATZ (SEO85-Prüfbericht): Hier gehört später Elias' Video „So eröffnest du dein Halal-Depot“ hin, als H3 mit VideoObject im Schema,
          ohne Marke oder mit der aktuellen Nummer 1 (SEO83-03: kein Video zu einem Anbieter, der nicht vorn liegt). Zweiter Platz: unter „So eröffnest du dein Depot“. */}

      <RH2 id="broker-vergleich">Broker-Vergleich: Welcher Broker passt zu Muslimen?</RH2>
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

      {/* SEO82/SEO85: Das Wort „trade republic alternative“ und der Kern gehören der Kaufseite /blog/trade-republic-alternative (Kein Doppel). Hier nur der Depotübertrag und ein Link. */}
      <RH3 id="schon-trade-republic">Hast du schon Trade Republic?</RH3>
      <RHinweis titel="Der Depotübertrag ist kostenlos">
        Wechselst du innerhalb Deutschlands, ziehen deine Anlagen kostenlos ins neue Depot um. Du musst dafür nichts
        verkaufen.
      </RHinweis>
      <RText>
        Was bei Trade Republic fehlt und welche Depots du stattdessen eröffnest, steht auf der Seite{" "}
        <Link to="/blog/trade-republic-alternative" className="font-semibold text-primary hover:underline">
          {ANKER_BEITRAG["/blog/trade-republic-alternative"]}
        </Link>
        .
      </RText>

      <RH2 id="depot-kosten">Depot-Kosten im Vergleich</RH2>
      <RText>So viel zahlst du bei den {depotVorn.length} Depots vorn im Vergleich.</RText>
      <RTabelle
        unterschrift="Kosten der Depots vorn im Vergleich"
        kopf={["Depot", "Depotgebühr", "Order", "ETF-Sparplan"]}
        zeilen={depotVorn.map((a) => [
          a.name,
          mitFussnote(a.id, "depotgebuehr", String(a.werte.depotgebuehr ?? "–")),
          kostenKurz(a.id, "orderkosten") ?? String(a.werte.orderkosten ?? "–"),
          mitFussnote(a.id, "etfSparplanKosten", String(a.werte.etfSparplanKosten ?? "–")),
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

      {/* PH1 (15.11.2026): wie Finanzfluss „Wie eröffnest du ein Depot?“ und „Wie kündigst und wechselst du deinen Broker?“. */}
      <RH2 id="depot-eroeffnen">So eröffnest du dein Depot</RH2>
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

      <RH2 id="depot-wechseln">Depot wechseln</RH2>
      <RText>
        Der Depotübertrag innerhalb Deutschlands kostet nichts. Deine Anlagen ziehen um, wie sie sind.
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
        Ein ETF-Depot-Vergleich oder Aktien-Depot-Vergleich schaut meist nur auf die Kosten. Für Muslime kommen zwei Fragen
        dazu, und alle drei zählen bei uns:
      </RText>
      <RListe
        punkte={[
          ...kriterien,
          {
            titel: "Kosten",
            text: "Depotgebühr, Order und Sparplan, dazu Sparrate, Handelsplätze, Steuer, Service und App. Halal und Kosten zählen je zur Hälfte.",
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
          Beste Halal ETFs 2026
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
          {sieger.link && (
            <div className="mt-6 max-w-sm">
              <AngebotsKnopf link={sieger.link} />
            </div>
          )}
        </>
      )}

      <RH2 id="haeufige-fragen">Häufige Fragen</RH2>
      {/* Wie Finanzfluss: je Frage ein hellgrauer Kasten, 24 px Abstand, Frage 18 px fett, Pfeil rechts. */}
      <Accordion type="single" collapsible className="mt-6 space-y-6">
        {faq.map((item) => (
          <AccordionItem key={item.frage} value={item.frage} className="rounded-lg border-b-0 bg-muted">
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
