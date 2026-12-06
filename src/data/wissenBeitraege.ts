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

/**
 * Name eines Beitrags nach seiner Adresse (SEO107 E2): der Linktext auf einen Beitrag ist sein Titel, und der steht nur hier im Register
 * (Name = H1 der Seite, Test `wissenBeitraege.test.ts`). Wer verlinkt, schreibt den Namen nicht ab, sondern liest ihn mit `beitragName("/blog/...")`.
 */
export const beitragName = (pfad: string): string => {
  const b = wissenBeitraege.find((x) => beitragPfad(x) === pfad);
  if (!b) throw new Error(`Kein Beitrag im Register mit der Adresse ${pfad}`);
  return b.name;
};

/* Reihenfolge nach dem Leser (SEO43, Vault-Skill leser-finanzmuslim): zuerst Geld anlegen, dann das Girokonto,
   Grundbegriffe und Pflichten danach; Bereinigung und Krypto nie oben („Krypto, wird eh nicht so oft gesucht“). */
export const wissenBeitraege: WissenBeitrag[] = [
  { slug: "halal-etfs", name: "Halal ETF: die 7 besten Islamic ETFs in 2026, der komplette Vergleich", motiv: "etf", desc: "Sieh, was in sieben Halal ETFs steckt, was sie gebracht haben und was sie in Euro kosten.", thema: "Investieren", pfad: "/blog/halal-etf", datum: "6. Dezember 2026" },
  // SEO106 B7 (Prüfung 10 M3): „scalable-capital-vs-trade-republic“ zurückgestellt, Eintrag in src/data/zurueckgestellt.ts (BEITRAEGE_ZURUECK).
  { slug: "islamische-bank-deutschland", name: "Islamische Bank Deutschland 2026: Es gibt nur eine, die KT Bank", motiv: "karte", desc: "Sieh, welche Bank sich in Deutschland islamisch nennt und was ihr Konto kostet.", thema: "Alltag", datum: "6. Dezember 2026" },
  { slug: "kt-bank-erfahrungen", name: "KT Bank Erfahrungen 2026: was Kunden über Konto, App und Kosten sagen", motiv: "karte", desc: "Sieh, was Kunden über das Konto der KT Bank sagen und was es kostet.", thema: "Alltag", datum: "6. Dezember 2026" },
  { slug: "norisbank-erfahrungen", name: "Norisbank Erfahrungen 2026: was Kunden über Konto, App und Service sagen", motiv: "karte", desc: "Sieh, was Kunden über das Konto der Norisbank sagen und was es kostet.", thema: "Alltag", datum: "6. Dezember 2026" },
  { slug: "halal-investieren", name: "Halal investieren in 2026: der komplette Guide für Anfänger", motiv: "etf", desc: "Sieh in vier Schritten, wie du als Muslim ohne Zinsen anfängst: Depot, Halal ETF und Sparplan, mit Kosten in Euro.", thema: "Investieren", datum: "4. Dezember 2026" },
  { slug: "trade-republic-halal", name: "Trade Republic Zinsen deaktivieren: ist Trade Republic 2026 dann halal?", motiv: "handy", desc: "Sieh, wie du bei Trade Republic die Zinsen ausschaltest. Dazu sechs Alternativen mit mehr Halal ETFs.", thema: "Investieren", datum: "6. Dezember 2026" },
  { slug: "traders-place-erfahrungen", name: "Traders Place Erfahrungen 2026: was Kunden über Depot, App und Service sagen", motiv: "handy", desc: "Sieh, was Kunden über Traders Place sagen, was das Depot kostet und welchen Platz es im Vergleich hat.", thema: "Investieren", datum: "6. Dezember 2026" },
  // SEO106 B7: „s-broker-vs-trade-republic“ zurückgestellt, Eintrag in src/data/zurueckgestellt.ts.
  { slug: "halal-aktien", name: "Halal Aktien in 2026: der komplette Guide mit Liste", motiv: "aktienPruefen", desc: "Sieh, welche Aktien laut Musaffa halal sind, wie du selbst prüfst und wo du sie ohne Zinsen kaufst.", thema: "Investieren", datum: "6. Dezember 2026" },
  { slug: "sind-aktien-halal", name: "Sind Aktien haram? Der komplette Guide 2026", motiv: "aktienPruefen", desc: "Sieh, wann Aktien halal sind und wer das für dich prüft. Rechne, was 100 € im Monat im Halal ETF gebracht hätten.", thema: "Investieren", pfad: "/blog/sind-aktien-haram", datum: "6. Dezember 2026" },
  { slug: "halal-gold-kaufen", name: "Ist Gold haram? Halal Gold kaufen 2026: 5 Wege im Vergleich", motiv: "gold", desc: "Kauf Gold richtig: Händler, online oder Sparplan.", thema: "Investieren", datum: "6. Dezember 2026" },
  { slug: "goldsparplan", name: "Goldsparplan 2026: Gold-ETC im Sparplan kaufen, 5 Depots im Überblick", motiv: "gold", desc: "Sieh, wie du jeden Monat Gold als Gold-ETC im Depot oder beim Händler sparst, mit Kosten und Steuer.", thema: "Investieren", datum: "6. Dezember 2026" },
  { slug: "sukuk", name: "Sukuk 2026: die islamische Alternative zur Anleihe", motiv: "sukuk", desc: "Sieh, was hinter islamischen Anleihen steckt.", thema: "Investieren", datum: "6. Dezember 2026" },
  { slug: "ist-bitcoin-halal", name: "Ist Krypto haram? Bitcoin, Ether und Meme-Coins 2026", motiv: "krypto", desc: "Verstehe die drei Kategorien und den echten Streitpunkt.", thema: "Investieren", datum: "6. Dezember 2026" },
  { slug: "ertraege-reinigen", name: "Dividenden reinigen: was du mit Zinsen und Erträgen machst", motiv: "reinigen", desc: "Rechne aus, welchen Anteil du weitergibst, und wer es für dich macht.", thema: "Investieren", datum: "6. Dezember 2026" },

  { slug: "girokonto-ohne-zinsen", name: "Girokonto ohne Zinsen: Was du 2026 in zehn Minuten umstellst", motiv: "karte", desc: "Stell dein Konto in zehn Minuten um.", thema: "Alltag", datum: "6. Dezember 2026" },
  { slug: "kreditkarte-halal", name: "Kreditkarte halal? Kreditkarte ohne Zinsen oder Debitkarte, was 2026 gilt", motiv: "karteSicher", desc: "Erkenne, welche Karte du unterschreibst.", thema: "Alltag", datum: "6. Dezember 2026" },
  { slug: "dispo-und-schulden", name: "Dispo kündigen 2026: Die zwei Wege aus dem Minus", motiv: "dispo", desc: "Komm in zwei Wegen aus dem Minus.", thema: "Alltag", datum: "6. Dezember 2026" },
  { slug: "halal-kredit-ohne-zinsen", name: "Halal Kredit in 2026: der komplette Guide zum Kredit ohne Zinsen", motiv: "kredit", pfad: "/blog/halal-kredit", desc: "Sieh, was statt Kredit erlaubt ist, und rechne, was Sparen bringt.", thema: "Alltag", datum: "6. Dezember 2026" },
  { slug: "ratenzahlung-haram", name: "Ist Ratenzahlung haram? Klarna, PayPal und die eine Frage, die 2026 entscheidet", motiv: "raten", desc: "Prüf an der Kasse, wann Raten zur Zinsfalle werden.", thema: "Alltag", datum: "6. Dezember 2026" },
  { slug: "auto-kaufen-ohne-zinsen", name: "Auto kaufen ohne Zinsen halal? Der komplette Guide 2026", motiv: "auto", desc: "Finde den Weg, der ohne Bank auskommt.", thema: "Alltag", datum: "6. Dezember 2026" },
  { slug: "ist-leasing-haram", name: "Ist Leasing haram? Wann es 2026 halal ist: 5 Punkte", motiv: "auto", desc: "Prüf deinen Vertrag an fünf Punkten. Rechne, was deine Rate im Depot gebracht hätte.", thema: "Alltag", datum: "6. Dezember 2026" },
  { slug: "haus-kaufen-ohne-zinsen", name: "Haus kaufen ohne Zinsen: Islamische Baufinanzierung 2026", motiv: "haus", desc: "Sieh drei Wege, ein Haus ohne Zinsen zu finanzieren.", thema: "Alltag", datum: "6. Dezember 2026" },
  { slug: "ist-versicherung-haram", name: "Sind Versicherungen haram? Der komplette Guide 2026", motiv: "versicherung", pfad: "/blog/sind-versicherungen-haram", desc: "Sieh, welche Versicherung Pflicht ist und welche nicht. Rechne, was dein Beitrag halal angelegt gebracht hätte.", thema: "Alltag", datum: "6. Dezember 2026" },

  { slug: "zinsen-im-islam", name: "Zinsen im Islam 2026: Was ist Riba und warum sind Zinsen haram?", motiv: "zins", desc: "Verstehe, was verboten ist und was ausdrücklich nicht.", thema: "Grundlagen", datum: "6. Dezember 2026" },
  { slug: "haeufige-fehler", name: "Die häufigsten Fehler beim halal investieren", motiv: "fehler", desc: "Sieh, welche Fehler am Anfang Geld kosten, vom Dispo bis zum Neukundenbonus.", thema: "Grundlagen", datum: "6. Dezember 2026" },
  { slug: "gharar", name: "Was ist Gharar? Die unbekannte Komponente im Vertrag", motiv: "gharar", desc: "Sieh, was Gharar im Vertrag bedeutet und wie es sich von Maysir unterscheidet.", thema: "Grundlagen", datum: "6. Dezember 2026" },
  { slug: "maysir", name: "Sportwetten haram? Was Maysir ist und was im Islam als Glücksspiel gilt", motiv: "maysir", desc: "Sieh, wo Investieren zur Wette wird.", thema: "Grundlagen", datum: "6. Dezember 2026" },
  { slug: "trading-forex-cfd", name: "Ist Trading haram? Daytrading, Forex und CFDs", motiv: "trading", desc: "Sieh, warum Hebel, Swap und Short kein Handel sind.", thema: "Grundlagen", datum: "6. Dezember 2026" },

  { slug: "zakat", name: "Zakat in 2026: was es ist, wer zahlt, wie viel und an wen", motiv: "zakat", desc: "Sieh, wer Zakat zahlt, wie viel es ist und an wen sie geht.", thema: "Pflichten", datum: "6. Dezember 2026" },
  { slug: "spenden-im-islam", name: "Spenden im Islam 2026: was Sadaqa ist und wie viel du gibst", motiv: "zakat", desc: "Sieh, was Sadaqa ist und wie viel du freiwillig gibst.", thema: "Pflichten", datum: "6. Dezember 2026" },
  { slug: "zakat-auf-aktien-etf-krypto", name: "Zakat auf Aktien, ETFs und Krypto 2026: So rechnest du", motiv: "zakat", desc: "Rechne aus, was dein Depot an Zakat kostet.", thema: "Pflichten", datum: "6. Dezember 2026" },
  { slug: "nisab", name: "Nisab 2026: ab welchem Vermögen Zakat fällig wird", motiv: "nisab", desc: "Sieh, ab welchem Vermögen Zakat fällig wird.", thema: "Pflichten", datum: "6. Dezember 2026" },
  { slug: "erbe", name: "Islamisches Erbrecht: was in Deutschland zählt", motiv: "erbe", desc: "Sieh, was beim Erbe zählt und wie du ein Testament nach deutschem Recht schreibst.", thema: "Pflichten", datum: "6. Dezember 2026" },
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
