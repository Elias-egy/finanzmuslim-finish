import Seo from "@/components/Seo";
import KontoAnmeldung from "@/components/optin/KontoAnmeldung";

/**
 * /girokonto-check (YT13, 06.12.2026): Anmeldeseite des Halal Girokonto Check, Lead Magnet des YouTube-Videos „Dein Girokonto ist wahrscheinlich
 * nicht halal (5 Fehler, die du heute beheben kannst)“ (Skript 2 der Agentur ScaleRetain). Wie /guide: nirgends verlinkt, noindex,
 * nicht in der Sitemap (SEO92). Der Name „Halal Girokonto Check“ steht überall gleich (Seite, PDF, Mail, MailerLite). Das Skript der Agentur nennt ihn „Halal Konto Check“; seit GK1 heißt es Girokonto (Hauptsitzung YT13, 07.12.2026).
 */
const GirokontoCheck = () => (
  <div className="min-h-screen bg-background">
    <Seo
      title="Halal Girokonto Check kostenlos als PDF | finanzmuslim"
      description="Der kostenlose Halal Girokonto Check: fünf Fehler zum Abhaken, eine fertige Nachricht an deine Bank und die Anleitung für schon erhaltene Zinsen. Per Mail als PDF."
      path="/girokonto-check"
      noindex
      brotkrumen={[{ name: "Halal Girokonto Check", path: "/girokonto-check" }]}
    />
    <main>
      <KontoAnmeldung id="girokonto-check" />
    </main>
  </div>
);

export default GirokontoCheck;
