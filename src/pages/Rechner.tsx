import { Link } from "react-router-dom";
import { Calculator, ChevronRight, Globe, Percent, PiggyBank, Sparkles, Target, TrendingDown, TrendingUp } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Seo from "@/components/Seo";
import { ANKER_VERGLEICH } from "@/data/ankertexte";
import { beitragName } from "@/data/wissenBeitraege";
import rechnerRender from "@/assets/rechner-v2.webp";
import StartAnker from "@/components/StartAnker";

/** `was`: ein Satz, was der Rechner beantwortet, aus den Beschreibungen der Rechner-Seiten (SEO106, Umbau-Karte rechner). */
type Rechner = { name: string; icon: LucideIcon; to?: string; was?: string };

/** Acht Rechner, flache Reihe. Ohne Etikett „Neu“ (VG24-02, Elias 03.12.2026: „Dieses ist neu, weil Rechner, lass dieses Neue weg“). */
export const rechnerListe: Rechner[] = [
  { name: "Zakat Rechner", icon: Calculator, to: "/zakat-rechner", was: "Wie viel Zakat auf dein Vermögen fällt." },
  { name: "Bereinigungsrechner", icon: Sparkles, to: "/bereinigungsrechner", was: "Welchen Anteil deiner Erträge du weitergibst." },
  { name: "Renditerechner", icon: TrendingUp, to: "/renditerechner", was: "Wie dein Vermögen mit geprüften Anlagen wachsen kann." },
  { name: "Auswanderungsrechner", icon: Globe, to: "/auswanderungsrechner", was: "Wie weit dein Netto im Ausland reicht." },
  { name: "Budgetrechner", icon: PiggyBank, to: "/budgetrechner", was: "Wie viel im Monat wirklich frei ist." },
  { name: "Kreditkostenrechner", icon: Percent, to: "/kreditkostenrechner", was: "Was ein Kredit über die Laufzeit an Zinsen kostet." },
  { name: "Sparzielrechner", icon: Target, to: "/sparzielrechner", was: "Wann du dein Ziel ohne Kredit erreichst." },
  { name: "Inflationsrechner", icon: TrendingDown, to: "/inflationsrechner", was: "Was dein Geld auf dem Konto in ein paar Jahren noch wert ist." },
];

const ZAHLWORT = ["Null", "Ein", "Zwei", "Drei", "Vier", "Fünf", "Sechs", "Sieben", "Acht", "Neun", "Zehn", "Elf", "Zwölf"];
const anzahl = rechnerListe.filter((r) => r.to).length;
/* SEO106 (Umbau-Karte rechner): Title beginnt mit der Adresse „Rechner“, Meta ohne Reihe, die Zahl kommt aus der Liste.
   SEO107 (R1, L41): „Zakat“ steht nicht mehr in Title und Meta. „zakat berechnen“ landete hier statt auf /zakat-rechner (Bauliste L41, Befund
   Kannibalisierung); die Übersicht verlinkt den Zakat Rechner in der ersten Kachel. */
const ZAHL = ZAHLWORT[anzahl] ?? String(anzahl);
const TITLE_TAG = `Rechner für deine Finanzen 2026: ${ZAHL.toLowerCase()} kostenlose Werkzeuge`;
const META = `Rechner für deine Finanzen: ${ZAHL} kostenlose Rechner für Sparziel, Budget, Rendite, Kredit und Auswandern, gebaut für Muslime und ohne Anmeldung nutzbar.`;

const Kachel = ({ name, icon: Icon, to, was }: Rechner) => {
  const inhalt = (
    <>
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10">
        <Icon className={`h-5 w-5 ${to ? "text-primary" : "text-muted-foreground"}`} aria-hidden />
      </span>
      <span className="flex min-w-0 flex-col">
        <span className="flex min-w-0 flex-wrap items-center gap-2 text-[15px] font-bold text-foreground">{name}</span>
        {was && <span className="text-[14px] leading-snug text-muted-foreground">{was}</span>}
      </span>
    </>
  );

  if (to) {
    return (
      <Link
        to={to}
        className="flex min-h-[52px] items-center gap-3 card-surface px-3 py-2 transition-colors hover:border-primary"
      >
        {inhalt}
      </Link>
    );
  }

  return (
    <div
      aria-disabled="true"
      className="relative flex min-h-[52px] items-center gap-3 rounded-lg border border-border bg-muted px-3 py-2 pr-14 opacity-70"
    >
      <span className="badge-soon absolute right-3 top-1/2 -translate-y-1/2">bald</span>
      {inhalt}
    </div>
  );
};

const Rechner = () => (
  <main className="bg-background">
    <Seo
      title={TITLE_TAG}
      description={META}
      path="/rechner"
      brotkrumen={[{ name: "Rechner", path: "/rechner" }]}
    />
    <div className="container py-4 md:py-5">
      <nav aria-label="Brotkrumen" className="flex flex-wrap items-center gap-1 text-[13px] text-muted-foreground">
        <Link to="/" className="hover:text-primary">
          <StartAnker />
        </Link>
        <ChevronRight className="h-3.5 w-3.5" aria-hidden />
        <span className="text-foreground">Rechner</span>
      </nav>

      <div className="mt-2 flex flex-col items-center gap-4 md:flex-row md:justify-between">
        <header className="max-w-3xl">
          <h1 className="text-2xl font-bold leading-tight text-foreground md:text-3xl">
            Rechner für deine Finanzen
          </h1>
          <p className="mt-1 text-[15px] text-muted-foreground">
            {ZAHL} kostenlose Rechner für deine Finanzen: vom Sparziel bis zur Rendite, vom Budget bis zum Kredit. Du trägst
            deine Zahlen ein und siehst das Ergebnis sofort, ohne Anmeldung.
          </p>
        </header>
        <img
          src={rechnerRender}
          alt="Taschenrechner mit Geldscheinen und Münzen"
          width={1000}
          height={750}
          className="h-auto w-full max-w-[240px] shrink-0 select-none md:max-w-[280px]"
          draggable={false}
        />
      </div>

      <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {rechnerListe.filter((r) => r.to).map((r) => (
          <Kachel key={r.name} {...r} />
        ))}
      </div>
      {/* SEO106 (Linkplan): die Zakat-Seiten verlinken sich untereinander, Zielwort „nisab 2026“. */}
      <p className="mt-6 text-[16px] leading-relaxed text-foreground">
        Die Grenze für die Zakat steht in{" "}
        <Link to="/blog/nisab" className="font-semibold text-primary hover:underline">
          Nisab 2026: ab welchem Vermögen Zakat fällig wird
        </Link>
        . Wer Zakat zahlt und an wen sie geht, steht in{" "}
        <Link to="/blog/zakat" className="font-semibold text-primary hover:underline">
          {beitragName("/blog/zakat")}
        </Link>
        . Wo du dein Geld anlegst, zeigt{" "}
        <Link to="/vergleich/depot" className="font-semibold text-primary hover:underline">
          {ANKER_VERGLEICH["/vergleich/depot"]}
        </Link>
        , wie du startest, steht in{" "}
        <Link to="/blog/halal-investieren" className="font-semibold text-primary hover:underline">
          Halal investieren: der komplette Guide für Anfänger
        </Link>
        .
      </p>
    </div>
  </main>
);

export default Rechner;
