import { useEffect, useMemo, useState } from "react";
import { Navigate, useLocation, useSearchParams } from "react-router-dom";
import Seo from "@/components/Seo";
import VergleichsDokument from "@/components/dokument/VergleichsDokument";
import { CHECK_AUSBAU } from "@/config/checkAusbau";
import { dokumentAus, startRate } from "@/data/vergleichsDokument";
import { CODE_OHNE_ANTWORTEN, antwortenAus, artVon, vergleichLesen, vergleichLink, vergleichMerken, vergleichVergessen } from "@/lib/meinVergleich";
import { gemerktLesen } from "@/lib/merken";
import { ereignis } from "@/lib/messung";
import { VERGLEICH_PFAD } from "@/lib/vergleichAdresse";

/**
 * /check/vergleich: das persönliche Dokument. Woher die Antworten kommen, in dieser Reihenfolge:
 *  1. gerade abgeschickt oder aus einem geteilten Link (Verlaufseintrag, siehe vergleichAdresse.ts),
 *  2. auf diesem Gerät gemerkt, bei `?art=` nur der Vergleich dieser Art (Weg aus der Mail auf demselben Gerät),
 *  3. unbekannt: dann steht der Vergleich allgemein da und der Knopf führt in den Selbsttest. Nie eine leere Seite.
 */
type Status = { code?: string; vorname?: string } | null;

const MeinVergleich = ({ an = CHECK_AUSBAU.dokument || import.meta.env.DEV }: { an?: boolean }) => {
  const status = useLocation().state as Status;
  const [params] = useSearchParams();
  const gefragt = params.get("art") === "depot" ? "depot" : params.get("art") === "konto" ? "konto" : undefined;
  const [gemerkt, setGemerkt] = useState(() => vergleichLesen(antwortenAus(status?.code) ? artVon(status!.code!) : gefragt));
  const [weg, setWeg] = useState(false);
  const [lose, setLose] = useState<string[]>([]);
  const eigener = !weg && status?.code && antwortenAus(status.code) ? status.code : null;
  const code = eigener ?? gemerkt?.code ?? CODE_OHNE_ANTWORTEN[gefragt ?? "konto"];
  const allgemein = !eigener && !gemerkt;
  const antworten = useMemo(() => antwortenAus(code), [code]);
  const d = useMemo(() => dokumentAus(antworten), [antworten]);
  /** Nur der eigene, gemerkte Vergleich merkt sich Häkchen; ein Link von jemand anderem schreibt nichts auf das Gerät. */
  const meiner = gemerkt?.code === code;
  const erledigt = meiner ? (gemerkt?.erledigt ?? []) : lose;

  useEffect(() => {
    if (an && d) ereignis("dokument_offen", { art: d.art, bekannt: !allgemein });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!an || !d) return <Navigate to="/check" replace />;

  const haken = (id: string) => {
    const neu = erledigt.includes(id) ? erledigt.filter((x) => x !== id) : [...erledigt, id];
    if (meiner) setGemerkt(vergleichMerken(code, neu));
    else setLose(neu);
  };
  const link = async () => {
    try {
      await navigator.clipboard.writeText(allgemein ? `https://finanzmuslim.com${VERGLEICH_PFAD}?art=${d.art}` : vergleichLink(code));
      return true;
    } catch {
      return false;
    }
  };
  const loeschen = () => {
    vergleichVergessen();
    setGemerkt(null);
    setWeg(true);
    window.scrollTo?.(0, 0);
  };
  return (
    <>
      <Seo title="Dein großer Vergleich | finanzmuslim" description="Dein persönlicher Vergleich aus dem Selbsttest." path={VERGLEICH_PFAD} noindex />
      <VergleichsDokument
        key={code}
        d={d}
        vorname={status?.vorname || (meiner ? gemerktLesen()?.vorname : undefined)}
        rate={startRate(antworten)}
        allgemein={allgemein}
        erledigt={erledigt}
        onErledigt={haken}
        onLink={link}
        onLoeschen={meiner ? loeschen : undefined}
      />
    </>
  );
};

export default MeinVergleich;
