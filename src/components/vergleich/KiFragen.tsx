import { Fragment } from "react";
import { RH2, RText, type RatgeberEintrag } from "@/components/vergleich/VergleichsRatgeber";
import type { KiFrage } from "@/data/kiFragen";

/**
 * B4b: Fragen, wie Leute sie einer KI stellen, als H2 mit einem Antwortsatz darunter (Plan v3 Abschnitt 9; ki-fragen-kaufnah.tsv). Dieselbe Form
 * wie jede andere H2 des Ratgebers (RH2, RText), kein Kasten, kein Link.
 */
export const KiFragen = ({ fragen }: { fragen: KiFrage[] }) => (
  <>
    {fragen.map((f) => (
      <Fragment key={f.id}>
        <RH2 id={f.id}>{f.frage}</RH2>
        <RText>{f.antwort}</RText>
      </Fragment>
    ))}
  </>
);

/** Einträge fürs Inhaltsverzeichnis: die volle Frage bis 46 Zeichen, sonst die Kurzform (Regel VG23 wie `Base44Inhalt`). */
export const kiEintraege = (fragen: KiFrage[]): RatgeberEintrag[] =>
  fragen.map((f) => ({ id: f.id, titel: f.frage.length <= 46 ? f.frage : (f.kurz ?? f.frage) }));
