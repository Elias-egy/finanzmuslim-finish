import Seo from "@/components/Seo";
import KontoAnmeldung from "@/components/optin/KontoAnmeldung";

/**
 * /girokonto-guide (GG1, 20.12.2026): Anmeldeseite des Girokonto Guide, Lead Magnet des YouTube-Videos „54 Girokonten verglichen“.
 * Wie /guide: nirgends verlinkt, noindex, nicht in der Sitemap (SEO92). Die Adresse trägt nur das Video (Beschreibung und angepinnter
 * Kommentar). Title ohne Doppelpunkt (Regelbuch seo-und-blog Nie).
 */
const GirokontoGuide = () => (
  <div className="min-h-screen bg-background">
    <Seo
      title="Girokonto Guide kostenlos als PDF | finanzmuslim"
      description="Der kostenlose Girokonto Guide: drei Prüffragen, meine Top 3 ohne Zinsen und die Checkliste für deinen Kontowechsel. Per Mail als PDF."
      path="/girokonto-guide"
      noindex
      brotkrumen={[{ name: "Girokonto Guide", path: "/girokonto-guide" }]}
    />

    {/* Das main setzt Layout (Schlicht), hier genau eines je Seite (SEO118 R10 C1). */}
    <div>
      <KontoAnmeldung />
    </div>
  </div>
);

export default GirokontoGuide;
