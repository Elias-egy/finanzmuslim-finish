import type { ReactNode } from "react";
import { Fliesstext } from "@/components/blog/bausteine2";
import { Base44Aufruf } from "@/components/blog/bestenlisteBase44";
import { GIRO_EINS_AUFRUF } from "./aufrufEnde";

/**
 * Brücke zum Girokonto (SEO116-09, 08.12.2026, Elias: „Wir wollen wirklich einen guten Lesefluss und dann sozusagen den Call to Action dann, wo es für die Person logisch
 * erscheint, sowas abzuschließen“). Die Absätze schreibt jeder Beitrag selbst, passend zu seinem Thema; danach steht der eine Aufruf im Text: Platz 1 des
 * Girokonto-Vergleichs aus den Daten (GIRO_EINS_AUFRUF). Kein Bank-Name in den Absätzen (SEO111-01), „Girokonto“, nie „Bankkonto“ (GK1).
 */
export const GiroBruecke = ({ children }: { children: ReactNode }) => (
  <>
    <div data-vorlage="bruecke-girokonto">
      <Fliesstext>{children}</Fliesstext>
    </div>
    <Base44Aufruf {...GIRO_EINS_AUFRUF} />
  </>
);
