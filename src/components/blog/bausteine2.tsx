import { useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowRight, ChevronDown, Link2 } from "lucide-react";
import eliasPortrait from "@/assets/elias-autor.webp";
import { AnbieterLogo } from "@/components/AnbieterLogo";
import { H2, LINKEDIN, SITE, Titelbild, Werbung, useAktiv } from "@/components/blog/bausteine";
import { depotReihe, depotVorn } from "@/data/depotRatgeber";
import type { RohAnbieter } from "@/data/vergleichHelfer";
import { cn } from "@/lib/utils";

/**
 * Bausteine für den neuen, ruhigen Blog-Aufbau (SEO99, Bauplan ~/.claude/handoffs/seo99-setup/bauplan-bausteine.md; Varianten und Maße
 * aus fm-localhost-regler/plan/element-vergleich.html: K1, A1, A3, T1, S1, B1, I1, V1). `bausteine.tsx` bleibt unverändert, damit die
 * bestehenden Beiträge weiterlaufen; was dort schon da ist (H2, H3, Titelbild, Werbung, useAktiv), kommt von dort.
 * Farben nur über die Variablen aus index.css, nur die Körnung und das Bildzeichen in A1 tragen den Wert aus dem Bauplan.
 */

export { H2 };

/** H3 wie in bausteine.tsx, dazu eine Kennung für das Inhaltsverzeichnis (`id`). */
export const H3 = ({ id, children }: { id?: string; children: ReactNode }) => (
  <h3 id={id} className="font-titel mt-10 scroll-mt-24 text-[21px] leading-tight text-foreground md:text-[23px]">
    {children}
  </h3>
);

/* ------------------------------------------------------------------ */
/* Gemeinsames                                                         */
/* ------------------------------------------------------------------ */

const KORN_SVG =
  "<svg xmlns='http://www.w3.org/2000/svg' width='240' height='240'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 .5 -.12'/></filter><rect width='100%' height='100%' filter='url(#n)'/></svg>";
/** Feine weiße Körnung (SVG-Rauschen) für die blauen Blöcke, wie im Bauplan („--korn“). */
export const KORN = `url("data:image/svg+xml,${encodeURIComponent(KORN_SVG)}")`;
/** Blauer Grund mit Körnung: Stil für A1, S1, den Kasten im Inhaltsverzeichnis und das blaue Titelbild. */
export const blauMitKorn = (grund = "hsl(var(--primary))"): CSSProperties => ({ backgroundImage: KORN, backgroundColor: grund });

const BLAU_AUF_WEISS = "text-[hsl(var(--primary))]";

export type Datum = { text: string; iso: string };

/** Interner Link oder, bei vollständiger Adresse, normaler Link. */
const Ziel = ({ ziel, className, children }: { ziel: string; className?: string; children: ReactNode }) =>
  /^https?:/.test(ziel) ? (
    <a href={ziel} className={className} rel="noopener noreferrer">
      {children}
    </a>
  ) : (
    <Link to={ziel} className={className}>
      {children}
    </Link>
  );

const KNOPF_BLAU =
  "inline-flex h-[52px] items-center justify-center gap-2.5 whitespace-nowrap rounded-[10px] bg-primary px-6 text-[17px] font-extrabold text-primary-foreground transition-colors hover:bg-primary-hover";

/** Die drei vorderen Anbieter mit Partnerlink aus der Rangfolge des Depot-Vergleichs, mit ihrem echten Platz. Nichts von Hand. */
export const topDrei = (): { anbieter: RohAnbieter; platz: number }[] =>
  depotVorn
    .filter((a) => a.link)
    .slice(0, 3)
    .map((a) => ({ anbieter: a, platz: depotReihe.findIndex((x) => x.id === a.id) + 1 }));

const namenListe = (namen: string[]) => (namen.length > 1 ? `${namen.slice(0, -1).join(", ")} und ${namen[namen.length - 1]}` : (namen[0] ?? ""));

/* ------------------------------------------------------------------ */
/* Rahmen und Fließtext                                                */
/* ------------------------------------------------------------------ */

/**
 * Seitenrahmen eines Beitrags: Kopf über die ganze Breite, darunter links das Inhaltsverzeichnis (ab xl), rechts die Textspalte
 * (720 px), ganz unten optional der Schluss-Aufruf über die ganze Breite. Am Handy steht alles untereinander.
 */
export const BeitragsRahmen = ({ kopf, leiste, schluss, children }: { kopf: ReactNode; leiste?: ReactNode; schluss?: ReactNode; children: ReactNode }) => (
  <div className="container py-8 md:py-12">
    <div className="mx-auto max-w-[1160px]">
      {kopf}
      <div className="mt-8 xl:mt-12 xl:grid xl:grid-cols-[290px_minmax(0,720px)] xl:gap-12">
        {leiste}
        <div className="mx-auto min-w-0 max-w-[720px] xl:mx-0">{children}</div>
      </div>
      {schluss && <div className="mt-20">{schluss}</div>}
    </div>
  </div>
);

/**
 * Fließtext-Rahmen: 18 px, Zeilenhöhe 30 px, volle dunkle Farbe, Spalte 720 px, Absatzabstand 24 px. Absätze sind `<p>`,
 * Listen `<ul>`/`<ol>`; Überschriften (H2, H3) stehen davor und danach, nicht darin.
 */
export const Fliesstext = ({ children, className }: { children: ReactNode; className?: string }) => (
  <div
    className={cn(
      "mt-5 max-w-[720px] space-y-6 text-[18px] leading-[30px] text-foreground",
      "[&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6 [&_ol]:list-decimal [&_ol]:space-y-2 [&_ol]:pl-6",
      className,
    )}
  >
    {children}
  </div>
);

/* ------------------------------------------------------------------ */
/* 1 Kopf des Beitrags (K1, K2, K3)                                    */
/* ------------------------------------------------------------------ */

const TeilenKnopf =
  "inline-flex h-10 items-center gap-1.5 rounded-lg border border-border bg-background px-3 text-[15px] font-semibold text-foreground transition-colors hover:border-foreground";

const Teilen = ({ url, titel }: { url: string; titel: string }) => {
  const [kopiert, setKopiert] = useState(false);
  const kopieren = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setKopiert(true);
      window.setTimeout(() => setKopiert(false), 2000);
    } catch {
      /* Zwischenablage gesperrt: der Link steht in der Adresszeile */
    }
  };
  return (
    <div className="mt-5 flex flex-wrap items-center gap-2" aria-label="Beitrag teilen" role="group">
      <span className="mr-1 text-[15px] font-semibold text-foreground">Teilen</span>
      <a
        href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`}
        target="_blank"
        rel="noopener noreferrer"
        className={TeilenKnopf}
      >
        LinkedIn
      </a>
      <a
        href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(titel)}`}
        target="_blank"
        rel="noopener noreferrer"
        className={TeilenKnopf}
      >
        X
      </a>
      <button type="button" onClick={kopieren} className={TeilenKnopf}>
        <Link2 className="h-4 w-4" aria-hidden />
        {kopiert ? "Link kopiert" : "Link kopieren"}
      </button>
      <span className="sr-only" aria-live="polite">
        {kopiert ? "Link kopiert" : ""}
      </span>
    </div>
  );
};

/** Rubrik-Marke: kleine blaue Pille über der Überschrift. */
const RubrikMarke = ({ children }: { children: ReactNode }) => (
  <span className="inline-block rounded-md bg-accent px-2.5 py-1 text-[15px] font-bold leading-[22px] text-primary">{children}</span>
);

/**
 * Blaues Titelbild für Vergleiche (K1 für Versus): Körnung, bis zu drei weiße Logo-Kacheln, kursives „vs“ und drei kleine Quadrate.
 * Die Logos kommen als Name und Domain, nie als Datei von Hand.
 */
export const TitelbildBlau = ({ logos, alt }: { logos: { name: string; domain?: string }[]; alt: string }) => {
  const kacheln = [
    { left: "8%", top: "16%", width: "34%", height: "30%" },
    { left: "52%", top: "30%", width: "38%", height: "28%" },
    { left: "22%", top: "60%", width: "34%", height: "28%" },
  ];
  return (
    <div
      role="img"
      aria-label={alt}
      className="relative aspect-[705/421] w-full overflow-hidden md:rounded-[4px]"
      style={blauMitKorn()}
      data-vorlage="titelbild-blau"
    >
      {logos.slice(0, 3).map((l, i) => (
        <div
          key={l.name}
          aria-hidden="true"
          className="absolute grid place-items-center overflow-hidden rounded-xl bg-white p-1 shadow-[0_10px_30px_rgb(0_0_0/.18)]"
          style={kacheln[i]}
        >
          <AnbieterLogo name={l.name} domain={l.domain} gross />
        </div>
      ))}
      {logos.length > 1 && (
        <span aria-hidden className="font-titel absolute left-[44%] top-[18%] text-[18px] font-medium italic text-white md:text-[28px]">
          vs
        </span>
      )}
      {logos.length > 2 && (
        <span aria-hidden className="font-titel absolute left-[62%] top-[66%] text-[18px] font-medium italic text-white md:text-[28px]">
          vs
        </span>
      )}
      <span aria-hidden className="absolute left-[6%] top-[8%] h-2.5 w-2.5 bg-foreground" />
      <span aria-hidden className="absolute left-[92%] top-[12%] h-2.5 w-2.5 bg-foreground" />
      <span aria-hidden className="absolute left-[88%] top-[84%] h-2.5 w-2.5 bg-foreground" />
    </div>
  );
};

/**
 * Kopf des Beitrags (K1): Brotkrumen „Blog / Rubrik / Titel“, Rubrik-Marke, H1, Autor mit Foto, Veröffentlicht und Aktualisiert, Teilen.
 * `variante`: „bild-rechts“ (K1, Titel links, Bild rechts), „bild-unten“ (K2, Bild unter dem Titel), „ohne-bild“ (K3, mit `untertitel`).
 * `bild` ersetzt das vorhandene Titelbild (zum Beispiel TitelbildBlau). Am Handy steht alles untereinander, das Bild randlos.
 */
export const BeitragsKopf = ({
  variante = "bild-rechts",
  rubrik,
  titel,
  untertitel,
  bild,
  bildAlt,
  veroeffentlicht,
  aktualisiert,
  autor = { name: "Elias El-Gendy", foto: eliasPortrait, link: LINKEDIN },
  url,
}: {
  variante?: "bild-rechts" | "bild-unten" | "ohne-bild";
  rubrik: string;
  titel: string;
  /** Ein Satz unter dem Titel (vor allem bei „ohne-bild“). */
  untertitel?: string;
  /** Eigenes Titelbild; ohne Angabe das vorhandene Titelbild im Rahmen. */
  bild?: ReactNode;
  bildAlt?: string;
  veroeffentlicht: Datum;
  aktualisiert: Datum;
  autor?: { name: string; foto: string; link?: string };
  /** Adresse zum Teilen; ohne Angabe die der aktuellen Seite. */
  url?: string;
}) => {
  const { pathname } = useLocation();
  const teilenUrl = url ?? `${SITE}${pathname}`;
  const mitBild = variante !== "ohne-bild";
  const bildKnoten = mitBild ? (
    <div className={cn("[&>figure]:mt-0", variante === "bild-unten" && "max-w-[720px]")}>
      {bild ?? <Titelbild themenwort={rubrik} titel={titel} alt={bildAlt ?? `Titelbild: ${titel}, finanzmuslim Blog`} />}
    </div>
  ) : null;

  return (
    <header
      data-vorlage="beitragskopf"
      data-variante={variante}
      className={cn(
        "pb-0 lg:pb-9",
        variante === "bild-rechts" && "lg:grid lg:grid-cols-[minmax(0,560px)_minmax(0,1fr)] lg:gap-14",
        "lg:border-b lg:border-border",
      )}
    >
      <div className={cn(variante === "ohne-bild" && "max-w-[820px]")}>
        <nav aria-label="Brotkrumen" className="text-[15px] leading-6 tracking-[0.01em] text-foreground">
          <Link to="/blog" className="text-primary hover:underline">
            Blog
          </Link>
          <span aria-hidden> / </span>
          <span className="text-primary">{rubrik}</span>
          <span className="hidden sm:inline">
            <span aria-hidden> / </span>
            <span aria-current="page">{titel}</span>
          </span>
        </nav>
        <p className="mt-5 md:mt-[26px]">
          <RubrikMarke>{rubrik}</RubrikMarke>
        </p>
        <h1
          className={cn(
            "font-titel mt-[18px] font-medium text-foreground [text-wrap:balance]",
            variante === "bild-rechts" && "text-[30px] leading-9 lg:text-[50px] lg:leading-[56px]",
            variante === "bild-unten" && "max-w-[720px] text-[30px] leading-9 lg:text-[44px] lg:leading-[50px]",
            variante === "ohne-bild" && "text-[32px] leading-[38px] lg:text-[56px] lg:leading-[60px]",
          )}
        >
          {titel}
        </h1>
        {untertitel && <p className="mt-4 max-w-[820px] text-[18px] leading-7 text-foreground lg:text-[20px] lg:leading-[30px]">{untertitel}</p>}
        <div data-vorlage="autorzeile" className="mt-[26px] flex items-center gap-3.5">
          <img src={autor.foto} alt={autor.name} width={50} height={50} className="h-10 w-10 rounded-[10px] object-cover md:h-[50px] md:w-[50px]" />
          <div>
            <p className="text-[17px] font-bold leading-[22px] text-foreground">
              {autor.link ? (
                <a href={autor.link} rel="author noopener noreferrer" target="_blank" className="hover:text-primary">
                  {autor.name}
                </a>
              ) : (
                autor.name
              )}
            </p>
            <p className="text-[15px] leading-[22px] text-foreground">
              <span className="hidden sm:inline">
                Veröffentlicht <time dateTime={veroeffentlicht.iso}>{veroeffentlicht.text}</time> ·{" "}
              </span>
              Aktualisiert <time dateTime={aktualisiert.iso}>{aktualisiert.text}</time>
            </p>
          </div>
        </div>
        <Teilen url={teilenUrl} titel={titel} />
      </div>
      {bildKnoten && (
        <div
          className={cn(
            "-mx-6 mt-6 md:mx-0",
            variante === "bild-rechts" && "lg:mt-0 lg:pt-14",
            variante === "bild-unten" && "lg:mt-8",
          )}
        >
          {bildKnoten}
        </div>
      )}
    </header>
  );
};

/* ------------------------------------------------------------------ */
/* 3 Inhaltsverzeichnis links (V1) mit festem Aufruf                   */
/* ------------------------------------------------------------------ */

export type Eintrag = { id: string; titel: string; /** H3: eingerückt, bei mehr als 12 Einträgen ausgeblendet. */ tief?: boolean };

/**
 * Inhaltsverzeichnis (V1): links, ab xl klebend 120 px unter der Oberkante; vor dem Eintrag ein Strich, der an der aktuellen Stelle
 * auf 22 px wächst und blau wird. Darunter fest der blaue Aufruf-Kasten mit einem Knopf. Am Handy eine zugeklappte Zeile
 * „Auf dieser Seite“ ohne Aufruf. Gehört in die linke Spalte von BeitragsRahmen. Die aktuelle Stelle liest `useAktiv`.
 */
export const InhaltLinks = ({
  eintraege,
  aufruf,
}: {
  eintraege: Eintrag[];
  aufruf: { titel: string; knopfText: string; ziel: string };
}) => {
  const [offen, setOffen] = useState(false);
  const ids = useMemo(() => eintraege.map((e) => e.id), [eintraege]);
  const aktiv = useAktiv(ids);
  const sichtbar = eintraege.length > 12 ? eintraege.filter((e) => !e.tief) : eintraege;

  const liste = (
    <ol>
      {sichtbar.map((e) => {
        const an = aktiv === e.id;
        return (
          <li key={e.id}>
            <a
              href={`#${e.id}`}
              aria-current={an ? "location" : undefined}
              onClick={() => setOffen(false)}
              className={cn(
                "flex items-start gap-3 py-[7px] text-[16px] leading-[22px] transition-colors duration-200",
                e.tief && "pl-[26px]",
                an ? "font-semibold text-foreground" : "text-foreground/60 hover:text-foreground",
              )}
            >
              <span
                aria-hidden
                className={cn(
                  "mt-2.5 h-0.5 shrink-0 transition-[width,background-color] duration-200",
                  an ? "w-[22px] bg-primary" : "w-3.5 bg-foreground/30",
                )}
              />
              <span>{e.titel}</span>
            </a>
          </li>
        );
      })}
    </ol>
  );

  return (
    <div>
      <nav aria-label="Auf dieser Seite" className="border-y border-border xl:hidden">
        <button
          type="button"
          onClick={() => setOffen((v) => !v)}
          aria-expanded={offen}
          className="flex min-h-[48px] w-full items-center justify-between text-[13px] font-extrabold uppercase tracking-[0.14em] text-foreground"
        >
          Auf dieser Seite
          <ChevronDown className={cn("h-4 w-4 transition-transform", offen && "rotate-180")} aria-hidden />
        </button>
        {offen && <div className="pb-3">{liste}</div>}
      </nav>

      <aside aria-label="Inhaltsverzeichnis" className="sticky top-[120px] hidden xl:block">
        <div>
          <p className="mb-3.5 text-[13px] font-extrabold uppercase tracking-[0.14em] text-foreground">Auf dieser Seite</p>
          {liste}
          <div className="mt-[22px] min-h-[190px] px-5 py-[22px] text-white" style={blauMitKorn()} data-vorlage="toc-aufruf">
            <p className="font-titel text-[26px] font-medium leading-[30px]">{aufruf.titel}</p>
            <Ziel
              ziel={aufruf.ziel}
              className={cn("mt-[18px] inline-flex h-[42px] items-center rounded-lg bg-white px-4 text-[15px] font-extrabold", BLAU_AUF_WEISS)}
            >
              {aufruf.knopfText}
              <span aria-hidden> →</span>
            </Ziel>
          </div>
        </div>
      </aside>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* 4 Aufruf im Text (A1, A2, A3, A4)                                   */
/* ------------------------------------------------------------------ */

const Balken = () => (
  <svg width="62" height="62" viewBox="0 0 62 62" fill="none" aria-hidden="true">
    <rect x="6" y="34" width="11" height="22" rx="2" fill="#fff" />
    <rect x="25" y="22" width="11" height="34" rx="2" fill="#fff" />
    <rect x="44" y="8" width="11" height="48" rx="2" fill="#fff" />
  </svg>
);

/**
 * Aufruf im Text: genau einer je Beitrag, bei rund 25 % der Wörter; höchstens 640 px, schmaler als die Textspalte.
 * `voll` (A1): blauer Block mit Körnung und Bildzeichen. `top3` (A3): Logos der drei vorderen Anbieter aus der Rangfolge mit Partnerlink
 * und „Werbung“, der Knopf führt zum Vergleich. `hell` (A2): heller Block. `zeile` (A4): schmale Zeile, `titel` ist der Satz, darunter `danach`.
 * `danach` ist die Zeile „Öffnet unseren Depot-Vergleich.“ unter dem Knopf, damit der Leser den nächsten Schritt kennt.
 */
export const AufrufBlock = ({
  variante = "voll",
  oberzeile,
  titel,
  satz,
  knopfText,
  ziel,
  danach,
}: {
  variante?: "voll" | "top3" | "hell" | "zeile";
  oberzeile?: string;
  /** Bei `top3` ohne Angabe die Namen der drei Anbieter. */
  titel?: string;
  satz?: string;
  knopfText: string;
  ziel: string;
  danach?: string;
}) => {
  const knopf = (
    <Ziel ziel={ziel} className={cn(KNOPF_BLAU, "w-full md:w-auto")}>
      {knopfText}
      <span aria-hidden>→</span>
    </Ziel>
  );

  if (variante === "zeile") {
    return (
      <aside
        data-vorlage="aufruf-block"
        data-variante="zeile"
        className="my-[70px] flex max-w-[640px] flex-col items-stretch gap-3 border-b border-t-2 border-b-border border-t-primary py-[18px] md:flex-row md:items-center md:gap-5"
      >
        <p className="flex-1 text-[19px] font-bold leading-[26px] text-foreground">
          {titel}
          {(danach ?? satz) && <small className="block text-[15px] font-normal leading-[22px]">{danach ?? satz}</small>}
        </p>
        <Ziel ziel={ziel} className={cn(KNOPF_BLAU, "h-[46px] w-full md:w-auto")}>
          {knopfText}
          <span aria-hidden>→</span>
        </Ziel>
      </aside>
    );
  }

  if (variante === "hell") {
    return (
      <aside
        data-vorlage="aufruf-block"
        data-variante="hell"
        className="my-[70px] max-w-[640px] rounded-[14px] border border-primary/20 bg-accent px-5 py-[26px] md:px-9 md:py-[34px]"
      >
        {oberzeile && <p className="text-[14px] font-extrabold uppercase tracking-[0.12em] text-primary">{oberzeile}</p>}
        <p className="font-titel mt-2.5 text-[28px] font-medium leading-[34px] text-foreground md:text-[34px] md:leading-10">{titel}</p>
        {satz && <p className="mt-2.5 text-[18px] leading-[27px] text-foreground">{satz}</p>}
        <div className="mt-[22px]">{knopf}</div>
        {danach && <p className="mt-2.5 text-[15px] leading-[22px] text-foreground">{danach}</p>}
      </aside>
    );
  }

  if (variante === "top3") {
    const drei = topDrei();
    const namen = namenListe(drei.map((d) => d.anbieter.name));
    return (
      <aside
        data-vorlage="aufruf-block"
        data-variante="top3"
        aria-label={oberzeile ?? "Unsere Top 3"}
        className="my-[70px] max-w-[640px] rounded-[14px] border border-border bg-background px-[18px] pb-6 pt-[22px] md:px-8 md:pb-8 md:pt-[30px]"
      >
        <div className="mb-3 flex justify-end">
          <Werbung />
        </div>
        <ul className="grid grid-cols-3 gap-3">
          {drei.map(({ anbieter, platz }) => (
            <li key={anbieter.id}>
              <a
                href={anbieter.link}
                rel="sponsored nofollow"
                aria-label={`${anbieter.name}, Platz ${platz} im Depot-Vergleich, Werbung`}
                className="relative grid h-[62px] place-items-center overflow-hidden rounded-[10px] border border-border bg-background px-2 pb-2 pt-4 transition-colors hover:border-foreground md:h-[72px] md:px-4 md:py-3"
              >
                <span className="absolute left-1.5 top-[3px] text-[12px] font-extrabold text-primary md:left-2 md:top-1.5">{platz}</span>
                <span className="flex w-full min-w-0 justify-center">
                  <AnbieterLogo name={anbieter.name} domain={anbieter.domain} gross />
                </span>
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-[22px] text-[14px] font-extrabold uppercase tracking-[0.12em] text-primary">{oberzeile ?? "Unsere Top 3 Depots"}</p>
        <p className="font-titel mt-2 text-[25px] font-medium leading-[31px] text-foreground md:text-[30px] md:leading-9">{titel ?? namen}</p>
        {satz && <p className="mt-2 text-[18px] leading-[27px] text-foreground">{satz}</p>}
        <div className="mt-5">{knopf}</div>
        {danach && <p className="mt-2.5 text-[15px] leading-[22px] text-foreground">{danach}</p>}
      </aside>
    );
  }

  return (
    <aside
      data-vorlage="aufruf-block"
      data-variante="voll"
      className="relative my-[70px] max-w-[640px] overflow-hidden px-5 py-[30px] text-white md:pb-11 md:pl-10 md:pr-12 md:pt-11"
      style={blauMitKorn()}
    >
      {oberzeile && <p className="text-[16px] font-semibold leading-6 opacity-90">{oberzeile}</p>}
      <p className="font-titel mb-3.5 mt-2.5 max-w-[470px] text-[32px] font-medium leading-[38px] md:text-[44px] md:leading-[50px]">{titel}</p>
      {satz && <p className="mb-[26px] max-w-[470px] text-[18px] leading-[27px]">{satz}</p>}
      <Ziel ziel={ziel} className={cn("inline-flex h-[52px] w-full items-center justify-center gap-2.5 rounded-[10px] bg-white px-6 text-[17px] font-extrabold md:w-auto", BLAU_AUF_WEISS)}>
        {knopfText}
        <span aria-hidden>→</span>
      </Ziel>
      {danach && <p className="mt-3 text-[15px] leading-[22px] opacity-90">{danach}</p>}
      <div
        aria-hidden
        className="absolute bottom-0 right-0 hidden h-[118px] w-[118px] place-items-center md:grid"
        style={{ backgroundImage: KORN, backgroundColor: "hsl(219 100% 76%)" }}
      >
        <Balken />
      </div>
    </aside>
  );
};

/* ------------------------------------------------------------------ */
/* 5 Schluss-Aufruf (S1)                                               */
/* ------------------------------------------------------------------ */

/**
 * Schluss-Aufruf (S1): großer blauer Block über die ganze Breite, eine große Überschrift (`titel`, mit `<br />` für die zweite Zeile),
 * ein Knopf als weiße Pille mit rundem Pfeil. Ab lg schweben links und rechts die weißen Logo-Kacheln der Top 3 aus der Rangfolge
 * (`kacheln={false}` schaltet sie ab). Gehört unter die Fragen und die Autorbox, nicht in die Textspalte.
 */
export const SchlussAufruf = ({
  titel,
  knopfText,
  ziel,
  danach,
  kacheln = true,
}: {
  titel: ReactNode;
  knopfText: string;
  ziel: string;
  danach?: string;
  kacheln?: boolean;
}) => {
  const drei = kacheln ? topDrei() : [];
  const lagen: CSSProperties[] = [
    { left: "5%", top: "16%", width: 170, height: 84, transform: "rotate(-5deg)" },
    { right: "6%", top: "22%", width: 180, height: 84, transform: "rotate(4deg)" },
    { left: "10%", bottom: "14%", width: 160, height: 80, transform: "rotate(3deg)" },
  ];
  return (
    <aside
      data-vorlage="schluss-aufruf"
      className="relative overflow-hidden px-5 pb-[60px] pt-16 text-center text-white md:px-10 md:pb-[92px] md:pt-24"
      style={blauMitKorn()}
    >
      {drei.map(({ anbieter }, i) => (
        <div
          key={anbieter.id}
          aria-hidden
          className="absolute hidden place-items-center overflow-hidden rounded-[14px] bg-white shadow-[0_14px_34px_rgb(0_0_0/.2)] lg:grid"
          style={lagen[i]}
        >
          <AnbieterLogo name={anbieter.name} domain={anbieter.domain} gross />
        </div>
      ))}
      {drei.length > 0 && (
        <>
          <span aria-hidden className="absolute left-[21%] top-[12%] hidden h-3 w-3 bg-foreground lg:block" />
          <span aria-hidden className="absolute bottom-[18%] right-[4%] hidden h-3 w-3 bg-foreground lg:block" />
          <span aria-hidden className="absolute right-[24%] top-[10%] hidden h-3 w-3 bg-foreground lg:block" />
        </>
      )}
      <div className="relative z-10">
        <p className="font-titel font-medium leading-[0.95] tracking-[-0.01em]" style={{ fontSize: "clamp(46px, 6.4vw, 92px)" }}>
          {titel}
        </p>
        <Ziel
          ziel={ziel}
          className={cn("mt-[38px] inline-flex h-[60px] items-center gap-3.5 rounded-full bg-white pl-7 pr-2.5 text-[17px] font-extrabold md:text-[19px]", BLAU_AUF_WEISS)}
        >
          {knopfText}
          <span aria-hidden className="grid h-[42px] w-[42px] place-items-center rounded-full bg-primary text-white">
            <ArrowRight className="h-5 w-5" />
          </span>
        </Ziel>
        {danach && <p className="mt-3.5 text-[16px] leading-6">{danach}</p>}
      </div>
    </aside>
  );
};

/* ------------------------------------------------------------------ */
/* 6 Tabelle (B1)                                                      */
/* ------------------------------------------------------------------ */

/**
 * Ruhige Tabelle (B1): feiner Rahmen, Ecken 10 px, erste Spalte „Merkmal“ fett, danach eine Spalte je Anbieter. `hervorgehobeneSpalte`
 * ist die Nummer der Anbieter-Spalte (0 ist die erste Anbieter-Spalte, nicht die Merkmal-Spalte) und wird hell hinterlegt, gedacht für
 * unseren Dritten. Am Handy wischt man die Tabelle seitlich, die Merkmal-Spalte klebt, die Seite selbst läuft nicht quer.
 */
export const RuhigeTabelle = ({
  merkmalTitel = "",
  spalten,
  zeilen,
  hervorgehobeneSpalte,
  quelle,
  beschriftung,
}: {
  merkmalTitel?: string;
  spalten: string[];
  zeilen: { schluessel: string; merkmal: ReactNode; werte: ReactNode[] }[];
  hervorgehobeneSpalte?: number;
  quelle?: ReactNode;
  /** Für Screenreader, worum es in der Tabelle geht. */
  beschriftung: string;
}) => {
  const rahmen = useRef<HTMLDivElement>(null);
  const [breiter, setBreiter] = useState(false);
  useEffect(() => {
    const el = rahmen.current;
    if (!el) return;
    const messen = () => setBreiter(el.scrollWidth > el.clientWidth + 1);
    messen();
    if (typeof ResizeObserver === "undefined") {
      window.addEventListener("resize", messen);
      return () => window.removeEventListener("resize", messen);
    }
    const ro = new ResizeObserver(messen);
    ro.observe(el);
    if (el.firstElementChild) ro.observe(el.firstElementChild);
    return () => ro.disconnect();
  }, []);

  const kopfZelle = "px-4 py-3.5 text-left align-bottom text-[15px] font-extrabold leading-6 border-b border-border";
  return (
    <figure data-vorlage="ruhige-tabelle" className="my-10 max-w-[720px]">
      <div ref={rahmen} className="overflow-x-auto rounded-[10px] border border-border">
        <table aria-label={beschriftung} className="w-full border-separate border-spacing-0 text-[16px] leading-6 text-foreground">
          <thead>
            <tr>
              <th scope="col" className={cn(kopfZelle, "sticky left-0 z-10 min-w-[136px] bg-muted shadow-[inset_-1px_0_0_hsl(var(--border))] md:w-[30%] md:shadow-none")}>
                {merkmalTitel || <span className="sr-only">Merkmal</span>}
              </th>
              {spalten.map((s, i) => (
                <th
                  key={s}
                  scope="col"
                  className={cn(kopfZelle, "min-w-[136px]", i === hervorgehobeneSpalte ? "bg-primary/15" : "bg-muted")}
                >
                  {s}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="[&>tr:last-child>*]:border-b-0">
            {zeilen.map((z) => (
              <tr key={z.schluessel}>
                <th
                  scope="row"
                  className="sticky left-0 z-10 min-w-[136px] border-b border-border bg-background px-4 py-3.5 text-left align-top font-bold shadow-[inset_-1px_0_0_hsl(var(--border))] md:shadow-none"
                >
                  {z.merkmal}
                </th>
                {z.werte.map((w, i) => (
                  <td
                    key={spalten[i] ?? i}
                    className={cn("min-w-[136px] border-b border-border px-4 py-3.5 align-top", i === hervorgehobeneSpalte && "bg-accent")}
                  >
                    {w}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {breiter && <p className="mt-2 text-[14px] leading-5 text-muted-foreground">Seitlich wischen für alle Spalten</p>}
      {quelle && <figcaption className="mt-2.5 text-[14px] leading-5 text-muted-foreground">{quelle}</figcaption>}
    </figure>
  );
};

/* ------------------------------------------------------------------ */
/* 7 Bild mit Unterzeile (I1)                                          */
/* ------------------------------------------------------------------ */

/**
 * Bild mit Unterzeile (I1): fester heller Rahmen (Höhe 420 px, am Handy 300 px und randlos), ein kursiver Satz darunter. `alt` und
 * `unterzeile` sind Pflicht. `format`: „quer“ (Bildschirmfoto einer Startseite, volle Breite) oder „hoch“ (App-Bild, 250 px mittig).
 * Fehlt das echte Bild, zeigt `platzhalter` (die Beschriftung) einen sauberen Platzhalter statt `src`.
 */
export const BildMitUnterzeile = ({
  src,
  alt,
  unterzeile,
  format = "quer",
  breite,
  hoehe,
  platzhalter,
}: {
  src?: string;
  alt: string;
  unterzeile: string;
  format?: "quer" | "hoch";
  breite?: number;
  hoehe?: number;
  platzhalter?: string;
}) => {
  const hoch = format === "hoch";
  return (
    <figure data-vorlage="bild-mit-unterzeile" className="my-10 max-w-[720px]">
      <div className="-mx-6 flex h-[300px] justify-center overflow-hidden border-y border-border bg-accent pt-[26px] md:mx-0 md:h-[420px] md:rounded-xl md:border">
        {platzhalter || !src ? (
          <div
            role="img"
            aria-label={alt}
            className={cn("flex flex-col gap-3 rounded-t-[22px] border border-b-0 border-border bg-background p-5", hoch ? "w-[250px]" : "w-full")}
          >
            <span className="h-2 w-2/5 rounded bg-muted" />
            <span className="h-2 w-4/5 rounded bg-muted" />
            <span className="h-2 w-3/5 rounded bg-muted" />
            <span className="mt-auto pb-4 text-center text-[14px] leading-5 text-muted-foreground">Bild folgt: {platzhalter ?? alt}</span>
          </div>
        ) : (
          <img
            src={src}
            alt={alt}
            width={breite}
            height={hoehe}
            loading="lazy"
            decoding="async"
            className={cn(
              "block h-auto rounded-t-[22px] object-top",
              hoch ? "w-[250px] shadow-[0_10px_30px_rgb(0_0_0/.15)]" : "w-full",
            )}
          />
        )}
      </div>
      <figcaption className="mt-3 text-[16px] italic leading-6 text-foreground">{unterzeile}</figcaption>
    </figure>
  );
};

/* ------------------------------------------------------------------ */
/* 8 Fragen am Ende                                                    */
/* ------------------------------------------------------------------ */

export type Frage = { frage: string; antwort: string };

/** FAQPage-Knoten für das `@graph` des Beitrags (wie in SindAktienHalal): genau ein JSON-LD je Seite, über `Seo jsonLd`. */
export const faqSchema = (fragen: Frage[], url: string) => ({
  "@type": "FAQPage",
  "@id": `${url}#fragen`,
  mainEntity: fragen.map((f) => ({ "@type": "Question", name: f.frage, acceptedAnswer: { "@type": "Answer", text: f.antwort } })),
});

/** Fragen ausgeklappt: je Frage eine H3, darunter sofort die Antwort (40 bis 75 Wörter). Nichts zum Aufklappen. */
export const FragenOffen = ({ fragen }: { fragen: Frage[] }) => (
  <div data-vorlage="fragen-offen" className="mt-6 max-w-[720px]">
    {fragen.map((f) => (
      <div key={f.frage} className="mt-8 first:mt-0">
        <h3 className="text-[20px] font-semibold leading-[1.35] text-foreground">{f.frage}</h3>
        <p className="mt-2 text-[18px] leading-[30px] text-foreground">{f.antwort}</p>
      </div>
    ))}
  </div>
);

/* ------------------------------------------------------------------ */
/* 9 Schritt-Überschrift für Anleitungen                               */
/* ------------------------------------------------------------------ */

/** Überschrift eines Schritts („01. …“) mit blauem Quadrat davor, für Anleitungen. Ist eine H3. */
export const SchrittKopf = ({ nummer, titel, id }: { nummer: number; titel: string; id?: string }) => (
  <h3 id={id} className="font-titel mt-14 flex scroll-mt-24 items-start gap-3 text-[24px] font-medium leading-[1.2] text-foreground md:text-[28px]">
    <span aria-hidden className="mt-[0.45em] h-3 w-3 shrink-0 bg-primary" />
    <span>
      <span className="tabular-nums text-primary">{String(nummer).padStart(2, "0")}.</span> {titel}
    </span>
  </h3>
);
