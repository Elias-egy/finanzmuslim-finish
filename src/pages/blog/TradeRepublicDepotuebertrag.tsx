import Seo from "@/components/Seo";

/**
 * Adresse für die Wechsel-Anleitung „Trade Republic Depotübertrag“ (SEO99). Nur der Platzhalter mit H1, damit Route und Datei schon
 * stehen; der Beitrag selbst entsteht mit den Bausteinen aus src/components/blog/bausteine2.tsx. noindex, nicht in der Sitemap.
 */

const PFAD = "/blog/trade-republic-depotuebertrag";

const TradeRepublicDepotuebertrag = () => (
  <main className="bg-background">
    <Seo
      title="Trade Republic Depotübertrag 2026 | finanzmuslim"
      description="Depot von Trade Republic zu einem anderen Anbieter übertragen: Schritte und Dauer."
      path={PFAD}
      noindex
    />
    <div className="container py-8 md:py-12">
      <h1 className="font-titel text-[30px] font-medium leading-9 text-foreground md:text-[50px] md:leading-[56px]">Trade Republic Depotübertrag 2026</h1>
    </div>
  </main>
);

export default TradeRepublicDepotuebertrag;
