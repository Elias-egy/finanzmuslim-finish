import { Navigate, useSearchParams } from "react-router-dom";
import { geschaeftSelbsttestLink } from "@/data/geschaeftskontoCheckPfad";

/**
 * Alte Adresse /check/geschaeftskonto (SEO89). Seit VG24-02 gibt es nur noch einen Selbsttest (/check, Elias: „du hast nur ein Selbsttest.
 * Der sagt neues Bankkonto, Depot zum Investieren oder Geschäftskonto … dann kann man den von überall machen“). Die Adresse bleibt gültig
 * (Links, Messung, ManyChat) und leitet in den Selbsttest mit vorgewähltem Geschäftskonto weiter; ?quelle= (kopf, menue, blog, freebie,
 * business) bleibt erhalten, damit die Kennung am Knopf gleich bleibt. Die Runde selbst: src/components/CheckGeschaeftRunde.tsx.
 */
const GeschaeftskontoCheck = () => {
  const [params] = useSearchParams();
  return <Navigate to={geschaeftSelbsttestLink(params.get("quelle"))} replace />;
};

export default GeschaeftskontoCheck;
