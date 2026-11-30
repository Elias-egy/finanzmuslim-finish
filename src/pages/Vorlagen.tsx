import { Link } from "react-router-dom";
import Aufruf from "@/components/Aufruf";
import { ChevronRight, Mail } from "lucide-react";
import Seo from "@/components/Seo";
import NewsletterBox from "@/components/NewsletterBox";
import { vorlagen } from "@/data/vorlagen";
import MotivBild from "@/components/MotivBild";

const Vorlagen = () => (
  <main className="bg-background">
    <Seo
      /* SEO92: Freebie bei Google aus (Regelbuch seo-und-blog „Freebies bei Google aus“, 31.10.; Elias 30.11. zum Guide); Links zählen weiter. */
      noindex
      noindexFolgen
      title="Kostenlose Listen: halal Anlagen, haram Verträge, Aktien"
      description="Hol dir die 100 Halal-Aktien, zwölf Verträge im Halal-Check und die kaufbaren Halal-Anlagen gegen deine E-Mail. Spickzettel und Baraka-Blocker sind offen."
      path="/vorlagen"
      brotkrumen={[{ name: "Kostenlose Listen", path: "/vorlagen" }]}
    />
    <div className="container py-10 md:py-14">
      <nav aria-label="Brotkrumen" className="flex flex-wrap items-center gap-1 text-[13px] text-muted-foreground">
        <Link to="/" className="hover:text-primary">
          Start
        </Link>
        <ChevronRight className="h-3.5 w-3.5" aria-hidden />
        <span className="text-foreground">Kostenlose Listen</span>
      </nav>

      <header className="mt-6 max-w-3xl">
        <h1 className="text-3xl font-bold leading-tight text-foreground md:text-4xl">Kostenlose Listen</h1>
        <p className="mt-3 text-[17px] text-muted-foreground">
          Kurz, konkret, sofort nutzbar. Die Bestseller gibt es gegen deine E-Mail, den Rest ohne Anmeldung.
        </p>
      </header>

      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {vorlagen.map((v) => (
          <article key={v.slug} className="flex flex-col overflow-hidden rounded-lg border border-border bg-card">
            <MotivBild name={v.motiv} className="max-h-[104px] md:max-h-none" />
            <div className="flex flex-1 flex-col p-6">
            <span className="flex flex-wrap items-center gap-2">
              <span className="etikett-rund">{v.kicker}</span>
              {v.gegenEmail && (
                <span className="inline-flex items-center gap-1 text-[12px] font-semibold text-primary">
                  <Mail className="h-3.5 w-3.5" aria-hidden /> Gegen E-Mail
                </span>
              )}
            </span>
            <h2 className="mt-3 text-[19px] font-bold leading-snug text-foreground">{v.titel}</h2>
            <p className="mt-2 flex-1 text-[15px] leading-relaxed text-muted-foreground">{v.kurzbeschreibung}</p>
            <div className="mt-5 flex flex-wrap items-center gap-4">
              <Aufruf to={`/vorlagen/${v.slug}`} className="block sm:inline-block">
                {v.gegenEmail ? "Ansehen und holen" : "Ansehen und laden"}
              </Aufruf>
            </div>
            </div>
          </article>
        ))}
      </div>

      <section className="card-surface mt-6 p-6 md:p-8">
        <h2 className="text-xl font-bold text-foreground">Der Halal Starter Guide</h2>
        <p className="mt-2 max-w-2xl text-[16px] leading-relaxed text-muted-foreground">
          Zinsen im Alltag erkennen, Konto ohne Zinsen, erstes Depot: 14 Seiten, kostenlos per Mail.
        </p>
        <Aufruf to="/guide" className="block sm:inline-block mt-5">
          Guide holen
        </Aufruf>
      </section>

      <section className="mt-14">
        <NewsletterBox />
      </section>
    </div>
  </main>
);

export default Vorlagen;
