import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import Seo from "@/components/Seo";
import eliasPortrait from "@/assets/elias-autor.webp";
import {
  BIO,
  INSTAGRAM,
  LINKEDIN,
  LINKEDIN_FIRMA,
  MatchAufruf,
  PROFILE,
  SITE,
  TL,
  YOUTUBE,
  Werbung,
} from "@/components/blog/bausteine";
import {
  AufrufBlock,
  BeitragsKopf,
  BeitragsRahmen,
  DasWichtigsteListe,
  Fliesstext,
  FragenOffen,
  GoogleKastenRuhig,
  H2,
  H3,
  InhaltLinks,
  RuhigeTabelle,
  SchlussAufruf,
  SchrittKopf,
  TitelbildBlau,
  faqSchema,
  topDrei,
  type Eintrag,
  type Frage,
} from "@/components/blog/bausteine2";
import { kostenKurz } from "@/data/kostenKurz";
import { DEPOT_HALAL_SATZ, anzahl, tradeRepublic } from "@/data/depotRatgeber";
import { ANLAGEN_KAUFBAR, ANLAGE_ZEILE } from "@/data/anlagenKaufbar";
import { anlageVon } from "@/data/halalEtfListe";
import { DEPOTS_GETESTET } from "@/data/halalFinanzCheckKern";
import { SPITZE_SATZ_DEPOT } from "@/data/reihenfolgeText";
import type { RohAnbieter } from "@/data/vergleichHelfer";
import { kreditKurz, kreditSache, zinsHinweis } from "@/data/zinsHinweise";

/**
 * Muster 2, Wechsel-Anleitung „Trade Republic Depotübertrag“ (SEO99). Text nach ~/.claude/handoffs/seo99-setup/text-muster-2-wechsel-anleitung.md,
 * berichtigt nach pruefer-muster-2.md (02.12.2026). Nur Vorschau: noindex, nicht in der Sitemap.
 *
 * Fassung 3 nach Elias SEO99-11 (02.12.2026, Vault raw/2026-12-02-elias-seo99-11-feedback-drei-muster-schrift-share-inhalt-mehr-muslime.md):
 * „Wieder Trade Republic Depot Übertragung. Es ist halt alles zu wenig Muslime, ne?“ / „da kannst du auch mal Match … reinpacken“ /
 * „Ist schon sehr viel Text, ne? Und wenig Überschriften“ / „das mit Google auch deutlich weiter oben“.
 * - Muslim-Bezug als roter Faden (Unterzeile, Einstieg, Das Wichtigste, „Warum wechseln?“, „Worauf achtest du beim neuen Depot?“,
 *   Fehler, Fragen), jede Aussage aus den Feldern des Depot-Vergleichs: zinsfreiAbStart mit zinsHinweis, kreditAbStart mit kreditKurz
 *   und kreditSache, halalEtfsFonds mit ANLAGEN_KAUFBAR (welche ETFs genau), DEPOT_HALAL_SATZ wortgleich. Kein eigenes Halal-Urteil,
 *   Wertpapierleihe fehlt in den Daten und steht darum nicht da.
 * - Aufruf im Text als Versuch die Match-Animation (MatchAufruf, Art depot) statt des blauen Blocks; der Schluss bleibt blau.
 * - Google-Kasten direkt nach der Schritt-Tabelle; Unterfragen als H3 und H4, das Inhaltsverzeichnis trägt die vollen Überschriften.
 *
 * Regeln dieser Fassung:
 * - Jede Tatsache steht mit Quelle im Kommentar darüber. Alle Seiten am 02.12.2026 per curl neu gelesen.
 * - Kein Anbieter wird im Fließtext bevorzugt: Namen, Halal-Zählung, Order, Depot und Sparplan der drei vorderen Depots stehen nur in
 *   der Depot-Tabelle und kommen aus den Depot-Daten (topDrei, depotRatgeber, kostenKurz). Der Aufruf führt zum Depot-Vergleich.
 * - Wo nur Elias' eigene Trade-Republic-App die Antwort zeigt (Menüname, Ort), steht kein Menüname, sondern ein neutraler Satz und
 *   ein Kommentar „Foto und Menüname von Elias“. Bildplätze ohne echtes Foto sind herausgenommen; der Kommentar sagt, welches Foto dorthin kommt.
 *
 * Quellen (Kürzel in den Kommentaren):
 * BAFIN  bafin.de/SharedDocs/FAQs/DE/Verbraucher/GeldanlageWertpapiere/Wertpapierhandel/02_depotuebertrag.html
 * VZ     verbraucherzentrale.de/wissen/geld-versicherungen/sparen-und-anlegen/wertpapierdepot-so-fuehren-sie-es-so-koennen-sie-es-wechseln-5847 (Stand 04.02.2025)
 * VZPDF  verbraucherzentrale.de/sites/default/files/migration_files/media143261A.pdf (Checkliste „Schritt für Schritt zum neuen Wertpapierdepot“)
 * FTTR   finanztip.de/wertpapierdepot/depotwechsel/depotuebertrag-trade-republic/ (Stand 15.01.2026)
 * FTDW   finanztip.de/wertpapierdepot/depotwechsel/ (Stand 10.12.2025)
 * TRSUP  traderepublic.com/de-de/support (Seiten-Payload _payload.json, Abschnitt Bruchteile)
 * TRZINS traderepublic.com/de-de/zinsen (Seiten-Payload _payload.json, Frage „Kann ich die Zinsen deaktivieren?“)
 * SBP    smartbrokerplus.de/de-de/depotuebertrag/ (FAQ „Wie erfolgt der Depotübertrag von Trade Republic zu SMARTBROKER+?“, März 2026)
 * ESTG   gesetze-im-internet.de/estg/__43a.html
 * REPO   src/data/brokerVergleich.ts, kostenKurz.ts, zinsHinweise.ts, rangfolge.ts (DEPOT_SPITZE), reihenfolgeText.ts
 */

const PFAD = "/blog/trade-republic-depotuebertrag";
const URL_VOLL = `${SITE}${PFAD}`;
const DATUM = { text: "02.12.2026", iso: "2026-12-02T09:00:00+01:00" };

const TITEL = "Trade Republic Depotübertrag 2026 Schritt für Schritt zum neuen Broker";
const TITLE_TAG = "Trade Republic Depotübertrag 2026 Schritt für Schritt";
// Meta ohne „in der App starten“ (Menüweg ist nicht belegt, Prüfer S2); 150 bis 160 Zeichen, Hauptwort vorn, kein Doppelpunkt.
const META =
  "Trade Republic Depotübertrag 2026 in fünf Schritten. Warum er dich keinen Cent kostet und was du vor dem Umzug in dein neues Depot noch verkaufen musst.";
const UNTERZEILE = "Wie du dein Depot von Trade Republic umziehst und worauf du als Muslim beim neuen Depot achtest.";

/* ------------------------------------------------------------------ */
/* Daten aus dem Depot-Vergleich                                       */
/* ------------------------------------------------------------------ */

const must = <T,>(x: T | null | undefined, was: string): T => {
  if (x == null) throw new Error(`Depot-Daten fehlen: ${was}`);
  return x;
};
const tr: RohAnbieter = must(tradeRepublic as RohAnbieter | undefined, "Trade Republic");
const drei = topDrei();
if (drei.length < 3) throw new Error("Weniger als drei Depots mit Partnerlink vorn im Depot-Vergleich");

const euroText = (s: string) => s.replace(/(\d)\s?€/g, "$1 €");
const etf = (a: RohAnbieter) => must(anzahl(a, "halalEtfsFonds"), `Halal-ETFs ${a.name}`);
const GESAMT = etf(tr).y;

/** Order als Text: „1€, ab 500€: 0€“ wird „1 € unter 500 €, ab 500 € 0 €“, sonst die Kurzform mit Leerzeichen vor dem Euro-Zeichen. */
const orderText = (a: RohAnbieter) => {
  const kurz = kostenKurz(a.id, "orderkosten");
  if (!kurz) {
    // Ohne Kurzform steht die Zahl der Order aus dem Vergleich; S Broker nennt „ab“ so (sbroker.de „bereits ab 0,95 Euro“).
    return `ab ${euroText(String(a.werte.orderkosten ?? ""))}`;
  }
  const m = /^(\d+(?:,\d+)?)€, ab (\d+)€: 0€$/.exec(kurz);
  return m ? `${m[1]} € unter ${m[2]} €, ab ${m[2]} € 0 €` : euroText(kurz);
};
const sparplanText = (a: RohAnbieter) => {
  const ab = /^([\d.,]+)\s?€/.exec(String(a.werte.sparrate ?? ""))?.[1] ?? "";
  return `${euroText(String(a.werte.etfSparplanKosten ?? "0€"))}, ab ${ab} €`;
};

const namenReihe = (namen: string[]) =>
  namen.length < 2 ? (namen[0] ?? "") : `${namen.slice(0, -1).join(", ")} und ${namen[namen.length - 1]}`;

/* Welche Halal-ETFs und Fonds wo kaufbar sind: dieselbe Quelle wie die Zeile „Halal-ETFs und Fonds“ im Depot-Vergleich
   (REPO anlagenKaufbar.ts, je ISIN die Anbieter mit Einzelbeleg; die Zählung „6 von 12“ in brokerVergleich.ts folgt daraus). */
const ETF_ISINS = Object.entries(ANLAGE_ZEILE)
  .filter(([, zeile]) => zeile === "halalEtfsFonds")
  .map(([isin]) => isin);
const fuehrt = (haus: string | undefined, isin: string) =>
  !!haus && (ANLAGEN_KAUFBAR[isin]?.kaufbar ?? []).some((k) => k.haus === haus || (k.haeuser ?? []).includes(haus));
/** Name ohne Anteilsklasse: „Comgest Growth Europe S EUR Acc“ wird „Comgest Growth Europe“. */
const etfName = (isin: string) => anlageVon(isin).name.replace(/ (S EUR Acc|A \(acc\) USD)$/, "");
/** Die Halal-ETFs und Fonds, die es bei Trade Republic gibt, und die, die dort fehlen. */
const TR_ETFS = ETF_ISINS.filter((i) => fuehrt(tr.haus, i));
const TR_FEHLT = ETF_ISINS.filter((i) => !fuehrt(tr.haus, i));
if (TR_ETFS.length !== etf(tr).x) throw new Error("Halal-ETFs bei Trade Republic: Liste und Zählung im Depot-Vergleich weichen ab");

/** Je vorderes Depot: wie viele der Trade-Republic-ETFs es auch führt, und welche nicht. */
const MITNAHME = drei.map((d) => ({
  name: d.anbieter.name,
  da: TR_ETFS.filter((i) => fuehrt(d.anbieter.haus, i)).length,
  fehlt: TR_ETFS.filter((i) => !fuehrt(d.anbieter.haus, i)),
}));
const mitnahmeZelle = (m: (typeof MITNAHME)[number]) =>
  m.fehlt.length === 0 ? `alle ${TR_ETFS.length}` : `${m.da} von ${TR_ETFS.length}, ohne ${namenReihe(m.fehlt.map(etfName))}`;
/** „führen Smartbroker+ und flatex alle, S Broker 5“: Verb zuerst, weil der Satz mit „Von den 6 …“ beginnt. */
const MITNAHME_SATZTEIL = (() => {
  const alle = MITNAHME.filter((m) => m.fehlt.length === 0).map((m) => m.name);
  const teil = MITNAHME.filter((m) => m.fehlt.length > 0).map((m) => `${m.name} ${m.da}`);
  if (alle.length) return [`führ${alle.length > 1 ? "en" : "t"} ${namenReihe(alle)} alle`, ...teil].join(", ");
  return `führt ${teil.join(", ")}`;
})();
const MITNAHME_SATZ = `Von den ${TR_ETFS.length} Halal-ETFs und Fonds, die es bei Trade Republic gibt, ${MITNAHME_SATZTEIL}.`;

/* Zinsen und Kredit der drei vorderen Depots: Feld zinsfreiAbStart („Ohne Zinsen nutzbar“ im Depot-Vergleich) und kreditAbStart. */
const OHNE_ZINSEN_ALLE = drei.every((d) => d.anbieter.werte.zinsfreiAbStart === "gut");
const KREDIT_BEI = drei.filter((d) => kreditKurz("depot", d.anbieter)).map((d) => d.anbieter.name);
const DEPOT_FREI_ALLE = drei.every((d) => d.anbieter.werte.depotgebuehr === "0€");

/**
 * Kurzform für die Tabellenzelle, nur solange zinsHinweis für diese Ampelfarbe einen Satz hat (REPO zinsHinweise.ts): sbroker „Dein
 * Guthaben auf dem Verrechnungskonto hat 0 % Zinsen. Das KontoPlus ist ein eigenes Konto: Beantrage es nicht.“; smartbroker „Zinsen gibt
 * es nur auf dem Zinskonto, das du eigens eröffnen müsstest. Eröffne es nicht.“; flatex „Dein Guthaben auf dem Cash-Konto hat 0 % Zinsen.
 * Du musst nichts einstellen.“ Der Kredit kommt aus kreditKurz („Kredit ab Start dabei. Lehne ihn in Textform ab.“).
 */
const ZINSEN: Record<string, string> = {
  "s-broker-direkt-depot": "Verrechnungskonto mit 0 %, KontoPlus nicht beantragen",
  "smartbroker-plus-depot": "Zinsen nur auf eigenem Zinskonto, das nicht eröffnen",
  "flatex-depot": "Cash-Konto mit 0 %",
};
const AMPEL: Record<string, string> = { gut: "Ja", teils: "Ja, wenn du die Zinsen abschaltest" };
const zinsZelle = (a: RohAnbieter) => {
  const ampel = AMPEL[String(a.werte.zinsfreiAbStart)] ?? "Offen";
  const kurz = zinsHinweis("depot", a) ? ZINSEN[a.id] : undefined;
  const kredit = kreditKurz("depot", a) ? "Kredit ab Start dabei, in Textform ablehnen" : undefined;
  return [ampel, kurz, kredit].filter(Boolean).join(". ");
};

/**
 * Wie das Depot Überträge von anderen Banken annimmt. sbroker.de/service/leistungen/depotuebertrag: „Am einfachsten übertragen Sie Ihre
 * Wertpapiere zum S Broker online mit dem Depotübertrags-Service“; SBP: „die Beauftragung des Depotübertrags erfolgt über die SMARTBROKER+
 * App sowie Webapp“; flatex.de/service/formulare: „Konto-/Depotübertrag an die flatexDEGIRO Bank SE“ (Formular).
 */
const UEBERTRAG_ZU: Record<string, string> = {
  "s-broker-direkt-depot": "online mit dem Übertrags-Service",
  "smartbroker-plus-depot": "in der App",
  "flatex-depot": "mit eigenem Formular",
};

/** Zeilen, die für einen Muslim beim Umzug zählen, in dieser Folge: seine ETFs, die Auswahl, Zinsen und Kredit, dann die Kosten. */
const depotZeilen = [
  { schluessel: "mitnahme", merkmal: "Deine Halal-ETFs von Trade Republic", werte: MITNAHME.map(mitnahmeZelle) },
  { schluessel: "etf", merkmal: "Halal-ETFs und Fonds aus unserem Vergleich", werte: drei.map((d) => `${etf(d.anbieter).x} von ${etf(d.anbieter).y}`) },
  { schluessel: "zinsen", merkmal: "Ohne Zinsen nutzbar", werte: drei.map((d) => zinsZelle(d.anbieter)) },
  { schluessel: "order", merkmal: "Order", werte: drei.map((d) => orderText(d.anbieter)) },
  { schluessel: "sparplan", merkmal: "ETF-Sparplan", werte: drei.map((d) => sparplanText(d.anbieter)) },
  { schluessel: "uebertrag", merkmal: "Übertrag zu diesem Depot", werte: drei.map((d) => UEBERTRAG_ZU[d.anbieter.id] ?? "") },
  {
    schluessel: "link",
    merkmal: "Depot eröffnen",
    werte: drei.map((d) => (
      <a key={d.anbieter.id} href={d.anbieter.link} rel="sponsored nofollow" className="font-semibold text-primary underline underline-offset-[3px] hover:text-primary/80">
        {d.anbieter.name}*
      </a>
    )),
  },
];

/* ------------------------------------------------------------------ */
/* Kleinteile                                                          */
/* ------------------------------------------------------------------ */

/** Fett nur für Menü- und Knopfnamen, die eine Quelle wortgleich nennt. */
const F = ({ children }: { children: ReactNode }) => <strong className="font-semibold">{children}</strong>;

/** Leserfrage innerhalb eines Schritts (Elias SEO99-11: „wenig Überschriften“), nicht im Inhaltsverzeichnis. */
const H4 = ({ children }: { children: ReactNode }) => (
  <h4 className="mb-2 mt-8 text-[19px] font-semibold leading-[27px] text-foreground md:text-[20px]">{children}</h4>
);

/** Volle Überschriften wie auf der Seite (Elias SEO99-11: „da stehen echte Sachen“); 12 Einträge, damit die Schritte sichtbar bleiben. */
const EINTRAEGE: Eintrag[] = [
  { id: "das-wichtigste", titel: "Das Wichtigste" },
  { id: "warum", titel: "Warum von Trade Republic wechseln?" },
  { id: "wohin", titel: "Worauf achtest du beim neuen Depot?" },
  { id: "fuenf-schritte", titel: "Depotübertrag Trade Republic in fünf Schritten" },
  { id: "schritt-1", titel: "01. Neues Depot eröffnen und Depotnummer notieren", tief: true },
  { id: "schritt-2", titel: "02. Bruchstücke verkaufen und Sparpläne beenden", tief: true },
  { id: "schritt-3", titel: "03. Kaufabrechnungen sichern", tief: true },
  { id: "schritt-4", titel: "04. Übertrag beauftragen", tief: true },
  { id: "schritt-5", titel: "05. Einbuchung abwarten und Kaufkurse prüfen", tief: true },
  { id: "danach", titel: "Kündigst du Trade Republic danach?" },
  { id: "fehler", titel: "Typische Fehler beim Übertrag" },
  { id: "haeufige-fragen", titel: "Häufige Fragen" },
];

/** „Das Wichtigste“: steht nach dem ersten Absatz und wiederholt ihn nicht (Prüfer M3, M4); der Muslim-Bezug aus den Depot-Daten. */
const WICHTIGSTES: string[] = [
  // VZPDF Schritt 2 und 3: „Der zweite Schritt ist die Eröffnung eines neuen Depots.“ / „Ist das neue Depot eröffnet, steht der Umzug Ihrer Wertpapiere … an.“
  "Zuerst eröffnest du das neue Depot, danach beauftragst du den Übertrag.",
  // REPO anlagenKaufbar.ts (je ISIN), Zählung wie brokerVergleich.ts halalEtfsFonds; FTDW: „Die meisten Banken und Broker akzeptieren nur Wertpapiere, die bei ihnen handelbar sind“.
  `Achte darauf, dass das neue Depot deine Halal ETFs führt. ${MITNAHME_SATZ}`,
  // REPO zinsfreiAbStart „gut“ bei allen drei, kreditKurz flatex „Kredit ab Start dabei. Lehne ihn in Textform ab.“
  ...(OHNE_ZINSEN_ALLE
    ? [
        `Unsere drei vorderen Depots kannst du ohne Zinsen nutzen.${KREDIT_BEI.length ? ` Bei ${namenReihe(KREDIT_BEI)} lehnst du den Kredit ab Start in Textform ab.` : ""}`,
      ]
    : []),
  // TRSUP: „Nur ganze Aktien … können an andere Depots übertragen werden.“; FTDW: „Um den Sparplan zu übertragen, musst Du ihn zunächst bei Deinem alten Depot beenden. Anschließend kannst Du ihn direkt bei Deinem neuen Depot wieder erstellen.“
  "Nur ganze Stücke ziehen um. Bruchstücke verkaufst du vorher, deinen Sparplan legst du im neuen Depot neu an.",
  // VZPDF: „In dieser Zeit können Sie nicht über die übertragenen Wertpapiere verfügen. Also sind weder Käufe noch Verkäufe möglich.“
  "Während des Übertrags kannst du die Papiere weder kaufen noch verkaufen.",
];

const FRAGEN: Frage[] = [
  {
    // Antwort nur aus den Depot-Daten: topDrei, zinsfreiAbStart, kreditKurz, halalEtfsFonds über anlagenKaufbar.
    frage: "Wohin soll ich mein Trade Republic Depot als Muslim übertragen?",
    antwort: [
      `Das hängt davon ab, welche Halal ETFs du kaufen und besparen willst. In unserem Depot-Vergleich stehen ${namenReihe(drei.map((d) => d.anbieter.name))} vorn.`,
      `${OHNE_ZINSEN_ALLE ? "Alle drei kannst du ohne Zinsen nutzen. " : ""}${MITNAHME_SATZ}`,
    ],
  },
  {
    // REPO anlagenKaufbar.ts; FTDW (nur Handelbares); TRSUP und FTTR (Bruchstücke).
    frage: "Ziehen meine Halal ETFs beim Depotübertrag mit um?",
    antwort: [
      "Ja, wenn dein neues Depot sie führt. Was ein Broker nicht handelt, nimmt er beim Übertrag meist nicht an.",
      "Die Bruchstücke aus deinem Sparplan ziehen nicht mit. Die verkaufst du vorher bei Trade Republic.",
    ],
  },
  {
    frage: "Wie lange dauert der Depotübertrag bei Trade Republic?",
    antwort: [
      // BAFIN: „innerhalb von längstens drei Wochen ausgeführt werden soll. Ist eine Ausführung innerhalb dieser Frist nicht möglich, hat das Institut dem Kunden eine Zwischennachricht zu erteilen, in der es auch den Grund für die Verzögerung darlegt.“
      "Längstens drei Wochen soll ein Depotübertrag nach Vorgabe der BaFin dauern. Ist er dann nicht fertig, muss dir die Bank eine Zwischennachricht mit dem Grund schicken.",
      // BAFIN: „innerhalb von weiteren fünf Arbeitstagen keine (nachvollziehbare) Zwischennachricht … bei Ihrer Bank über die Verzögerung beschweren … auch an die BaFin wenden“
      "Kommt auch nach fünf weiteren Arbeitstagen keine, beschwerst du dich bei der Bank und danach bei der BaFin.",
    ],
  },
  {
    frage: "Was kostet der Depotübertrag bei Trade Republic?",
    antwort: [
      // VZ: „Ihre alte Bank darf Ihnen keine Gebühren für den Wechsel in Rechnung stellen. Das hat der Bundesgerichtshof im Jahr 2004 entschieden.“ / „falls sich wegen des Depotwechsels die Lagerstelle für ausländische Wertpapiere ändert“
      "Nichts. Der Bundesgerichtshof hat 2004 entschieden, dass eine Bank für den Depotwechsel keine Gebühren verlangen darf. Kosten von Dritten darf sie aber weitergeben.",
      // FTTR: „Nach Aussage von Trade Republic kommt dies aber nur sehr selten vor. Wenn Du unsicher bist und beispielsweise viele exotische Wertpapiere hast, frag lieber vor dem Umzugsauftrag beim Kundenservice nach.“
      "Das kommt laut Trade Republic sehr selten vor. Hast du viele exotische Papiere, frag vor dem Übertrag beim Kundenservice nach.",
    ],
  },
  {
    frage: "Kann ich mein Trade Republic Depot übertragen, ohne zu verkaufen?",
    antwort: [
      // FTDW: „Beim Depotübertrag fallen keine Steuern an, weil sich nur der Lagerort ändert.“
      "Ja. Deine ganzen Wertpapiere ziehen ins neue Depot um, ohne dass du sie verkaufst. Steuern fallen dabei nicht an, weil sich nur der Lagerort ändert.",
      // TRSUP und FTTR („4,7 oder 0,9 Anteile … Diese musst Du daher vorher bei Deinem alten Anbieter verkaufen.“)
      "Verkaufen musst du nur die Bruchstücke, also die Anteile hinter dem Komma aus deinen Sparplänen. Die werden nicht übertragen.",
    ],
  },
  {
    frage: "Wie kann ich ein Depot zu Trade Republic übertragen?",
    antwort: [
      // FTTR: „Unter „Wertpapierdepot transferieren“ findest Du ein Formular, das für Deinen bisherigen Anbieter gedacht ist. Du lädst es herunter … Unterschrieben sendest Du es anschließend per Mail oder Post an Deinen bisherigen Anbieter.“
      "Mit dem Formular von Trade Republic. Laut Finanztip lädst du es in der App herunter und schickst es unterschrieben an deine bisherige Bank.",
      // FTTR: „Du kannst zu Trade Republic alle Wertpapiere übertragen, die dort handelbar sind.“ / „Aktiv gemanagte Fonds sind nicht handelbar und lassen sich daher nicht übertragen.“
      "Übertragen kannst du nur Wertpapiere, die bei Trade Republic handelbar sind. Aktiv gemanagte Fonds gehen nicht, Bruchstücke verkaufst du vorher.",
    ],
  },
  {
    frage: "Werden meine Kaufkurse beim Depotübertrag mitgeschickt?",
    antwort: [
      // ESTG Abs. 2 Satz 3 (Anschaffungsdaten mitteilen) und Satz 7 („nach 30 Prozent der Einnahmen aus der Veräußerung“)
      "Ja. Das Einkommensteuergesetz verpflichtet die alte Bank, der neuen die Kaufdaten mitzuteilen. Fehlen sie, bemisst die Bank die Steuer beim Verkauf pauschal nach 30 Prozent des Erlöses.",
      // FTDW: „Es kann daher passieren, dass die Bank die Kurse erst ein paar Tage nach den Papieren in Dein Depot einbucht.“
      "Prüf deshalb nach dem Übertrag die Kaufkurse und heb deine Kaufabrechnungen auf. Die Daten kommen oft ein paar Tage nach den Papieren.",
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
      mainEntityOfPage: URL_VOLL,
      url: URL_VOLL,
      author: { "@id": `${SITE}/ueber-mich#elias` },
      publisher: { "@id": `${SITE}/#organization` },
      isPartOf: { "@type": "Blog", "@id": `${SITE}/blog#blog`, name: "finanzmuslim Blog", url: `${SITE}/blog` },
      datePublished: DATUM.iso,
      dateModified: DATUM.iso,
      inLanguage: "de-DE",
    },
    faqSchema(FRAGEN, URL_VOLL),
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Start", item: SITE },
        { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE}/blog` },
        { "@type": "ListItem", position: 3, name: TITEL, item: URL_VOLL },
      ],
    },
    {
      "@type": "Person",
      "@id": `${SITE}/ueber-mich#elias`,
      name: "Elias El-Gendy",
      jobTitle: "Gründer von finanzmuslim",
      description: BIO,
      url: `${SITE}/ueber-mich`,
      image: `${SITE}/elias-el-gendy.webp`,
      worksFor: { "@id": `${SITE}/#organization` },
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

/** Autorbox vor dem Schluss (Bauplan Ablauf Wechsel-Anleitung „11. Autorbox“, Prüfer M8); Aufbau wie in GeschaeftskontoFuerMuslime. */
const Autorbox = () => (
  <aside className="mt-12 max-w-[760px] border border-border p-5 md:p-6" aria-labelledby="ueber-den-autor">
    <p id="ueber-den-autor" className="text-[14px] font-extrabold uppercase tracking-[0.14em] text-foreground">
      Über den Autor
    </p>
    <div className="mt-3 flex flex-col gap-4 sm:flex-row">
      <img src={eliasPortrait} alt="Elias El-Gendy" width={72} height={72} loading="lazy" className="h-[72px] w-[72px] shrink-0 object-cover" />
      <div>
        <p className="text-[17px] font-semibold text-foreground">
          <Link to="/ueber-mich" className="hover:text-primary">
            Elias El-Gendy
          </Link>
        </p>
        <p className="mt-1 text-[16px] leading-[26px] text-foreground">{BIO}</p>
        <p className="mt-1 flex flex-wrap gap-x-5 text-[15px] [&>a]:inline-flex [&>a]:min-h-[44px] [&>a]:items-center">
          <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="font-medium text-primary hover:underline">
            LinkedIn
          </a>
          <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" className="font-medium text-primary hover:underline">
            Instagram
          </a>
          <a href={YOUTUBE} target="_blank" rel="noopener noreferrer" className="font-medium text-primary hover:underline">
            YouTube
          </a>
        </p>
      </div>
    </div>
  </aside>
);

/* ------------------------------------------------------------------ */
/* Seite                                                               */
/* ------------------------------------------------------------------ */

const TradeRepublicDepotuebertrag = () => (
  <main className="bg-background">
    <Seo title={TITLE_TAG} description={META} path={PFAD} noindex jsonLd={graph()} />
    <BeitragsRahmen
      kopf={
        <BeitragsKopf
          variante="bild-rechts"
          rubrik="Depot"
          titel={TITEL}
          untertitel={UNTERZEILE}
          bild={<TitelbildBlau zeilen={["Trade Republic", "neues Depot"]} trenner="→" alt="Umzug des Depots von Trade Republic in ein neues Depot" />}
          veroeffentlicht={DATUM}
          aktualisiert={DATUM}
          url={URL_VOLL}
        />
      }
      leiste={
        <InhaltLinks
          eintraege={EINTRAEGE}
          aufruf={{ titel: "Unsere Top 3 Depots im Vergleich", knopfText: "Top 3 Depots ansehen", ziel: "/vergleich/depot" }}
        />
      }
      schluss={
        <SchlussAufruf
          oberzeile="Dein nächster Schritt"
          titel={
            <>
              Erst das Ziel,
              <br />
              dann der Umzug
            </>
          }
          satz="Sieh dir unsere vorderen Depots an und eröffne das, in das deine Wertpapiere ziehen sollen."
          knopfText="Depots vergleichen"
          ziel="/vergleich/depot"
          danach="Öffnet unseren Depot-Vergleich."
        />
      }
    >
      <Fliesstext>
        {/* VZPDF (erst neues Depot, dann Umzug); VZ („Das hat der Bundesgerichtshof im Jahr 2004 entschieden“); BAFIN („längstens drei Wochen“). */}
        <p>
          Den Trade Republic Depotübertrag beauftragst du, sobald dein neues Depot steht. Für dich ist er kostenlos. Nach Vorgabe der BaFin
          soll er längstens drei Wochen dauern.
        </p>
        {/* REPO DEPOT_HALAL_SATZ (was du kaufst, Zinsen aufs Guthaben, Kredit); halalEtfsFonds und zinsfreiAbStart der drei vorderen Depots. */}
        <p>
          Als Muslim achtest du beim neuen Depot vor allem darauf, ob es deine Halal ETFs führt und ob dein Guthaben dort ohne Zinsen liegt.
          Beides steht weiter unten für unsere drei vorderen Depots.
        </p>
      </Fliesstext>

      <DasWichtigsteListe punkte={WICHTIGSTES} />

      {/* Wie bei Base44 (Claude-Anleitung): unter dem Kurzüberblick gleich die Tabelle der Schritte, ohne eigene Überschrift. */}
      <RuhigeTabelle
        beschriftung="Die fünf Schritte des Depotübertrags"
        merkmalTitel="Schritt"
        spalten={["Was du tust"]}
        zeilen={[
          { schluessel: "01", merkmal: "01 Neues Depot eröffnen", werte: ["Prüfen, ob es deine Halal ETFs führt, und die Depotnummer notieren"] },
          { schluessel: "02", merkmal: "02 Aufräumen", werte: ["Bruchstücke verkaufen, Sparpläne und offene Limit-Orders beenden"] },
          { schluessel: "03", merkmal: "03 Abrechnungen sichern", werte: ["Kaufabrechnungen und Portfolioauszüge herunterladen"] },
          { schluessel: "04", merkmal: "04 Übertrag beauftragen", werte: ["Den Weg mit dem neuen Broker klären, Antrag ausfüllen, Angaben prüfen"] },
          { schluessel: "05", merkmal: "05 Abwarten und prüfen", werte: ["Einbuchung abwarten, dann die Kaufkurse im neuen Depot prüfen"] },
        ]}
      />

      <Fliesstext>
        {/* VZPDF: „In dieser Zeit können Sie nicht über die übertragenen Wertpapiere verfügen.“ */}
        <p>
          Die ersten vier Schritte erledigst du selbst. Danach arbeiten die Banken, und du wartest, bis deine Papiere im neuen Depot ankommen.
        </p>
      </Fliesstext>

      {/* Elias SEO99-11: „das mit Google auch deutlich weiter oben“; Lage direkt nach dem Text zur Schritt-Tabelle, neuer ruhiger Baustein aus bausteine2. */}
      <GoogleKastenRuhig />

      <section>
        <H2 id="warum">Warum von Trade Republic wechseln?</H2>
        <Fliesstext>
          {/* VZ: „Ein häufiger Grund … ist die Höhe der Gebühren.“; REPO brokerVergleich.ts TR „orderkosten“: „1€“. */}
          <p>
            Die Verbraucherzentrale nennt die Höhe der Gebühren als häufigen Grund für einen Depotwechsel. Bei Trade Republic kostet eine Order{" "}
            {euroText(String(tr.werte.orderkosten ?? ""))}.
          </p>
          {/* REPO brokerVergleich.ts TR halalEtfsFonds „6 von 12“ (Stand 15.09.2026). */}
          <p>
            Für dich als Muslim zählt dazu die Auswahl. Von den {GESAMT} Halal-ETFs und Fonds aus unserem Vergleich kaufst du bei Trade Republic{" "}
            {etf(tr).x}.
          </p>
          {/* REPO anlagenKaufbar.ts: die ersten zwei Halal-ETFs ohne Beleg bei Trade Republic, in der Folge des Depot-Vergleichs. */}
          {TR_FEHLT.length >= 2 && (
            <p>
              Es fehlen zum Beispiel der {etfName(TR_FEHLT[0])} und der {etfName(TR_FEHLT[1])}. Willst du einen davon kaufen, brauchst du ein
              anderes Depot.
            </p>
          )}
          {/* REPO zinsHinweise.ts trade-republic (Ampel „gut“): „Trade Republic zahlt Zinsen auf dein Cash erst, wenn du die Zinsfunktion in der App einschaltest. Lass sie aus.“ */}
          {zinsHinweis("depot", tr) && <p>Ohne Zinsen nutzen kannst du Trade Republic auch. {zinsHinweis("depot", tr)}</p>}
        </Fliesstext>
      </section>

      <section>
        <H2 id="wohin">Worauf achtest du beim neuen Depot?</H2>
        <Fliesstext>
          {/* REPO depotRatgeber.ts DEPOT_HALAL_SATZ, wortgleich wie im Depot-Vergleich. */}
          <p>{DEPOT_HALAL_SATZ}</p>
          <p>In der Tabelle stehen die drei vorderen Depots aus unserem Depot-Vergleich, mit dem, was für dich beim Umzug zählt.</p>
        </Fliesstext>
        <RuhigeTabelle
          beschriftung="Die drei vorderen Depots: deine Halal-ETFs von Trade Republic, Zinsen, Kosten und wie der Übertrag zu ihnen läuft"
          spalten={drei.map((d) => d.anbieter.name)}
          zeilen={depotZeilen}
          quelle={
            <span className="flex flex-wrap items-center gap-x-2">
              <Werbung />
              <span>* Eröffnest du über meinen Link ein Depot, bekomme ich eine Provision, ohne Mehrkosten für dich.</span>
            </span>
          }
        />
        <Fliesstext>
          {/* REPO brokerVergleich.ts: Stände 15.09. bis 11.11.2026; depotgebuehr „0€“ bei allen drei; TR „6 von 12“ und „orderkosten“ „1€“ (Prüfer L3). */}
          <p>
            Zahlen aus unserem Depot-Vergleich, nachgesehen zwischen September und November 2026.
            {DEPOT_FREI_ALLE ? " Das Depot selbst kostet bei allen drei 0 € im Jahr." : ""} Bei Trade Republic sind es {etf(tr).x} von{" "}
            {etf(tr).y} Halal-ETFs und Fonds, eine Order kostet dort {euroText(String(tr.werte.orderkosten ?? ""))}.
          </p>
          {/* Wortgleich wie im Depot-Vergleich (REPO reihenfolgeText.ts SPITZE_SATZ_DEPOT), Prüfer S6. */}
          <p>{SPITZE_SATZ_DEPOT}</p>
        </Fliesstext>

        <H3>Führt das neue Depot deine Halal ETFs?</H3>
        <Fliesstext>
          {/* FTDW: „Die meisten Banken und Broker akzeptieren nur Wertpapiere, die bei ihnen handelbar sind“ / „Prüfe daher vor dem Depotwechsel, ob Deine Wertpapiere beim neuen Anbieter handelbar sind.“ */}
          <p>
            Ein Broker nimmt beim Übertrag meist nur an, was er selbst handelt. Die erste Zeile der Tabelle zeigt dir, welche deiner Halal ETFs
            von Trade Republic mitkommen.
          </p>
          {/* FTDW: Sparplan beim alten Depot beenden und beim neuen neu erstellen. Ob es den Sparplan auf jeden ETF gibt, steht für S Broker nicht in unseren Daten (sparplanAuf null), darum als Auftrag an den Leser. */}
          <p>Sparst du monatlich in einen Halal ETF, sieh vorher nach, ob es dafür im neuen Depot einen Sparplan gibt.</p>
        </Fliesstext>

        <H3>Liegt dein Guthaben dort ohne Zinsen?</H3>
        <Fliesstext>
          {/* REPO zinsfreiAbStart „gut“ bei allen drei (Zeile „Ohne Zinsen nutzbar“ im Depot-Vergleich), zinsHinweis je Haus in der Zelle. */}
          {OHNE_ZINSEN_ALLE && (
            <p>Alle drei kannst du ohne Zinsen nutzen. Was du dafür tust, steht in der Tabelle in der Zeile „Ohne Zinsen nutzbar“.</p>
          )}
          {/* REPO zinsHinweise.ts KREDIT_SACHE flatex, wortgleich (kreditAbStart „teils“, Beleg flatex.de Wertpapierkredite 12.10.2026). */}
          {drei.map((d) => {
            const s = kreditSache(d.anbieter);
            return s ? <p key={d.anbieter.id}>{s}</p> : null;
          })}
        </Fliesstext>
      </section>

      {/* Versuch SEO99-11 (Elias: „Das Match einmal auch mal reinpacken. Und dann können wir gucken, ob das vielleicht nicht auch was
          ausmacht“): Match-Animation statt des blauen Aufruf-Blocks; die zwei anderen Muster behalten den blauen Block. Der Satz darunter
          sagt, was nach dem Klick kommt (SEO99-01: „Die Leute sollen wissen, okay, wenn ich klicke, welcher Step kommt“). Wortlaut nach
          CheckEinstieg SATZ (Elias RN16-19: „Nach ein paar Fragen weißt du, welcher Anbieter am besten zu deinen Halal-Wünschen passt“),
          Zahl der Depots aus halalFinanzCheckKern (DEPOTS_GETESTET), „Ersatz für Trade Republic“ wie im Ergebnis des Checks. */}
      <MatchAufruf id="match-depot" titel="Finde das Depot, das zu dir passt" art="depot" seite={PFAD} stelle="im-text" />
      <p className="mt-3 max-w-[664px] text-[16px] leading-[25px] text-foreground">
        Der Knopf öffnet unseren kostenlosen Check, ohne Anmeldung. Gib dort Trade Republic als dein Depot an. Nach ein paar Fragen weißt du,
        welches von {DEPOTS_GETESTET} Depots am besten zu deinen Halal-Wünschen passt.
      </p>

      <section>
        <H2 id="fuenf-schritte">Depotübertrag Trade Republic in fünf Schritten</H2>
        <Fliesstext>
          <p>So ziehst du deine Wertpapiere von Trade Republic in dein neues Depot.</p>
        </Fliesstext>

        <SchrittKopf id="schritt-1" nummer={1} titel="Neues Depot eröffnen und Depotnummer notieren" />
        <Fliesstext>
          {/* FTDW: „Prüfe daher vor dem Depotwechsel, ob Deine Wertpapiere beim neuen Anbieter handelbar sind.“ */}
          <p>
            Eröffne zuerst dein neues Depot. Prüf vorher, ob es deine Halal ETFs und deine anderen Wertpapiere handelt, wie oben beschrieben.
          </p>
          {/* Tabelle oben, Zeile „Ohne Zinsen nutzbar“ (zinsHinweis, kreditKurz). */}
          <p>Was du bei Zinsen und Kredit einstellst, steht für unsere drei vorderen Depots in der Tabelle oben.</p>
          {/* SBP: „Im nächsten Schritt gibst du die Empfängerdaten deines … Depots ein.“; FTTR (Formular): „Du trägst nur noch Deine neue Depotnummer ein.“ */}
          <p>Notier dir danach die Depotnummer deines neuen Depots. Du trägst sie im Antrag als Empfänger ein.</p>
        </Fliesstext>
        {/* Bild entfernt (Prüfer S5, L4). Hierher kommt: Elias' Bildschirmfoto der App seines neuen Brokers mit der Depotnummer, Nummer geschwärzt. */}

        <SchrittKopf id="schritt-2" nummer={2} titel="Bruchstücke verkaufen und Sparpläne beenden" />
        <Fliesstext>
          {/* FTTR: „beispielsweise 4,7 oder 0,9 Anteile eines Wertpapiers“; TRSUP: „Nur ganze Aktien bieten Stimmrechte und können an andere Depots übertragen werden.“ */}
          <p>
            Über Sparpläne kaufst du bei Trade Republic oft Bruchteile, etwa 4,7 Anteile. Laut Trade Republic können nur ganze Aktien an andere
            Depots übertragen werden.
          </p>
          {/* FTTR: „Diese musst Du daher vorher bei Deinem alten Anbieter verkaufen.“ */}
          <p>Willst du bei Trade Republic ganz aufhören, verkaufst du die Bruchstücke vorher.</p>
          {/* FTTR: „Beende Sparpläne oder offene Limit-Orders im alten Depot, wenn Du die betreffenden Wertpapiere übertragen willst.“ / „Was Du bisher im Rahmen des Sparplans gekauft hast, gilt als Dein normaler Wertpapierbestand“ */}
          <p>
            Beende auch die Sparpläne auf deine Halal ETFs und offene Limit-Orders für die Papiere, die umziehen. Was dein Sparplan bisher
            gekauft hat, ist normaler Bestand und zieht mit um.
          </p>
        </Fliesstext>
        {/* Bild entfernt (Prüfer S5, L4). Hierher kommt: Elias' Bildschirmfoto einer Position im Trade-Republic-Portfolio mit Nachkommastellen in der Stückzahl. */}

        <SchrittKopf id="schritt-3" nummer={3} titel="Kaufabrechnungen sichern" />
        <Fliesstext>
          {/* FTTR: „Du findest sie unter „Dokumente“, wenn Du auf Dein Profil … in der App klickst und runterscrollst. Relevant für Dein Depot sind die „Portfolioauszüge“.“ Links oder rechts oben ist strittig (FTTR „oben links“, SBP „oben rechts“), darum ohne Ortsangabe. Foto und Menüname von Elias. */}
          <p>
            Lade deine Kaufabrechnungen und Portfolioauszüge herunter. Laut Finanztip findest du sie in der App in deinem Profil unter{" "}
            <F>Dokumente</F>.
          </p>
          {/* FTTR: „nach der Depotkündigung hast Du oft keinen Zugriff mehr auf Dein Postfach. Die Abrechnungen brauchst Du, um die steuerlichen Einstandskurse … nachweisen zu können“ */}
          <p>
            Nach einer Kündigung kommst du oft nicht mehr an dein Postfach. Mit den Abrechnungen weist du später nach, zu welchen Kursen du
            gekauft hast.
          </p>
        </Fliesstext>
        {/* Bild entfernt. Hierher kommt: Elias' Bildschirmfoto von Profil, Dokumente mit den Portfolioauszügen in seiner Trade-Republic-App. */}

        <SchrittKopf id="schritt-4" nummer={4} titel="Übertrag beauftragen" />
        <H4>Welchen Weg nimmst du?</H4>
        <Fliesstext className="mt-0">
          {/* VZPDF: „Manche Institute bieten einen Depot-Umzugsservice an … Sie können den Übertrag der Wertpapiere aber auch selbst bei Ihrem alten Anbieter veranlassen.“ */}
          <p>
            Für den Auftrag gibt es zwei Wege. Manche Broker bieten einen Umzugsservice an. Du kannst den Übertrag aber auch selbst bei Trade
            Republic veranlassen.
          </p>
          {/* FTTR: „Willst Du von Trade Republic zu einem anderen Depotanbieter wechseln, nutzt Du dafür am besten das Formular des neuen Anbieters.“ */}
          <p>
            Welcher Weg bei Trade Republic gilt, beschreiben die Ratgeber nicht gleich. Finanztip rät auf seiner Seite zu Trade Republic zum
            Formular deines neuen Brokers.
          </p>
          {/* FTDW: „Manche Depotanbieter wie Trade Republic bestehen darauf, dass Du ihr eigenes Formular nutzt, wenn Du Wertpapiere von ihnen weg übertragen willst.“
              Ebenso SBP: „Der Depotübertrag muss zwingend bei Trade Republic erfasst und beauftragt werden.“ Trade Republics eigene Hilfe ließ sich am 02.12.2026 nicht lesen
              (support.traderepublic.com leitet auf die allgemeine Support-Seite um). Foto und Menüname von Elias: ob und wo die App einen Wertpapierübertrag nach außen anbietet. */}
          <p>
            In seinem Ratgeber zum Depotwechsel schreibt Finanztip dagegen, dass Trade Republic auf dem eigenen Formular besteht. Frag deshalb
            vorher deinen neuen Broker, welchen Weg er vorsieht.
          </p>
          {/* FTTR: „Hat dieser keines, kannst Du Dich auch an den Kundenservice von Trade Republic wenden. Dort erhältst Du dann ein Formular zum Wechsel. Das kannst Du ausdrucken, unterschreiben und dann eingescannt per E-Mail an Trade Republic senden.“ */}
          <p>
            Hat dein neuer Broker kein Formular, bekommst du eins beim Kundenservice von Trade Republic. Du unterschreibst es und schickst es
            eingescannt per Mail an Trade Republic.
          </p>
        </Fliesstext>
        <H4>Was trägst du im Antrag ein?</H4>
        <Fliesstext className="mt-0">
          {/* SBP: „ob du dein gesamtes Depot oder nur einzelne Positionen übertragen möchtest“ / „die Empfängerdaten“; FTDW: „solltest Du die Angaben in Deinem Wechselantrag sorgfältig prüfen“ */}
          <p>
            Im Antrag legst du fest, ob dein ganzes Depot umzieht oder nur einzelne Papiere. Als Empfänger trägst du dein neues Depot aus Schritt
            01 ein.
          </p>
          <p>Prüf alle Angaben genau, bevor du den Antrag abschickst. So verzögert sich der Übertrag nicht wegen eines Tippfehlers.</p>
          {/* ESTG Abs. 3 Satz 6: „Überträgt der Gläubiger … vollständig auf ein anderes Depot, hat die abgebende auszahlende Stelle … auf Verlangen des Gläubigers … die Höhe des nicht ausgeglichenen Verlusts mitzuteilen“ */}
          <p>
            Ziehst du alle Wertpapiere um, kann dein Verlusttopf mit. Darin merkt sich die Bank Verluste und verrechnet sie mit späteren Gewinnen.
            Das musst du bei der Bank verlangen.
          </p>
        </Fliesstext>
        {/* Bild entfernt (Prüfer S2, S5). Hierher kommen: Elias' Bildschirmfotos aus seiner Trade-Republic-App vom Weg zum Übertrag nach außen
            (falls es ihn gibt) und von der Wahl „ganzes Depot oder einzelne Positionen“ mit Empfängerdaten, Nummern geschwärzt, nicht absenden. */}

        <SchrittKopf id="schritt-5" nummer={5} titel="Einbuchung abwarten und Kaufkurse prüfen" />
        <Fliesstext>
          {/* VZPDF: „Also sind weder Käufe noch Verkäufe möglich.“ */}
          <p>Jetzt arbeiten die Banken. In dieser Zeit kannst du die Papiere, die umziehen, weder kaufen noch verkaufen.</p>
          {/* ESTG Abs. 2 Satz 3 (Anschaffungsdaten mitteilen); FTDW: „Der Übertrag der Einstandskurse geschieht getrennt von den Wertpapieren … erst ein paar Tage nach den Papieren“ */}
          <p>
            Sind die Papiere im neuen Depot, prüf die Kaufkurse. Die alte Bank muss sie der neuen mitteilen, oft kommen sie ein paar Tage nach den
            Papieren.
          </p>
          {/* FTDW: „frag nach drei Wochen bei der abgebenden Bank nach. Sie muss Dir erklären, woran es liegt und ist auch erster Ansprechpartner, wenn etwas nicht korrekt übertragen wurde.“ */}
          <p>
            Stimmt ein Kurs nicht, wendest du dich zuerst an die abgebende Bank, also an Trade Republic. Deine Abrechnungen aus Schritt 03 zeigen
            den richtigen Kurs.
          </p>
          {/* FTDW: „Dafür musst Du nicht warten, bis das Wertpapier dort eingebucht wurde. Denn ein Wertpapiersparplan bezieht sich immer auf zukünftige Käufe“ */}
          <p>
            Deinen Sparplan auf den Halal ETF legst du im neuen Depot neu an. Dafür musst du nicht warten, bis die Papiere eingebucht sind, denn
            ein Sparplan betrifft nur künftige Käufe.
          </p>
        </Fliesstext>
        <H4>Was, wenn der Übertrag länger dauert?</H4>
        <Fliesstext className="mt-0">
          {/* FTDW: „Die größte deutsche Verwahrstelle ist Clearstream … Ist ein Wertpapier dort hinterlegt, klappt der Übertrag in der Regel sehr schnell“ */}
          <p>
            Wie schnell es geht, hängt davon ab, wo deine Wertpapiere lagern. Liegen sie bei Clearstream, der größten deutschen Verwahrstelle,
            klappt der Übertrag laut Finanztip meist schnell.
          </p>
          {/* FTTR: „Laut Bafin kommt es vor allem dann zu Verzögerungen, wenn ausländischer Partner beteiligt sind“ / „So stimmen Depotanbieter die Lieferwege einer Wertpapierübertragung per manuell verfassten E-Mails mit Abwicklungsdienstleistern im Ausland ab.“ */}
          <p>
            Langsamer wird es, wenn Stellen im Ausland beteiligt sind. Laut BaFin stimmen Banken solche Überträge oft noch per Mail von Hand ab.
          </p>
        </Fliesstext>
        {/* Bild entfernt. Hierher kommt: Elias' Bildschirmfoto einer Bestätigung oder eines Status des Übertrags (Mail oder App), falls es eins gibt. */}
      </section>

      <AufrufBlock
        variante="zeile"
        titel="Noch unsicher, welches Depot es wird?"
        satz="Im Depot-Vergleich siehst du alle Depots nebeneinander."
        knopfText="Depots vergleichen"
        ziel="/vergleich/depot"
      />

      <section>
        <H2 id="danach">Kündigst du Trade Republic danach?</H2>
        <Fliesstext>
          {/* VZPDF Schritt 4: „Schließen Sie das alte Depot nach dem Wechsel. Nach dem Übertrag Ihrer Wertpapiere können Sie das Depot bei Ihrer alten Bank … kündigen.“ / „Die Fristen für eine Kündigung des alten Depots entnehmen Sie bitte dem Depotvertrag.“ */}
          <p>
            Ob du dein Depot bei Trade Republic danach kündigst, entscheidest du selbst. Die Verbraucherzentrale nennt die Kündigung als letzten
            Schritt, nach dem Übertrag.
          </p>
          {/* VZPDF (Fristen im Depotvertrag); FTTR: „nach der Kündigung kommst Du nicht mehr an sie heran“ */}
          <p>Die Frist steht in deinem Depotvertrag. Sichere vorher deine Kaufabrechnungen wie in Schritt 03.</p>
        </Fliesstext>
        <H3>Und wenn du dein Konto bei Trade Republic behältst?</H3>
        <Fliesstext>
          {/* TRZINS: „Aktiviere die Zinsfunktion in der App und erhalte Zinsen auf dein gesamtes Cash.“; REPO zinsHinweise trade-republic „Lass sie aus.“ Ob das Guthaben beim Übertrag mitgeht, steht in keiner Quelle (Frage an Elias). */}
          <p>Dann sieh nach, ob die Zinsfunktion aus ist. Zinsen gibt es dort nur, wenn du sie einschaltest.</p>
          {/* TRZINS: „indem du zum Tab „Cash“ > Kachel „Zinsen“ > „Verwalten“ > „Deaktivieren“ navigierst. Wenn du sie deaktivierst, erhältst du auf nicht investiertes Cash keine Zinsen mehr.“ */}
          <p>
            Abschalten kannst du sie laut Trade Republic unter <F>Cash</F>, dann die Kachel <F>Zinsen</F>, dann <F>Verwalten</F> und{" "}
            <F>Deaktivieren</F>. Danach bekommst du auf nicht investiertes Cash keine Zinsen mehr.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id="fehler">Typische Fehler beim Übertrag</H2>
        <Fliesstext>
          <ul>
            {/* FTDW und FTTR beschreiben den Weg verschieden, siehe Schritt 04. */}
            <li>Den Weg nicht vorher mit dem neuen Broker klären.</li>
            {/* FTDW: nur Handelbares; REPO anlagenKaufbar.ts (welche Halal-ETFs wo). */}
            <li>Ins neue Depot ziehen, ohne zu prüfen, ob es deine Halal ETFs führt.</li>
            {/* TRSUP, FTTR */}
            <li>Bruchstücke vergessen. Sie ziehen nicht mit um.</li>
            {/* FTTR: Sparpläne beenden */}
            <li>Den Sparplan bei Trade Republic weiterlaufen lassen.</li>
            {/* FTDW: „Wertpapiere, die Du zeitnah verkaufen willst, solltest Du nicht übertragen.“ */}
            <li>Ein Papier übertragen, das du in den nächsten Wochen verkaufen willst.</li>
            {/* FTTR: Kaufabrechnungen vor der Kündigung sichern */}
            <li>Das alte Depot kündigen, bevor die Kaufabrechnungen gesichert sind.</li>
            {/* REPO zinsHinweise trade-republic „Lass sie aus.“ */}
            <li>Das Konto bei Trade Republic behalten und die Zinsfunktion dort anlassen.</li>
          </ul>
        </Fliesstext>
      </section>

      <section>
        <H2 id="haeufige-fragen">Häufige Fragen</H2>
        <FragenOffen fragen={FRAGEN} />
      </section>
      <Autorbox />
    </BeitragsRahmen>
  </main>
);

export default TradeRepublicDepotuebertrag;
