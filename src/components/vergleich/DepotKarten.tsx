import { Check, Minus, TriangleAlert } from "lucide-react";
import { istHaken } from "./VergleichsBausteine";
import { Kachel, Wert, euro } from "./GiroKarten";
import { FussnoteZeile } from "./VergleichsBausteine";
import { flatexWertHinweis } from "@/data/flatexHinweise";

/**
 * Kacheln der Depot-Karten am Handy, gleiche Bauart wie die Girokonto-Karten (Elias 15.11.2026: „Mach das auch beim
 * Depot-Vergleich“). Eine Hakenzeile aus der Zins-Ampel, darunter vier Kacheln: Halal-ETFs und Fonds, Sukuk,
 * Depotgebühr im Jahr, Kosten pro Order. Alle Werte sind dieselben Zellen wie in der Tabelle, nichts ist neu gerechnet.
 * Krypto und die übrigen Vergleiche behalten die Hakenliste.
 */
export type DepotWerte = {
  zinsfrei: string | undefined;
  halalEtfsFonds: string | null | undefined;
  halalSukuk: string | null | undefined;
  depotgebuehr: string | null | undefined;
  /** Kurzform, falls vorhanden („ab 9,90€“). */
  orderkosten: string | null | undefined;
  /** Kennung des Angebots: flatex bekommt unter der Depotgebühr die Pflichtfußnote (`src/data/flatexHinweise.ts`). */
  anbieterId?: string;
  /** Andere vier Kacheln statt Halal-ETFs, Sukuk, Depotgebühr, Kosten pro Order (Edelmetalle, VG24-02). Werte aus denselben Zellen wie die Tabelle. */
  kacheln?: Array<{ label: string; text: string | null | undefined }>;
};

/**
 * Depot-Stil mit eigenen Kacheln (VG24-02, Elias 03.12.2026: „Warum sieht der Halal Gold kaufen Vergleich anders aus als die anderen?“):
 * Ein Vergleich, der Depots zeigt, aber anderes zählt (Edelmetalle), nimmt Kopf, Kasten und Karten des Depot-Vergleichs und nennt hier
 * nur die vier Zeilen seiner Kacheln.
 */
export type DepotKachel = { key: string; label: string };
/** `depot` an VergleichsSeite, Karten und Kasten: `true` für die Depot-Kacheln, sonst die eigenen Kacheln. */
export type DepotStil = boolean | { kacheln: DepotKachel[] };
export const kachelnVon = (depot: DepotStil | undefined): DepotKachel[] | undefined =>
  depot && typeof depot === "object" ? depot.kacheln : undefined;

/** Die Zeile mit dem Haken: nur, was die Zins-Ampel des Depots belegt, wie die Zeile „Ohne Zinsen nutzbar“ der Tabelle. */
export const depotZinsZeile = (zinsfrei: string | undefined): { text: string; zeichen: "ja" | "teils" | "offen" } => {
  if (zinsfrei === "gut") return { text: "Ohne Zinsen nutzbar", zeichen: "ja" };
  if (zinsfrei === "teils") return { text: "Zinsen abschaltbar", zeichen: "teils" };
  return { text: "Zinsen: nicht geprüft", zeichen: "offen" };
};

/** Lange Werte („0,99€, ETF-Kauf ab 250€: 0€“) bekommen kleinere Schrift, damit die Kachel nicht in die Höhe wächst. */
const WertText = ({ text }: { text: string | null | undefined }) =>
  text && istHaken(text) ? (
    <Check className="h-5 w-5 text-success" aria-label="ja, kaufbar" />
  ) : text ? (
    <span className={`font-bold leading-tight text-foreground ${text.length > 14 ? "text-[14px]" : "text-[16px]"}`}>{euro(text)}</span>
  ) : (
    <Wert leise>–</Wert>
  );

export const DepotInhalt = ({ w }: { w: DepotWerte }) => {
  const z = depotZinsZeile(w.zinsfrei);
  const Icon = z.zeichen === "ja" ? Check : z.zeichen === "teils" ? TriangleAlert : Minus;
  const farbe = z.zeichen === "ja" ? "text-success" : z.zeichen === "teils" ? "text-warning" : "text-muted-foreground/60";
  return (
    <>
      <p className="mt-3 flex items-start gap-2 text-[14px] font-semibold leading-snug text-foreground">
        <Icon className={`mt-0.5 h-4 w-4 shrink-0 ${farbe}`} aria-hidden />
        <span>{z.text}</span>
      </p>
      {w.kacheln ? (
      <div className="mt-2.5 grid grid-cols-2 gap-2">
        {w.kacheln.map((k) => (
          <Kachel key={k.label} label={k.label}>
            <WertText text={k.text} />
          </Kachel>
        ))}
      </div>
      ) : (
      <div className="mt-2.5 grid grid-cols-2 gap-2">
        <Kachel label="Halal-ETFs und Fonds">
          <WertText text={w.halalEtfsFonds} />
        </Kachel>
        <Kachel label="Sukuk">
          <WertText text={w.halalSukuk} />
        </Kachel>
        <Kachel label="Depotgebühr (Jahr)">
          {flatexWertHinweis(w.anbieterId, "depotgebuehr") && w.depotgebuehr ? (
            <span className="flex flex-col">
              <WertText text={w.depotgebuehr} />
              <FussnoteZeile text={flatexWertHinweis(w.anbieterId, "depotgebuehr")!} />
            </span>
          ) : (
            <WertText text={w.depotgebuehr} />
          )}
        </Kachel>
        <Kachel label="Kosten pro Order">
          <WertText text={w.orderkosten} />
        </Kachel>
      </div>
      )}
    </>
  );
};
