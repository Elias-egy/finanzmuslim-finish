import { useEffect, useMemo, useRef, useState } from "react";
import { Navigate, useNavigate, useSearchParams } from "react-router-dom";
import Seo from "@/components/Seo";
import CheckChat from "@/components/CheckChat";
import CheckLaden, { LADEN_VORHANG_MS } from "@/components/CheckLaden";
import GeschaeftskontoErgebnis from "@/components/GeschaeftskontoErgebnis";
import { ereignis } from "@/lib/messung";
import {
  GESCHAEFT_CHECK_PFAD,
  G_FRAGEN,
  KOPF_ZEILE,
  gErgebnisAus,
  gFragenGesamt,
  gLadenTexte,
  gNaechsteFrage,
  gQuelleAus,
  type GAntworten,
  type GFrageId,
} from "@/data/geschaeftskontoCheck";
import "@/styles/halalFinanzCheck.css";

/**
 * Geschäftskonto-Check (SEO89, Elias SEO89-01: „ich würde das Match, also diese Fragerunde, eine ganz neue machen … die Leute, die
 * Geschäftskonten wollen, nur das bekommen. Nur diesen Funnel.“). Eigene Runde neben dem Halal-Finanz-Check (/check), gleiche Bausteine:
 * Chat (CheckChat), blauer Ladescreen (CheckLaden), Ergebnis mit einem Knopf (GeschaeftskontoErgebnis). Wer kommt, hat sich schon für
 * ein Geschäftskonto entschieden: keine Verkaufsseite, der Chat startet mit Frage 1. Zurück auf Frage 1 führt auf den
 * Geschäftskonto-Vergleich, nie in den allgemeinen Check. Logik und Texte: src/data/geschaeftskontoCheck.ts.
 */
const VERGLEICH = "/vergleich/geschaeftskonto";

const GeschaeftskontoCheck = () => {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const quelle = gQuelleAus(params.get("quelle"));
  const [antworten, setAntworten] = useState<GAntworten>({});
  const [verlauf, setVerlauf] = useState<GFrageId[]>([]);
  const [gewaehlt, setGewaehlt] = useState<string | null>(null);
  const oben = useRef<HTMLDivElement>(null);

  const frageId = gNaechsteFrage(antworten);
  const ergebnis = useMemo(() => gErgebnisAus(antworten, quelle), [antworten, quelle]);
  const nummer = verlauf.length + 1;
  const gesamt = gFragenGesamt(antworten);

  // Ladescreen vor dem Ergebnis wie im Check: „an“ läuft, „zu“ zieht den Vorhang, „aus“ ist weg.
  const [laden, setLaden] = useState<"an" | "zu" | "aus">("aus");
  const hatErgebnis = ergebnis !== null;
  useEffect(() => {
    setLaden(hatErgebnis ? "an" : "aus");
    if (hatErgebnis) window.scrollTo?.(0, 0);
  }, [hatErgebnis]);
  const ladenFertig = () => {
    setLaden("zu");
    window.setTimeout(() => setLaden("aus"), LADEN_VORHANG_MS);
  };

  useEffect(() => {
    ereignis("check_start", { quelle, runde: "geschaeftskonto" });
  }, [quelle]);

  useEffect(() => {
    if (!ergebnis) return;
    ereignis("quiz_ergebnis", {
      check: true,
      runde: "geschaeftskonto",
      quelle,
      art: "geschaeftskonto",
      anbieter: ergebnis.anbieter.id,
      passung: ergebnis.passung,
    });
  }, [ergebnis, quelle]);

  useEffect(() => {
    oben.current?.scrollIntoView({ block: "start" });
  }, [frageId]);

  const waehle = (id: GFrageId, wert: string) => {
    if (gewaehlt) return;
    setGewaehlt(wert);
    ereignis("quiz_frage", { check: true, runde: "geschaeftskonto", quelle, art: "geschaeftskonto", frage: id, antwort: wert, nummer });
    window.setTimeout(() => {
      setAntworten((a) => ({ ...a, [id]: wert }));
      setVerlauf((v) => [...v, id]);
      setGewaehlt(null);
    }, 260);
  };

  const zurueck = () => {
    const letzte = verlauf[verlauf.length - 1];
    if (!letzte) {
      navigate(VERGLEICH);
      return;
    }
    setVerlauf((v) => v.slice(0, -1));
    setAntworten((a) => {
      const neu = { ...a };
      delete neu[letzte];
      return neu;
    });
  };

  const neu = () => {
    setAntworten({});
    setVerlauf([]);
  };

  return (
    <div ref={oben} className="hc">
      <Seo
        title="Geschäftskonto-Check: Welches Geschäftskonto passt zu dir? | finanzmuslim"
        description="Beantworte zwei, drei kurze Fragen und sieh, welches Geschäftskonto ohne Zinsen zu deinem Geschäft passt."
        path={GESCHAEFT_CHECK_PFAD}
        noindex
      />

      {frageId && (
        <CheckChat
          key={frageId}
          frage={G_FRAGEN[frageId]}
          nummer={nummer}
          gesamt={gesamt}
          gewaehlt={gewaehlt}
          onWaehle={(wert) => waehle(frageId, wert)}
          onZurueck={zurueck}
          kopfZeile={KOPF_ZEILE}
        />
      )}

      {/* SEO89 Seiten-Prüfer S5: ohne Treffer nie eine leere Seite, sondern zurück in den Geschäftskonto-Vergleich */}
      {!frageId && !ergebnis && <Navigate to={VERGLEICH} replace />}

      {ergebnis && (
        <div {...({ inert: laden === "an" ? "" : undefined } as Record<string, string | undefined>)}>
          <GeschaeftskontoErgebnis e={ergebnis} onNeu={neu} bereit={laden !== "an"} />
        </div>
      )}
      {ergebnis && laden !== "aus" && <CheckLaden text={gLadenTexte(antworten)} onFertig={ladenFertig} zu={laden === "zu"} />}
    </div>
  );
};

export default GeschaeftskontoCheck;
