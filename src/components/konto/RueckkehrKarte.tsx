import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, X } from "lucide-react";
import { AUFBAU_KONTO, KONTO_FERTIG_PFAD } from "@/config/aufbauKonto";
import { NORIS_EIGNUNG, NORIS_EIGNUNG_SATZ } from "@/data/norisEignung";
import { besucherLandJetzt } from "@/lib/besucherLand";
import { istZurueck, merkeVerlassen, schliesseRueckkehr } from "@/lib/rueckkehrKarte";

/**
 * „Hat etwas nicht gepasst?“ (Entwurf a3, 31.12.2026): leise Karte am unteren Rand, nur nach der Rückkehr von der norisbank, wegtippbar.
 * Drei Antworten, jede führt auf einen Weg, den es schon gibt. „Selbstständig“ trägt `ph-no-capture` wie `NorisEignung`: Wer dort tippt, sagt
 * etwas über seinen Beruf. Liegt über der Seite und unter dem Cookie-Fenster (z-60) und dem Kopf (z-50).
 */
type Antwort = "selbst" | "ausweis" | "bar";
const WAHL: [Antwort, string][] = [
  ["selbst", "Selbstständig"],
  ["ausweis", "Ausweisen"],
  ["bar", "Bargeld in der Filiale"],
];

const LINK = "mt-1 inline-flex min-h-[44px] items-center gap-1.5 text-[16px] font-bold text-primary";

const RueckkehrKarte = ({ ident, bar }: { ident: string; bar: { satz: string; name: string; ziel: string } }) => {
  const [da, setDa] = useState(false);
  const [antwort, setAntwort] = useState<Antwort | null>(null);

  useEffect(() => {
    const pruefe = () => {
      if (document.visibilityState !== "hidden" && istZurueck()) setDa(true);
    };
    const sicht = () => (document.visibilityState === "hidden" ? merkeVerlassen() : pruefe());
    pruefe();
    window.addEventListener("pagehide", merkeVerlassen);
    window.addEventListener("pageshow", pruefe);
    document.addEventListener("visibilitychange", sicht);
    return () => {
      window.removeEventListener("pagehide", merkeVerlassen);
      window.removeEventListener("pageshow", pruefe);
      document.removeEventListener("visibilitychange", sicht);
    };
  }, []);

  if (!da || besucherLandJetzt() !== "de") return null;
  const zu = () => {
    schliesseRueckkehr();
    setDa(false);
  };

  return (
    <aside
      aria-labelledby="rueckkehr-titel"
      data-rueckkehr
      className="fixed inset-x-3 bottom-[max(12px,env(safe-area-inset-bottom))] z-40 mx-auto max-w-[366px] rounded-2xl border border-border bg-card px-4 pb-4 pt-1.5 shadow-[0_8px_32px_-8px_rgb(21_27_40/.28)]"
    >
      <div className="flex items-center justify-between">
        <p id="rueckkehr-titel" className="text-[17px] font-bold leading-6 text-foreground">Hat etwas nicht gepasst?</p>
        <button type="button" aria-label="Schließen" onClick={zu} data-rueckkehr-zu className="-mr-3 flex h-11 w-11 items-center justify-center text-foreground/70 hover:text-foreground">
          <X className="h-5 w-5" aria-hidden />
        </button>
      </div>
      <div className="mt-0.5 flex flex-wrap gap-2">
        {WAHL.map(([a, text]) => (
          <button
            key={a}
            type="button"
            aria-pressed={antwort === a}
            data-rueckkehr-wahl={a}
            onClick={() => setAntwort(a)}
            className={`h-11 rounded-xl border px-4 text-[15px] font-semibold text-primary transition-colors ${a === "selbst" ? "ph-no-capture " : ""}${
              antwort === a ? "border-primary bg-accent ring-1 ring-primary" : "border-primary/45 bg-background hover:bg-accent"
            }`}
          >
            {text}
          </button>
        ))}
      </div>
      <div aria-live="polite" className="text-[16px] leading-snug text-foreground">
        {antwort === "selbst" && (
          <div className="ph-no-capture mt-3.5" data-rueckkehr-antwort="selbst">
            <p>{NORIS_EIGNUNG_SATZ}</p>
            <Link to={NORIS_EIGNUNG.ziel} className={LINK}>
              {NORIS_EIGNUNG.link}
              <ArrowRight className="h-[18px] w-[18px] shrink-0" aria-hidden />
            </Link>
          </div>
        )}
        {antwort === "ausweis" && (
          <div className="mt-3.5" data-rueckkehr-antwort="ausweis">
            <p>Halte deinen Personalausweis oder Reisepass bereit. Du kannst dich per {ident} ausweisen.</p>
            {AUFBAU_KONTO.kontoFertig && (
              <Link to={KONTO_FERTIG_PFAD} className={LINK}>
                Schritt für Schritt abhaken
                <ArrowRight className="h-[18px] w-[18px] shrink-0" aria-hidden />
              </Link>
            )}
          </div>
        )}
        {antwort === "bar" && (
          <div className="mt-3.5" data-rueckkehr-antwort="bar">
            <p>{bar.satz}</p>
            <a href={bar.ziel} onClick={zu} className={LINK}>
              Zur {bar.name}
              <ArrowRight className="h-[18px] w-[18px] shrink-0" aria-hidden />
            </a>
          </div>
        )}
      </div>
    </aside>
  );
};

export default RueckkehrKarte;
