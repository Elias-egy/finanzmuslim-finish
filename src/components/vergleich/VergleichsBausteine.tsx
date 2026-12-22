import { useEffect, useRef, useState } from "react";
import { Check, Copy, Info, Minus, TriangleAlert, X } from "lucide-react";

/** Einzelnes belegtes Papier: grüner Haken statt Text (LG3d, Elias 22.12.2026). */
export const istHaken = (text: string): boolean => text === "✓" || text === "1 von 1";
import { dealFuer, schildText } from "@/data/deals";
import { FLATEX_VERZICHT, WECHSEL_UNTERLAGEN } from "@/data/wechselUnterlagen";
import { flatexWertHinweis, istFlatexLink, FLATEX_RISIKO } from "@/data/flatexHinweise";
import { ereignis } from "@/lib/messung";
import { sterne } from "@/lib/anzeigeNote";
import { Link } from "react-router-dom";
import type { NormalerLink } from "@/lib/anbieterZiel";
import {
  KEINE_ANGABE,
  einzelheiten,
  hatZeichen,
  hinweiseAmAngebot,
  istVorteil,
  noteWort,
  noteZahl,
  quellenText,
  type CheckStatus,
  type VergleichsSpalte,
  type VergleichsZeile,
  type Zellwert,
} from "./vergleichTypen";

/**
 * Die kleinen wiederkehrenden Teile beider Vergleiche. Sie liegen zusammen,
 * damit Tabelle und Karte garantiert dasselbe zeigen.
 */

/* ---------------------------------------------------------------- Sterne */

/**
 * Fuenf Sterne, halbe Schritte. Ohne Note bleiben alle leer, dazu steht
 * daneben, dass noch nicht bewertet wurde. Ein leerer Sternebalken ist
 * ehrlicher als gar keiner: er zeigt, dass die Bewertung vorgesehen ist.
 */
export const Sterne = ({ note }: { note: number | null }) => {
  /* Halbe Schritte aus der angezeigten Note (`sterne`): gleiche angezeigte Note, gleiche Sterne (Regel 7, VG3). */
  const voll = note === null ? 0 : sterne(note);
  return (
  <span className="inline-flex items-center gap-[2px]" aria-hidden data-sterne={voll}>
    {[0, 1, 2, 3, 4].map((i) => {
      const anteil = Math.min(1, Math.max(0, voll - i));
      return (
        <span key={i} className="fm-stern-platz">
          {/* SEO106 K3: Stern als CSS-Maske (.fm-stern in index.css) statt <svg>, gleiche Form und Farbe, im Markup nur ein leeres span.
              K3b: Lage, Größe und Farbe als Bauteil-Klassen (.fm-stern-platz: relative inline-block h-4 w-4; .fm-stern-leer: absolute
              inset-0 h-4 w-4 text-muted-foreground/35; .fm-stern-gelb: block h-4 w-4 text-warning). */}
          <span className="fm-stern fm-stern-leer" />
          {anteil > 0 && (
            <span
              className="absolute inset-0 overflow-hidden"
              style={{ width: `${anteil * 100}%` }}
            >
              <span className="fm-stern fm-stern-voll fm-stern-gelb" />
            </span>
          )}
        </span>
      );
    })}
  </span>
  );
};

/** Note als Wort, Zahl und Sterne. Der Block steht in Tabelle und Karte gleich. */
export const NotenBlock = ({
  note,
  stand,
  mittig = false,
  klein = false,
}: {
  note: number | null;
  stand?: string;
  mittig?: boolean;
  /** Eine Zeile unter dem Namen: Wort, Zahl, Sterne (Kasten der Nummer 1). */
  klein?: boolean;
}) =>
  klein ? (
    <p className="mt-0.5 flex flex-wrap items-center gap-x-2 text-[14px] font-semibold text-foreground">
      <span>
        {noteWort(note)}
        {note !== null && <span className="font-normal text-muted-foreground"> ({noteZahl(note)})</span>}
      </span>
      <Sterne note={note} />
    </p>
  ) : (
  <div className={mittig ? "text-center" : ""}>
    <p className="text-[15px] font-bold text-foreground">
      {noteWort(note)}
      {note !== null && (
        <span className="font-medium text-muted-foreground"> ({noteZahl(note)})</span>
      )}
    </p>
    <div className={`mt-1 flex ${mittig ? "justify-center" : ""}`}>
      <Sterne note={note} />
    </div>
    {stand && note !== null && <p className="mt-1 text-[12px] text-muted-foreground">{stand}</p>}
  </div>
  );

/* ------------------------------------------------------- Name und Reiter */

/**
 * Anbietername wie bei Finanzfluss: mit Partnerlink blau unterstrichen mit Stern, ohne Link
 * schlichter Text (Elias CV17F: „blaue Namen“).
 */
export const AnbieterName = ({ spalte, className = "" }: { spalte: VergleichsSpalte; className?: string }) =>
  spalte.link ? (
    <Link
      to={spalte.link}
      rel="sponsored nofollow"
      className={`text-primary underline underline-offset-2 hover:text-primary-hover ${className}`}
    >
      <span className="font-semibold">{spalte.anbieter}</span> {spalte.produkt}*
    </Link>
  ) : (
    <span className={`text-foreground ${className}`}>
      <span className="font-semibold">{spalte.anbieter}</span> {spalte.produkt}
    </span>
  );

/**
 * Eine Auszeichnung steht als farbiger Text neben dem Platz, keine runde Pille (Finanzfluss: „Beste
 * Krypto-Börse“ im Reiter). Blau für die Nummer 1, dunkles Gelb für eine Auszeichnung aus den Daten (flatex
 * „Meiste Halal-Anlagen“; Elias A11: „Der Ton ist gut, dass es so blass ist, aber … in diesem Gelb“).
 */
export const auszeichnungFarbe: Record<string, string> = {
  empfehlung: "text-primary",
  bonus: "text-[#7A5A00] dark:text-[#F3CE62]",
  hinweis: "text-accent",
  platz: "text-foreground",
};

/** Leichte Tönung der ganzen Spalte oder Karte mit Auszeichnung, wie die Spalten bei Finanzfluss; die Auszeichnung blass gelb. */
export const auszeichnungGrund: Record<string, string> = {
  empfehlung: "bg-primary/[0.05]",
  bonus: "bg-[#FFF8D6] dark:bg-[#2A230C]",
  hinweis: "",
  platz: "",
};

/** Hat die Spalte eine Auszeichnung, die als Text im Reiter steht? „Platz n“ zählt nicht, die Zahl sagt es. */
export const auszeichnungVon = (spalte: VergleichsSpalte) =>
  spalte.etikett && spalte.etikett.ton !== "platz" && !spalte.abgeraten ? spalte.etikett : null;

/**
 * Kredit ab Start, sichtbar an Karte und Spalte statt nur in den Produktdetails (Elias SEO74: „Wir müssen uns
 * Flatex nochmal deutlicher angucken“). Ein Satz mit Handlung, volle Textfarbe, kein Kleingedrucktes.
 */
export const KreditHinweis = ({ text, mittig = false }: { text?: string; mittig?: boolean }) =>
  text ? (
    <p className={`flex items-start gap-1.5 text-[13px] leading-snug text-foreground ${mittig ? "justify-center text-center" : ""}`}>
      <TriangleAlert className="mt-px h-4 w-4 shrink-0 text-warning" aria-hidden />
      <span>
        <span className="font-semibold">Achtung:</span> {text}
      </span>
    </p>
  ) : null;

/* --------------------------------------------------------------- Etikett */

const etikettTon: Record<string, string> = {
  empfehlung: "bg-primary/10 text-primary",
  bonus: "bg-success/10 text-success",
  hinweis: "bg-accent/10 text-accent",
  platz: "border border-border bg-card text-foreground",
};

/**
 * Der Streifen ueber einer Spalte oder Karte. Ohne Inhalt bleibt der Platz
 * sichtbar frei, damit erkennbar ist, wo spaeter Empfehlung oder Bonus steht.
 */
export const SpaltenEtikett = ({
  etikett,
  rang,
}: {
  etikett: VergleichsSpalte["etikett"];
  rang: number;
}) => (
  <div className="flex items-center gap-2 border-b border-border px-2 py-1.5">
    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded bg-surface text-[11px] font-bold text-muted-foreground">
      {rang}
    </span>
    {etikett ? (
      <span
        className={`truncate rounded-full px-2 py-0.5 text-[11px] font-semibold ${etikettTon[etikett.ton]}`}
      >
        {etikett.text}
      </span>
    ) : (
      <span className="h-[19px]" aria-hidden />
    )}
  </div>
);

/* ------------------------------------------------------------- Bonusschild */

/**
 * Schild unter dem Knopf, wie bei Finanzfluss: "200 € Bonus". Steht nur da, wenn
 * in `deals.ts` ein Betrag mit Quelle beim Anbieter und laufender Frist steht.
 * Der Bonus ändert nie die Reihenfolge, auch Finanzfluss wertet ihn nicht.
 */
export const BonusSchild = ({ anbieterId, className = "" }: { anbieterId: string; className?: string }) => {
  const deal = dealFuer(anbieterId);
  if (!deal) return null;
  return (
    <p
      className={`mx-auto w-fit rounded-b-md border border-t-0 border-success bg-success/10 px-2.5 py-1 text-center text-[14px] font-semibold text-success ${className}`}
      title={`${deal.bedingungen}${deal.gueltigBis ? ` Gültig bis ${deal.gueltigBis.split("-").reverse().join(".")}.` : ""}`}
    >
      {schildText(deal)}
    </p>
  );
};

/* ----------------------------------------------------------- Angebotsknopf */

export const AngebotsKnopf = ({
  link,
  breit = false,
  abgeraten = false,
  klein = false,
  inTabelle = false,
  normal = null,
}: {
  link?: string;
  /**
   * Anbieter ohne Partnerlink auf Platz 1 oder 2 (Regel 20, 07.12.2026): normaler Link auf seine Seite, „Zu {Name}“, ohne Stern, ohne „Werbung“.
   * Gilt nur, wenn `link` fehlt.
   */
  normal?: NormalerLink | null;
  breit?: boolean;
  /** Tabelle am Laptop: der Knopf ist überall gleich groß, der Risikohinweis von flatex steht in Zellgröße (13 px) klein darunter. */
  inTabelle?: boolean;
  /** Karte am Handy: so hoch wie der Knopf beim Sieger, damit Platz 1 der stärkste bleibt. */
  klein?: boolean;
  /** Anbieter, von dem wir abraten. Nie ein Partnerlink, und der Grund steht dabei. */
  abgeraten?: boolean;
}) => {
  /* Aktiv und deaktiviert haben dieselben Masse, damit die Zeile in beiden
     Zustaenden gleich hoch ist und der Text mittig steht. Kein z-index:
     der Knopf bleibt in seiner Zelle und laeuft beim Scrollen unter der
     klebenden Kopfzeile durch, statt sie zu uebermalen. */
  /* SEO106 K3b: .fm-knopf (index.css) trägt den festen Teil: flex w-full shrink-0 items-center justify-center text-center.
     Größe, Abstand und Schrift bleiben Utilities, weil die Varianten darunter sie überschreiben; rounded-lg bleibt für die Druckfassung. */
  const basis = `fm-knopf ${klein ? "min-h-[44px] text-[15px]" : "min-h-[52px] text-[14px]"} rounded-lg px-3 font-bold leading-tight`;
  /* Ohne Partnerlink wie bei Finanzfluss: derselbe Knopf, blass und nicht klickbar,
     mit dem Hinweis, dass man das Angebot beim Anbieter selbst abschließt. */
  if (!link && !abgeraten && normal) {
    return (
      <a
        href={normal.href}
        target="_blank"
        rel="nofollow noopener"
        className={`${basis} bg-primary text-primary-foreground transition-colors hover:bg-primary-hover`}
      >
        Zu {normal.name}
      </a>
    );
  }
  if (!link && !abgeraten) {
    return (
      <button
        type="button"
        disabled
        className={`${basis} cursor-not-allowed bg-primary px-2 text-[12px] font-normal leading-[14px] text-primary-foreground opacity-40`}
      >
        Beim Anbieter direkt abschließbar
      </button>
    );
  }
  if (!link) {
    return (
      <div className="w-full">
        <button
          type="button"
          disabled
          className={`${basis} cursor-not-allowed border border-border bg-muted text-muted-foreground`}
        >
          Zum Angebot
        </button>
        <p className="mt-1 text-center text-[11px] text-destructive">kein Link, wir empfehlen das nicht</p>
      </div>
    );
  }
  const knopf = (
    <Link
      to={link}
      rel="sponsored nofollow"
      className={`${basis} bg-primary text-primary-foreground transition-colors hover:bg-primary-hover`}
    >
      Zum Angebot*
    </Link>
  );
  /* flatex (financeAds, 30.11.2026): an jedem Knopf der Risikohinweis, deutlich sichtbar und in der Schriftgröße des Textes. In der Tabelle
     (Elias VG21-03, 02.12.2026: „dass es dieses Zum Angebot nicht so fett ist“) in Zellgröße, damit der Knopf nicht größer wirkt als die anderen. */
  if (istFlatexLink(link)) {
    return (
      <div className="w-full">
        {knopf}
        <p className={`mt-1.5 text-center leading-snug text-foreground ${inTabelle ? "text-[13px]" : klein ? "text-[15px]" : "text-[14px]"}`} data-flatex-risiko>
          {FLATEX_RISIKO}
        </p>
      </div>
    );
  }
  return knopf;
};

/* ------------------------------------------------------------------ Werte */

const ampelFarbe: Record<CheckStatus, string> = {
  unbekannt: "bg-muted-foreground/40",
  gut: "bg-success",
  teils: "bg-warning",
  schlecht: "bg-destructive",
};

/** Fußnote eines Partners unter einem Wert: lesbar (12 px, Textfarbe), nie als graue Kleinschrift. */
export const FussnoteZeile = ({ text }: { text: string }) => (
  <span className="mt-0.5 block text-[12px] font-normal leading-snug text-foreground" data-partner-fussnote>
    {text}
  </span>
);

/**
 * Eine Zelle. Kennt Freitext, Ampel und Haken und zeigt nur den Wert: Leser sehen das Ergebnis,
 * die Recherche bleibt im Hintergrund (Elias, 14.09.2026). Der Satz zur Zins-Ampel und die Quellen
 * stehen erst beim aufgeklappten Angebot (`AngebotsEinzelheiten`, Elias, 07.10.2026). Nur die
 * Startseite je Partner zeigt mit `mitQuelle` Quelle und Stand unter dem Wert.
 */
export const ZellInhalt = ({
  wert,
  art,
  mitQuelle = false,
  teilsText = "abschaltbar",
  zusatz,
  haken = false,
}: {
  wert?: Zellwert;
  art: string;
  mitQuelle?: boolean;
  teilsText?: string;
  /** Pflichtfußnote des Partners direkt unter dem Wert (flatex, `src/data/flatexHinweise.ts`), 12 px, in Textfarbe. */
  zusatz?: string;
  /** Wert als Liste mit grünen Haken zeigen (Zeile mit `haken`). */
  haken?: boolean;
}) => {
  if (haken && wert?.text && wert.text.includes(", ")) {
    return (
      <ul className="inline-flex flex-wrap justify-center gap-x-3 gap-y-2" aria-label={wert.text}>
        {wert.text.split(", ").map((t) => (
          <li key={t} className="flex flex-col items-center gap-0.5 text-[12px] leading-[16px] text-foreground">
            <span className="flex h-4 w-4 items-center justify-center rounded-full bg-success/15" aria-hidden>
              <Check className="h-3 w-3 text-success" strokeWidth={3} />
            </span>
            {t}
          </li>
        ))}
      </ul>
    );
  }

  if (art === "ampel") {
    const status = wert?.status ?? "unbekannt";
    return (
      <span className="inline-flex items-center gap-2">
        <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${ampelFarbe[status]}`} aria-hidden />
        <span className={status === "unbekannt" ? "text-muted-foreground" : "text-foreground"}>
          {status === "unbekannt" ? (wert?.text || KEINE_ANGABE) : status === "gut" ? "ja" : status === "schlecht" ? "nein" : teilsText}
        </span>
      </span>
    );
  }

  if (art === "janein") {
    const j = wert?.jaNein;
    if (j === true) return <Check className="mx-auto h-5 w-5 text-success" aria-label="ja" />;
    if (j === false) return <X className="mx-auto h-5 w-5 text-destructive" aria-label="nein" />;
    return (
      <Minus className="mx-auto h-5 w-5 text-muted-foreground/50" aria-label="ohne Angabe" />
    );
  }

  /* LG3d (Elias 22.12.2026: „bei sowas wie Sukuk lieber einen kleinen grünen Haken machen … dass es auch bisschen visuell ansprechend ist“):
     Ein einzelnes belegtes Papier („1 von 1“ oder in der Länder-Anzeige „✓“) zeigt einen grünen Haken statt Text. */
  if (wert?.text && istHaken(wert.text)) {
    return <Check className="h-5 w-5 text-success" aria-label="ja, kaufbar" />;
  }

  if (mitQuelle && wert?.text && wert.quelle?.anzeige) {
    const beleg = `Quelle: ${quellenText(wert.quelle)}`;
    return (
      <span className="inline-flex flex-col gap-0.5">
        <span className="text-foreground">{wert.text}</span>
        {zusatz && <FussnoteZeile text={zusatz} />}
        {wert.quelle.url ? (
          <a
            href={wert.quelle.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[11px] font-normal leading-[14px] text-muted-foreground underline underline-offset-2 hover:text-primary"
          >
            {beleg}
          </a>
        ) : (
          <span className="text-[11px] font-normal leading-[14px] text-muted-foreground">{beleg}</span>
        )}
      </span>
    );
  }

  return wert?.text ? (
    zusatz ? (
      <span className="block">
        <span className="text-foreground">{wert.kurz ?? wert.text}</span>
        <FussnoteZeile text={zusatz} />
      </span>
    ) : (
      <span className="text-foreground">{wert.kurz ?? wert.text}</span>
    )
  ) : (
    <span className="text-muted-foreground" aria-label="ohne Angabe">{KEINE_ANGABE}</span>
  );
};

/* ------------------------------------------------- Aufgeklapptes Angebot */

/** Kennung des Hinweisblocks im aufgeklappten Angebot. */
const hinweisId = (spaltenId: string) => `hinweis-${spaltenId}`;

/** Der markierte Block mit den Hinweisen. Mit `markieren` scrollt er ins Bild und trägt kurz einen kräftigen Rahmen. Das Zeichen „!“ steht nur hier, nicht im Hauptvergleich (Elias, 12.10.2026 nachts: vorn wirkt es abstoßend). */
const HinweisBlock = ({
  spalte,
  zeilen,
  markieren,
}: {
  spalte: VergleichsSpalte;
  zeilen: VergleichsZeile[];
  markieren: boolean;
}) => {
  const liste = hinweiseAmAngebot(spalte, zeilen);
  const ref = useRef<HTMLDivElement>(null);
  const [hell, setHell] = useState(markieren);
  useEffect(() => {
    if (!markieren) return;
    const kurz = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    const scroll = window.setTimeout(
      () => ref.current?.scrollIntoView({ block: "center", behavior: kurz ? "auto" : "smooth" }),
      60,
    );
    const aus = window.setTimeout(() => setHell(false), 2600);
    return () => {
      window.clearTimeout(scroll);
      window.clearTimeout(aus);
    };
  }, [markieren]);
  if (liste.length === 0) return null;
  return (
    <div id={hinweisId(spalte.id)} ref={ref} tabIndex={-1} className="scroll-mt-24 space-y-2 outline-none">
      {liste.map((h) => {
        /* Der Unterschied zwischen den Produkten eines Hauses ist keine Ausnahme: ein schlichter Satz ohne Zeichen und Rahmen (Elias, 13.10.2026). */
        if (!hatZeichen(h))
          return (
            <p key={h.art} className="text-[14px] leading-[21px] text-foreground lg:text-[15px] lg:leading-[23px]">
              <span className="font-semibold">{h.titel}:</span> {h.text}
            </p>
          );
        /* Ein Tarif ist ein Vorteil: freundliches Fragezeichen, seit VG23-02 in Blau (war Violett; Gold wäre neben dem Gelb der Warnung nicht zu unterscheiden). Gelb mit „!“ bleibt für Warnungen. */
        const vorteil = istVorteil(h);
        const ton = vorteil
          ? hell
            ? "border-primary bg-primary/10"
            : "border-primary/40 bg-primary/5"
          : hell
            ? "border-amber-500 bg-amber-100 dark:bg-amber-950/50"
            : "border-amber-500/60 bg-amber-50 dark:bg-amber-950/30";
        return (
          <p
            key={h.art}
            role="note"
            className={`rounded-md border-2 px-3 py-2 text-[14px] leading-[21px] text-foreground transition-colors duration-700 motion-reduce:transition-none lg:text-[15px] lg:leading-[23px] ${ton}`}
          >
            <span
              className={`mr-1.5 inline-flex h-[18px] w-[18px] items-center justify-center rounded-full align-text-bottom text-[12px] font-bold leading-none text-white dark:text-[#0B0D12] ${vorteil ? "bg-primary dark:bg-[hsl(var(--primary-text))]" : "bg-amber-500"}`}
              aria-hidden
            >
              {vorteil ? "?" : "!"}
            </span>
            <span className="font-semibold">{h.titel}:</span> {h.text}
          </p>
        );
      })}
    </div>
  );
};

/** Der Satz zur Zins-Ampel: was der Besucher tun oder lassen muss. Die Ausnahmen stehen im markierten Hinweis. */
export const ZinsSatz = ({
  spalte,
  zeilen,
  markieren = false,
}: {
  spalte: VergleichsSpalte;
  zeilen: VergleichsZeile[];
  markieren?: boolean;
}) => {
  const { zins } = einzelheiten(spalte, zeilen);
  const hinweise = hinweiseAmAngebot(spalte, zeilen);
  const zinsAlsHinweis = hinweise.some((h) => h.art === "zins");
  if (!zins && hinweise.length === 0) return null;
  return (
    <>
      {/* Die Warnung zuerst (Elias PH3-02: „bei mehr Informationen das allererste“), danach der Satz zur Ampel. */}
      <HinweisBlock spalte={spalte} zeilen={zeilen} markieren={markieren} />
      {zins && !zinsAlsHinweis && (
        <p className="text-[14px] leading-[21px] text-foreground lg:text-[15px] lg:leading-[23px]">
          <span className="font-semibold">{zins.label}:</span> {zins.satz}
        </p>
      )}
    </>
  );
};

/** Quelle und Stand je Wert, klein und am Ende. */
export const QuellenListe = ({ spalte, zeilen }: { spalte: VergleichsSpalte; zeilen: VergleichsZeile[] }) => {
  const { quellen } = einzelheiten(spalte, zeilen);
  if (quellen.length === 0) return null;
  return (
    <div className="text-[12px] leading-[17px] text-muted-foreground">
      <p className="font-semibold">Quellen</p>
      <ul className="mt-0.5">
        {quellen.map((q) => (
          <li key={q.key}>
            {q.label}:{" "}
            {q.quelle.url ? (
              <a
                href={q.quelle.url}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-2 hover:text-primary"
              >
                {quellenText(q.quelle)}
              </a>
            ) : (
              quellenText(q.quelle)
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};

/**
 * Was hinter „Produktdetails“ steht: der Satz zur Zins-Ampel, die übrigen Werte, am Ende die Quellen.
 * `ohne` nimmt Zeilen heraus, die schon darüber stehen.
 */
export const ProduktDetails = ({
  spalte,
  zeilen,
  ohne = [],
  markieren = false,
}: {
  spalte: VergleichsSpalte;
  zeilen: VergleichsZeile[];
  ohne?: string[];
  markieren?: boolean;
}) => {
  const rest = zeilen.filter((z) => !z.imRaster && !z.key.startsWith("__") && !ohne.includes(z.key));
  return (
    <div className="border-t border-border pt-3 text-left">
      <div className="space-y-3 empty:hidden">
        <ZinsSatz spalte={spalte} zeilen={zeilen} markieren={markieren} />
      </div>
      <KostenGenau spalte={spalte} zeilen={zeilen} />
      <dl className="mt-1">
        {rest.map((z) => (
          <div
            key={z.key}
            className="flex flex-wrap items-center justify-between gap-2 border-b border-border py-2 text-[14px] last:border-b-0"
          >
            <dt className="text-muted-foreground">
              {z.label}
              <HinweisPunkt text={z.hinweis} />
            </dt>
            <dd className="text-right">
              <ZellInhalt wert={spalte.werte[z.key]} art={z.art} teilsText={z.teilsText} haken={z.haken} zusatz={flatexWertHinweis(spalte.id, z.key)} />
            </dd>
          </div>
        ))}
      </dl>
      <WechselUnterlagen spalte={spalte} />
      <div className="mt-1 border-t border-border pt-3 empty:hidden">
        <QuellenListe spalte={spalte} zeilen={zeilen} />
      </div>
    </div>
  );
};

/**
 * Links für den Wechsel, die bisher nur auf der Video-Seite standen (PH1-04, Elias 15.11.2026): flatex mit dem
 * Antrag für den Depotübertrag und dem fertigen Verzicht auf den Kreditrahmen, Smartbroker+ mit dem Depotübertrag.
 * Daten und Belege in `src/data/wechselUnterlagen.ts`. Bei allen anderen Anbietern steht hier nichts.
 */
export const WechselUnterlagen = ({ spalte }: { spalte: VergleichsSpalte }) => {
  const [mailOffen, setMailOffen] = useState(false);
  const [kopiert, setKopiert] = useState(false);
  const daten = WECHSEL_UNTERLAGEN[spalte.id];
  if (!daten) return null;
  const kopieren = async () => {
    try {
      await navigator.clipboard.writeText(`${FLATEX_VERZICHT.betreff}\n\n${FLATEX_VERZICHT.text}`);
      setKopiert(true);
      ereignis("kredit_mail_kopiert", { anbieter: daten.kurzname, wo: "vergleich" });
    } catch {
      setKopiert(false);
    }
  };
  return (
    <div className="mt-1 border-t border-border pt-3 text-[14px]">
      <p className="font-semibold text-foreground">Wechsel und Unterlagen</p>
      <dl className="mt-1">
        {daten.links.map((l) => (
          <div key={l.url} className="flex flex-wrap items-center justify-between gap-2 border-b border-border py-2">
            <dt className="text-muted-foreground">{l.titel}</dt>
            <dd className="text-right">
              <a
                href={l.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => ereignis("wechsel_klick", { anbieter: daten.kurzname, wo: "vergleich" })}
                className="font-semibold text-primary underline-offset-4 hover:underline"
              >
                {l.text}
              </a>
            </dd>
          </div>
        ))}
        {daten.kreditVerzicht && (
          <div className="border-b border-border py-2 last:border-b-0">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <dt className="text-muted-foreground">Kein Kreditrahmen</dt>
              <dd className="text-right">
                <button
                  type="button"
                  onClick={() => setMailOffen((o) => !o)}
                  aria-expanded={mailOffen}
                  aria-controls={`verzicht-${spalte.id}`}
                  className="font-semibold text-primary underline-offset-4 hover:underline"
                >
                  Verzicht, fertig zum Kopieren
                </button>
              </dd>
            </div>
            {mailOffen && (
              <div
                id={`verzicht-${spalte.id}`}
                className="mt-2 rounded-[6px] border border-border bg-accent/50 p-3 text-[14px] leading-relaxed text-foreground"
              >
                <p className="font-semibold">Betreff: {FLATEX_VERZICHT.betreff}</p>
                <p className="mt-2 whitespace-pre-line">{FLATEX_VERZICHT.text}</p>
                <button
                  type="button"
                  onClick={() => void kopieren()}
                  className="mt-3 inline-flex min-h-[44px] items-center gap-2 rounded-[6px] bg-primary px-4 text-[15px] font-bold text-primary-foreground hover:bg-primary-hover"
                >
                  <Copy className="h-4 w-4" aria-hidden /> {kopiert ? "Kopiert" : "Text kopieren"}
                </button>
                <p className="mt-2">Einfügen {FLATEX_VERZICHT.weg.replace(/^In/, "in")}.</p>
              </div>
            )}
          </div>
        )}
      </dl>
    </div>
  );
};

/** Der ganze Kostensatz zu jeder Zelle, die vorn nur die Kurzform zeigt (`kostenKurz.ts`). */
export const KostenGenau = ({ spalte, zeilen }: { spalte: VergleichsSpalte; zeilen: VergleichsZeile[] }) => {
  const liste = zeilen.filter((z) => spalte.werte[z.key]?.kurz && spalte.werte[z.key]?.text);
  if (liste.length === 0) return null;
  return (
    <dl className="mt-1">
      {liste.map((z) => (
        <div key={z.key} className="border-b border-border py-2 text-[14px]">
          <dt className="text-muted-foreground">{z.label}, genau</dt>
          <dd className="mt-0.5 text-foreground">{spalte.werte[z.key].text}</dd>
        </div>
      ))}
    </dl>
  );
};

/** Kleines i mit Erklaerung. Reine Beschriftung, deshalb kein Markenblau. */
export const HinweisPunkt = ({ text }: { text?: string }) =>
  text ? (
    <span title={text} className="inline-flex align-middle">
      <Info className="ml-1 h-3.5 w-3.5 text-muted-foreground/70" aria-label={text} />
    </span>
  ) : null;
