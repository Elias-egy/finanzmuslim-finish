import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Flagge } from "@/components/land/Flagge";
import { landFreigegebenSchlank } from "@/data/land/freigabe";
import { LAENDER, landPfad } from "@/lib/land";
import { ereignis } from "@/lib/messung";
import { useBesucherLand, useHinweisLand } from "@/lib/useLand";

/**
 * Knöpfe und Zeilen für Besucher aus Österreich auf Seiten und in Kästen mit deutschen Anbietern (VG21, 01.12.2026, Plan Schritt 8a,
 * Elias VG20-03: „Zeile oben, Knöpfe zu AT“). Für Deutsche rendern beide nichts, die Seite bleibt wie heute. Die Seite wird nie
 * umgeleitet: Wer hier ist, sieht den deutschen Inhalt und den Weg in den Vergleich seines Landes. Das Land und die Adresse
 * kommen aus `LAENDER` und `landPfad`, die Schweiz (Entwurf) bekommt nie einen Knopf (`landFreigegebenSchlank`).
 */
export type LandKategorie = "depot" | "girokonto" | "edelmetalle" | "krypto";

const WORT: Record<LandKategorie, { knopf: string; zeile: string }> = {
  depot: { knopf: "Depots", zeile: "Deine Depots" },
  girokonto: { knopf: "Girokonten", zeile: "Deine Girokonten" },
  edelmetalle: { knopf: "Gold", zeile: "Dein Gold" },
  krypto: { knopf: "Krypto", zeile: "Dein Krypto" },
};

/** Die Kategorie zu einer deutschen Vergleichsadresse (`/vergleich/depot`, auch mit Anker oder Abfrage), sonst null. ETF-Sparplan zählt zum Depot. */
export const kategorieAusZiel = (adresse: string): LandKategorie | null => {
  const m = adresse.match(/^\/vergleich\/(depot|girokonto|krypto|edelmetalle|etf-sparplan)(?:[/?#]|$)/);
  if (!m) return null;
  return m[1] === "etf-sparplan" ? "depot" : (m[1] as LandKategorie);
};

const ziel = (kategorie: LandKategorie, land: "at" | "ch") => landPfad(`/vergleich/${kategorie}`, land);

/** „Depots für Österreich ansehen“: ein Knopf zum Vergleich im Land, nur für Besucher aus einem Land mit fertigem Vergleich. */
export const LandKnopf = ({ kategorie, ziel: adresse, className = "" }: { kategorie?: LandKategorie; ziel?: string; className?: string }) => {
  const land = useBesucherLand();
  const art = kategorie ?? (adresse ? kategorieAusZiel(adresse) : null);
  if (land === "de" || !art || !landFreigegebenSchlank(land, `/vergleich/${art}`)) return null;
  return (
    <Link
      to={ziel(art, land)}
      data-land-knopf={land}
      className={`inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-primary bg-card px-4 text-[16px] font-bold text-primary hover:bg-accent ${className}`}
    >
      <Flagge land={land} />
      {WORT[art].knopf} für {LAENDER[land].mitArtikel} ansehen
      <ArrowRight className="h-4 w-4" aria-hidden />
    </Link>
  );
};

/**
 * Zeile oben auf Seiten, die nur für Deutschland gelten (Depot-Nummer-1, norisbank, Sparkassen-Broker, Startseiten je Broker):
 * „Dieses Angebot gilt mit Wohnsitz in Deutschland · Deine Depots für Österreich“, das Zweite ist der Link in den Vergleich.
 * Seit LGB11 (31.12.2026) reicht dafür die Zeitzone (`useHinweisLand`), umgestellt wird niemand. `ohneAngebot` für Seiten mit mehreren Banken:
 * „Du bist in Österreich · Deine Girokonten für Österreich“ (Satz wie auf der Startseite).
 */
const ORT = { at: "in Österreich", ch: "in der Schweiz" } as const;

export const NurDeutschlandZeile = ({ kategorie, ohneAngebot = false, className = "" }: { kategorie: LandKategorie; ohneAngebot?: boolean; className?: string }) => {
  const land = useHinweisLand();
  if (land === "de" || !landFreigegebenSchlank(land, `/vergleich/${kategorie}`)) return null;
  return (
    <p
      data-nur-deutschland={land}
      className={`flex flex-wrap items-center gap-x-2 gap-y-1 rounded-lg border border-border bg-accent px-3 py-2 text-[14px] text-foreground ${className}`}
    >
      <span className="inline-flex items-center gap-2">
        <Flagge land={land} />
        <span>{ohneAngebot ? `Du bist ${ORT[land]}` : `Dieses Angebot gilt mit Wohnsitz in ${LAENDER.de.name}`}</span>
      </span>{" "}
      <span aria-hidden="true" className="hidden text-muted-foreground sm:inline">
        ·
      </span>{" "}
      <Link
        to={ziel(kategorie, land)}
        onClick={() => ereignis("land_wechsel", { von: "de", nach: land, stelle: "nur-deutschland" })}
        className="inline-flex min-h-[44px] items-center font-semibold text-primary underline-offset-2 hover:underline sm:min-h-0"
      >
        {WORT[kategorie].zeile} für {LAENDER[land].mitArtikel}
      </Link>
    </p>
  );
};
