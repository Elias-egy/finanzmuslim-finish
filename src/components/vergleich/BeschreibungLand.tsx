import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { BeschreibungsBlock, type BeschreibungsAbschnitt } from "./BeschreibungsBlock";
import { RH3, RHinweis, RListe, RTabelle, RText } from "./VergleichsRatgeber";
import { landFreigegeben, landSchluessel, landVergleich, type LandSchluessel, type LandVergleich } from "@/data/land/kern";
import { anzahlOhneZinsen, type RohAnbieter } from "@/data/vergleichHelfer";
import { landPfad, type Land } from "@/lib/land";
import { reihenfolgeAntwort, UNABHAENGIG_SATZ } from "@/data/reihenfolgeText";
import { DERIVATE, KAUF_FINANZEN, KAUF_GESCHAEFT, KREDIT_MARGIN, ZINS_RIBA, ZINS_SPENDEN } from "@/data/halalDepotSaetze";

/**
 * Beschreibungsblock unter den Länderversionen der Vergleiche (SEO93, h10, 01.12.2026).
 *
 * Elias, 01.12.2026 (Vault raw/2026-12-01-elias-vg19-01-autor-bild-reihenfolge-weg-at-depot-leer.md): „Österreich Depot-Vergleich. Warum ist es
 * so leer?“ und zum Block „guck auch nochmal den Blogbeitrag darunter von Finanzfluss an. Was ist ein Depot? Sowas.“ Zur Steuer: „Und die Steuer
 * einmal im Jahr selbst angeben, das bitte nicht da rein … Steuern kommt dann als Unterinfo oder so“. Darum steht die Steuer hier als eigener
 * Abschnitt nach den Kosten, nie im Kasten der Nummer 1.
 *
 * Vorbild: Finanzfluss /vergleich/depot und /vergleich/girokonto (H2-Listen in ~/.claude/handoffs/seo93-setup/h7-vergleiche-finanzfluss.md,
 * Abschnitt 1). Rahmen: `BeschreibungsBlock` (Inhaltsverzeichnis, H2, Fragen aufklappbar und ausgeklappt im Quelltext).
 *
 * Regeln:
 * - Jede Zahl über Anbieter kommt aus der Länderliste (`landVergleich`), nie von Hand. Wechselt die Liste (Sitzung VG19), wechselt der Text mit.
 * - Gesetzliche Zahlen (KESt, Einlagensicherung, Anlegerentschädigung, Fristen) stehen unten als Konstanten mit Quelle.
 * - Halal-Aussagen nur wortgleich oder fast wortgleich aus vorhandenen Seiten (DepotRatgeber, GiroRatgeber, VergleichKrypto,
 *   VergleichEdelmetalle, VergleichAbgeleitet) oder dem Regelbuch (wörter-und-ton, vergleiche-und-rangfolge). Kein eigenes Urteil.
 * - Keine Links zu Anbietern, kein Kasten der Nummer 1 (keine neue Werbung). Links nur auf andere fertige Vergleiche desselben Landes;
 *   kein Weg zu deutschen Blog- oder Methodik-Seiten (DACH1 Prüfung 2, S-7).
 * - Schweiz: Nur das Privatkonto soll öffentlich werden, die Liste ist im Code noch Entwurf mit vielen offenen Werten. Kein Block, bis sie fertig ist.
 */

/* ------------------------------------------------------------------ Quellen (gesetzliche Zahlen und Regeln in Österreich) */

// Quelle: https://www.bmf.gv.at/themen/steuern/sparen-veranlagen/information-zu-einkuenften-aus-kapitalvermoegen.html, gelesen 01.12.2026:
// Kapitalvermögen umfasst „Dividenden“, „realisierte Wertsteigerungen“ und „Kryptowährungen“. Ist eine „inländische, depotführende oder auszahlende
// Stelle“ oder ein „inländischer Kryptodienstleister (verpflichtend ab 2024)“ eingebunden, behält sie die KESt ein und führt sie ans Finanzamt ab,
// „besonderen Steuersatz von 27,5 Prozent (für sonstige Kapitaleinkünfte)“. Ohne inländische Stelle sind die Einkünfte „in die Steuererklärung
// aufzunehmen (Veranlagung)“, besteuert „isoliert vom übrigen Einkommen“ mit demselben Satz.
const KEST = "27,5 %";

// Quelle: https://www.bmf.gv.at/themen/steuern/fuer-unternehmen/einkommensteuer/einkommensteuererklaerungspflicht.html, gelesen 01.12.2026:
// Erklärungspflicht, „wenn Einkünfte aus Kapitalvermögen bezogen worden sind, die dem besonderen Steuersatz von 27,5 Prozent, aber nicht der
// Kapitalertragsteuer (KESt) unterliegen (insbesondere ausländische Kapitaleinkünfte)“; „Da die Kapitalerträge mit dem KESt-Abzug im Regelfall
// endbesteuert sind, brauchen derartige endbesteuerte Kapitalerträge in eine Einkommensteuererklärung nicht einbezogen werden.“; Frist „bei
// elektronischer Übermittlung über FinanzOnline bis 30. Juni des Folgejahres“.
const FRIST_FINANZONLINE = "30. Juni";

// Quelle: https://formulare.bmf.gv.at/service/formulare/inter-Steuern/pdfs/2024/E1kv.pdf, gelesen 01.12.2026: „Beilage zur Einkommensteuererklärung
// E 1 für Einkünfte aus Kapitalvermögen“, Abschnitt 1.3.4 „Einkünfte aus Investmentfonds“ mit den Zeilen „Ausschüttungen 27,5%“ und
// „Ausschüttungsgleiche Erträge 27,5%“, je inländisch und ausländisch.
const BEILAGE = "E 1kv";

// Quelle: https://www.einlagensicherung.at/de/prot-deposits.php, gelesen 01.12.2026: Guthaben „bis zu € 100.000 pro Person gesichert“; „Die ESA
// zahlt die gedeckten Einlagen grundsätzlich innerhalb der gesetzlichen Frist von 7 Arbeitstagen aus. Ein formeller Antrag Ihrerseits ist nicht
// erforderlich“; Filiale einer Bank aus einem EU-Staat: „von der Sicherungseinrichtung im Sitzstaat des Kreditinstitutes gesichert“; „Innerhalb des
// Euroraums ist Ihr Geld immer bis zu einem Betrag von € 100.000 pro Person und Bank geschützt.“; „Guthaben auf einem zu Ihrem Depotkonto gehörigen
// Verrechnungskonto fallen unter die Einlagensicherung“; Wertpapiere „bleiben aber Ihr Eigentum“.
const EINLAGEN = "100.000 €";
const AUSZAHLUNG_ARBEITSTAGE = 7;

// Quelle: https://www.einlagensicherung.at/de/prot-invest.php, gelesen 01.12.2026: Wertpapiere auf dem Depot „werden von der Bank lediglich verwahrt.
// Sie stehen im Eigentum des Kunden“; kann die Bank sie „nicht weisungsgemäß auf ein anderes Depot übertragen oder ausfolgen“, sichert die ESA die
// Ansprüche „mit bis zu € 20.000“.
const ANLEGERENTSCHAEDIGUNG = "20.000 €";

// Quelle: https://www.bmf.gv.at/themen/steuern/sparen-veranlagen/substanzgewinne-bzw-einkuenfte-aus-realisierten-wertsteigerungen.html, gelesen
// 01.12.2026: Depotübertrag „als fiktive Veräußerung gewertet“; von einer inländischen Bank ohne Information „muss die inländische depotführende
// Stelle (Bank) einen KESt-Abzug vornehmen“, vermeidbar, wenn „die übertragende Bank zur Datenübermittlung an übernehmende Bank oder das Finanzamt
// beauftragt wird“; „Bei einer Übertragung von einem ausländischen Depot auf ein anderes ausländisches Depot muss der Depotinhaber selbst dem
// Finanzamt die Übertragung innerhalb eines Monats anzeigen.“; vom ausländischen auf ein inländisches Depot gilt das „für Übertragungen ab dem
// 1. Juli 2026“ ebenso.
const UEBERTRAG_SELBST_AB = "1. Juli 2026";

// Quelle: https://www.ris.bka.gv.at/NormDokument.wxe?Abfrage=Bundesnormen&Gesetzesnummer=20009550&Paragraf=14 (Verbraucherzahlungskontogesetz
// § 14), gelesen 01.12.2026: Kontowechsel-Service für einen Verbraucher, „der bei einem in Österreich ansässigen Zahlungsdienstleister ein
// Zahlungskonto eröffnet“. § 16 Abs. 1 und 2 (…&Paragraf=16): der empfangende Zahlungsdienstleister leitet den Wechsel ein, die Ermächtigung „ist
// vom Verbraucher schriftlich zu erteilen“; § 16 Abs. 4 Z 2: Überweisungen, Daueraufträge und Lastschriftmandate werden bestimmt. § 20 Abs. 2
// (…&Paragraf=20): Informationen übermitteln, „ohne von diesem oder vom Verbraucher ein Entgelt dafür zu verlangen“; § 20 Abs. 3: Entgelt für die
// Kündigung nur, wenn „der Rahmenvertrag für die Dauer von nicht mehr als zwölf Monaten abgeschlossen wurde“ (und weitere Bedingungen).
const KUENDIGUNG_MONATE = 12;

/* Beleg „Zinsen sind Riba“ wie in GiroRatgeber.tsx (SEO86 MUSS 8): ~/hourani/positionen/bankkonten.md, Sheikh Ibrahim Hourani, ilmCast Ep. 13,
   00:10:23 und 00:12:36. Der Satz steht dort wortgleich. */
const RIBA_SATZ = "Manche Banken zahlen Zinsen auf das Guthaben, und Zinsen sind Riba.";

/* ------------------------------------------------------------------ Helfer */

type Frage = { frage: string; antwort: string; weiter?: { to: string; text: string } };

/* SEO117 (M4): „Wie entsteht die Reihenfolge?“ auf den Österreich-Seiten, Link auf die Methodik. Sitz und Handelsplatz wortnah zu `VergleichMethodik.tsx`. */
const AT_RECHNUNG_SATZ =
  "Für Österreich zählt beim Sitz eine depotführende Bank in Deutschland oder Österreich, und bei den Handelsplätzen reicht ein Handelsplatz im Inland, weil es dort nur die Wiener Börse gibt. Gezählt werden nur Anlagen, die in Österreich zugelassen sind.";
const METHODIK_WEITER = { to: "/vergleiche/methodik", text: "So bewerten wir" };
const reihenfolgeFrageAt = (antwort: string): Frage => ({ frage: "Wie entsteht die Reihenfolge?", antwort, weiter: METHODIK_WEITER });
type Block = {
  abschnitte: BeschreibungsAbschnitt[];
  kriterienTitel: string;
  kriterien: Array<{ titel: string; text: ReactNode }>;
  faq: Frage[];
};

/** „A“, „A und B“, „A, B und C“. Namen aus der Liste, keine Aufzählung zur Wirkung. */
const reihe = (namen: string[]): string =>
  namen.length <= 1 ? (namen[0] ?? "") : `${namen.slice(0, -1).join(", ")} und ${namen[namen.length - 1]}`;

const namenVon = (anbieter: RohAnbieter[]): string[] => [...new Set(anbieter.map((a) => a.name))];

/** Erster Euro-Betrag eines Textes („1€ bis 7.500€“ wird 1, „25 € bis unbegrenzt“ wird 25), sonst null. */
const ersterEuro = (wert: unknown): number | null => {
  const m = String(wert ?? "").match(/(\d{1,3}(?:\.\d{3})*(?:,\d+)?)\s?€/);
  return m ? Number(m[1].replace(/\./g, "").replace(",", ".")) : null;
};

const euro = (zahl: number): string => `${String(zahl).replace(".", ",")} €`;

/** Wert für eine Tabellenzelle: „0€“ wird „0 €“, leer wird ein Strich wie in den deutschen Tabellen. */
const zelle = (wert: unknown): string => {
  if (wert === true) return "Ja";
  if (wert === false) return "Nein";
  if (wert === null || wert === undefined || wert === "") return "–";
  return String(wert).replace(/(\d)€/g, "$1 €");
};

/** Zählt eine Halal-Zeile („1 von 1“, „2 von 3“), aber nicht „0 von …“ und nicht leer. */
const hat = (a: RohAnbieter, key: string): boolean => {
  const w = a.werte[key];
  return typeof w === "string" && w !== "" && !/^0 von/.test(w);
};

const nullEuro = (wert: unknown): boolean => /^0\s?€$/.test(String(wert ?? "").trim());
const nullEuroVorn = (wert: unknown): boolean => /^0\s?€/.test(String(wert ?? "").trim());

/** „Alle 5“, „3 der 5“. */
const vonAllen = (teil: number, ganz: number, wort: string): string =>
  teil === ganz ? `Alle ${ganz} ${wort}` : `${teil} der ${ganz} ${wort}`;

/** „allen 5 Depots“, „3 der 5 Depots“, nach „bei“. */
const beiAllen = (teil: number, ganz: number, wort: string): string =>
  teil === ganz ? `allen ${ganz} ${wort}` : `${teil} der ${ganz} ${wort}`;

/** Ein anderer Vergleich desselben Landes, nur wenn er fertig ist. Sonst nur der Text. */
const LandVergleichLink = ({ land, pfad, children }: { land: Land; pfad: string; children: ReactNode }) =>
  landFreigegeben(land, pfad) ? (
    <Link to={landPfad(pfad, land)} className="font-semibold text-primary hover:underline">
      {children}
    </Link>
  ) : (
    <>{children}</>
  );

/* ------------------------------------------------------------------ Bausteine, die mehrere Depot-Vergleiche teilen */

const steuereinfachVon = (anbieter: RohAnbieter[]) => anbieter.filter((a) => a.werte.kapest === true);
const nichtSteuereinfachVon = (anbieter: RohAnbieter[]) => anbieter.filter((a) => a.werte.kapest === false);

/** Steuern als Unterinfo (Elias VG19-01): was steuereinfach heißt und was „die Steuer einmal im Jahr selbst angeben“ heißt. */
const SteuernDepot = ({
  anbieter,
  wort,
  schluss,
  ueberschriftEinfach = "Steuereinfaches Depot",
}: {
  anbieter: RohAnbieter[];
  wort: string;
  schluss?: string;
  /** H3 über dem Absatz „Steuereinfach heißt …“; Depot Österreich: „Steuereinfacher Broker: was heißt das?“ (VG22, SEO99, vg22/seo-vergleiche.md 4.3). */
  ueberschriftEinfach?: string;
}) => {
  const einfach = namenVon(steuereinfachVon(anbieter));
  const selbst = namenVon(nichtSteuereinfachVon(anbieter));
  return (
    <>
      <RText>
        In Österreich zahlst du auf Erträge aus Wertpapieren Kapitalertragsteuer, kurz KESt. Für Dividenden und Kursgewinne sind das {KEST}.
      </RText>
      <RH3>{ueberschriftEinfach}</RH3>
      <RText>
        Steuereinfach heißt: Der Broker zieht die KESt für dich ab und zahlt sie ans Finanzamt. Damit ist die Steuer erledigt. Diese Erträge
        musst du nicht in deine Steuererklärung eintragen.
      </RText>
      {einfach.length > 0 && (
        <RText>
          Steuereinfach {einfach.length === 1 ? "ist" : "sind"} in diesem Vergleich {reihe(einfach)}.
        </RText>
      )}
      <RH3>Nicht steuereinfach: Steuer einmal im Jahr selbst angeben</RH3>
      <RText>
        Ist dein Depot nicht steuereinfach, zieht niemand die KESt für dich ab. Dann gibst du deine Erträge einmal im Jahr selbst in deiner
        Steuererklärung an.
      </RText>
      <RText>Der Satz bleibt gleich. Auch dann zahlst du {KEST}, getrennt von deinem übrigen Einkommen. Du hast nur die Arbeit.</RText>
      <RText>
        Die Erträge trägst du in der Beilage {BEILAGE} ein. Bei ETFs gibt es dort eigene Zeilen für Ausschüttungen und für
        ausschüttungsgleiche Erträge. Das sind Erträge, die der Fonds behält und wieder anlegt.
      </RText>
      <RText>Über FinanzOnline hast du dafür bis {FRIST_FINANZONLINE} des Folgejahres Zeit.</RText>
      {selbst.length > 0 && (
        <RText>
          Nicht steuereinfach {selbst.length === 1 ? "ist" : "sind"} in diesem Vergleich {reihe(selbst)}. Schlechter{" "}
          {selbst.length === 1 ? "ist es" : "sind sie"} dadurch nicht. Du rechnest bei {selbst.length === 1 ? "diesem" : "diesen"} {wort}{" "}
          nur einmal im Jahr selbst.
        </RText>
      )}
      <RText>{schluss ?? "Das ist keine Steuerberatung. Bei Fragen zu deinem Fall hilft dir ein Steuerberater."}</RText>
    </>
  );
};

/** Wie sicher Wertpapiere und Verrechnungskonto in Österreich sind (Einlagensicherung AUSTRIA). */
const SicherDepot = ({ was }: { was: string }) => (
  <>
    <RText>
      Deine {was} gehören dir, nicht dem Broker. Die Bank verwahrt sie nur für dich. Geht sie pleite, lässt du deine Wertpapiere auf ein
      Depot bei einer anderen Bank übertragen.
    </RText>
    <RText>
      Kann die Bank deine Wertpapiere nicht herausgeben, springt die Anlegerentschädigung ein. Sie sichert bis zu {ANLEGERENTSCHAEDIGUNG}{" "}
      pro Person.
    </RText>
    <RText>Das Geld auf deinem Verrechnungskonto gehört zur Einlagensicherung. Es ist bis {EINLAGEN} pro Person und Bank geschützt.</RText>
    <RText>
      Ist dein Broker die Filiale einer Bank aus einem anderen EU-Land, gilt die Einlagensicherung ihres Heimatlandes. Im Euroraum sind das
      immer bis zu {EINLAGEN} pro Person und Bank.
    </RText>
    <RText>Fallen die Kurse, schützt dich das nicht: Der Wert deiner Anlagen kann schwanken.</RText>
  </>
);

/** Depotübertrag in Österreich: steuerlich wie ein Verkauf, wenn er nicht gemeldet wird (BMF). */
const WechselnDepot = () => (
  <>
    <RText>Du musst nichts verkaufen, um den Broker zu wechseln. Deine Anlagen ziehen mit einem Depotübertrag um.</RText>
    <RListe
      punkte={[
        {
          titel: "Neues Depot zuerst",
          text: "Eröffne das neue Depot, bevor du das alte kündigst.",
        },
        {
          titel: "Übertrag beauftragen",
          text: "Fülle beim neuen Broker den Auftrag für den Depotübertrag aus.",
        },
        {
          titel: "Altes Depot kündigen",
          text: "Kündige erst, wenn alle Anlagen im neuen Depot angekommen sind.",
        },
      ]}
    />
    <RH3>Den Übertrag dem Finanzamt melden</RH3>
    <RText>
      In Österreich zählt ein Depotübertrag zu einer anderen Bank steuerlich wie ein Verkauf. Das vermeidest du, wenn der Übertrag gemeldet
      wird.
    </RText>
    <RText>
      Liegt dein altes Depot bei einer Bank in Österreich, beauftragst du sie, die Daten weiterzugeben. Tust du das nicht, muss sie KESt
      abziehen.
    </RText>
    <RText>
      Ziehst du von einem ausländischen Depot zu einem anderen ausländischen Depot um, meldest du den Übertrag selbst beim Finanzamt. Dafür
      hast du einen Monat Zeit. Seit {UEBERTRAG_SELBST_AB} gilt das auch, wenn du von einem ausländischen Depot zu einer Bank in Österreich
      wechselst.
    </RText>
    <RText>
      Frag vorher deinen alten Broker, ob der Übertrag etwas kostet. Verkaufst du stattdessen alles, zahlst du auf deinen Gewinn KESt.
    </RText>
  </>
);

const DepotEroeffnen = ({ extra }: { extra?: { titel: string; text: string } }) => (
  <>
    <RListe
      punkte={[
        {
          titel: "Schritt 1",
          text: "Wähle das Depot im Vergleich oben und tippe auf den Knopf zum Anbieter.",
        },
        {
          titel: "Schritt 2",
          text: "Fülle den Antrag aus und bestätige deinen Ausweis per Video oder online.",
        },
        {
          titel: "Schritt 3",
          text: "Lehne Zinsen und Kredit ab, wo der Broker sie anbietet.",
        },
        {
          titel: "Schritt 4",
          text: "Überweise Geld auf dein Verrechnungskonto und richte deinen Sparplan ein.",
        },
        ...(extra ? [extra] : []),
      ]}
    />
    <RText>
      Ist dein Depot nicht steuereinfach, hebe dir die Abrechnungen deines Brokers auf. Du brauchst die Zahlen für deine Steuererklärung.
    </RText>
  </>
);

const kostenTabelle = (anbieter: RohAnbieter[], stand: string | null, mit: "sparplan" | "gold") => (
  <RTabelle
    unterschrift={`Kosten der Depots für Österreich${stand ? `, Stand ${stand}` : ""}`}
    kopf={
      mit === "sparplan"
        ? ["Depot", "Depotgebühr", "Order", "ETF-Sparplan", "Steuereinfach"]
        : ["Depot", "Depotgebühr", "Order", "Steuereinfach"]
    }
    zeilen={anbieter.map((a) =>
      mit === "sparplan"
        ? [a.name, zelle(a.werte.depotgebuehr), zelle(a.werte.orderkosten), zelle(a.werte.etfSparplanKosten), zelle(a.werte.kapest)]
        : [a.name, zelle(a.werte.depotgebuehr), zelle(a.werte.orderkosten), zelle(a.werte.kapest)],
    )}
  />
);

/** Kleinste Sparrate einer Liste und wer sie anbietet. */
const kleinsteRate = (anbieter: RohAnbieter[]) => {
  const raten = anbieter
    .map((a) => ({ a, v: ersterEuro(a.werte.sparrate) }))
    .filter((x): x is { a: RohAnbieter; v: number } => x.v !== null);
  if (!raten.length) return null;
  const min = Math.min(...raten.map((x) => x.v));
  return {
    betrag: min,
    namen: namenVon(raten.filter((x) => x.v === min).map((x) => x.a)),
  };
};

/* ------------------------------------------------------------------ Österreich: Depot */

/** Die drei Broker, nach denen in Österreich am meisten gesucht wird (Semrush AT, 08.12.2026), in der Reihenfolge der Frage. */
const BEKANNTE_AT = ["Trade Republic", "flatex", "Scalable Capital"] as const;

const depotAt = (liste: LandVergleich, land: Land): Block => {
  const a = liste.anbieter;
  const n = a.length;
  const oz = anzahlOhneZinsen(a);
  const etf = a.filter((x) => hat(x, "halalEtfsFonds")).length;
  const sukuk = a.filter((x) => hat(x, "halalSukuk")).length;
  const gold = a.filter((x) => hat(x, "halalEdelmetalle")).length;
  const ohneGebuehr = a.filter((x) => nullEuro(x.werte.depotgebuehr)).length;
  const rate = kleinsteRate(a);
  const mitRate = a.filter((x) => ersterEuro(x.werte.sparrate) !== null).length;
  const einfach = namenVon(steuereinfachVon(a));
  const sparplanGratis = namenVon(a.filter((x) => nullEuro(x.werte.etfSparplanKosten)));
  const alleDrei = namenVon(a.filter((x) => hat(x, "halalEtfsFonds") && hat(x, "halalSukuk") && hat(x, "halalEdelmetalle")));
  /* SEO117 Runde 8: „trade republic österreich“ 6.600, „flatex österreich“ 1.000, „scalable capital österreich“ 720 (Semrush AT, sichtbarkeit-landkarte 1d).
     Die Frage steht nur, wenn alle drei in der Liste stehen und ohne Zinsen nutzbar sind. Belege in oesterreich.ts (zinsfreiAbStart): flatex „Guthabenzins 0,00 % p.a.“
     (Niederlassung Österreich), Scalable „Verrechnungskonten: 0,00 % p.a.“ (Zweigniederlassung Österreich), Trade Republic „Aktiviere die Zinsfunktion in der App“ und
     „Ja, du kannst die Zinsen in der App deaktivieren“ (Branch Austria). Zins nur nach eigener Aktivierung ist kein Minuspunkt (Regelbuch vergleiche-und-rangfolge, 30.11.). */
  const bekannte = a.filter((x) => (BEKANNTE_AT as readonly string[]).includes(x.name) && x.werte.zinsfreiAbStart === "gut");
  const bekannteEinfach = namenVon(steuereinfachVon(bekannte));

  const abschnitte: BeschreibungsAbschnitt[] = [
    {
      id: "was-ist-ein-depot",
      titel: "Was ist ein Depot?",
      inhalt: (
        <>
          <RText>
            Ein Depot ist wie ein Schließfach für deine Wertpapiere. Darin liegen deine ETFs und Aktien, die du über die Börse kaufst.
          </RText>
          <RText>
            Zum Depot gehört ein Verrechnungskonto. Dorthin überweist du dein Geld, und von dort bezahlt der Broker deine Käufe. Verkaufst
            du etwas, landet das Geld wieder dort.
          </RText>
          <RHinweis titel="Depot und Broker meinen hier dasselbe">
            Der Broker führt deine Käufe aus, im Depot liegen deine Anlagen. Fast alle Online-Broker bieten beides an, darum vergleichen wir
            sie zusammen.
          </RHinweis>
          <RText>
            Ein ETF ist wie ein Korb mit vielen Aktien. Mit einem einzigen Kauf bist du an vielen Firmen beteiligt. Ein Halal-ETF ist so ein
            Korb, der zertifiziert ist.
          </RText>
          <RText>
            {/* SEO117 Runde 8: „broker vergleich österreich“ 590 (KD 28, Semrush AT, sichtbarkeit-landkarte 1d) im bestehenden Satz. */}
            In diesem Broker-Vergleich stehen {n} Depots, die du mit Wohnsitz in Österreich eröffnen kannst.{" "}
            {oz === n ? `Alle ${n} kannst du ohne Zinsen nutzen.` : `${oz} davon kannst du ohne Zinsen nutzen.`}
          </RText>
          <RText>
            Am einfachsten legst du mit einem Sparplan an. Dann kauft dein Depot jeden Monat automatisch für einen festen Betrag, zum
            Beispiel 100 €.
            {rate ? ` Bei ${reihe(rate.namen)} startest du schon ab ${euro(rate.betrag)} im Monat.` : ""}
            {/* SEO117 Runde 9 (Semrush AT: „sparpläne angeboten“): nur wenn jede Zeile eine Sparrate nennt. */}
            {mitRate === n ? ` Sparpläne werden bei allen ${n} Brokern hier angeboten.` : ""}
          </RText>
          <RText>
            Welche Depots den Sparplan kostenlos ausführen, steht im{" "}
            <LandVergleichLink land={land} pfad="/vergleich/etf-sparplan">
              ETF-Sparplan-Vergleich für Österreich
            </LandVergleichLink>
            .
          </RText>
        </>
      ),
    },
    {
      id: "worauf-achten",
      titel: "Worauf achten Muslime?",
      ueberschrift: "Worauf achtest du als Muslim beim Depot?",
      inhalt: (
        <>
          {/* Regelbuch woerter-und-ton, Gilt: „es ist egal, welche Aktien du wählst, wenn dein Broker nicht Halal ist, bringt es nichts.“ (27.10.)
              und „Die bekanntesten sind nicht die besten für Muslime“ (28.10.). „Ein Broker ist nicht von sich aus halal.“ wortgleich aus depotFragen. */}
          <RText>
            Ein Broker ist nicht von sich aus halal. Auch die besten Halal-Aktien bringen dir nichts, wenn dein Broker nicht halal ist.
          </RText>
          {/* SEO96, Elias VG19-04 zu Österreich: „Jetzt nur noch das mit Halal und so, ne?“ Halal-Teil stärker, Sätze mit Beleg aus
              src/data/halalDepotSaetze.ts (dieselben wie unter dem deutschen Depot-Vergleich). */}
          <RText>
            Die bekanntesten Broker sind nicht die besten für Muslime. Bevor es um Kosten geht, prüfst du vier Dinge: wo dein Geld liegt,
            was du kaufst, ob du Kredit nimmst und welche Produkte du meidest.
          </RText>
          <RH3>Liegt dein Geld ohne Zinsen?</RH3>
          <RText>
            {ZINS_RIBA} {ZINS_SPENDEN}
          </RText>
          <RText>
            Darum schauen wir zuerst auf dein Verrechnungskonto. {vonAllen(oz, n, "Depots")} kannst du hier ohne Zinsen nutzen.
          </RText>
          {/* Regelbuch vergleiche-und-rangfolge, Gilt (30.11.): Zins nur nach Aktivierung ist „top, kein Minuspunkt“. */}
          <RText>
            Zahlt ein Broker Zinsen nur, wenn du sie selbst einschaltest, ist das bei uns kein Minuspunkt. Du schaltest sie einfach nicht
            ein.
          </RText>
          <RH3>Kannst du dort Halal-Anlagen kaufen?</RH3>
          {/* Zählung nach oesterreich.ts (Prüfung 2, 23.11.2026): nur Papiere, deren Herausgeber die Zulassung in Österreich nennt. */}
          <RText>
            Nicht jeder Halal-ETF darf in Österreich verkauft werden. Wir zählen nur Anlagen, bei denen der Herausgeber Österreich als
            zugelassenes Land nennt.
          </RText>
          <RText>
            Halal-ETFs kaufst du bei {beiAllen(etf, n, "Depots")}. Einen Sukuk-ETF bekommst du bei{" "}
            {sukuk === n ? `allen ${n}` : `${sukuk} von ${n}`}.{gold > 0 ? ` Bei ${gold} kannst du im selben Depot auch Gold kaufen.` : ""}
          </RText>
          {gold > 0 && (
            <RText>
              Wo du Gold halal im Depot kaufst, zeigt der{" "}
              <LandVergleichLink land={land} pfad="/vergleich/edelmetalle">
                Gold-Vergleich für Österreich
              </LandVergleichLink>
              .
            </RText>
          )}
          <RH3>Was kaufst du im Depot?</RH3>
          <RText>{KAUF_GESCHAEFT}</RText>
          <RText>{KAUF_FINANZEN}</RText>
          <RText>
            Am einfachsten ist ein Halal-ETF. Dort hat ein Scharia-Gremium die Firmen schon geprüft, du kaufst mit einem Klick viele auf
            einmal.
          </RText>
          <RH3>Kein Kredit vom Broker</RH3>
          <RText>{KREDIT_MARGIN} Lehne Zinsen und Kredit ab, wo der Broker sie anbietet.</RText>
          <RH3>Finger weg von Optionen und Futures</RH3>
          <RText>{DERIVATE}</RText>
        </>
      ),
    },
    {
      id: "welches-depot-passt",
      titel: "Welcher Broker passt?",
      ueberschrift: "Welcher Broker passt zu dir?",
      inhalt: (
        <>
          {/* Regelbuch vergleiche-und-rangfolge, Gilt (07.11.): „Und es gibt halt entweder will einer einen simplen Broker haben.“ Zwei Typen Leser:
              ein einfacher Broker oder der Broker mit den meisten Anlagen, beides zeigen. */}
          <RText>
            Die meisten wollen eins von zwei Dingen. Ein einfaches Depot, in dem jeden Monat ein Sparplan läuft. Oder ein Depot, in dem sie
            möglichst viele Halal-Anlagen an einem Ort haben.
          </RText>
          <RH3>Du willst einfach jeden Monat sparen</RH3>
          <RText>
            Dann zählen die Kosten für den Sparplan und die kleinste Sparrate.
            {sparplanGratis.length > 0 ? ` Ohne Gebühr läuft der ETF-Sparplan bei ${reihe(sparplanGratis)}.` : ""}
            {rate ? ` Ab ${euro(rate.betrag)} im Monat geht es bei ${reihe(rate.namen)} los.` : ""}
          </RText>
          <RH3>Du willst alle Halal-Anlagen in einem Depot</RH3>
          <RText>
            Dann schau oben in die Halal-Zeilen des Vergleichs.
            {alleDrei.length > 0
              ? ` Halal-ETFs, Sukuk und Gold zusammen bekommst du in diesem Vergleich bei ${reihe(alleDrei)}.`
              : " Alle drei zusammen führt hier gerade kein Depot."}
          </RText>
          <RH3>Du willst keine Arbeit mit der Steuer</RH3>
          <RText>
            Dann nimm ein steuereinfaches Depot. Der Broker kümmert sich um die KESt.
            {einfach.length > 0 ? ` Steuereinfach ${einfach.length === 1 ? "ist" : "sind"} hier ${reihe(einfach)}.` : ""} Mehr dazu steht
            weiter unten bei den Steuern.
          </RText>
        </>
      ),
    },
    {
      id: "depot-kosten",
      titel: "Kosten",
      ueberschrift: "Welche Kosten hat ein Depot?",
      inhalt: (
        <>
          <RText>
            Neben halal zählen die Kosten. Kleine Gebühren summieren sich über die Jahre. Diese Posten fallen bei einem Depot an:
          </RText>
          <RListe
            punkte={[
              {
                titel: "Depotgebühr",
                text: `Was das Depot selbst kostet. Bei ${beiAllen(ohneGebuehr, n, "Depots")} hier ist sie 0 €.`,
              },
              {
                titel: "Orderkosten",
                text: "Was du für einen Kauf oder Verkauf zahlst. Eine Order ist ein Kauf oder Verkauf.",
              },
              {
                titel: "Sparplan",
                text: "Was eine Ausführung deines Sparplans kostet. Bei manchen Depots ist sie gratis.",
              },
              {
                titel: "Handelsplatz",
                text: "Manche Depots verlangen an der Wiener Börse mehr als an einer deutschen Börse.",
              },
              {
                titel: "Laufende Kosten",
                text: "Die zahlst du an den ETF selbst, egal bei welchem Broker du ihn kaufst.",
              },
            ]}
          />
          <RText>
            Ein Beispiel: Kaufst du jeden Monat für 100 € und zahlst 1 € pro Order, sind das 1 % deines Betrags. Bei einem kostenlosen
            Sparplan zahlst du dafür nichts.
          </RText>
          <RText>So viel zahlst du bei den {n} Depots für Österreich:</RText>
          {kostenTabelle(a, liste.stand, "sparplan")}
        </>
      ),
    },
    {
      id: "steuern-oesterreich",
      titel: "Steuern in Österreich",
      ueberschrift: "Steuern: steuereinfaches und nicht steuereinfaches Depot",
      inhalt: <SteuernDepot anbieter={a} wort="Depots" ueberschriftEinfach="Steuereinfacher Broker: was heißt das?" />,
    },
    {
      id: "depot-sicher",
      titel: "Wie sicher ist dein Depot?",
      inhalt: <SicherDepot was="ETFs und Aktien" />,
    },
    {
      id: "depot-eroeffnen",
      titel: "Depot eröffnen",
      ueberschrift: "So eröffnest du dein Depot",
      inhalt: <DepotEroeffnen />,
    },
    {
      id: "depot-wechseln",
      titel: "Depot wechseln",
      ueberschrift: "Depot wechseln und kündigen",
      inhalt: <WechselnDepot />,
    },
  ];

  const faq: Frage[] = [
    {
      frage: "Welches Depot ist halal in Österreich?",
      antwort: `Ein Broker ist nicht von sich aus halal. Es zählt, ob du das Depot ohne Zinsen nutzen kannst und ob du dort Halal-Anlagen kaufst. Von den ${n} Depots in unserem Vergleich für Österreich kannst du ${oz} ohne Zinsen nutzen.`,
    },
    {
      frage: "Was heißt steuereinfach?",
      antwort: `Der Broker zieht die KESt von ${KEST} für dich ab und zahlt sie ans Finanzamt. Diese Erträge musst du nicht in deine Steuererklärung eintragen.${einfach.length ? ` Steuereinfach ${einfach.length === 1 ? "ist" : "sind"} in unserem Vergleich ${reihe(einfach)}.` : ""}`,
    },
    {
      frage: "Was heißt es, die Steuer einmal im Jahr selbst anzugeben?",
      antwort: `Bei einem Depot, das nicht steuereinfach ist, zieht niemand die KESt ab. Du trägst deine Erträge einmal im Jahr in der Beilage ${BEILAGE} deiner Steuererklärung ein. Der Satz ist derselbe, ${KEST}. Über FinanzOnline hast du bis ${FRIST_FINANZONLINE} des Folgejahres Zeit.`,
    },
    {
      frage: "Wie hoch ist die KESt auf ETFs und Aktien?",
      antwort: `${KEST} auf Dividenden und Kursgewinne. Das gilt beim steuereinfachen und beim nicht steuereinfachen Depot gleich, nur wer die Steuer abführt, ist anders.`,
    },
    {
      frage: "Was passiert mit meinem Depot, wenn der Broker pleitegeht?",
      antwort: `Deine Wertpapiere gehören dir, die Bank verwahrt sie nur. Du lässt sie auf ein Depot bei einer anderen Bank übertragen. Kann die Bank sie nicht herausgeben, sichert die Anlegerentschädigung bis zu ${ANLEGERENTSCHAEDIGUNG}. Das Geld auf dem Verrechnungskonto ist bis ${EINLAGEN} geschützt.`,
    },
    ...(rate
      ? [
          {
            frage: "Wie viel Geld brauche ich zum Start?",
            antwort: `Du brauchst keine große Summe. Bei ${reihe(rate.namen)} startet der ETF-Sparplan schon ab ${euro(rate.betrag)} im Monat. Du kannst klein anfangen.`,
          },
        ]
      : []),
    ...(bekannte.length === BEKANNTE_AT.length
      ? [
          {
            frage: "Gibt es Trade Republic, flatex und Scalable Capital in Österreich?",
            antwort: `Ja, alle drei haben eine Niederlassung in Österreich, und du eröffnest das Depot mit Wohnsitz in Österreich. Ohne Zinsen nutzen kannst du alle drei: Bei flatex und Scalable Capital liegt dein Guthaben ohne Zinsen, bei Trade Republic gibt es Zinsen nur, wenn du die Zinsfunktion in der App selbst einschaltest. Lass sie aus.${bekannteEinfach.length ? ` Steuereinfach ${bekannteEinfach.length === 1 ? "ist" : "sind"} davon ${bekannteEinfach.length === bekannte.length ? "alle drei" : reihe(bekannteEinfach)}.` : ""}`,
          },
        ]
      : []),
    {
      frage: "Gibt es beim Broker ein islamisches Konto?",
      antwort:
        "Ein „islamisches Konto“ oder „swapfreies Konto“ bieten manche Broker für CFDs und Forex an. Darin fällt die Swap-Gebühr weg. Für ein Depot mit Halal ETFs brauchst du es nicht: Dort zählt, ob dein Guthaben ohne Zinsen liegt.",
    },
    {
      frage: "Muss ich einen Depotübertrag dem Finanzamt melden?",
      antwort:
        "Ohne Meldung zählt der Übertrag zu einer anderen Bank wie ein Verkauf. Kommst du von einer Bank in Österreich, gibt sie die Daten weiter, wenn du sie beauftragst. Ziehst du von einem ausländischen Depot um, meldest du den Übertrag selbst innerhalb eines Monats beim Finanzamt.",
    },
    reihenfolgeFrageAt(reihenfolgeAntwort("Depot", { at: true, zusatz: AT_RECHNUNG_SATZ })),
  ];

  return {
    abschnitte,
    kriterienTitel: "So vergleichen wir die Depots",
    kriterien: liste.kriterien ?? [],
    faq,
  };
};

/* ------------------------------------------------------------------ Österreich: Girokonto */

const girokontoAt = (liste: LandVergleich, land: Land): Block => {
  const a = liste.anbieter;
  const n = a.length;
  const oz = anzahlOhneZinsen(a);
  /* VG27-01 (Elias 06.12.2026): Kein Rahmen ab Start gilt bei Grün und Gelb; Grün heißt zusätzlich, dass der Anbieter belegt, dass das Konto nicht ins Minus gehen kann. */
  const ohneRahmen = a.filter((x) => x.werte.keinDispoAbStart === "gut" || x.werte.keinDispoAbStart === "teils").length;
  const keinMinus = a.filter((x) => x.werte.keinDispoAbStart === "gut").length;
  const karte = a.filter((x) => x.werte.karteOhneKredit === "gut").length;
  const gratis = namenVon(a.filter((x) => nullEuro(x.werte.kontofuehrung)));
  const mitBedingung = namenVon(a.filter((x) => nullEuroVorn(x.werte.kontofuehrung) && !nullEuro(x.werte.kontofuehrung)));
  const ohneFiliale = a.filter((x) => x.werte.filialen === false).length;
  const applePay = namenVon(a.filter((x) => x.werte.applePay === true));

  const abschnitte: BeschreibungsAbschnitt[] = [
    {
      id: "was-ist-ein-girokonto",
      titel: "Was ist ein Girokonto?",
      inhalt: (
        <>
          <RText>
            Ein Girokonto ist das Konto für deinen Alltag. Dein Gehalt kommt dort an, Miete und Lastschriften gehen von dort ab.
          </RText>
          <RText>Mit der Karte zahlst du im Geschäft und hebst am Bankomaten Bargeld ab. In Österreich heißt sie oft Bankomatkarte.</RText>
          <RText>
            Für Muslime kommt eine Frage dazu: Liegt dein Geld ohne Zinsen, und wird dir kein Überziehungsrahmen eingeräumt? Genau das
            prüfen wir bei jedem Konto.
          </RText>
          <RText>
            Hier stehen {n} Konten, die du mit Wohnsitz in Österreich eröffnen kannst.{" "}
            {oz === n ? `Alle ${n} kannst du ohne Zinsen nutzen.` : `${oz} davon kannst du ohne Zinsen nutzen.`}
          </RText>
        </>
      ),
    },
    {
      id: "worauf-achten",
      titel: "Worauf achten Muslime?",
      ueberschrift: "Worauf achten Muslime beim Girokonto?",
      inhalt: (
        <>
          <RH3>Konto ohne Zinsen</RH3>
          <RText>
            {RIBA_SATZ} {vonAllen(oz, n, "Konten")} in diesem Vergleich kannst du ohne Zinsen nutzen.
          </RText>
          {/* Wortgleich aus GiroRatgeber.tsx; Regelbuch vergleiche-und-rangfolge, Gilt (30.11.): „Ja, leeres Konto ist okay. Zahl dort nichts ein.“ */}
          <RHinweis titel="Ein Tagesgeld kommt oft dazu: ignoriere es">
            Oft legt die Bank mit dem Girokonto ein Tagesgeld an. Zahle dort nichts ein, dann bleibt dein Konto ohne Zinsen.
          </RHinweis>
          <RH3>Kein Überziehungsrahmen</RH3>
          <RText>Der Überziehungsrahmen ist ein Kredit: Überziehst du dein Konto, zahlst du Zinsen.</RText>
          <RText>
            Bei {beiAllen(ohneRahmen, n, "Konten")} bekommst du ab Start keinen Überziehungsrahmen.
            {ohneRahmen < n ? " Bei den übrigen beantragst du keinen und lehnst ihn ab, wenn die Bank ihn anbietet." : ""}
          </RText>
          <RText>
            Bei {beiAllen(keinMinus, n, "Konten")} belegt die Bank, dass dein Konto gar nicht ins Minus gehen kann. Bei den anderen räumt sie dir
            keinen Rahmen ein, ein ungeplantes Minus ist aber möglich.
          </RText>
          <RH3>Karte ohne Kredit</RH3>
          <RText>
            Auch bei der Karte geht es um Kredit. Wir prüfen, ob die Standardkarte ohne Kreditrahmen und ohne Teilzahlung kommt. Das trifft
            auf {karte === n ? `alle ${n}` : `${karte} der ${n}`} Konten zu.
          </RText>
          <RText>
            Dein Geld willst du danach halal anlegen? Die Depots für Österreich stehen im{" "}
            <LandVergleichLink land={land} pfad="/vergleich/depot">
              Depot-Vergleich für Österreich
            </LandVergleichLink>
            .
          </RText>
        </>
      ),
    },
    {
      id: "girokonto-kosten",
      titel: "Kosten",
      ueberschrift: "Was kostet ein Girokonto in Österreich?",
      inhalt: (
        <>
          {/* Regelbuch woerter-und-ton, Gilt (07.11.): „Halal ist schön und gut, aber die wollen auch niedrige Kosten.“ */}
          <RText>Halal ist schön und gut. Niedrige Kosten willst du trotzdem. Diese Posten zählen beim Girokonto:</RText>
          <RListe
            punkte={[
              { titel: "Kontoführung", text: "Was das Konto im Monat kostet." },
              {
                titel: "Karte",
                text: "Ob die Bankomatkarte oder Debitkarte etwas kostet.",
              },
              {
                titel: "Bargeld abheben",
                text: "Wie oft du am Bankomaten kostenlos abhebst.",
              },
              {
                titel: "Ausland",
                text: "Was Abheben und Zahlen in einer anderen Währung kosten.",
              },
            ]}
          />
          {/* SEO117 Runde 8: „gratis konto österreich“ 720 (Semrush AT) als natürliches Wort im bestehenden Satz, keine eigene Überschrift. */}
          {gratis.length > 0 && <RText>Ein Gratis-Konto ohne jede Bedingung bekommst du bei {reihe(gratis)}: Die Kontoführung kostet dort 0 €.</RText>}
          {mitBedingung.length > 0 && (
            <RText>
              Bei {reihe(mitBedingung)} gilt 0 € nur unter einer Bedingung, etwa einem Geldeingang im Monat. Was genau gilt, steht in der
              Tabelle.
            </RText>
          )}
          <RText>
            Auf Reisen, bei Umrah oder beim Besuch in der Heimat zählt, was Bargeld im Ausland kostet. Das zeigt die letzte Spalte.
          </RText>
          <RTabelle
            unterschrift={`Kosten der Girokonten für Österreich${liste.stand ? `, Stand ${liste.stand}` : ""}`}
            kopf={["Konto", "Kontoführung", "Karte", "Bargeld abheben", "Abheben in Fremdwährung"]}
            zeilen={a.map((x) => [
              `${x.name} ${x.produkt}`,
              zelle(x.werte.kontofuehrung),
              zelle(x.werte.debitkarte),
              zelle(x.werte.abhebungen),
              zelle(x.werte.auslandFremdAbheben),
            ])}
          />
          {ohneFiliale > 0 && (
            <RText>
              {ohneFiliale === n ? `Alle ${n}` : `${ohneFiliale} der ${n}`} Konten haben keine Filiale. Du erledigst alles in der App oder im
              Online-Banking.
            </RText>
          )}
        </>
      ),
    },
    {
      id: "welche-karte",
      titel: "Welche Karte?",
      ueberschrift: "Welche Karte brauchst du?",
      inhalt: (
        <>
          <RText>
            Mit der Bankomatkarte zahlst du im Geschäft und hebst Bargeld ab. Bei den Konten in diesem Vergleich ist das eine Debitkarte.
          </RText>
          {/* Wie GiroRatgeber.tsx („Die Debitkarte von Visa oder Mastercard brauchst du online, im Ausland und für Apple Pay oder Google Pay.“). */}
          <RText>
            Die Debitkarte brauchst du vor allem online und im Ausland. Das Geld geht sofort von deinem Konto ab. Einen Kreditrahmen gibt es
            dabei nicht.
          </RText>
          {applePay.length > 0 && <RText>Apple Pay geht in diesem Vergleich bei {reihe(applePay)}.</RText>}
          <RText>Eine Kreditkarte mit Teilzahlung brauchst du nicht. Bietet dir die Bank eine an, lehnst du sie ab.</RText>
        </>
      ),
    },
    {
      id: "girokonto-sicher",
      titel: "Wie sicher ist dein Konto?",
      inhalt: (
        <>
          <RText>
            Dein Guthaben auf dem Girokonto ist gesetzlich geschützt, bis {EINLAGEN} pro Person und Bank. Geht die Bank pleite, bekommst du
            dein Geld bis zu dieser Summe zurück.
          </RText>
          <RText>
            In Österreich zahlt die Einlagensicherung grundsätzlich innerhalb von {AUSZAHLUNG_ARBEITSTAGE} Arbeitstagen aus. Einen Antrag
            musst du dafür nicht stellen. Du gibst nur das Konto an, auf das das Geld kommen soll.
          </RText>
          <RText>
            Ist deine Bank die Filiale einer Bank aus einem anderen EU-Land, gilt die Einlagensicherung ihres Heimatlandes. Im Euroraum sind
            das immer bis zu {EINLAGEN} pro Person und Bank.
          </RText>
        </>
      ),
    },
    {
      id: "girokonto-eroeffnen",
      titel: "Konto eröffnen",
      ueberschrift: "So eröffnest du dein Girokonto",
      inhalt: (
        <>
          <RListe
            punkte={[
              {
                titel: "Schritt 1",
                text: "Wähle das Konto im Vergleich oben und tippe auf den Knopf zum Anbieter.",
              },
              {
                titel: "Schritt 2",
                text: "Fülle den Antrag mit Name und Adresse aus. Einen Überziehungsrahmen beantragst du nicht.",
              },
              {
                titel: "Schritt 3",
                text: "Bestätige deinen Ausweis, je nach Bank per Video oder online.",
              },
              {
                titel: "Schritt 4",
                text: "Nach ein paar Tagen kommt deine Karte. Ein Tagesgeld, das mitkommt, lässt du leer.",
              },
            ]}
          />
          <RText>
            {/* SEO117 Runde 8: „konto eröffnen“ 880 (Semrush AT) im bestehenden Satz. */}
            Ein Konto eröffnen kannst du mit einem gültigen Ausweis und einer Adresse in Österreich. Halte dein Smartphone bereit, die
            Bestätigung läuft meist über die Kamera.
          </RText>
        </>
      ),
    },
    {
      id: "girokonto-wechseln",
      titel: "Konto wechseln",
      ueberschrift: "Konto wechseln und kündigen",
      inhalt: (
        <>
          <RText>
            Willst du dein Girokonto wechseln, eröffnest du zuerst das neue. Hat die neue Bank ihren Sitz in Österreich, muss sie dir einen
            Kontowechsel-Service anbieten. Du gibst ihr dafür schriftlich den Auftrag.
          </RText>
          <RText>
            Die neue Bank holt dann deine Daueraufträge und Lastschriften von der alten Bank. Für diese Angaben darf die alte Bank nichts
            verlangen.
          </RText>
          <RText>
            Für die Kündigung darf die alte Bank nur ein Entgelt verrechnen, wenn dein Vertrag für höchstens {KUENDIGUNG_MONATE} Monate
            abgeschlossen wurde und das Entgelt vereinbart ist. Bei einem Girokonto ohne feste Laufzeit fällt das weg.
          </RText>
          <RText>
            Hat deine neue Bank ihren Sitz nicht in Österreich und keinen eigenen Wechsel-Service, trägst du Daueraufträge und Lastschriften
            selbst um.
          </RText>
          <RListe
            punkte={[
              {
                titel: "Neues Konto zuerst",
                text: "Eröffne das neue Konto, bevor du das alte kündigst.",
              },
              {
                titel: "Neue Kontonummer weitergeben",
                text: "Gib deinem Arbeitgeber und allen, die bei dir abbuchen, deine neue IBAN.",
              },
              {
                titel: "Altes Konto kündigen",
                text: "Kündige erst, wenn Gehalt und Lastschriften auf dem neuen Konto ankommen.",
              },
            ]}
          />
        </>
      ),
    },
  ];

  const faq: Frage[] = [
    {
      frage: "Welches Girokonto kann ich in Österreich ohne Zinsen nutzen?",
      antwort: `Von den ${n} Konten in unserem Vergleich für Österreich kannst du ${oz} ohne Zinsen nutzen. Kommt ein Tagesgeld mit, zahlst du dort nichts ein.`,
    },
    {
      frage: "Was ist ein Überziehungsrahmen?",
      antwort:
        "Ein Kredit auf deinem Girokonto. Überziehst du dein Konto, zahlst du Zinsen. Beantrage keinen und lehne ihn ab, wenn die Bank ihn anbietet.",
    },
    {
      frage: "Muss ich das Tagesgeld nutzen, das mit dem Konto kommt?",
      antwort: "Nein. Zahle dort nichts ein, dann bleibt dein Konto ohne Zinsen. Ein leeres Tagesgeld macht das Girokonto nicht schlecht.",
    },
    {
      frage: "Wie sicher ist mein Geld auf dem Girokonto?",
      antwort: `Bis ${EINLAGEN} pro Person und Bank ist dein Guthaben gesetzlich geschützt. In Österreich zahlt die Einlagensicherung grundsätzlich innerhalb von ${AUSZAHLUNG_ARBEITSTAGE} Arbeitstagen aus.`,
    },
    {
      frage: "Kostet der Kontowechsel etwas?",
      antwort: `Für die Liste deiner Daueraufträge und Lastschriften darf die alte Bank nichts verlangen. Für die Kündigung darf sie nur ein Entgelt verrechnen, wenn dein Vertrag für höchstens ${KUENDIGUNG_MONATE} Monate abgeschlossen wurde. Bei einem Girokonto ohne feste Laufzeit fällt das weg.`,
    },
    {
      frage: "Kann ich in Österreich ein Konto einer deutschen Bank nutzen?",
      antwort: `Ja. Alle Konten in diesem Vergleich kannst du mit Wohnsitz in Österreich eröffnen. Für Banken aus einem anderen EU-Land gilt die Einlagensicherung ihres Heimatlandes, im Euroraum bis ${EINLAGEN}.`,
    },
    reihenfolgeFrageAt(reihenfolgeAntwort("Konto", { at: true })),
  ];

  return {
    abschnitte,
    kriterienTitel: "So vergleichen wir die Girokonten",
    kriterien: liste.kriterien ?? [],
    faq,
  };
};

/* ------------------------------------------------------------------ Österreich: Krypto */

/* Wortgleich aus VergleichKrypto.tsx (KRITERIEN), weil die Länderliste keine eigenen trägt. Keine Krypto-Werbung (Regelbuch seo-und-blog, Nie). */
const KRYPTO_KRITERIEN = [
  {
    titel: "Ohne Zinsen nutzbar",
    text: "Bleiben Guthaben und Coins ohne Zins, Earn oder Lending, oder lässt sich das abschalten? Geht das nicht, gibt es keine Note.",
  },
  {
    titel: "Echte Coins statt Zertifikat",
    text: "Kaufst du die Münze selbst, oder nur ein Wertpapier auf ihren Kurs? Bei einem ETP oder Zertifikat gehört dir nie ein Coin, sondern eine Forderung gegen den Herausgeber.",
  },
  {
    titel: "Auszahlung auf eigene Wallet",
    text: "Kannst du deine Coins auf eine Wallet übertragen, die nur dir gehört?",
  },
];

/* Aus VergleichKrypto.tsx (ARTEN). Der Satz „Darüber sind sich Gelehrte weitgehend einig.“ fehlt hier: Regelbuch woerter-und-ton, Nie (28.10.):
   „Und dieses Gelehrte so um eins, das kann weg.“ */
const KRYPTO_ARTEN = [
  {
    titel: "Token, die einen verbotenen Zweck finanzieren",
    text: "Gehört der Token zu einer Zins-, Wett- oder Glücksspielplattform, ändert die Technik daran nichts. Du finanzierst das Geschäft, das dahintersteht.",
  },
  {
    titel: "Token, deren Ertrag ein Zinsversprechen ist",
    text: "Wenn dir jemand zusagt, aus hundert Einheiten würden in einem Jahr hundertfünf, ist das ein Zins. Lending, feste Erträge und garantiertes Staking fallen darunter, egal wie sie heißen.",
  },
  {
    titel: "Münzen ohne Zweck",
    text: "Ein Token ohne Projekt und ohne Nutzen. Der Preis hängt allein daran, ob nach dir noch jemand kauft.",
  },
  {
    titel: "Hebel, Futures und CFDs auf Krypto",
    text: "Wer mit geliehenem Geld auf eine Kursrichtung wettet, hat die Diskussion über die Münze längst verlassen. Das ist ein verzinstes Darlehen und eine Wette in einem.",
  },
  {
    titel: "Zertifikate auf den Kurs statt echter Coins",
    text: "ETP, ETN und Zertifikate bilden den Preis nach. Der Coin gehört dir nie, du hast eine Forderung gegen den Herausgeber.",
  },
];

const kryptoAt = (liste: LandVergleich, land: Land): Block => {
  const a = liste.anbieter;
  const n = a.length;
  const echt = a.filter((x) => x.werte.echteCoins === "gut").length;
  const wallet = a.filter((x) => x.werte.eigeneWallet === "gut").length;
  const abStart = a.filter((x) => x.werte.zinsfreiAbStart === "gut").length;
  const abschalten = namenVon(a.filter((x) => x.werte.zinsfreiAbStart === "teils"));
  /* SEO117 Runde 9 (Semrush On Page SEO Checker /at/vergleich/krypto: „eu verordnung“): Zahl aus der Zeile „Regulierung“ der Daten (MiCA-Lizenz je Land). */
  const mica = a.filter((x) => String(x.werte.regulierung ?? "").startsWith("MiCA-Lizenz")).length;
  const minimum = a
    .map((x) => ({ x, v: ersterEuro(x.werte.mindestbetrag) }))
    .filter((y): y is { x: RohAnbieter; v: number } => y.v !== null);
  const minBetrag = minimum.length ? Math.min(...minimum.map((y) => y.v)) : null;
  const mitSparplan = namenVon(a.filter((x) => x.werte.sparplan === true));

  const abschnitte: BeschreibungsAbschnitt[] = [
    {
      id: "was-ist-eine-krypto-boerse",
      titel: "Was ist eine Krypto-Börse?",
      inhalt: (
        <>
          <RText>
            Eine Krypto-Börse ist der Ort, an dem du Bitcoin und andere Coins kaufst. Viele bieten daneben Hebel und Zinsprodukte an.
          </RText>
          {/* Regelbuch woerter-und-ton, Gilt (28.10.): „schwankt am stärksten, deswegen freiwillig und mit Vorsicht.“ */}
          <RText>Krypto schwankt am stärksten. Deswegen freiwillig und mit Vorsicht.</RText>
          <RText>Hier stehen {n} Börsen, die du mit Wohnsitz in Österreich nutzen kannst.</RText>
          {mica > 0 && (
            <RText>
              {mica === n ? (n === 2 ? "Beide" : `Alle ${n}`) : `${mica} der ${n}`} haben eine Zulassung nach MiCA, der EU-Verordnung für Krypto-Anbieter. Damit stehen sie unter der
              Aufsicht einer Behörde in der EU.
            </RText>
          )}
          <RText>
            Halal-ETFs und Gold kaufst du im Depot. Die Depots für Österreich stehen im{" "}
            <LandVergleichLink land={land} pfad="/vergleich/depot">
              Depot-Vergleich für Österreich
            </LandVergleichLink>
            .
          </RText>
        </>
      ),
    },
    {
      id: "worauf-achten",
      titel: "Worauf achten Muslime?",
      ueberschrift: "Worauf achten Muslime bei einer Krypto-Börse?",
      inhalt: (
        <>
          <RText>
            Die Frage ist nicht, wie viele Münzen einer Liste eine Börse führt. Fast alle führen dieselben großen Münzen. Die Frage ist, was
            du dort kaufst.
          </RText>
          <RH3>Echte Coins statt Zertifikat</RH3>
          <RText>
            Kaufst du die Münze selbst, oder nur ein Wertpapier auf ihren Kurs? Echte Coins bekommst du bei{" "}
            {echt === n ? `allen ${n}` : `${echt} der ${n}`} Börsen hier.
          </RText>
          <RH3>Auszahlung auf deine eigene Wallet</RH3>
          <RText>
            Du überträgst deine Coins von der Börse auf eine Wallet, deren Schlüssel nur du hast. Damit gehört dir der Coin tatsächlich. Das
            geht bei {wallet === n ? `allen ${n}` : `${wallet} der ${n}`} Börsen.
          </RText>
          <RH3>Kein Zins und kein Staking ab Start</RH3>
          <RText>
            Wenn dir jemand zusagt, aus hundert Einheiten würden in einem Jahr hundertfünf, ist das ein Zins. Bei{" "}
            {abStart === n ? `allen ${n}` : `${abStart} der ${n}`} Börsen läuft ab Start kein solches Programm.
            {abschalten.length > 0 ? ` Bei ${reihe(abschalten)} musst du es erst abschalten.` : ""}
          </RText>
          <RH3>Welche Arten von Krypto ausfallen</RH3>
          <RText>Ausgeschlossen ist nicht eine bestimmte Anzahl, sondern eine Art.</RText>
          <RListe punkte={KRYPTO_ARTEN} />
        </>
      ),
    },
    {
      id: "krypto-kosten",
      titel: "Kosten",
      ueberschrift: "Was kostet eine Krypto-Börse?",
      inhalt: (
        <>
          <RText>
            Die Spalte Kosten pro 500 € zeigt, was dich ein Kauf über 500 € insgesamt kostet. Dazu kommt eine Gebühr, wenn du Coins auf
            deine eigene Wallet holst.
          </RText>
          {minBetrag !== null && <RText>Anfangen kannst du schon mit {euro(minBetrag)}.</RText>}
          {mitSparplan.length > 0 && (
            <>
              <RH3>Krypto-Sparplan</RH3>
              <RText>
                Bei {mitSparplan.length === n ? `allen ${n} Börsen` : reihe(mitSparplan)} kannst du einen Sparplan einrichten. Dann kauft
                die Börse jeden Monat für einen festen Betrag. Du musst nicht selbst den richtigen Tag suchen.
              </RText>
            </>
          )}
          <RText>Wie viele Kryptowährungen eine Börse führt, steht oben im Vergleich in der Zeile Anzahl Kryptowährungen.</RText>
          <RTabelle
            unterschrift={`Kosten der Krypto-Börsen für Österreich${liste.stand ? `, Stand ${liste.stand}` : ""}`}
            kopf={["Börse", "Kosten pro 500 €", "Bitcoin auszahlen", "Mindestbetrag", "Sparplan"]}
            zeilen={a.map((x) => [
              x.name,
              zelle(x.werte.gesamtkosten),
              zelle(x.werte.auszahlungBitcoin),
              zelle(x.werte.mindestbetrag),
              zelle(x.werte.sparplan),
            ])}
          />
        </>
      ),
    },
    {
      id: "krypto-steuern",
      titel: "Steuern in Österreich",
      ueberschrift: "Steuern auf Krypto in Österreich",
      inhalt: (
        <>
          <RText>Kryptowährungen zählen in Österreich zum Kapitalvermögen. Auf Gewinne zahlst du {KEST} KESt.</RText>
          <RText>
            Sitzt die Plattform in Österreich, zieht sie die KESt seit 2024 für dich ab. Sonst gibst du deine Gewinne einmal im Jahr selbst
            in deiner Steuererklärung an.
          </RText>
          <RText>Das ist keine Steuerberatung. Bei Fragen zu deinem Fall hilft dir ein Steuerberater.</RText>
        </>
      ),
    },
    {
      id: "krypto-sicher",
      titel: "Wie sicher sind deine Coins?",
      inhalt: (
        <>
          <RText>
            Die Einlagensicherung schützt Guthaben auf Bankkonten, bis {EINLAGEN} pro Person und Bank. Coins sind kein Bankguthaben.
          </RText>
          <RText>
            Liegen deine Coins auf einer Wallet, deren Schlüssel nur du hast, gehören sie dir tatsächlich. Lässt du sie auf der Börse, hast
            du einen Anspruch gegenüber der Börse.
          </RText>
          <RText>Welche Lizenz eine Börse hat, steht oben im Vergleich in der Zeile Regulierung.</RText>
          <RText>
            Schalte bei deinem Konto die Anmeldung mit zweitem Faktor ein. Was jede Börse dafür anbietet, steht oben in der Zeile
            Sicherheitsfeatures.
          </RText>
        </>
      ),
    },
    {
      id: "krypto-eroeffnen",
      titel: "Konto eröffnen",
      ueberschrift: "So eröffnest du dein Konto bei einer Krypto-Börse",
      inhalt: (
        <>
          <RListe
            punkte={[
              {
                titel: "Schritt 1",
                text: "Wähle die Börse im Vergleich oben und tippe auf den Knopf zum Anbieter.",
              },
              {
                titel: "Schritt 2",
                text: "Bestätige deinen Ausweis per Video oder Foto.",
              },
              {
                titel: "Schritt 3",
                text: "Lehne Earn und Staking ab. Läuft so ein Programm schon, schalte es ab.",
              },
              {
                titel: "Schritt 4",
                text: "Überweise Geld und kaufe deine Coins. Willst du sie selbst halten, hol sie auf deine Wallet.",
              },
            ]}
          />
          <RText>
            Das Geld überweist du von deinem Girokonto. Ein Konto ohne Zinsen findest du im{" "}
            <LandVergleichLink land={land} pfad="/vergleich/girokonto">
              Girokonto-Vergleich für Österreich
            </LandVergleichLink>
            .
          </RText>
        </>
      ),
    },
    {
      id: "krypto-wechseln",
      titel: "Börse wechseln",
      inhalt: (
        <>
          <RText>
            Du ziehst deine Coins auf die neue Börse oder auf deine eigene Wallet um. Dafür zahlst du die Gebühr, die in der Tabelle bei
            Bitcoin auszahlen steht.
          </RText>
          <RText>Lösche dein altes Konto erst, wenn alle Coins angekommen sind und kein Guthaben mehr dort liegt.</RText>
        </>
      ),
    },
  ];

  const faq: Frage[] = [
    {
      frage: "Warum zählt ihr nicht, wie viele Halal-Coins eine Börse hat?",
      antwort:
        "Weil die Zahl nichts trennt. Fast jede Börse führt Bitcoin, Ether, XRP und Chainlink, und es gibt weit mehr Münzen, die nach denselben Maßstäben zulässig wären. Eine Zahl wie vier von vier würde den Eindruck erwecken, es gäbe genau vier erlaubte Münzen. Wir prüfen stattdessen, ob du dort echte Coins bekommst.",
    },
    {
      frage: "Was heißt Auszahlung auf die eigene Wallet?",
      antwort:
        "Du überträgst deine Coins von der Börse auf eine Wallet, deren Schlüssel nur du hast. Damit gehört dir der Coin tatsächlich. Lässt du ihn auf der Börse, hast du einen Anspruch gegenüber der Börse.",
    },
    {
      frage: "Was ist mit Staking und Earn?",
      antwort:
        "Wenn dir jemand zusagt, aus hundert Einheiten würden in einem Jahr hundertfünf, ist das ein Zins. Lending, feste Erträge und garantiertes Staking fallen darunter, egal wie sie heißen. Lehne solche Programme ab.",
    },
    {
      frage: "Muss ich Krypto in Österreich versteuern?",
      antwort: `Ja. Kryptowährungen zählen zum Kapitalvermögen, auf Gewinne zahlst du ${KEST} KESt. Sitzt die Plattform in Österreich, zieht sie die Steuer ab. Sonst gibst du die Gewinne selbst in deiner Steuererklärung an.`,
    },
    {
      frage: "Was ist mit Krypto-ETPs?",
      antwort:
        "Ein ETP bildet den Kurs ab, du kaufst ein Wertpapier und keinen Coin. Wer den Coin selbst besitzen will, findet dort nicht, was er sucht.",
    },
    ...(minBetrag !== null
      ? [
          {
            frage: "Wie viel Geld brauche ich zum Start?",
            antwort: `Anfangen kannst du in diesem Vergleich schon mit ${euro(minBetrag)}. Krypto schwankt am stärksten, deswegen freiwillig und mit Vorsicht.`,
          },
        ]
      : []),
    reihenfolgeFrageAt(`Halal-Merkmale und Kosten zählen je zur Hälfte zur Note. Jedes Halal-Merkmal belegen wir beim Anbieter. Es zählt die Note, die du siehst; bei gleicher angezeigter Note entscheidet die genaue Note. Platz 1 bekommt nur eine Börse ohne Zinsen ab Start und ohne zinsgebundenes Bezahlmodell. ${UNABHAENGIG_SATZ}`),
  ];

  return {
    abschnitte,
    kriterienTitel: "So vergleichen wir die Krypto-Börsen",
    kriterien: liste.kriterien ?? KRYPTO_KRITERIEN,
    faq,
  };
};

/* ------------------------------------------------------------------ Österreich: Edelmetalle (Gold im Depot) */

const edelmetalleAt = (liste: LandVergleich, land: Land): Block => {
  const a = liste.anbieter;
  const n = a.length;
  const oz = anzahlOhneZinsen(a);
  const rm = namenVon(a.filter((x) => String(x.werte.royalMint ?? "").startsWith("ja")));
  const etf = a.filter((x) => hat(x, "halalEtfsFonds")).length;

  const abschnitte: BeschreibungsAbschnitt[] = [
    {
      id: "gold-im-depot",
      titel: "Wie kaufst du Gold im Depot?",
      inhalt: (
        <>
          {/* Aus der Einleitung von VergleichEdelmetalle.tsx, ohne „Silber“: In Österreich zählt nur Gold (oesterreich.ts, LandWahl.test.tsx). */}
          {/* SEO117 Runde 6: „gold kaufen österreich“ 320 (Semrush Growth Actions, Update content 23) als natürlicher Satzanfang. */}
          <RText>Gold kaufen in Österreich geht auch im Depot, als Wertpapier, das physisch hinterlegt ist: Hinter jedem Anteil liegen Barren im Tresor.</RText>
          <RText>
            So ein Papier heißt Gold-ETC. Du kaufst und verkaufst es wie eine Aktie, an jedem Börsentag. Einen Tresor oder einen Händler
            brauchst du nicht.
          </RText>
          <RText>
            Hier stehen {n} Depots, in denen du mit Wohnsitz in Österreich den Royal Mint Gold-ETC kaufen kannst.{" "}
            {oz === n ? `Alle ${n} kannst du ohne Zinsen nutzen.` : `${oz} davon kannst du ohne Zinsen nutzen.`}
          </RText>
          <RText>
            Gold gehört zum Anlegen. Du brauchst dafür kein zweites Depot, wenn du schon Halal-ETFs besparst. Halal-ETFs bekommst du bei{" "}
            {etf === n ? `allen ${n}` : `${etf} der ${n}`} Depots hier im selben Depot.
          </RText>
        </>
      ),
    },
    {
      id: "worauf-achten",
      titel: "Worauf achten Muslime?",
      ueberschrift: "Worauf achten Muslime beim Gold?",
      inhalt: (
        <>
          {/* Wortgleich aus den Fragen von VergleichEdelmetalle.tsx („Ist Gold kaufen halal?“, „Ist ein Gold-ETC halal?“). */}
          <RText>
            Gold kaufen ist halal, mit einer Bedingung: Zahlung und Übergabe müssen zusammenfallen. Du zahlst und bekommst das Gold.
          </RText>
          <RText>Gold auf Raten, Gold mit später Lieferung und Wetten auf den Goldpreis erfüllen das nicht.</RText>
          <RText>
            Die Gold-ETCs in diesem Vergleich haben ein Shariah-Zertifikat: Hinter ihnen liegt echtes Gold im Tresor. Ob das als Übergabe
            reicht, sehen Gelehrte unterschiedlich.
          </RText>
          <RH3>Unsere Nummer 1 bei Gold: Royal Mint</RH3>
          <RText>
            Das Gold liegt im Tresor der Royal Mint in Wales. Du kannst es dir als Barren oder Münzen ausliefern lassen, und jedes Jahr gibt
            es ein Shariah-Zertifikat.
          </RText>
          <RText>
            HANetf nennt Österreich bei den Ländern, in denen der Gold-ETC registriert ist. Du findest ihn mit der ISIN XS2115336336.
          </RText>
          <RH3>Ohne Zinsen im Depot</RH3>
          <RText>
            {RIBA_SATZ} Das gilt auch für das Verrechnungskonto deines Depots. {vonAllen(oz, n, "Depots")} hier kannst du ohne Zinsen
            nutzen.
          </RText>
        </>
      ),
    },
    {
      id: "gold-kosten",
      titel: "Kosten",
      ueberschrift: "Was kostet Gold im Depot?",
      inhalt: (
        <>
          <RText>
            Beim Gold-ETC zahlst du zwei Dinge: die Order beim Kauf und die laufenden Kosten des ETCs selbst. Die laufenden Kosten sind bei
            jedem Depot gleich.
          </RText>
          <RText>
            Kaufst du oft kleine Beträge, zählt die Order am meisten. Zahlst du 5 € für einen Kauf über 100 €, sind das schon 5 %.
          </RText>
          {kostenTabelle(a, liste.stand, "gold")}
          {/* Wortgleich aus VergleichEdelmetalle.tsx, Frage „Wie viel Gold sollte man haben?“. */}
          <RText>Gold wirft nichts ab, es zahlt keine Miete und keinen Gewinn. Es ist ein Wertspeicher, kein Einkommen.</RText>
        </>
      ),
    },
    {
      id: "gold-steuern",
      titel: "Steuern in Österreich",
      ueberschrift: "Steuern: steuereinfaches und nicht steuereinfaches Depot",
      inhalt: (
        /* Satz aus der Einleitung der Länderliste (oesterreich.ts, edelmetalle): der Royal-Mint-Vorteil „nach einem Jahr steuerfrei“ ist in
           Österreich nicht belegt und steht hier nie. */
        <SteuernDepot
          anbieter={a}
          wort="Depots"
          schluss="Wie Gewinne aus dem Gold-ETC in Österreich besteuert werden, klärst du am besten mit einem Steuerberater. Das ist keine Steuerberatung."
        />
      ),
    },
    {
      id: "gold-sicher",
      titel: "Wie sicher ist dein Gold?",
      inhalt: <SicherDepot was="Gold-ETCs" />,
    },
    {
      id: "gold-eroeffnen",
      titel: "Depot eröffnen",
      ueberschrift: "So kaufst du deinen ersten Gold-ETC",
      inhalt: (
        <DepotEroeffnen
          extra={{
            titel: "Schritt 5",
            text: "Suche den Royal Mint Gold-ETC mit der ISIN XS2115336336 und kaufe ihn.",
          }}
        />
      ),
    },
    {
      id: "gold-wechseln",
      titel: "Depot wechseln",
      ueberschrift: "Depot wechseln und kündigen",
      inhalt: <WechselnDepot />,
    },
  ];

  const faq: Frage[] = [
    {
      frage: "Ist Gold kaufen halal?",
      antwort:
        "Ja, mit einer Bedingung: Zahlung und Übergabe müssen zusammenfallen. Du zahlst und bekommst das Gold. Gold auf Raten, Gold mit später Lieferung und Wetten auf den Goldpreis erfüllen das nicht.",
    },
    {
      frage: "Ist ein Gold-ETC halal?",
      antwort:
        "Die Gold-ETCs in diesem Vergleich haben ein Shariah-Zertifikat: Hinter ihnen liegt echtes Gold im Tresor. Ob das als Übergabe reicht, sehen Gelehrte unterschiedlich.",
    },
    {
      frage: "Welcher Gold-ETC ist eure Nummer 1?",
      antwort: `Der Gold-ETC der Royal Mint von HANetf (ISIN XS2115336336). Das Gold liegt im Tresor der Royal Mint in Wales, du kannst es dir als Barren oder Münzen ausliefern lassen, und jedes Jahr gibt es ein Shariah-Zertifikat.${rm.length ? ` In Österreich kaufst du ihn zum Beispiel bei ${reihe(rm)}.` : ""}`,
    },
    {
      frage: "Wie wird Gold im Depot in Österreich besteuert?",
      antwort:
        "Wie Gewinne aus dem Gold-ETC in Österreich besteuert werden, klärst du am besten mit einem Steuerberater. Ist dein Depot nicht steuereinfach, gibst du Erträge einmal im Jahr selbst in der Steuererklärung an.",
    },
    {
      frage: "Wie sicher ist mein Gold-ETC im Depot?",
      antwort: `Wertpapiere im Depot gehören dir, die Bank verwahrt sie nur. Kann sie sie nicht herausgeben, sichert die Anlegerentschädigung bis zu ${ANLEGERENTSCHAEDIGUNG}. Hinter dem Gold-ETC liegt echtes Gold im Tresor.`,
    },
    {
      frage: "Wie viel Gold sollte man haben?",
      antwort:
        "Dazu geben wir keine Empfehlung ab, das wäre Anlageberatung. Was sich sagen lässt: Gold wirft nichts ab, es zahlt keine Miete und keinen Gewinn. Es ist ein Wertspeicher, kein Einkommen. Und auf den Bestand fällt jedes Jahr Zakat an.",
    },
    /* SEO117 Runde 6: „als deutscher gold in österreich kaufen“ 90 (KD 22, Growth Actions Update content 23). Antwort im ersten Satz (Prüfung 6a), nur was wir geprüft haben:
       diese Liste gilt für Wohnsitz in Österreich, die deutsche Liste steht unter /vergleich/edelmetalle. */
    {
      frage: "Kann ich als Deutscher Gold in Österreich kaufen?",
      antwort:
        "Als Deutscher findest du deine Depots für Gold im deutschen Edelmetall-Vergleich, mit derselben Nummer 1: dem Gold-ETC der Royal Mint. Die Depots auf dieser Seite haben wir für einen Wohnsitz in Österreich geprüft.",
    },
    reihenfolgeFrageAt(`Zuerst stehen die Depots, bei denen du unsere Nummer 1 bei Gold kaufen kannst. Dann besteht die Note je zur Hälfte aus Halal-Anlagen und aus den Kosten pro Kauf. Im Halal-Teil zählt zur Hälfte, wie viele der Gold-ETCs wir beim Anbieter einzeln belegt haben, und zur Hälfte, wie viele Halal-ETFs und Sukuk du im selben Depot bekommst. Platz 1 bekommt kein Depot, das dir ab Start einen Kredit einräumt. ${AT_RECHNUNG_SATZ} ${UNABHAENGIG_SATZ}`),
  ];

  return {
    abschnitte,
    kriterienTitel: "So vergleichen wir die Depots für Gold",
    kriterien: liste.kriterien ?? [],
    faq,
  };
};

/* ------------------------------------------------------------------ Österreich: ETF-Sparplan */

const sparplanAt = (liste: LandVergleich, land: Land): Block => {
  const a = liste.anbieter;
  const n = a.length;
  const oz = anzahlOhneZinsen(a);
  const rate = kleinsteRate(a);
  const ganzGratis = namenVon(a.filter((x) => nullEuro(x.werte.etfSparplanKosten)));
  const woechentlich = namenVon(a.filter((x) => /Woche/.test(String(x.werte.intervalle ?? ""))));

  const abschnitte: BeschreibungsAbschnitt[] = [
    {
      id: "was-ist-ein-etf-sparplan",
      titel: "Was ist ein ETF-Sparplan?",
      inhalt: (
        <>
          {/* Wortgleich aus VergleichAbgeleitet.tsx (WAS_IST_SPARPLAN). */}
          <RText>
            Du legst fest, wie viel jeden Monat automatisch in einen ETF fließt, zum Beispiel 50 €. Das Depot kauft dann von selbst. So
            baust du Vermögen auf, ohne jeden Monat daran zu denken.
          </RText>
          <RText>
            Ein ETF ist wie ein Korb mit vielen Aktien. Mit dem Sparplan kaufst du jeden Monat ein Stück von diesem Korb, auch wenn der
            Betrag klein ist.
          </RText>
          <RText>
            Hier stehen {n} Depots, in denen der ETF-Sparplan für Kunden in Österreich nichts kostet und Halal-ETFs kaufbar sind.
            {rate ? ` Bei ${reihe(rate.namen)} startest du schon ab ${euro(rate.betrag)} im Monat.` : ""}
          </RText>
          <RText>
            Alle Depots für Österreich mit allen Kosten stehen im{" "}
            <LandVergleichLink land={land} pfad="/vergleich/depot">
              Depot-Vergleich für Österreich
            </LandVergleichLink>
            .
          </RText>
        </>
      ),
    },
    {
      id: "worauf-achten",
      titel: "Worauf achten Muslime?",
      ueberschrift: "Worauf achten Muslime beim Sparplan?",
      inhalt: (
        <>
          <RText>
            Ein Broker ist nicht von sich aus halal. Für deinen Sparplan zählt zuerst, dass dein Geld ohne Zinsen liegt und dass du einen
            Halal-ETF besparen kannst.
          </RText>
          <RH3>Ohne Zinsen</RH3>
          <RText>
            {RIBA_SATZ} Auf dem Verrechnungskonto liegt dein Geld, bis der Sparplan kauft. {vonAllen(oz, n, "Depots")} hier kannst du ohne
            Zinsen nutzen.
          </RText>
          <RH3>Ein Halal-ETF, der in Österreich zugelassen ist</RH3>
          <RText>
            Nicht jeder Halal-ETF darf in Österreich verkauft werden. Wir zählen nur ETFs, bei denen der Herausgeber Österreich als
            zugelassenes Land nennt.
          </RText>
          {/* Antwort auf die Frage aus VergleichAbgeleitet.tsx („Kann ich jeden Halal-ETF als Sparplan besparen?“); SEO117 Runde 6: „etf sparplanfähig“ 70 (Semrush Growth Actions, Update content 5). */}
          <RText>Ob ein ETF sparplanfähig ist, zeigt dir der Anbieter beim Anlegen des Sparplans.</RText>
          <RH3>Kein Kredit</RH3>
          <RText>Lehne Zinsen und Kredit ab, wo der Broker sie anbietet.</RText>
        </>
      ),
    },
    {
      id: "sparplan-kosten",
      titel: "Kosten",
      ueberschrift: "Was kostet ein ETF-Sparplan?",
      inhalt: (
        <>
          <RText>
            In dieser Liste nichts für die Ausführung, ganz oder bei den großen Fondsgesellschaften. Dazu kommen die laufenden Kosten des
            ETFs selbst.
          </RText>
          {ganzGratis.length > 0 && <RText>Ganz ohne Bedingung kostenlos ist der Sparplan bei {reihe(ganzGratis)}.</RText>}
          {woechentlich.length > 0 && <RText>Statt monatlich kannst du bei {reihe(woechentlich)} auch jede Woche sparen.</RText>}
          <RTabelle
            unterschrift={`Sparplan-Depots für Österreich${liste.stand ? `, Stand ${liste.stand}` : ""}`}
            kopf={["Depot", "Sparplan kostet", "Sparrate", "Wie oft", "Steuereinfach"]}
            zeilen={a.map((x) => [
              x.name,
              zelle(x.werte.etfSparplanKosten),
              zelle(x.werte.sparrate),
              zelle(x.werte.intervalle),
              zelle(x.werte.kapest),
            ])}
          />
          <RText>
            Ein Beispiel: Sparst du 100 € im Monat und zahlst 1,50 € pro Ausführung, sind das 18 € im Jahr. Bei einem kostenlosen Sparplan
            bleibt das Geld in deinem ETF.
          </RText>
        </>
      ),
    },
    {
      id: "sparplan-steuern",
      titel: "Steuern in Österreich",
      ueberschrift: "Steuern: steuereinfaches und nicht steuereinfaches Depot",
      inhalt: <SteuernDepot anbieter={a} wort="Depots" />,
    },
    {
      id: "sparplan-sicher",
      titel: "Wie sicher ist dein Sparplan?",
      inhalt: <SicherDepot was="ETF-Anteile" />,
    },
    {
      id: "sparplan-einrichten",
      titel: "Sparplan einrichten",
      ueberschrift: "So richtest du deinen ETF-Sparplan ein",
      inhalt: (
        <DepotEroeffnen
          extra={{
            titel: "Schritt 5",
            text: "Wähle den Halal-ETF, den Betrag und den Tag. Ab dann kauft dein Depot von selbst.",
          }}
        />
      ),
    },
    {
      id: "sparplan-wechseln",
      titel: "Sparplan ändern",
      ueberschrift: "Sparplan ändern, pausieren oder das Depot wechseln",
      inhalt: (
        <>
          <RText>
            Den Betrag änderst du in der App. Brauchst du das Geld gerade selbst, pausierst du den Sparplan. Deine gekauften Anteile bleiben
            im Depot.
          </RText>
          <WechselnDepot />
        </>
      ),
    },
  ];

  const faq: Frage[] = [
    {
      frage: "Kann ich jeden Halal-ETF als Sparplan besparen?",
      antwort:
        "Nicht überall. Gezählt werden nur Halal-ETFs, bei denen der Herausgeber Österreich als zugelassenes Land nennt. Ob ein bestimmter ETF auch als Sparplan geht, zeigt dir der Anbieter beim Anlegen des Sparplans.",
    },
    {
      /* SEO117 Runde 8: „etf sparplan österreich“ 170 (KD 19, Semrush AT) in der bestehenden Frage. */
      frage: "Was kostet ein ETF-Sparplan in Österreich?",
      antwort:
        "In dieser Liste nichts für die Ausführung, ganz oder bei den großen Fondsgesellschaften. Dazu kommen die laufenden Kosten des ETFs selbst.",
    },
    ...(rate
      ? [
          {
            frage: "Ab wie viel Euro kann ich einen Sparplan starten?",
            antwort: `Bei ${reihe(rate.namen)} startet der ETF-Sparplan schon ab ${euro(rate.betrag)} im Monat. Du kannst klein anfangen.`,
          },
        ]
      : []),
    {
      frage: "Muss ich meinen Sparplan in Österreich versteuern?",
      antwort: `Auf Ausschüttungen und Kursgewinne zahlst du ${KEST} KESt. Bei einem steuereinfachen Depot zieht der Broker sie ab. Sonst trägst du die Erträge einmal im Jahr in der Beilage ${BEILAGE} ein, auch die ausschüttungsgleichen Erträge deines ETFs.`,
    },
    {
      frage: "Kann ich den Sparplan pausieren?",
      antwort: "Ja, in der App deines Brokers. Deine gekauften Anteile bleiben im Depot.",
    },
    {
      frage: "Liegt mein Geld bis zur Ausführung ohne Zinsen?",
      antwort: `Von den ${n} Depots in diesem Vergleich kannst du ${oz} ohne Zinsen nutzen. ${RIBA_SATZ}`,
    },
    reihenfolgeFrageAt(reihenfolgeAntwort("Sparplan", { at: true, zusatz: AT_RECHNUNG_SATZ })),
  ];

  return {
    abschnitte,
    kriterienTitel: "So vergleichen wir die Sparplan-Depots",
    kriterien: liste.kriterien ?? [],
    faq,
  };
};

/* ------------------------------------------------------------------ Zugang */

const BAUER: Partial<Record<Exclude<Land, "de">, Partial<Record<LandSchluessel, (liste: LandVergleich, land: Land) => Block>>>> = {
  at: {
    depot: depotAt,
    girokonto: girokontoAt,
    krypto: kryptoAt,
    edelmetalle: edelmetalleAt,
    "etf-sparplan": sparplanAt,
  },
};

const blockFuer = (land: Land, pfad: string): Block | null => {
  if (land === "de") return null;
  const schluessel = landSchluessel(pfad);
  const liste = landVergleich(land, pfad);
  const bauen = schluessel ? BAUER[land]?.[schluessel] : undefined;
  if (!bauen || !liste || liste.anbieter.length === 0) return null;
  return bauen(liste, land);
};

/** Die Fragen des Länderblocks, für das FAQPage-Schema (gleiche Fragen wie im sichtbaren Block). Deutschland: leer. */
export const beschreibungLandFragen = (land: Land, pfad: string): Frage[] => blockFuer(land, pfad)?.faq ?? [];

/**
 * Der Beschreibungsblock einer Länderseite, oder `undefined` (Deutschland hat eigene Ratgeber; Schweiz und unbekannte Vergleiche haben noch keinen).
 */
export const beschreibungLand = (
  land: Land,
  pfad: string,
  nummerEins?: RohAnbieter | null,
  auszeichnung?: string,
): ReactNode | undefined => {
  const block = blockFuer(land, pfad);
  if (!block) return undefined;
  /* VG22-04 (Elias 02.12.2026: „rechts hast du nicht den Sieger, dass Traders Place mit runtergeht in der Laptop-Version. Mach das eigentlich
     eins zu eins wie in Deutschland“): der Kasten mit der Nummer 1 läuft am Laptop rechts neben dem Block mit, wie im deutschen Ratgeber. */
  return (
    <BeschreibungsBlock
      abschnitte={block.abschnitte}
      kriterienTitel={block.kriterienTitel}
      kriterien={block.kriterien}
      faq={block.faq}
      nummerEins={nummerEins}
      auszeichnung={auszeichnung}
      methodik={false}
    />
  );
};
