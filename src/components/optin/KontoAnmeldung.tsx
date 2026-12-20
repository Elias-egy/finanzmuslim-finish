import GuideSeite from "@/components/optin/GuideSeite";
import { optinFreebie } from "@/data/optin";
import titelseite from "@/assets/girokonto-guide/seite-1.webp";
import ueberMich from "@/assets/girokonto-guide/seite-2.webp";
import platzEins from "@/assets/girokonto-guide/seite-4.webp";

/** Anmeldeseite des Girokonto Guide (GG1, GG2-04): nur Texte und Seitenbilder, der Aufbau steht in GuideSeite. */
const KontoAnmeldung = () => (
  <GuideSeite
    freebie={optinFreebie("girokonto-guide")!}
    pille="Kostenloser Girokonto Guide"
    titel="Girokonto ohne Zinsen in unter 15 Minuten"
    satz="Meine Top 3 für Muslime und wie du umziehst."
    seiten={[titelseite, ueberMich, platzEins]}
    alt="Der Girokonto Guide von finanzmuslim: Titelseite, Vorstellung von Elias und die Seite zu Platz 1"
  />
);

export default KontoAnmeldung;
