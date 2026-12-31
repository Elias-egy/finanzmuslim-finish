import { useRef } from "react";
import { Check, Star, X } from "lucide-react";
import { AnbieterLogo } from "@/components/AnbieterLogo";
import type { DGruppe, DSpalte, DZelle } from "@/data/vergleichsDokument";

/**
 * Jedes Kriterium, alle Spalten. Am Handy steht die Beschriftung über den Werten, drei Spalten sind sichtbar, der Rest per Wischen; alle Gruppen
 * wischen gemeinsam, damit eine Bank immer in derselben Spalte bleibt. Am Laptop steht die Beschriftung links und alles ist auf einmal zu sehen.
 */
const Zelle = ({ z, match }: { z: DZelle; match: boolean }) => (
  <td role="cell" className="vd-zelle" data-match={match ? "" : undefined}>
    {z.art === "ja" ? (
      <>
        <Check className="vd-ja" aria-hidden />
        <span className="vd-sr">{z.text}</span>
      </>
    ) : (
      <span className="vd-wert" data-art={z.art}>
        {z.warn && <X className="vd-warn" aria-hidden />}
        {z.text}
        {z.art === "leer" && <span className="vd-sr">keine Angabe</span>}
      </span>
    )}
    {z.klein && <small>{z.klein}</small>}
  </td>
);

const Kopf = ({ spalten, titel, allgemein }: { spalten: DSpalte[]; titel: string; allgemein?: boolean }) => (
  <thead role="rowgroup">
    <tr role="row" className="vd-zeile vd-zeile--kopf">
      <th role="columnheader" className="vd-gruppe">
        <span>{titel}</span>
      </th>
      {spalten.map((s) => (
        <th key={s.id} role="columnheader" scope="col" className="vd-spalte" data-rolle={s.rolle}>
          <span className="vd-spalte-logo">
            <AnbieterLogo name={s.name} domain={s.domain} gross />
          </span>
          <span className="vd-spalte-unter">
            {s.rolle === "heute" ? (
              "Heute"
            ) : s.rolle === "match" ? (
              (allgemein ? "Nummer 1" : "Für dich")
            ) : (
              <>
                <Star aria-hidden />
                {s.note?.toLocaleString("de-DE", { minimumFractionDigits: 1 })}
              </>
            )}
          </span>
        </th>
      ))}
    </tr>
  </thead>
);

const DokumentTabelle = ({ gruppen, spalten, allgemein }: { gruppen: DGruppe[]; spalten: DSpalte[]; allgemein?: boolean }) => {
  const rahmen = useRef<HTMLDivElement>(null);
  const mit = (e: React.UIEvent<HTMLDivElement>) => {
    const x = e.currentTarget.scrollLeft;
    rahmen.current?.querySelectorAll<HTMLElement>("[data-wisch]").forEach((el) => {
      if (Math.abs(el.scrollLeft - x) > 1) el.scrollLeft = x;
    });
  };
  return (
    <div ref={rahmen} className="vd-tabelle" style={{ ["--n" as string]: spalten.length }}>
      {gruppen.map((g) => (
        <div key={g.titel} className="vd-wisch" data-wisch onScroll={mit} tabIndex={0} role="region" aria-label={`${g.titel}, seitlich wischbar`}>
          <table role="table">
            <Kopf spalten={spalten} titel={g.titel} allgemein={allgemein} />
            <tbody role="rowgroup">
              {g.zeilen.map((z) => (
                <tr key={z.key} role="row" className="vd-zeile">
                  <th role="rowheader" scope="row" className="vd-label">
                    <span>
                      {z.label}
                      {z.wichtig && !allgemein && <em>dir wichtig</em>}
                    </span>
                  </th>
                  {z.zellen.map((c, i) => (
                    <Zelle key={spalten[i].id} z={c} match={spalten[i].rolle === "match"} />
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ))}
    </div>
  );
};

export default DokumentTabelle;
