import { useState } from "react";
import { Link } from "react-router-dom";
import BlogKachel from "@/components/BlogKachel";
import Seo from "@/components/Seo";
import AdSlot from "@/components/AdSlot";
import NewsletterBox from "@/components/NewsletterBox";
import { beitragPfad, themen, wissenBeitraege, type WissenBeitrag, type WissenThema } from "@/data/wissenBeitraege";
import eliasPortrait from "@/assets/elias-autor.webp";
import StartAnker from "@/components/StartAnker";

const LINKEDIN = "https://www.linkedin.com/in/elias-el-gendy";

/**
 * Blog-Übersicht nach dem frontal-Muster (Vault PLAN.md M2.10, vorbilder/ZERLEGUNG-SEITEN.md Z. 31 bis 49):
 * H1 mit Unterzeile, Filterknöpfe je Thema, Zähler, eine Karte je Beitrag mit Thema, Datum, Titel, Satz
 * und Autor mit LinkedIn. Alle Karten stehen im HTML; der Filter blendet nur aus, Google sieht alle.
 */
/* Reihenfolge nach dem Leser (Seiten-Prüfer SEO46, Skill leser-finanzmuslim): ETF, Girokonto, Gold, Aktien vorn, Krypto und Kredit ans Ende. */
const VORNE = ["halal-etfs", "girokonto-ohne-zinsen", "halal-gold-kaufen", "sind-aktien-halal"];
const HINTEN = ["ist-bitcoin-halal"];
const rang = (slug: string) => (VORNE.includes(slug) ? VORNE.indexOf(slug) - 100 : HINTEN.includes(slug) ? 100 + HINTEN.indexOf(slug) : 0);
const fertig = wissenBeitraege.filter((b) => !b.bald).sort((x, y) => rang(x.slug) - rang(y.slug));
/**
 * Karte (VG23-09, Elias 03.12.2026: „wenn ich auf alle Beiträge gehe. Das muss natürlich komplett neu designt werden, weil hier
 * haben wir noch irgendwie alte Schriften“): im Stil der neuen Blog-Vorlage (Base44, fm-seo97-muster seo99-muster
 * bestenlisteBase44.tsx, `Base44Kopf` und `Base44Titelbild`), gleiche Karte wie „Unsere besten Beiträge“ auf der Startseite:
 * Titelbild bündig oben, Rubrik-Pille, Titel fett mit enger Laufweite in Figtree, Autor mit eckigem Foto und Datum, warme Linie.
 */
const Karte = ({ b }: { b: WissenBeitrag }) => (
  <article className="group relative flex flex-col overflow-hidden rounded-[6px] border border-[hsl(var(--blog-linie))] bg-[hsl(var(--blog-karte))] transition-[border-color,box-shadow] duration-200 hover:border-foreground/30 hover:shadow-[0_10px_30px_-18px_hsl(var(--foreground)/0.35)]">
    <div className="relative border-b border-[hsl(var(--blog-linie))]">
      <BlogKachel />
      {b.neu && <span className="etikett-rund absolute right-3 top-3 z-10">Neu</span>}
    </div>
    <div className="flex flex-1 flex-col p-5">
      <p className="self-start rounded-[3px] bg-[hsl(var(--blog-marke))] px-2.5 py-1 text-[14px] leading-5 text-foreground">{b.thema}</p>
      <h2 className="mt-3 text-[20px] leading-[1.2] tracking-[-0.03em] text-foreground [text-wrap:balance] group-hover:text-primary">
        {/* Der Titel ist der Link; er spannt über die ganze Karte, der Autor-Link liegt darüber. */}
        <Link to={beitragPfad(b)} className="after:absolute after:inset-0">
          {b.name}
        </Link>
      </h2>
      <p className="mt-2 text-[15px] leading-[1.45] text-foreground/75">{b.desc}</p>
      <div className="mt-auto flex items-center gap-3 pt-5">
        <img src={eliasPortrait} alt="" width={40} height={40} className="h-10 w-10 rounded-[4px] object-cover" loading="lazy" />
        <span className="leading-tight">
          <a href={LINKEDIN} target="_blank" rel="noopener" className="relative z-10 text-[15px] font-medium text-foreground hover:text-primary">
            Elias El-Gendy
          </a>
          <span className="block text-[13px] text-foreground/70">Aktualisiert {b.datum}</span>
        </span>
      </div>
    </div>
  </article>
);

const Blog = () => {
  const [filter, setFilter] = useState<WissenThema | "alle">("alle");
  const liste = filter === "alle" ? fertig : fertig.filter((b) => b.thema === filter);
  const knoepfe: { wert: WissenThema | "alle"; name: string }[] = [
    { wert: "alle", name: "Alle" },
    ...themen.map((t) => ({ wert: t.thema, name: t.thema })),
  ];

  return (
    <main className="bg-background">
      <Seo
        /* SEO108 (bericht-livegang.md Abschnitt 3 Zeile 3 und 5c): „halal investieren“ nur auf /blog/halal-investieren, darum nicht mehr im Title der Übersicht; kein Hauptwort eines Beitrags.
           SEO115 Muss 1 (ergebnis-muss-soll.md): Title und H1 der Übersicht ohne Geldwort („Geld halal anlegen“ raus), damit /blog nicht die Wörter der Einzelbeiträge zieht. */
        title="Alle Beiträge zu Geld im Islam | finanzmuslim"
        description="Lerne, wie du dein Geld halal anlegst: Halal ETFs, Gold und ein Girokonto ohne Zinsen. Beiträge von Elias El-Gendy für Muslime in Deutschland."
        path="/blog"
        brotkrumen={[{ name: "Blog", path: "/blog" }]}
      />
      <div className="container py-10 md:py-14">
        <nav aria-label="Brotkrumen" className="mx-auto flex max-w-5xl flex-wrap items-center gap-2 text-[15px] leading-6 text-foreground/60">
          <Link to="/" className="hover:text-foreground hover:underline">
            <StartAnker />
          </Link>
          <span aria-hidden>/</span>
          <span aria-current="page" className="text-foreground">Blog</span>
        </nav>

        <header className="mx-auto mt-6 max-w-5xl">
          <p className="inline-block rounded-[3px] bg-[hsl(var(--blog-marke))] px-2.5 py-1 text-[15px] leading-5 text-foreground">Blog</p>
          <h1 className="mt-6 text-[32px] leading-[38px] tracking-[-0.045em] text-foreground [text-wrap:balance] lg:text-[42px] lg:leading-[48px] xl:text-[50px] xl:leading-[57px]">Alle Beiträge</h1>
          <p className="mt-4 max-w-[600px] text-[18px] leading-[1.5] text-foreground/75">
            Finde, was du kaufst, wo du es kaufst und was es kostet: von Halal ETFs bis zum Girokonto ohne Zinsen.
          </p>
        </header>

        {/* Filter auf eigener warmer Fläche wie die Filterleiste der Vergleiche (VG23-02), Knöpfe rund. */}
        <div className="mx-auto mt-8 max-w-5xl rounded-[14px] bg-[hsl(var(--blog-kasten))] px-4 py-4 sm:px-5">
          <div role="group" aria-label="Nach Thema filtern" className="flex flex-wrap gap-2">
            {knoepfe.map((k) => (
              <button
                key={k.wert}
                type="button"
                aria-pressed={filter === k.wert}
                onClick={() => setFilter(k.wert)}
                className={`min-h-[44px] rounded-full border px-4 py-2 text-[15px] font-semibold transition-colors ${
                  filter === k.wert
                    ? "border-foreground bg-foreground text-background"
                    : "border-border bg-card text-foreground hover:border-foreground"
                }`}
              >
                {k.name}
              </button>
            ))}
          </div>
        </div>
        <p className="mx-auto mt-5 max-w-5xl text-[14px] font-semibold text-muted-foreground" aria-live="polite">
          {liste.length} Beiträge
        </p>

        <div className="mx-auto mt-4 grid max-w-5xl gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {liste.map((b) => (
            <Karte key={b.slug} b={b} />
          ))}
        </div>
        {/* Werbefläche unter dem Raster: zwischen den Karten hätte sie das Raster zerrissen; leer stellt sie nichts dar */}
        {filter === "alle" && (
          <div className="mx-auto max-w-5xl">
            <AdSlot id="blog-mitte" />
          </div>
        )}

        <div className="mx-auto mt-12 max-w-3xl">
          <NewsletterBox />
        </div>
      </div>
    </main>
  );
};

export default Blog;
