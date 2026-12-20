import GuideSeite from "@/components/optin/GuideSeite";
import { optinFreebie } from "@/data/optin";
import titelseite from "@/assets/girokonto-guide/seite-1.webp";
import ueberMich from "@/assets/girokonto-guide/seite-2.webp";
import platzEins from "@/assets/girokonto-guide/seite-4.webp";

/** Anmeldeseite des Girokonto Guide (GG1, GG2-04): nur Texte und Seitenbilder, der Aufbau steht in GuideSeite.
 *  GG2-06: blättert von der Titelseite auf Platz 1; die Vorstellung von Elias liegt nur als Blattkante dahinter. */
const KontoAnmeldung = () => (
  <GuideSeite
    freebie={optinFreebie("girokonto-guide")!}
    pille="Kostenloser Girokonto Guide"
    titel="Girokonto ohne Zinsen in unter 15 Minuten"
    satz="Meine Top 3 für Muslime und wie du umziehst."
    seiten={[titelseite, platzEins, ueberMich]}
    alt="Der Girokonto Guide von finanzmuslim: Titelseite und die Seite zu Platz 1, der Norisbank"
  />
);

export default KontoAnmeldung;
