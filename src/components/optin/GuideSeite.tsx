import { Fragment } from "react";
import { Link } from "react-router-dom";
import GuideBlaettern from "@/components/optin/GuideBlaettern";
import OptinKarte, { type KartenFreebie } from "@/components/optin/OptinKarte";

/**
 * Die eine Anmeldeseite für jeden Guide (GG2-04, Elias 20.12.2026, raw/2026-12-20-elias-gg2-04-guide-seite-nach-vorbild-roadmap-
 * stephanie-case.md im Vault). Vorbilder: acquisition.com/roadmap-pf (großer Titel, Bild statt Text, sehr großer Knopf, alles auf dem
 * ersten Schirm) und stephaniekase.com (links das Produkt, rechts zwei Felder und ein Knopf, der Hinweis klein unten in der Mitte).
 * Ein neuer Guide bringt nur Texte und drei Seitenbilder mit. Ein Titel über 42 Zeichen wird kleiner gesetzt, damit er in zwei Zeilen
 * passt, und „Halal-Investieren“ bricht nie am Bindestrich um.
 */
export type GuideSeiteProps = {
  freebie: KartenFreebie;
  pille: string;
  titel: string;
  satz: string;
  /** Eine belegte Zahl unter dem Knopf, sonst weglassen. */
  zahl?: string;
  seiten: [string, string, string];
  alt: string;
};

const GuideSeite = ({ freebie, pille, titel, satz, zahl, seiten, alt }: GuideSeiteProps) => (
  <section className="container pb-8 pt-2 max-lg:[.einwilligung-offen_&]:pb-[380px] lg:flex lg:min-h-[calc(100vh-150px)] lg:flex-col lg:justify-center lg:pb-4 lg:pt-0">
    <div className="mx-auto grid w-full max-w-[460px] items-center lg:max-w-[1060px] lg:grid-cols-[440px_1fr] lg:gap-x-20">
      <div className="text-center lg:col-start-2 lg:row-start-1 lg:self-end lg:text-left">
        <p className="inline-flex items-center gap-2 rounded-full bg-[hsl(220_16%_96%)] px-4 py-1.5 text-[12px] font-bold uppercase tracking-wide text-primary-text sm:text-[13px]">
          <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden />
          {pille}
        </p>
        <h1
          className={`headline mt-3 text-balance font-extrabold leading-[1.06] ${titel.length > 42 ? "text-[28px] sm:text-[38px] lg:text-[42px]" : "text-[31px] sm:text-[40px] lg:text-[50px]"}`}
        >
          {titel.split(" ").map((w, i) => (
            <Fragment key={i}>
              {i > 0 && " "}
              {w.includes("-") ? <span className="whitespace-nowrap">{w}</span> : w}
            </Fragment>
          ))}
        </h1>
        <p className="mt-2.5 text-balance text-[16px] leading-snug text-foreground/75 lg:mt-4 lg:text-[19px]">{satz}</p>
      </div>

      <div className="py-5 lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:py-8">
        <GuideBlaettern seiten={seiten} alt={alt} />
      </div>

      <div className="lg:col-start-2 lg:row-start-2 lg:mt-7 lg:self-start">
        <OptinKarte freebie={freebie} ohneUeberschrift schlicht knopfHinweis={zahl} />
      </div>
    </div>

    <p className="mx-auto mt-5 max-w-[620px] text-balance text-center text-[12.5px] leading-relaxed text-muted-foreground lg:mt-14">
      Du bekommst den Guide und danach ein paar Mails von mir, abmelden geht jederzeit. Mit dem Absenden hast du die{" "}
      <Link to="/datenschutz" className="underline underline-offset-2">
        Datenschutzerklärung
      </Link>{" "}
      zur Kenntnis genommen, auch die Hinweise zu Erfolgsmessung und Widerruf.
    </p>
  </section>
);

export default GuideSeite;
