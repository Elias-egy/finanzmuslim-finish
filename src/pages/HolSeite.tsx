import { Navigate, useLocation, useNavigate, useParams } from "react-router-dom";
import Seo from "@/components/Seo";
import OptinKarte from "@/components/optin/OptinKarte";
import { HOL_PFAD, holSeite } from "@/data/holSeiten";

/**
 * /hol/<wort>: die Zwischenseite je Freebie für YouTube (VG24-02, Elias 03.12.2026: „Nur für YouTube später habe ich für jeden
 * Freebie sozusagen diese Unterseite.“ „Also es soll einfach wie beim die und die Liste holen, die und die Liste holen. Und dann
 * gibst du einfach deine E-Mail ein, wie beim Guide.“). Aufbau wie /guide (`GuideAnmeldung`): Pille, Titel, ein Satz, Vorname,
 * E-Mail, ein Knopf „<Name> holen“, sonst nichts. Kein Logo, kein Bild, weiß. Nach dem Absenden öffnet sich die fertige Seite,
 * dieselbe wie in der ManyChat-DM; die Herkunft (`?src=…` aus dem YouTube-Link) reist mit.
 * Nirgends verlinkt, noindex, nicht in der Sitemap (`nichtIndexiert` in routen.ts). Liste der Seiten: `src/data/holSeiten.ts`.
 */
const HolSeite = () => {
  const { wort } = useParams();
  const { search } = useLocation();
  const navigate = useNavigate();
  const seite = holSeite(wort);
  if (!seite) return <Navigate to="/" replace />;

  return (
    <>
      <Seo
        title={`${seite.name} kostenlos holen | finanzmuslim`}
        description={seite.satz}
        path={HOL_PFAD(seite.wort)}
        noindex
      />
      <section className="container pb-10 pt-4 max-lg:[.einwilligung-offen_&]:pb-[380px] md:pb-16 md:pt-10" data-hol={seite.wort}>
        <div className="mx-auto flex max-w-[560px] flex-col items-center text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-[hsl(220_16%_96%)] px-4 py-1.5 text-[12px] font-bold uppercase tracking-wide text-primary-text sm:text-[13px]">
            <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden />
            Kostenlos
          </span>

          <h1 className="headline mt-3 text-balance text-[28px] font-extrabold leading-[1.07] sm:text-[42px]">{seite.titel}</h1>

          <p className="mt-2.5 text-[15.5px] leading-snug text-foreground/75 sm:text-[18px]">{seite.satz}</p>

          <div className="mt-5 w-full">
            <OptinKarte
              freebie={{ id: seite.kennung, ueberschrift: [seite.titel, ""], nutzen: seite.satz, knopf: seite.knopf }}
              ohneUeberschrift
              knopfHinweis="Kostenlos. Öffnet sich sofort."
              nachAbsenden={() => navigate(`${seite.ziel}${search}`)}
            />
          </div>
        </div>
      </section>
    </>
  );
};

export default HolSeite;
