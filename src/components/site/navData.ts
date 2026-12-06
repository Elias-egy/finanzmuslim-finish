export type NavEntry = { label: string; to?: string };
export type NavColumn = { title: string; items: NavEntry[] };
export type NavGroup = { label: string; columns: NavColumn[] };

/** Nur real existierende Routen bekommen `to`. Alles andere: grau + "bald". */
export const navGroups: NavGroup[] = [
  {
    label: "Blog",
    columns: [
      {
        title: "Grundlagen",
        items: [
          { label: "Alle Beiträge", to: "/blog" },
          { label: "Newsletter", to: "/newsletter" },
          { label: "Zinsen im Islam", to: "/blog/zinsen-im-islam" },
          { label: "Was ist Gharar", to: "/blog/gharar" },
          { label: "Sportwetten haram?", to: "/blog/maysir" },
          { label: "Ist Trading haram?", to: "/blog/trading-forex-cfd" },
          { label: "Halal Starter Guide", to: "/guide" },
          { label: "Die häufigsten Fehler beim halal investieren", to: "/blog/haeufige-fehler" },
        ],
      },
      {
        title: "Investieren",
        items: [
          { label: "Halal-Anlagen", to: "/halal-anlagen" },
          { label: "Beste Halal ETFs", to: "/blog/halal-etf" },
          { label: "Trade Republic halal", to: "/blog/trade-republic-halal" },
          // SEO106 B7: „Scalable Capital vs Trade Republic“ zurückgestellt (src/data/zurueckgestellt.ts).
          { label: "Halal Aktien", to: "/blog/halal-aktien" },
          { label: "Sind Aktien haram?", to: "/blog/sind-aktien-haram" },
          { label: "Sukuk", to: "/blog/sukuk" },
          { label: "Ist Gold haram? Halal Gold kaufen", to: "/blog/halal-gold-kaufen" },
          { label: "Goldsparplan", to: "/blog/goldsparplan" },
          { label: "Ist Krypto haram? Ist Bitcoin halal?", to: "/blog/ist-bitcoin-halal" },
        ],
      },
      {
        title: "Alltag",
        items: [
          { label: "Girokonto ohne Zinsen", to: "/blog/girokonto-ohne-zinsen" },
          { label: "Kreditkarte halal?", to: "/blog/kreditkarte-halal" },
          { label: "Dispo kündigen", to: "/blog/dispo-und-schulden" },
          { label: "Halal Kredit", to: "/blog/halal-kredit" },
          { label: "Ist Ratenzahlung haram?", to: "/blog/ratenzahlung-haram" },
          { label: "Haus kaufen ohne Zinsen", to: "/blog/haus-kaufen-ohne-zinsen" },
          { label: "Auto kaufen ohne Zinsen halal?", to: "/blog/auto-kaufen-ohne-zinsen" },
          { label: "Ist Leasing haram?", to: "/blog/ist-leasing-haram" },
          { label: "Sind Versicherungen haram?", to: "/blog/sind-versicherungen-haram" },
        ],
      },
      {
        title: "Pflichten",
        items: [
          { label: "Zakat Rechner", to: "/zakat-rechner" },
          { label: "Zakat", to: "/blog/zakat" },
          { label: "Spenden im Islam", to: "/blog/spenden-im-islam" },
          { label: "Nisab", to: "/blog/nisab" },
          { label: "Zakat auf Aktien, ETFs und Krypto", to: "/blog/zakat-auf-aktien-etf-krypto" },
          { label: "Dividenden reinigen", to: "/blog/ertraege-reinigen" },
          { label: "Islamisches Erbrecht", to: "/blog/erbe" },
        ],
      },
    ],
  },
  {
    label: "Halal-Check",
    columns: [
      {
        title: "Selbst prüfen",
        items: [
          { label: "Geprüfte Anlagen", to: "/halal-anlagen" },
        ],
      },
      {
        title: "Nachschlagen",
        items: [
          { label: "Sind Aktien haram?", to: "/blog/sind-aktien-haram" },
          { label: "Dividenden reinigen", to: "/blog/ertraege-reinigen" },
          { label: "Die häufigsten Fehler beim halal investieren", to: "/blog/haeufige-fehler" },
          { label: "Zinsen im Islam", to: "/blog/zinsen-im-islam" },
        ],
      },
    ],
  },
  {
    label: "Rechner",
    columns: [
      {
        title: "Rechner",
        items: [
          { label: "Alle Rechner", to: "/rechner" },
          { label: "Zakat Rechner", to: "/zakat-rechner" },
          { label: "Renditerechner", to: "/renditerechner" },
          { label: "Auswanderungsrechner", to: "/auswanderungsrechner" },
          { label: "Budgetrechner", to: "/budgetrechner" },
          { label: "Kreditkostenrechner", to: "/kreditkostenrechner" },
          { label: "Sparzielrechner", to: "/sparzielrechner" },
          { label: "Inflationsrechner", to: "/inflationsrechner" },
          { label: "Bereinigungsrechner", to: "/bereinigungsrechner" },
        ],
      },
    ],
  },
  {
    label: "Vergleiche",
    columns: [
      {
        /* SEO106 (Linkplan, Zeilen „Menü“): Linktexte mit dem Zielwort der Seite, dieselben wie in der Spalte Vergleiche im Fuß. */
        title: "Investieren",
        items: [
          { label: "Alle Vergleiche", to: "/vergleiche" },
          { label: "Halal Depot Vergleich", to: "/vergleich/depot" },
          { label: "ETF Sparplan Vergleich", to: "/vergleich/etf-sparplan" },
          { label: "Edelmetalle kaufen im Depot", to: "/vergleich/edelmetalle" },
          { label: "Halal-Anlagen finden", to: "/halal-anlagen" },
          { label: "Krypto-Vergleich", to: "/vergleich/krypto" },
        ],
      },
      {
        /* VG1 (23.11.2026): acht Vergleiche im Menü; Halal-Aktien-Apps und Steuersoftware nur noch unter „Alle Vergleiche“. */
        title: "Konto",
        items: [
          { label: "Geschäftskonto Vergleich", to: "/vergleich/geschaeftskonto" },
          { label: "Halal Girokonto Vergleich", to: "/vergleich/girokonto" },
        ],
      },
      {
        title: "Sonstiges",
        items: [
          { label: "So bewerten wir", to: "/vergleiche/methodik" },
          { label: "Aktuelle Deals", to: "/deals" },
        ],
      },
    ],
  },
];
