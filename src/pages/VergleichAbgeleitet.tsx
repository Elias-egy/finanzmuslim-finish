import { Link } from "react-router-dom";
import { zahlwort } from "@/data/anzahlen";
import { VergleichsSeite, registerKarten } from "@/components/vergleich/VergleichsSeite";
import { DEPOT_ZEILEN, DEPOT_FINANZ_MAX } from "@/data/brokerVergleich";
import { reihenfolgeAntwort, sortiertSatz } from "@/data/reihenfolgeText";
import { juengsterStand } from "@/lib/juengsterStand";
import { etfSparplanDepots } from "@/data/abgeleiteteVergleiche";
import type { VergleichsZeile } from "@/components/vergleich/vergleichTypen";
import { BeschreibungsBlock } from "@/components/vergleich/BeschreibungsBlock";
import { vornEtfSparplan, einleitungAbsaetze } from "@/data/antwortZuerst";
import { einleitungEtfSparplan } from "@/data/vergleichEinleitung";
import { sparplanKiFragen } from "@/data/kiFragen";
import { RKurzGesagt, RListe, RTabelle, RText } from "@/components/vergleich/VergleichsRatgeber";
import { anlageVon, etfListe, sparplanAnzahl, sparplanDepots } from "@/data/halalEtfListe";
import { siegerDerSeite } from "@/lib/vergleichAssistent";
import { UPDATE_MONAT } from "@/data/vergleichUpdate";
import { beitragName } from "@/data/wissenBeitraege";
import { rangfolge } from "@/lib/rangfolge";
import { anzahl } from "@/data/depotRatgeber";
import { euroText, orderText, sparplanPasstZuReihe, sparplanWasPasst, sparrateAbZahl } from "@/data/zitierbar";
import { kreditKurz, zinsHinweis } from "@/data/zinsHinweise";
import { istFlatexDepot } from "@/data/flatexHinweise";
import { ZINS_RIBA } from "@/data/halalDepotSaetze";

/**
 * Der ETF-Sparplan-Vergleich aus den Daten des Depot-Vergleichs (Elias, 23.11.2026, VG1, Auswahl in
 * `src/data/abgeleiteteVergleiche.ts`). Das Studenten- und das Umrah-Konto sind seit VG8-02 (25.11.2026) raus (Elias VG8-01:
 * „Ja, beide sollen raus, Studenten.“), ihre Adressen leiten auf /vergleich/girokonto.
 */


const ReihenfolgeSatz = ({ was }: { was?: "Depot" | "Girokonto" | "Sparplan" }) => (
  <>
    {sortiertSatz(was)}{" "}
    <Link to={`/vergleiche/methodik#tabelle-${was === "Sparplan" ? "etf-sparplan" : was === "Girokonto" ? "girokonto" : "depot"}`} className="font-semibold text-primary hover:underline">
      So bewerten wir
    </Link>
  </>
);

const mitVorn = (zeilen: VergleichsZeile[], vorn: string[]): VergleichsZeile[] => {
  const kopf = zeilen.filter((z) => z.key === "__angebot");
  const nach = vorn.map((k) => zeilen.find((z) => z.key === k)).filter((z): z is VergleichsZeile => Boolean(z)).map((z) => ({ ...z, imRaster: true }));
  const rest = zeilen.filter((z) => z.key !== "__angebot" && !vorn.includes(z.key));
  return [...kopf, ...nach, ...rest];
};

/* ------------------------------------------------------------ ETF-Sparplan */

/* SEO93-04 (Elias 01.12.2026, Vergleich wie Finanzfluss mit Beschreibungsblock darunter): „Was ist ein ETF-Sparplan?“ steht jetzt als erster
   Abschnitt des Blocks (wie „Was ist ein Girokonto?“ bei Finanzfluss), nicht mehr doppelt in den Fragen. Text unverändert. */
const WAS_IST_SPARPLAN =
  "Du legst fest, wie viel jeden Monat automatisch in einen ETF fließt, zum Beispiel 50 €. Das Depot kauft dann von selbst. So baust du Vermögen auf, ohne jeden Monat daran zu denken.";

/** Platz 1 aus derselben Ordnung wie die Liste oben, nie von Hand. */
const SPARPLAN_SIEGER = siegerDerSeite(etfSparplanDepots, "depot", DEPOT_FINANZ_MAX, "etf-sparplan");

/* ------------------------------------------------------------------------------------------------------------------------------------
 * H9 (01.12.2026), Elias VG19-01: „guck auch nochmal den Blogbeitrag darunter von Finanzfluss an … Da gibt es auch da ist so viel“. Neue Abschnitte:
 * Wie funktioniert ein ETF-Sparplan?, Welche Halal-ETFs gibt es als Sparplan? (nur Zahlen aus /blog/halal-etf, `etfListe`), Kosten, Sparplan
 * einrichten, Sparplan ändern, pausieren, kündigen. Jede Zahl aus den Daten der Liste oben oder aus `etfListe`.
 * ------------------------------------------------------------------------------------------------------------------------------------ */
const euroZahl = (text: string) => {
  const m = /(\d+(?:,\d+)?)\s?€/.exec(text);
  return m ? Number(m[1].replace(",", ".")) : null;
};
const wert = (a: { werte: Record<string, unknown> }, k: string) => String(a.werte[k] ?? "");
const SPARRATEN = etfSparplanDepots.map((a) => euroZahl(wert(a, "sparrate"))).filter((v): v is number => v !== null && v > 0);
const SPARPLAN_AB = SPARRATEN.length ? Math.min(...SPARRATEN) : null;
const SPARPLAN_WOECHENTLICH = etfSparplanDepots.filter((a) => wert(a, "intervalle").includes("Woche")).length;
const SPARPLAN_GANZ_FREI = etfSparplanDepots.filter((a) => wert(a, "etfSparplanKosten") === "0€").length;
/** Halal-ETFs aus /blog/halal-etf mit mindestens einem Depot, das einen Sparplan darauf anbietet, meiste Depots zuerst. */
const ETF_MIT_SPARPLAN = etfListe
  .map((e) => ({ e, n: sparplanAnzahl(e), kosten: anlageVon(e.isin).kostenLabel }))
  .filter((x) => x.n > 0)
  .sort((p, q) => q.n - p.n);
/* SEO117 Runde 2, P11 (Semrush-Checker /vergleich/etf-sparplan: „physisch replizierende“, „thesaurierende etfs“, „etf anbieter“): Zahlen und Namen aus
   halalAnlagen.ts (Felder replikation, ertrag, anbieter, Quelle je ETF dort), nie von Hand. */
const SPARPLAN_PHYSISCH = ETF_MIT_SPARPLAN.filter(({ e }) => /^physisch/.test(anlageVon(e.isin).replikation ?? "")).length;
const SPARPLAN_THESAURIEREND = ETF_MIT_SPARPLAN.filter(({ e }) => anlageVon(e.isin).ertrag === "thesaurierend").length;
const SPARPLAN_ANBIETER = (() => {
  const je = new Map<string, number>();
  for (const { e } of ETF_MIT_SPARPLAN) je.set(anlageVon(e.isin).anbieter, (je.get(anlageVon(e.isin).anbieter) ?? 0) + 1);
  const zwei = [...je.entries()].sort((p, q) => q[1] - p[1]).slice(0, 2);
  // „Die meisten“ nur, wenn die zwei zusammen mehr als die Hälfte auflegen.
  return zwei.length === 2 && zwei[0][1] + zwei[1][1] > ETF_MIT_SPARPLAN.length / 2 ? zwei.map(([n]) => n) : [];
})();
/** Beispiel 100 € im Monat, ein Jahr, mit den laufenden Kosten des ETFs mit den meisten Sparplan-Depots. */
const BEISPIEL = (() => {
  const x = ETF_MIT_SPARPLAN[0];
  const p = x ? Number(/([\d,]+)\s?%/.exec(x.kosten)?.[1]?.replace(",", ".") ?? NaN) : NaN;
  if (!x || !Number.isFinite(p)) return null;
  return { name: x.e.kurz ?? x.e.name, kosten: x.kosten, isin: x.e.isin, euro: `${((1200 * p) / 100).toLocaleString("de-DE", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} €` };
})();
const ab = SPARPLAN_AB !== null ? `${String(SPARPLAN_AB).replace(".", ",")} €` : null;

/**
 * SEO115 U1, M10 und M12 (Vault data/seo/seo115/80-20-upgrades.md): Kurztabelle der fünf Depots vorn gleich nach dem ersten Absatz, dazu „Kurz gesagt“
 * und die Tabelle „Wenn du …, nimm …“ wie beim Geschäftskonto. Reihenfolge wie die Liste oben (Nummer 1 zuerst, dann nach Platz), alle Werte aus den Daten.
 */
const SPARPLAN_REIHE = [
  ...(SPARPLAN_SIEGER ? [SPARPLAN_SIEGER] : []),
  ...rangfolge(etfSparplanDepots, "depot", { finanzMax: DEPOT_FINANZ_MAX, liste: "etf-sparplan" })
    .gerankt.map((b) => b.anbieter)
    .filter((a) => a.id !== SPARPLAN_SIEGER?.id),
];
const SPARPLAN_VORN = SPARPLAN_REIHE.slice(0, 5);

/* SEO118 Runde 10, A2 (Bauliste data/seo/seo118/bauliste-runde10.md): Zahlen für die neuen Fragen und das Rechenbeispiel, alle aus den Daten der Liste.
   Nicht alle Depots der Liste sind ohne Zinsen nutzbar (Zeile „Ohne Zinsen nutzbar“, `zinsfreiAbStart`): Die Antwort zählt, statt „bei allen“ zu sagen. */
const SPARPLAN_OHNE_ZINSEN = etfSparplanDepots.filter((a) => a.werte.zinsfreiAbStart === "gut").length;
const SPARPLAN_MIT_ZINS = SPARPLAN_REIHE.filter((a) => a.werte.zinsfreiAbStart === "schlecht");
/** „Sie stehen ganz hinten“ nur, wenn die Depots mit nicht abschaltbarem Zins wirklich die letzten Plätze der Liste sind. */
const MIT_ZINS_HINTEN =
  SPARPLAN_MIT_ZINS.length > 0 && SPARPLAN_REIHE.slice(-SPARPLAN_MIT_ZINS.length).every((a) => a.werte.zinsfreiAbStart === "schlecht");
/** „0€“ wird „0 €“. */
const euroLeer = (t: string) => t.replace(/(\d)€/g, "$1 €");
/**
 * ETF-Sparplan Beispiel: das erste Depot der Liste (Reihenfolge der Seite) mit belegtem Sparplan auf den ersten Halal-ETF aus /blog/halal-etf
 * (`sparplanBei` in halalEtfListe.ts, Name genau wie in der Liste), ohne Zinsen, ohne Kredit ab Start, Ausführung glatt 0 €. flatex nie
 * (financeAds-Auflagen, flatexHinweise.ts: Fußnote zu „0 €“). Heute ist das nicht Platz 1: Für S Broker nennt `sparplanBei` keinen Halal-ETF.
 */
const SPARPLAN_BEISPIEL = (() => {
  const e = etfListe[0];
  if (!e) return null;
  const p = Number(/([\d,]+)\s?%/.exec(anlageVon(e.isin).kostenLabel)?.[1]?.replace(",", ".") ?? NaN);
  const d = SPARPLAN_REIHE.find(
    (a) =>
      !istFlatexDepot(a.id) &&
      a.werte.zinsfreiAbStart === "gut" &&
      !kreditKurz("depot", a) &&
      wert(a, "etfSparplanKosten") === "0€" &&
      sparplanDepots(e).includes(a.name),
  );
  if (!d || !Number.isFinite(p)) return null;
  const jahr = (rate: number) => `${((rate * 12 * p) / 100).toLocaleString("de-DE", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} €`;
  return { depot: d.name, etf: e.kurz ?? e.name, kosten: anlageVon(e.isin).kostenLabel, fuenfzig: jahr(50), hundert: jahr(100) };
})();
const sparrateText = (a: (typeof etfSparplanDepots)[number]) => (sparrateAbZahl(a) !== null ? euroText(sparrateAbZahl(a) as number) : "–");

const KurzTabelle = () => (
  <>
    <RText>Die {SPARPLAN_VORN.length} Depots vorn im Vergleich, mit dem, was beim Sparplan zählt.</RText>
    <RTabelle
      unterschrift="Die Sparplan-Depots vorn im Vergleich: Sparplan ab, Halal-ETFs und Fonds, Order"
      kopf={["Depot", "Sparplan ab", "Halal-ETFs und Fonds", "Order", "Passt zu"]}
      zeilen={SPARPLAN_VORN.map((a, i) => [a.name, sparrateText(a), wert(a, "halalEtfsFonds") || "–", orderText(a), sparplanPasstZuReihe(SPARPLAN_VORN)[i]])}
    />
  </>
);

const kurzGesagt = () => {
  const s = SPARPLAN_SIEGER;
  const etf = s ? anzahl(s, "halalEtfsFonds") : null;
  const gruende = s
    ? [
        s.werte.zinsfreiAbStart === "gut" ? "ohne Zinsen nutzbar" : "",
        sparrateAbZahl(s) !== null ? `Sparplan ab ${euroText(sparrateAbZahl(s) as number)}` : "",
        etf ? `dort kaufst du ${etf.text}` : "",
      ].filter(Boolean)
    : [];
  return [
    ...(s ? [{ titel: "Vorn", text: `${s.name}.${gruende.length ? ` ${gruende.join(", ").replace(/^./, (c) => c.toUpperCase())}.` : ""}` }] : []),
    ...(ab ? [{ titel: "Start", text: `Ein Sparplan startet in dieser Liste schon ab ${ab} im Monat.` }] : []),
    { titel: "Kosten", text: `Bei ${SPARPLAN_GANZ_FREI} von ${etfSparplanDepots.length} Depots kostet die Ausführung immer 0 €.` },
    { titel: "Rhythmus", text: `Bei ${SPARPLAN_WOECHENTLICH} von ${etfSparplanDepots.length} Depots geht der Sparplan auch wöchentlich.` },
    { titel: "Auswahl", text: `${ETF_MIT_SPARPLAN.length} der ${etfListe.length} Halal-ETFs und Fonds aus unserem Beitrag kannst du als Sparplan besparen.` },
  ];
};

const WasPasstText = () => {
  const zeilen = sparplanWasPasst(SPARPLAN_REIHE);
  return (
    <>
      <RText>Welcher ETF-Sparplan der beste für dich ist, hängt davon ab, was dir wichtig ist. Je Lage steht hier das erste Depot ohne Zinsen und ohne Kredit ab Start, das dazu passt.</RText>
      {zeilen.length > 0 && (
        <RTabelle
          unterschrift="Das Sparplan-Depot ohne Zinsen und ohne Kredit ab Start, das je Lage vorn liegt"
          kopf={["Wenn du …", "Nimm", "Sparplan ab"]}
          zeilen={zeilen.map(({ wenn, a, ab: von }) => [wenn, a.name, von])}
        />
      )}
    </>
  );
};

const WieText = () => (
  <>
    {/* SEO117 Runde 2, P11: „etf sparplan für anfänger“ 720 (Karte vergleich-etf-sparplan); Semrush-Checker: 25 und 50 Euro. */}
    <RText>Ein ETF-Sparplan für Anfänger braucht nur ein paar Angaben, die du einmal festlegst. Danach läuft er von selbst.</RText>
    <RListe
      punkte={[
        {
          titel: "Betrag",
          text: ab ? `Wie viel jeden Monat angelegt wird, etwa 25 € oder 50 €. In dieser Liste geht das schon ab ${ab}.` : "Wie viel jeden Monat angelegt wird, etwa 25 € oder 50 €.",
        },
        { titel: "ETF", text: "Welchen ETF du besparst. Du kannst auch mehrere Sparpläne nebeneinander haben." },
        {
          titel: "Rhythmus",
          text: `Meist monatlich, bei ${SPARPLAN_WOECHENTLICH} der ${etfSparplanDepots.length} Depots hier auch wöchentlich.`,
        },
        { titel: "Tag", text: "An welchem Tag gekauft wird, bei vielen Depots am 1. oder am 15. eines Monats." },
      ]}
    />
    <RText>
      Am Ausführungstag kauft das Depot für deine monatliche Sparrate ETF-Anteile. Reicht sie nicht für einen ganzen Anteil, bekommst du einen
      Bruchteil.
    </RText>
    <RText>
      Das Geld dafür zieht das Depot per Lastschrift von deinem Girokonto ein, oder du überweist es vorher auf das
      Verrechnungskonto.
    </RText>
    <RText>
      Weil du jeden Monat zum aktuellen Kurs kaufst, bekommst du bei hohen Kursen weniger Anteile und bei niedrigen mehr. Du
      musst also nie den richtigen Moment abpassen.
    </RText>
    <RText>
      Schüttet der ETF Gewinne aus, landen sie auf deinem Verrechnungskonto. Bei einem thesaurierenden ETF, also einem ohne Ausschüttung, bleiben sie im
      Fonds und arbeiten weiter.
    </RText>
  </>
);

const HalalEtfsText = () => (
  <>
    <RText>
      {/* SEO117 Runde 6 (Semrush On Page SEO Checker, vergleich-etf-sparplan, Semantik „sparplanfähige etfs“, „monatliche sparraten“, „etf anteile“, „sparplan anlegen“). */}
      In unserem Beitrag stehen {etfListe.length} Halal-ETFs und Fonds. Diese {ETF_MIT_SPARPLAN.length} davon sind sparplanfähige ETFs, mit ihren Kosten und der
      Zahl der Depots, bei denen das geht.
    </RText>
    <RListe
      punkte={ETF_MIT_SPARPLAN.map(({ e, n, kosten }) => ({
        titel: e.kurz ?? e.name,
        text: `${kosten} im Jahr, Sparplan bei ${n} ${n === 1 ? "Depot" : "Depots"}. Am besten für ${e.amBestenFuer}.`,
      }))}
    />
    <RText>
      Rendite, Größe und was in jedem ETF steckt, liest du im Beitrag{" "}
      <Link to="/blog/halal-etf" className="font-semibold text-primary hover:underline">
        {beitragName("/blog/halal-etf")}
      </Link>
      . Ob ein ETF bei deinem Depot als Sparplan geht, zeigt dir der Anbieter, wenn du den Sparplan anlegst.
    </RText>
    {SPARPLAN_PHYSISCH > 0 && (
      <RText>
        Physisch replizierende ETFs kaufen die Wertpapiere wirklich, statt sie über ein Tauschgeschäft nachzubilden.{" "}
        {SPARPLAN_PHYSISCH === ETF_MIT_SPARPLAN.length ? `Das gilt für alle ${SPARPLAN_PHYSISCH} hier.` : `Das gilt für ${SPARPLAN_PHYSISCH} der ${ETF_MIT_SPARPLAN.length} hier.`}
        {SPARPLAN_THESAURIEREND > 0 && ` ${zahlwort(SPARPLAN_THESAURIEREND, true)} davon ${SPARPLAN_THESAURIEREND === 1 ? "ist ein thesaurierender ETF" : "sind thesaurierende ETFs"}, die übrigen schütten aus.`}
        {SPARPLAN_ANBIETER.length === 2 && ` Die meisten kommen von den ETF-Anbietern ${SPARPLAN_ANBIETER[0]} und ${SPARPLAN_ANBIETER[1]}.`}
      </RText>
    )}
  </>
);

const KostenText = () => (
  <>
    <RText>
      Bei {SPARPLAN_GANZ_FREI} der {etfSparplanDepots.length} Depots in dieser Liste kostet die Ausführung immer 0 €.
      {etfSparplanDepots.length > SPARPLAN_GANZ_FREI && " Bei den übrigen gilt 0 € für die ETFs der großen Fondsgesellschaften."}
    </RText>
    <RText>
      Die laufenden Kosten des ETFs zahlst du trotzdem. Sie stecken im Kurs, eine eigene Rechnung bekommst du dafür nicht.
    </RText>
    {/* SEO118 Runde 10, A2d: Wortlaut „ETF-Sparplan Beispiel“ (110 Suchen, KD 37, Growth Actions B #3; Google schlägt „50 euro etf sparplan beispiel“ vor).
        Nur Einzahlung und laufende Kosten, keine Rendite, kein Versprechen. Ohne passendes Depot bleibt das alte Beispiel mit 100 €. */}
    {SPARPLAN_BEISPIEL ? (
      <RText>
        Ein ETF-Sparplan Beispiel mit 50 € im Monat: Du besparst bei {SPARPLAN_BEISPIEL.depot} den {SPARPLAN_BEISPIEL.etf}, die Ausführung kostet
        dort 0 €. Nach einem Jahr hast du 600 € eingezahlt. Die laufenden Kosten von {SPARPLAN_BEISPIEL.kosten} im Jahr machen dafür höchstens{" "}
        {SPARPLAN_BEISPIEL.fuenfzig} aus, bei 100 € im Monat höchstens {SPARPLAN_BEISPIEL.hundert}.
      </RText>
    ) : (
      BEISPIEL && (
        <RText>
          Ein Beispiel: Du sparst 100 € im Monat in den {BEISPIEL.name}. Nach einem Jahr hast du 1.200 € eingezahlt. Bei{" "}
          {BEISPIEL.kosten} im Jahr kostet dich das höchstens {BEISPIEL.euro}.
        </RText>
      )
    )}
    <RListe
      punkte={[
        { titel: "Spread", text: "Kauf- und Verkaufskurs liegen etwas auseinander. Den kleinen Unterschied zahlst du bei jedem Kauf mit." },
        { titel: "Verkauf", text: "Der Sparplan kauft nur. Verkaufst du später, zahlst du die normale Ordergebühr deines Depots." },
        { titel: "Depotgebühr", text: "Bei den meisten Depots in dieser Liste ist sie 0 €. Sie steht im Vergleich bei jedem Depot." },
      ]}
    />
  </>
);

const EinrichtenText = () => (
  <>
    <RListe
      punkte={[
        { titel: "Schritt 1", text: "Wähle ein Depot aus dem Vergleich oben und eröffne es beim Anbieter." },
        { titel: "Schritt 2", text: "Überweise Geld auf das Verrechnungskonto oder erlaube eine Lastschrift von deinem Girokonto." },
        {
          titel: "Schritt 3",
          text: BEISPIEL
            ? `Such den ETF in der App, am sichersten über die ISIN. Für den ${BEISPIEL.name} ist das ${BEISPIEL.isin}.`
            : "Such den ETF in der App, am sichersten über die ISIN.",
        },
        { titel: "Schritt 4", text: "Tippe auf Sparplan und lege Betrag, Rhythmus und den ersten Termin fest." },
        { titel: "Schritt 5", text: "Bestätige den Sparplan. Ab dem ersten Termin kauft das Depot von selbst." },
      ]}
    />
    <RText>
      Danach musst du nichts mehr tun. Sorge nur dafür, dass am Ausführungstag genug Geld auf dem Konto ist.
    </RText>
    <RText>
      Hast du noch kein Girokonto ohne Zinsen für die Lastschrift, findest du eins im{" "}
      <Link to="/vergleich/girokonto" className="font-semibold text-primary hover:underline">
        Girokonto-Vergleich
      </Link>
      .
    </RText>
  </>
);

/* „Auto, Hochzeit“ nach Elias (Regelbuch woerter-und-ton, Gilt, 28.10.: „Hey, du hast Pläne in den nächsten Jahren für einen größeren Einkauf, Auto,
   Hochzeit oder sowas.“). Kein Rat zu einem Betrag, keine Aufteilung in Prozent. */
const FuerWenText = () => (
  <>
    <RText>
      Ein Sparplan passt, wenn du jeden Monat einen festen Betrag übrig hast und das Geld einige Jahre nicht brauchst. Je
      länger er läuft, desto weniger fallen einzelne schlechte Jahre ins Gewicht.
    </RText>
    <RText>
      Hast du in den nächsten Jahren einen größeren Einkauf vor, etwa ein Auto oder die Hochzeit, ist das anders. Aktien-ETFs
      schwanken, und im falschen Moment fehlt dir dann Geld.
    </RText>
    <RText>
      Du musst nicht mit viel anfangen. Ein kleiner Betrag, der jeden Monat läuft, bringt mehr als ein großer Plan, den du
      nie startest.
    </RText>
  </>
);

const SukukGoldText = () => {
  const sukuk = ETF_MIT_SPARPLAN.filter(({ e }) => anlageVon(e.isin).kategorie === "sukuk");
  return (
    <>
      <RText>
        Ein Sparplan geht auch auf Sukuk oder Gold. Du kaufst dann Monat für Monat für einen festen Betrag davon, genau wie
        bei einem Aktien-ETF.
      </RText>
      {sukuk.length > 0 && (
        <RText>
          Sukuk sind die islamische Alternative zur Anleihe. Den {reiheNamen(sukuk.map(({ e }) => e.kurz ?? e.name))} kannst du bei{" "}
          {sukuk[0].n} Depots als Sparplan besparen.
        </RText>
      )}
      <RText>
        Für Gold gibt es Gold-ETCs im Depot. Ob dein Depot einen Sparplan darauf anbietet, siehst du beim Anlegen. Welche
        Depots beim Gold vorn liegen, zeigt{" "}
        <Link to="/vergleich/edelmetalle" className="font-semibold text-primary hover:underline">
          Edelmetalle kaufen: Depots im Vergleich
        </Link>
        .
      </RText>
    </>
  );
};
const reiheNamen = (namen: string[]) =>
  namen.length < 2 ? (namen[0] ?? "") : `${namen.slice(0, -1).join(", ")} und ${namen[namen.length - 1]}`;

const AendernText = () => (
  <>
    <RText>Ein Sparplan bindet dich nicht. Betrag, Rhythmus und ETF änderst du in der App, meist kostenlos.</RText>
    <RText>
      Brauchst du das Geld gerade selbst, setzt du den Sparplan aus. Bei vielen Depots geht das, ohne ihn zu löschen.
    </RText>
    <RText>
      Kündigst du den Sparplan, wird nichts verkauft. Deine Anteile bleiben im Depot, es kommen nur keine neuen dazu.
    </RText>
    <RText>
      Auch den ETF kannst du wechseln. Die alten Anteile bleiben liegen, neue Käufe gehen dann in den neuen ETF.
    </RText>
    <RText>
      Ändere den Sparplan ein paar Tage vor dem Ausführungstag. Sonst gilt die Änderung oft erst beim nächsten Termin.
    </RText>
    <RText>
      Willst du an dein Geld, verkaufst du Anteile wie bei jedem Wertpapier. Dafür fällt die normale Ordergebühr an.
    </RText>
  </>
);

/* SEO118 Runde 10, A2b: „bester etf sparplan“ 1.300 (KD 25) und „etf sparplan anbieter“ wortgleich (Karte vergleich-etf-sparplan, Landkarte P6). Antwort aus den
   Daten: Platz 1, Sparrate ab, Ausführungskosten, „Passt zu“ wie in der Kurztabelle. flatex nie „vorn“ (financeAds-Auflagen): dann keine Frage. */
const BESTER_SPARPLAN = (() => {
  const s = SPARPLAN_SIEGER;
  if (!s || istFlatexDepot(s.id)) return null;
  const passt = sparplanPasstZuReihe(SPARPLAN_VORN)[SPARPLAN_VORN.findIndex((a) => a.id === s.id)];
  const rate = sparrateAbZahl(s);
  const kosten = wert(s, "etfSparplanKosten");
  return {
    frage: "Bester ETF-Sparplan: welcher Anbieter liegt vorn?",
    antwort: [
      `Vorn in unserem ETF-Sparplan-Vergleich liegt ${s.name}.`,
      rate !== null || kosten ? `Dein Sparplan startet dort${rate !== null ? ` ab ${euroText(rate)} im Monat` : ""}${kosten ? `, die Ausführung kostet ${euroLeer(kosten)}` : ""}.` : "",
      passt ? `${s.name} passt besonders, ${passt.replace(/^wer /, "wenn du ").replace(/ will$/, " willst")}.` : "",
      `Alle ${etfSparplanDepots.length} ETF-Sparplan-Anbieter dieser Liste stehen mit ihren Kosten in der Tabelle oben.`,
    ]
      .filter(Boolean)
      .join(" "),
  };
})();

/* SEO118 Runde 10, A2a: dieselbe Frage wie auf /at/vergleich/etf-sparplan (BeschreibungLand.tsx), hier mit den deutschen Daten. Erster Satz zählt aus der Zeile
   „Ohne Zinsen nutzbar“; der Riba-Satz ist ZINS_RIBA (Hourani, halalDepotSaetze.ts); dazu, was du bei Platz 1 nicht eröffnest (zinsHinweis). */
const ZINS_BIS_AUSFUEHRUNG = (() => {
  const n = etfSparplanDepots.length;
  const s = SPARPLAN_SIEGER;
  const hinweis = s ? zinsHinweis("depot", s) : null;
  return {
    frage: "Liegt mein Geld bis zur Ausführung ohne Zinsen?",
    antwort: [
      SPARPLAN_OHNE_ZINSEN === n
        ? `Ja, bei allen ${n} Depots dieser Liste liegt dein Geld bis zur Ausführung ohne Zinsen.`
        : `Bei ${SPARPLAN_OHNE_ZINSEN} der ${n} Depots dieser Liste liegt dein Geld bis zur Ausführung ohne Zinsen.`,
      SPARPLAN_MIT_ZINS.length > 0
        ? `Bei ${SPARPLAN_MIT_ZINS.length} zahlt der Anbieter Zinsen, die sich nicht abschalten lassen${MIT_ZINS_HINTEN ? ": Sie stehen ganz hinten" : ""}.`
        : "",
      ZINS_RIBA,
      s && hinweis ? `${istFlatexDepot(s.id) ? `Bei ${s.name}` : `Bei ${s.name}, vorn in diesem Vergleich`}, gilt: ${hinweis}` : "",
    ]
      .filter(Boolean)
      .join(" "),
  };
})();

/* SEO118 Runde 10, A2c: „etf sparplan sinnvoll“ 260 (KD 35, Growth Actions B #3, Google-Vorschlag). Sachlich wie „Ist ein Goldsparplan sinnvoll?“ auf
   /blog/goldsparplan: die Bedingung (Wortlaut wie „Für wen passt ein ETF-Sparplan?“), dann Zahlen der Liste, kein Rat, keine Rendite. */
const SINNVOLL = {
  frage: "Ist ein ETF-Sparplan sinnvoll?",
  antwort: [
    "Ein ETF-Sparplan ist sinnvoll, wenn du jeden Monat einen festen Betrag übrig hast und das Geld einige Jahre nicht brauchst.",
    ab ? `In dieser Liste startest du schon ab ${ab} im Monat.` : "",
    `Bei ${SPARPLAN_GANZ_FREI} von ${etfSparplanDepots.length} Depots kostet die Ausführung immer 0 €, und Betrag oder Rhythmus änderst du jederzeit in der App.`,
    "Aktien-ETFs schwanken, und vergangene Rendite ist kein Versprechen.",
  ]
    .filter(Boolean)
    .join(" "),
};

const SPARPLAN_FAQ = [
  ...(BESTER_SPARPLAN ? [BESTER_SPARPLAN] : []),
  SINNVOLL,
  ...(ab
    ? [
        {
          frage: "Ab wie viel Euro geht ein ETF-Sparplan?",
          antwort: `In dieser Liste schon ab ${ab} im Monat. Du kannst also klein anfangen und den Betrag später erhöhen.`,
        },
      ]
    : []),
  {
    frage: "Brauche ich für einen ETF-Sparplan ein Depot?",
    antwort:
      /* SEO118 Runde 10: „und lassen sich ohne Zinsen nutzen“ galt nicht für alle (4 der 19 mit nicht abschaltbarem Zins), jetzt gezählt aus den Daten. */
      `Ja. Der Sparplan läuft immer in einem Depot, dort liegen auch deine Anteile. Die Depots in dieser Liste kosten für den Sparplan nichts, ${SPARPLAN_OHNE_ZINSEN === etfSparplanDepots.length ? "und alle" : `${SPARPLAN_OHNE_ZINSEN} der ${etfSparplanDepots.length}`} lassen sich ohne Zinsen nutzen.`,
  },
  ZINS_BIS_AUSFUEHRUNG,
  {
    frage: "Kann ich meinen Sparplan jederzeit ändern?",
    antwort:
      "Ja. Betrag, Rhythmus und ETF änderst du in der App, und du kannst den Sparplan aussetzen oder kündigen. Deine Anteile bleiben dabei im Depot.",
  },
  {
    frage: "Was passiert mit den Ausschüttungen?",
    antwort:
      "Schüttet dein ETF aus, landet das Geld auf deinem Verrechnungskonto. Du legst es selbst wieder an. Bei einem ETF ohne Ausschüttung bleibt der Gewinn im Fonds.",
  },
  {
    frage: "Kann ich jeden Halal-ETF als Sparplan besparen?",
    antwort:
      "Nicht überall. Die Spalte Halal-ETFs und Fonds zählt, welche du dort kaufen kannst. Ob ein bestimmter ETF auch als Sparplan geht, zeigt dir der Anbieter beim Anlegen des Sparplans.",
  },
  {
    frage: "Was kostet ein ETF-Sparplan?",
    antwort:
      "In dieser Liste nichts für die Ausführung, ganz oder bei den großen Fondsgesellschaften. Dazu kommen die laufenden Kosten des ETFs selbst. Die stehen bei jeder Anlage in unserem Halal-Anlagen-Vergleich.",
  },
  { frage: "Wie entsteht die Reihenfolge?", antwort: reihenfolgeAntwort("Sparplan") },
];

const SPARPLAN_KRITERIEN = [
  { titel: "Sparplan kostenlos", text: "Die Ausführung des ETF-Sparplans kostet 0 €, ganz oder bei den großen Fondsgesellschaften. Nur solche Depots stehen hier." },
  { titel: "Ohne Zinsen nutzbar", text: "Liegt dein Guthaben ohne Zins, oder lassen sich die Zinsen abschalten? Geht beides nicht, gibt es keine Note." },
  { titel: "Halal-Anlagen", text: "Wie viele Halal-ETFs und Fonds, Sukuk und Edelmetalle aus unserem Halal-Anlagen-Vergleich kannst du dort kaufen? Jede Anlage zählt einen Punkt, Royal Mint Gold 1,75 Punkte." },
  { titel: "Kein Kredit ab Start", text: "Räumt dir das Depot ab der Eröffnung einen Kredit ein, zählen die Halal-Merkmale 10 % weniger." },
];

/* SEO106 (Beitragsplan Gruppe 1): Zielwort „etf sparplan vergleich“ (590, KD 63) bleibt. Title beginnt schon wortgleich damit; die H1 verliert
   die Bindestriche („ETF-Sparplan-Vergleich 2026“), damit sie wortgleich mit dem gemessenen Wort beginnt wie bei Depot und Girokonto
   (Kopfblatt SEO, Prüfzeilen). Meta unverändert (158 Zeichen). */
export const VergleichEtfSparplan = () => (
  <VergleichsSeite
    pfad="/vergleich/etf-sparplan"
    brotkrumen="ETF-Sparplan-Vergleich"
    titel="ETF Sparplan Vergleich 2026"
    untertitel={`Die besten Sparplan-Depots für Muslime ${UPDATE_MONAT}`}
    seoTitel="ETF Sparplan Vergleich 2026: Depots für Halal ETFs"
    auszeichnungen={{ nummerEins: "Bestes Sparplan-Depot" }}
    /* SEO118 Runde 10: Die Meta sagte „in denen du Halal-ETFs ohne Zinsen kaufen kannst“ für alle; 4 der 19 haben einen Zins, der sich nicht abschalten lässt.
       Jetzt gezählt aus der Zeile „Ohne Zinsen nutzbar“. Title und H1 unverändert (Elias SEO117-10). */
    seoText={`ETF Sparplan Vergleich 2026: ${etfSparplanDepots.length} Depots mit kostenlosem ETF-Sparplan, ${SPARPLAN_OHNE_ZINSEN === etfSparplanDepots.length ? "alle" : `${SPARPLAN_OHNE_ZINSEN} davon`} ohne Zinsen nutzbar. Halal-ETFs besparst du dort schon ab ${ab ?? "1 €"} jeden Monat.`}
    einheit="Depots"
    vorn={vornEtfSparplan}
    einleitung={(vorn) => <>{einleitungAbsaetze(einleitungEtfSparplan(), vorn).map((t) => <p key={t}>{t}</p>)}</>}
    depot
    zeilen={mitVorn(DEPOT_ZEILEN, ["halalEtfsFonds", "etfSparplanKosten", "sparrate"])}
    anbieter={etfSparplanDepots}
    sortiertNach={<ReihenfolgeSatz was="Sparplan" />}
    kategorie="depot"
    rangListe="etf-sparplan"
    finanzMax={DEPOT_FINANZ_MAX}
    filter={[]}
    stand={juengsterStand(etfSparplanDepots, "14.09.2026")}
    aktualisiert="09.12.2026"
    standHinweis="Halal-Merkmale geprüft, Konditionen vom 14.09.2026"
    quellenHinweis="Kosten und Konditionen: Finanzfluss-Vergleich (Daten: Biallo), Stand 14.09.2026. Halal-Merkmale: beim Anbieter geprüft."
    kriterien={SPARPLAN_KRITERIEN}
    faq={SPARPLAN_FAQ}
    ratgeber={
      <BeschreibungsBlock
        abschnitte={[
          /* B4b: Fragen, wie Leute sie einer KI stellen (ki-fragen-kaufnah.tsv Nr. 26, 22), als H2 mit Antwortsatz aus den Daten. */
          ...sparplanKiFragen().map((f, i) => ({
            id: f.id,
            titel: f.kurz ?? f.frage,
            ueberschrift: f.frage,
            inhalt:
              i === 0 ? (
                <>
                  <RText>{f.antwort}</RText>
                  <KurzTabelle />
                  <RKurzGesagt punkte={kurzGesagt()} />
                </>
              ) : (
                <RText>{f.antwort}</RText>
              ),
          })),
          {
            id: "was-ist-ein-etf-sparplan",
            titel: "Was ist ein ETF-Sparplan?",
            inhalt: (
              <>
                <RText>{WAS_IST_SPARPLAN}</RText>
                {SPARPLAN_SIEGER && (
                  <RText>In unserem ETF-Sparplan-Vergleich liegt {SPARPLAN_SIEGER.name} vorn.</RText>
                )}
                <RText>
                  Ein ETF ist ein Korb mit vielen Aktien. Mit einem Anteil kaufst du ein kleines Stück von allen Firmen darin.
                  Bei einem Halal-ETF sind nur Firmen im Korb, die eine Shariah-Prüfung bestehen. Läuft dein Sparplan auf so einen
                  Fonds, ist es ein Halal-ETF-Sparplan.
                </RText>
                <RText>
                  Der Sparplan ist der einfachste Weg dorthin. Du richtest ihn einmal ein, danach kauft dein Depot jeden Monat
                  für dich.
                </RText>
              </>
            ),
          },
          { id: "wie-funktioniert-ein-etf-sparplan", titel: "Wie funktioniert er?", ueberschrift: "Wie funktioniert ein ETF-Sparplan?", inhalt: <WieText /> },
          { id: "halal-etfs-als-sparplan", titel: "Halal-ETFs als Sparplan", ueberschrift: "Welche Halal-ETFs gibt es als Sparplan?", inhalt: <HalalEtfsText /> },
          { id: "sukuk-und-gold-sparplan", titel: "Sukuk und Gold", ueberschrift: "Sparplan auf Sukuk und Gold", inhalt: <SukukGoldText /> },
          { id: "sparplan-kosten", titel: "Kosten", ueberschrift: "Kosten eines ETF-Sparplans", inhalt: <KostenText /> },
          { id: "fuer-wen-sparplan", titel: "Für wen passt er?", ueberschrift: "Für wen passt ein ETF-Sparplan?", inhalt: <FuerWenText /> },
          { id: "welches-sparplan-depot", titel: "Welches Depot passt?", ueberschrift: "Welches Sparplan-Depot passt zu dir?", inhalt: <WasPasstText /> },
          { id: "sparplan-einrichten", titel: "Sparplan einrichten", ueberschrift: "Sparplan einrichten in fünf Schritten", inhalt: <EinrichtenText /> },
          { id: "sparplan-aendern", titel: "Ändern, pausieren, kündigen", ueberschrift: "Sparplan ändern, pausieren, kündigen", inhalt: <AendernText /> },
        ]}
        kriterienTitel="So vergleichen wir die Sparplan-Depots"
        kriterien={SPARPLAN_KRITERIEN}
        faq={SPARPLAN_FAQ}
        nummerEins={SPARPLAN_SIEGER}
        auszeichnung="Bestes Sparplan-Depot"
      />
    }
    weiterlesen={[
      // SEO106 (Linkplan): Zielwort im Linktext, dazu der Renditerechner (Satz wie in /dokumente).
      { to: "/vergleich/depot", name: "Halal Depot Vergleich", text: "Alle Depots im Vergleich." },
      /* SEO107 (05-system.md Regel 26): die wichtigsten Beiträge des Bündels „Depot“, Name und Satz aus dem Beitragsregister (Linktext = Titel der Zielseite). */
      ...registerKarten("/blog/halal-etf", "/blog/halal-investieren"),
      /* SEO117 Runde 8 (interne Links): schwach verlinkte Beiträge zum Sparplan (Depot eröffnen, Kinderdepot, Goldsparplan), Name und Satz aus dem Register. */
      ...registerKarten("/blog/depot-eroeffnen", "/blog/kinderdepot", "/blog/goldsparplan"),
      { to: "/halal-anlagen", name: "Halal-Anlagen-Datenbank", text: "Jede Anlage mit ISIN, Kosten und dem Nachweis der Prüfstelle." },
      { to: "/renditerechner", name: "Renditerechner", text: "So wächst dein Vermögen mit Aktien, Sukuk, Gold und Silber." },
    ]}
    schluss="Diese Seite ist keine Anlageberatung und keine Anlageempfehlung. Investitionen in Wertpapiere sind mit Risiken verbunden, bis hin zum Totalverlust."
  />
);
