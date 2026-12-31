import { useEffect, useMemo, useRef, useState } from "react";
import { Navigate } from "react-router-dom";
import CheckChat from "@/components/CheckChat";
import CheckLaden, { LADEN_VORHANG_MS } from "@/components/CheckLaden";
import GeschaeftskontoErgebnis from "@/components/GeschaeftskontoErgebnis";
import { ereignis } from "@/lib/messung";
import {
  G_FRAGEN,
  KOPF_ZEILE,
  gErgebnisAus,
  gFragenGesamt,
  gLadenTexte,
  gNaechsteFrage,
  type GAntworten,
  type GFrageId,
  type GQuelle,
} from "@/data/geschaeftskontoCheck";

/**
 * Geschäftskonto-Runde im einen Selbsttest (VG24-02, Elias: „du hast nur ein Selbsttest. Der sagt neues Bankkonto, Depot zum Investieren
 * oder Geschäftskonto“). Früher eigene Seite /check/geschaeftskonto (SEO89), jetzt der Teil des Chats, der nach der Antwort „Geschäftskonto“
 * auf „Was suchst du gerade?“ weitergeht: gleicher Chat (CheckChat), gleicher Ladescreen, Ergebnis mit einem Knopf. Logik und Texte:
 * src/data/geschaeftskontoCheck.ts. Messung und Kennungen (fg…) bleiben wie bisher, Ereignisse tragen runde: "geschaeftskonto".
 * `vorn` ist die Zahl der Fragen davor (1: „Was suchst du gerade?“), damit die Striche oben weiterzählen. Zurück auf der ersten Frage
 * der Runde ruft `onZurueck` (der Selbsttest geht zur ersten Frage zurück).
 */
type Props = { quelle: GQuelle; vorn: number; onZurueck: () => void; onNeu: () => void };

const VERGLEICH = "/vergleich/geschaeftskonto";

const CheckGeschaeftRunde = ({ quelle, vorn, onZurueck, onNeu }: Props) => {
  const [antworten, setAntworten] = useState<GAntworten>({});
  const [verlauf, setVerlauf] = useState<GFrageId[]>([]);
  const [gewaehlt, setGewaehlt] = useState<string | null>(null);
  // Zurück während der kurzen Antwortanimation: die alte Antwort darf danach nicht mehr eingetragen werden, sonst fehlt eine Frage (LGC 13).
  const antwortUhr = useRef<number | null>(null);
  const uhrAus = () => {
    if (antwortUhr.current !== null) window.clearTimeout(antwortUhr.current);
    antwortUhr.current = null;
  };
  useEffect(() => uhrAus, []);

  const frageId = gNaechsteFrage(antworten);
  const ergebnis = useMemo(() => gErgebnisAus(antworten, quelle), [antworten, quelle]);
  const nummer = vorn + verlauf.length + 1;
  const gesamt = vorn + gFragenGesamt(antworten);

  // Ladescreen vor dem Ergebnis wie im Selbsttest: „an“ läuft, „zu“ zieht den Vorhang, „aus“ ist weg.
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
    window.scrollTo?.(0, 0);
  }, [frageId]);

  const waehle = (id: GFrageId, wert: string) => {
    if (gewaehlt) return;
    setGewaehlt(wert);
    ereignis("quiz_frage", { check: true, runde: "geschaeftskonto", quelle, art: "geschaeftskonto", frage: id, antwort: wert, nummer });
    antwortUhr.current = window.setTimeout(() => {
      antwortUhr.current = null;
      setAntworten((a) => ({ ...a, [id]: wert }));
      setVerlauf((v) => [...v, id]);
      setGewaehlt(null);
    }, 260);
  };

  const zurueck = () => {
    uhrAus();
    setGewaehlt(null);
    const letzte = verlauf[verlauf.length - 1];
    if (!letzte) {
      onZurueck();
      return;
    }
    setVerlauf((v) => v.slice(0, -1));
    setAntworten((a) => {
      const neu = { ...a };
      delete neu[letzte];
      return neu;
    });
  };

  return (
    <>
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
          <GeschaeftskontoErgebnis e={ergebnis} onNeu={onNeu} bereit={laden !== "an"} />
        </div>
      )}
      {ergebnis && laden !== "aus" && <CheckLaden text={gLadenTexte(antworten)} onFertig={ladenFertig} zu={laden === "zu"} />}
    </>
  );
};

export default CheckGeschaeftRunde;
