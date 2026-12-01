import { halalAnlagen, type Anlage } from "@/data/halalAnlagen";
import { regionFuer } from "@/data/anlageRegion";

/**
 * „Am besten für …“ im Kopf der Anlage-Seite (SEO93, Auftrag der Hauptsitzung nach Elias 01.12.: „Wenn sie sehr optimiert ist, ist top.“,
 * raw/2026-12-01-elias-seo93-01-anlageseiten-gut-ahrefs-alle-erlaubnisse-nur-erste.md).
 *
 * Ein kurzer Satz je Anlage, nur aus den Datendateien: Kosten, Fondsgröße, Ertragsverwendung, Bauart, Region (anlageRegion.ts), Auflage
 * und was im Nachweis-Text steht. Jeder Satz trägt eine Zahl. Ein Vergleich („der größte“, „der einzige“, „kein … kostet weniger“) wird
 * bei jedem Aufruf gegen alle Anlagen der Liste nachgerechnet; stimmt er nicht mehr, fällt der Satz weg statt falsch dazustehen.
 * Nie „der beste ETF“ (Regelbuch woerter-und-ton, Elias 02.11.), keine Kostensuperlative bei Gold (Elias 04.11.: nie „das billigste Gold“).
 * Wo die Daten keinen ehrlichen Satz tragen (Xtrackers Salam neben dem gleich teuren iShares Sukuk, Platin, Palladium, Krypto), steht keiner.
 * Die Zwecke der acht ETFs aus /blog/halal-etf sind dort wortgleich übernommen, wo sie eine Zahl tragen (halalEtfListe.ts `amBestenFuer`).
 */
export type AmBestenFuer = { zweck: string; grund: string };

const AUF = "auf unserer Liste";
const istEtf = (a: Anlage) => !a.replikation?.includes("kein ETF");
const thes = (a: Anlage) => a.ertrag === "thesaurierend";
const region = (a: Anlage) => (a.isin ? regionFuer(a.isin)?.label : undefined);
const aktienEtf = (a: Anlage) => a.kategorie === "aktien" && istEtf(a);
const jahr = (a: Anlage) => a.auflage?.slice(-4);
const kostenImJahr = (a: Anlage) => `${a.kostenLabel} Kosten im Jahr`;
/** Kosten bei 10.000 €, auf ganze Euro gerundet (Leser-Skill: Euro statt nur Prozent). */
const euroBei10000 = (a: Anlage) => `${Math.round(a.kosten * 100).toLocaleString("de-DE")} €`;

const gruppe = (p: (a: Anlage) => boolean) => halalAnlagen.filter(p);
/** Größter Fonds der Gruppe (Sortierwert in Mio., wie die Liste sortiert). */
const groesster = (a: Anlage, g: Anlage[]) =>
  a.groesseSortierwert !== undefined && g.every((x) => (x.groesseSortierwert ?? 0) <= a.groesseSortierwert!);
/** Keine Anlage der Gruppe kostet weniger (Gleichstand zählt mit). */
const kostenMin = (a: Anlage, g: Anlage[]) => g.every((x) => x.kosten >= a.kosten);
const einzige = (a: Anlage, g: Anlage[]) => g.length === 1 && g[0].slug === a.slug;
const datum = (s?: string) => (s ? s.split(".").reverse().join("") : "");
const aeltester = (a: Anlage, g: Anlage[]) => !!a.auflage && g.every((x) => x.slug === a.slug || datum(x.auflage) > datum(a.auflage));

type Regel = (a: Anlage) => AmBestenFuer | undefined;

const REGELN: Record<string, Regel> = {
  "ishares-msci-world-islamic": (a) =>
    groesster(a, gruppe(aktienEtf))
      ? { zweck: "den Einstieg mit einem ETF", grund: `mit ${a.groesse} der größte Aktien-ETF ${AUF}, am Markt seit ${jahr(a)}` }
      : undefined,
  "invesco-dow-jones-islamic-global-developed-markets": (a) =>
    thes(a) && groesster(a, gruppe((x) => aktienEtf(x) && thes(x)))
      ? { zweck: "Gewinne, die im Fonds bleiben", grund: `mit ${a.groesse} der größte thesaurierende Aktien-ETF ${AUF}` }
      : undefined,
  "invesco-msci-acwi-islamic-m-series": (a) => ({
    zweck: "Industrie- und Schwellenländer in einem ETF",
    grund: kostenImJahr(a),
  }),
  "hsbc-msci-world-islamic-screened": (a) =>
    thes(a) && kostenMin(a, gruppe((x) => aktienEtf(x) && thes(x) && region(x) === "Welt" && x.bauart === "passiv"))
      ? { zweck: "niedrige Kosten ohne Ausschüttung", grund: `${a.kostenLabel} im Jahr, kein thesaurierender Welt-ETF ${AUF} kostet weniger` }
      : undefined,
  "ishares-msci-usa-islamic": (a) =>
    groesster(a, gruppe((x) => aktienEtf(x) && region(x) === "USA"))
      ? { zweck: "einen Fokus auf die USA", grund: `mit ${a.groesse} der größte USA-ETF ${AUF}, ${kostenImJahr(a)}` }
      : undefined,
  "hsbc-msci-usa-islamic-screened": (a) =>
    einzige(a, gruppe((x) => aktienEtf(x) && thes(x) && region(x) === "USA"))
      ? { zweck: "die USA ohne Ausschüttung", grund: `der einzige thesaurierende USA-ETF ${AUF}, ${kostenImJahr(a)}` }
      : undefined,
  "ishares-msci-emerging-markets-islamic": (a) =>
    groesster(a, gruppe((x) => aktienEtf(x) && region(x) === "Schwellenländer"))
      ? { zweck: "Schwellenländer", grund: `mit ${a.groesse} der größte Schwellenländer-ETF ${AUF}, ${kostenImJahr(a)}` }
      : undefined,
  "hsbc-msci-emerging-markets-islamic-screened-capped": (a) =>
    einzige(a, gruppe((x) => aktienEtf(x) && thes(x) && region(x) === "Schwellenländer"))
      ? {
          zweck: "Schwellenländer ohne Ausschüttung",
          grund: `der einzige thesaurierende Schwellenländer-ETF ${AUF}, ${kostenImJahr(a)}`,
        }
      : undefined,
  "hsbc-msci-europe-islamic-screened": (a) =>
    einzige(a, gruppe((x) => aktienEtf(x) && region(x) === "Europa"))
      ? { zweck: "einen Fokus auf Europa", grund: `der einzige Europa-ETF ${AUF}, ${kostenImJahr(a)}` }
      : undefined,
  "hanetf-saturna-al-kawthar-global-focused-equity": (a) =>
    einzige(a, gruppe((x) => aktienEtf(x) && x.bauart === "aktiv"))
      ? { zweck: "eine aktive Auswahl statt Index", grund: `der einzige aktive Aktien-ETF ${AUF}, ${kostenImJahr(a)}` }
      : undefined,
  "comgest-growth-europe-s-eur-acc": (a) =>
    einzige(a, gruppe((x) => x.kategorie === "aktien" && x.bauart === "aktiv" && !istEtf(x) && region(x) === "Europa"))
      ? { zweck: "eine aktive Auswahl in Europa", grund: `der einzige aktiv verwaltete Europa-Fonds ${AUF}, ${kostenImJahr(a)}` }
      : undefined,
  "franklin-shariah-technology-fund-a-acc-usd": (a) =>
    einzige(a, gruppe((x) => /technolog/i.test(x.name)))
      ? { zweck: "einen Fokus auf Technologie", grund: `der einzige Technologie-Fonds ${AUF}, ${kostenImJahr(a)}` }
      : undefined,
  "ishares-usd-sukuk-ucits-etf": (a) =>
    groesster(a, gruppe((x) => x.kategorie === "sukuk")) && a.ertragDetail?.includes("quartalsweise")
      ? { zweck: "einen Teil ohne Aktien", grund: `mit ${a.groesse} der größte Sukuk-ETF ${AUF}, Ausschüttung jedes Quartal` }
      : undefined,
  "bnp-paribas-islamic-fund-hilal-income-classic-c": (a) =>
    einzige(a, gruppe((x) => x.kategorie === "sukuk" && thes(x)))
      ? {
          zweck: "Sukuk ohne Ausschüttung",
          grund: `der einzige thesaurierende Sukuk-Fonds ${AUF}, ${kostenImJahr(a)}`,
        }
      : undefined,
  "royal-mint-responsibly-sourced-physical-gold": (a) =>
    a.zertifikatHinweis?.includes("Barren und Münzen ausliefern")
      ? { zweck: "Gold, das du dir auch als Barren oder Münzen liefern lassen kannst", grund: kostenImJahr(a) }
      : undefined,
  "invesco-physical-gold-etc": (a) =>
    groesster(a, gruppe((x) => x.kategorie === "gold"))
      ? { zweck: "einen großen Fonds", grund: `mit ${a.groesse} die größte Gold-Anlage ${AUF}, ${kostenImJahr(a)}` }
      : undefined,
  "wisdomtree-physical-gold": (a) =>
    aeltester(a, gruppe((x) => x.kategorie === "gold"))
      ? { zweck: "viele Jahre Kursverlauf", grund: `seit ${jahr(a)} am Markt, länger als jede andere Gold-Anlage ${AUF}` }
      : undefined,
  "wisdomtree-core-physical-gold": (a) =>
    kostenMin(a, gruppe((x) => x.kategorie === "gold"))
      ? { zweck: "niedrige Kosten", grund: `${a.kostenLabel} im Jahr, bei 10.000 € also ${euroBei10000(a)}` }
      : undefined,
  "wisdomtree-physical-swiss-gold": (a) =>
    region(a) === "Schweiz"
      ? { zweck: "Gold, das in der Schweiz lagert", grund: `${a.groesse} groß, ${kostenImJahr(a)}` }
      : undefined,
  "invesco-physical-silver": (a) =>
    kostenMin(a, gruppe((x) => x.kategorie === "silber"))
      ? { zweck: "niedrige Kosten", grund: `${a.kostenLabel} im Jahr, bei 10.000 € also ${euroBei10000(a)}` }
      : undefined,
  "wisdomtree-physical-silver": (a) =>
    groesster(a, gruppe((x) => x.kategorie === "silber"))
      ? { zweck: "einen großen Fonds", grund: `mit ${a.groesse} die größte Silber-Anlage ${AUF}, am Markt seit ${jahr(a)}` }
      : undefined,
  "wisdomtree-core-physical-silver": (a) =>
    kostenMin(a, gruppe((x) => x.kategorie === "silber"))
      ? { zweck: "niedrige Kosten", grund: `${a.kostenLabel} im Jahr, bei 10.000 € also ${euroBei10000(a)}` }
      : undefined,
  "wisdomtree-physical-precious-metals": (a) =>
    a.zertifikatHinweis?.includes("Gold, Silber, Platin und Palladium")
      ? { zweck: "vier Edelmetalle in einer Anlage", grund: `Gold, Silber, Platin und Palladium für ${kostenImJahr(a)}` }
      : undefined,
};

export const amBestenFuer = (a: Anlage): AmBestenFuer | undefined => REGELN[a.slug]?.(a);

/** Der ganze Satz als Text, etwa für Tests und Schema. */
export const amBestenFuerSatz = (a: Anlage): string | undefined => {
  const b = amBestenFuer(a);
  return b ? `Am besten für ${b.zweck}: ${b.grund}.` : undefined;
};
