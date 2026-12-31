import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import Seo from "@/components/Seo";
import { NurDeutschlandZeile } from "@/components/land/LandKnopf";
import { KONTO_FERTIG_PFAD } from "@/config/aufbauKonto";
import { BONUS_KONTEN } from "@/data/girokontoBonus";
import { FERTIG_GRUPPEN, FERTIG_KNOPF_NACH, FERTIG_SATZ, FERTIG_TITEL } from "@/data/girokontoFertig";
import { findStartPartner } from "@/data/investmentStart";
import { blockerFest, direktLink } from "@/lib/direktLink";
import { ereignis } from "@/lib/messung";

/**
 * /vorlagen/girokonto-fertig: Abhakliste, die durch den Antrag bei der norisbank führt (Entwurf a4, 31.12.2026; Elias: „Girokonto fertig
 * eröffnen. Ja, das könnte alles gut sein.“). Form nach dem Skill finanzmuslim-checkliste. Nur mit Schalter erreichbar (AUFBAU_KONTO.kontoFertig),
 * noindex, nicht in Sitemap und Menü. Die grüne Meldung zum Tagesgeld steht hier als Zeile direkt über dem Knopf statt als Kasten.
 * Haken merkt sich nur das Gerät, geschrieben wird erst beim Antippen.
 */
const SPEICHER = "fm-konto-fertig";
/** Zählkennung des Knopfs. Gilt als SubID erst, wenn sie in src/lib/attribution.ts steht. */
const STELLE = "kfnoris";
const norisbank = BONUS_KONTEN[0];

const lies = (): Record<string, boolean> => {
  try {
    const roh: unknown = JSON.parse(window.localStorage.getItem(SPEICHER) ?? "{}");
    return roh && typeof roh === "object" ? (roh as Record<string, boolean>) : {};
  } catch {
    return {};
  }
};

const KNOPF = "btn-spark w-full";

const BankKnopf = () => {
  const start = findStartPartner(norisbank.out);
  const inhalt = (
    <>
      Bei {norisbank.name} eröffnen*
      <ArrowRight className="h-5 w-5" aria-hidden />
    </>
  );
  if (!start?.link)
    return (
      <Link to={`/out/${norisbank.out}?src=${STELLE}`} rel="sponsored" className={KNOPF}>
        {inhalt}
      </Link>
    );
  const ziel = direktLink(start, `?src=${STELLE}`);
  const { href, oeffnen } = blockerFest(norisbank.out, ziel, false);
  return (
    <a
      href={href}
      rel="sponsored noopener"
      className={KNOPF}
      onClick={(e) => {
        ereignis("partner_klick", { anbieter: norisbank.out, knopf: STELLE, weg: "direkt", ziel: "anbieter", von: "girokonto-fertig" });
        oeffnen?.(e);
      }}
    >
      {inhalt}
    </a>
  );
};

const GirokontoFertig = () => {
  // Erst nach dem Laden lesen, damit die vorgerenderte Seite und der erste Aufbau im Browser gleich sind.
  const [haken, setHaken] = useState<Record<string, boolean>>({});
  useEffect(() => setHaken(lies()), []);

  const setze = (id: string, an: boolean) => {
    const neu = { ...haken, [id]: an };
    setHaken(neu);
    try {
      window.localStorage.setItem(SPEICHER, JSON.stringify(neu));
    } catch {
      /* ohne Speicher gelten die Haken bis zum Schließen der Seite */
    }
  };

  return (
    <>
      <Seo
        noindex
        title="Girokonto fertig eröffnen | finanzmuslim"
        description="Abhakliste für den Antrag bei der norisbank: was du bereitlegst, wie du eröffnest und was danach kommt."
        path={KONTO_FERTIG_PFAD}
        brotkrumen={[{ name: FERTIG_TITEL, path: KONTO_FERTIG_PFAD }]}
      />
      <main className="bg-background" data-vorlage="girokonto-fertig">
        <div className="mx-auto w-full max-w-[640px] px-5 pb-20 pt-8 md:pt-12">
          <h1 className="text-[34px] font-extrabold leading-[1.1] tracking-tight text-foreground md:text-[42px]">{FERTIG_TITEL}</h1>
          <p className="mt-3 text-[18px] leading-snug text-foreground">{FERTIG_SATZ}</p>
          <NurDeutschlandZeile kategorie="girokonto" className="mt-3" />

          {FERTIG_GRUPPEN.map((g) => (
            <div key={g.nr}>
              <section className="mt-7" aria-labelledby={`fertig-${g.nr}`} data-fertig-gruppe={g.nr}>
                <div className="flex items-baseline gap-2.5 border-b border-primary pb-2">
                  <span className="text-[13px] font-extrabold text-primary" aria-hidden>{g.nr}</span>
                  <h2 id={`fertig-${g.nr}`} className="text-[20px] font-extrabold leading-[1.3] text-foreground">{g.titel}</h2>
                  <span className="ml-auto text-[13px] text-foreground/70" data-fertig-zahl>
                    {g.zeilen.filter((z) => haken[z.id]).length} von {g.zeilen.length}
                  </span>
                </div>
                <ul className="pt-1">
                  {g.zeilen.map((z) => (
                    <li key={z.id}>
                      <label className="flex min-h-[44px] cursor-pointer items-start gap-3.5 py-[11px]">
                        <span className="relative mt-px flex h-[22px] w-[22px] shrink-0">
                          <input
                            type="checkbox"
                            checked={Boolean(haken[z.id])}
                            onChange={(e) => setze(z.id, e.target.checked)}
                            data-fertig-haken={z.id}
                            className="peer h-[22px] w-[22px] cursor-pointer appearance-none rounded border-2 border-foreground/40 bg-background checked:border-primary checked:bg-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                          />
                          <Check className="pointer-events-none absolute inset-[3px] hidden h-4 w-4 text-primary-foreground peer-checked:block" strokeWidth={3.5} aria-hidden />
                        </span>
                        <span className="text-[17px] leading-[22px] text-foreground">
                          {z.text}
                          {z.hinweis && <span className="mt-0.5 block text-[14px] leading-[19px] text-foreground/70">{z.hinweis}</span>}
                        </span>
                      </label>
                    </li>
                  ))}
                </ul>
              </section>
              {g.nr === FERTIG_KNOPF_NACH && (
                <div className="mt-4" data-fertig-knopf>
                  <BankKnopf />
                </div>
              )}
            </div>
          ))}

          <p className="mt-8 text-[14px] leading-snug text-foreground/80" data-werbehinweis>
            * Werbung: Über meine Links bekomme ich eine Provision, für dich kostet es nichts extra. Keine Anlageberatung.
          </p>
        </div>
      </main>
    </>
  );
};

export default GirokontoFertig;
