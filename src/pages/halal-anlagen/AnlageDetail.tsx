import { useEffect } from "react";
import { Link, Navigate, useLocation, useParams } from "react-router-dom";
import Aufruf from "@/components/Aufruf";
import { ChevronRight, ExternalLink } from "lucide-react";
import Seo, { anlageJsonLd, faqJsonLd } from "@/components/Seo";
import AbschnittsNavigation, { type Abschnitt } from "@/components/anlage/AbschnittsNavigation";
import AnlageKurschart from "@/components/anlage/AnlageKurschart";
import AnlageRenditerechner from "@/components/anlage/AnlageRenditerechner";
import FaktenRaster from "@/components/anlage/FaktenRaster";
import KaufTabelle from "@/components/anlage/KaufTabelle";
import KopierWert from "@/components/anlage/KopierWert";
import MonetarisierungsPlatz from "@/components/anlage/MonetarisierungsPlatz";
import VerfuegbarBei from "@/components/anlage/VerfuegbarBei";
import { AufteilungsBalken } from "@/components/anlage/Zusammensetzung";
import Wertentwicklung from "@/components/anlage/Wertentwicklung";
import { AUTOR_KASTEN, AutorName, datumLang } from "@/components/vergleich/AutorZeile";
import eliasAutor from "@/assets/elias-autor.webp";
import { AnlageLogo } from "@/components/AnlageZeile";
import { anlageBySlug } from "@/data/halalAnlagen";
import { suchname } from "@/data/anlageSuchname";
import {
  ERTRAG_ERKLAERUNG,
  kurzAntwort,
  kaufKurz,
  anlageZusatz,
  faqFuer,
  fragtHalal,
  hatEigenenBeitrag,
  h1Text,
  frageH2,
  seoBeschreibung,
  seoTitel,
  verwandteAnlagen,
  weiterlesenFuer,
} from "@/data/anlageSeo";
import { etfListe } from "@/data/halalEtfListe";
import { ANLAGEN_KAUFBAR } from "@/data/anlagenKaufbar";
import { kaufTabelleFuer } from "@/data/anlageKaufTabelle";
import { kennungFuer } from "@/data/anlageKennungen";
import { amBestenFuer } from "@/data/anlageAmBestenFuer";
import { zusammensetzungFuer } from "@/data/zusammensetzung";
import { regionFuer } from "@/data/anlageRegion";
import { NACHWEIS } from "@/data/anlagenNachweis";
import { kursFuerAnlage, kursQuelle, kursStand } from "@/lib/kurse";
import { beitragName } from "@/data/wissenBeitraege";
import StartAnker from "@/components/StartAnker";
import { faqTeile } from "@/lib/faqText";

const erklaerung: Record<string, string> = ERTRAG_ERKLAERUNG;

const abschnitte: Abschnitt[] = [
  { id: "kurs", label: "Kurs" },
  { id: "halal", label: "Halal" },
  // SEO92: Kaufen steht gleich nach Halal (Plan 3.3 Punkt 2: erster Aufruf im oberen Drittel, Knopf ist der Star), nicht mehr ganz unten.
  { id: "kaufen", label: "Kaufen" },
  { id: "basisinfos", label: "Basisinfos" },
  { id: "zusammensetzung", label: "Zusammensetzung" },
];

/** Eine Zeile nur, wenn ein Wert vorliegt. Krypto hat keine Fondsgröße und
 *  keine Bauart, dort bleibt die Zeile weg statt einen Strich zu zeigen. */
const Zeile = ({
  label,
  wert,
  klammer,
}: {
  label: string;
  wert?: string;
  klammer?: string;
}) => {
  if (!wert) return null;
  return (
    <div className="flex flex-col gap-1 border-t border-border py-3 sm:flex-row sm:justify-between sm:gap-6">
      <span className="text-[15px] text-muted-foreground">{label}</span>
      <span className="text-[15px] text-foreground sm:text-right">
        {wert}
        {klammer && <span className="block text-[13px] text-muted-foreground">({klammer})</span>}
      </span>
    </div>
  );
};

const AnlageDetail = () => {
  const { slug } = useParams();
  const { hash } = useLocation();
  const anlage = anlageBySlug(slug ?? "");

  /* "Wo kaufen" in der Datenbank springt mit #kaufen direkt in den Abschnitt.
     Sofort statt weich: die Seite ist lang, und der Kurschart darüber lädt nach,
     deshalb wird der Sprung einmal nachgezogen. */
  useEffect(() => {
    if (!hash) return;
    const springe = () => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: "instant" });
    springe();
    const nachzug = window.setTimeout(springe, 600);
    return () => window.clearTimeout(nachzug);
  }, [hash, slug]);

  if (!anlage) return <Navigate to="/halal-anlagen" replace />;

  const kurs = kursFuerAnlage(anlage);
  const zus = anlage.isin ? zusammensetzungFuer(anlage.isin) : undefined;
  const region = anlage.isin ? regionFuer(anlage.isin) : undefined;
  const istKrypto = anlage.kategorie === "krypto";
  // Fonds auf einem MSCI-Islamic-Index: Nachweis oder zweiter Beleg ist die MSCI-Methodik.
  const msciIndex = [anlage.zertifikatLink, anlage.zweiterBeleg?.url].some((u) =>
    u?.includes("msci.com/index/methodology"),
  );
  const kaufbar = anlage.isin ? ANLAGEN_KAUFBAR[anlage.isin] : undefined;
  const kennung = kennungFuer(anlage.isin);
  const kaufDaten = kaufbar ? kaufTabelleFuer(anlage, kaufbar) : undefined;
  const bestFuer = amBestenFuer(anlage);
  const zusatz = anlageZusatz(anlage);
  const kaufSatz = kaufKurz(anlage);
  const hatZusammensetzung =
    !!zus && ((zus.positionen?.length ?? 0) > 0 || (zus.laender?.length ?? 0) > 0 || (zus.branchen?.length ?? 0) > 0);

  /* Nur Fakten, die es bei dieser Anlageart wirklich gibt. Ein ETC auf Gold
     hat keine Ertragsverwendung im Sinne einer Ausschüttung, das Feld trägt
     dort trotzdem einen sinnvollen Wert aus den Stammdaten. Eine Münze hat
     weder Fondsgröße noch Domizil, dort fällt der Eintrag weg. */
  const fakten = [
    { label: "Kosten pro Jahr", wert: anlage.kostenLabel },
    { label: istKrypto ? "Kürzel" : "Fondsgröße", wert: istKrypto ? anlage.kuerzel : anlage.groesse },
    { label: "Ertragsverwendung", wert: anlage.ertragDetail },
    { label: "Bauart", wert: anlage.replikation },
    { label: "Domizil", wert: anlage.domizil },
    { label: "Auflage", wert: anlage.auflage },
  ].filter((f): f is { label: string; wert: string } => !!f.wert);

  const faq = faqFuer(anlage);
  const verwandt = verwandteAnlagen(anlage);
  const weiter = weiterlesenFuer(anlage);

  /* L34-03 (Elias 28.12.2026: „statt der Anlage … pro Anlage nochmal einen Blog“): Im Kopf steht wieder nur die belegte Antwort wie in der
     von ihm freigegebenen Seite (SEO93, 01.12.2026). Die beiden später dazugekommenen Absätze (SEO117 Runde 6 und 8) stehen wortgleich
     weiter unten bei „Wo du sie kaufen kannst“ und „Basisinfos“, damit zuerst die Anlage selbst kommt. */
  /* SEO117 Runde 6: Wörter, mit denen Leser suchen, als Satz aus den Daten (anlageZusatz in anlageSeo.ts). */
  const zusatzAbsatz = zusatz && (
    <p className="mt-3 max-w-2xl text-[16px] leading-[1.5] text-foreground" data-testid="anlage-zusatz">
      {zusatz.satz}
      {zusatz.geschwister.map((g, i) => (
        <span key={g.slug}>
          {i === 0 ? " " : i === zusatz.geschwister.length - 1 ? " und " : ", "}
          {g.slug === anlage.slug ? (
            suchname(g)
          ) : (
            <Link to={`/halal-anlagen/${g.slug}`} className="font-semibold text-primary hover:underline">
              {suchname(g)}
            </Link>
          )}
        </span>
      ))}
      {zusatz.geschwister.length > 0 ? "." : ""}
    </p>
  );
  /* SEO117 Runde 8: wo kaufbar (Zahl aus anlagenKaufbar.ts), Sparplan mit Beleg, Platz 1 des passenden Vergleichs (kaufKurz).
     Ohne Abschnitt „Kaufen“ (keine Kaufdaten, etwa Krypto) steht der Satz bei den Basisinfos. */
  const kaufAbsatz = kaufSatz && (
    <p className="mt-3 max-w-2xl text-[16px] leading-[1.5] text-foreground" data-testid="anlage-kauf-kurz">
      {faqTeile(kaufSatz).map((t, i) =>
        t.to ? (
          <Link key={i} to={t.to} className="font-semibold text-primary hover:underline">
            {t.text}
          </Link>
        ) : (
          <span key={i}>{t.text}</span>
        ),
      )}
    </p>
  );

  return (
    <main className="bg-background">
      <Seo
        title={seoTitel(anlage)}
        description={seoBeschreibung(anlage)}
        path={`/halal-anlagen/${anlage.slug}`}
        jsonLd={[
          ...anlageJsonLd({
            name: anlage.name,
            beschreibung: istKrypto
              ? `${anlage.name} mit Kursverlauf in Euro und der Sharia-Analyse dazu, die nach eigenen Worten vorläufig und keine Fatwa ist.`
              : `${anlage.name} mit Kursverlauf, ${anlage.kostenLabel} laufenden Kosten pro Jahr und dem Nachweis, den wir zur Shariah-Einordnung gefunden haben.`,
            path: `/halal-anlagen/${anlage.slug}`,
            isin: anlage.isin,
            wkn: kennung?.wkn,
            // SEO92, Plan 3.5: dateModified und Autor im Schema, dasselbe Datum steht sichtbar im Autorenkasten.
            stand: kursStand,
            anbieter: anlage.anbieter,
            zertifizierer: anlage.zertifizierer,
            rolle: NACHWEIS[anlage.slug]?.rolle,
            krypto: istKrypto,
          }),
          faqJsonLd(faq),
        ]}
      />

      {/* 1 — Kopf */}
      <section className="border-b border-border bg-background">
        <div className="container py-8 md:py-12">
          <nav
            aria-label="Brotkrumen"
            className="flex flex-wrap items-center gap-1 text-[13px] text-muted-foreground"
          >
            <Link to="/" className="hover:text-primary">
              <StartAnker />
            </Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden />
            <Link to="/halal-anlagen" className="hover:text-primary">
              Halal-Anlagen
            </Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden />
            <span className="text-foreground">{anlage.name}</span>
          </nav>

          <div className="mt-5 flex items-start gap-3">
            <AnlageLogo a={anlage} gross />
            <div className="min-w-0">
              <h1 className="text-[26px] font-bold leading-[1.15] text-foreground md:text-4xl">
                {h1Text(anlage)}
              </h1>
              <p className="mt-2 flex flex-wrap items-center gap-2 text-[13px]">
                {anlage.ertrag && (
                  <span className="rounded border border-border bg-card px-3 py-1 font-semibold text-foreground">
                    {anlage.ertrag === "thesaurierend" ? "Thesaurierend" : "Ausschüttend"}
                  </span>
                )}
                <span className="rounded border border-border bg-card px-3 py-1 font-semibold text-foreground">
                  {istKrypto ? "Kryptowährung" : anlage.anbieter}
                </span>
                {region && (
                  <span
                    className="rounded border border-border bg-card px-3 py-1 font-semibold text-foreground"
                    title={region.label}
                  >
                    <span aria-hidden>{region.zeichen}</span> {region.label}
                  </span>
                )}
              </p>
            </div>
          </div>

          {/* SEO90: Steht der Name vorn in der H1, stellt die erste H2 die Frage direkt über dem Antwortsatz. */}
          {frageH2(anlage) && (
            <h2 className="mt-6 text-[20px] font-bold leading-[1.2] text-foreground md:text-[24px]">{frageH2(anlage)}</h2>
          )}
          {/* Kurze, belegte Antwort gleich unter der Frage (RN19): was die Anlage ist und der Nachweis aus den Daten, kein eigenes Urteil
              (SEO117 Runde 8: erster Satz mit Art, Anbieter, Kosten und Nachweis, kurzAntwort in anlageSeo.ts). */}
          <p className={`${frageH2(anlage) ? "mt-2" : "mt-4"} max-w-2xl text-[17px] leading-[1.5] text-foreground`} data-testid="anlage-antwort">
            {kurzAntwort(anlage)}
          </p>
          {hatEigenenBeitrag(anlage) && (
            <p className="mt-2 text-[15px]">
              <Link to="/blog/ist-bitcoin-halal" className="font-semibold text-primary hover:underline">
                Die ganze Diskussion: {beitragName("/blog/ist-bitcoin-halal")} ›
              </Link>
            </p>
          )}

          {anlage.isin && (
            <div className="mt-4 flex flex-wrap gap-2">
              <KopierWert label="ISIN" wert={anlage.isin} />
              {/* SEO92, Plan 3.3 Punkt 1: WKN und Kürzel neben der ISIN, nur wo die Daten sie haben (anlageKennungen.ts, Royal Mint: Kürzel aus halalAnlagen.ts). */}
              <KopierWert label="WKN" wert={kennung?.wkn} />
              <KopierWert label={kennung?.xetra ? "Xetra" : "Kürzel"} wert={kennung?.xetra ?? (istKrypto ? undefined : anlage.kuerzel)} />
            </div>
          )}

          {/* SEO93: „Am besten für …“ bei den Kennzahlen, ein Satz nur aus den Daten mit Zahl (anlageAmBestenFuer.ts); ohne tragenden Satz keiner. */}
          {bestFuer && (
            <p className="mt-5 max-w-2xl text-[16px] leading-[1.5] text-foreground" data-testid="am-besten-fuer">
              <strong className="font-semibold">Am besten für {bestFuer.zweck}:</strong> {bestFuer.grund}.
            </p>
          )}

          <div className={bestFuer ? "mt-3" : "mt-5"}>
            <FaktenRaster fakten={fakten} />
          </div>

          {/* Ein Aufruf im Kopf statt drei auf der Seite. Mit Kaufdaten: Logo-Reihe "Verfügbar bei".
              Ohne Kaufdaten (Krypto, noch nicht geprüft) bleibt der bisherige Knopf. */}
          <div className="mt-5 max-w-xl">
            {kaufbar && kaufbar.kaufbar.length > 0 ? (
              <VerfuegbarBei kaufbar={kaufbar} name={suchname(anlage)} />
            ) : (
              <MonetarisierungsPlatz platz="anlage_kopf" anlageName={anlage.name} isin={anlage.isin} />
            )}
          </div>

          {/* Interner Link auf den Blogbeitrag für jeden ETF, der dort verglichen wird (SEO43). */}
          {etfListe.some((e) => e.isin === anlage.isin) && (
            <p className="mt-4 text-[15px]">
              <Link to="/blog/halal-etf" className="font-semibold text-primary hover:underline">
                Im Vergleich mit {etfListe.length - 1} anderen: {beitragName("/blog/halal-etf")} ›
              </Link>
            </p>
          )}

          {/* SEO92, Plan 3.3 Punkt 7 (Guide D46, D47): Autor mit LinkedIn und sichtbares Stand-Datum, derselbe Baustein wie auf den
              Vergleichsseiten. Das Datum ist der Stand der Kursdaten, dieselbe Zahl wie dateModified im Schema. */}
          <div className={`mt-5 inline-flex ${AUTOR_KASTEN}`}>
            <img src={eliasAutor} alt="Elias El-Gendy" width={44} height={44} className="h-11 w-11 rounded-full object-cover" />
            <p className="text-[15px] leading-snug">
              {/* SEO95: wie die Vergleiche (Elias VG19-01): Name verlinkt auf LinkedIn, das Wort „LinkedIn“ steht nicht da. */}
              <AutorName />
              <span className="text-muted-foreground">Aktualisiert am: {datumLang(kursStand)}</span>
            </p>
          </div>
        </div>
      </section>

      <AbschnittsNavigation
        abschnitte={abschnitte.filter(
          (a) => (a.id !== "kaufen" || kaufbar) && (a.id !== "zusammensetzung" || hatZusammensetzung),
        )}
      />

      <div className="container space-y-4 py-6 md:space-y-6 md:py-10">
        {/* 3 — Kurs */}
        <section id="kurs" className="section-card scroll-mt-32">
          <div className="section-inner">
            <h2 className="text-[22px] font-bold text-foreground md:text-[28px]">Kursverlauf</h2>
            <div className="mt-4">
              <AnlageKurschart
                kurs={kurs}
                id={anlage.slug}
                quelle={kursQuelle}
                stand={kursStand}
              />
            </div>
            <div className="mt-6">
              <Wertentwicklung kurs={kurs} stand={kursStand} />
            </div>
            <div className="mt-6">
              <AnlageRenditerechner kurs={kurs} name={anlage.name} />
            </div>
          </div>
        </section>

        {/* 4 — Halal-Einordnung */}
        <section id="halal" className="scroll-mt-32 rounded-lg border border-border bg-card p-6 md:p-10">
          <div className="section-inner">
            <h2 className="text-[22px] font-bold text-foreground md:text-[28px]">
              Halal-Nachweis im Detail
            </h2>

            <dl className="mt-4 grid gap-3 sm:grid-cols-2">
              <div className="rounded-lg bg-card px-4 py-3">
                <dt className="text-[13px] text-muted-foreground">{NACHWEIS[anlage.slug]?.rolle ?? "Geprüft von"}</dt>
                <dd className="mt-0.5 text-[15px] font-semibold text-foreground">
                  {anlage.zertifikatLink ? (
                    <a
                      href={anlage.zertifikatLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-primary underline underline-offset-2"
                    >
                      {anlage.zertifizierer}
                      <ExternalLink className="h-4 w-4" aria-hidden />
                    </a>
                  ) : (
                    anlage.zertifizierer
                  )}
                </dd>
              </div>
              <div className="rounded-lg bg-card px-4 py-3">
                <dt className="text-[13px] text-muted-foreground">Nachweis</dt>
                <dd className="mt-0.5 text-[15px] font-semibold text-foreground">
                  {/* Dieselbe belegte Zeile wie in der Liste, nicht pauschal „liegt vor“ (Halal-Prüfer r2, Fund 9, MC7d13d). */}
                  {NACHWEIS[anlage.slug]?.text ??
                    (anlage.zertifikatLink
                      ? anlage.zertifikatArt === "index"
                        ? "liegt vor, gilt dem Index"
                        : "liegt vor"
                      : "–")}
                </dd>
              </div>
            </dl>

            <div className="mt-4 space-y-3 text-[16px] leading-[26px] text-muted-foreground">
              {anlage.zertifikatHinweis && <p>{anlage.zertifikatHinweis}</p>}
              {anlage.zweiterBeleg && (
                <p>
                  Zweiter Nachweis:{" "}
                  <a
                    href={anlage.zweiterBeleg.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-primary underline underline-offset-2"
                  >
                    {anlage.zweiterBeleg.titel}
                    <ExternalLink className="h-4 w-4" aria-hidden />
                  </a>
                </p>
              )}
              {anlage.zertifikatArt === "index" && (
                <p>
                  Der Nachweis hier bezieht sich auf den Index, den es nachbildet, nicht auf das
                  Produkt selbst.
                </p>
              )}
              {istKrypto ? (
                <>
                  <p>
                    <span className="font-semibold text-foreground">Wie geprüft wird: </span>
                    {/* Halal-Prüfer r5: Zins und Wette nennt die Shariyah-Seite nicht; sie nennt sich selbst
                        „preliminary Sharia research and is by no means a fatwa“. */}
                    Das Shariyah Review Bureau in Bahrain hat sich die Münze angesehen. Nach eigenen
                    Worten ist das eine vorläufige Einschätzung, keine Fatwa.
                  </p>
                  <p>
                    Krypto schwankt deutlich stärker als alles andere in dieser Übersicht. Es gilt
                    als kleine Beimischung, nicht als Grundlage eines Depots.
                  </p>
                </>
              ) : (
                <>
                  {/* Nur wo ein Dokument das Verfahren trägt: die MSCI-Methodik für Fonds auf einem MSCI-Islamic-Index
                      (Abschnitt 2, 2.1, 2.2, 3.1 und Einleitung). Für Gold, Silber, Sukuk und Fonds ohne gefundenen
                      Prüfbericht gibt es keinen solchen Satz (Halal-Prüfer r4, Muss 2, MC7d13e). */}
                  {msciIndex && (
                    <p>
                      <span className="font-semibold text-foreground">Wie geprüft wird: </span>
                      MSCI sortiert für den Index jedes Vierteljahr Firmen aus, die mehr als 5 % ihrer
                      Einnahmen aus Verbotenem wie Alkohol oder Zinsen ziehen oder zu hohe Schulden haben.
                      Diese Regeln hat MSCIs Ausschuss aus Sharia-Gelehrten freigegeben.
                    </p>
                  )}
                  <p>
                    {NACHWEIS[anlage.slug]?.stufe === "aktuell" &&
                      "Solche Zertifikate werden meist jedes Jahr neu erteilt. "}
                    Prüf vor dem Kauf selbst, ob der Nachweis noch aktuell ist.
                  </p>
                </>
              )}
            </div>
          </div>
        </section>

        {/* 5 — Wo kaufen: Anbieter aus der Wertpapiersuche (bauen.py), Kosten und „ohne Zinsen nutzbar“ aus dem Depot-Vergleich, Knopf mit Partnerlink (SEO92, Plan 3.3 Punkt 2) */}
        {kaufbar && (
          <section id="kaufen" className="section-card scroll-mt-32">
            <div className="section-inner">
              <h2 className="text-[22px] font-bold text-foreground md:text-[28px]">
                Wo du sie kaufen kannst
              </h2>
              <p className="mt-2 text-[15px] text-muted-foreground">
                Sieh, bei welchen Depots die Anlage kaufbar ist: geprüft in der Wertpapiersuche oder
                Produktliste des Anbieters.
              </p>
              {kaufAbsatz}
              <div className="mt-4">
                {kaufDaten && <KaufTabelle daten={kaufDaten} />}
              </div>
              <div className="mt-6 rounded-lg border border-border bg-card p-4 md:p-5">
                <p className="text-[17px] font-bold text-foreground">Welches Depot passt zu dir</p>
                <p className="mt-1 text-[15px] text-muted-foreground">
                  Beantworte ein paar Fragen: Du siehst, welches Depot zu dir passt.
                </p>
                <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <Aufruf to="/check?quelle=quiz" className="block sm:inline-block">
                    Passendes Depot finden
                  </Aufruf>
                  <Link to="/vergleich/depot" className="text-[15px] font-semibold text-primary hover:underline">
                    Halal Depot Vergleich
                  </Link>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* 5 — Basisinformationen */}
        <section id="basisinfos" className="section-card scroll-mt-32">
          <div className="section-inner">
            <h2 className="text-[22px] font-bold text-foreground md:text-[28px]">Basisinfos</h2>
            {zusatzAbsatz}
            {!kaufbar && kaufAbsatz}
            <div className="mt-4">
              <Zeile
                label="Kosten pro Jahr"
                wert={anlage.kostenLabel}
                klammer={
                  istKrypto
                    ? "eine Münze hat keine laufenden Kosten, dein Broker nimmt aber Gebühren beim Kauf"
                    : "zieht der Anbieter automatisch vom Fondsvermögen ab"
                }
              />
              <Zeile
                label="Ausgabeaufschlag"
                wert={anlage.ausgabeaufschlag}
                klammer={anlage.ausgabeaufschlagHinweis ?? "einmalige Gebühr beim Kauf"}
              />
              <Zeile
                label="Fondsgröße"
                wert={
                  anlage.groesse && anlage.groesseStand
                    ? `${anlage.groesse}, ${anlage.groesseStand}`
                    : anlage.groesse
                }
                klammer="wie viel Geld insgesamt in dieser Anlage steckt"
              />
              <Zeile
                label="Ertragsverwendung"
                wert={anlage.ertragDetail}
                klammer={anlage.ertrag ? erklaerung[anlage.ertrag] : undefined}
              />
              <Zeile
                label="Bauart"
                wert={anlage.bauart}
                klammer={
                  anlage.bauart === "passiv"
                    ? "bildet eine feste Liste nach, niemand entscheidet mit"
                    : "ein Team sucht die Anlagen selbst aus, das kostet mehr"
                }
              />
              <Zeile
                label="Bauweise"
                wert={anlage.replikation}
                klammer={
                  anlage.replikation?.includes("physisch besichert")
                    ? "das Metall liegt wirklich im Tresor"
                    : anlage.replikation?.includes("physisch")
                      ? "der Fonds kauft die Wertpapiere wirklich"
                      : undefined
                }
              />
              <Zeile
                label="Domizil"
                wert={anlage.domizil}
                klammer="Land, in dem der Fonds rechtlich sitzt"
              />
              <Zeile
                label="Auflagedatum"
                wert={anlage.auflage}
                klammer="seit wann es diese Anlage gibt"
              />
              <Zeile
                label="ISIN"
                wert={anlage.isin}
                klammer="die Nummer, mit der du sie im Depot findest"
              />
              <Zeile
                label="WKN"
                wert={kennung?.wkn}
                klammer="die kürzere Nummer, mit der du sie im Depot findest"
              />
              <Zeile
                label="Xetra-Kürzel"
                wert={kennung?.xetra}
                klammer="damit findest du sie im Xetra-Handel"
              />
              <Zeile
                label="Kürzel"
                wert={istKrypto ? anlage.kuerzel : undefined}
                klammer="damit findest du die Münze bei deinem Anbieter"
              />
            </div>
            {/* SEO92, Plan 3.3 Punkt 4: die beiden Rechner beim Abschnitt Ausschüttung, ein Satz je Link, keine neue Halal-Aussage.
                Beschreibung wie auf den Rechner-Seiten selbst („welchen Anteil deiner Erträge du weitergibst“, „berechne deine Zakat“). */}
            <div className="mt-5 space-y-2 text-[15px] leading-[24px] text-muted-foreground">
              {(anlage.kategorie === "aktien" || anlage.kategorie === "sukuk") && (
                <p>
                  Welchen Teil einer Ausschüttung du weitergibst, rechnest du im{" "}
                  <Link to="/bereinigungsrechner" className="font-semibold text-primary hover:underline">
                    Bereinigungsrechner
                  </Link>{" "}
                  aus.
                </p>
              )}
              <p>
                Die Zakat auf {anlage.name} rechnest du im{" "}
                <Link to="/zakat-rechner" className="font-semibold text-primary hover:underline">
                  Zakat Rechner
                </Link>{" "}
                aus.
              </p>
            </div>
          </div>
        </section>

        {/* 6 — Zusammensetzung: nur mit Werten aus dem Factsheet des Anbieters */}
        {hatZusammensetzung && (
          <section id="zusammensetzung" className="section-card scroll-mt-32">
            <div className="section-inner">
              <h2 className="text-[22px] font-bold text-foreground md:text-[28px]">
                Zusammensetzung
              </h2>
              <div className="mt-4">
                <div className="grid gap-8 lg:grid-cols-2">
                  {zus?.positionen && zus.positionen.length > 0 && (
                    <div className="lg:col-span-2">
                      <AufteilungsBalken
                        titel="Größte Positionen"
                        posten={zus.positionen}
                        stand={zus.stand}
                        quelle={zus.quelle}
                      />
                    </div>
                  )}
                  {zus?.laender && zus.laender.length > 0 && (
                    <AufteilungsBalken
                      titel="Länder"
                      posten={zus.laender}
                      stand={zus.stand}
                      quelle={zus.quelle}
                    />
                  )}
                  {zus?.branchen && zus.branchen.length > 0 && (
                    <AufteilungsBalken
                      titel="Branchen"
                      posten={zus.branchen}
                      stand={zus.stand}
                      quelle={zus.quelle}
                    />
                  )}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Häufige Fragen: aus den Daten der Anlage, gleichlautend im FAQPage-Schema (RN19). */}
        <section id="fragen" className="section-card scroll-mt-32">
          <div className="section-inner">
            <h2 className="text-[22px] font-bold text-foreground md:text-[28px]">Häufige Fragen</h2>
            <dl className="mt-4 space-y-4">
              {faq.map((f) => (
                <div key={f.q} className="border-t border-border pt-4">
                  <dt className="text-[17px] font-semibold text-foreground">{f.q}</dt>
                  <dd className="mt-1 text-[16px] leading-[26px] text-muted-foreground">{f.a}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Verwandte Anlagen und der Weg weiter zu Vergleich und Beiträgen (RN19). */}
        <section id="verwandt" className="section-card scroll-mt-32">
          <div className="section-inner">
            <h2 className="text-[22px] font-bold text-foreground md:text-[28px]">Ähnliche Anlagen</h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {verwandt.map((v) => (
                <li key={v.slug}>
                  <Link
                    to={`/halal-anlagen/${v.slug}`}
                    className="block h-full rounded-lg border border-border p-4 transition-colors hover:border-primary"
                  >
                    <span className="block text-[16px] font-semibold text-foreground">
                      {fragtHalal(v) ? `Ist ${v.name} halal?` : v.name}
                    </span>
                    <span className="mt-1 block text-[14px] text-muted-foreground">
                      {v.kostenLabel === "keine" ? "Kryptowährung" : `${v.anbieter}, ${v.kostenLabel} Kosten pro Jahr`}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>

            <h2 className="mt-8 text-[22px] font-bold text-foreground md:text-[28px]">Weiterlesen</h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {weiter.map((w) => (
                <li key={w.to}>
                  <Link to={w.to} className="block h-full rounded-lg border border-border p-4 transition-colors hover:border-primary">
                    <span className="block text-[16px] font-semibold text-foreground">{w.name}</span>
                    <span className="mt-1 block text-[14px] text-muted-foreground">{w.text}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 8 — Quellen und rechtlicher Hinweis */}
        <section className="section-card">
          <div className="section-inner space-y-3 text-[13px] leading-[20px] text-muted-foreground">
            <p>
              Kursdaten: {kursQuelle}. Stand {kursStand}. Die Werte werden jede Nacht automatisch
              aktualisiert, es sind Schlusskurse, keine Echtzeitkurse.
            </p>
            <p>
              Stammdaten und Halal-Einordnung stammen aus den Unterlagen des Anbieters und der
              jeweils genannten Prüfstelle. Über die Einstufung entscheidet die Prüfstelle, nicht
              eine Kursdatenquelle.
            </p>
            <p>
              Vergangene Renditen sagen nichts über die Zukunft. Diese Seite ist keine
              Anlageberatung und keine Empfehlung. finanzmuslim führt keine Order aus.
            </p>
          </div>
        </section>

        <div className="flex flex-col gap-3 text-[15px] sm:flex-row sm:items-center sm:justify-between">
          <Link to="/halal-anlagen" className="font-semibold text-primary hover:underline">
            Zurück zu allen Halal-Anlagen
          </Link>
          <Link to="/vorlagen/halal-anlagen/voll-3tz9" className="text-primary hover:underline">
            Die Liste als PDF
          </Link>
        </div>
      </div>
    </main>
  );
};

export default AnlageDetail;
