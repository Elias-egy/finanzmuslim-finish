/**
 * PH4 (16.11.2026): Der Affiliate-Link je Startseite, als kleine Tabelle kurzname zu Link. investmentStart.ts liest
 * seine Links von hier, es gibt sie nur einmal. So kann der Knopf „Zum Angebot“ beim Tippen sofort zum Anbieter
 * springen, ohne vorher die 98 KB der Startseiten zu laden (Elias PH3-03: „Die Dazwischenschritt dauert extrem
 * lange vom Knopf“). {SUBID} ersetzt direktLink in src/lib/direktLink.ts.
 */
export const START_LINKS = {
  "smartsteuer": "https://www.awin1.com/cread.php?awinmid=15043&awinaffid=3099915&clickref={SUBID}",
  "wiso-steuer": "https://www.awin1.com/cread.php?awinmid=17387&awinaffid=3099915&clickref={SUBID}",
  "steuersparerklaerung": "https://www.awin1.com/cread.php?awinmid=13746&awinaffid=3099915&clickref={SUBID}",
  "wundertax": "https://www.financeads.net/tc.php?t=87591C185241894T",
  // VG2 (23.11.2026): financeAds Programm 3654, Textlink 8646 (Geschäftskonto), ohne Sub-ID (Regel financeAds).
  "accountable": "https://www.financeads.net/tc.php?t=87591C3654128646T",
  "kraken": "https://api.skynet.mcanism.com/c/09d9dW",
  "scalable": "https://partner.scalable-capital.de/go.cgi?pid=1017&wmid=250&cpid=1&prid=1&subid={SUBID}&target=Trading-Broker-M",
  "scalable-krypto": "https://partner.scalable-capital.de/go.cgi?pid=1017&wmid=250&cpid=1&prid=1&subid={SUBID}&target=Trading-Broker-M",
  "traders-place": "https://c.neqty.net/trck/eclick/5a4b0eecd844504b7de215a0b61bfb55?subid={SUBID}",
  "traders-place-krypto": "https://c.neqty.net/trck/eclick/5a4b0eecd844504b7de215a0b61bfb55?subid={SUBID}",
  "dkb-depot": "https://c.neqty.net/trck/eclick/175512c2679834b04880de5a3394ea36?subid={SUBID}",
  "finvesto": "https://c.neqty.net/trck/eclick/ca16f02d65f99bd7e0a84991894b75e3?subid={SUBID}",
  "dkb-girokonto": "https://c.neqty.net/trck/eclick/79bc49b9d70debbb2d943925ed126d17?subid={SUBID}",
  "n26": "https://c.neqty.net/trck/eclick/d7289e91a9dbd189bedb781dc15f3a41?subid={SUBID}",
  // VG6-04 (25.11.2026): FinanceQuality N26 1782, Werbemittel 24750 Business Smart, Ziel n26.com/de-de/geschaeftskonto.
  "n26-business": "https://c.neqty.net/trck/eclick/d7289e91a9dbd18913cb4e1ded7f4674?subid={SUBID}",
  "bbbank": "https://c.neqty.net/trck/eclick/5a913135bf2744d85558983a6eb6625b?subid={SUBID}",
  // VG8-02 (25.11.2026): FinanceQuality Tide 2001, Werbemittel 24773, Ziel tide.co/de-DE/SPARTIDE/; Vivid Business 2036, Werbemittel 390901, Ziel vivid.money/de-de/business/.
  // VG16 (30.11.2026): financeAds Postbank 426 und Deutsche Bank 472, je Textlink Geschäftskonten-Übersicht, ohne Sub-ID.
  "postbank-business": "https://www.financeads.net/tc.php?t=87591C42645576T",
  "deutsche-bank-business": "https://www.financeads.net/tc.php?t=87591C47285480T",
  "tide": "https://c.neqty.net/trck/eclick/c08c6723e82961bd3f02ae4edc5abe59?subid={SUBID}",
  // VG20 (01.12.2026): Vivid Business läuft über financeAds, Programm 3448, Textlink Geschäftskonto 120568 (120 € je Sale), ohne Sub-ID (Regel financeAds). Der FinanceQuality-Link (Programm 2036, Werbemittel 390901, 60 €) ist abgelöst.
  "vivid-business": "https://www.financeads.net/tc.php?t=87591C3448120568T",
  // DR33 (22.12.2026): Vivid Freelance über dasselbe Programm 3448, Textlink Freelancer-Konto 120606 (60 € je Sale), ohne Sub-ID. Leitet am 22.12.2026 auf vivid.money/de-de/business/freelancers-affiliates/.
  "vivid-freelance": "https://www.financeads.net/tc.php?t=87591C3448120606T",
  "joe-broker": "https://www.financeads.net/tc.php?t=87591C5496129308T",
  "bunq": "https://www.financeads.net/tc.php?t=87591C3156123231T",
  // LGB9 (30.12.2026): financeAds Programm 3542 (FINOM), Textlink Solo, ohne Sub-ID (Regel financeAds). Leitet auf app.finom.co/de/signup.
  "finom": "https://www.financeads.net/tc.php?t=87591C354266780T",
  "wise": "https://wise.prf.hn/click/camref:1011l5RuSL/destination:https%3A%2F%2Fwise.com%2Fde%2F",
  "comdirect-girokonto": "https://www.financeads.net/tc.php?t=87591C87024068T",
  "1822direkt-girokonto": "https://www.financeads.net/tc.php?t=87591C10710165T",
  "postbank": "https://www.financeads.net/tc.php?t=87591C426125749T",
  "bbbank-bettersmart": "https://c.neqty.net/trck/eclick/5a913135bf2744d81a8eb17829b592ec115422fda1f305ee?subid={SUBID}",
  "comdirect-depot": "https://www.financeads.net/tc.php?t=87591C87024090T",
  "comdirect-pure-depot": "https://www.financeads.net/tc.php?t=87591C870133258T",
  "finanzen-net-zero": "https://www.financeads.net/tc.php?t=87591C372273516T",
  "finanzen-net-zero-krypto": "https://www.financeads.net/tc.php?t=87591C372295574T",
  "s-broker": "https://www.financeads.net/tc.php?t=87591C19119676T",
  "consorsbank-depot": "https://www.financeads.net/tc.php?t=87591C15240776T",
  "consorsbank-girokonto": "https://www.financeads.net/tc.php?t=87591C15273616T",
  "deutsche-bank-aktivkonto": "https://www.financeads.net/tc.php?t=87591C472101924T",
  "maxblue-depot": "https://www.financeads.net/tc.php?t=87591C47285472T",
  "justtrade": "https://www.financeads.net/tc.php?t=87591C326261718T",
  "justtrade-krypto": "https://www.financeads.net/tc.php?t=87591C326261718T",
  "norisbank": "https://www.financeads.net/tc.php?t=87591C127132812T",
  "commerzbank-girokonto": "https://www.financeads.net/tc.php?t=87591C304057824T",
  // VG6-04 (25.11.2026): financeAds Programm 3040, Textlink 89374 (DirektDepot), ohne Sub-ID (Regel financeAds).
  "commerzbank-direktdepot": "https://www.financeads.net/tc.php?t=87591C304089374T",
  "smartbroker": "https://www.financeads.net/tc.php?t=87591C296855636T",
  "smartbroker-krypto": "https://www.financeads.net/tc.php?t=87591C2968124479T",
  "umweltbank": "https://www.financeads.net/tc.php?t=87591C4946128612T",
  "finst": "https://www.financeads.net/tc.php?t=87591C5710135756T",
  "flatex": "https://www.financeads.net/tc.php?t=87591C13010749T",
  "flatex-krypto": "https://www.financeads.net/tc.php?t=87591C130125837T",
  "zoya": "https://zoya.onelink.me/l7r0/finanzmuslim",
  // Österreich und Schweiz (DACH1, 23.11.2026), Werbemittel aus netz-financequality.md und netz-financeads.md im Arbeitsordner DACH1.
  // Scalable-Direktprogramm (PartnerID 1017), Programm „Scalable Capital AT“ (cpid 6, freigeschaltet 09.12.2026, Teilnahmebedingungen
  // von Elias am 15.12.2026 bestätigt): Textlink „Broker Trading (no crypto)“, wmid 284, Gegenstück zum deutschen Trading-Broker-M.
  // Provision laut Portal 15.12.2026: sale_broker 60 €, sale_wealth 60 €, lead 6 €.
  "scalable-at": "https://partner.scalable-capital.de/go.cgi?pid=1017&wmid=284&cpid=6&prid=19&subid={SUBID}&target=Broker-Trading",
  "traders-place-at": "https://c.neqty.net/trck/eclick/5a4b0eecd844504b7de215a0b61bfb55?subid={SUBID}",
  "dkb-depot-at": "https://c.neqty.net/trck/eclick/175512c2679834b04880de5a3394ea36?subid={SUBID}",
  "dkb-girokonto-at": "https://c.neqty.net/trck/eclick/feb975586e10c141da8e0aeeaa31d39b?subid={SUBID}",
  "n26-at": "https://c.neqty.net/trck/eclick/d7289e91a9dbd189e0a93aec40d8ebb5?subid={SUBID}",
  "n26-ch": "https://c.neqty.net/trck/eclick/d7289e91a9dbd189985686b44f975c49?subid={SUBID}",
  // VG28: DEGIRO Schweiz, Partnervertrag (DE+CH, 50 € je Registrierung) noch nicht unterschrieben, darum noch kein Link; die Startseite bleibt über zurueckgestellt.ts aus. Link hier eintragen, dann die Zeile dort löschen.
  "degiro-ch": "",
  "smartbroker-at": "https://www.financeads.net/tc.php?t=87591C296855636T",
  "easybank-depot-at": "https://www.financeads.net/tc.php?t=87591C338104034T",
  "easybank-girokonto-at": "https://www.financeads.net/tc.php?t=87591C338111906T",
  // VG17 (30.11.2026), financeAds, angenommen am 30.11.2026: flatex Online-Broker (AT) Programm 335, Textlink Depot 12949
  // (leitet auf flatex.at). Der Krypto-Textlink 129606 (https://www.financeads.net/tc.php?t=87591C335129606T, leitet auf
  // flatex.at/produkte-handel/produkte/krypto) steht hier nicht: Die Länderliste Österreich hat keinen Krypto-Eintrag für flatex.
  "flatex-at": "https://www.financeads.net/tc.php?t=87591C33512949T",
  // BAWAG, Programm 500, Textlink KontoBox Small 114260 (leitet auf bawag.at/bawag/privatkunden/konto-karte/kontobox-small).
  "bawag-kontobox-small-at": "https://www.financeads.net/tc.php?t=87591C500114260T",
  "finst-at": "https://www.financeads.net/tc.php?t=87591C5710135756T",
} as const satisfies Record<string, string>;

export const startLink = (kurzname?: string): string | undefined =>
  kurzname && Object.prototype.hasOwnProperty.call(START_LINKS, kurzname)
    ? START_LINKS[kurzname as keyof typeof START_LINKS]
    : undefined;

/**
 * Fassung „Depot da, noch leer“ (Hebel CV-LEER, 06.11.2026). ManyChat schickt nach der Treppe
 * („Halal investieren heißt: mindestens 1 € steckt in einer Halal-Anlage“) mit ?src=dmleer<wort>
 * oder fbleer<wort> hierher. Diese Leute haben ein Depot, ihnen fehlt die erste Einzahlung; bei
 * Scalable zählt erst die Einzahlung ab 1 € (belege/scalable/99-cv3-…-fanny-antwort-lead-sale.txt),
 * und 50 von 76 Anmeldungen kamen nie so weit. Darum hier kein Eröffnungsvideo, sondern drei Schritte.
 * Belege: data/conversion/2026-11-04-ein-euro-je-depot.md im Vault (Sparplan ab 1 € bei Scalable,
 * Traders Place, Smartbroker+; Überweisung ab 1 € schaltet nur bei Scalable belegt das Depot frei).
 */
export const LEER_QUELLE = /^(?:dm|fb)leer[a-z0-9]*$/;

export const istLeerQuelle = (src: string | null | undefined): boolean => !!src && LEER_QUELLE.test(src);
