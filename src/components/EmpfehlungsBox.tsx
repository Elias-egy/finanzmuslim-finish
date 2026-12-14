import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { LandKnopf } from "@/components/land/LandKnopf";
import AnbieterLogo from "@/components/AnbieterLogo";
import { hatLogos, logosFuer } from "@/lib/anbieterLogos";
import { ANKER_VERGLEICH } from "@/data/ankertexte";
import { FLATEX_RISIKO, istFlatexLink } from "@/data/flatexHinweise";
import { istPartnerWeg } from "@/lib/anbieterZiel";

export type EmpfehlungsBoxProps = {
  /** Zum Beispiel "Depot" oder "Girokonto". */
  kategorie: string;
  /** Solange leer, zeigt die Box die Variante "vergleich". */
  anbieter?: string;
  /** Ein Satz, warum dieser Anbieter vorn liegt. */
  vorteil?: string;
  /** Das konkrete Angebot, wird hervorgehoben. */
  angebot?: string;
  /** Immer ein interner Pfad. Bei "empfehlung" immer ueber /out/name. */
  linkZiel?: string;
  variante?: "vergleich" | "empfehlung";
  /** Optionale eigene Ueberschrift fuer die Variante "vergleich". */
  ueberschrift?: string;
  /** Eigener Satz statt "Unser X-Vergleich wird gerade erstellt".
   *  Noetig, sobald die Box nicht auf einen Vergleich zeigt, sondern auf eine
   *  fertige Seite. "Unser Guide-Vergleich" ergibt sonst keinen Sinn. */
  text?: string;
  /** Eigene Knopfbeschriftung statt des Ersatztexts. */
  knopf?: string;
};

/** Kategorien mit fertigem Vergleich und ihre Adresse. Steht eine Kategorie
 *  nicht hier, zeigt die Box neutral auf die Vergleichsuebersicht, nie
 *  "wird gerade erstellt": ein Leser und ein Netzwerk-Pruefer lesen das als
 *  unfertige Seite. */
const fertigeVergleiche: Record<string, string> = {
  Depot: "/vergleich/depot",
  Girokonto: "/vergleich/girokonto",
  Krypto: "/vergleich/krypto",
  Edelmetalle: "/vergleich/edelmetalle",
  "Halal-Screening-Apps": "/vergleich/screening-apps",
};

/**
 * Platzhalter fuer die spaetere Testsieger-Werbung.
 * Ohne Anbieter zeigt die Box nur den Hinweis auf den kommenden Vergleich.
 * Mit Anbieter wird daraus eine Empfehlung, immer mit Werbekennzeichnung.
 */
const EmpfehlungsBox = ({
  kategorie,
  anbieter,
  vorteil,
  angebot,
  linkZiel,
  variante,
  ueberschrift,
  text,
  knopf,
}: EmpfehlungsBoxProps) => {
  const modus = anbieter ? "empfehlung" : variante === "empfehlung" ? "vergleich" : variante ?? "vergleich";

  if (modus === "empfehlung" && anbieter) {
    return (
      <aside className="border border-border bg-background p-6 md:p-8">
        <p className="font-mono text-[12px] uppercase tracking-[0.14em] text-primary">Unsere Nummer 1 im Vergleich</p>
        <p className="font-titel mt-2.5 text-[23px] leading-[1.2] text-foreground">{anbieter}</p>
        {vorteil && <p className="mt-2 text-[16px] leading-relaxed text-foreground/90">{vorteil}</p>}
        {angebot && (
          <p className="mt-3 border-l-2 border-primary pl-4 text-[16px] font-semibold text-foreground">{angebot}</p>
        )}
        {/* Regel 20 (07.12.2026): „Werbung“ und `sponsored` nur beim Partnerweg (/out/). Ein normaler Link zur Seite des Anbieters trägt keins von beiden. */}
        {istPartnerWeg(linkZiel) && (
          <p className="mt-5 text-[13px] text-muted-foreground">
            Werbung. Für dich entstehen keine Mehrkosten.
          </p>
        )}
        {linkZiel && /^https?:\/\//i.test(linkZiel) ? (
          <a href={linkZiel} target="_blank" rel="nofollow noopener" className="btn-primary mt-5">
            Zu {anbieter}
          </a>
        ) : (
          <Link
            to={linkZiel ?? "/vergleiche"}
            rel={istPartnerWeg(linkZiel) ? "sponsored nofollow" : undefined}
            className={istPartnerWeg(linkZiel) ? "btn-primary mt-2" : "btn-primary mt-5"}
          >
            Zu {anbieter}
          </Link>
        )}
        {/* VG21: Besucher aus Österreich bekommen zusätzlich den Knopf zum Vergleich ihres Landes (Plan Schritt 8a). */}
        <LandKnopf ziel={fertigeVergleiche[kategorie]} className="mt-3" />
        {istFlatexLink(linkZiel) && (
          <p className="mt-2 text-[16px] leading-snug text-foreground" data-flatex-risiko>
            {FLATEX_RISIKO}
          </p>
        )}
      </aside>
    );
  }

  const vergleichsSeite = fertigeVergleiche[kategorie];
  const istVergleich = Boolean(vergleichsSeite) || kategorie === "Baufinanzierung";

  /* Zeigt die Box auf einen Vergleich mit Anbietern, bringt sie deren Logos mit (Elias, 21.09.2026:
     mehr mit Logos arbeiten, der Aufruf soll schmackhaft sein). Sonst bleibt sie ruhig hellblau. */
  const logoDaten = hatLogos(kategorie) ? logosFuer(kategorie) : null;
  const sichtbar = logoDaten?.logos.slice(0, 5) ?? [];
  const rest = logoDaten ? logoDaten.gesamt - sichtbar.length : 0;

  return (
    <aside className="border border-border bg-background p-6 md:p-8">
      {sichtbar.length > 0 && (
        <div className="mb-4 flex items-center">
          <div className="flex -space-x-2.5">
            {sichtbar.map((a) => (
              <span key={a.name} className="rounded-full bg-white p-[3px] ring-1 ring-border">
                <AnbieterLogo name={a.name} domain={a.domain} />
              </span>
            ))}
          </div>
          {rest > 0 && (
            <span className="ml-3 font-mono text-[13px] text-muted-foreground">
              + {rest}
            </span>
          )}
        </div>
      )}
      <p className="font-mono text-[12px] uppercase tracking-[0.14em] text-primary">{istVergleich ? "Unser Vergleich" : kategorie}</p>
      <p className="font-titel mt-2.5 text-[23px] leading-[1.2] text-foreground">
        {ueberschrift ?? `${kategorie} vergleichen`}
      </p>
      <p className="mt-2.5 text-[16px] leading-relaxed text-foreground/75">
        {text ??
          (vergleichsSeite
            ? `Im ${kategorie}-Vergleich siehst du, bei wem du ohne Zinsen startest und was es kostet.`
            : istVergleich
              ? "Depot, Girokonto, Krypto und Edelmetalle: alle Vergleiche mit denselben Halal-Kriterien."
              : "")}
      </p>
      {/* Blauer runder Knopf wie jeder Aufruf (VS5-05) */}
      <Link to={linkZiel ?? vergleichsSeite ?? "/vergleiche"} className="group mt-6 inline-block rounded-full">
        <span className="flex min-h-[48px] items-center gap-2 rounded-full bg-primary px-6 text-[16px] font-semibold text-white transition-colors group-hover:bg-[#1f6bff]">
          {/* SEO106 (Linkplan): Ersatztexte nennen das Ziel, keine nichtssagenden Texte wie „Zu den Vergleichen“ oder „Ansehen“. */}
          {knopf ?? ANKER_VERGLEICH[(linkZiel ?? vergleichsSeite) as keyof typeof ANKER_VERGLEICH] ?? (vergleichsSeite ? `${kategorie} im Vergleich` : istVergleich ? "Alle Vergleiche" : `${kategorie} ansehen`)}
          <ArrowRight className="h-4 w-4" aria-hidden />
        </span>
      </Link>
    </aside>
  );
};

export default EmpfehlungsBox;
