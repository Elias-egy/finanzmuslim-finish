import { Link } from "react-router-dom";
import { LINKEDIN_ELIAS } from "@/components/Seo";

/** Kasten um Foto, Name und Datum des Autors (Vergleichsseiten, seit SEO92 auch die Anlage-Seiten). */
export const AUTOR_KASTEN = "flex items-center gap-3 rounded-lg border border-border bg-card px-4 py-3";

/** Name mit Link auf /ueber-mich und LinkedIn (SEO90, Checkliste A4: Autor mit Foto und Link zu LinkedIn). Herausgelöst aus VergleichsSeite.tsx, damit die Anlage-Seiten ihn ohne die ganze Vergleichsseite laden (SEO92). */
export const AutorZeile = () => (
  <span className="block text-foreground">
    <Link to="/ueber-mich" rel="author" className="font-semibold underline underline-offset-[3px] hover:text-primary">
      Elias El-Gendy
    </Link>
    {" · "}
    <a href={LINKEDIN_ELIAS} target="_blank" rel="noopener noreferrer me" className="underline underline-offset-[3px] hover:text-primary">
      LinkedIn
    </a>
  </span>
);

/** Nur der Name, Klick führt auf Elias' LinkedIn; das Wort „LinkedIn“ steht nicht da. Vergleichsseiten seit SEO94 (Elias 01.12.2026, VG19-01:
    „Schreibt einfach eliasel gendy und wenn man raufklickt, kommt man auf mein LinkedIn, aber es muss ja nicht da stehen.“). */
export const AutorName = () => (
  <a
    href={LINKEDIN_ELIAS}
    target="_blank"
    rel="noopener noreferrer me author"
    className="block font-semibold text-foreground hover:text-primary hover:underline"
  >
    Elias El-Gendy
  </a>
);

const MONATE = ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"];
/** „29.10.2026“ wird „29. Oktober 2026“, wie in VergleichsSeite.tsx (dort lokal). */
export const datumLang = (d: string) => {
  const m = /^(\d{1,2})\.(\d{1,2})\.(\d{4})$/.exec(d.trim());
  return m ? `${Number(m[1])}. ${MONATE[Number(m[2]) - 1]} ${m[3]}` : d;
};

/** „29.10.2026“ wird „2026-10-29“ für das Attribut `dateTime` von <time> (SEO117 Runde 2, Punkt 5). Ohne passendes Muster bleibt der Text, wie er ist. */
export const isoDatum = (d: string) => {
  const m = /^(\d{1,2})\.(\d{1,2})\.(\d{4})$/.exec(d.trim());
  return m ? `${m[3]}-${m[2].padStart(2, "0")}-${m[1].padStart(2, "0")}` : d;
};
