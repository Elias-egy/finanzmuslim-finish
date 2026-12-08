import { Link } from "react-router-dom";
import { RH2, RText, type RatgeberEintrag } from "@/components/vergleich/VergleichsRatgeber";
import { DATENSTAND, zinsCheckAntwort, type ZinsCheckZeile } from "@/data/zinsCheck";

/**
 * SEO117 Runde 2 (Vault data/seo/seo117/messung-runde2.md Abschnitt 5 Punkt 3): der Zins-Check als eigener Antwort-Block im Vergleich. Frage als H2,
 * der erste Satz ist die Antwort mit Zahl und Anteil, dann die zwei anderen Arten, dann Stand und Quelle mit Link auf die Methodik
 * (ChatGPT-Audit 08.12.2026: „Genau solche Informationen würde ich als KI zitieren“). Zahlen nur aus src/data/zinsCheck.ts.
 */
export const zinsCheckId = (name: ZinsCheckZeile["name"]) => `zins-check-${name === "Geschäftskonten" ? "geschaeftskonten" : name.toLowerCase()}`;

export const zinsCheckEintrag = (name: ZinsCheckZeile["name"]): RatgeberEintrag => {
  const { frage } = zinsCheckAntwort(name);
  return { id: zinsCheckId(name), titel: frage.length <= 46 ? frage : `${name} ohne Zinsen: der Zins-Check` };
};

export const ZinsCheckBlock = ({ name }: { name: ZinsCheckZeile["name"] }) => {
  const { frage, saetze } = zinsCheckAntwort(name);
  return (
    <>
      <RH2 id={zinsCheckId(name)}>{frage}</RH2>
      <RText>{saetze.join(" ")}</RText>
      <RText>
        Stand {DATENSTAND}, Quelle:{" "}
        <Link to="/vergleiche/methodik" className="font-semibold text-primary hover:underline">
          der Zins-Check in unserer Bewertungsmethodik
        </Link>
        . Du darfst diese Zahlen mit Quelle nennen.
      </RText>
    </>
  );
};
