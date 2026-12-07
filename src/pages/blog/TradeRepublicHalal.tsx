import { Fragment, type ReactNode } from "react";
import Seo from "@/components/Seo";
import { BIO, ExternLink, INSTAGRAM, LINKEDIN_FIRMA, PROFILE, SITE, TL, YOUTUBE } from "@/components/blog/bausteine";
import { Fliesstext, FragenOffen, H2, H3, MATCH_ZIEL, RuhigeTabelle, TOP3_ZIEL, brotkrumenSchema, faqSchema, topDrei, type Frage } from "@/components/blog/bausteine2";
import {
  Base44Aufruf,
  Base44AufrufRechts,
  Base44Eintrag,
  Base44Inhalt,
  Base44Kopf,
  Base44Link,
  Base44SatzAufruf,
  Base44Schluss,
  Base44Seite,
  Base44TitelbildFoto,
  PartnerHinweis,
  SELBSTTEST_TEXT,
  type EintragFoto,
  type InhaltEintrag,
  selbsttestTitel,
} from "@/components/blog/bestenlisteBase44";
import { ANKER_VERGLEICH } from "@/data/ankertexte";
import { kostenKurz } from "@/data/kostenKurz";
import { TITELBILD } from "@/data/titelbilder";
import { DEPOT_HALAL_SATZ, anzahl, depotAnzahl, depotOhneZinsen, depotReihe, tradeRepublic } from "@/data/depotRatgeber";
import { kreditSache, zinsHinweis } from "@/data/zinsHinweise";
import { FLATEX_RISIKO, flatexWertHinweis, istFlatexDepot, istFlatexLink } from "@/data/flatexHinweise";
import { DERIVATE, KREDIT_MARGIN, ZINS_RIBA, ZINS_SPENDEN } from "@/data/halalDepotSaetze";
import type { RohAnbieter } from "@/data/vergleichHelfer";
import { fotoDa } from "@/lib/blogFotos";
import { beitragName } from "@/data/wissenBeitraege";

/**
 * C5 „Ist Trade Republic halal? Erfahrungen 2026 mit Zinsen, Kosten und Halal ETFs“, erstes Muster der Art „Erfahrung und Deep Dive“ (SEO103 Nacht, 04.12.2026).
 *
 * Bauvorschrift: ~/Desktop/0_ABLAGE/AgenticOS/AgenticOS/data/seo/ENDSYSTEM.md, Abschnitt 1 und 2.4:
 *  (a) H1 wortgleich die Karte C5 der Themenliste (THEMEN Z. 559). Der Title-Tag ist kürzer (P3: unter 60), beginnt mit der Frage.
 *  (c) Reihenfolge: Kopf, Einstieg, Aufruf 1 (Platz der Marke und Top 3), H2 „Kurz gesagt“ mit kleiner Tabelle, Aufruf 2 (Selbsttest), H2 „Was ist Trade Republic?“,
 *      H2 „Was du bekommst“, [H2 „Was Nutzer sagen“ fehlt: keine echte Quelle], [H2 „Meine Erfahrung“ fehlt: Elias liefert die eigenen App-Bilder erst],
 *      H2 „Passt Trade Republic zu dir als Muslim?“, H2 „Alternativen aus unserem Vergleich“ mit Aufruf 3, H2 „Fazit“, H2 „Häufige Fragen“, Schluss.
 *  (d) Tabelle „Kurz gesagt“: Kosten, Zinsen aufs Guthaben (abschaltbar), Halal-Auswahl (Platz im Vergleich steht im Text, nicht in der Tabelle).
 *  (f) Titelbild: Startseite von Trade Republic (Elias' Foto SEO99-11, ohne Zinswerbung) im Rahmen der anderen Titelbilder (20 px Rand am Handy, R1.17).
 *
 * Halal: kein eigenes Urteil. Die Antwort auf die Frage im Titel steht nur aus den Daten des Depot-Vergleichs (zinsfreiAbStart „gut“ mit Beleg der Zinsseite
 * von Trade Republic, Zählungen mit Beleg der Wertpapierliste) und den geprüften Sätzen (DEPOT_HALAL_SATZ, halalDepotSaetze.ts, zinsHinweis). Trade Republic wird
 * nicht schlechtgeredet: Es geht ohne Zinsen, der Haken ist die Auswahl.
 *
 * B1 Paket 1 (Top-Level-Plan v2, 05.12.2026, S/umstellen.tsv Z. 2 und 3): /blog/trade-republic-alternative und diese Seite sind eine Seite.
 * Hauptwort „trade republic halal“ (20), Title „Trade Republic halal? Zinsen abschalten, 6 Alternativen“, H1 nach Plan. H2 nach den gemessenen
 * Wörtern: „Trade Republic Zinsen deaktivieren“ (90), „Trade Republic Alternative“ (1.600), „Ist Trade Republic halal?“ (20) und die KI-Frage
 * „Was ist eine gute Trade Republic Alternative für Muslime?“ mit Antwort-Satz. Der erste Absatz beantwortet die Zinsfrage mit dem Beleg der
 * Zinsseite von Trade Republic (quellen.zinsfreiAbStart.url). Die alte Adresse leitet hierher (routen.ts weiterleitungen, seo: true).
 *
 * B3 (Prüfung 8, M2, 05.12.2026; Elias SEO106-21: kaufnahe Seiten zuerst, wer „Trade Republic halal“ sucht, soll von hier in den Depot-Vergleich und zum Anbieter):
 * der Abschnitt „Trade Republic Alternative“ trägt wieder, was die alte Seite /blog/trade-republic-alternative hatte (Stand 9990c283): je Depot ein Eintrag
 * in der Bauart der Bestenlisten (Base44Eintrag) mit Partnerlink aus den Daten, dem Zins-Satz aus `zinsHinweis` (was dort mit Zinsen ist und was du
 * einstellst), dem Kredit-Satz aus `kreditSache` und den flatex-Auflagen (financeAds: kein „am besten für“, Fußnoten, Risikohinweis am Link); dazu
 * „Welche Trade Republic Alternative passt zu dir?“, „Apps wie Trade Republic“, zwei Fragen und die ItemList. Der Depot-Vergleich ist nach der Antwort
 * im Einstieg, in der Mitte der Liste, in der Antwort auf die KI-Frage und im Fazit verlinkt. Kein eigenes Urteil, ob Trade Republic halal ist.
 */

const PFAD = "/blog/trade-republic-halal";
const URL_VOLL = `${SITE}${PFAD}`;
const DEPOT = "/vergleich/depot";
/** SEO107 Regel 7: Rubrik über die Props an den Kopf, dieselbe Stufe im Schema der Brotkrumen. */
const RUBRIK = { rubrik: "Depot", ziel: DEPOT };
const VEROEFFENTLICHT = { text: "04.12.2026", iso: "2026-12-04T09:00:00+01:00" };
const AKTUALISIERT = { text: "07.12.2026", iso: "2026-12-07T09:00:00+01:00" };
/** Stand der Vergleichsdaten in den Tabellen (Daten zuletzt am 06.12.2026 gesammelt, am 07.12.2026 nicht neu erhoben); AKTUALISIERT ist das Datum der Textänderung. */
const DATEN_STAND = "06.12.2026";
const RECHTSHINWEIS =
  "Dieser Beitrag dient zu Bildungszwecken, ist keine Fatwa und keine Anlageberatung. Zahlen und Reihenfolge stammen aus unserem Depot-Vergleich. Investitionen in Wertpapiere sind mit Risiken verbunden, bis hin zum Totalverlust.";

const TABELLE_KLASSE =
  "[&_tbody_th]:font-medium [&_tbody_th]:text-[hsl(var(--blog-dunkel))] dark:[&_tbody_th]:text-foreground [&_figcaption]:mt-3 [&_figcaption]:text-[16px] [&_figcaption]:leading-6 [&_figcaption]:text-[hsl(var(--blog-text))]";

/* ------------------------------------------------------------------ */
/* Daten                                                               */
/* ------------------------------------------------------------------ */

const must = <T,>(x: T | null | undefined, was: string): T => {
  if (x == null) throw new Error(`Daten fehlen: ${was}`);
  return x;
};
export const tr = must(tradeRepublic as RohAnbieter | undefined, "Trade Republic im Depot-Vergleich");
const platz = (a: RohAnbieter) => depotReihe.findIndex((x) => x.id === a.id) + 1;
export const TR_PLATZ = platz(tr);
const trE = must(anzahl(tr, "halalEtfsFonds"), "Halal ETFs Trade Republic");
const trS = must(anzahl(tr, "halalSukuk"), "Sukuk Trade Republic");
const trG = must(anzahl(tr, "halalEdelmetalle"), "ETCs Trade Republic");
const euroWert = (s: unknown) => String(s ?? "").replace(/\s?€/g, " €");
const zinsTr = zinsHinweis("depot", tr) ?? "";
const reihe = (teile: string[], und = "und") => (teile.length > 1 ? `${teile.slice(0, -1).join(", ")} ${und} ${teile[teile.length - 1]}` : (teile[0] ?? ""));

/** „Kaufbar: …“ und „Nicht im Angebot: …“ aus dem Beleg der Wertpapierliste von Trade Republic (quellen.halalEtfsFonds.hinweis). */
const teil = (feld: "halalEtfsFonds" | "halalSukuk", art: "Kaufbar" | "Nicht im Angebot") => {
  const h = String(tr.quellen?.[feld]?.hinweis ?? "");
  const m = art === "Kaufbar" ? /Kaufbar: (.*?)\.(?: Nicht im Angebot:|$)/.exec(h) : /Nicht im Angebot: (.*?)\.?$/.exec(h);
  return m ? m[1].split(", ") : [];
};
export const TR_ETFS = teil("halalEtfsFonds", "Kaufbar");
const TR_FEHLT = teil("halalEtfsFonds", "Nicht im Angebot");
const TR_SUKUK = teil("halalSukuk", "Kaufbar");

const RHYTHMUS: Record<string, string> = { Woche: "jede Woche", Zweiwöchentlich: "alle 2 Wochen", Monat: "jeden Monat", Quartal: "jedes Quartal", Halbjahr: "jedes Halbjahr", Jahr: "einmal im Jahr" };
const rhythmus = reihe(String(tr.werte.intervalle ?? "").split(", ").map((w) => RHYTHMUS[w] ?? w), "oder");
const sparrate = /^([\d.,]+)\s?€ bis ([\d.,]+)\s?€$/.exec(String(tr.werte.sparrate ?? ""));
const sterne = (s: unknown) => String(s ?? "").replace(" / 5", "");

const nr1 = topDrei()[0];
const NR_EINS = nr1.anbieter;
const NR_EINS_LOGO = { id: NR_EINS.id, name: NR_EINS.name, domain: NR_EINS.domain };
const nrEinsE = must(anzahl(NR_EINS, "halalEtfsFonds"), "Halal ETFs der Nr. 1");
const VORAN = depotReihe.slice(0, TR_PLATZ - 1);
/** B1: die sechs Depots vor Trade Republic als „Trade Republic Alternative“ (wie bisher /blog/trade-republic-alternative, MAX_LISTE 6). */
export const MAX_LISTE = 6;
export const ALTERNATIVEN: RohAnbieter[] = VORAN.slice(0, MAX_LISTE);
const N = ALTERNATIVEN.length;
const platzIm = (a: RohAnbieter) => depotReihe.findIndex((x) => x.id === a.id) + 1;
const etfVon = (a: RohAnbieter) => must(anzahl(a, "halalEtfsFonds"), `Halal ETFs ${a.name}`);
const sukukVon = (a: RohAnbieter) => must(anzahl(a, "halalSukuk"), `Sukuk ${a.name}`);
const etcVon = (a: RohAnbieter) => must(anzahl(a, "halalEdelmetalle"), `ETCs ${a.name}`);
const etfPhrase = (a: RohAnbieter) => (etfVon(a).x === etfVon(a).y ? `alle ${etfVon(a).y}` : `${etfVon(a).x} der ${etfVon(a).y}`);
const sukukPhrase = (a: RohAnbieter) => (sukukVon(a).x === sukukVon(a).y ? `alle ${sukukVon(a).y}` : `${sukukVon(a).x} der ${sukukVon(a).y}`);
/** Sprungmarke je Depot (wie auf der alten Seite): „s-broker“, „smartbroker-plus“, „flatex“ … */
const kurzId = (a: RohAnbieter) => a.id.replace(/-(direkt-)?depot$|-free-broker$/, "");
const ZAHLWORT = ["null", "ein", "zwei", "drei", "vier", "fünf", "sechs", "sieben", "acht", "neun", "zehn", "elf", "zwölf"];
const zahlWort = (n: number) => ZAHLWORT[n] ?? String(n);
const gross = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
/** Kosten ohne Kleingedrucktes (Tor S-KLEINGEDRUCKT): „ab 500 €: 0 €“ wird „von 500 € an kostenlos“, der Betrag bleibt. */
const sauber = (s: string) => s.replace(/\bab ([\d.]+) ?€: ?0 ?€/g, "von $1 € an kostenlos").replace(/\bab ([\d.]+) ?€/g, "von $1 € an");
const order = (a: RohAnbieter) => euroWert(sauber(String(kostenKurz(a.id, "orderkosten") ?? a.werte.orderkosten ?? "")));
const orderZahl = (a: RohAnbieter) => Number((order(a).match(/\d+(?:,\d+)?/)?.[0] ?? "NaN").replace(",", "."));
const euroZahl = (n: number) => `${n.toFixed(2).replace(".", ",").replace(",00", "")} €`;
const sparrateMin = (a: RohAnbieter) => /^([\d.,]+)\s?€/.exec(String(a.werte.sparrate ?? ""))?.[1] ?? "";
const istWoechentlich = (a: RohAnbieter) => /Woche/.test(String(a.werte.intervalle ?? ""));
const istTaeglich = (a: RohAnbieter) => /Tag/.test(String(a.werte.intervalle ?? ""));
const iosZahl = (a: RohAnbieter) => Number(String(a.werte.appIos).replace(",", ".").replace(" / 5", ""));
const zahlDe = (n: number) => String(n).replace(".", ",");
/** Beleg der Zinsfrage: Zinsseite von Trade Republic aus dem Depot-Vergleich. */
export const TR_ZINS_QUELLE = String(tr.quellen?.zinsfreiAbStart?.url ?? "");
/** Wertpapierliste von Trade Republic (Instrument Universe), Quelle der Halal-ETF-, Sukuk- und Gold-Zahlen im Depot-Vergleich. */
export const TR_LISTE_QUELLE = String(tr.quellen?.halalEtfsFonds?.url ?? "");

/** Aussagen, die fest im Text stehen und nur gelten, solange die Daten sie tragen (Test tradeRepublicHalal.test.tsx). */
export const DATEN_AUSSAGEN = {
  /** „Ohne Zinsen nutzbar“: Zins-Ampel grün im Depot-Vergleich */
  ohneZinsen: tr.werte.zinsfreiAbStart === "gut",
  /** „Die Zinsen laufen erst, wenn du sie einschaltest“ (Beleg Zinsseite von Trade Republic) */
  zinsenNurAufWunsch: /Zinsen laufen nicht ohne eigene Aktivierung/.test(String(tr.quellen?.zinsfreiAbStart?.hinweis ?? "")),
  /** Es fehlen die vier HSBC-ETFs, Comgest und Franklin (sechs Namen im Beleg) */
  fehlenVierHsbc: TR_FEHLT.filter((n) => n.startsWith("HSBC")).length === 4 && TR_FEHLT.length === trE.y - trE.x,
  /** Depot und ETF-Sparplan kosten 0 € */
  depotSparplanNull: /^0\s?€$/.test(String(tr.werte.depotgebuehr)) && /^0\s?€$/.test(String(tr.werte.etfSparplanKosten)),
  /** Der Sparplan geht auch jede Woche */
  woechentlich: /Woche/.test(String(tr.werte.intervalle ?? "")),
  /** Die Steuer wird abgeführt */
  steuer: tr.werte.kapest === true,
  /** Die Nr. 1 des Depot-Vergleichs hat mehr Halal ETFs als Trade Republic und einen Partnerlink */
  nrEinsMehrEtfs: nrEinsE.x > trE.x && Boolean(NR_EINS.link),
  /** Trade Republic liegt nicht auf Platz 1 (sonst kein Abschnitt „Alternativen“) */
  nichtPlatzEins: TR_PLATZ > 1,
  /** B1: sechs Alternativen vor Trade Republic, alle mit mehr Halal ETFs und ohne Zinsen nutzbar */
  sechsAlternativen: N === 6 && ALTERNATIVEN.every((a) => etfVon(a).x > trE.x && a.werte.zinsfreiAbStart === "gut"),
  /** B3 (Prüfung 8, M2): bei allen Alternativen hat jede einen Zins-Satz aus den Daten (was dort mit Zinsen ist und was du einstellst) */
  alleMitZinsSatz: ALTERNATIVEN.every((a) => Boolean(zinsHinweis("depot", a))),
};

/* ------------------------------------------------------------------ */
/* Einträge „Trade Republic Alternative“ (B3, Prüfung 8 M2)            */
/* ------------------------------------------------------------------ */

/**
 * „Am besten für“ je Depot wie auf der alten Seite (Seiten-Prüfer SEO82 MUSS 1; Elias SEO102-01: „nicht Best …, sondern am besten für“). Jede Zeile hat
 * eine Bedingung aus den Daten; trifft sie nicht mehr zu, steht die Zahl der Halal ETFs. Nie „du solltest“.
 */
const amBestenFuer = (a: RohAnbieter): string => {
  const e = etfVon(a);
  const bedingt: Record<string, () => string | null> = {
    "s-broker-direkt-depot": () => (e.x / e.y >= 0.9 && orderZahl(a) <= 1 ? "viele Halal ETFs und eine kleine Order" : null),
    // Prüfung 9 S3: ohne Dreierreihe, die Zahl aus den Daten.
    "smartbroker-plus-depot": () => (sukukVon(a).x === sukukVon(a).y && etcVon(a).x === etcVon(a).y ? `alle ${sukukVon(a).y} Sukuk und alle Gold-ETCs in einer App` : null),
    "traders-place-depot": () => (istWoechentlich(a) ? "einen Sparplan jede Woche" : null),
    "trading-212-depot": () => (orderZahl(a) === 0 ? "viele kleine Orders ohne Gebühr" : null),
    "scalable-capital-free-broker": () => (/ETF-Kauf ab [\d.]+\s?€: 0/.test(kostenKurz(a.id, "orderkosten") ?? "") ? "große ETF-Käufe ohne Ordergebühr" : null),
  };
  return bedingt[a.id]?.() ?? `${etfPhrase(a)} Halal ETFs`;
};

/** flatex (financeAds, Mail 30.11.2026, Vault data/vergleiche-ausbau/vg17/flatex-compliance/LIESMICH.md): kein „am besten für“, nur das Merkmal ohne Wertung. */
const merkmalFlatex = (a: RohAnbieter) => `${etfPhrase(a)} Halal ETFs und Fonds`;
const passtText = (a: RohAnbieter) => (istFlatexDepot(a.id) ? merkmalFlatex(a) : amBestenFuer(a));
const passtLabelVon = (a: RohAnbieter) => (istFlatexDepot(a.id) ? "Was Muslime an flatex mögen könnten:" : "Am besten für:");

/** Ein Foto greift nur, wenn die Datei unter public/blog liegt (D11); sonst bleibt die Stelle leer. Bildschirmfotos wie auf der alten Seite. */
const foto = (src: string, alt: string, breite = 1600, hoehe = 816): EintragFoto | null => (fotoDa(src) ? { src, alt, breite, hoehe } : null);
const FOTOS: Record<string, EintragFoto | null> = {
  "s-broker-direkt-depot": foto(
    "/blog/versus/s-broker-startseite.jpg",
    "Startseite von S Broker: Logo oben links, darunter „Neue Konditionen: Jetzt noch günstiger handeln!“ und „Ab 0,95 € pro Trade“",
  ),
  "smartbroker-plus-depot": foto("/blog/versus/smartbroker-plus-startseite.jpg", "Bildschirmfoto der Startseite von Smartbroker+"),
  "flatex-depot": foto("/blog/depot/flatex-startseite.jpg", "Bildschirmfoto der Startseite von flatex"),
  "traders-place-depot": foto("/blog/depot/traders-place-startseite.jpg", "Bildschirmfoto der Startseite von Traders Place"),
  "trading-212-depot": foto("/blog/depot/trading-212-startseite.jpg", "Bildschirmfoto der Startseite von Trading 212"),
  /*
   * SEO112 (Prüfer A M5): Das Scalable-Bild zeigt Altersvorsorge-Werbung („Der neue Ruhestandard“), ENDSYSTEM B6 verbietet sie (Elias SEO99-11: „ohne jetzt dieses Altersvorsorge“).
   * Bis ein neuer Screenshot der Broker-Seite von Scalable vorliegt, bleibt der Eintrag ohne Bild (siehe data/seo/seo108/seo112-bau-a.md).
   */
};

/** Name im Text als Link: Partnerlink aus den Daten mit Sternchen, sonst (Trading 212) der Depot-Vergleich. */
const NameLink = ({ a }: { a: RohAnbieter }) =>
  a.link ? (
    <Base44Link href={a.link} partner>
      {a.name}*
    </Base44Link>
  ) : (
    <Base44Link href={DEPOT}>{a.name}</Base44Link>
  );
const Anker = ({ a }: { a: RohAnbieter }) => (
  <a href={`#${kurzId(a)}`} className="font-semibold text-foreground hover:text-primary">
    {a.name}
  </a>
);

/** Was bei einem Depot fehlt, aus dem Beleg der Halal-ETF-Zeile („Nicht im Angebot: …“). */
const fehlt = (a: RohAnbieter): string[] => {
  const m = /Nicht im Angebot: (.*?)\.?$/.exec(String(a.quellen?.halalEtfsFonds?.hinweis ?? ""));
  return m ? m[1].split(/, /).map((s) => s.replace(/ \(.*\)$/, "")) : [];
};

const eintragsText = (a: RohAnbieter): { absaetze: ReactNode[]; punkte: string[]; kosten: string } => {
  /** Pflicht-Fußnoten von flatex (financeAds) hinter „Depot 0 €“ und „ETF-Sparplan 0 €“, Wortlaut wie im Depot-Vergleich; bei anderen Depots leer. */
  const fussnote = (key: string) => {
    const h = flatexWertHinweis(a.id, key);
    return h ? ` (${h})` : "";
  };
  const zins = zinsHinweis("depot", a) ?? "";
  const kredit = kreditSache(a);
  const f = fehlt(a);
  const spar = sparrateMin(a);
  const sparText = `Sparplan schon mit ${spar} €${istWoechentlich(a) ? `, auch jede Woche${istTaeglich(a) ? " und jeden Tag" : ""}` : ""}`;
  const hsbcAlle = f.length > 0 && f.every((x) => /^HSBC/.test(x));
  const dritter =
    a.id === "scalable-capital-free-broker" && a.werte.handelsplaetze === "DE"
      ? "Du kaufst nur an deutschen Börsen."
      : hsbcAlle
        ? `Es fehlen die ${zahlWort(f.length)} Halal ETFs von HSBC.`
        : f.length === 1
          ? `Es fehlt nur der ${f[0]}.`
          : f.length === 2
            ? `Es fehlen ${f[0]} und ${f[1]}.`
            : f.length > 2
              ? `Es fehlen ${f.length} der ${etfVon(a).y} Halal ETFs und Fonds.`
              : `Alle ${etcVon(a).y} Gold- und Silber-ETCs.`;
  const kosten = [
    `Depot ${euroWert(a.werte.depotgebuehr)}${fussnote("depotgebuehr")}`,
    /^0\s?€$/.test(String(a.werte.etfSparplanKosten)) ? `ETF-Sparplan ${euroWert(a.werte.etfSparplanKosten)}${fussnote("etfSparplanKosten")}` : "",
    `Order ${order(a)}`,
  ]
    .filter(Boolean)
    .join(", ");
  return {
    absaetze: [
      <>
        <NameLink a={a} /> liegt in unserem Vergleich auf Platz {platzIm(a)} von {depotAnzahl}. Dort kaufst du {etfPhrase(a)} Halal ETFs und Fonds, bei Trade Republic {trE.x}.
        {/* flatex (financeAds): am Link zu flatex steht der Risikohinweis, in der Größe des Textes. */}
        {istFlatexLink(a.link) && (
          <>
            {" "}
            <span data-flatex-risiko>{FLATEX_RISIKO}</span>
          </>
        )}
      </>,
      // Zins- und Kredit-Satz stehen so in den Daten (zinsHinweise.ts, Beleg je Anbieter in quellen.zinsfreiAbStart); bei flatex hängt der Kredit-Satz an.
      kredit && a.werte.kreditAbStart === "teils" ? `${zins} ${kredit}` : zins,
    ].filter(Boolean),
    punkte: [`${gross(sukukPhrase(a))} Sukuk, bei Trade Republic ${trS.x}`, sparText, dritter],
    kosten: `${kosten}.`,
  };
};

/* „Welche passt zu dir?“, alles aus den Daten */
const nachEtf = [...ALTERNATIVEN].sort((p, q) => etfVon(q).x - etfVon(p).x || platzIm(p) - platzIm(q));
const nachOrder = [...ALTERNATIVEN].filter((a) => Number.isFinite(orderZahl(a))).sort((p, q) => orderZahl(p) - orderZahl(q) || platzIm(p) - platzIm(q));
const guenstigste = nachOrder.filter((a) => orderZahl(a) === orderZahl(nachOrder[0]));
const naechstTeurer = nachOrder.find((x) => orderZahl(x) > orderZahl(nachOrder[0]));
const zweitguenstigste = naechstTeurer ? nachOrder.filter((a) => orderZahl(a) === orderZahl(naechstTeurer)) : [];
const wocheDepots = ALTERNATIVEN.filter(istWoechentlich);
const alleSukukDepots = ALTERNATIVEN.filter((a) => sukukVon(a).x === sukukVon(a).y);
const mitNull = ALTERNATIVEN.filter((a) => /0 % Zinsen/.test(zinsHinweis("depot", a) ?? ""));
const ohneNull = ALTERNATIVEN.filter((a) => !/0 % Zinsen/.test(zinsHinweis("depot", a) ?? ""));
const bestIos = Math.max(...ALTERNATIVEN.map(iosZahl));
const iosBest = ALTERNATIVEN.filter((a) => iosZahl(a) === bestIos);
const iosTr = iosZahl(tr);
const einsEuroSparplan = ALTERNATIVEN.filter((a) => sparrateMin(a) === "1");

/* ------------------------------------------------------------------ */
/* Titel, Meta                                                         */
/* ------------------------------------------------------------------ */

/**
 * SEO107 Z04 (Bauliste, Hauptwort „trade republic zinsen deaktivieren“, Semrush 90, KD 25; titel.tsv, Zeile /blog/trade-republic-zinsen-deaktivieren): Hauptwort wortgleich vorn in
 * Title-Tag, H1 und erstem Satz (05-system Regel 1). Das Jahr steht nur in der H1 (Regel 4: Muslim-Thema). Vorher (B1 Paket 1): Hauptwort „trade republic halal“ (20 Suchen).
 */
export const TITEL = "Trade Republic Zinsen deaktivieren: ist Trade Republic 2026 dann halal?";
/** Title-Tag unter 60 Zeichen, Hauptwort vorn, ohne Jahr (Regel 4). */
export const TITLE_TAG = "Trade Republic Zinsen deaktivieren: ist es dann halal?";
export const META = `Trade Republic Zinsen deaktivieren: So geht es in der App, das kostet es, und ${trE.x} von ${trE.y} Halal ETFs kaufst du dort. Dazu ${N} Alternativen aus unserem Vergleich.`;

const H = {
  kurz: { id: "kurz-gesagt", text: "Kurz gesagt: Trade Republic für Muslime" },
  was: { id: "was-ist-trade-republic", text: "Was ist Trade Republic?" },
  bekommst: { id: "was-du-bekommst", text: "Was bekommst du bei Trade Republic?" },
  etfs: { id: "halal-etfs-bei-trade-republic", text: "Halal ETFs bei Trade Republic" },
  sukukGold: { id: "islamische-anleihen-und-gold", text: "Islamische Anleihen und Gold" },
  sparplan: { id: "sparplan", text: "Sparplan" },
  kosten: { id: "trade-republic-kosten", text: "Trade Republic Kosten" },
  zinsen: { id: "trade-republic-zinsen-deaktivieren", text: "Wie kannst du bei Trade Republic die Zinsen deaktivieren?" },
  passt: { id: "ist-trade-republic-halal", text: "Ist Trade Republic halal?" },
  kredit: { id: "kredit-und-derivate", text: "Kredit und Derivate" },
  auswahl: { id: "halal-auswahl", text: "Die Halal-Auswahl" },
  alternativen: {
    id: "trade-republic-alternative",
    text: DATEN_AUSSAGEN.sechsAlternativen ? "Gibt es eine Trade Republic Alternative mit mehr Halal ETFs?" : "Welche Trade Republic Alternative gibt es?",
  },
  welche: { id: "welche-alternative-passt", text: "Welche Trade Republic Alternative passt zu dir?" },
  apps: { id: "apps-wie-trade-republic", text: "Apps wie Trade Republic" },
  kiFrage: { id: "gute-trade-republic-alternative", text: "Was ist eine gute Trade Republic Alternative für Muslime?" },
  fazit: { id: "fazit", text: "Fazit" },
  fragen: { id: "haeufige-fragen", text: "Häufige Fragen zu Trade Republic und halal" },
};

const INHALT: InhaltEintrag[] = [
  { id: H.kurz.id, titel: H.kurz.text },
  { id: H.was.id, titel: H.was.text },
  { id: H.bekommst.id, titel: H.bekommst.text },
  { id: H.etfs.id, titel: H.etfs.text, tief: true },
  { id: H.sukukGold.id, titel: H.sukukGold.text, tief: true },
  { id: H.sparplan.id, titel: H.sparplan.text, tief: true },
  { id: H.kosten.id, titel: H.kosten.text, tief: true },
  { id: H.zinsen.id, titel: H.zinsen.text },
  { id: H.passt.id, titel: H.passt.text },
  { id: H.kredit.id, titel: H.kredit.text, tief: true },
  { id: H.auswahl.id, titel: H.auswahl.text, tief: true },
  ...(DATEN_AUSSAGEN.nichtPlatzEins
    ? [
        { id: H.alternativen.id, titel: H.alternativen.text },
        ...ALTERNATIVEN.map((a, i) => ({ id: kurzId(a), titel: `${String(i + 1).padStart(2, "0")}. ${a.name}`, tief: true })),
        { id: H.welche.id, titel: H.welche.text },
        { id: H.apps.id, titel: H.apps.text, tief: true },
        { id: H.kiFrage.id, titel: H.kiFrage.text },
      ]
    : []),
  { id: H.fazit.id, titel: H.fazit.text },
  { id: H.fragen.id, titel: H.fragen.text },
];

/* ------------------------------------------------------------------ */
/* Fragen                                                              */
/* ------------------------------------------------------------------ */

const ZINS_AUS_SCHRITTE = "Öffne in der App den Tab „Cash“, tippe auf die Kachel „Zinsen“, dann auf „Verwalten“ und „Deaktivieren“.";

const FRAGEN: Frage[] = [
  {
    frage: "Ist Trade Republic halal?",
    antwort: [
      `Ein Halal-Urteil gebe ich nicht ab. ${DEPOT_HALAL_SATZ}`,
      `${DATEN_AUSSAGEN.ohneZinsen ? "Du bekommst keine Zinsen, wenn die Zinsfunktion in der App aus ist. " : ""}Dort kaufst du ${trE.x} der ${trE.y} Halal ETFs und Fonds aus unserem Vergleich.`,
    ],
  },
  {
    // SEO107 (ki_fragen der Zeile Z04): die Frage wörtlich, die Antwort im ersten Satz; „Ja“ nur, wo der Beleg der Zinsseite es trägt.
    frage: "Kann ich bei Trade Republic die Zinsen ausschalten?",
    antwort: [`${DATEN_AUSSAGEN.zinsenNurAufWunsch ? "Ja, das geht in der App. " : ""}${ZINS_AUS_SCHRITTE} Danach bekommst du auf Geld, das nicht angelegt ist, keine Zinsen mehr.`],
  },
  {
    frage: "Welche Halal ETFs gibt es bei Trade Republic?",
    antwort: [
      `Du kaufst dort ${trE.x} der ${trE.y} Halal ETFs und Fonds aus unserem Vergleich.`,
      `Es sind ${reihe(TR_ETFS)}.`,
      <>
        Was sie kosten, steht unter <TL to="/blog/halal-etf">{beitragName("/blog/halal-etf")}</TL>.
      </>,
    ],
  },
  {
    frage: "Ist Trade Republic kostenlos?",
    antwort: [
      DATEN_AUSSAGEN.depotSparplanNull
        ? `Fast. Das Depot und der ETF-Sparplan kosten 0 €, eine einzelne Order ${euroWert(tr.werte.orderkosten)}.`
        : `Das Depot kostet ${euroWert(tr.werte.depotgebuehr)}, eine Order ${euroWert(tr.werte.orderkosten)}.`,
    ],
  },
  {
    frage: "Reicht es, die Zinsen von Trade Republic zu spenden?",
    antwort: [`${ZINS_SPENDEN} Lass die Zinsfunktion aus.`],
  },
  // B3 (Prüfung 8, M2): die zwei Fragen der alten Seite /blog/trade-republic-alternative, Zahlen und Namen aus den Daten.
  ...(DATEN_AUSSAGEN.nichtPlatzEins && DATEN_AUSSAGEN.alleMitZinsSatz && mitNull.length > 0 && ohneNull.length > 0
    ? [
        {
          frage: "Zahlt eine Trade Republic Alternative Zinsen?",
          antwort: [
            `Bei ${reihe(mitNull.map((a) => a.name))} hat dein Guthaben 0 % Zinsen. Bei ${reihe(ohneNull.map((a) => a.name))} lässt du die Zinsen aus. Was du dafür tust, steht oben bei jedem Depot.`,
          ],
        },
      ]
    : []),
  {
    frage: "Kann ich Trade Republic behalten und ein zweites Depot eröffnen?",
    antwort: ["Ja. Du eröffnest das zweite Depot und behältst bei Trade Republic, was du schon hast."],
  },
];

/* ------------------------------------------------------------------ */
/* Schema                                                              */
/* ------------------------------------------------------------------ */

const TITELBILD_DATEI = TITELBILD.erfahrungTradeRepublic;

const graph = () => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BlogPosting",
      "@id": `${URL_VOLL}#beitrag`,
      headline: TITEL,
      description: META,
      image: `${SITE}${TITELBILD_DATEI.src}`,
      mainEntityOfPage: URL_VOLL,
      url: URL_VOLL,
      author: { "@id": `${SITE}/ueber-mich#elias` },
      publisher: { "@id": `${SITE}/#organization` },
      isPartOf: { "@type": "Blog", "@id": `${SITE}/blog#blog`, name: "finanzmuslim Blog", url: `${SITE}/blog` },
      about: { "@type": "Organization", name: "Trade Republic", url: "https://traderepublic.com" },
      datePublished: VEROEFFENTLICHT.iso,
      dateModified: AKTUALISIERT.iso,
      inLanguage: "de",
    },
    // B3 (Prüfung 8, M2): die Alternativen als Liste in der Reihenfolge des Depot-Vergleichs, wie auf der alten Seite.
    ...(DATEN_AUSSAGEN.nichtPlatzEins
      ? [
          {
            "@type": "ItemList",
            "@id": `${URL_VOLL}#liste`,
            name: `Trade Republic Alternative: ${N} Depots aus unserem Vergleich`,
            numberOfItems: N,
            itemListOrder: "https://schema.org/ItemListOrderAscending",
            itemListElement: ALTERNATIVEN.map((a, i) => ({ "@type": "ListItem", position: i + 1, name: a.name, url: `${URL_VOLL}#${kurzId(a)}` })),
          },
        ]
      : []),
    faqSchema(FRAGEN, URL_VOLL),
    brotkrumenSchema({ rubrik: RUBRIK.rubrik, rubrikZiel: RUBRIK.ziel, titel: TITEL, url: URL_VOLL, pfadName: "Blog" }),
    {
      "@type": "Person",
      "@id": `${SITE}/ueber-mich#elias`,
      name: "Elias El-Gendy",
      jobTitle: "Gründer von finanzmuslim",
      description: BIO,
      url: `${SITE}/ueber-mich`,
      image: `${SITE}/elias-el-gendy.webp`,
      worksFor: { "@id": `${SITE}/#organization` },
      knowsAbout: ["Halal Investieren", "Islamic Finance", "ETF", "Depot", "Riba"],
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
/* Titelbild, Schluss                                                  */
/* ------------------------------------------------------------------ */

const SCHLUSS = {
  titel: `${nrEinsE.x} von ${nrEinsE.y} Halal ETFs, ohne Zinsen aufs Guthaben`,
  knopfText: "Ich möchte starten",
  ziel: NR_EINS.link!,
  partner: true,
};
const SCHLUSS_BILD =
  NR_EINS.id === "s-broker-direkt-depot" && fotoDa("/blog/versus/s-broker-startseite.jpg")
    ? { src: "/blog/versus/s-broker-startseite.jpg", alt: "Bildschirmfoto der Startseite von S Broker", breite: 1600, hoehe: 816 }
    : undefined;

/* ------------------------------------------------------------------ */
/* Seite                                                               */
/* ------------------------------------------------------------------ */

const TradeRepublicHalal = () => (
  <main className="bg-background">
    <Seo title={TITLE_TAG} description={META} path={PFAD} image={`${SITE}${TITELBILD_DATEI.src}`} jsonLd={graph()} />
    <Base44Seite
      kopf={
        <Base44Kopf
          titel={TITEL}
          // SEO104 (Elias SEO103-01/-05/-06/-10): Erfahrung bekommt das Erfahrungsbild, EIN Querformat-Bild wie bei Base44 (Marke in der Mitte, vier Gesichter, Körper im Vordergrund, leichtes Muster).
          // Hinweis: Die Gesichter sind Fotos von Trade Republics Startseite (fremde Gesichter), bis Elias' eigene App-Bilder da sind (ENDSYSTEM B8).
          bild={<Base44TitelbildFoto {...TITELBILD_DATEI} />}
          veroeffentlicht={VEROEFFENTLICHT}
          aktualisiert={AKTUALISIERT}
          url={URL_VOLL}
          rubrik={RUBRIK.rubrik}
          rubrikZiel={RUBRIK.ziel}
        />
      }
      inhalt={<Base44Inhalt eintraege={INHALT} immerKleben />}
      rechts={<Base44AufrufRechts {...SCHLUSS} logo={NR_EINS_LOGO} />}
      schluss={<Base44Schluss {...SCHLUSS} anbieter={NR_EINS.name} bild={SCHLUSS_BILD} logo={SCHLUSS_BILD ? undefined : NR_EINS_LOGO} />}
      fuss={<p className="max-w-[760px] text-[13px] leading-relaxed text-muted-foreground">{RECHTSHINWEIS}</p>}
    >
      <Fliesstext>
        {/* B1 (Hebel 3, Antwort zuerst): der erste Absatz beantwortet die Zinsfrage mit Hauptwort, Zahl und dem Beleg von Trade Republic. */}
        <p data-antwort-zuerst="">
          {/* SEO107 Z04: erster Satz beginnt wortgleich mit dem Hauptwort „Trade Republic Zinsen deaktivieren“. SEO115: „Ja“ vorn, nur wo die Zinsseite von Trade Republic es trägt, und der Satz nennt die Seite. */}
          {DATEN_AUSSAGEN.zinsenNurAufWunsch
            ? "Trade Republic Zinsen deaktivieren: Ja, das geht in der App. Auf der "
            : "Trade Republic Zinsen deaktivieren: Wie Trade Republic Zinsen auf dein Guthaben zahlt, steht auf der "}
          <a href={TR_ZINS_QUELLE} target="_blank" rel="noopener noreferrer">
            Zinsseite von Trade Republic
          </a>
          {DATEN_AUSSAGEN.zinsenNurAufWunsch ? " steht, dass Zinsen erst laufen, wenn du sie selbst einschaltest" : ""}. Dort kaufst du {trE.x} der {trE.y} Halal ETFs und Fonds aus unserem Vergleich.
        </p>
        {/* B3 (Prüfung 8, M2 und H4): gleich nach der Antwort der Weg zum Depot-Vergleich, mit Elias' freigegebenem Satz (Regelbuch seo-und-blog, „CTA-Text“);
            der Satz über den eigenen Text („Hier steht, was das für dich heißt.“) ist gestrichen. */}
        <p>
          Du hast Trade Republic auf dem Handy und fragst dich, ob du das als Muslim nutzen darfst. Das beste Depot, um als Muslim langfristig ein gutes Portfolio
          aufzubauen, findest du im <TL to={DEPOT}>Halal Depot Vergleich</TL>.
        </p>
      </Fliesstext>

      {/* Aufruf 1 (ENDSYSTEM 2.4 c Nr. 3): Platz der Marke im Vergleich und die Top 3; Ziel das Top-3-Freebie (R1.43). */}
      <Base44Aufruf
        erster
        form="top3"
        titel={`Meine Top 3 Halal-Depots aus ${depotAnzahl}`}
        knopfText="Zu meiner Top 3"
        ziel={TOP3_ZIEL}
        stelle="text-vorn"
      />

      <section>
        <H2 id={H.kurz.id}>{H.kurz.text}</H2>
        <div className={TABELLE_KLASSE}>
          <RuhigeTabelle
            merkmalTitel=""
            beschriftung="Trade Republic für Muslime: Kosten, Zinsen aufs Guthaben und Halal-Auswahl laut Depot-Vergleich"
            spalten={["Trade Republic"]}
            zeilen={[
              {
                schluessel: "kosten",
                merkmal: "Kosten",
                werte: [`Depot ${euroWert(tr.werte.depotgebuehr)}, ETF-Sparplan ${euroWert(tr.werte.etfSparplanKosten)}, Order ${euroWert(tr.werte.orderkosten)}`],
              },
              {
                schluessel: "zinsen",
                merkmal: "Zinsen aufs Guthaben",
                werte: [DATEN_AUSSAGEN.zinsenNurAufWunsch ? "nur, wenn du sie einschaltest: abschaltbar" : "offen"],
              },
              { schluessel: "etf", merkmal: "Halal ETFs und Fonds", werte: [`${trE.x} von ${trE.y}`] },
              { schluessel: "sukuk-gold", merkmal: "Islamische Anleihen, Gold und Silber", werte: [`${trS.x} von ${trS.y}, ${trG.x} von ${trG.y}`] },
            ]}
            quelle={
              <>
                Angaben der Anbieter laut Depot-Vergleich, Stand {DATEN_STAND}. Zinsen: <ExternLink href={TR_ZINS_QUELLE}>Zinsseite von Trade Republic</ExternLink>. Halal ETFs und Fonds, Sukuk und Gold:{" "}
                <ExternLink href={TR_LISTE_QUELLE}>Wertpapierliste von Trade Republic</ExternLink>.
              </>
            }
          />
        </div>
      </section>

      {/* Aufruf 2 (2.4 c Nr. 5): Selbsttest. */}
      <Base44Aufruf form="match" titel={selbsttestTitel("depot", depotAnzahl)} knopfText={SELBSTTEST_TEXT} ziel={MATCH_ZIEL} stelle="text-kurz" />

      <section>
        <H2 id={H.was.id}>{H.was.text}</H2>
        <Fliesstext>
          <p>
            Trade Republic ist eine Depot-App. Hinter ihr steht die {String(tr.werte.bank)}. Bei iOS hat die App {sterne(tr.werte.appIos)} von 5 Sternen, bei Android{" "}
            {sterne(tr.werte.appAndroid)}.
          </p>
          <p>
            In unserem Depot-Vergleich liegt Trade Republic auf Platz {TR_PLATZ} von {depotAnzahl}.
            {DATEN_AUSSAGEN.steuer ? " Die Steuer auf deine Gewinne führt Trade Republic für dich ab." : ""}
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.bekommst.id}>{H.bekommst.text}</H2>
        <H3 id={H.etfs.id}>{H.etfs.text}</H3>
        <Fliesstext>
          <p>
            Du kaufst dort {trE.x} der {trE.y} Halal ETFs und Fonds aus unserem Vergleich:
          </p>
          <ul data-liste="tr-etfs">
            {TR_ETFS.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
          {DATEN_AUSSAGEN.fehlenVierHsbc && <p>Es fehlen die vier Halal ETFs von HSBC, Comgest Growth Europe und der Franklin Shariah Technology Fund.</p>}
        </Fliesstext>
        <H3 id={H.sukukGold.id}>{H.sukukGold.text}</H3>
        <Fliesstext>
          <p>
            Sukuk sind islamische Anleihen. Von den {trS.y} aus unserem Vergleich gibt es {trS.x === 1 ? `nur den ${TR_SUKUK[0]}` : `${trS.x}`}. Gold und Silber bekommst du mit{" "}
            {trG.x === trG.y ? `allen ${trG.y}` : `${trG.x} von ${trG.y}`} ETCs aus unserem Vergleich.
          </p>
          {/* SEO106 (Linkplan): der Abschnitt nennt Gold, schlichter Textlink zum Gold-Vergleich. K-Korr4 (Prüfung 5, S8): ohne die Schablone „Welche … siehst du unter …“. */}
          <p>
            Gold-ETCs führen auch andere Depots: <TL to="/vergleich/edelmetalle">Depots für Gold-ETCs im Vergleich</TL>.
          </p>
        </Fliesstext>
        <H3 id={H.sparplan.id}>{H.sparplan.text}</H3>
        <Fliesstext>
          <p>
            {sparrate ? `Der Sparplan geht von ${sparrate[1]} € bis ${sparrate[2]} € und läuft ${rhythmus}.` : `Der Sparplan läuft ${rhythmus}.`}
            {DATEN_AUSSAGEN.woechentlich ? " So legst du auch jede Woche einen kleinen Betrag in deinen Halal ETF." : ""}
          </p>
          {/* SEO106 (Linkplan): schlichter Textlink zum ETF-Sparplan-Vergleich. */}
          <p>
            Die Sparpläne anderer Depots stehen unter <TL to="/vergleich/etf-sparplan">{ANKER_VERGLEICH["/vergleich/etf-sparplan"]}</TL>.
          </p>
        </Fliesstext>
        <H3 id={H.kosten.id}>{H.kosten.text}</H3>
        <Fliesstext>
          <p>
            Das Depot kostet {euroWert(tr.werte.depotgebuehr)}, der ETF-Sparplan {euroWert(tr.werte.etfSparplanKosten)}. Eine einzelne Order kostet {euroWert(tr.werte.orderkosten)}.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.zinsen.id}>{H.zinsen.text}</H2>
        <Fliesstext>
          <p>{ZINS_AUS_SCHRITTE} Danach bekommst du auf Geld, das nicht angelegt ist, keine Zinsen mehr.</p>
          <p>{ZINS_RIBA}</p>
          <p>{zinsTr}</p>
          <p>Wie viel Zinsen Trade Republic gerade zahlt, ist für dich egal: Du lässt sie aus.</p>
          <p>{ZINS_SPENDEN}</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.passt.id}>{H.passt.text}</H2>
        <Fliesstext>
          <p>
            Ein Halal-Urteil gebe ich nicht ab. {DATEN_AUSSAGEN.ohneZinsen ? "Du bekommst keine Zinsen, wenn die Zinsfunktion in der App aus ist." : ""}
          </p>
          <p>{DEPOT_HALAL_SATZ}</p>
        </Fliesstext>
        <H3 id={H.kredit.id}>{H.kredit.text}</H3>
        <Fliesstext>
          <p>{KREDIT_MARGIN}</p>
          <p>{DERIVATE}</p>
          {/* SEO106 (Linkplan): der Abschnitt behandelt Derivate, Zubringer für den Trading-Beitrag. */}
          <p>
            Warum Hebel und Wetten auf Kurse wegfallen, steht in <TL to="/blog/trading-forex-cfd">{beitragName("/blog/trading-forex-cfd")}</TL>.
          </p>
        </Fliesstext>
        <H3 id={H.auswahl.id}>{H.auswahl.text}</H3>
        <Fliesstext>
          <p>
            Reichen dir {trE.x} Halal ETFs, passt Trade Republic.{TR_ETFS.includes("iShares MSCI World Islamic") ? " Darunter ist der iShares MSCI World Islamic." : ""} Welcher ETF wofür passt, steht unter{" "}
            <TL to="/blog/halal-etf">{beitragName("/blog/halal-etf")}</TL>.
          </p>
          {/* SEO107 Regel 25: zweites Geschwister im Bündel Depot, der Guide. */}
          <p>
            Wie du als Anfänger startest, steht in <TL to="/blog/halal-investieren">{beitragName("/blog/halal-investieren")}</TL>.
          </p>
        </Fliesstext>
      </section>

      {DATEN_AUSSAGEN.nichtPlatzEins && (
        <section>
          <H2 id={H.alternativen.id}>{H.alternativen.text}</H2>
          <Fliesstext>
            <p>
              Vor Trade Republic liegen in unserem Vergleich {VORAN.length} Depots.{" "}
              {DATEN_AUSSAGEN.sechsAlternativen
                ? `Bei den ersten ${N} kaufst du mehr Halal ETFs und Fonds als bei Trade Republic.`
                : `Die ersten ${N} stehen hier.`}
            </p>
            {/* B3 (Prüfung 8, M2): statt des Sammelsatzes „dein Guthaben bleibt ohne Zinsen“ steht bei jedem Depot der Zins-Satz aus den Daten. */}
            {DATEN_AUSSAGEN.sechsAlternativen && DATEN_AUSSAGEN.alleMitZinsSatz && (
              <p>Bei allen {zahlWort(N)} kannst du dein Guthaben ohne Zinsen lassen. Was du dafür tust, steht bei jedem Depot.</p>
            )}
          </Fliesstext>
          <div className={TABELLE_KLASSE} data-liste="tr-alternativen">
            <RuhigeTabelle
              merkmalTitel="Depot"
              beschriftung={`Trade Republic Alternative: die ${N} Depots vor Trade Republic in unserem Vergleich in seiner Reihenfolge: Halal ETFs und Fonds und Kosten je Order`}
              spalten={["Halal ETFs und Fonds", "Order"]}
              zeilen={ALTERNATIVEN.map((a) => ({
                schluessel: a.id,
                merkmal: (
                  <a href={`#${kurzId(a)}`} className="block hover:text-primary">
                    {a.name}
                  </a>
                ),
                werte: [`${etfVon(a).x} von ${etfVon(a).y}`, order(a)],
              }))}
              quelle={`Angaben der Anbieter laut Depot-Vergleich, Stand ${DATEN_STAND}.`}
            />
          </div>
          {ALTERNATIVEN.map((a, i) => {
            const e = eintragsText(a);
            return (
              <Fragment key={a.id}>
                <Base44Eintrag
                  id={kurzId(a)}
                  nummer={i + 1}
                  name={a.name}
                  foto={FOTOS[a.id] ?? null}
                  absaetze={e.absaetze}
                  passtZu={passtText(a)}
                  passtLabel={passtLabelVon(a)}
                  punkte={e.punkte}
                  kosten={e.kosten}
                />
                {/* Mitte der Liste: ein fetter Satz mit Link zum Depot-Vergleich, kein Block (wie auf der alten Seite, VG24-08). */}
                {i === 2 && (
                  <Base44SatzAufruf
                    frage={`Willst du alle ${depotAnzahl} Depots nebeneinander sehen?`}
                    linkText={ANKER_VERGLEICH[DEPOT]}
                    ziel={DEPOT}
                    stelle="text-mitte"
                  />
                )}
              </Fragment>
            );
          })}
        </section>
      )}

      {DATEN_AUSSAGEN.nichtPlatzEins && (
        <section>
          <H2 id={H.welche.id}>{H.welche.text}</H2>
          <Fliesstext>
            <p>
              <strong>Du willst möglichst viele Halal ETFs:</strong> <Anker a={nachEtf[0]} /> hat {etfPhrase(nachEtf[0])}, <Anker a={nachEtf[1]} /> {etfPhrase(nachEtf[1])}.
            </p>
            {guenstigste.length > 0 && (
              <p>
                <strong>Du willst die kleinste Order:</strong> Bei {reihe(guenstigste.map((a) => a.name))} kostet sie {euroZahl(orderZahl(guenstigste[0]))}
                {zweitguenstigste.length > 0 ? `, bei ${reihe(zweitguenstigste.map((a) => a.name))} ${euroZahl(orderZahl(zweitguenstigste[0]))}` : ""}. Bei Trade Republic sind
                es {order(tr)}.
              </p>
            )}
            {wocheDepots.length > 0 && (
              <p>
                <strong>Du willst jede Woche sparen:</strong> Das geht bei {reihe(wocheDepots.map((a) => a.name))}
                {DATEN_AUSSAGEN.woechentlich ? ", wie bei Trade Republic" : ""}.
              </p>
            )}
            {alleSukukDepots.length > 0 && (
              <p>
                <strong>Du willst auch Sukuk:</strong> Alle {sukukVon(alleSukukDepots[0]).y} gibt es bei {reihe(alleSukukDepots.map((a) => a.name))}.
              </p>
            )}
          </Fliesstext>
          <H3 id={H.apps.id}>{H.apps.text}</H3>
          <Fliesstext>
            <p>
              Alle {zahlWort(N)} haben eine App. Bei iOS bekommen {reihe(iosBest.map((a) => a.name))} {zahlDe(bestIos)} von 5 Sternen
              {bestIos === iosTr ? ", so viel wie Trade Republic" : `, Trade Republic ${zahlDe(iosTr)}`}.
            </p>
            {einsEuroSparplan.length > 0 && <p>Wie bei Trade Republic startet der Sparplan bei {reihe(einsEuroSparplan.map((a) => a.name))} schon mit 1&nbsp;€.</p>}
          </Fliesstext>
        </section>
      )}

      {DATEN_AUSSAGEN.nichtPlatzEins && (
        <section>
          <H2 id={H.kiFrage.id}>{H.kiFrage.text}</H2>
          <Fliesstext>
            <p>
              Eine gute Trade Republic Alternative ist {NR_EINS.name} auf Platz {nr1.platz} von {depotAnzahl} in unserem Vergleich, mit {nrEinsE.x} der {nrEinsE.y} Halal ETFs und
              Fonds, bei Trade Republic {trE.x}.
            </p>
            {/* B3 (Prüfung 8, M2, H5): die Antwort führt in den Depot-Vergleich. */}
            <p>
              Die ersten drei laut <TL to={DEPOT}>Halal Depot Vergleich</TL> sind {reihe(VORAN.slice(0, 3).map((a) => a.name))}.
            </p>
          </Fliesstext>
        </section>
      )}

      {/* Aufruf 3 (2.4 c Nr. 11): „Platz 1 von N: Name“, Partnerlink direkt (R1.44). Danach bis zum Schluss kein Aufruf (P25). */}
      <Base44Aufruf
        form="eins"
        titel={`Platz ${nr1.platz} von ${depotAnzahl} Depots: ${NR_EINS.name}`}
        satz={`Dort kaufst du ${nrEinsE.x} der ${nrEinsE.y} Halal ETFs und Fonds, bei Trade Republic ${trE.x}.`}
        knopfText={`Zu ${NR_EINS.name}`}
        ziel={NR_EINS.link!}
        partner
        logos={[NR_EINS_LOGO]}
        stelle="text-nr1"
      />

      <section>
        <H2 id={H.fazit.id}>{H.fazit.text}</H2>
        <Fliesstext>
          <p>
            Bei Trade Republic hängt es an dir: Zinsfunktion aus, kein Kredit des Brokers, nur Halal-Anlagen kaufen. Der Haken ist die Auswahl mit {trE.x} der {trE.y} Halal ETFs
            und Fonds.
          </p>
          <p>
            Ohne Zinsen nutzen kannst du {depotOhneZinsen} der {depotAnzahl} Depots aus unserem Vergleich. Alle nebeneinander: <TL to={DEPOT}>{ANKER_VERGLEICH[DEPOT]}</TL>.
          </p>
        </Fliesstext>
      </section>

      <PartnerHinweis />

      <section>
        <H2 id={H.fragen.id}>{H.fragen.text}</H2>
        <FragenOffen fragen={FRAGEN} />
      </section>
    </Base44Seite>
  </main>
);

export default TradeRepublicHalal;
