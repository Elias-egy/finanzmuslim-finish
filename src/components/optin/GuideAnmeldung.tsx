import GuideSeite from "@/components/optin/GuideSeite";
import { optinFreebie } from "@/data/optin";
import { STARTER_GUIDE_SEITEN } from "@/components/optin/starterGuideSeiten";

/**
 * Anmeldeseite /guide, Halal Starter Guide (GG2-07, Elias 20.12.2026: „dann kannst du das gleiche auch für den Halal Investment Guide
 * direkt machen“): derselbe Baustein wie /girokonto-guide, nur eigene Texte und Seitenbilder. Titel unverändert (AG4-06).
 * Zahl: MailerLite 30.11.2026, bestätigte Abonnenten der Gruppen „Guide DM“ (830) und „Guide-Eingang“ (120), ohne Doppelte 931.
 * Die drei aufklappbaren Einwände (SEO89) sind mit dem neuen Aufbau weg (GG2-04: weniger Text).
 */
const GuideAnmeldung = () => (
  <GuideSeite
    freebie={optinFreebie("guide")!}
    pille="Kostenloser Halal Starter Guide"
    titel="Finde heraus, was dich vom Halal-Investieren abhält"
    satz="Dein Konto ohne Zinsen und dein erstes Halal-Investment."
    zahl="Über 900 Leute haben ihn schon angefordert."
    seiten={STARTER_GUIDE_SEITEN}
    alt="Der Halal Starter Guide von finanzmuslim: Titelseite und die Seite „Welche App soll ich nehmen?“"
  />
);

export default GuideAnmeldung;
