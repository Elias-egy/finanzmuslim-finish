import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, X } from "lucide-react";
import GiroKnopfHinweis from "@/components/GiroKnopfHinweis";
import { AUFBAU_KONTO, KONTO_FERTIG_PFAD } from "@/config/aufbauKonto";
import { NORIS_EIGNUNG, NORIS_EIGNUNG_SATZ } from "@/data/norisEignung";
import { besucherLandJetzt } from "@/lib/besucherLand";
import { ereignis } from "@/lib/messung";
import { merkeVerlassen, rueckkehr, schliesseRueckkehr, type Rueckkehr } from "@/lib/rueckkehrKarte";

/**
 * Rückkehr von der norisbank (Entwurf r1, 31.12.2026, ersetzt die Karte am unteren Rand aus a3). Elias: Sie wirkte wie ein Pop-up ohne Bezug zu
 * dem, was man vorher getan hat (Vault raw/2026-12-31-elias-at2-02-fundiert-popup-mails-profis-conversion.md). Darum kein Fenster: Der Knopf, auf
 * den die Person getippt hat, wird an seiner Stelle zur Rückfrage, die sagt, wo sie gerade war. Nichts scrollt von selbst. Ob jemand den Antrag
 * abgeschickt hat, sehen wir nicht und behaupten es nie. „Selbstständig“ trägt `ph-no-capture` und wird nicht gezählt, weil es etwas über den Beruf sagt.
 */
type Teil = "kurz" | "lang" | "offen" | "zinsen" | "ausweis" | "selbst" | "schaue" | "ja";
type Zustand = { r: Rueckkehr | null; zu: () => void; ident: string; bank: string | null; konten: number };
const Kontext = createContext<Zustand | null>(null);

/** Einmal um die Seite: merkt Weggehen und Wiederkommen. */
export const RueckkehrRahmen = ({ ident, bank, konten, stellen, children }: { ident: string; bank: string | null; konten: number; stellen: string[]; children: ReactNode }) => {
  const [r, setR] = useState<Rueckkehr | null>(null);
  useEffect(() => {
    if (!AUFBAU_KONTO.rueckkehr || besucherLandJetzt() !== "de") return;
    const pruefe = () => {
      if (document.visibilityState !== "hidden") setR(rueckkehr());
    };
    const verlassen = () => merkeVerlassen();
    const sicht = () => (document.visibilityState === "hidden" ? verlassen() : pruefe());
    // Nach einem neuen Laden ist ein aufgeklappter Block wieder zu: Dann steht die Rückfrage am ersten Knopf.
    const frisch = rueckkehr();
    if (frisch) setR(stellen.includes(frisch.stelle) ? frisch : { ...frisch, stelle: stellen[0] });
    window.addEventListener("pagehide", verlassen);
    window.addEventListener("pageshow", pruefe);
    document.addEventListener("visibilitychange", sicht);
    return () => {
      window.removeEventListener("pagehide", verlassen);
      window.removeEventListener("pageshow", pruefe);
      document.removeEventListener("visibilitychange", sicht);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const zu = () => {
    schliesseRueckkehr();
    setR(null);
  };
  return <Kontext.Provider value={{ r, zu, ident, bank, konten }}>{children}</Kontext.Provider>;
};

const FLAECHE = "flex min-h-[52px] w-full items-center gap-3 rounded-xl bg-background px-3.5 py-2 text-[16px] font-semibold leading-tight text-foreground";
const ZEILE = `${FLAECHE} justify-between text-left`;
const LEISE = "mt-1 flex min-h-[44px] w-full items-center justify-center text-[15px] font-semibold text-primary";
const Pfeil = () => <ArrowRight className="h-[18px] w-[18px] shrink-0 text-primary" aria-hidden />;

const OFFEN: [Teil, string][] = [
  ["zinsen", "Da stand etwas von Zinsen"],
  ["ausweis", "Mein Ausweis fehlt gerade"],
  ["selbst", "Ich bin selbstständig"],
  ["schaue", "Ich schaue mich noch um"],
];

const Rueckfrage = ({ z, weiter }: { z: Zustand & { r: Rueckkehr }; weiter: ReactNode }) => {
  const anfang: Teil = z.r.dauer;
  const [teil, setTeil] = useState<Teil>(anfang);
  const [start, setStart] = useState<Teil>(anfang);
  const titel = useRef<HTMLHeadingElement>(null);
  const getippt = useRef(false);
  useEffect(() => {
    ereignis("rueckkehr_karte", { was: "gezeigt", dauer: z.r.dauer, stelle: z.r.stelle });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => {
    if (getippt.current) titel.current?.focus({ preventScroll: true });
  }, [teil]);
  const geh = (t: Teil) => {
    getippt.current = true;
    if (t === "offen") setStart("offen");
    if (t !== "selbst" && t !== start) ereignis("rueckkehr_karte", { was: t, dauer: z.r.dauer, stelle: z.r.stelle });
    setTeil(t);
  };
  const kopf = (text: string) => (
    <h3 ref={titel} tabIndex={-1} className="pr-9 text-[20px] font-bold leading-[1.25] tracking-tight text-foreground outline-none">
      {text}
    </h3>
  );
  const satz = (text: string) => <p className="mt-1.5 text-[16px] leading-snug text-foreground">{text}</p>;
  const zurueck = (
    <button type="button" className={LEISE} onClick={() => geh(start)}>
      Etwas anderes
    </button>
  );
  const wahl = (
    <div className="mt-3.5 grid gap-2">
      {OFFEN.map(([t, text]) => (
        <button key={t} type="button" data-rueckkehr-wahl={t} onClick={() => geh(t)} className={`${ZEILE}${t === "selbst" ? " ph-no-capture" : ""}`}>
          {text}
          <Pfeil />
        </button>
      ))}
    </div>
  );
  const knopf = <div className="mt-3.5">{weiter}</div>;

  return (
    <div data-rueckkehr={teil} aria-live="polite" className="relative rounded-2xl bg-accent px-4 pb-3 pt-5">
      <button type="button" aria-label="Schließen" onClick={z.zu} data-rueckkehr-zu className="absolute right-1 top-1.5 flex h-11 w-11 items-center justify-center text-foreground/70 hover:text-foreground">
        <X className="h-[18px] w-[18px]" aria-hidden />
      </button>
      <div key={teil} className="motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-1 motion-safe:duration-200">
        {(teil === "kurz" || teil === "lang") && <p className="mb-0.5 pr-9 text-[15px] font-semibold text-primary">Du warst gerade bei der norisbank</p>}
        {teil === "kurz" && (
          <>
            {kopf("Ist noch etwas offen?")}
            {wahl}
            {knopf}
          </>
        )}
        {teil === "lang" && (
          <>
            {kopf("Hast du den Antrag abgeschickt?")}
            {satz("Das sehe ich von hier aus nicht.")}
            <div className="mb-2 mt-3.5 grid grid-cols-2 gap-2">
              <button type="button" data-rueckkehr-wahl="ja" onClick={() => geh("ja")} className={`${FLAECHE} justify-center`}>Ja</button>
              <button type="button" data-rueckkehr-wahl="offen" onClick={() => geh("offen")} className={`${FLAECHE} justify-center`}>Noch nicht</button>
            </div>
          </>
        )}
        {teil === "offen" && (
          <>
            {kopf("Kein Problem. Was ist noch offen?")}
            {wahl}
            {knopf}
          </>
        )}
        {teil === "zinsen" && (
          <>
            {kopf("Dein Girokonto bringt keine Zinsen")}
            {satz("Kommt ein Tagesgeldkonto mit, lässt du es leer. Einen Dispo beantragst du nicht.")}
            <GiroKnopfHinweis anbieter="norisbank" className="mt-3" />
            {knopf}
            {zurueck}
          </>
        )}
        {teil === "ausweis" && (
          <>
            {kopf("Dann mach es, wenn er da ist")}
            {satz(`Du brauchst deinen Personalausweis oder Reisepass. Ausweisen kannst du dich per ${z.ident}.`)}
            {AUFBAU_KONTO.kontoFertig && (
              <Link to={KONTO_FERTIG_PFAD} className={`${ZEILE} mt-3.5`}>
                Schritt für Schritt abhaken
                <Pfeil />
              </Link>
            )}
            {knopf}
            {zurueck}
          </>
        )}
        {teil === "selbst" && (
          <div className="ph-no-capture">
            {kopf("Dafür gibt es Geschäftskonten")}
            {satz(NORIS_EIGNUNG_SATZ)}
            <Link to={NORIS_EIGNUNG.ziel} className="btn-spark mt-3.5 w-full">
              Geschäftskonten vergleichen
              <ArrowRight className="h-5 w-5" aria-hidden />
            </Link>
            {zurueck}
          </div>
        )}
        {teil === "schaue" && (
          <>
            {kopf("Vergleich in Ruhe")}
            {satz(z.bank ? `Weiter unten steht ${z.bank} neben der norisbank.` : "Sieh dir die norisbank neben deiner Bank an oder alle Girokonten auf einmal.")}
            <div className="mt-3.5 grid gap-2">
              {AUFBAU_KONTO.eigeneBank && (
                <a href="#eigene-bank" className={ZEILE}>
                  Mit meiner Bank vergleichen
                  <Pfeil />
                </a>
              )}
              <Link to="/vergleich/girokonto" className={ZEILE}>
                Alle {z.konten} Girokonten ansehen
                <Pfeil />
              </Link>
            </div>
            {zurueck}
          </>
        )}
        {teil === "ja" && (
          <>
            {kopf("Schön! So geht es weiter")}
            <ol className="mt-3.5 grid gap-2.5 text-[16px] leading-snug text-foreground">
              {["Ausweisen, falls das noch offen ist", "Deine Karte kommt per Post", "Wenn du willst: Gehalt und Lastschriften umziehen"].map((s, i) => (
                <li key={s} className="flex items-start gap-2.5">
                  <span className="flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-full bg-primary text-[14px] font-bold text-primary-foreground" aria-hidden>{i + 1}</span>
                  <span className="pt-0.5">{s}</span>
                </li>
              ))}
            </ol>
            <p className="mt-3 text-[16px] leading-snug text-foreground">{z.bank ? `Dein Konto bei ${z.bank === "Sparkasse" ? "der Sparkasse" : `der ${z.bank}`} kannst du behalten.` : "Dein altes Konto kannst du behalten."}</p>
            <div className="mt-4 border-t border-primary/20 pt-3.5">
              <p className="text-[16px] font-bold text-foreground">Willst du dein Geld auch anlegen?</p>
              <Link to="/check?quelle=quiz&start=2&a1=invest&src=rueckkehr" className={`${ZEILE} mt-2.5`}>
                Halal Depot finden
                <Pfeil />
              </Link>
            </div>
            <button type="button" className={LEISE} onClick={() => geh("offen")}>
              Doch noch nicht
            </button>
          </>
        )}
      </div>
    </div>
  );
};

/** Um jeden Knopf der norisbank. `weiter` ist derselbe Partnerlink mit dem Text „Weiter zur norisbank“. */
export const RueckkehrStelle = ({ stelle, weiter, children }: { stelle: string; weiter: ReactNode; children: ReactNode }) => {
  const z = useContext(Kontext);
  if (!z?.r || z.r.stelle !== stelle) return <>{children}</>;
  return <Rueckfrage key={z.r.dauer} z={{ ...z, r: z.r }} weiter={weiter} />;
};
