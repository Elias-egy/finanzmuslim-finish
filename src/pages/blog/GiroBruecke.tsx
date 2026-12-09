import type { ReactNode } from "react";
import { Fliesstext } from "@/components/blog/bausteine2";
import { Base44Aufruf } from "@/components/blog/bestenlisteBase44";
import { DEPOT_TOP3_AUFRUF, GIRO_TOP3_AUFRUF } from "./aufrufEnde";
import { giroAnzahl, giroReihe } from "./bankDaten";
import { depotAnzahl } from "@/data/depotRatgeber";

/**
 * Brücke zum Girokonto (SEO116-09, 08.12.2026; neu gefasst SEO118-09, 09.12.2026, Vault data/seo/seo118/muster-hook-bruecke.md Abschnitt 2).
 * Elias SEO118-09: „Kredite findest du aber nicht nur, wenn du sie willst, sondern auch unbewusst in deinem Girokonto … Dispo … Deswegen haben wir Halal Konten verglichen …
 * entdecke meine Top 3 zinsfreien Girokonten für Muslime“. Die ersten Absätze schreibt jeder Beitrag selbst, passend zu seinem Thema. Danach folgen hier für alle gleich:
 * der Dispo als Kredit mit belegten Zinssätzen zweier bekannter Konten (Primärquellen der Banken, Daten in vergleichKorrekturenDaten.ts), der Satz „Deswegen habe ich …
 * verglichen“ und der Block „Entdecke meine Top 3“. Kein Aufruf direkt zu Platz 1 im Text (der kommt erst im Schluss, nach dem Grund). Kein Name von Platz 1 in den
 * Absätzen (SEO111-01), „Girokonto“, nie „Bankkonto“ (GK1).
 */

/** Dispo-Zinssätze aus Primärquellen der Banken, als PDF geladen am 09.12.2026 (Entgeltinformation KlassikKonto „Datum: 20.11.2026“, Targobank „Stand 20. November 2026“). */
export const DISPO_BELEGE = {
  commerzbank: {
    satz: "9,90 %",
    geduldet: "12,40 %",
    url: "https://www.commerzbank.de/portal/media/efw-dokumente/ent_zkg_klassik.pdf",
    beleg: "Entgeltinformation KlassikKonto, Datum 20.11.2026: „Eingeräumte Kontoüberziehung [Commerzbank Verfügungskredit] 9,90 % p.a.“, „Geduldete Kontoüberziehung 12,40 % p.a.“",
  },
  targobank: {
    satz: "8,77 %",
    url: "https://www.targobank.de/de/download/Preisubersicht.pdf",
    beleg: "Preis- und Leistungsverzeichnis Stand 20.11.2026, Online-Konto: „über 200,00 EUR (für die gesamte Inanspruchnahme) 8,77 % p. a.“",
  },
} as const;

const extern = (href: string, text: ReactNode) => (
  <a href={href} target="_blank" rel="noopener noreferrer">
    {text}
  </a>
);

/** Die ersten drei Girokonten zahlen keine Guthabenzinsen und räumen ab Start keinen Dispo ein (sonst entfällt der zweite Teil des Satzes). */
const TOP3_OHNE_ZINS_UND_DISPO = giroReihe.slice(0, 3).every((a) => a.werte.zinsfreiAbStart === "gut" && a.werte.keinDispoAbStart === "gut");

export const DispoSatz = () => (
  <>
    <p>
      Ein Dispo ist ein Kredit mit Zinsen. Im KlassikKonto der {extern(DISPO_BELEGE.commerzbank.url, "Commerzbank")} kostet er {DISPO_BELEGE.commerzbank.satz} im Jahr, über den Rahmen
      hinaus {DISPO_BELEGE.commerzbank.geduldet}.
    </p>
    <p>
      Im Online-Konto der {extern(DISPO_BELEGE.targobank.url, "Targobank")} zahlst du {DISPO_BELEGE.targobank.satz} auf den ganzen Betrag, sobald du über der Freigrenze bist.
    </p>
  </>
);

export const DESWEGEN_GIRO = `Deswegen habe ich ${giroAnzahl} Girokonten für Muslime verglichen.${
  TOP3_OHNE_ZINS_UND_DISPO ? " Bei meinen ersten drei zahlst du keine Zinsen, und nach der Eröffnung wird dir kein Dispo eingeräumt." : ""
}`;

export const GiroBruecke = ({ children }: { children: ReactNode }) => (
  <>
    <div data-vorlage="bruecke-girokonto">
      <Fliesstext>
        {children}
        <DispoSatz />
        <p>{DESWEGEN_GIRO}</p>
      </Fliesstext>
    </div>
    <Base44Aufruf {...GIRO_TOP3_AUFRUF} />
  </>
);

/**
 * Brücke zum Depot (SEO118-09, Muster Abschnitt 2): für Themen, bei denen Vermögen aufbauen der logische nächste Schritt ist (Leasing, Aktien, ETF, Gold, Sukuk).
 * Die Absätze schreibt der Beitrag; danach „Deswegen habe ich … Depots verglichen“ und der Block „Entdecke meine Top 3 Depots ohne Zinsen für Muslime“.
 */
export const DESWEGEN_DEPOT = `Deswegen habe ich ${depotAnzahl} Depots für Muslime verglichen: wo du Halal ETFs kaufst und dein Guthaben ohne Zinsen bleibt.`;

export const DepotBruecke = ({ children }: { children: ReactNode }) => (
  <>
    <div data-vorlage="bruecke-depot">
      <Fliesstext>
        {children}
        <p>{DESWEGEN_DEPOT}</p>
      </Fliesstext>
    </div>
    <Base44Aufruf {...DEPOT_TOP3_AUFRUF} />
  </>
);
