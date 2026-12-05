import type { MotivName } from "@/components/motive";

/**
 * Das eine Register aller Wissensbeiträge. Reihenfolge = Anzeigereihenfolge
 * auf /blog und Reihenfolge für "Weiterlesen" am Ende jedes Beitrags.
 *
 * Wer einen Beitrag anlegt, trägt ihn hier ein. Die Übersicht, die
 * Vor/Zurück-Navigation und die Suche lesen alle aus dieser Liste.
 */
export type WissenThema = "Grundlagen" | "Investieren" | "Alltag" | "Pflichten";

export type WissenBeitrag = {
  slug: string;
  /** Kurzer Name für Karten und Navigation. */
  name: string;
  /** Ein Satz, beginnt mit einem Verb. Höchstens zwei Sätze. */
  desc: string;
  thema: WissenThema;
  motiv: MotivName;
  /** Beitrag ist noch nicht online: erscheint als "bald" ohne Link. */
  bald?: boolean;
  /** Frisch veröffentlicht: goldenes Etikett auf der Übersicht (bis VG23-02 violett). */
  neu?: boolean;
  /** Eigene Adresse, wenn sie nicht /blog/<slug> ist (halal-etf, sind-aktien-haram, sind-versicherungen-haram). */
  pfad?: string;
  /** Sichtbares Datum auf der Blog-Übersicht: dateModified der Seite, sonst datePublished (Test hält beides gleich). */
  datum: string;
};

/** Adresse eines Beitrags: eigene oder /blog/<slug>. */
export const beitragPfad = (b: WissenBeitrag) => b.pfad ?? `/blog/${b.slug}`;

/* Reihenfolge nach dem Leser (SEO43, Vault-Skill leser-finanzmuslim): zuerst Geld anlegen, dann das Girokonto,
   Grundbegriffe und Pflichten danach; Bereinigung und Krypto nie oben („Krypto, wird eh nicht so oft gesucht“). */
export const wissenBeitraege: WissenBeitrag[] = [
  { slug: "halal-etfs", name: "Halal ETF: die 7 besten Islamic ETFs in 2026, der komplette Vergleich", motiv: "etf", desc: "Sieh, was in sieben Halal ETFs steckt, was sie gebracht haben und was sie in Euro kosten.", thema: "Investieren", pfad: "/blog/halal-etf", datum: "4. Dezember 2026" },
  { slug: "trade-republic-alternative", name: "Trade Republic Alternative: 6 Depots für Muslime, die ich 2026 verglichen und gerankt habe", motiv: "handy", desc: "Sieh sechs Depots, bei denen du mehr Halal ETFs kaufst als bei Trade Republic und dein Guthaben ohne Zinsen lässt.", thema: "Investieren", datum: "4. Dezember 2026" },
  { slug: "scalable-capital-vs-trade-republic", name: "Scalable Capital vs Trade Republic vs S Broker: Welches Depot ist das beste für Muslime in 2026?", motiv: "handy", desc: "Sieh, wo du als Muslim die meisten Halal ETFs ohne Zinsen kaufst und was die Order kostet.", thema: "Investieren", datum: "4. Dezember 2026" },
  { slug: "bestes-bankkonto-fuer-muslime", name: "7 beste Konten für Muslime in 2026: der komplette Vergleich", motiv: "karte", desc: "Sieh sieben Bankkonten, die du ohne Zinsen und ohne Dispo nutzt, mit Kosten, Karte und Bargeld.", thema: "Alltag", datum: "4. Dezember 2026" },
  { slug: "halal-investieren", name: "Halal investieren in 2026: der komplette Guide für Anfänger", motiv: "etf", desc: "Sieh in vier Schritten, wie du als Muslim ohne Zinsen anfängst: Depot, Halal ETF und Sparplan, mit Kosten in Euro.", thema: "Investieren", datum: "4. Dezember 2026" },
  { slug: "trade-republic-halal", name: "Ist Trade Republic halal? Erfahrungen 2026 mit Zinsen, Kosten und Halal ETFs", motiv: "handy", desc: "Sieh, wie du die Zinsen bei Trade Republic ausschaltest, was es kostet und welche Halal ETFs du dort kaufst.", thema: "Investieren", datum: "4. Dezember 2026" },
  { slug: "s-broker-vs-trade-republic", name: "S Broker vs Trade Republic vs Smartbroker+: Welches Depot ist das beste für Muslime in 2026?", motiv: "handy", desc: "Sieh, wo du als Muslim die meisten Halal ETFs ohne Zinsen kaufst und was die Order bei den drei kostet.", thema: "Investieren", datum: "4. Dezember 2026" },
  { slug: "revolut-alternative", name: "Revolut Alternative: 7 Konten für Muslime, die ich 2026 verglichen und gerankt habe", motiv: "karte", desc: "Sieh sieben Bankkonten statt Revolut, die du ohne Zinsen und ohne Dispo nutzt, mit Girocard, Bargeld und Kosten.", thema: "Alltag", datum: "4. Dezember 2026" },
  { slug: "n26-alternative", name: "N26 Alternative: 7 Konten für Muslime, die ich 2026 verglichen und gerankt habe", motiv: "karte", desc: "Sieh sieben Bankkonten statt N26, die du ohne Zinsen und ohne Dispo nutzt, und was mit den N26 Zinsen ist.", thema: "Alltag", datum: "4. Dezember 2026" },
  { slug: "sparkasse-alternative", name: "Sparkasse Alternative: 7 Konten für Muslime, die ich 2026 verglichen und gerankt habe", motiv: "karte", desc: "Sieh sieben Bankkonten statt der Sparkasse, am Beispiel der Hamburger Sparkasse, mit Kosten, Karte und Bargeld.", thema: "Alltag", datum: "4. Dezember 2026" },
  { slug: "kt-bank-alternative", name: "6 beste KT Bank Alternativen für Muslime, die ich in 2026 verglichen und gerankt habe", motiv: "karte", desc: "Sieh sechs Bankkonten statt der KT Bank, die du ohne Zinsen und ohne Dispo nutzt, mit Girocard, Bargeld und Kosten.", thema: "Alltag", datum: "5. Dezember 2026" },
  { slug: "sind-aktien-halal", name: "Sind Aktien haram?", motiv: "aktienPruefen", desc: "Sieh, wann Aktien halal sind und wer das für dich prüft. Rechne, was 100 € im Monat im Halal ETF gebracht hätten.", thema: "Investieren", pfad: "/blog/sind-aktien-haram", datum: "6. November 2026" },
  { slug: "halal-gold-kaufen", name: "Halal Gold kaufen", motiv: "gold", desc: "Kauf Gold richtig: Händler, online oder Sparplan.", thema: "Investieren", datum: "4. November 2026" },
  { slug: "sukuk", name: "Sukuk", motiv: "sukuk", desc: "Sieh, was hinter islamischen Anleihen steckt.", thema: "Investieren", datum: "5. September 2026" },
  { slug: "ist-bitcoin-halal", name: "Ist Bitcoin halal?", motiv: "krypto", desc: "Verstehe die drei Kategorien und den echten Streitpunkt.", thema: "Investieren", datum: "1. Dezember 2026" },
  { slug: "ertraege-reinigen", name: "Dividenden reinigen", motiv: "reinigen", desc: "Rechne aus, welchen Anteil du weitergibst, und wer es für dich macht.", thema: "Investieren", datum: "5. September 2026" },

  { slug: "girokonto-ohne-zinsen", name: "Girokonto ohne Zinsen", motiv: "karte", desc: "Stell dein Konto in zehn Minuten um.", thema: "Alltag", datum: "5. September 2026" },
  { slug: "kreditkarte-halal", name: "Ist die Kreditkarte haram?", motiv: "karteSicher", desc: "Erkenne, welche Karte du unterschreibst.", thema: "Alltag", datum: "5. September 2026" },
  { slug: "dispo-und-schulden", name: "Dispo und Schulden", motiv: "dispo", desc: "Komm in zwei Wegen aus dem Minus.", thema: "Alltag", datum: "5. September 2026" },
  { slug: "halal-kredit-ohne-zinsen", name: "Halal Kredit", motiv: "kredit", pfad: "/blog/halal-kredit", desc: "Sieh, was statt Kredit erlaubt ist, und rechne, was Sparen bringt.", thema: "Alltag", datum: "7. November 2026" },
  { slug: "ratenzahlung-haram", name: "Ist Ratenzahlung haram?", motiv: "raten", desc: "Prüf an der Kasse, wann Raten zur Zinsfalle werden.", thema: "Alltag", datum: "5. September 2026" },
  { slug: "auto-kaufen-ohne-zinsen", name: "Auto kaufen ohne Zinsen", motiv: "auto", pfad: "/blog/auto-kaufen-ohne-zinsen-halal", desc: "Finde den Weg, der ohne Bank auskommt.", thema: "Alltag", datum: "30. November 2026" },
  { slug: "ist-leasing-haram", name: "Ist Leasing haram?", motiv: "auto", desc: "Prüf deinen Vertrag an fünf Punkten. Rechne, was deine Rate im Depot gebracht hätte.", thema: "Alltag", datum: "26. November 2026" },
  { slug: "haus-kaufen-ohne-zinsen", name: "Haus kaufen ohne Zinsen", motiv: "haus", desc: "Sieh drei Wege, ein Haus ohne Zinsen zu finanzieren.", thema: "Alltag", datum: "5. September 2026" },
  { slug: "ist-versicherung-haram", name: "Sind Versicherungen haram?", motiv: "versicherung", pfad: "/blog/sind-versicherungen-haram", desc: "Sieh, welche Versicherung Pflicht ist und welche nicht. Rechne, was dein Beitrag halal angelegt gebracht hätte.", thema: "Alltag", datum: "26. November 2026" },

  { slug: "zinsen-im-islam", name: "Zinsen im Islam", motiv: "zins", desc: "Verstehe, was verboten ist und was ausdrücklich nicht.", thema: "Grundlagen", datum: "5. September 2026" },
  { slug: "haeufige-fehler", name: "12 Fehler beim halal Investieren", motiv: "fehler", desc: "Umgeh zwölf Stolperfallen, die am Anfang Geld kosten.", thema: "Grundlagen", datum: "5. September 2026" },
  { slug: "gharar", name: "Was ist Gharar", motiv: "gharar", desc: "Prüf jeden Vertrag an vier Fragen.", thema: "Grundlagen", datum: "5. September 2026" },
  { slug: "maysir", name: "Glücksspiel (Maysir)", motiv: "maysir", desc: "Sieh, wo Investieren zur Wette wird.", thema: "Grundlagen", datum: "5. September 2026" },
  { slug: "trading-forex-cfd", name: "Trading, Forex und CFDs", motiv: "trading", desc: "Sieh, warum Hebel, Swap und Short kein Handel sind.", thema: "Grundlagen", datum: "5. September 2026" },

  { slug: "zakat-auf-aktien-etf-krypto", name: "Zakat auf Aktien und ETFs", motiv: "zakat", desc: "Rechne aus, was dein Depot an Zakat kostet.", thema: "Pflichten", datum: "5. September 2026" },
  { slug: "nisab", name: "Nisab verstehen", motiv: "nisab", desc: "Sieh, ab welchem Vermögen Zakat fällig wird.", thema: "Pflichten", datum: "5. September 2026" },
  { slug: "erbe", name: "Erbe nach islamischem Recht", motiv: "erbe", desc: "Regel dein Erbe, bevor deutsches Recht es tut.", thema: "Pflichten", datum: "5. September 2026" },
];

export const beitragBySlug = (slug: string) => wissenBeitraege.find((b) => b.slug === slug);

/** Vorheriger und nächster Beitrag in der Liste, nur fertige. */
export const nachbarn = (slug: string) => {
  const fertig = wissenBeitraege.filter((b) => !b.bald);
  const i = fertig.findIndex((b) => b.slug === slug);
  if (i < 0) return { vorher: undefined, nachher: undefined };
  return {
    vorher: i > 0 ? fertig[i - 1] : undefined,
    nachher: i < fertig.length - 1 ? fertig[i + 1] : undefined,
  };
};

/**
 * Verwandte Beiträge je Beitrag (RN19), je drei, von Hand nach dem Thema gewählt und nicht nach der Reihenfolge der
 * Liste: „Vorher“ und „Als Nächstes“ sagen nichts darüber, was zusammengehört. Schlüssel und Werte sind die Schlüssel
 * aus `wissenBeitraege`. Der Test prüft, dass jeder Schlüssel und jedes Ziel einen Beitrag hat.
 */
export const verwandteBeitraege: Record<string, string[]> = {
  "sukuk": ["halal-etfs", "halal-gold-kaufen", "zinsen-im-islam"],
  "ist-bitcoin-halal": ["maysir", "zakat-auf-aktien-etf-krypto", "sind-aktien-halal"],
  "ertraege-reinigen": ["sind-aktien-halal", "halal-etfs", "zakat-auf-aktien-etf-krypto"],
  "girokonto-ohne-zinsen": ["kreditkarte-halal", "dispo-und-schulden", "zinsen-im-islam"],
  "kreditkarte-halal": ["girokonto-ohne-zinsen", "dispo-und-schulden", "ratenzahlung-haram"],
  "dispo-und-schulden": ["halal-kredit-ohne-zinsen", "girokonto-ohne-zinsen", "ratenzahlung-haram"],
  "ratenzahlung-haram": ["halal-kredit-ohne-zinsen", "kreditkarte-halal", "auto-kaufen-ohne-zinsen"],
  "auto-kaufen-ohne-zinsen": ["ist-leasing-haram", "ratenzahlung-haram", "halal-kredit-ohne-zinsen"],
  "haus-kaufen-ohne-zinsen": ["halal-kredit-ohne-zinsen", "ist-versicherung-haram", "girokonto-ohne-zinsen"],
  // SEO106 (Linkplan): halal-investieren statt girokonto-ohne-zinsen (der Beitrag soll mit halal-investieren zusammengehen, BP Z.13).
  "haeufige-fehler": ["sind-aktien-halal", "halal-etfs", "halal-investieren"],
  "gharar": ["maysir", "ist-versicherung-haram", "trading-forex-cfd"],
  "maysir": ["gharar", "trading-forex-cfd", "ist-bitcoin-halal"],
  "trading-forex-cfd": ["maysir", "gharar", "sind-aktien-halal"],
  "zinsen-im-islam": ["girokonto-ohne-zinsen", "halal-kredit-ohne-zinsen", "ratenzahlung-haram"],
  "zakat-auf-aktien-etf-krypto": ["nisab", "halal-etfs", "ertraege-reinigen"],
  "nisab": ["zakat-auf-aktien-etf-krypto", "halal-gold-kaufen", "erbe"],
  "erbe": ["nisab", "zakat-auf-aktien-etf-krypto", "ist-versicherung-haram"],
};

/** Beiträge, die auf die Halal-Datenbank (/halal-anlagen) führen: dort stehen die Anlagen, über die sie reden. */
export const fuehrenZurDatenbank = new Set([
  "sind-aktien-halal",
  "halal-etfs",
  "sukuk",
  "halal-gold-kaufen",
  "zakat-auf-aktien-etf-krypto",
]);

export const themen: { thema: WissenThema; id: string; satz: string }[] = [
  { thema: "Investieren", id: "investieren", satz: "Wie du dein Geld anlegst, ohne gegen deine Überzeugung zu handeln." },
  { thema: "Alltag", id: "alltag", satz: "Verträge, die dir im normalen Leben begegnen, vom Konto bis zum Auto." },
  { thema: "Grundlagen", id: "grundlagen", satz: "Die Begriffe, ohne die alles andere schwer zu verstehen ist." },
  { thema: "Pflichten", id: "pflichten", satz: "Was der Islam an Abgaben und Regeln vorsieht, und wie du es ausrechnest." },
];
