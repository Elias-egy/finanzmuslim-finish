import { halalAnlagen, type Anlage } from "@/data/halalAnlagen";
import { NACHWEIS } from "@/data/anlagenNachweis";
import { ANLAGEN_KAUFBAR, type AnlageKaufbar } from "@/data/anlagenKaufbar";
import { depotAnzeige } from "@/data/anzeige/depot";
import { SUCHNAME } from "@/data/anlageSuchname";
import { ANKER_VERGLEICH } from "@/data/ankertexte";
import { kennungFuer } from "@/data/anlageKennungen";
import { sparplanBei } from "@/data/anlageKaufTabelle";
import { ROYAL_MINT, ROYAL_MINT_SPARPLAN } from "@/data/royalMint";
import { beitragName } from "@/data/wissenBeitraege";
import { etfListe } from "@/data/halalEtfListe";
import { edelmetallAnzeige } from "@/data/anzeige/edelmetall";
import { kryptoAnzeige } from "@/data/anzeige/krypto";
import { DEPOT_FINANZ_MAX, EDELMETALL_FINANZ_MAX, KRYPTO_FINANZ_MAX } from "@/data/finanzMax";
import type { RohAnbieter } from "@/data/vergleichHelfer";
import { rangfolge, type RangKategorie } from "@/lib/rangfolge";
import { siegerDerSeite } from "@/lib/vergleichAssistent";
import { faqText } from "@/lib/faqText";

export { suchname } from "@/data/anlageSuchname";

/**
 * Titel, H1, Meta, Antwortsatz, FAQ und Verknüpfungen der Anlage-Detailseiten (RN19).
 *
 * Warum (RN19, seit SEO90 umgestellt, siehe SUCHNAME): Wer sucht, tippt „ist <Name> halal“. Vorher stand auf keiner Detailseite diese Frage in Title, H1 oder Meta,
 * nur „Kurs, Kosten und Halal-Einordnung“ hinter einem 90 Zeichen langen Namen. Alles hier kommt aus den Daten der
 * Anlage (`halalAnlagen.ts`, `anlagenNachweis.ts`, `anlagenKaufbar.ts`). Es steht kein eigenes Urteil darin: Der Satz
 * nennt, welchen Nachweis es gibt und wer ihn ausgestellt hat, und sagt, dass die Prüfstelle einstuft, nicht wir.
 */

/** Bitcoin hat einen eigenen Beitrag (/blog/ist-bitcoin-halal) mit der Frage im Titel. Die Detailseite stellt sie nicht
 *  noch einmal, damit sich beide Seiten nicht gegenseitig die Suche wegnehmen (Regelbuch seo-und-blog, Nie: Kein Wort,
 *  das sich mit einem anderen kannibalisiert).
 *  Der BNP Paribas Islamic Fund stellt sie auch nicht: Sein jüngster gefundener Nachweis ist der Halbjahresbericht
 *  2020, eine Frage „Ist … halal?“ in Title und H1 trüge das nicht (Halal-Prüfer RN19, A10; vorsichtigste Fassung,
 *  Elias entscheidet, ob die Frage zurückkommt). */
const OHNE_FRAGE = new Set(["bitcoin", "bnp-paribas-islamic-fund-hilal-income-classic-c"]);

/** Nur Bitcoin hat einen eigenen Beitrag, auf den die Detailseite verweist. */
export const hatEigenenBeitrag = (a: Anlage) => a.slug === "bitcoin";

export const fragtHalal = (a: Anlage) => !OHNE_FRAGE.has(a.slug);

/** Kürzere Schreibweise nur für den Title-Tag, wo der volle Name über 59 Zeichen ergäbe. H1 und Text tragen den vollen Namen. */
const TITEL_NAME: Record<string, string> = {
  "invesco-dow-jones-islamic-global-developed-markets": "Invesco Dow Jones Islamic Global Developed",
  "hsbc-msci-emerging-markets-islamic-screened-capped": "HSBC MSCI Emerging Markets Islamic Screened",
  "bnp-paribas-islamic-fund-hilal-income-classic-c": "BNP Paribas Islamic Fund Hilal Income",
};

const istKrypto = (a: Anlage) => a.kategorie === "krypto";

/** Der Nachweis in einer Zeile, aus den Daten. Dieselben Zeilen wie in der Liste und im Abschnitt Halal. */
export const nachweisKurz = (a: Anlage): string => {
  const n = NACHWEIS[a.slug];
  if (n) return n.grenze ? `${n.text}, ${n.grenze}` : n.text;
  if (istKrypto(a)) return `Sharia-Analyse, ${a.zertifizierer}, nach eigenen Worten vorläufig und keine Fatwa`;
  // Platin, Palladium und der Edelmetall-Korb: Prüfbericht des Al-Qalam-Panels vom 22. Juni 2026 nennt das Produkt ausdrücklich.
  if (a.zertifizierer.startsWith("Al-Qalam")) return "Prüfbericht 2026, Al-Qalam";
  return a.zertifizierer;
};

/** Der letzte Satz des Antwortsatzes. Wo die Daten keine Stelle nennen, die eingestuft hat, steht das da. */
const SCHLUSS = "Über die Einstufung entscheidet die Prüfstelle, nicht wir.";
const SCHLUSS_OHNE_STELLE = "Eine Stelle, die den Fonds eingestuft hat, haben wir nicht gefunden. Über die Einstufung entscheiden nicht wir.";

/** Der kurze, belegte Antwortsatz oben auf der Seite. Trägt jede Einschränkung des Nachweises und den Vorbehalt der Quelle (`hinweis`). */
export const antwortSatz = (a: Anlage): string => {
  const bedingung = a.hinweis ? ` ${a.hinweis}.` : "";
  const schluss = NACHWEIS[a.slug]?.ohnePruefstelle ? SCHLUSS_OHNE_STELLE : SCHLUSS;
  return `Der Nachweis, den wir gefunden haben: ${nachweisKurz(a)}.${bedingung} ${schluss}`;
};

/**
 * SEO117 Runde 8 (Vault data/seo/seo117/bau-runde8a.md): Die 32 Detailseiten sollen bei der Suche nach dem Produktnamen gefunden
 * werden („ishares msci world islamic ucits etf“ 210, „invesco msci acwi islamic“ 390, „msci world islamic“ 320, ISIN „ie00b27ycn58“ 90,
 * f17-rohdaten/alle2.json). Muster aus Runde 6 (anlageZusatz), jetzt für alle Anlagen aus den Daten:
 * - `kurzAntwort`: der erste Satz unter „Ist … halal?“ sagt, was die Anlage ist, von wem, was sie kostet und welchen Nachweis wir haben.
 * - `kaufKurz`: wo kaufbar (Zahl aus anlagenKaufbar.ts), Sparplan nur wo ein Portal ihn nennt und das Depot grün ist, Platz 1 des passenden Vergleichs.
 * Kein Halal-Urteil: der Nachweis ist dieselbe Zeile wie überall (`nachweisKurz`), die Rangfolge dieselbe Rechnung wie im Vergleich.
 */

/** Name für Fließtext und Fragen: der Suchname (anlageSuchname.ts), sonst der Name aus den Daten. */
const suchnameVon = (a: Anlage) => SUCHNAME[a.slug] ?? a.name;

/** Ist die Anlage ein ETF? Passive Aktien- und Sukuk-Anlagen sind ETFs, aktive nur, wo der Suchname „ETF“ trägt (HANetf). */
const istEtf = (a: Anlage) => a.bauart === "passiv" || /\bETF\b/.test(suchnameVon(a));

/** Was die Anlage ist, immer maskulin (der ETF, der ETC, der Fonds), im Nominativ oder nach „einen“ im Akkusativ. Krypto: null. */
export const anlageTyp = (a: Anlage, fall: "nom" | "akk" = "nom"): string | null => {
  if (istKrypto(a)) return null;
  const aktiv = fall === "akk" ? "aktiv verwalteten" : "aktiv verwalteter";
  if (a.kategorie === "aktien") return istEtf(a) ? `${a.bauart === "aktiv" ? `${aktiv} ` : ""}Aktien-ETF` : `${aktiv} Aktienfonds`;
  if (a.kategorie === "sukuk") return istEtf(a) ? "Sukuk-ETF" : `${aktiv} Fonds mit Sukuk`;
  if (a.kategorie === "gold") return "Gold-ETC";
  if (a.kategorie === "silber") return "Silber-ETC";
  if (/platinum/.test(a.slug)) return "Platin-ETC";
  if (/palladium/.test(a.slug)) return "Palladium-ETC";
  return "Edelmetall-ETC";
};

/** Erster Satz unter der Frage: was die Anlage ist, von wem, Kosten, und der Nachweis aus den Daten. */
export const ersterSatz = (a: Anlage): string => {
  const wer = istKrypto(a)
    ? `${a.name}, ${a.anbieter !== a.name ? `die Kryptowährung im Netzwerk ${a.anbieter}` : "eine Kryptowährung"}`
    : `den ${H1NAME[a.slug] ?? a.name}, einen ${anlageTyp(a, "akk")} von ${a.anbieter} mit ${a.kostenLabel} laufenden Kosten im Jahr`;
  return `Für ${wer}, haben wir diesen Nachweis gefunden: ${nachweisKurz(a)}.`;
};

/** Die Antwort oben auf der Seite: erster Satz, Vorbehalt der Quelle, Schluss wie im Antwortsatz. */
export const kurzAntwort = (a: Anlage): string => {
  const bedingung = a.hinweis ? ` ${a.hinweis}.` : "";
  const schluss = NACHWEIS[a.slug]?.ohnePruefstelle ? SCHLUSS_OHNE_STELLE : SCHLUSS;
  return `${ersterSatz(a)}${bedingung} ${schluss}`;
};

type Vergleich = { to: string; name: string; liste: readonly RohAnbieter[]; kategorie: RangKategorie; max: Record<string, number> };

/** Der Vergleich, in dem man die Anlage kauft: Depot für Aktien und Sukuk, Edelmetalle für Metalle, Krypto für Coins. */
const vergleichFuer = (a: Anlage): Vergleich => {
  const g = gruppeVon(a);
  if (g === "metalle") return { to: "/vergleich/edelmetalle", name: "Edelmetall-Vergleich", liste: edelmetallAnzeige, kategorie: "edelmetall", max: EDELMETALL_FINANZ_MAX };
  if (g === "krypto") return { to: "/vergleich/krypto", name: "Krypto-Vergleich", liste: kryptoAnzeige, kategorie: "krypto", max: KRYPTO_FINANZ_MAX };
  return { to: "/vergleich/depot", name: "Halal Depot Vergleich", liste: depotAnzeige, kategorie: "depot", max: DEPOT_FINANZ_MAX };
};

const reiheCache = new Map<string, RohAnbieter[]>();
/** Reihenfolge wie in der Tabelle des Vergleichs: die Nummer 1 des Kastens zuerst, dann nach Platz (wie depotReihe, kiFragen ersterPlatz). */
const reiheVon = (v: Vergleich): RohAnbieter[] => {
  const da = reiheCache.get(v.to);
  if (da) return da;
  const sieger = siegerDerSeite(v.liste, v.kategorie, v.max);
  const gerankt = rangfolge(v.liste, v.kategorie, { finanzMax: v.max }).gerankt.map((b) => b.anbieter);
  const reihe = [...(sieger ? [sieger] : []), ...gerankt.filter((x) => x.id !== sieger?.id)];
  reiheCache.set(v.to, reihe);
  return reihe;
};

/** Führt ein Anbieter des Vergleichs die Anlage? Gleiches Haus oder Finanzfluss-Produkt wie in der Kauf-Tabelle. */
const fuehrt = (kaufbar: AnlageKaufbar, x: RohAnbieter) =>
  kaufbar.kaufbar.some((k) => [k.haus, ...(k.haeuser ?? [])].some((h) => h === x.haus || h === x.finanzfluss?.produkt));

/** „A“, „A und B“, „A, B und 3 weiteren“: höchstens zwei Namen (wie kiFragen.ts). */
const namenKurz = (n: string[]) => (n.length <= 2 ? n.join(" und ") : `${n.slice(0, 2).join(", ")} und ${n.length - 2} weiteren`);

/** Anbieter mit Sparplan auf diese Anlage, wo ein Portal ihn nennt (Kaufbar-Liste, beim Royal Mint dazu ROYAL_MINT_SPARPLAN). */
const sparplanNamen = (a: Anlage, kaufbar: AnlageKaufbar | undefined): string[] =>
  kaufbar ? [...new Set([...sparplanBei(kaufbar), ...(a.isin === ROYAL_MINT ? ROYAL_MINT_SPARPLAN : [])])] : [];

/** Der Satz zu Platz 1 des passenden Vergleichs, mit Link als „[Name](/pfad)“ (faqTeile). */
const platzSatz = (a: Anlage, kaufbar: AnlageKaufbar | undefined): string | null => {
  const v = vergleichFuer(a);
  const reihe = reiheVon(v);
  const erster = reihe[0];
  if (!erster) return null;
  const kopf = `Platz 1 in unserem [${v.name}](${v.to}) ist ${erster.name}`;
  if (!kaufbar || kaufbar.kaufbar.length === 0) return `${kopf}.`;
  if (fuehrt(kaufbar, erster)) return `${kopf}, dort bekommst du ihn auch.`;
  const gruen = (x: RohAnbieter) => !x.abgeraten && x.werte.zinsfreiAbStart === "gut";
  const bester = reihe.find((x) => gruen(x) && fuehrt(kaufbar, x));
  return bester ? `${kopf}. Von den Depots, die ihn führen, steht ${bester.name} dort am weitesten vorn.` : `${kopf}.`;
};

/**
 * Wo kaufen, Sparplan und Platz 1 in zwei, drei kurzen Sätzen unter der Antwort. Sparplan nur, wo ein Portal ihn nennt und das Depot bei
 * „ohne Zinsen nutzbar“ grün steht (wie die Kaufen-Frage); ohne solche Angabe fällt der Teil weg statt ein Fehlen zu behaupten.
 */
export const kaufKurz = (a: Anlage): string | null => {
  const kaufbar = a.isin ? ANLAGEN_KAUFBAR[a.isin] : undefined;
  const teile: string[] = [];
  if (kaufbar && kaufbar.kaufbar.length > 0) {
    const n = kaufbar.kaufbar.length;
    const spar = sparplanGruen(a, kaufbar);
    teile.push(
      `Kaufen kannst du den ${suchnameVon(a)} bei ${n} ${n === 1 ? "Depot" : "Depots"}${spar.length > 0 ? `, einen Sparplan darauf gibt es bei ${namenKurz(spar)}` : ""}.`,
    );
  }
  const platz = platzSatz(a, kaufbar);
  if (platz) teile.push(platz);
  return teile.length > 0 ? teile.join(" ") : null;
};

/** Sparplan mit Beleg bei einem Depot, das bei „ohne Zinsen nutzbar“ grün steht (dieselbe Auswahl wie im Satz `kaufKurz`). */
const sparplanGruen = (a: Anlage, kaufbar: AnlageKaufbar | undefined): string[] => {
  if (!kaufbar) return [];
  const gruenNamen = new Set(kaufbarOhneZinsenRot(kaufbar).map((k) => k.anbieter));
  return sparplanNamen(a, kaufbar).filter((x) => gruenNamen.has(x));
};

/** Gibt es so einen Sparplan? Dann trägt der Title das Wort „Sparplan“. */
const hatSparplan = (a: Anlage) => sparplanGruen(a, a.isin ? ANLAGEN_KAUFBAR[a.isin] : undefined).length > 0;

const kostenText = (a: Anlage) => `${a.kostenLabel} Kosten pro Jahr`;

const kuerzen = (kandidaten: string[], min: number, max: number): string => {
  const passt = kandidaten.find((k) => k.length >= min && k.length <= max);
  if (passt) return passt;
  return [...kandidaten].filter((k) => k.length <= max).sort((x, y) => y.length - x.length)[0] ?? kandidaten[kandidaten.length - 1];
};

/**
 * SEO90 (30.11.2026, Elias: „Du musst wissen, was besser bei SEO ist … Da ist ja eben deine Kompetenz gefragt“,
 * raw/2026-11-30-elias-seo90-01-anlagen-titel-kompetenz-setup-top-niveau.md): Title und H1 beginnen mit dem Namen in der
 * Schreibweise mit den meisten Suchen (Ahrefs DE: wisdomtree physical silver 700, msci world islamic 400 usw.), direkt
 * danach „halal?“, ohne Doppelpunkt (Regelbuch seo-und-blog Nie Z. 140, 03.11.: „Titel nie mit Doppelpunkt“). „Halal“ hinter einem Anbieternamen tippt kaum jemand (SUCHWOERTER.md Z. 145), darum gewinnt der Name
 * die Suchen und „halal?“ den Klick unserer Leser. „Ist … halal?“ bleibt erste H2 und erste FAQ-Frage. Ausnahmen: Krypto
 * (Allgemeinwort mit Kurs-Absicht, gewinnbar ist nur die Frage), Bitcoin (eigener Beitrag), BNP (Nachweis nur 2020).
 * Bericht ~/.claude/handoffs/seo90-setup/a-anlagen-titel.md; Guide D4, D26, D49.
 */
// Die Tabelle SUCHNAME steht in anlageSuchname.ts, damit auch der Hub sie lesen kann, ohne diese Datei samt Depot-Daten zu laden.

/** Name in der H1, wo die gesuchte Schreibweise vom Datennamen abweicht. */
const H1NAME: Record<string, string> = {
  // B8 Paket 1: H1 mit dem Suchnamen wie der Title (anlageSuchname.ts).
  "ishares-msci-world-islamic": "iShares MSCI World Islamic UCITS ETF",
  "ishares-msci-usa-islamic": "iShares MSCI USA Islamic ETF",
  "royal-mint-responsibly-sourced-physical-gold": "Royal Mint Responsibly Sourced Physical Gold",
  // SEO117 Runde 9 (Semrush: H1 ohne „sukuk etf“): H1 mit dem Suchnamen wie der Title; „sukuk etf“ gehört dieser Seite, nicht /blog/sukuk.
  "ishares-usd-sukuk-ucits-etf": "iShares USD Sukuk ETF",
};

/** Name vorn, „halal?“ dahinter: alle Anlagen mit Frage außer Krypto. */
export const nameVorn = (a: Anlage) => fragtHalal(a) && !istKrypto(a);

/** Title-Tag, unter 60 Zeichen. Beginnt mit dem Namen wie die H1 (bei Krypto mit der Frage wie die H1). */
export const seoTitel = (a: Anlage): string => {
  const n = a.name;
  const k = TITEL_NAME[a.slug] ?? n;
  if (hatEigenenBeitrag(a)) return kuerzen([`${n} mit Kurs und Sharia-Analyse | finanzmuslim`, `${n} mit Kurs und Sharia-Analyse`], 0, 59);
  if (!fragtHalal(a)) {
    const kandidaten = [`${n} mit Kurs und Nachweis | finanzmuslim`, `${n} mit Kurs und Nachweis`, `${k} mit Kurs und Nachweis`];
    return kandidaten.find((x) => x.length <= 59) ?? kandidaten[kandidaten.length - 1];
  }
  if (nameVorn(a)) {
    const s = SUCHNAME[a.slug] ?? n;
    // SEO117 Runde 8: wo ein Portal einen Sparplan nennt, steht „Sparplan“ im Title (Suchen „<Name> sparplan“), sonst wie bisher.
    const spar = hatSparplan(a);
    const kandidaten = [
      ...(spar ? [`${s} halal? Kurs, Sparplan, Kosten`] : []),
      `${s} halal? Kurs, Kosten, Nachweis`,
      ...(spar ? [`${s} halal? Kurs, Sparplan`] : []),
      `${s} halal? Kurs und Nachweis`,
      `${s} halal? Kurs, Kosten`,
      `${s} halal? Nachweis`,
      `${s} halal?`,
    ];
    return kandidaten.find((t) => t.length <= 59) ?? kandidaten[kandidaten.length - 1];
  }
  const kandidaten = [
    `Ist ${n} halal? Nachweis und Kosten | finanzmuslim`,
    `Ist ${n} halal? Nachweis und Kosten`,
    `Ist ${n} halal? | finanzmuslim`,
    `Ist ${n} halal?`,
    `Ist ${k} halal?`,
  ];
  return kandidaten.find((t) => t.length <= 59) ?? kandidaten[kandidaten.length - 1];
};

/** Meta-Beschreibung, 120 bis 160 Zeichen. */
export const seoBeschreibung = (a: Anlage): string => {
  const n = a.name;
  if (hatEigenenBeitrag(a)) {
    return kuerzen(
      [
        `${n} mit Kursverlauf in Euro und der Sharia-Analyse des Shariyah Review Bureau. Die ganze Diskussion steht im Beitrag Ist Bitcoin halal?`,
      ],
      120,
      160,
    );
  }
  if (!fragtHalal(a)) {
    const isin0 = a.isin ? `ISIN ${a.isin}, ` : "";
    return kuerzen(
      [
        `${n}: ${isin0}${kostenText(a)}, Kursverlauf. Nachweis: ${nachweisKurz(a)}.`,
        `${n}: ${isin0}${kostenText(a)}. Nachweis: ${nachweisKurz(a)}.`,
        `${n}: Kursverlauf und Kosten. Nachweis: ${nachweisKurz(a)}.`,
        `${n}. Nachweis: ${nachweisKurz(a)}.`,
      ],
      120,
      160,
    );
  }
  if (istKrypto(a)) {
    // Chainlink: Die Bedingung der Prüfer gehört in die Meta (Halal-Prüfer RN19, A14); die volle Fassung steht in Antwortsatz und FAQ.
    if (a.hinweis) {
      return kuerzen(
        [
          `Ist ${n} halal? Nachweis: vorläufige Sharia-Analyse, keine Fatwa, an eine Bedingung der Prüfer geknüpft. Dazu Kursverlauf in Euro.`,
          `Ist ${n} halal? Nachweis: vorläufige Sharia-Analyse, keine Fatwa, an eine Bedingung geknüpft.`,
        ],
        120,
        160,
      );
    }
    return kuerzen(
      [
        `Ist ${n} halal? Nachweis: ${nachweisKurz(a)}. Dazu der Kursverlauf in Euro und die Quelle der Prüfstelle.`,
        `Ist ${n} halal? Nachweis: ${nachweisKurz(a)}. Dazu Kursverlauf in Euro.`,
      ],
      120,
      160,
    );
  }
  const isin = a.isin ? `ISIN ${a.isin}` : "";
  // SEO90: Meta möglichst 150 bis 160 Zeichen (Checkliste); die Zahl der Anbieter kommt aus anlagenKaufbar.ts und bleibt so aktuell.
  const zahlAnbieter = a.isin ? (ANLAGEN_KAUFBAR[a.isin]?.kaufbar.length ?? 0) : 0;
  const kaufbarText = zahlAnbieter > 1 ? `, kaufbar bei ${zahlAnbieter} Anbietern` : "";
  // Prüfung 8 S8: die Meta beginnt wie Title und H1 mit dem Suchnamen (B8 „iShares MSCI World Islamic UCITS ETF“, B9 „Invesco MSCI ACWI Islamic“).
  const s = SUCHNAME[a.slug] ?? n;
  return kuerzen(
    [
      `${s} halal? Nachweis: ${nachweisKurz(a)}. ${isin}, ${kostenText(a)}${kaufbarText}, Kurs in Euro.`,
      `${s} halal? Nachweis: ${nachweisKurz(a)}. ${isin}, ${kostenText(a)}${kaufbarText}.`,
      `${s} halal? Nachweis: ${nachweisKurz(a)}. ${isin}, ${kostenText(a)}, Kursverlauf.`,
      `${s} halal? Nachweis: ${nachweisKurz(a)}. ${isin} und ${kostenText(a)}.`,
      `${s} halal? Nachweis: ${nachweisKurz(a)}. Dazu ISIN, Kosten und Kursverlauf.`,
      `${s} halal? Nachweis: ${nachweisKurz(a)}. ${isin}.`,
      `${s} halal? Nachweis: ${nachweisKurz(a)}. Kurs in Euro.`,
      `${s} halal? Nachweis: ${nachweisKurz(a)}.`,
      `${SUCHNAME[a.slug] ?? TITEL_NAME[a.slug] ?? n} halal? Nachweis: ${nachweisKurz(a)}.`,
    ],
    120,
    160,
  );
};

/**
 * SEO117 Runde 6 (Semrush Growth Actions, Update content 9 und 25, Vault data/seo/seo117/semrush-growth-actions.md): Wörter, mit denen Leser die Anlage
 * suchen und die auf der Seite bisher nicht wortgleich standen, als ein Satz aus den Daten unter dem Antwortsatz.
 * - iShares MSCI World Islamic: „msci world islamic etf“ 110 (KD 15), „msci world islamic“ 320 (Write content 1, gehört nach funnel-landkarte.md dieser
 *   Seite). Index: justETF-Profil IE00B27YCN58, „bildet den MSCI World Islamic Index nach“ (abgerufen 08.12.2026); Größe und Auflage aus halalAnlagen.ts.
 * - WisdomTree Physical Gold: „wisdomtree gold“ 140 (KD 17); die Seite verlinkt die anderen Gold-ETCs von WisdomTree aus der Datenbank,
 *   „wisdomtree physical swiss gold“ (260) bleibt Hauptwort der eigenen Seite.
 * Kein Halal-Urteil: nur Index, Größe und welche Produkte es gibt.
 */
export type AnlageZusatz = { satz: string; geschwister: Anlage[] };
export const anlageZusatz = (a: Anlage): AnlageZusatz | null => {
  if (a.slug === "ishares-msci-world-islamic") {
    const aktien = halalAnlagen.filter((x) => x.kategorie === "aktien" && x.groesseSortierwert !== undefined);
    const groesster = aktien.every((x) => (x.groesseSortierwert ?? 0) <= (a.groesseSortierwert ?? 0));
    return {
      satz: `Der ${H1NAME[a.slug]} bildet den MSCI World Islamic Index nach. Dieser MSCI World Islamic ETF ist seit dem ${a.auflage} am Markt${
        groesster && a.groesse ? ` und mit ${a.groesse} Fondsvolumen der größte Halal ETF auf Aktien in unserer Datenbank` : ""
      }.`,
      geschwister: [],
    };
  }
  /* SEO117 Runde 9 (Semrush On Page SEO Checker, Vault data/seo/seo117/semrush-opsc-ideen-2.md): Index und voller Name, die Leser suchen und die auf
     der Seite fehlten („msci usa islamic index“, „ishares msci em“, „ucits etf usd acc“, „developed markets“, „jp morgan em aggregate sukuk index“).
     Belege, abgerufen 09.12.2026: justETF-Profil IE00B296QM64 „bildet den MSCI USA Islamic Index nach“; justETF-Profil IE00B27YCP72 „bildet den MSCI
     Emerging Markets Islamic Index nach“, Kurzname „iShares MSCI EM Islamic“ in den Instrumentenlisten (anlagenKaufbar.ts); HSBC-Factsheet IE000X9FTI22
     vom 31.10.2026 „HSBC MSCI World Islamic Screened UCITS ETF … USD (Acc)“, „MSCI World Islamic Universal Screened Select Index“, „large and mid-cap
     companies across 23 developed markets countries“; justETF-Profil IE000929U2U9 „Der iShares USD Sukuk UCITS ETF USD (Dist) bildet den J.P. Morgan
     EM Aggregate Sukuk Index nach … Sukuk-Wertpapieren aus Schwellenländern, die in US-Dollar emittiert wurden“. Kein Halal-Urteil, nur Index und Name. */
  const INDEX_SATZ: Record<string, string> = {
    "ishares-msci-usa-islamic": "Der iShares MSCI USA Islamic UCITS ETF bildet den MSCI USA Islamic Index nach, mit großen Unternehmen aus den USA.",
    "ishares-msci-emerging-markets-islamic":
      "Der iShares MSCI Emerging Markets Islamic UCITS ETF bildet den MSCI Emerging Markets Islamic Index nach, mit Aktien aus Schwellenländern. Bei vielen Brokern heißt er kurz iShares MSCI EM Islamic.",
    "hsbc-msci-world-islamic-screened":
      "Der HSBC MSCI World Islamic Screened UCITS ETF USD (Acc) bildet den MSCI World Islamic Universal Screened Select Index nach. Darin stecken große und mittlere Unternehmen aus 23 Industrieländern (Developed Markets).",
    "ishares-usd-sukuk-ucits-etf":
      "Der iShares USD Sukuk UCITS ETF USD (Dist) bildet den J.P. Morgan EM Aggregate Sukuk Index nach. Darin stecken Sukuk aus Schwellenländern, die in US-Dollar ausgegeben wurden.",
  };
  if (INDEX_SATZ[a.slug]) return { satz: INDEX_SATZ[a.slug], geschwister: [] };
  if (a.slug === "wisdomtree-physical-gold") {
    const gold = halalAnlagen.filter((x) => x.anbieter === "WisdomTree" && x.kategorie === "gold" && x.zertifizierer.startsWith("Al-Qalam"));
    if (gold.length < 2) return null;
    return { satz: `WisdomTree Gold gibt es in unserer Datenbank als ${gold.length} ETCs mit Shariah-Prüfbericht:`, geschwister: gold };
  }
  return null;
};

/** Die H1: beginnt wie der Title mit dem Namen (SEO90); Krypto behält die Frage. */
export const h1Text = (a: Anlage): string => {
  if (nameVorn(a)) {
    const name = H1NAME[a.slug] ?? a.name;
    const lang = `${name} mit Halal-Nachweis, Kosten und Kurs`;
    return lang.length <= 80 ? lang : `${name} mit Halal-Nachweis und Kosten`;
  }
  return fragtHalal(a) ? `Ist ${a.name} halal?` : hatEigenenBeitrag(a) ? `${a.name} mit Kurs und Sharia-Analyse` : `${a.name} mit Kurs und Nachweis`;
};

/** Erste H2 über dem Antwortsatz, wo die H1 die Frage nicht selbst stellt (SEO90). */
export const frageH2 = (a: Anlage): string | null => (nameVorn(a) ? `Ist ${a.name} halal?` : null);

export type FaqEintrag = { q: string; a: string };

/** FAQ aus den vorhandenen Daten: sichtbar auf der Seite und gleichlautend im FAQPage-Schema. */
export const faqFuer = (a: Anlage): FaqEintrag[] => {
  const faq: FaqEintrag[] = [];
  if (fragtHalal(a)) {
    faq.push({ q: `Ist ${a.name} halal?`, a: `${antwortSatz(a)} Die Quelle steht im Abschnitt Halal dieser Seite.` });
  } else if (!hatEigenenBeitrag(a)) {
    faq.push({ q: `Welchen Nachweis gibt es für ${a.name}?`, a: `${antwortSatz(a)} Die Quelle steht im Abschnitt Halal dieser Seite.` });
  }
  // SEO117 Runde 8: die Frage nach dem Namen selbst („ishares msci world islamic ucits etf“), Antwort nur aus den Daten.
  if (!istKrypto(a)) {
    // SEO117 Runde 9: „Er“ statt des Namens (Semrush: Name zu oft im Text); bei Metall-ETCs der Kassapreis („gold kassapreis“).
    const metall = KASSAPREIS[a.kategorie] ?? (/platinum/.test(a.slug) ? "Platin" : /palladium/.test(a.slug) ? "Palladium" : null);
    faq.push({
      q: `Was ist der ${suchnameVon(a)}?`,
      a: `Er ist ein ${anlageTyp(a)} von ${a.anbieter}${a.isin ? ` mit der ISIN ${a.isin}` : ""}.${a.auflage ? ` Aufgelegt wurde er am ${a.auflage}.` : ""}${
        metall ? ` Sein Kurs folgt dem ${metall}-Kassapreis, abzüglich der laufenden Kosten.` : ""
      }`,
    });
  }
  const n = NACHWEIS[a.slug];
  if (n?.faqFrage && n.faqAntwort) {
    // Index, Board oder Berater statt „geprüft“ (Halal-Prüfer RN19, A7 bis A9): die Frage nennt, was die Quelle wirklich sagt.
    faq.push({ q: n.faqFrage.replace("{name}", a.name), a: n.faqAntwort });
  } else {
    faq.push({
      q: `Wer hat ${a.name} geprüft?`,
      a: `${a.zertifizierer}. Nachweis: ${nachweisKurz(a)}.${a.hinweis ? ` ${a.hinweis}.` : ""}`,
    });
  }
  if (istKrypto(a)) {
    faq.push({
      q: `Ist die Prüfung von ${a.name} eine Fatwa?`,
      a: "Nein. Nach eigenen Worten ist die Sharia-Analyse eine vorläufige Einschätzung, keine Fatwa.",
    });
  } else {
    faq.push({ q: `Was kostet ${a.name} im Jahr?`, a: kostenAntwort(a) });
  }
  if (a.isin) {
    // SEO92: Die WKN steht neben der ISIN, nur wo die Daten sie haben (anlageKennungen.ts); Finanzfluss beantwortet beides in einer Frage.
    const wkn = kennungFuer(a.isin)?.wkn;
    faq.push({
      q: wkn ? `Welche ISIN und WKN hat ${a.name}?` : `Welche ISIN hat ${a.name}?`,
      a: wkn ? `Die ISIN lautet ${a.isin}, die WKN ${wkn}.` : `Die ISIN lautet ${a.isin}.`,
    });
  }
  const kaufbar = a.isin ? ANLAGEN_KAUFBAR[a.isin] : undefined;
  if (kaufbar && kaufbar.kaufbar.length > 0) {
    const ohneRot = kaufbarOhneZinsenRot(kaufbar);
    const gezeigt = ohneRot.slice(0, 5).map((k) => k.anbieter);
    const rest = ohneRot.length - gezeigt.length;
    const zinsen =
      gezeigt.length > 0
        ? ` Im Depot-Vergleich stehen davon bei „ohne Zinsen nutzbar“ grün: ${gezeigt.join(", ")}${rest > 0 ? ` und ${rest} weitere` : ""}. Bei den übrigen Anbietern steht „ohne Zinsen nutzbar“ im Depot-Vergleich nicht grün, oder sie fehlen dort.`
        : " Bei keinem dieser Anbieter steht „ohne Zinsen nutzbar“ im Depot-Vergleich grün.";
    // SEO117 Runde 8: Suchname mit Artikel („… kaufen“), Platz 1 des passenden Vergleichs, kein „laut“ (Elias SEO113-01).
    const platz = platzSatz(a, kaufbar);
    faq.push({
      q: `Wo kann ich den ${suchnameVon(a)} kaufen?`,
      a: `In der Wertpapiersuche oder Produktliste von ${kaufbar.kaufbar.length} ${kaufbar.kaufbar.length === 1 ? "Anbieter" : "Anbietern"} haben wir ihn als kaufbar gefunden.${platz ? ` ${faqText(platz)}` : ""}${zinsen} Die ganze Liste steht im Abschnitt Kaufen. Nicht bei jedem Anbieter haben wir die Kaufbarkeit geprüft.`,
    });
  }
  // SEO92, Plan 3.3 Punkt 8: die drei Fragen, die Finanzfluss je Anlage beantwortet, Antworten nur aus den Daten der Anlage.
  if (!istKrypto(a) && a.ertrag) {
    faq.push({
      q: `Schüttet ${a.name} aus?`,
      a:
        a.ertrag === "ausschuettend"
          ? `Ja, ${a.ertragDetail ?? "ausschüttend"}. ${ERTRAG_ERKLAERUNG.ausschuettend}.`
          : `Nein, ${a.ertragDetail ?? "thesaurierend"}. ${ERTRAG_ERKLAERUNG.thesaurierend}.`,
    });
  }
  if (!istKrypto(a) && a.groesse) {
    faq.push({
      q: `Wie hoch ist das Fondsvolumen von ${a.name}?`,
      a: `Das Fondsvolumen beträgt ${a.groesse}${a.groesseStand ? ` (${a.groesseStand})` : ""}.`,
    });
  }
  if (kaufbar && kaufbar.kaufbar.length > 0) {
    faq.push({ q: `Wo gibt es einen Sparplan auf den ${suchnameVon(a)}?`, a: sparplanAntwort(a, kaufbar) });
  }
  return faq;
};

/** Metall der ETCs, deren Kurs dem Kassapreis folgt (physisch besicherte ETCs); der Edelmetall-Korb hat keinen einzelnen Kassapreis. */
const KASSAPREIS: Partial<Record<Anlage["kategorie"], string>> = { gold: "Gold", silber: "Silber" };

/**
 * SEO117 Runde 9 (Semrush On Page SEO Checker zu WisdomTree Physical Gold: „gesamtkostenquote ter“, „kosten werden fortlaufend anteilig“, „anteilig aus dem
 * fondsvermögen“, „online broker“): Wie die laufenden Kosten bezahlt werden. Beim ETF und Fonds aus dem Fondsvermögen, beim ETC über die Metallmenge je
 * Wertpapier; beides zieht der Anbieter selbst ab, der Leser zahlt sie nicht extra. Dazu die Orderkosten beim Kauf.
 */
const kostenAntwort = (a: Anlage): string => {
  const etc = a.kategorie === "gold" || a.kategorie === "silber" || a.kategorie === "rohstoffe";
  // Prüfung Runde 9b: Aktive Fonds (Comgest, Franklin, BNP) tragen die laufenden Kosten aus dem Basisinformationsblatt, nicht die TER eines ETF, und
  // können einen Ausgabeaufschlag haben (Franklin 5,54 % direkt bei der Fondsgesellschaft, Comgest „Ausgabeaufschlag mit Rabatt“ bei flatex).
  const fonds = !etc && !istEtf(a);
  const wie = etc
    ? "Du zahlst sie nicht extra: Sie werden fortlaufend anteilig von der Metallmenge je Wertpapier abgezogen und stecken schon im Kurs."
    : "Du zahlst sie nicht extra: Sie werden fortlaufend anteilig aus dem Fondsvermögen entnommen und sind in der Wertentwicklung schon berücksichtigt.";
  const kauf = fonds
    ? "Beim Kauf kommen die Orderkosten deines Online-Brokers dazu, bei manchen Depots auch ein Ausgabeaufschlag. Was jedes Depot verlangt, steht im Abschnitt Kaufen."
    : "Beim Kauf kommen die Orderkosten deines Online-Brokers dazu.";
  return `Die laufenden Kosten${fonds ? "" : " (Gesamtkostenquote, TER)"} betragen ${a.kostenLabel} pro Jahr. ${wie} ${kauf}`;
};

/** Was die Ertragsverwendung bedeutet, ein Satz je Art. Steht auf der Anlage-Seite bei den Basisinfos und in der FAQ. */
export const ERTRAG_ERKLAERUNG = {
  thesaurierend: "Gewinne bleiben im Fonds und werden wieder angelegt",
  ausschuettend: "Gewinne werden dir aufs Konto ausgezahlt",
} as const;

/**
 * Antwort auf „Wo gibt es einen Sparplan auf …?“. Nennt nur Anbieter, bei denen ein Portal (Finanzfluss, justETF, finanzen.net, Finanztip) den
 * Sparplan auf genau diese Anlage nennt (Kaufbar-Liste, belegart „portal“; beim Royal Mint dazu `ROYAL_MINT_SPARPLAN`). Wo keine solche Angabe
 * vorliegt, steht das als offen da, nicht als „gibt es nicht“ (Leser-Skill: eine Lücke erscheint nie als Tatsache).
 * SEO117 Runde 8 (Prüfung 8a): Wie die Kaufen-Frage sagt die Antwort, welche davon im Depot-Vergleich bei „ohne Zinsen nutzbar“ grün stehen,
 * damit kein Depot mit Zinsen ohne diesen Hinweis als Sparplan-Weg dasteht (Regelbuch seo-und-blog Z. 40: nur Anbieter mit Halal-Beleg empfehlen).
 */
const aufzaehlung = (n: string[]) => (n.length <= 1 ? n.join("") : `${n.slice(0, -1).join(", ")} und ${n[n.length - 1]}`);
const sparplanAntwort = (a: Anlage, kaufbar: AnlageKaufbar): string => {
  const namen = sparplanNamen(a, kaufbar);
  if (namen.length > 0) {
    const gruen = sparplanGruen(a, kaufbar);
    const rest = namen.filter((x) => !gruen.includes(x));
    // Die kürzere Liste wird genannt: wenige nicht grüne (Royal Mint) oder wenige grüne (World: DKB).
    const zinsen =
      rest.length === 0
        ? ""
        : gruen.length === 0
          ? " Bei keinem davon steht „ohne Zinsen nutzbar“ im Depot-Vergleich grün."
          : rest.length < gruen.length
            ? ` Bei ${aufzaehlung(rest)} steht „ohne Zinsen nutzbar“ im Depot-Vergleich nicht grün.`
            : ` Davon ${gruen.length === 1 ? "steht" : "stehen"} im Depot-Vergleich bei „ohne Zinsen nutzbar“ grün: ${aufzaehlung(gruen)}.`;
    return `Einen Sparplan darauf nennen große Vergleichsportale bei ${aufzaehlung(namen)}.${zinsen} Bei den übrigen Anbietern haben wir den Sparplan nicht einzeln geprüft. Alle Anbieter stehen im Abschnitt Kaufen.`;
  }
  const n = kaufbar.kaufbar.length;
  return `Eine Angabe zum Sparplan darauf haben wir noch nicht. Kaufen kannst du ihn bei ${n} ${n === 1 ? "Anbieter" : "Anbietern"}, die Liste steht im Abschnitt Kaufen.`;
};

/**
 * Die Anbieter aus der Kaufbar-Liste, die im Depot-Vergleich bei „ohne Zinsen nutzbar“ grün stehen (RN19, Halal-Prüfer A17).
 * Zählt nur, wer im angezeigten Depot-Vergleich vorkommt und dort in jeder Zeile (Produkt) seines Hauses grün ist; wer rot
 * oder gelb ist, nicht auftaucht oder nur zum Teil grün ist, wird im FAQ nicht genannt (Regelbuch: wer nicht zinsfrei
 * nutzbar ist, steht unten, rot; bei Zinsen zählt nur der Beleg vom Anbieter).
 */
export const kaufbarOhneZinsenRot = (kaufbar: AnlageKaufbar): AnlageKaufbar["kaufbar"] => {
  const zeilenJeHaus = new Map<string, boolean[]>();
  for (const z of depotAnzeige) {
    if (!z.haus) continue;
    const gruen = !z.abgeraten && z.werte.zinsfreiAbStart === "gut";
    zeilenJeHaus.set(z.haus, [...(zeilenJeHaus.get(z.haus) ?? []), gruen]);
  }
  const gruen = (haus: string) => {
    const z = zeilenJeHaus.get(haus);
    return !!z && z.every(Boolean);
  };
  return kaufbar.kaufbar.filter((k) => (k.haeuser?.length ? k.haeuser : [k.haus]).every(gruen));
};

type Gruppe = "aktien" | "sukuk" | "metalle" | "krypto";

const gruppeVon = (a: Anlage): Gruppe =>
  a.kategorie === "aktien" ? "aktien" : a.kategorie === "sukuk" ? "sukuk" : a.kategorie === "krypto" ? "krypto" : "metalle";

/**
 * Vier verwandte Anlagen: dieselbe Gruppe, reihum ab der nächsten, damit jede Seite gleich viele Links bekommt.
 * Hat die Gruppe zu wenige (Sukuk, Krypto), füllen Anlagen der nächstverwandten Gruppe auf.
 */
export const verwandteAnlagen = (a: Anlage, anzahl = 4): Anlage[] => {
  const g = gruppeVon(a);
  const gleich = halalAnlagen.filter((x) => gruppeVon(x) === g);
  const i = gleich.findIndex((x) => x.slug === a.slug);
  const reihum = gleich.slice(i + 1).concat(gleich.slice(0, i));
  const auswahl = reihum.slice(0, anzahl);
  if (auswahl.length < anzahl) {
    const naechste: Gruppe = g === "sukuk" ? "aktien" : g === "krypto" ? "metalle" : "aktien";
    const auffuellen = halalAnlagen.filter((x) => gruppeVon(x) === naechste && !auswahl.includes(x));
    auswahl.push(...auffuellen.slice(0, anzahl - auswahl.length));
  }
  return auswahl;
};

export type WeiterLink = { to: string; name: string; text: string };

/** Vergleich (wo kaufen) und Beiträge, die zur Gruppe der Anlage gehören. */
export const weiterlesenFuer = (a: Anlage): WeiterLink[] => {
  const g = gruppeVon(a);
  if (g === "aktien") {
    return [
      { to: "/vergleich/depot", name: "Halal Depot Vergleich", text: "Wo du Halal-ETFs kaufst, mit Kosten und Merkmalen." },
      { to: "/blog/halal-etf", name: beitragName("/blog/halal-etf"), text: `${etfListe.length} Halal ETFs mit Kosten und Rendite.` },
      { to: "/blog/sind-aktien-haram", name: beitragName("/blog/sind-aktien-haram"), text: "Wann eine Aktie halal ist und wer das prüft." },
      // SEO106 (Linkplan): der ETF-Sparplan-Vergleich bekommt Zubringer; vier Kacheln füllen das Raster zu zwei mal zwei.
      { to: "/vergleich/etf-sparplan", name: ANKER_VERGLEICH["/vergleich/etf-sparplan"], text: "Jeden Monat automatisch in Halal-ETFs anlegen, ohne Kosten für den Sparplan." },
    ];
  }
  if (g === "sukuk") {
    return [
      { to: "/vergleich/depot", name: "Halal Depot Vergleich", text: "Wo du Sukuk-ETFs kaufst, mit Kosten und Merkmalen." },
      { to: "/blog/sukuk", name: beitragName("/blog/sukuk"), text: "Was hinter islamischen Anleihen steckt." },
      { to: "/blog/halal-etf", name: beitragName("/blog/halal-etf"), text: `${etfListe.length} Halal ETFs mit Kosten und Rendite.` },
    ];
  }
  if (g === "metalle") {
    return [
      { to: "/vergleich/edelmetalle", name: "Edelmetalle kaufen im Depot", text: "Depots für Gold und Silber nach Rang." },
      { to: "/blog/halal-gold-kaufen", name: beitragName("/blog/halal-gold-kaufen"), text: "Fünf Wege von Barren bis Gold-ETC." },
      { to: "/blog/nisab", name: beitragName("/blog/nisab"), text: "Welche der beiden Grenzen für dich gilt." },
    ];
  }
  return [
    { to: "/vergleich/krypto", name: "Krypto-Vergleich", text: "Börsen mit echten Coins, mit Angabe zu den Zinsen je Anbieter." },
    { to: "/blog/ist-bitcoin-halal", name: beitragName("/blog/ist-bitcoin-halal"), text: "Die drei Kategorien und der echte Streitpunkt." },
    { to: "/blog/zakat-auf-aktien-etf-krypto", name: beitragName("/blog/zakat-auf-aktien-etf-krypto"), text: "Was von Depot und Krypto in die Zakat-Rechnung geht." },
  ];
};
