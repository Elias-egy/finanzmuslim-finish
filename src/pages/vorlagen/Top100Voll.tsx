import { useEffect } from "react";
import { BadgeCheck, TrendingDown, TrendingUp } from "lucide-react";
import Seo from "@/components/Seo";
import NaechsterTeil from "@/components/NaechsterTeil";
import KursZeile from "@/components/vorlagen/KursZeile";
import CheckEinstieg from "@/components/CheckEinstieg";
import { vorlageBySlug } from "@/data/vorlagen";
import { optinFreebie, vollPfad } from "@/data/optin";
import { aktien, PRUEFSTAND } from "@/data/top100Aktien";
import { kurse, KURS_STAND } from "@/data/top100Kurse";
import { kopfSatz, kursAktuell, rahmenDerWoche } from "@/data/top100Woche";

/**
 * Die volle Fassung der 100 Halal-Aktien, das Freebie zum Wort „Aktie“, nur über den Link aus der Mail nach der
 * Bestätigung (noindex, nicht in der Sitemap). Die offene Seite mit dem Ausschnitt ist `Top100HalalAktien.tsx`.
 *
 * Seit AF1 (12.11.2026, Elias wortgleich in Vault `raw/2026-11-12-elias-af1-01-aktien-freebie-logos-wochenkurs-top15-cta.md`
 * und `-af1-02-top15-umrandung-fomo-pruefer-manychat.md`): jede Aktie mit Logo, Kurslinie und Kurs der letzten 7 Tage wie
 * in der Halal-Datenbank; alle 100 offen, kein „weitere anzeigen“; zuerst 15 große, tief gefallene Tech-Namen (Nvidia auf 1) in einem
 * grünen Rahmen, direkt danach der Aufruf „Werde Teil davon. In unter 10 Minuten.“, dann die übrigen 85 in der alten Reihenfolge.
 * Elias wollte die Woche zeigen; am 12.11. lagen aber nur 50 von 100 in der Woche im Minus und 93 unter dem Jahreshoch,
 * darum zeigte die Spalte erst den Abstand zum Jahreshoch; seit AF1-04 („mach mal kurs 7 tage“) die 7 Tage. Die Kurse
 * erneuert der Kursbot jede Nacht (31.12.2026, vorher nur von Hand). Zahl im Kopf, Überschrift und Auswahl im Rahmen rechnet
 * `src/data/top100Woche.ts`, damit sie auch in einer Woche stimmen, in der kaum etwas fällt. Jede Zeile klappt auf (`KursZeile`).
 */
const v = vorlageBySlug("top-100-halal-aktien")!;
const freebie = optinFreebie("top-100-halal-aktien")!;
const pfad = vollPfad(freebie);

const kopf = kopfSatz(aktien, kurse, KURS_STAND);
const rahmen = rahmenDerWoche(aktien, kurse, KURS_STAND);
const oben = new Set(rahmen.aktien.map((a) => a.ticker));
const rest = aktien.filter((a) => !oben.has(a.ticker));

/** Kopf über jeder Liste: was rechts steht (Elias: „ganz oben steht immer … Kurs“). */
const ListenKopf = () => (
  <div className="flex items-center justify-between gap-3 border-b border-border px-2.5 py-2 text-[12px] font-semibold text-muted-foreground md:px-4">
    <span>Aktie</span>
    <span>Kurs · 7 Tage</span>
  </div>
);

const zeile = (a: (typeof aktien)[number]) => (
  <KursZeile
    key={a.ticker}
    name={a.name}
    ticker={a.ticker}
    bekanntFuer={a.bekanntFuer}
    kurs={kurse[a.ticker]}
    alt={!kursAktuell(kurse[a.ticker], KURS_STAND)}
    pruefung={`Musaffa-Einzelprüfung, Stand ${PRUEFSTAND}`}
  />
);

const Top100Voll = () => {
  // Sanftes Einblenden beim Scrollen wie in der Liste und im Portfolio-Plan.
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("visible");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <main
      className="bg-background"
      data-freebie="top-100-aktien"
      data-vorlage="top-100-halal-aktien"
    >
      <Seo
        title="100 bekannte Halal-Aktien, Musaffa-Einzelprüfung | finanzmuslim"
        description="Sieh alle 100 bekannten Halal-Aktien mit Kurs der letzten 7 Tage, von Apple bis Nike."
        path={pfad}
        noindex
      />

      <div className="container max-w-2xl py-8 md:py-12">
        <header className="rounded-lg border border-border bg-card p-6 md:p-8">
          <h1 className="text-[30px] font-extrabold leading-[1.1] text-foreground md:text-[38px]">
            {/* „Halal-Aktien“ bricht nicht am Bindestrich um. */}
            {v.titel.replace(/ Halal-Aktien$/, "")}{" "}
            <span className="whitespace-nowrap">Halal-Aktien</span>
          </h1>
          {/* AF1-Prüfer (vier gespielte Leser): die Zahl zuerst, in Alltagssprache; Musaffa und Datum stehen in der Fußzeile. */}
          <p className="mt-3 flex items-start gap-2 text-[17px] font-semibold leading-snug text-foreground">
            {kopf.gefallen > 0 ? (
              <TrendingDown className="mt-0.5 h-5 w-5 shrink-0 text-loss" aria-hidden />
            ) : (
              <TrendingUp className="mt-0.5 h-5 w-5 shrink-0 text-gain" aria-hidden />
            )}
            <span>
              <b className={kopf.gefallen > 0 ? "text-loss" : "text-gain"}>{kopf.zahl}</b> {kopf.rest}
            </span>
          </p>
          <p className="mt-2 flex items-start gap-2 text-[16px] font-semibold leading-snug text-foreground">
            <BadgeCheck
              className="mt-0.5 h-5 w-5 shrink-0 text-gain"
              aria-hidden
            />
            <span>Alle 100 halal geprüft.</span>
          </p>
        </header>

        {/* Grüner Rand mit leicht wanderndem Licht, innen weiß (Elias, AF1-03: „der rund soll grün sein und das licht soll
            sich ein wenig bewegen mehr nicht, innen weiß nicht rot“). Stil `.gruen-lauf` in src/index.css. */}
        {/* .gruen-lauf sitzt innen, weil .reveal.visible die Animation auf none setzt. */}
        <section
          className="reveal mt-8"
          aria-labelledby="titel-gefallen"
          data-top-gefallen
        >
          <div className="gruen-lauf">
            <div className="gruen-lauf-innen p-2 pt-3 md:p-4">
              <h2
                id="titel-gefallen"
                className="px-1 text-[24px] font-extrabold leading-tight text-foreground"
              >
                {rahmen.titel}
              </h2>
              <p className="mt-1 px-1 text-[14px] text-muted-foreground">
                {rahmen.satz} Stand {KURS_STAND}.
              </p>
              <div className="mt-3 overflow-hidden rounded-lg border border-border">
                <ListenKopf />
                {rahmen.aktien.map(zeile)}
              </div>
            </div>
          </div>
        </section>

        {/* RN16-42 (Elias: „nur noch diesen einen Call to Action … immer gleich“): direkt nach dem Schmerz (AF1-02: „direkt die Lösung“) steht nur noch der Check-Kasten; die Depot-Karten und „Alle Depots im Vergleich“ (AktienAufruf, /vergleich/depot, /out/…) sind raus. */}
        <CheckEinstieg quelle="aktienliste" className="mt-12" />

        <section className="reveal mt-10" aria-labelledby="titel-rest">
          <h2
            id="titel-rest"
            className="text-[24px] font-extrabold leading-tight text-foreground"
          >
            Die anderen {rest.length}
          </h2>
          <div className="card-surface mt-3 overflow-hidden p-0">
            <ListenKopf />
            {rest.map(zeile)}
          </div>
        </section>

        <NaechsterTeil wort="aktie" className="mt-12" />

        <footer className="mt-12 space-y-2 border-t border-border pt-6 text-[12px] leading-relaxed text-muted-foreground">
          <p>
            Kurse: Yahoo Finance, Schlusskurse in Euro, Stand {KURS_STAND}.
            „7 Tage“ ist die Veränderung zum Schlusskurs sieben Tage
            davor. Steht in der Zeile ein eigenes Datum, gilt der Kurs von
            diesem Tag. Vergangene Kurse sagen nichts über künftige.
          </p>
          <p>
            Halal-Screening: Musaffa-Einzelprüfung, Stand {PRUEFSTAND}, Methodik
            auf Basis der AAOIFI-Kriterien. Halal-Screening und Boykottprüfung
            sind zwei getrennte Prüfungen, diese Liste bildet nur die erste ab.
          </p>
          <p>
            Die genannten Unternehmen und Aktien sind Beispiele, keine
            Empfehlung zum Kauf, Halten oder Verkauf und keine Anlageberatung.
            Zu Musaffa besteht keine Partnerschaft.
          </p>
        </footer>
      </div>
    </main>
  );
};

export default Top100Voll;
