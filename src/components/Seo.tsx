import { useEffect } from "react";
import { faqText } from "@/lib/faqText";
import { DIENSTE, DIENST_SATZ, LAND_NAMEN, dienstLand, dienstZuPfad } from "@/data/dienstleistung";

/**
 * Zentrale SEO-Komponente. Jede oeffentliche Route setzt damit einen EIGENEN
 * Title, eine eigene Description, ein eigenes Canonical und eigene og-Tags.
 *
 * Befund 08.08.2026 (zwei getrennte Probleme):
 *
 * 1. index.html lieferte fuer JEDE URL denselben Title und global das og:title
 *    "Gruenderzugang - nur 50 Plaetze". Jeder geteilte Link zeigte diesen Teaser.
 *
 * 2. react-helmet-async hat auf KEINER Seite funktioniert. Im DOM stand kein
 *    einziges [data-rh]-Element, auch nicht auf /halal-guide, /impressum oder
 *    /dein-investmentstart. Damit war auch das noindex auf /dein-investmentstart
 *    wirkungslos. Deshalb hier bewusst KEINE Bibliothek, sondern direkte
 *    DOM-Manipulation: deterministisch, ohne Abhaengigkeit, React-18-sicher.
 *
 * Googlebot rendert JavaScript und sieht diese Tags. Der belastbarere Weg waere
 * echtes Prerendering beim Build; das ist ein groesserer Eingriff in die
 * Build-Pipeline und steht separat an.
 */

const SITE = "https://finanzmuslim.com";
const DEFAULT_OG = `${SITE}/og-default.jpg`;

/** Feste Kennungen der beiden Entitäten. Beiträge, Vergleiche und die Startseite verweisen darauf,
 *  die vollen Knoten stehen auf /ueber-mich (Person) und der Startseite (Organization). */
export const PERSON_ID = `${SITE}/ueber-mich#elias`;
export const ORGANISATION_ID = `${SITE}/#organization`;
/** LinkedIn-Profil von Elias, an einer Stelle (Autorenkasten der Vergleiche, Schema, Organisation). */
export const LINKEDIN_ELIAS = "https://www.linkedin.com/in/elias-el-gendy";

/**
 * SEO118 Runde 10, C2 (Growth Actions A5 und A13 „Add the author's name and credentials“, Elias SEO115-08 „Ja, es darf stehen, dass ich bestanden habe“,
 * SEO115-12 „sag, was ich habe“): die abgeschlossenen Sachkundeprüfungen stehen als `hasCredential` an der Person, nicht nur auf /ueber-mich, sondern auch
 * bei der Person im Schema der Vergleiche und beim Gründer der Organisation (gleiche @id, Google führt die Knoten zusammen). Wortlaut und Datum wie auf
 * /ueber-mich (Elias 03.11.2026: „Finanzanlagenfachmann … 25.3.26 in Hamburg und 34D … 10.10.2025 Frankfurt an der Oder“); /ueber-mich liest diese Konstante.
 * Nur abgeschlossene Prüfungen, keine Verneinung, kein „Berater“ oder „Vermittler“. Die sichtbare Autorzeile bleibt unverändert (Elias VG19-01).
 */
const IHK_OSTBRANDENBURG = { "@type": "Organization", name: "IHK Ostbrandenburg", url: "https://www.ihk.de/ostbrandenburg" } as const;
const HANDELSKAMMER_HAMBURG = { "@type": "Organization", name: "Handelskammer Hamburg", url: "https://www.handelskammer-hamburg.de" } as const;
export const PERSON_PRUEFUNGEN = [
  {
    "@type": "EducationalOccupationalCredential",
    name: "Sachkundeprüfung Versicherungsvermittlung (§ 34d GewO)",
    alternateName: "Geprüfter Fachmann für Versicherungsvermittlung IHK",
    description: "Sachkundeprüfung nach § 34d Abs. 5 GewO vor der IHK Ostbrandenburg abgeschlossen.",
    credentialCategory: "certificate",
    recognizedBy: IHK_OSTBRANDENBURG,
    dateCreated: "2025-10",
  },
  {
    "@type": "EducationalOccupationalCredential",
    name: "Sachkundeprüfung Finanzanlagenvermittlung (§ 34f GewO)",
    alternateName: "Geprüfter Finanzanlagenfachmann IHK",
    description: "Sachkundeprüfung nach § 34f Abs. 2 Nr. 4 GewO vor der Handelskammer Hamburg abgeschlossen.",
    credentialCategory: "certificate",
    recognizedBy: HANDELSKAMMER_HAMBURG,
    dateCreated: "2026-03",
  },
] as const;

/**
 * SEO115 M14 (Vault data/seo/seo115/80-20-upgrades.md): ein gemeinsamer Organization-Block für alle Seiten. Vorher trugen Beiträge, Vergleiche und die
 * Startseite drei verschiedene Fassungen (mit und ohne sameAs und founder, „Gruender“ ohne ü neben „Gründer von finanzmuslim“). Jetzt stehen überall
 * dieselbe @id, dieselben Profile und derselbe Gründer; die Startseite ergänzt Logo, Beschreibung und Fachgebiete (`organizationJsonLd`).
 */
export const GRUENDER_TITEL = "Gründer von finanzmuslim";
export const ORGANISATION_SAMEAS = [
  "https://www.instagram.com/finanz.muslim/",
  "https://www.tiktok.com/@finanz.muslim",
  "https://www.youtube.com/@finanz.muslim",
  "https://www.linkedin.com/company/finanzmuslim",
];
export const ORGANISATION_KURZ = {
  "@type": "Organization",
  "@id": ORGANISATION_ID,
  name: "finanzmuslim",
  url: SITE,
  sameAs: ORGANISATION_SAMEAS,
  founder: { "@type": "Person", "@id": PERSON_ID, name: "Elias El-Gendy", url: `${SITE}/ueber-mich`, jobTitle: GRUENDER_TITEL, sameAs: [LINKEDIN_ELIAS] },
} as const;

/** Erzeugt oder aktualisiert ein <meta>-Tag im <head>. */
const setMeta = (attr: "name" | "property", key: string, content: string) => {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
};

export type SeoProps = {
  title: string;
  description: string;
  /** Pfad mit fuehrendem Slash, z. B. "/tools". */
  path: string;
  /** Absolute URL. Ohne Angabe das Standard-Teaserbild. */
  image?: string;
  noindex?: boolean;
  /**
   * Nur mit `noindex`: Die Seite bleibt aus dem Index, ihre Links zählen aber weiter („noindex, follow“ statt „noindex, nofollow“).
   * SEO92, Plan 2026-11-30-seo89-anlagen-seiten-strategie.md Abschnitt 3.6: Das Freebie /vorlagen/halal-anlagen gibt so seine
   * Links auf den Hub und die Anlagen weiter. Alle anderen noindex-Seiten bleiben bei „nofollow“.
   */
  noindexFolgen?: boolean;
  /** Structured Data (JSON-LD). Ein Objekt oder mehrere. */
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
  /** Stufen ohne "Start", das steht immer vorn. Ergibt eine BreadcrumbList. */
  brotkrumen?: { name: string; path: string }[];
  /**
   * Länderversionen derselben Seite (DACH1): je Eintrag `hreflang` ("de-DE", "de-AT", "de-CH") und Pfad. Nur fertige
   * Versionen gehören hierher, jede Seite nennt auch sich selbst, `x-default` ist die deutsche Fassung.
   */
  alternates?: { hreflang: string; path: string }[];
  /** `og:locale`, Standard "de_DE". */
  locale?: string;
};

/** WebPage-Schema aus den Angaben, die ohnehin schon da sind. */
const webPage = (titel: string, beschreibung: string, url: string) => ({
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: titel,
  description: beschreibung,
  url,
  inLanguage: "de-DE",
  isPartOf: { "@type": "WebSite", name: "finanzmuslim", url: SITE },
  publisher: ORGANISATION_KURZ,
});

const breadcrumb = (stufen: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [{ name: "Start", path: "/" }, ...stufen].map((s, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: s.name,
    item: s.path === "/" ? SITE : `${SITE}${s.path}`,
  })),
});

const Seo = ({ title, description, path, image, noindex, noindexFolgen, jsonLd, brotkrumen, alternates, locale = "de_DE" }: SeoProps) => {
  const url = `${SITE}${path}`;
  const og = image ?? DEFAULT_OG;

  /* Jede indexierbare Seite bekommt mindestens ein WebPage-Schema. Ohne das
     stand auf zwei Dritteln der Seiten gar keine Auszeichnung, und der Crawler
     musste aus dem Fließtext raten, worum es geht. Seiten mit eigenem Schema
     (Artikel, Rechner, Anlage) bringen ihres mit, dort wird nichts doppelt
     gesetzt. */
  const eigene = jsonLd ? (Array.isArray(jsonLd) ? jsonLd : [jsonLd]) : [];
  const schemata: Record<string, unknown>[] = [
    ...(eigene.length ? eigene : [webPage(title, description, url)]),
    ...(brotkrumen?.length && !eigene.some((s) => s["@type"] === "BreadcrumbList")
      ? [breadcrumb(brotkrumen)]
      : []),
  ];
  const ld = noindex ? "" : JSON.stringify(schemata);

  useEffect(() => {
    document.title = title;

    setMeta("name", "description", description);
    setMeta("name", "robots", noindex ? (noindexFolgen ? "noindex, follow" : "noindex, nofollow") : "index, follow");

    setMeta("property", "og:type", "website");
    setMeta("property", "og:site_name", "finanzmuslim");
    setMeta("property", "og:locale", locale);
    setMeta("property", "og:url", url);
    setMeta("property", "og:title", title);
    setMeta("property", "og:description", description);
    setMeta("property", "og:image", og);

    setMeta("name", "twitter:card", "summary_large_image");
    setMeta("name", "twitter:title", title);
    setMeta("name", "twitter:description", description);
    setMeta("name", "twitter:image", og);

    let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = document.createElement("link");
      link.rel = "canonical";
      document.head.appendChild(link);
    }
    link.href = url;
  }, [title, description, url, og, noindex, noindexFolgen, locale]);

  // hreflang der Länderversionen. Beim Routenwechsel räumt die Aufräumfunktion sie weg, sonst stünden die Verweise der
  // vorigen Seite im <head> der nächsten.
  const alternatesText = alternates?.length ? JSON.stringify(alternates) : "";
  useEffect(() => {
    if (!alternatesText || noindex) return;
    const liste = JSON.parse(alternatesText) as { hreflang: string; path: string }[];
    const gesetzt = liste.map((a) => {
      const el = document.createElement("link");
      el.rel = "alternate";
      el.hreflang = a.hreflang;
      el.href = `${SITE}${a.path}`;
      el.dataset.seo = "hreflang";
      document.head.appendChild(el);
      return el;
    });
    return () => gesetzt.forEach((el) => el.remove());
  }, [alternatesText, noindex]);

  // JSON-LD getrennt: muss beim Routenwechsel wieder verschwinden, sonst
  // sammeln sich die Schemata der zuvor besuchten Seiten im <head> an.
  useEffect(() => {
    if (!ld) return;
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.dataset.seo = "route";
    script.textContent = ld;
    document.head.appendChild(script);
    return () => {
      script.remove();
    };
  }, [ld]);

  return null;
};

const MONATE = [
  "Januar", "Februar", "März", "April", "Mai", "Juni",
  "Juli", "August", "September", "Oktober", "November", "Dezember",
];

/** "16. August 2026" nach "2026-08-16". Schema.org will ISO 8601, ein
 *  deutsches Datum wird dort stillschweigend verworfen. */
const isoDatum = (deutsch: string) => {
  const m = /^(\d{1,2})\.\s*([A-Za-zÄÖÜäöü]+)\s+(\d{4})$/.exec(deutsch.trim());
  if (!m) return deutsch;
  const monat = MONATE.indexOf(m[2]) + 1;
  if (!monat) return deutsch;
  return `${m[3]}-${String(monat).padStart(2, "0")}-${m[1].padStart(2, "0")}`;
};

/**
 * Structured Data eines Wissensbeitrags: Artikel, Fragenliste, Brotkrumen.
 *
 * Die Fragenliste ist der Grund für diese Funktion. Google zeigt zu solchen
 * Fragen ausklappbare Antworten direkt im Ergebnis, und jeder Beitrag hat die
 * Fragen ohnehin schon als Datenfeld. Ohne Auszeichnung liest sie niemand.
 *
 * datePublished und dateModified sind bewusst getrennt. dateModified nur
 * setzen, wenn nach der Veröffentlichung wirklich am Inhalt gearbeitet wurde
 * — nicht bei jedem Commit, der die Datei berührt (Layout, Build,
 * Kursdaten). Ohne Beleg fehlt das Feld, dann zeigt Google nur das
 * Veröffentlichungsdatum. Ein falsches "aktualisiert" ist schlimmer als gar
 * keine Angabe, siehe git-Historie der Beiträge vom 15./16.08.2026.
 */
/**
 * Structured Data einer Vergleichsseite: WebPage plus Fragenliste.
 *
 * Befund 16.09.2026: Die Vergleichsseiten hatten ihre Fragen seit jeher als
 * Aufklapper auf der Seite, aber ohne Auszeichnung. Google zeigt zu solchen
 * Fragen ausklappbare Antworten direkt im Ergebnis. Bei einem Vergleich, der
 * um Begriffe wie "halal Depot" konkurriert, ist das der Unterschied zwischen
 * einer Zeile im Ergebnis und einem Block. Die Daten lagen ohnehin vor.
 */
/** "14.09.2026" nach "2026-09-14"; alles andere ergibt kein Datum (Feld wird dann weggelassen). */
const standIso = (stand?: string) => {
  const m = stand && /^(\d{1,2})\.(\d{1,2})\.(\d{4})$/.exec(stand.trim());
  return m ? `${m[3]}-${m[2].padStart(2, "0")}-${m[1].padStart(2, "0")}` : null;
};

export const vergleichJsonLd = (opts: {
  titel: string;
  /** Sichtbare H1, wenn sie vom Seitentitel abweicht; wird headline im WebPage-Knoten. */
  headline?: string;
  beschreibung: string;
  path: string;
  faq: { frage: string; antwort: string }[];
  /** Datenstand der Seite wie sichtbar ("14.09.2026"), wird dateModified. */
  stand?: string;
  /** Tag der ersten Veröffentlichung ("TT.MM.JJJJ"), wird datePublished. Mit Angabe steht auch Elias als `author` (Person) im WebPage-Knoten. */
  veroeffentlicht?: string;
  /** Elias als `author` (Person) im WebPage-Knoten, auch ohne datePublished (Vergleiche seit SEO94, sichtbarer Autorkasten). */
  autor?: boolean;
  /**
   * Anbieter in der Reihenfolge, wie die Tabelle sie beim Öffnen zeigt (SCHEMA.md Vergleich), wird ItemList.
   * `url` ist die Adresse des Eintrags auf dieser Seite (Googles Karussell verlangt sie je ListItem, Semrush meldet sonst
   * „ungültige strukturierte Daten“); fehlt sie, steht die Adresse der Vergleichsseite selbst, nie ein erfundener Anker.
   */
  anbieter?: { name: string; url?: string }[];
}) => [
  {
    ...webPage(opts.titel, opts.beschreibung, `${SITE}${opts.path}`),
    ...(opts.headline ? { headline: opts.headline } : {}),
    ...(standIso(opts.veroeffentlicht) ? { datePublished: standIso(opts.veroeffentlicht) } : {}),
    ...(standIso(opts.stand) ? { dateModified: standIso(opts.stand) } : {}),
    ...(standIso(opts.veroeffentlicht) || opts.autor
      ? {
          author: {
            "@type": "Person",
            "@id": PERSON_ID,
            name: "Elias El-Gendy",
            url: `${SITE}/ueber-mich`,
            sameAs: [LINKEDIN_ELIAS],
            hasCredential: PERSON_PRUEFUNGEN,
          },
        }
      : {}),
  },
  ...(opts.anbieter?.length
    ? [
        {
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: opts.titel,
          numberOfItems: opts.anbieter.length,
          itemListOrder: "https://schema.org/ItemListOrderAscending",
          itemListElement: opts.anbieter.map(({ name, url }, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name,
            url: url ?? `${SITE}${opts.path}`,
          })),
        },
      ]
    : []),
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: opts.faq.map((f) => ({
      "@type": "Question",
      name: f.frage,
      acceptedAnswer: { "@type": "Answer", text: faqText(f.antwort) },
    })),
  },
  ...dienstKnoten(opts.path, opts.beschreibung),
];

/**
 * SEO116 S1 und S4: je Vergleich ein Service-Knoten (Art der Leistung, Anbieter ist die Organisation, bedientes Land aus der Adresse:
 * `/at/…` Österreich, sonst Deutschland). Keine Bewertung, kein aggregateRating, keine Kundenstimmen: Der Knoten beschreibt nur, was die Seite tut.
 */
export const dienstKnoten = (path: string, beschreibung: string) => {
  const dienst = dienstZuPfad(path);
  if (!dienst) return [];
  return [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${SITE}${path}#dienst`,
      name: dienst.name,
      serviceType: dienst.serviceType,
      description: beschreibung,
      url: `${SITE}${path}`,
      provider: { "@type": "Organization", "@id": ORGANISATION_ID, name: "finanzmuslim", url: SITE },
      areaServed: { "@type": "Country", name: LAND_NAMEN[dienstLand(path)] },
      audience: { "@type": "Audience", audienceType: "Muslime" },
    },
  ];
};

export const beitragJsonLd = (opts: {
  titel: string;
  beschreibung: string;
  path: string;
  datePublished: string;
  dateModified?: string;
  /** Absolute Adresse des Titelbilds. Ohne Angabe die Vorschaukarte der Seite (dist/og/<slug>.jpg, entsteht beim Build). */
  image?: string;
  faq: { frage: string; antwort: string }[];
}) => [
  {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${SITE}${opts.path}#beitrag`,
    headline: opts.titel,
    description: opts.beschreibung,
    // RN20 (Prüfbericht RN19 Punkt 8, VORLAGEN.md §1.3): image ist Pflicht im BlogPosting. Die Vorschaukarte hat jede Seite,
    // gleiche Benennung wie scripts/og-bilder.mjs (Pfad ohne führenden Schrägstrich, „/“ als „--“).
    image: opts.image ?? `${SITE}/og/${opts.path.slice(1).replace(/\//g, "--")}.jpg`,
    // SEO109 (Elias 06.12., Österreich und andere Länder): Beiträge gelten für alle deutschsprachigen Länder, darum Sprache ohne Land.
    inLanguage: "de",
    url: `${SITE}${opts.path}`,
    mainEntityOfPage: { "@type": "WebPage", "@id": `${SITE}${opts.path}` },
    author: { "@type": "Person", "@id": PERSON_ID, name: "Elias El-Gendy", url: `${SITE}/ueber-mich` },
    publisher: ORGANISATION_KURZ,
    isPartOf: { "@type": "Blog", "@id": `${SITE}/blog#blog`, name: "finanzmuslim Blog", url: `${SITE}/blog` },
    datePublished: isoDatum(opts.datePublished),
    ...(opts.dateModified ? { dateModified: isoDatum(opts.dateModified) } : {}),
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: opts.faq.map((f) => ({
      "@type": "Question",
      name: f.frage,
      acceptedAnswer: { "@type": "Answer", text: f.antwort },
    })),
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Start", item: SITE },
      { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE}/blog` },
      { "@type": "ListItem", position: 3, name: opts.titel, item: `${SITE}${opts.path}` },
    ],
  },
];

/** Organisation + Autor: E-E-A-T-Signal, auf der Startseite eingebunden. */
export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": ORGANISATION_ID,
  name: "finanzmuslim",
  url: SITE,
  logo: `${SITE}/apple-touch-icon.png`,
  // SEO116 S1: die Dienstleistung als erster Satz (Semrush: Dienstleister-Seiten werden am häufigsten zitiert), vorher „Bildung für islamkonformes Investieren“.
  description: DIENST_SATZ,
  areaServed: [
    { "@type": "Country", name: LAND_NAMEN.de },
    { "@type": "Country", name: LAND_NAMEN.at },
  ],
  // Die Vergleiche als Leistungen der Organisation; je Vergleichsseite steht dasselbe als Service-Knoten (`vergleichJsonLd`).
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Vergleiche von finanzmuslim",
    itemListElement: DIENSTE.map((d) => ({
      "@type": "Service",
      name: d.name,
      serviceType: d.serviceType,
      url: `${SITE}${d.pfad}`,
    })),
  },
  founder: {
    "@type": "Person",
    "@id": PERSON_ID,
    name: "Elias El-Gendy",
    url: `${SITE}/ueber-mich`,
    jobTitle: GRUENDER_TITEL,
    knowsAbout: ["Halal Investieren", "Islamic Finance", "ETF", "Sukuk", "Riba"],
    sameAs: [LINKEDIN_ELIAS],
    hasCredential: PERSON_PRUEFUNGEN,
  },
  sameAs: ORGANISATION_SAMEAS,
};

/**
 * Eine einzelne Anlage. Ausgezeichnet wird nur, was auch auf der Seite steht
 * und belegt ist: Name, Kennnummer, Anbieter, Prüfstelle. Keine Bewertung,
 * kein Preis, keine Rendite. Eine erfundene Auszeichnung ist schlimmer als
 * keine, Google straft falsche Angaben ab und der Leser glaubt sie.
 */
export const anlageJsonLd = (opts: {
  name: string;
  beschreibung: string;
  path: string;
  isin?: string;
  anbieter: string;
  zertifizierer: string;
  /** Name der Stelle, wo es keine Prüfstelle im engen Sinn gibt (Berater, Index). Standard „Shariah-Prüfstelle“. */
  rolle?: string;
  krypto: boolean;
  /** Wertpapierkennnummer, nur wo die Daten sie haben (anlageKennungen.ts). Wird zweiter `identifier` neben der ISIN (SEO92). */
  wkn?: string;
  /** Datenstand der Seite wie sichtbar („TT.MM.JJJJ“): wird `dateModified` und, mit Elias als `author`, im WebPage-Knoten gesetzt (SEO92, Plan 3.5). */
  stand?: string;
}) => [
  ...(standIso(opts.stand)
    ? [
        {
          ...webPage(opts.name, opts.beschreibung, `${SITE}${opts.path}`),
          dateModified: standIso(opts.stand),
          author: {
            "@type": "Person",
            "@id": PERSON_ID,
            name: "Elias El-Gendy",
            url: `${SITE}/ueber-mich`,
            sameAs: [LINKEDIN_ELIAS],
          },
        },
      ]
    : []),
  {
    "@context": "https://schema.org",
    "@type": "FinancialProduct",
    name: opts.name,
    description: opts.beschreibung,
    url: `${SITE}${opts.path}`,
    category: opts.krypto ? "Kryptowährung" : "Fonds",
    ...(opts.isin
      ? {
          identifier: opts.wkn
            ? [
                { "@type": "PropertyValue", propertyID: "ISIN", value: opts.isin },
                { "@type": "PropertyValue", propertyID: "WKN", value: opts.wkn },
              ]
            : { "@type": "PropertyValue", propertyID: "ISIN", value: opts.isin },
        }
      : {}),
    provider: { "@type": "Organization", name: opts.anbieter },
    ...(opts.zertifizierer.includes("noch nicht geprüft")
      ? {}
      : {
          additionalProperty: {
            "@type": "PropertyValue",
            name: opts.rolle ?? "Shariah-Prüfstelle",
            value: opts.zertifizierer,
          },
        }),
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Start", item: SITE },
      { "@type": "ListItem", position: 2, name: "Halal-Anlagen", item: `${SITE}/halal-anlagen` },
      { "@type": "ListItem", position: 3, name: opts.name, item: `${SITE}${opts.path}` },
    ],
  },
];

/** Startseite: die Website selbst und der Herausgeber dahinter. */
export const startseiteJsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "finanzmuslim",
    url: SITE,
    inLanguage: "de",
    publisher: ORGANISATION_KURZ,
  },
  organizationJsonLd,
];

/** Baut ein FAQPage-Schema aus Frage/Antwort-Paaren. */
export const faqJsonLd = (items: { q: string; a: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: items.map((it) => ({
    "@type": "Question",
    name: it.q,
    acceptedAnswer: { "@type": "Answer", text: it.a },
  })),
});

/**
 * Rechnerseiten werden als WebPage ausgezeichnet, nicht als WebApplication.
 *
 * SEO106: Semrush meldete bei allen 8 Rechnern „ungültige strukturierte Daten“. Grund: Googles Auszeichnung
 * „Software App“ (SoftwareApplication und ihr Untertyp WebApplication) verlangt neben `name` und `offers.price`
 * zwingend `aggregateRating` oder `review` („You must include one of the following properties“,
 * developers.google.com/search/docs/appearance/structured-data/software-app, gelesen 05.12.2026). Bewertungen
 * haben wir nicht, und erfundene Sterne kommen nie in einen Datenblock. Eine WebPage hat bei Google keine
 * Pflichtfelder für ein Rich Result; sie trägt nur, was wahr ist: Name, Beschreibung, Adresse, Sprache, Herausgeber,
 * kostenlos.
 */
export const calculatorJsonLd = (opts: { name: string; description: string; path: string }) => ({
  ...webPage(opts.name, opts.description, `${SITE}${opts.path}`),
  isAccessibleForFree: true,
});

export default Seo;
