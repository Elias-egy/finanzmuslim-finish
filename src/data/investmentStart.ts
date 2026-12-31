import { START_LINKS } from "@/data/startLinks";
import { kurznameZurueckgestellt } from "@/data/land/zurueckgestellt";

export { LEER_QUELLE, istLeerQuelle } from "@/data/startLinks";

/**
 * Inhalte der Startseiten /dein-investmentstart (Scalable) und
 * /dein-investmentstart/<kurzname> (alle anderen Partner).
 *
 * Eine Seite, viele Partner: Aufbau, Video, Sticky-Leiste und Pflichthinweise
 * sind überall gleich. Hier steht nur, was je Partner anders ist. Zahlen kommen
 * aus den Vergleichsdaten (Stand der Vergleiche), nichts ist geschätzt.
 *
 * Das Einrichtungsvideo zeigt Scalable Capital. Für andere Depots läuft
 * dasselbe Video mit einem Hinweis darunter; Girokonten zeigen stattdessen
 * die drei Schritte zur Kontoeröffnung. Steuersoftware (art "steuer") zeigt
 * drei Schritte zur Erklärung und hat keine Halal-Merkmale.
 */

export type StartArt = "depot" | "girokonto" | "krypto" | "steuer" | "app";

/**
 * Das Depot-Video der Startseiten, selbst gehostet (Elias, 15.09.2026: direkt eingebettet konvertiert deutlich besser
 * als YouTube). Auch im Depot-Aufruf der Freebies unter der Nummer 1 (Elias, 31.10.2026, MC7d13d: „wenn es direkt
 * eingebaut ist“).
 */
export const STARTVIDEO = { src: "/videos/investmentstart.mp4", poster: "/videos/investmentstart-poster.webp" };

export type StartPartner = {
  kurzname: string;
  anbieter: string;
  /** Kurzer Name für Knopf und Etikett, z. B. „Scalable“. */
  kurz: string;
  /** Domain für das Logo (logo.dev). */
  domain: string;
  /** Hauptfarbe aus dem Logo gemessen (15.09.2026), nur als kleines Detail im Hero. */
  markenfarbe: string;
  art: StartArt;
  /** Pfad der Startseite. */
  pfad: string;
  /** Affiliate-Link. `{SUBID}` wird durch Quelle und Position ersetzt, sonst unverändert. */
  link: string;
  /** Risikohinweis des Anbieters, nur bei Depots. */
  risikoUrl?: string;
  /**
   * Pflichthinweis aus den Teilnahmebedingungen des Partnerprogramms (justTRADE, Finst).
   * Steht wörtlich und in Textgröße unter den Fakten.
   */
  pflichthinweis?: string;
  /** Überschrift in zwei Teilen, der zweite Teil ist hervorgehoben. */
  titel: [string, string];
  /** Knopftext der Aufrufe. */
  knopf: string;
  /** Hinweis unter dem Video. Fehlt bei Scalable, weil das Video Scalable zeigt. */
  videoHinweis: boolean;
  /** Kleine Leiste unter dem Hero. */
  chips: string[];
  fakten: { titel: string; text: string }[];
  checkliste: { titel: string; text: string }[];
  checklisteTitel: [string, string];
  faqs: { q: string; a: string }[];
  /** Girokonten und Krypto: Schritte statt Video. */
  schritte?: { titel: string; text: string }[];
  /**
   * true: Für dieses Land fehlt der Anbieter-Beleg, dass das Guthaben auf dem Verrechnungskonto ohne Zinsen bleibt
   * (DACH1, Scalable Österreich). Die Seite sagt dann nie „Halal-Depot“, „zinsfrei“ oder „riba-frei“.
   */
  zinsBelegFehlt?: boolean;
};

const allgemeineFaq = {
  q: "Kostet mich der Link etwas?",
  a: "Nein. Konditionen, Gebühren und App sind identisch. Der Anbieter gibt lediglich einen Teil an mich weiter, statt alles zu behalten.",
};

const boerseFaq = {
  q: "Mein Umfeld sagt, Börse ist haram.",
  a: "Pauschal stimmt das nicht. Entscheidend ist, WAS du kaufst. Es gibt klare Gelehrten-Standards (AAOIFI), nach denen Anlagen geprüft werden. Genau dafür gibt es Shariah-Boards, und genau das erkläre ich in meinen Inhalten.",
};

const derivate = {
  titel: "Finger weg von Derivaten, Optionsscheinen und Hebelprodukten.",
  text: "Übermäßige Unsicherheit (Gharar), unabhängig vom Broker nicht islamkonform.",
};

export const startPartner: StartPartner[] = [
  {
    kurzname: "smartsteuer",
    anbieter: "smartsteuer",
    kurz: "smartsteuer",
    domain: "smartsteuer.de",
    markenfarbe: "#5F6FFF",
    art: "steuer",
    pfad: "/dein-investmentstart/smartsteuer",
    link: START_LINKS["smartsteuer"],
    titel: ["Deine Steuererklärung,", "auch mit Kapitalerträgen."],
    knopf: "Bei smartsteuer starten \u2192",
    videoHinweis: false,
    chips: ["Anlage KAP", "Zahlen erst bei Abgabe", "Auch am Handy", "Daten vom Finanzamt"],
    schritte: [
      { titel: "Im Browser starten", text: "smartsteuer läuft direkt im Browser, auch am Handy, ohne Download." },
      { titel: "Daten vom Finanzamt abholen", text: "Im Bereich „vorausgefüllte Steuererklärung“ holst du die Daten ab, die dem Finanzamt schon vorliegen." },
      { titel: "Erstattung sehen, dann abgeben", text: "Bezahlt wird erst im Bereich Abgabe, also am Ende." },
    ],
    fakten: [
      {
        titel: "Kapitalerträge inklusive",
        text: "Laut smartsteuer unterstützt das Programm unter anderem Kapitalanleger, Vermieter und Selbständige. Dividenden und Gewinne aus Verkäufen trägst du in die Anlage KAP ein.",
      },
      {
        titel: "Zahlen erst bei Abgabe",
        text: "Du füllst alles aus und siehst deine Erstattung, bevor du bezahlst. Der Preis liegt bei 39,99 € je Steuerjahr, inklusive Mehrwertsteuer.",
      },
      {
        titel: "Bis zu fünf Abgaben",
        text: "Eine Lizenz gilt für fünf Abgaben im selben Steuerjahr. Geteilt mit der Familie sind das rund 8 € je Person.",
      },
    ],
    checklisteTitel: ["2 Punkte für deine Erträge", "in der Steuererklärung"],
    checkliste: [
      {
        titel: "Auslandsdepot: Die Anlage KAP füllst du selbst aus.",
        text: "Ausländische Broker führen keine deutsche Abgeltungsteuer ab. Zinsen, Dividenden und Verkaufsgewinne trägst du selbst ein.",
      },
      {
        titel: "Krypto zählt anders als Aktien.",
        text: "Gewinne aus Krypto sind private Veräußerungsgeschäfte, keine Kapitalerträge. Nach einem Jahr Haltedauer sind sie steuerfrei, davor nicht.",
      },
    ],
    faqs: [
      allgemeineFaq,
      {
        q: "Gibt es kostenlose Alternativen?",
        a: "Ja. Mein ELSTER und CHECK24 Steuer kosten nichts. Im Steuersoftware-Vergleich stehen beide neben smartsteuer, mit Preis, Kapitalerträgen und Zahlungszeitpunkt.",
      },
      {
        q: "Wann zahle ich bei smartsteuer?",
        a: "Erst im Bereich Abgabe. Vorher füllst du alles aus und siehst, was zurückkommt. Bezahlen geht per PayPal, Lastschrift oder Karte.",
      },
    ],
  },
  {
    kurzname: "wiso-steuer",
    anbieter: "WISO Steuer",
    kurz: "WISO Steuer",
    domain: "buhl.de",
    markenfarbe: "#023E84",
    art: "steuer",
    pfad: "/dein-investmentstart/wiso-steuer",
    link: START_LINKS["wiso-steuer"],
    titel: ["Deine Steuererklärung", "mit Depot-Import."],
    knopf: "Bei WISO Steuer starten \u2192",
    videoHinweis: false,
    chips: ["Anlage KAP", "Zahlen erst bei Abgabe", "Web, App, Download", "Bis zu 5 Erklärungen"],
    schritte: [
      { titel: "Kostenlos ausprobieren", text: "Du kannst alles ausfüllen, bevor du etwas bezahlst." },
      { titel: "Daten vom Finanzamt abrufen", text: "Der Steuer-Abruf füllt deine Erklärung automatisch vor, laut WISO ein kostenloser Service." },
      { titel: "Erst bei der Abgabe bezahlen", text: "Bezahlt wird, wenn du die Erklärung abgibst, per PayPal, Kreditkarte oder Lastschrift." },
    ],
    fakten: [
      {
        titel: "Depot-Daten und Anlage KAP",
        text: "Laut WISO Steuer importiert das Programm deine Depot-Daten automatisch und erledigt die Anlage KAP für dich.",
      },
      {
        titel: "Zahlen erst bei Abgabe",
        text: "Du probierst alles kostenlos aus. Das Vorteils-Abo kostet 35,99 € im Jahr und verlängert sich automatisch, der Einzelkauf 45,99 €.",
      },
      {
        titel: "Auf jedem Gerät",
        text: "WISO Steuer läuft im Web, als Download für Windows und Mac sowie als App für iOS und Android. Eine Lizenz gilt für bis zu 5 Erklärungen.",
      },
    ],
    checklisteTitel: ["2 Punkte für deine Erträge", "in der Steuererklärung"],
    checkliste: [
      {
        titel: "Auslandsdepot: Die Anlage KAP füllst du selbst aus.",
        text: "Ausländische Broker führen keine deutsche Abgeltungsteuer ab. Zinsen, Dividenden und Verkaufsgewinne trägst du selbst ein.",
      },
      {
        titel: "Krypto zählt anders als Aktien.",
        text: "Gewinne aus Krypto sind private Veräußerungsgeschäfte, keine Kapitalerträge. Nach einem Jahr Haltedauer sind sie steuerfrei, davor nicht.",
      },
    ],
    faqs: [
      allgemeineFaq,
      {
        q: "Abo oder Einzelkauf?",
        a: "Das Vorteils-Abo kostet 35,99 € im Jahr und verlängert sich automatisch. Der Einzelkauf kostet 45,99 € und endet nach der Erklärung. Wer nur einmal abgibt, fährt mit dem Einzelkauf besser.",
      },
      {
        q: "Gibt es kostenlose Alternativen?",
        a: "Ja. Mein ELSTER und CHECK24 Steuer kosten nichts. Im Steuersoftware-Vergleich stehen beide neben WISO Steuer, mit Preis, Kapitalerträgen und Zahlungszeitpunkt.",
      },
    ],
  },
  {
    kurzname: "steuersparerklaerung",
    anbieter: "SteuerSparErklärung",
    kurz: "SteuerSparErklärung",
    domain: "steuertipps.de",
    markenfarbe: "#0057FA",
    art: "steuer",
    pfad: "/dein-investmentstart/steuersparerklaerung",
    link: START_LINKS["steuersparerklaerung"],
    titel: ["Deine Steuererklärung,", "auch mit Kapitalerträgen."],
    knopf: "Bei SteuerSparErklärung starten \u2192",
    videoHinweis: false,
    chips: ["Anlage KAP", "Daten vom Finanzamt", "Windows, Mac, Online", "Ab 34,95 €"],
    schritte: [
      { titel: "Fassung wählen", text: "Die Standardfassung kostet ab 34,95 €, die Fassung plus ab 45,95 € und die für Selbstständige ab 94,95 €." },
      { titel: "Daten vom Finanzamt übernehmen", text: "Über ELSTER holst du die gemeldeten Daten, zum Beispiel Lohnsteuerbescheinigung und Rentenbezugsmitteilung." },
      { titel: "Ausfüllen und abgeben", text: "Die Anlage KAP trägst du für deine Kapitalerträge selbst ein." },
    ],
    fakten: [
      {
        titel: "Kapitalerträge inklusive",
        text: "Das Programm fragt nach der Anlage KAP für Kapitalerträge. Dividenden und Gewinne aus Verkäufen trägst du dort ein.",
      },
      {
        titel: "Daten vom Finanzamt",
        text: "Die vom Arbeitgeber, Rententräger und Versicherungen gemeldeten Daten lassen sich über ELSTER in das Programm übernehmen.",
      },
      {
        titel: "Auf jedem Gerät",
        text: "Das Programm läuft am PC, Mac, Tablet und Smartphone. Die Standardfassung erlaubt eine Abgabe je Lizenz, die Fassung plus bis zu fünf.",
      },
    ],
    checklisteTitel: ["2 Punkte für deine Erträge", "in der Steuererklärung"],
    checkliste: [
      {
        titel: "Auslandsdepot: Die Anlage KAP füllst du selbst aus.",
        text: "Ausländische Broker führen keine deutsche Abgeltungsteuer ab. Zinsen, Dividenden und Verkaufsgewinne trägst du selbst ein.",
      },
      {
        titel: "Krypto zählt anders als Aktien.",
        text: "Gewinne aus Krypto sind private Veräußerungsgeschäfte, keine Kapitalerträge. Nach einem Jahr Haltedauer sind sie steuerfrei, davor nicht.",
      },
    ],
    faqs: [
      allgemeineFaq,
      {
        q: "Gibt es kostenlose Alternativen?",
        a: "Ja. Mein ELSTER und CHECK24 Steuer kosten nichts. Im Steuersoftware-Vergleich stehen beide neben der SteuerSparErklärung, mit Preis, Kapitalerträgen und Zahlungszeitpunkt.",
      },
      {
        q: "Wann zahle ich bei der SteuerSparErklärung?",
        a: "Laut unserem Vergleich vor dem Ausfüllen. Die Fassungen und Preise stehen in der Tabelle.",
      },
    ],
  },
  {
    kurzname: "wundertax",
    anbieter: "wundertax",
    kurz: "wundertax",
    domain: "wundertax.de",
    markenfarbe: "#0057FA",
    art: "steuer",
    pfad: "/dein-investmentstart/wundertax",
    link: START_LINKS["wundertax"],
    titel: ["Deine Steuererklärung,", "auch mit Kapitalerträgen."],
    knopf: "Bei wundertax starten \u2192",
    videoHinweis: false,
    chips: ["Anlage KAP", "Zahlen erst bei Abgabe", "Web, iOS, Android", "Ab 34,99 €"],
    schritte: [
      { titel: "Im Browser oder in der App starten", text: "wundertax läuft im Browser und als App für iOS und Android." },
      { titel: "Ausfüllen, ohne zu zahlen", text: "Die Gebühr fällt erst an, wenn du die ausgefüllte Erklärung ans Finanzamt schickst." },
      { titel: "Abgeben", text: "Eine Erklärung kostet 34,99 €, zusammen veranlagt 49,99 €." },
    ],
    fakten: [
      {
        titel: "Kapitalerträge inklusive",
        text: "Laut wundertax entfällt das Ausfüllen der Formulare, auch der Anlage KAP.",
      },
      {
        titel: "Zahlen erst bei Abgabe",
        text: "Die Gebühr fällt erst an, wenn du die ausgefüllte Erklärung ans Finanzamt schickst. Pakete für drei und vier Erklärungen sind günstiger.",
      },
      {
        titel: "Auch für Selbstständige",
        text: "wundertax erstellt Einkommensteuer, Einnahmenüberschussrechnung und Umsatzsteuer automatisch.",
      },
    ],
    checklisteTitel: ["2 Punkte für deine Erträge", "in der Steuererklärung"],
    checkliste: [
      {
        titel: "Auslandsdepot: Die Anlage KAP füllst du selbst aus.",
        text: "Ausländische Broker führen keine deutsche Abgeltungsteuer ab. Zinsen, Dividenden und Verkaufsgewinne trägst du selbst ein.",
      },
      {
        titel: "Krypto zählt anders als Aktien.",
        text: "Gewinne aus Krypto sind private Veräußerungsgeschäfte, keine Kapitalerträge. Nach einem Jahr Haltedauer sind sie steuerfrei, davor nicht.",
      },
    ],
    faqs: [
      allgemeineFaq,
      {
        q: "Gibt es kostenlose Alternativen?",
        a: "Ja. Mein ELSTER und CHECK24 Steuer kosten nichts. Im Steuersoftware-Vergleich stehen beide neben anderen Programmen, mit Preis, Kapitalerträgen und Zahlungszeitpunkt.",
      },
      {
        q: "Wann zahle ich bei wundertax?",
        a: "Erst, wenn du die ausgefüllte Erklärung ans Finanzamt schickst. Vorher füllst du alles aus.",
      },
    ],
  },
  {
    kurzname: "kraken",
    anbieter: "Kraken",
    kurz: "Kraken",
    domain: "kraken.com",
    markenfarbe: "#5741D9",
    art: "krypto",
    pfad: "/dein-investmentstart/kraken",
    link: START_LINKS["kraken"],
    titel: ["In 10 Minuten steht", "dein Krypto-Konto."],
    knopf: "Bei Kraken starten \u2192",
    videoHinweis: false,
    chips: ["Echte Coins", "Eigene Wallet", "600+ Coins", "MiCA-Lizenz"],
    schritte: [
      { titel: "Konto er\u00f6ffnen", text: "E-Mail best\u00e4tigen, dann Foto-Ident mit dem Ausweis. Dauert rund 10 Minuten." },
      { titel: "Auto Earn prüfen", text: "In den Kontoeinstellungen muss Auto Earn aus sein, bevor du einzahlst. Dann bleiben deine Coins ohne Zins." },
      { titel: "Erste Coins kaufen", text: "Ab 1 \u20ac per Echtzeit\u00fcberweisung, PayPal oder Karte. Danach auf deine eigene Wallet \u00fcbertragbar." },
    ],
    fakten: [
      {
        titel: "Echte Coins, keine Zertifikate",
        text: "Du kaufst den Coin selbst und kannst ihn auf eine eigene Wallet \u00fcbertragen. Kein ETP, kein Zertifikat auf den Kurs.",
      },
      {
        titel: "Ohne Zinsen nutzbar",
        text: "Auto Earn l\u00e4uft bei Kraken nur, wenn du es selbst einschaltest. Lass es aus, dann bleiben Guthaben und Coins ohne Zins.",
      },
      {
        titel: "600+ Coins, Sparplan ab 1 \u20ac",
        text: "MiCA-Lizenz aus Irland, Gesamtkosten 12,47 \u20ac pro 500 \u20ac, Auszahlung von Bitcoin f\u00fcr 1,00 \u20ac.",
      },
    ],
    checklisteTitel: ["2 Regeln halten dein Kraken-Konto", "riba-frei"],
    checkliste: [
      {
        titel: "Auto Earn aus lassen.",
        text: "Kraken startet Pr\u00e4mienprogramme erst, wenn du sie einschaltest. Den Schalter findest du in den Kontoeinstellungen.",
      },
      {
        titel: "Kein Margin, kein Futures-Handel.",
        text: "Kraken bietet beides an. Beides l\u00e4uft \u00fcber Kredit und Zins, das Konto funktioniert ohne.",
      },
    ],
    faqs: [
      allgemeineFaq,
      {
        q: "Warum ist bei Kraken kein Video?",
        a: "Das Einrichtungsvideo zeigt ein Depot. Bei Kraken sind es drei Schritte, die oben stehen: Konto er\u00f6ffnen, Auto Earn pr\u00fcfen, erste Coins kaufen.",
      },
      {
        q: "Ist Kraken halal nutzbar?",
        a: "Mit den 2 Regeln aus der Checkliste. Du besitzt echte Coins, kannst sie auf deine eigene Wallet holen, und ohne Auto Earn, Margin und Futures f\u00e4llt kein Zins an.",
      },
    ],
  },
  {
    kurzname: "scalable",
    anbieter: "Scalable Capital",
    kurz: "Scalable",
    domain: "scalable.capital",
    markenfarbe: "#22DFCF",
    art: "depot",
    pfad: "/dein-investmentstart",
    link: START_LINKS["scalable"],
    risikoUrl: "https://de.scalable.capital/risiko",
    titel: ["In 10 Minuten steht", "dein Halal-Depot."],
    knopf: "Halal investieren →",
    videoHinweis: false,
    chips: ["Aktien", "ETFs", "Gold", "Krypto"],
    fakten: [
      {
        titel: "Große Auswahl islamkonformer Anlagen",
        text: "Bei Scalable ist eine große Auswahl auffindbar: mehrere Shariah-geprüfte Aktien-ETFs, ein Sukuk-ETF und zertifizierte Gold-ETCs.",
      },
      {
        titel: "Mehrere Halal-Aktien-ETFs handelbar",
        text: "Bei Scalable sind mehrere Shariah-geprüfte Aktien-ETFs handelbar, darunter auch ein aktiv gemanagter globaler Shariah-ETF. Diese Auswahl gibt es bei vielen deutschen Brokern nicht.",
      },
      {
        titel: "Start ab 1 €, Depot kostenlos",
        text: "Kostenloses Depot (FREE), Sparpläne ab 1 €, keine Mindestanlage. Du brauchst kein Vermögen, um anzufangen.",
      },
    ],
    checklisteTitel: ["2 Einstellungen machen dein Scalable-Depot", "riba-frei"],
    checkliste: [
      {
        titel: "Tagesgeldkonto nicht aktivieren.",
        text: "Das separate „Scalable Overnight“-Tagesgeld bringt Zinsen (Riba). Einfach nie aktivieren.",
      },
      derivate,
    ],
    faqs: [
      {
        q: "Kostet mich der Link etwas?",
        a: "Nein. Konditionen, Gebühren, App: alles identisch. Scalable teilt lediglich einen Teil mit mir, statt alles zu behalten.",
      },
      {
        q: "Ich habe schon ein Depot. Bringt mir das was?",
        a: "Ein Zweitdepot ist kostenlos und in 10 Minuten eröffnet. Fakt: Bei Scalable sind islamkonforme Anlagen handelbar, die es bei vielen deutschen Brokern nicht gibt. Darunter mehrere Shariah-geprüfte Aktien-ETFs und ein aktiv gemanagter globaler Shariah-ETF.",
      },
      {
        q: "Ist Scalable überhaupt halal nutzbar?",
        a: "Ja, mit den 2 Regeln aus der Checkliste oben. Genau deshalb erkläre ich sie dir, bevor du startest.",
      },
      boerseFaq,
    ],
  },
  {
    kurzname: "scalable-krypto",
    anbieter: "Scalable Capital",
    kurz: "Scalable",
    domain: "scalable.capital",
    markenfarbe: "#22DFCF",
    art: "krypto",
    pfad: "/dein-investmentstart/scalable-krypto",
    link: START_LINKS["scalable-krypto"],
    risikoUrl: "https://de.scalable.capital/risiko",
    titel: ["In 10 Minuten steht", "dein Krypto-Zugang."],
    knopf: "Bei Scalable starten →",
    videoHinweis: false,
    chips: ["Krypto-ETPs", "32 Kryptowährungen", "Sparplan ab 1 €", "Ohne Wallet"],
    schritte: [
      { titel: "Depot eröffnen", text: "Krypto läuft bei Scalable über ETPs im Scalable Broker, im selben Depot wie Aktien und ETFs." },
      { titel: "Preismodell wählen", text: "FREE: 0,99 € je Trade und 0,99 % Aufschlag auf den Spread. PRIME+: 4,99 € im Monat, Trades ab 250 € kostenlos, 0,69 % Aufschlag." },
      { titel: "Erste Anteile kaufen", text: "Sparpläne gehen ab 1 €, jede Sparplanausführung kostet 0 €." },
    ],
    fakten: [
      {
        titel: "Keine echten Coins",
        text: "Scalable bietet Krypto nur als ETPs an. Das sind Wertpapiere eines Emittenten, die den Kurs abbilden. Die Coins dahinter verwahrt der Emittent, eine eigene Wallet hast du nicht.",
      },
      {
        titel: "32 Kryptowährungen",
        text: "Bitcoin, Ethereum, Solana und weitere, zusammen 32 Kryptowährungen als ETPs.",
      },
      {
        titel: "Handel zu Börsenzeiten",
        text: "ETPs laufen über regulierte Börsen. Kaufen und verkaufen geht nur, solange die Börse offen ist, nicht rund um die Uhr.",
      },
    ],
    checklisteTitel: ["3 Regeln halten dein Scalable-Krypto", "riba-frei"],
    checkliste: [
      {
        titel: "Tagesgeldkonto nicht aktivieren.",
        text: "Das separate Tagesgeld bringt Zinsen (Riba). Einfach nie aktivieren.",
      },
      {
        titel: "ETPs ohne Staking nehmen.",
        text: "Manche Krypto-ETPs zahlen Staking Rewards von 3 bis 5 % im Jahr. Nimm die Variante ohne Staking.",
      },
      derivate,
    ],
    faqs: [
      allgemeineFaq,
      {
        q: "Sind Krypto-ETPs dasselbe wie echte Coins?",
        a: "Nein. Du kaufst ein Wertpapier des Emittenten, rechtlich eine Inhaberschuldverschreibung. Geht der Emittent pleite und reicht die Besicherung nicht, kann das Geld weg sein. Wer echte Coins will, nimmt einen Anbieter mit eigener Wallet.",
      },
      {
        q: "Warum ist hier kein Video?",
        a: "Das Einrichtungsvideo zeigt ein Depot. Für Krypto sind es drei Schritte, die oben stehen: Depot eröffnen, Preismodell wählen, erste Anteile kaufen.",
      },
    ],
  },
  {
    kurzname: "traders-place",
    anbieter: "Traders Place",
    kurz: "Traders Place",
    domain: "tradersplace.de",
    markenfarbe: "#12A391",
    art: "depot",
    pfad: "/dein-investmentstart/traders-place",
    link: START_LINKS["traders-place"],
    titel: ["In 10 Minuten steht", "dein Halal-Depot."],
    knopf: "Bei Traders Place eröffnen →",
    videoHinweis: true,
    chips: ["Aktien", "ETFs", "Gold", "Sukuk"],
    fakten: [
      {
        titel: "18 von 22 Halal-Anlagen aus unserer Liste",
        // Zahlen wie im Depot-Vergleich (brokerVergleich.ts, Wertpapiersuche Traders Place, Stand 16.10.2026).
        // Die Seite sagte bis 03.11.2026 „alle 12“ und „alle 3“, der Vergleich daneben „9 von 12“ und „2 von 3“ (Fund CV1).
        text: "Laut der Wertpapiersuche von Traders Place sind 9 von 12 Halal-ETFs und Fonds, 2 von 3 Sukuk und alle 7 Gold- und Silber-ETCs aus unserem Vergleich handelbar.",
      },
      {
        titel: "Guthaben ohne Zinsen",
        text: "Dein Guthaben liegt ohne Verzinsung, und ein Wertpapierkredit wird dir nach der Eröffnung nicht eingeräumt.",
      },
      {
        titel: "Depot kostenlos, Sparplan ab 1 €",
        text: "Keine Depotgebühr, ETF-Sparpläne ohne Ausführungskosten, Sparraten von 1 € bis 7.500 €.",
      },
    ],
    checklisteTitel: ["2 Regeln halten dein Traders-Place-Depot", "riba-frei"],
    checkliste: [
      {
        titel: "Kein Tagesgeld dazubuchen.",
        text: "Traders Place bietet zusätzlich ein verzinstes Tagesgeld an. Das Depot funktioniert ohne. Einfach nicht abschließen.",
      },
      derivate,
    ],
    faqs: [
      allgemeineFaq,
      {
        q: "Warum zeigt das Video Scalable Capital?",
        a: "Das Video zeigt die Einrichtung am Beispiel Scalable. Kontoeröffnung, Ausweis bestätigen, Geld einzahlen und erste Anlage wählen laufen bei Traders Place genauso ab, nur die Menüs heißen anders.",
      },
      {
        q: "Ist Traders Place halal nutzbar?",
        a: "Ja, mit den 2 Regeln aus der Checkliste oben. Guthaben wird nicht verzinst, und kein Kredit wird automatisch eingeräumt.",
      },
      boerseFaq,
    ],
  },
  {
    kurzname: "traders-place-krypto",
    anbieter: "Traders Place",
    kurz: "Traders Place",
    domain: "tradersplace.de",
    markenfarbe: "#12A391",
    art: "krypto",
    pfad: "/dein-investmentstart/traders-place-krypto",
    link: START_LINKS["traders-place-krypto"],
    titel: ["In 10 Minuten steht", "dein Krypto-Konto."],
    knopf: "Bei Traders Place starten →",
    videoHinweis: false,
    chips: ["Echte Coins", "59 Kryptowerte", "24/7 Handel", "Wallet im Depot"],
    schritte: [
      { titel: "Depot eröffnen", text: "Krypto läuft bei Traders Place im selben Depot wie Aktien und ETFs." },
      { titel: "Wallet freischalten", text: "In der App oder im Web-Portal schaltest du die Krypto-Wallet mit wenigen Klicks frei. Sie ist Teil deines Depots." },
      { titel: "Erste Coins kaufen", text: "Je Order 0,9 % vom Kurswert. Unter 500 € kommt 1 € Zuschlag dazu." },
    ],
    fakten: [
      {
        titel: "Echte Coins, verwahrt in Deutschland",
        text: "Du kaufst echte Kryptowerte, verwahrt bei der Tangany GmbH unter BaFin-Aufsicht. Auf eine eigene Wallet übertragen kannst du sie nicht.",
      },
      {
        titel: "Ohne Zinsen",
        text: "Das Verrechnungskonto hat laut Preisverzeichnis 0 % Guthabenzins.",
      },
      {
        titel: "Nur mit Wohnsitz in Deutschland",
        text: "Den Kryptohandel bietet Traders Place derzeit nur Kunden mit Wohnsitz in Deutschland an.",
      },
    ],
    checklisteTitel: ["2 Regeln halten dein Traders-Place-Konto", "riba-frei"],
    checkliste: [
      {
        titel: "Kein Tagesgeld dazubuchen.",
        text: "Traders Place bietet zusätzlich ein verzinstes Tagesgeld an. Das Depot funktioniert ohne. Einfach nicht abschließen.",
      },
      {
        titel: "Keine Derivate auf Kryptos.",
        text: "Traders Place führt auch Zertifikate und Optionsscheine. Kauf den Coin selbst, kein Papier auf den Kurs.",
      },
    ],
    faqs: [
      allgemeineFaq,
      {
        q: "Warum ist hier kein Video?",
        a: "Das Einrichtungsvideo zeigt ein Depot. Bei Traders Place sind es drei Schritte, die oben stehen: Depot eröffnen, Wallet freischalten, erste Coins kaufen.",
      },
      {
        q: "Kann ich meine Coins auf eine eigene Wallet holen?",
        a: "Nein. Laut Preisverzeichnis von Traders Place ist die Ein- oder Auslieferung auf eigene Wallets nicht möglich. Wer seine Coins selbst verwahren will, braucht einen Anbieter mit Auszahlung.",
      },
    ],
  },
  {
    kurzname: "dkb-depot",
    anbieter: "DKB",
    kurz: "DKB",
    domain: "dkb.de",
    markenfarbe: "#1283E0",
    art: "depot",
    pfad: "/dein-investmentstart/dkb-depot",
    link: START_LINKS["dkb-depot"],
    titel: ["In 10 Minuten steht", "dein Halal-Depot."],
    knopf: "Bei DKB eröffnen →",
    videoHinweis: true,
    chips: ["Aktien", "ETFs", "Fonds", "Sparpläne"],
    fakten: [
      {
        titel: "Depot und Girokonto aus einer Hand",
        text: "Das DKB-Depot rechnet über das DKB-Girokonto ab. Das Guthaben dort liegt ohne Zinsen, du brauchst kein Tagesgeld.",
      },
      {
        titel: "Keine Depotgebühr",
        text: "Das Depot kostet nichts. Eine Order kostet 10 €, ein ETF-Sparplan 1,50 € je Ausführung.",
      },
      {
        titel: "Sparpläne ab 25 €",
        text: "Sparraten von 25 € bis 5.000 €, monatlich, zweimonatlich, vierteljährlich, halbjährlich oder jährlich.",
      },
    ],
    checklisteTitel: ["2 Regeln halten dein DKB-Depot", "riba-frei"],
    checkliste: [
      {
        titel: "Kein Tagesgeld und keinen Dispo nutzen.",
        text: "Die DKB bietet Tagesgeld und einen Dispositionskredit an. Beides bringt Zinsen ins Spiel. Das Depot funktioniert ohne.",
      },
      derivate,
    ],
    faqs: [
      allgemeineFaq,
      {
        q: "Warum zeigt das Video Scalable Capital?",
        a: "Das Video zeigt die Einrichtung am Beispiel Scalable. Kontoeröffnung, Ausweis bestätigen, Geld einzahlen und erste Anlage wählen laufen bei der DKB genauso ab, nur die Menüs heißen anders.",
      },
      {
        q: "Welche Halal-ETFs gibt es bei der DKB?",
        a: "Welche Anlagen aus unserer Halal-Liste bei der DKB kaufbar sind, prüfen wir gerade Anlage für Anlage. Den aktuellen Stand siehst du im Depot-Vergleich.",
      },
      boerseFaq,
    ],
  },
  {
    kurzname: "finvesto",
    anbieter: "finvesto",
    kurz: "finvesto",
    domain: "finvesto.de",
    markenfarbe: "#86B300",
    art: "depot",
    pfad: "/dein-investmentstart/finvesto",
    link: START_LINKS["finvesto"],
    titel: ["In 10 Minuten steht", "dein Halal-Depot."],
    knopf: "Bei finvesto eröffnen →",
    videoHinweis: true,
    chips: ["Fonds", "ETFs", "Sukuk", "Sparpläne"],
    fakten: [
      {
        titel: "Halal-Fonds und Sukuk kaufbar",
        text: "Laut finvesto sind mindestens 4 der 12 Halal-ETFs und Fonds sowie einer der 3 Sukuk aus unserem Vergleich kaufbar.",
      },
      {
        titel: "Guthaben ohne Zinsen",
        text: "Das Guthaben auf dem Abrechnungskonto wird nicht verzinst.",
      },
      {
        titel: "Sparpläne ohne Mindestbetrag",
        text: "Sparpläne gehen ohne Mindestrate. Die Depotgebühr liegt bei 46 € im Jahr, Käufe kosten 0,2 %.",
      },
    ],
    checklisteTitel: ["2 Regeln halten dein finvesto-Depot", "riba-frei"],
    checkliste: [
      {
        titel: "Kein Tagesgeld oder Festgeld dazubuchen.",
        text: "finvesto bietet verzinste Anlagen an. Dein Depot funktioniert ohne. Einfach nicht abschließen.",
      },
      derivate,
    ],
    faqs: [
      allgemeineFaq,
      {
        q: "Warum zeigt das Video Scalable Capital?",
        a: "Das Video zeigt die Einrichtung am Beispiel Scalable. Kontoeröffnung, Ausweis bestätigen, Geld einzahlen und erste Anlage wählen laufen bei finvesto genauso ab, nur die Menüs heißen anders.",
      },
      {
        q: "Für wen passt finvesto?",
        a: "Für alle, die vor allem in Fonds sparen wollen. Einzelaktien-Sparpläne gibt es dort nicht, und die Depotgebühr ist höher als bei Neobrokern.",
      },
      boerseFaq,
    ],
  },
  {
    kurzname: "dkb-girokonto",
    anbieter: "DKB",
    kurz: "DKB",
    domain: "dkb.de",
    markenfarbe: "#1283E0",
    art: "girokonto",
    pfad: "/dein-investmentstart/dkb-girokonto",
    link: START_LINKS["dkb-girokonto"],
    titel: ["Dein zinsfreies", "Girokonto."],
    knopf: "Bei DKB eröffnen →",
    videoHinweis: false,
    chips: ["0 € ab 700 € Geldeingang", "Visa-Debitkarte", "Apple Pay", "Kontowechsel"],
    schritte: [
      { titel: "Antrag online ausfüllen", text: "Name, Adresse, Steuer-ID. Dauert ein paar Minuten." },
      { titel: "Per Video-Ident bestätigen", text: "Ausweis in die Kamera halten, fertig." },
      { titel: "App einrichten", text: "Die Karte kommt per Post, danach Apple Pay einrichten." },
    ],
    fakten: [
      {
        titel: "Guthaben ohne Zinsen",
        text: "Das Girokonto wird nicht verzinst. Du musst nichts abschalten.",
      },
      {
        titel: "Karte ohne Kreditrahmen",
        text: "Die Visa-Debitkarte bucht direkt vom Konto ab, ohne Kreditrahmen und ohne Teilzahlung.",
      },
      {
        titel: "Kostenlos ab 700 € Geldeingang",
        text: "Bei mindestens 700 € Geldeingang im Monat oder unter 28 kostet die Kontoführung nichts, sonst 4,50 €. Weltweit an rund 49.750 Automaten Geld abheben, Kontowechsel-Service inklusive.",
      },
    ],
    checklisteTitel: ["2 Regeln halten dein DKB-Konto", "riba-frei"],
    checkliste: [
      {
        titel: "Keinen Dispo beantragen.",
        text: "Ein Dispositionskredit kostet Zinsen, sobald du ihn nutzt. Lass ihn einfach weg oder auf null.",
      },
      {
        titel: "Kein Tagesgeld und keine Kreditkarte mit Teilzahlung.",
        text: "Beides bringt Zinsen ins Spiel. Die Debitkarte reicht für alles im Alltag.",
      },
    ],
    faqs: [
      allgemeineFaq,
      {
        q: "Ist ein Girokonto überhaupt halal?",
        a: "Ein Girokonto ohne Zinsen und ohne genutzten Kredit ist nach den gängigen Gelehrten-Standards erlaubt. Entscheidend sind die 2 Regeln aus der Checkliste.",
      },
    ],
  },
  {
    kurzname: "n26",
    anbieter: "N26",
    kurz: "N26",
    domain: "n26.com",
    markenfarbe: "#36A18B",
    art: "girokonto",
    pfad: "/dein-investmentstart/n26",
    link: START_LINKS["n26"],
    titel: ["Dein zinsfreies", "Girokonto."],
    knopf: "Bei N26 eröffnen →",
    videoHinweis: false,
    chips: ["ab 0 € im Monat", "Mastercard", "Apple Pay", "Kein Dispo ab Start"],
    schritte: [
      { titel: "Antrag in der App", text: "Name, Adresse, Steuer-ID. Dauert ein paar Minuten." },
      { titel: "Per Video-Ident bestätigen", text: "Ausweis in die Kamera halten, alternativ Post-Ident." },
      { titel: "Loslegen", text: "Die Karte kommt per Post, danach Apple Pay einrichten." },
    ],
    fakten: [
      {
        titel: "Guthaben ohne Zinsen",
        text: "Das Konto wird nicht verzinst. Du musst nichts abschalten.",
      },
      {
        titel: "Kein Dispo ab Start",
        text: "Ein Dispositionskredit wird nicht automatisch eingeräumt, und die Mastercard bucht direkt vom Konto ab.",
      },
      {
        titel: "Tarife ab 0 €",
        text: "Standard kostet nichts, Smart 4,90 €, Go 9,90 € und Metal 16,90 € im Monat. Für die Eröffnung brauchst du keinen Mindestgeldeingang.",
      },
    ],
    checklisteTitel: ["2 Regeln halten dein N26-Konto", "riba-frei"],
    checkliste: [
      {
        titel: "Keinen Dispo oder Ratenkredit beantragen.",
        text: "N26 bietet beides in der App an. Beides kostet Zinsen. Einfach nicht beantragen.",
      },
      {
        titel: "Kein Tagesgeld aktivieren.",
        text: "Das N26-Tagesgeld bringt Zinsen. Dein Girokonto funktioniert ohne.",
      },
    ],
    faqs: [
      allgemeineFaq,
      {
        q: "Welcher N26-Tarif passt?",
        a: "Wir bewerten alle Tarife gleich: ohne Zinsen, ohne Dispo ab Start. Standard reicht für den Alltag, die höheren Tarife bringen mehr kostenlose Abhebungen und Extras.",
      },
      {
        q: "Ist ein Girokonto überhaupt halal?",
        a: "Ein Girokonto ohne Zinsen und ohne genutzten Kredit ist nach den gängigen Gelehrten-Standards erlaubt. Entscheidend sind die 2 Regeln aus der Checkliste.",
      },
    ],
  },
  {
    kurzname: "bbbank",
    anbieter: "BBBank",
    kurz: "BBBank",
    domain: "bbbank.de",
    markenfarbe: "#0050A0",
    art: "girokonto",
    pfad: "/dein-investmentstart/bbbank",
    link: START_LINKS["bbbank"],
    titel: ["Dein zinsfreies", "Girokonto."],
    knopf: "Bei BBBank eröffnen →",
    videoHinweis: false,
    chips: ["Filialen", "Visa-Debitkarte", "Apple Pay", "Kein Dispo ab Start"],
    schritte: [
      { titel: "Antrag online ausfüllen", text: "Name, Adresse, Steuer-ID. Dauert ein paar Minuten." },
      { titel: "Per Video- oder E-Ident bestätigen", text: "Ausweis in die Kamera halten oder mit dem Online-Ausweis." },
      { titel: "App einrichten", text: "Karte kommt per Post, Beratung gibt es auch in der Filiale." },
    ],
    fakten: [
      {
        titel: "Guthaben ohne Zinsen",
        text: "Das Girokonto wird nicht verzinst. Du musst nichts abschalten.",
      },
      {
        titel: "Kein Dispo ab Start",
        text: "Ein Dispositionskredit wird nicht automatisch eingeräumt, und die Visa-Debitkarte bucht direkt vom Konto ab.",
      },
      {
        titel: "Bank mit Filialen",
        text: "Kontoführung 2,95 € im Monat, dafür Filialen, Telefon und Chat. Bargeld einzahlen geht am Schalter.",
      },
    ],
    checklisteTitel: ["2 Regeln halten dein BBBank-Konto", "riba-frei"],
    checkliste: [
      {
        titel: "Keinen Dispo beantragen.",
        text: "Ein Dispositionskredit kostet Zinsen, sobald du ihn nutzt. Lass ihn einfach weg.",
      },
      {
        titel: "Kein Tagesgeld abschließen.",
        text: "Die BBBank bietet verzinstes Tagesgeld an. Dein Girokonto funktioniert ohne.",
      },
    ],
    faqs: [
      allgemeineFaq,
      {
        q: "Ist ein Girokonto überhaupt halal?",
        a: "Ein Girokonto ohne Zinsen und ohne genutzten Kredit ist nach den gängigen Gelehrten-Standards erlaubt. Entscheidend sind die 2 Regeln aus der Checkliste.",
      },
    ],
  },
  {
    kurzname: "joe-broker",
    anbieter: "JOE Broker",
    kurz: "JOE",
    domain: "joebroker.de",
    markenfarbe: "#78B878",
    art: "depot",
    pfad: "/dein-investmentstart/joe-broker",
    link: START_LINKS["joe-broker"],
    titel: ["In 10 Minuten steht", "dein Halal-Depot."],
    knopf: "Bei JOE eröffnen →",
    videoHinweis: true,
    chips: ["Aktien", "ETFs", "Sparpläne", "0 € Depotgebühr"],
    fakten: [
      {
        titel: "Guthaben ohne Zinsen",
        text: "Das Guthaben auf dem Verrechnungskonto wird nicht verzinst, schriftlich bestätigt vom Support. Eine geplante Verzinsung gilt laut Support nur für Konten, die danach eröffnet werden.",
      },
      {
        titel: "Keine Depotgebühr",
        text: "Das Depot kostet nichts. Eine Order kostet 1 €, ein Sparplan 0,50 € je Ausführung.",
      },
      {
        titel: "Sparpläne ab 25 €",
        text: "Aktien- und ETF-Sparpläne ab 25 € im Monat. Dein Depot liegt bei der Baader Bank.",
      },
    ],
    checklisteTitel: ["2 Regeln halten dein JOE-Depot", "riba-frei"],
    checkliste: [
      {
        titel: "Keine Zinsangebote annehmen.",
        text: "Bietet dir JOE später Zinsen oder ein Tagesgeld an, lehne ab. Dein Depot funktioniert ohne.",
      },
      derivate,
    ],
    faqs: [
      allgemeineFaq,
      {
        q: "Warum zeigt das Video Scalable Capital?",
        a: "Das Video zeigt die Einrichtung am Beispiel Scalable. Kontoeröffnung, Ausweis bestätigen, Geld einzahlen und erste Anlage wählen laufen bei JOE genauso ab, nur die Menüs heißen anders.",
      },
      {
        q: "Welche Halal-ETFs gibt es bei JOE?",
        a: "Welche Anlagen aus unserer Halal-Liste bei JOE kaufbar sind, prüfen wir gerade Anlage für Anlage. Den aktuellen Stand siehst du im Depot-Vergleich.",
      },
      boerseFaq,
    ],
  },
  {
    kurzname: "bunq",
    anbieter: "bunq",
    kurz: "bunq",
    domain: "bunq.com",
    markenfarbe: "#208040",
    art: "girokonto",
    pfad: "/dein-investmentstart/bunq",
    link: START_LINKS["bunq"],
    titel: ["Dein zinsfreies", "Girokonto."],
    knopf: "Bei bunq eröffnen →",
    videoHinweis: false,
    chips: ["ab 0 € im Monat", "Mastercard ab Core", "Apple Pay", "Kein Dispo"],
    schritte: [
      { titel: "App laden, Tarif wählen", text: "Free kostet nichts, eine Debitkarte gibt es ab Core." },
      { titel: "Konto eröffnen", text: "Laut bunq dauert die Anmeldung etwa fünf Minuten." },
      { titel: "Loslegen", text: "Ab Core kommt die Mastercard per Post, danach Apple Pay einrichten." },
    ],
    fakten: [
      {
        titel: "Konto ohne Zinsen",
        text: "Zinsen zahlt bunq laut AGB nur auf eigene Sparkonten. Dein Girokonto bleibt ohne, solange du keins eröffnest.",
      },
      {
        titel: "Kein Dispo",
        text: "bunq räumt laut AGB normalerweise keinen Dispokredit ein, ein Minus auf dem Konto ist nicht erlaubt.",
      },
      {
        titel: "Tarife ab 0 €",
        text: "Free kostet nichts, Core mit Mastercard-Debitkarte 3,99 € im Monat. SEPA-Überweisungen sind kostenlos.",
      },
    ],
    checklisteTitel: ["2 Regeln halten dein bunq-Konto", "riba-frei"],
    checkliste: [
      {
        titel: "Kein Sparkonto eröffnen.",
        text: "bunq wirbt stark mit Zinsen auf Ersparnisse. Die gibt es nur auf einem Sparkonto, dein Girokonto funktioniert ohne.",
      },
      {
        titel: "Keine Kreditkarte mit Teilzahlung.",
        text: "Teilzahlung kostet Zinsen. Die Debitkarte bucht direkt vom Konto ab und reicht für den Alltag.",
      },
    ],
    faqs: [
      allgemeineFaq,
      {
        q: "Welcher bunq-Tarif passt?",
        a: "Für eine Debitkarte brauchst du mindestens Core für 3,99 € im Monat. Free kostet nichts, hat laut Finanzfluss-Vergleich aber keine Debitkarte.",
      },
      {
        q: "Ist ein Girokonto überhaupt halal?",
        a: "Ein Girokonto ohne Zinsen und ohne genutzten Kredit ist nach den gängigen Gelehrten-Standards erlaubt. Entscheidend sind die 2 Regeln aus der Checkliste.",
      },
    ],
  },
  {
    kurzname: "wise",
    anbieter: "Wise",
    kurz: "Wise",
    domain: "wise.com",
    markenfarbe: "#9FE870",
    art: "girokonto",
    pfad: "/dein-investmentstart/wise",
    link: START_LINKS["wise"],
    titel: ["Dein zinsfreies", "Wise-Konto."],
    knopf: "Bei Wise eröffnen →",
    videoHinweis: false,
    chips: ["Kein Abo", "Mastercard", "Apple Pay", "Kein Dispo"],
    schritte: [
      { titel: "Konto registrieren", text: "Die Registrierung bei Wise ist kostenlos, ein Abo gibt es nicht." },
      { titel: "Cashback abschalten", text: "Wise meldet Kunden im EWR automatisch für Cashback an. Schalte es in der App ab, bevor du Geld einzahlst." },
      { titel: "Karte bestellen", text: "Die Wise-Debitkarte kostet einmalig 7 €. Danach Apple Pay einrichten." },
    ],
    fakten: [
      {
        titel: "Cashback lässt sich abschalten",
        text: "Wise zahlt monatlich Cashback auf dein Guthaben in EUR, GBP und USD und meldet dich dafür automatisch an. Abmelden kannst du dich laut Wise jederzeit.",
      },
      {
        titel: "Kein Dispo möglich",
        text: "Laut Wise kannst du dein Konto nicht überziehen und kein Darlehen erhalten.",
      },
      {
        titel: "Keine Abo-Gebühren",
        text: "Das Konto kostet nichts, die Karte einmalig 7 €. Abheben ist bis 250 € im Monat kostenlos, darüber kostet es 2,69 %.",
      },
    ],
    checklisteTitel: ["2 Regeln halten dein Wise-Konto", "riba-frei"],
    checkliste: [
      {
        titel: "Cashback abschalten.",
        text: "Das Cashback richtet sich nach deinem Guthaben und ist voreingestellt. Einmal in der App abmelden, dann bleibt dein Geld ohne Ertrag.",
      },
      {
        titel: "Keine Zinsanlage über Assets.",
        text: "Wise bietet in manchen Regionen das Assets-Feature an, damit liegt dein Geld in Aktien oder Zinsanlagen. Dein Konto funktioniert ohne.",
      },
    ],
    faqs: [
      allgemeineFaq,
      {
        q: "Ersetzt Wise mein Girokonto?",
        a: "Eher als Zweitkonto. Eine Girocard gibt es nicht, und Bargeld einzahlen geht laut Finanzfluss-Vergleich nicht.",
      },
      {
        q: "Ist Wise halal nutzbar?",
        a: "Mit den 2 Regeln aus der Checkliste. Auf Guthaben im Konto zahlt Wise laut eigener Hilfe keine Zinsen, das Cashback schaltest du ab, und überziehen geht nicht.",
      },
    ],
  },
  {
    kurzname: "comdirect-girokonto",
    anbieter: "comdirect",
    kurz: "comdirect",
    domain: "comdirect.de",
    markenfarbe: "#FFF500",
    art: "girokonto",
    pfad: "/dein-investmentstart/comdirect-girokonto",
    link: START_LINKS["comdirect-girokonto"],
    titel: ["Dein zinsfreies", "Girokonto."],
    knopf: "Bei comdirect eröffnen →",
    videoHinweis: false,
    chips: ["Visa-Debitkarte", "Apple Pay", "Kein Dispo ab Start", "3 Abhebungen im Monat"],
    schritte: [
      { titel: "Antrag online ausfüllen", text: "Die Eröffnung läuft komplett online und dauert laut comdirect wenige Minuten." },
      { titel: "Identität bestätigen", text: "Sofort online oder bei der Post." },
      { titel: "PIN vergeben", text: "Wunsch-PIN wählen, photoTAN aktivieren, danach Apple Pay einrichten." },
    ],
    fakten: [
      {
        titel: "Guthaben ohne Zinsen",
        text: "Im Preis- und Leistungsverzeichnis steht die Guthabenverzinsung nur beim Tagesgeld, nicht beim Girokonto Aktiv.",
      },
      {
        titel: "Kein Dispo ab Start",
        text: "Einen Dispo gibt es nur, wenn du ihn eigens mit comdirect vereinbarst. Die Visa-Debitkarte bucht direkt vom Konto ab.",
      },
      {
        titel: "Kostenlos mit Bedingung",
        text: "Die ersten 6 Monate kosten nichts. Danach bleibt es kostenlos mit 700 € Geldeingang, 3 Zahlungen per Apple Pay oder Google Pay oder einem Trade im Monat. Sonst 4,90 € im Monat.",
      },
    ],
    checklisteTitel: ["2 Regeln halten dein comdirect-Konto", "riba-frei"],
    checkliste: [
      {
        titel: "Kein Geld aufs Tagesgeld legen.",
        text: "Zu jedem comdirect-Konto gehört ein Tagesgeldkonto, derzeit mit 1,75 % Zinsen beworben. Lass es leer, dein Girokonto funktioniert ohne.",
      },
      {
        titel: "Keinen Dispo vereinbaren.",
        text: "Der Dispo kostet laut comdirect 8,90 % Zinsen im Jahr, sobald du ihn nutzt. Einfach nicht beantragen.",
      },
    ],
    faqs: [
      allgemeineFaq,
      {
        q: "Welches comdirect-Konto passt?",
        a: "Bewertet haben wir das Girokonto Aktiv. Für den Alltag reicht es, die Visa-Debitkarte ist dabei.",
      },
      {
        q: "Ist ein Girokonto überhaupt halal?",
        a: "Ein Girokonto ohne Zinsen und ohne genutzten Kredit ist nach den gängigen Gelehrten-Standards erlaubt. Entscheidend sind die 2 Regeln aus der Checkliste.",
      },
    ],
  },
  {
    kurzname: "1822direkt-girokonto",
    anbieter: "1822direkt",
    kurz: "1822direkt",
    domain: "1822direkt.de",
    markenfarbe: "#00386A",
    art: "girokonto",
    pfad: "/dein-investmentstart/1822direkt-girokonto",
    link: START_LINKS["1822direkt-girokonto"],
    titel: ["Dein zinsfreies", "Girokonto."],
    knopf: "Bei 1822direkt eröffnen →",
    videoHinweis: false,
    chips: ["Sparkassen-Card 0 €", "Apple Pay", "Kein Dispo ab Start", "21.000 Sparkassen-Automaten"],
    schritte: [
      { titel: "Antrag online ausfüllen", text: "Die Eröffnung läuft laut 1822direkt komplett digital und dauert wenige Minuten." },
      { titel: "Identität bestätigen", text: "Online per Video oder eID, oder persönlich bei der Post." },
      { titel: "Loslegen", text: "Mit der Sparkassen-Card bezahlen und Apple Pay einrichten." },
    ],
    fakten: [
      {
        titel: "Zinsen nur auf dem Tagesgeld",
        text: "Zum GiroDirekt eröffnet 1822direkt automatisch ein Tagesgeldkonto. Verzinst wird nur, was dort liegt. Ohne Einzahlung bleibt es leer.",
      },
      {
        titel: "Kein Dispo ab Start",
        text: "Einen Dispo gibt es erst auf Antrag, laut 1822direkt nach drei Gehaltseingängen. Die Sparkassen-Card bucht direkt vom Konto ab.",
      },
      {
        titel: "Kostenlos mit Bedingung",
        text: "Mit 700 € Geldeingang im Monat oder unter 30 Jahren kostet das Konto nichts. Sonst 4,90 € im Monat.",
      },
    ],
    checklisteTitel: ["2 Regeln halten dein 1822direkt-Konto", "riba-frei"],
    checkliste: [
      {
        titel: "Kein Geld aufs Tagesgeld legen.",
        text: "Das Tagesgeldkonto kommt automatisch mit, für Neukunden derzeit mit 3,50 % Zinsen im Jahr beworben. Lass es leer, dein Girokonto funktioniert ohne.",
      },
      {
        titel: "Keinen Dispo beantragen.",
        text: "Den Dispo gibt es nur auf Antrag. Einfach nicht beantragen.",
      },
    ],
    faqs: [
      allgemeineFaq,
      {
        q: "Welches 1822direkt-Konto passt?",
        a: "Bewertet haben wir das GiroDirekt. Für den Alltag reicht es, die Sparkassen-Card ist dabei.",
      },
      {
        q: "Ist ein Girokonto überhaupt halal?",
        a: "Ein Girokonto ohne Zinsen und ohne genutzten Kredit ist nach den gängigen Gelehrten-Standards erlaubt. Entscheidend sind die 2 Regeln aus der Checkliste.",
      },
    ],
  },
  {
    kurzname: "postbank",
    anbieter: "Postbank",
    kurz: "Postbank",
    domain: "postbank.de",
    markenfarbe: "#FFCC00",
    art: "girokonto",
    pfad: "/dein-investmentstart/postbank",
    link: START_LINKS["postbank"],
    titel: ["Dein zinsfreies", "Girokonto."],
    knopf: "Bei Postbank eröffnen →",
    videoHinweis: false,
    chips: ["Filialen", "Debitkarte 0 €", "Apple Pay", "Kein Dispo ab Start"],
    schritte: [
      { titel: "Antrag online ausfüllen", text: "Giro pur ist ein Online-Konto, du eröffnest es ohne Besuch in der Filiale." },
      { titel: "Per Video- oder Post-Ident bestätigen", text: "Ausweis in die Kamera halten oder in der Postfiliale vorzeigen." },
      { titel: "Loslegen", text: "Die Postbank Card kommt per Post, danach Apple Pay einrichten." },
    ],
    fakten: [
      {
        titel: "Guthaben ohne Zinsen",
        text: "Der Preisaushang nennt für Guthaben auf Privat-Girokonten 0,00 %.",
      },
      {
        titel: "Kein Dispo ab Start",
        text: "Eine eingeräumte Überziehung musst du eigens beantragen. Die Postbank Card bucht direkt vom Konto ab.",
      },
      {
        titel: "Kostenlos ab 900 € Geldeingang",
        text: "Bei mindestens 900 € Geldeingang im Monat kostet die Kontoführung nichts, sonst 5,90 €. Die Postbank Card ist inklusive.",
      },
    ],
    checklisteTitel: ["2 Regeln halten dein Postbank-Konto", "riba-frei"],
    checkliste: [
      {
        titel: "Keinen Dispo beantragen.",
        text: "Die eingeräumte Überziehung kostet laut Postbank 11,04 % Zinsen im Jahr. Einfach nicht beantragen.",
      },
      {
        titel: "Nicht ins Minus rutschen.",
        text: "Auch ohne Dispo kostet ein geduldetes Minus 12,85 % Zinsen. Behalte deinen Kontostand im Blick, bevor Lastschriften abgehen.",
      },
    ],
    faqs: [
      allgemeineFaq,
      {
        q: "Warum Giro pur und nicht Giro plus?",
        a: "Bewertet haben wir Giro pur. Der Link führt direkt auf dieses Konto.",
      },
      {
        q: "Ist ein Girokonto überhaupt halal?",
        a: "Ein Girokonto ohne Zinsen und ohne genutzten Kredit ist nach den gängigen Gelehrten-Standards erlaubt. Entscheidend sind die 2 Regeln aus der Checkliste.",
      },
    ],
  },
  {
    kurzname: "bbbank-bettersmart",
    anbieter: "BBBank",
    kurz: "BBBank",
    domain: "bbbank.de",
    markenfarbe: "#0050A0",
    art: "girokonto",
    pfad: "/dein-investmentstart/bbbank-bettersmart",
    link: START_LINKS["bbbank-bettersmart"],
    titel: ["Dein zinsfreies", "Girokonto."],
    knopf: "Bei BBBank eröffnen →",
    videoHinweis: false,
    chips: ["Filialen", "Visa-Debitkarte", "Apple Pay", "Kein Dispo ab Start"],
    schritte: [
      { titel: "Antrag online ausfüllen", text: "Name, Adresse, Steuer-ID. Dauert ein paar Minuten." },
      { titel: "Per Video- oder E-Ident bestätigen", text: "Ausweis in die Kamera halten oder mit dem Online-Ausweis." },
      { titel: "App einrichten", text: "Karte kommt per Post, Beratung gibt es auch in der Filiale." },
    ],
    fakten: [
      {
        titel: "Guthaben ohne Zinsen",
        text: "Im Preisverzeichnis der BBBank steht beim BetterSmart Konto kein Guthabenzins.",
      },
      {
        titel: "Kein Dispo ab Start",
        text: "Den Dispo beantragst du laut BBBank eigens online oder in der Filiale. Die Visa-Debitkarte bucht direkt vom Konto ab.",
      },
      {
        titel: "Kostenlos mit Bedingung",
        text: "Kostenlos mit e-Postfach und 1.000 € Geldeingang im Monat, unter 30 auch ohne Geldeingang. Sonst 4,95 € im Monat.",
      },
    ],
    checklisteTitel: ["2 Regeln halten dein BBBank-Konto", "riba-frei"],
    checkliste: [
      {
        titel: "Kein Geld aufs Tagesgeld legen.",
        text: "Zum BetterSmart Konto gehört ein Tagesgeldkonto. Lass es leer, dein Girokonto funktioniert ohne.",
      },
      {
        titel: "Keinen Dispo beantragen.",
        text: "Ein Dispositionskredit kostet Zinsen, sobald du ihn nutzt. Lass ihn einfach weg.",
      },
    ],
    faqs: [
      allgemeineFaq,
      {
        q: "Was ist der Unterschied zum BBBank-Girokonto?",
        a: "Beide sind Girokonten der BBBank. BetterSmart ist unter den genannten Bedingungen kostenlos, das klassische Girokonto kostet 2,95 € im Monat.",
      },
      {
        q: "Ist ein Girokonto überhaupt halal?",
        a: "Ein Girokonto ohne Zinsen und ohne genutzten Kredit ist nach den gängigen Gelehrten-Standards erlaubt. Entscheidend sind die 2 Regeln aus der Checkliste.",
      },
    ],
  },
  {
    kurzname: "comdirect-depot",
    anbieter: "comdirect",
    kurz: "comdirect",
    domain: "comdirect.de",
    markenfarbe: "#FFF500",
    art: "depot",
    pfad: "/dein-investmentstart/comdirect-depot",
    link: START_LINKS["comdirect-depot"],
    titel: ["In 10 Minuten steht", "dein Halal-Depot."],
    knopf: "Bei comdirect eröffnen →",
    videoHinweis: true,
    chips: ["Aktien", "ETFs", "Sukuk", "Sparpläne"],
    fakten: [
      {
        titel: "Verrechnungskonto ohne Zinsen",
        text: "comdirect hat uns schriftlich bestätigt: Guthaben auf dem Verrechnungskonto wird nicht verzinst.",
      },
      {
        titel: "Halal-Anlagen kaufbar",
        text: "Mindestens 8 von 12 Halal-ETFs und Fonds unserer Liste und alle 3 Sukuk-Fonds sind bei comdirect kaufbar.",
      },
      {
        titel: "Keine Depotgebühr",
        text: "Die Depotführung kostet nichts. Als Neukunde zahlst du 36 Monate lang 3,90 € je Order, dazu Spreads und Börsenentgelte.",
      },
    ],
    checklisteTitel: ["2 Regeln halten dein comdirect-Depot", "riba-frei"],
    checkliste: [
      {
        titel: "Kein Tagesgeld und keinen Dispo nutzen.",
        text: "comdirect bietet verzinstes Tagesgeld und einen Dispositionskredit an. Beides bringt Zinsen ins Spiel. Das Depot funktioniert ohne.",
      },
      derivate,
    ],
    faqs: [
      allgemeineFaq,
      {
        q: "Warum zeigt das Video Scalable Capital?",
        a: "Das Video zeigt die Einrichtung am Beispiel Scalable. Kontoeröffnung, Ausweis bestätigen, Geld einzahlen und erste Anlage wählen laufen bei comdirect genauso ab, nur die Menüs heißen anders.",
      },
      {
        q: "Pure Depot oder comdirect Depot?",
        a: "Das Pure Depot kostet 1 € je Order, hat aber nicht das volle Wertpapierangebot. Für unsere Halal-Liste ist das comdirect Depot die sichere Wahl.",
      },
      boerseFaq,
    ],
  },
  {
    kurzname: "comdirect-pure-depot",
    anbieter: "comdirect",
    kurz: "comdirect",
    domain: "comdirect.de",
    markenfarbe: "#FFF500",
    art: "depot",
    pfad: "/dein-investmentstart/comdirect-pure-depot",
    link: START_LINKS["comdirect-pure-depot"],
    titel: ["In 10 Minuten steht", "dein Halal-Depot."],
    knopf: "Bei comdirect eröffnen →",
    videoHinweis: true,
    chips: ["Aktien", "ETFs", "1 € je Order", "Sparpläne 0 €"],
    fakten: [
      {
        titel: "Verrechnungskonto ohne Zinsen",
        text: "comdirect hat uns schriftlich bestätigt, dass Guthaben auf dem Verrechnungskonto nicht verzinst wird, ausdrücklich auch beim Pure Depot.",
      },
      {
        titel: "Günstig handeln",
        text: "Die Depotführung kostet nichts, eine Order 1 €, Sparpläne 0 €. Dazu kommen marktübliche Spreads.",
      },
      {
        titel: "Nicht das volle Angebot",
        text: "Das Pure Depot hat nicht das volle comdirect-Wertpapierangebot. Welche Halal-Anlagen dort kaufbar sind, prüfen wir gerade Anlage für Anlage.",
      },
    ],
    checklisteTitel: ["2 Regeln halten dein comdirect-Depot", "riba-frei"],
    checkliste: [
      {
        titel: "Kein Tagesgeld und keinen Dispo nutzen.",
        text: "comdirect bietet verzinstes Tagesgeld und einen Dispositionskredit an. Beides bringt Zinsen ins Spiel. Das Depot funktioniert ohne.",
      },
      derivate,
    ],
    faqs: [
      allgemeineFaq,
      {
        q: "Warum zeigt das Video Scalable Capital?",
        a: "Das Video zeigt die Einrichtung am Beispiel Scalable. Kontoeröffnung, Ausweis bestätigen, Geld einzahlen und erste Anlage wählen laufen bei comdirect genauso ab, nur die Menüs heißen anders.",
      },
      boerseFaq,
    ],
  },
  {
    kurzname: "finanzen-net-zero",
    anbieter: "finanzen.net ZERO",
    kurz: "ZERO",
    domain: "finanzen.net",
    markenfarbe: "#FF1C7C",
    art: "depot",
    pfad: "/dein-investmentstart/finanzen-net-zero",
    link: START_LINKS["finanzen-net-zero"],
    titel: ["In 10 Minuten steht", "dein Halal-Depot."],
    knopf: "Bei ZERO eröffnen →",
    videoHinweis: true,
    chips: ["Aktien", "ETFs", "Sukuk", "Edelmetalle"],
    fakten: [
      {
        titel: "Verrechnungskonto ohne Zinsen",
        text: "Laut Preis- und Leistungsverzeichnis liegt der Guthabenzins auf dem Verrechnungskonto bei 0 %.",
      },
      {
        titel: "Halal-Anlagen kaufbar",
        text: "5 von 12 Halal-ETFs und Fonds unserer Liste, 2 von 3 Sukuk-Fonds und 5 von 7 Edelmetall-Produkten sind bei ZERO kaufbar.",
      },
      {
        titel: "Ab 0 € Ordergebühr",
        text: "Die Depotführung ist kostenlos, Orders kosten 0 € plus Spread. Unter 500 € Ordervolumen kommt 1 € dazu.",
      },
    ],
    checklisteTitel: ["2 Regeln halten dein ZERO-Depot", "riba-frei"],
    checkliste: [
      {
        titel: "Keinen Depotkredit nutzen.",
        text: "ZERO bietet einen Kredit auf dein Depot an. Der kostet Zinsen, dein Depot funktioniert ohne.",
      },
      {
        titel: "Kein Zinsangebot über Geldmarkt-ETFs.",
        text: "ZERO wirbt mit einem Zinsangebot über Geldmarkt-ETFs. Die bilden Zinsen ab, deshalb Finger weg.",
      },
    ],
    faqs: [
      allgemeineFaq,
      {
        q: "Warum zeigt das Video Scalable Capital?",
        a: "Das Video zeigt die Einrichtung am Beispiel Scalable. Kontoeröffnung, Ausweis bestätigen, Geld einzahlen und erste Anlage wählen laufen bei ZERO genauso ab, nur die Menüs heißen anders.",
      },
      boerseFaq,
    ],
  },
  {
    kurzname: "finanzen-net-zero-krypto",
    anbieter: "finanzen.net ZERO",
    kurz: "ZERO",
    domain: "finanzen.net",
    markenfarbe: "#FF1C7C",
    art: "krypto",
    pfad: "/dein-investmentstart/finanzen-net-zero-krypto",
    link: START_LINKS["finanzen-net-zero-krypto"],
    titel: ["In 10 Minuten steht", "dein Krypto-Konto."],
    knopf: "Bei ZERO starten →",
    videoHinweis: false,
    chips: ["Echte Coins", "59 Coins", "Sparplan", "MiCA-Lizenz"],
    schritte: [
      { titel: "Depot eröffnen", text: "Krypto läuft bei ZERO im selben Depot wie Aktien und ETFs. Bestätigen per Video-, Post- oder E-Ident." },
      { titel: "Wallet freischalten", text: "Die Wallet ist Teil des ZERO-Depots und kostet nichts." },
      { titel: "Erste Coins kaufen", text: "Ein Mindestordervolumen gibt es nicht. Unter 500 € kommt 1 € Zuschlag dazu." },
    ],
    fakten: [
      {
        titel: "Echte Coins, verwahrt in Deutschland",
        text: "Du kaufst echte Coins, verwahrt bei der Tangany GmbH unter BaFin-Aufsicht. Auf eine eigene Wallet übertragen kannst du sie nicht.",
      },
      {
        titel: "Ohne Zinsen",
        text: "Das Kontomodell hat keine kostenpflichtige Stufe, der Guthabenzins liegt laut Preisverzeichnis bei 0 %.",
      },
      {
        titel: "1 % Provision, keine Verwahrgebühr",
        text: "Dazu ein reduzierter Spread und unter 500 € Ordervolumen 1 € Zuschlag. Depot- und Verwahrgebühren gibt es nicht.",
      },
    ],
    checklisteTitel: ["2 Regeln halten dein ZERO-Konto", "riba-frei"],
    checkliste: [
      {
        titel: "Keinen Depotkredit nutzen.",
        text: "ZERO bietet einen Kredit auf dein Depot an. Der kostet Zinsen, dein Depot funktioniert ohne.",
      },
      {
        titel: "Keine Derivate auf Kryptos.",
        text: "ZERO führt auch Zertifikate und Optionsscheine. Kauf den Coin selbst, kein Papier auf den Kurs.",
      },
    ],
    faqs: [
      allgemeineFaq,
      {
        q: "Warum ist hier kein Video?",
        a: "Das Einrichtungsvideo zeigt ein Depot. Bei ZERO sind es drei Schritte, die oben stehen: Depot eröffnen, Wallet freischalten, erste Coins kaufen.",
      },
      {
        q: "Kann ich meine Coins auf eine eigene Wallet holen?",
        a: "Nein. Laut Finanzfluss-Vergleich ist bei ZERO keine Auszahlung von Krypto möglich. Wer seine Coins selbst verwahren will, braucht einen Anbieter mit Auszahlung.",
      },
    ],
  },
  {
    kurzname: "s-broker",
    anbieter: "S Broker",
    kurz: "S Broker",
    domain: "sbroker.de",
    markenfarbe: "#EE0000",
    art: "depot",
    pfad: "/dein-investmentstart/s-broker",
    link: START_LINKS["s-broker"],
    titel: ["In 10 Minuten steht", "dein Halal-Depot."],
    knopf: "Beim S Broker eröffnen →",
    videoHinweis: true,
    chips: ["Aktien", "ETFs", "Sparpläne 0 €", "Broker der Sparkassen"],
    fakten: [
      {
        titel: "Verrechnungskonto ohne Zinsen",
        text: "Laut Preisübersicht liegt der Zins auf dem Euro-Verrechnungskonto bei 0,00 %.",
      },
      {
        titel: "Günstig handeln",
        text: "Die Depotführung ist kostenlos, eine Sofortorder kostet 0,95 €. ETF-Sparpläne sind kostenlos, ab 5 € im Monat.",
      },
      {
        titel: "Halal-Anlagen",
        text: "Beim S Broker kaufbar: 11 von 12 Halal-ETFs und Fonds aus unserer Halal-Liste, 2 von 3 Sukuk und alle 7 Gold- und Silber-ETCs.",
      },
    ],
    checklisteTitel: ["2 Regeln halten dein S Broker-Depot", "riba-frei"],
    checkliste: [
      {
        titel: "Nur das Verrechnungskonto nutzen.",
        text: "Das Verrechnungskonto hat 0,00 % Zins. Zinsen gibt es nur auf dem Tagesgeldkonto KontoPlus: Zahl dort nichts ein, das Depot funktioniert ohne.",
      },
      derivate,
    ],
    faqs: [
      allgemeineFaq,
      {
        q: "Warum zeigt das Video Scalable Capital?",
        a: "Das Video zeigt die Einrichtung am Beispiel Scalable. Kontoeröffnung, Ausweis bestätigen, Geld einzahlen und erste Anlage wählen laufen beim S Broker genauso ab, nur die Menüs heißen anders.",
      },
      boerseFaq,
    ],
  },
  {
    kurzname: "consorsbank-depot",
    anbieter: "Consorsbank",
    kurz: "Consorsbank",
    domain: "consorsbank.de",
    markenfarbe: "#0AD0DD",
    art: "depot",
    pfad: "/dein-investmentstart/consorsbank-depot",
    link: START_LINKS["consorsbank-depot"],
    titel: ["In 10 Minuten steht", "dein Halal-Depot."],
    knopf: "Bei Consorsbank eröffnen →",
    videoHinweis: true,
    chips: ["Aktien", "ETFs", "Sukuk", "Sparpläne ab 10 €"],
    fakten: [
      {
        titel: "Verrechnungskonto ohne Zinsen",
        text: "Die Consorsbank hat uns schriftlich bestätigt: Guthaben auf dem Verrechnungskonto wird nicht verzinst.",
      },
      {
        titel: "Halal-Anlagen kaufbar",
        text: "11 von 12 Halal-ETFs und Fonds unserer Liste, alle 3 Sukuk-Fonds und alle 7 Gold- und Silber-Anlagen sind bei der Consorsbank kaufbar.",
      },
      {
        titel: "Keine Depotgebühr",
        text: "Die Depotführung kostet nichts, ETF-Sparpläne laufen kostenlos ab 10 €. Eine Order kostet 4,95 € plus 0,25 %, mindestens 9,95 €.",
      },
    ],
    checklisteTitel: ["2 Regeln halten dein Consorsbank-Depot", "riba-frei"],
    checkliste: [
      {
        titel: "Tagesgeld leer lassen, keinen Wertpapierkredit nutzen.",
        text: "Mit dem Depot eröffnet die Consorsbank ein Tagesgeldkonto, ohne Guthaben darauf fallen laut Consorsbank keine Zinsen an. Der Wertpapierkredit kostet 7,55 % Zinsen im Jahr, das Depot funktioniert ohne.",
      },
      derivate,
    ],
    faqs: [
      allgemeineFaq,
      {
        q: "Warum zeigt das Video Scalable Capital?",
        a: "Das Video zeigt die Einrichtung am Beispiel Scalable. Kontoeröffnung, Ausweis bestätigen, Geld einzahlen und erste Anlage wählen laufen bei der Consorsbank genauso ab, nur die Menüs heißen anders.",
      },
      {
        q: "Die Consorsbank wirbt mit Tagesgeld-Zinsen. Was heißt das für mich?",
        a: "Das Tagesgeldkonto ist ein eigenes Konto neben dem Verrechnungskonto. Zahlst du dort nichts ein, bekommst du keine Zinsen, das hat die Consorsbank am 24.09.2026 schriftlich bestätigt.",
      },
      boerseFaq,
    ],
  },
  {
    kurzname: "consorsbank-girokonto",
    anbieter: "Consorsbank",
    kurz: "Consorsbank",
    domain: "consorsbank.de",
    markenfarbe: "#0AD0DD",
    art: "girokonto",
    pfad: "/dein-investmentstart/consorsbank-girokonto",
    link: START_LINKS["consorsbank-girokonto"],
    titel: ["Dein zinsfreies", "Girokonto."],
    knopf: "Bei Consorsbank eröffnen →",
    videoHinweis: false,
    chips: ["Visa Debit 0 €", "Girocard 0 €", "Apple Pay", "Kein Dispo ab Start"],
    schritte: [
      { titel: "Antrag online ausfüllen", text: "Das Girokonto eröffnest du komplett online." },
      { titel: "Per Video-, Post- oder E-Ident bestätigen", text: "Ausweis in die Kamera halten, in der Postfiliale vorzeigen oder mit dem Online-Ausweis bestätigen." },
      { titel: "Loslegen", text: "Die Visa Debitkarte kommt per Post, danach Apple Pay einrichten." },
    ],
    fakten: [
      {
        titel: "Guthaben ohne Zinsen",
        text: "Laut Consorsbank wird Guthaben auf dem Girokonto aktuell nicht verzinst.",
      },
      {
        titel: "Kein Dispo ab Start",
        text: "Einen Dispo gibt es erst, wenn du ihn beantragst und die Bank ihn genehmigt. Die Visa Karte ist eine Debitkarte und bucht direkt vom Konto ab.",
      },
      {
        titel: "Kostenlos ab 700 € Geldeingang",
        text: "Bei mindestens 700 € Geldeingang im Monat oder unter 31 Jahren kostet die Kontoführung nichts, sonst 4 €.",
      },
    ],
    checklisteTitel: ["2 Regeln halten dein Consorsbank-Konto", "riba-frei"],
    checkliste: [
      {
        titel: "Keinen Dispo beantragen.",
        text: "Ein Dispo kostet Zinsen. Einfach nicht beantragen, das Konto funktioniert ohne.",
      },
      {
        titel: "Nicht ins Minus rutschen.",
        text: "Auch ohne Dispo kann ein geduldetes Minus Zinsen kosten. Behalte deinen Kontostand im Blick, bevor Lastschriften abgehen.",
      },
    ],
    faqs: [
      allgemeineFaq,
      {
        q: "Welche Karte gehört zum Konto?",
        a: "Der Link führt auf das Girokonto mit Visa Debitkarte. Sie bucht direkt vom Konto ab, eine Kreditkarte brauchst du nicht.",
      },
      {
        q: "Ist ein Girokonto überhaupt halal?",
        a: "Ein Girokonto ohne Zinsen und ohne genutzten Kredit ist nach den gängigen Gelehrten-Standards erlaubt. Entscheidend sind die 2 Regeln aus der Checkliste.",
      },
    ],
  },
  {
    kurzname: "deutsche-bank-aktivkonto",
    anbieter: "Deutsche Bank",
    kurz: "Deutsche Bank",
    domain: "deutsche-bank.de",
    markenfarbe: "#0018A8",
    art: "girokonto",
    pfad: "/dein-investmentstart/deutsche-bank-aktivkonto",
    link: START_LINKS["deutsche-bank-aktivkonto"],
    titel: ["Dein zinsfreies", "Girokonto."],
    knopf: "Bei Deutsche Bank eröffnen →",
    videoHinweis: false,
    chips: ["Filialen", "Girocard 0 €", "Apple Pay", "Kein Dispo ab Start"],
    schritte: [
      { titel: "AktivKonto wählen", text: "Der Link führt auf die Konten der Deutschen Bank. Wähle dort das AktivKonto und fülle den Antrag aus." },
      { titel: "Per Video- oder Post-Ident bestätigen", text: "Ausweis in die Kamera halten oder in der Postfiliale vorzeigen." },
      { titel: "Loslegen", text: "Die Deutsche Bank Card kommt per Post, danach Apple Pay einrichten." },
    ],
    fakten: [
      {
        titel: "Guthaben ohne Zinsen",
        text: "Der Preisaushang nennt für Guthaben auf persönlichen Konten 0,00 %.",
      },
      {
        titel: "Kein Dispo ab Start",
        text: "Den Dispo musst du eigens im Online-Banking oder in der App beantragen. Die Deutsche Bank Card bucht direkt vom Konto ab.",
      },
      {
        titel: "6,90 € im Monat",
        text: "Die Kontoführung kostet 6,90 € im Monat. Dafür hast du Filialen und zahlst Bargeld am Schalter kostenlos ein.",
      },
    ],
    checklisteTitel: ["2 Regeln halten dein Deutsche-Bank-Konto", "riba-frei"],
    checkliste: [
      {
        titel: "Keinen Dispo beantragen.",
        text: "Ein Dispo kostet Zinsen. Einfach nicht beantragen, das Konto funktioniert ohne.",
      },
      {
        titel: "Nicht ins Minus rutschen.",
        text: "Auch ohne Dispo kann ein geduldetes Minus Zinsen kosten. Behalte deinen Kontostand im Blick, bevor Lastschriften abgehen.",
      },
    ],
    faqs: [
      allgemeineFaq,
      {
        q: "Warum AktivKonto und nicht BestKonto?",
        a: "Bewertet haben wir das AktivKonto. Der Link führt auf die Kontenübersicht der Deutschen Bank, dort wählst du es aus.",
      },
      {
        q: "Ist ein Girokonto überhaupt halal?",
        a: "Ein Girokonto ohne Zinsen und ohne genutzten Kredit ist nach den gängigen Gelehrten-Standards erlaubt. Entscheidend sind die 2 Regeln aus der Checkliste.",
      },
    ],
  },
  {
    kurzname: "maxblue-depot",
    anbieter: "maxblue",
    kurz: "maxblue",
    domain: "maxblue.de",
    markenfarbe: "#0018A8",
    art: "depot",
    pfad: "/dein-investmentstart/maxblue-depot",
    link: START_LINKS["maxblue-depot"],
    titel: ["In 10 Minuten steht", "dein Halal-Depot."],
    knopf: "Bei maxblue eröffnen →",
    videoHinweis: true,
    chips: ["Aktien", "ETFs", "0 € Depotgebühr", "Depot der Deutschen Bank"],
    fakten: [
      {
        titel: "Depotkonto ohne Zinsen",
        text: "Die Deutsche Bank hat uns am 23.09.2026 schriftlich bestätigt: Das maxblue Depotkonto wird momentan nicht verzinst.",
      },
      {
        titel: "Keine Depotgebühr",
        text: "Die Depotführung kostet nichts. Eine Order kostet 2 € plus 0,25 %, mindestens 10,90 €.",
      },
      {
        titel: "Halal-Anlagen",
        text: "Welche Anlagen aus unserer Halal-Liste bei maxblue kaufbar sind, prüfen wir gerade Anlage für Anlage.",
      },
    ],
    checklisteTitel: ["2 Regeln halten dein maxblue-Depot", "riba-frei"],
    checkliste: [
      {
        titel: "Keine Zinsangebote annehmen.",
        text: "Bietet dir maxblue später Zinsen, Tagesgeld oder einen Kredit an, lehne ab. Dein Depot funktioniert ohne.",
      },
      derivate,
    ],
    faqs: [
      allgemeineFaq,
      {
        q: "Warum zeigt das Video Scalable Capital?",
        a: "Das Video zeigt die Einrichtung am Beispiel Scalable. Kontoeröffnung, Ausweis bestätigen, Geld einzahlen und erste Anlage wählen laufen bei maxblue genauso ab, nur die Menüs heißen anders.",
      },
      boerseFaq,
    ],
  },
  {
    // VG6-04 (25.11.2026): financeAds Commerzbank 3040, DirektDepot. Zins: schriftliche Antwort des Commerzbank-Kundencenters
    // vom 22.09.2026 (vergleichKorrekturenDaten.ts, DEPOT_QUELLEN). Kosten aus der Korrektur zum DirektDepot.
    kurzname: "commerzbank-direktdepot",
    anbieter: "Commerzbank",
    kurz: "Commerzbank",
    domain: "commerzbank.de",
    markenfarbe: "#FFCC00",
    art: "depot",
    pfad: "/dein-investmentstart/commerzbank-direktdepot",
    link: START_LINKS["commerzbank-direktdepot"],
    titel: ["In 10 Minuten steht", "dein Halal-Depot."],
    knopf: "Bei der Commerzbank eröffnen →",
    videoHinweis: true,
    chips: ["Aktien", "ETFs", "Sparpläne", "Depot einer Filialbank"],
    fakten: [
      {
        titel: "Guthaben ohne Zinsen",
        text: "Das Commerzbank-Kundencenter hat uns am 22.09.2026 schriftlich bestätigt: Guthaben auf dem Girokonto oder dem Verrechnungskonto Plus wird aktuell nicht verzinst.",
      },
      {
        titel: "Depot kostenlos mit einer Order im Quartal",
        text: "Mit einer Order oder einem Sparplan im Quartal kostet das Depot nichts, sonst 0,175 %, mindestens 4,95 € im Quartal. Eine Order kostet 4,90 € plus 0,25 %, mindestens 9,90 €.",
      },
      {
        titel: "Halal-Anlagen",
        text: "Welche Anlagen aus unserer Halal-Liste bei der Commerzbank kaufbar sind, prüfen wir gerade Anlage für Anlage.",
      },
    ],
    checklisteTitel: ["2 Regeln halten dein Commerzbank-Depot", "riba-frei"],
    checkliste: [
      {
        titel: "Keine Zinsangebote annehmen.",
        text: "Bietet dir die Commerzbank Tagesgeld, Festgeld oder einen Kredit an, lehne ab. Dein Depot funktioniert ohne.",
      },
      derivate,
    ],
    faqs: [
      allgemeineFaq,
      {
        q: "Warum zeigt das Video Scalable Capital?",
        a: "Das Video zeigt die Einrichtung am Beispiel Scalable. Kontoeröffnung, Ausweis bestätigen, Geld einzahlen und erste Anlage wählen laufen bei der Commerzbank genauso ab, nur die Menüs heißen anders.",
      },
      boerseFaq,
    ],
  },
  {
    kurzname: "justtrade",
    anbieter: "justTRADE",
    kurz: "justTRADE",
    domain: "justtrade.com",
    markenfarbe: "#2F3B47",
    art: "depot",
    pfad: "/dein-investmentstart/justtrade",
    link: START_LINKS["justtrade"],
    pflichthinweis: "Investitionen in Wertpapiere bergen Verlustrisiken.",
    titel: ["In 10 Minuten steht", "dein Halal-Depot."],
    knopf: "Bei justTRADE eröffnen →",
    videoHinweis: true,
    chips: ["Aktien", "ETFs", "ETF-Sparpläne 0 €", "0 € Depotgebühr"],
    fakten: [
      {
        titel: "Guthaben ohne Zinsen",
        text: "Das Preisverzeichnis nennt für Guthaben auf dem Verrechnungskonto 0,00 % Zins.",
      },
      {
        titel: "Halal-Anlagen kaufbar",
        text: "6 von 12 Halal-ETFs und Fonds unserer Liste, 2 von 3 Sukuk-Fonds und 5 von 7 Gold- und Silber-Anlagen sind bei justTRADE kaufbar.",
      },
      {
        titel: "Keine Depotgebühr",
        text: "Das Depot kostet nichts, eine Order kostet 1 € zzgl. marktüblicher Spreads. ETF-Sparpläne laufen kostenlos ab 25 € im Monat.",
      },
    ],
    checklisteTitel: ["2 Regeln halten dein justTRADE-Depot", "riba-frei"],
    checkliste: [
      {
        titel: "Keine Zinsangebote annehmen.",
        text: "Bietet dir justTRADE später Zinsen an, lehne ab. Dein Depot funktioniert ohne.",
      },
      derivate,
    ],
    faqs: [
      allgemeineFaq,
      {
        q: "Warum zeigt das Video Scalable Capital?",
        a: "Das Video zeigt die Einrichtung am Beispiel Scalable. Kontoeröffnung, Ausweis bestätigen, Geld einzahlen und erste Anlage wählen laufen bei justTRADE genauso ab, nur die Menüs heißen anders.",
      },
      boerseFaq,
    ],
  },
  {
    kurzname: "justtrade-krypto",
    anbieter: "justTRADE",
    kurz: "justTRADE",
    domain: "justtrade.com",
    markenfarbe: "#2F3B47",
    art: "krypto",
    pfad: "/dein-investmentstart/justtrade-krypto",
    link: START_LINKS["justtrade-krypto"],
    pflichthinweis: "Investitionen in Wertpapiere bergen Verlustrisiken.",
    titel: ["In 10 Minuten steht", "dein Krypto-Konto."],
    knopf: "Bei justTRADE starten →",
    videoHinweis: false,
    chips: ["Echte Coins", "74+ Coins", "Sparplan", "MiCA-Lizenz"],
    schritte: [
      { titel: "Konto eröffnen", text: "Krypto handelst du über dein justTRADE-Konto. Bestätigen per Video-, Post- oder E-Ident." },
      { titel: "Verwahrung freischalten", text: "Für deine Coins schließt du einen eigenen Verwahrvertrag mit der Tangany GmbH ab. Er kostet nichts." },
      { titel: "Erste Coins kaufen", text: "Der Mindestbetrag je Kauf liegt bei 50 €. Staking bleibt aus, solange du es nicht selbst aktivierst." },
    ],
    fakten: [
      {
        titel: "Echte Coins, verwahrt in München",
        text: "Du kaufst echte Coins, verwahrt bei der Tangany GmbH in München. Auf eine eigene Wallet übertragen kannst du sie nicht.",
      },
      {
        titel: "Ohne Zinsen",
        text: "justTRADE hat uns schriftlich bestätigt: Es gibt keine Zinsen auf Guthaben und kein automatisches Staking.",
      },
      {
        titel: "Keine Verwahrgebühr",
        text: "Konto, Depot und Verwahrung der Coins kosten nichts. Sparpläne sind möglich.",
      },
    ],
    checklisteTitel: ["2 Regeln halten dein justTRADE-Konto", "riba-frei"],
    checkliste: [
      {
        titel: "Staking aus lassen.",
        text: "Staking startet bei justTRADE nur, wenn du es selbst aktivierst. Lass es aus, dann bleiben deine Coins ohne Zins.",
      },
      derivate,
    ],
    faqs: [
      allgemeineFaq,
      {
        q: "Warum ist hier kein Video?",
        a: "Das Einrichtungsvideo zeigt ein Depot. Bei justTRADE sind es drei Schritte, die oben stehen: Konto eröffnen, Verwahrung freischalten, erste Coins kaufen.",
      },
      {
        q: "Kann ich meine Coins auf eine eigene Wallet holen?",
        a: "Nein. Laut justTRADE ist die Auslieferung von Kryptowerten nicht möglich. Wer seine Coins selbst verwahren will, braucht einen Anbieter mit Auszahlung.",
      },
    ],
  },
  {
    kurzname: "norisbank",
    anbieter: "norisbank",
    kurz: "norisbank",
    domain: "norisbank.de",
    markenfarbe: "#F26522",
    art: "girokonto",
    pfad: "/dein-investmentstart/norisbank",
    link: START_LINKS["norisbank"],
    titel: ["Dein zinsfreies", "Girokonto."],
    knopf: "Bei norisbank eröffnen →",
    videoHinweis: false,
    chips: ["Debitkarte 0 €", "Girocard 0 €", "Apple Pay", "Online-Konto"],
    schritte: [
      { titel: "Antrag online ausfüllen", text: "Das Top-Girokonto ist ein Online-Konto, du eröffnest es ohne Filiale." },
      { titel: "Per Video- oder Post-Ident bestätigen", text: "Personalausweis oder Reisepass in die Kamera halten oder in der Postfiliale vorzeigen." },
      { titel: "Loslegen", text: "Die Karte kommt per Post, danach Apple Pay einrichten." },
    ],
    fakten: [
      {
        titel: "Guthaben ohne Zinsen",
        text: "Das Top-Girokonto bringt keine Zinsen. Das Top-Zinskonto, das Neukunden dazu erhalten, ist ein eigenes Konto und bleibt ohne Einzahlung leer.",
      },
      {
        titel: "Kontoführung 0 €, ohne Bedingung",
        text: "Seit dem 1. Dezember 2026 kostet die Kontoführung nichts, für jedes Alter und auch ohne Mindestgeldeingang.",
      },
      {
        titel: "Sofort-Dispo bis 500 €",
        text: "Die Bank wirbt mit einem Sofort-Dispo bis 500 €, in den Vertragsbedingungen steht er nur auf Antrag. Im Vergleich zählt das Konto deshalb als Konto mit Dispo.",
      },
    ],
    checklisteTitel: ["2 Regeln halten dein norisbank-Konto", "riba-frei"],
    checkliste: [
      {
        titel: "Dispo und Top-Zinskonto nicht nutzen.",
        text: "Ein Dispo kostet Zinsen, das Top-Zinskonto bringt Zinsen. Das Girokonto funktioniert ohne beides.",
      },
      {
        titel: "Nicht ins Minus rutschen.",
        text: "Behalte deinen Kontostand im Blick, bevor Lastschriften abgehen. Ein Minus kostet Zinsen.",
      },
    ],
    faqs: [
      allgemeineFaq,
      {
        q: "Kann ich als Selbstständiger das Top-Girokonto eröffnen?",
        a: "Nein. Die norisbank nimmt nur Privatpersonen, die nicht selbstständig sind. Konten für Selbstständige stehen im Geschäftskonto-Vergleich.",
      },
      {
        q: "Warum Top-Girokonto und nicht Girokonto plus?",
        a: "Das Girokonto plus verzinst Guthaben, deshalb raten wir davon ab. Der Link führt direkt auf das Top-Girokonto.",
      },
      {
        q: "Ist ein Girokonto überhaupt halal?",
        a: "Ein Girokonto ohne Zinsen und ohne genutzten Kredit ist nach den gängigen Gelehrten-Standards erlaubt. Entscheidend sind die 2 Regeln aus der Checkliste.",
      },
    ],
  },
  {
    kurzname: "accountable",
    anbieter: "Accountable",
    kurz: "Accountable",
    domain: "accountable.de",
    markenfarbe: "#0057FA",
    art: "girokonto",
    pfad: "/dein-investmentstart/accountable",
    link: START_LINKS["accountable"],
    titel: ["Dein zinsfreies", "Geschäftskonto."],
    knopf: "Bei Accountable eröffnen →",
    videoHinweis: false,
    chips: ["Konto 0 €", "Virtuelle Debit Card 0 €", "Deutsche IBAN", "Steuerrücklagen"],
    schritte: [
      { titel: "Konto online eröffnen", text: "Du richtest das Geschäftskonto in der App ein, ohne Filiale." },
      { titel: "Per Video- oder E-Ident bestätigen", text: "Ausweis in die Kamera halten, eine Schufa-Abfrage gibt es nicht." },
      { titel: "Loslegen", text: "Die virtuelle Karte ist gleich da, die physische bestellst du in der App." },
    ],
    fakten: [
      {
        titel: "Guthaben ohne Zinsen",
        text: "Das Konto ist ein unverzinsliches Konto. Du musst nichts einstellen.",
      },
      {
        titel: "Kein Dispo",
        text: "Auf dem Konto ist keine Überziehung erlaubt. Eine Zahlung ohne Deckung wird abgelehnt.",
      },
      {
        titel: "Konto kostenlos",
        text: "Das Geschäftskonto kostet in jedem Tarif nichts. Die virtuelle Debit Card ist kostenlos, die physische kostet 7,50 €.",
      },
    ],
    checklisteTitel: ["2 Regeln halten dein Accountable-Konto", "riba-frei"],
    checkliste: [
      {
        titel: "Mit der Debit Card bezahlen.",
        text: "Die Karte bucht nur ab, was auf dem Konto liegt. Es entsteht kein Kredit.",
      },
      {
        titel: "Nicht ins Minus rutschen.",
        text: "Behalte den Kontostand im Blick. Wer das Konto bewusst überzieht, kann eine Gebühr bekommen.",
      },
    ],
    faqs: [
      allgemeineFaq,
      {
        q: "Gibt es auf dem Konto Zinsen?",
        a: "Nein. Nach den Bedingungen der Partnerbank Swan ist das Konto unverzinslich. Das Cashback von Accountable ist kein Zins.",
      },
      {
        q: "Ist ein Geschäftskonto überhaupt halal?",
        a: "Ein Konto ohne Zinsen und ohne genutzten Kredit ist nach den gängigen Gelehrten-Standards erlaubt. Entscheidend sind die 2 Regeln aus der Checkliste.",
      },
    ],
  },
  {
    // VG16 (30.11.2026): financeAds Postbank 426. Zins schriftlich (Mail 26.11.2026), Dispo und Karte aus geschaeftskontoVergleich.ts (POSTBANK).
    kurzname: "postbank-business",
    anbieter: "Postbank",
    kurz: "Postbank",
    domain: "postbank.de",
    markenfarbe: "#FFCC00",
    art: "girokonto",
    pfad: "/dein-investmentstart/postbank-business",
    link: START_LINKS["postbank-business"],
    titel: ["Dein zinsfreies", "Geschäftskonto."],
    knopf: "Bei der Postbank eröffnen →",
    videoHinweis: false,
    chips: ["Debitkarte inklusive", "Deutsche IBAN", "Filialen", "Für Selbstständige"],
    fakten: [
      { titel: "Guthaben ohne Zinsen", text: "Die Postbank hat uns am 26.11.2026 geschrieben: „Guthaben auf Geschäftskonten wird nicht verzinst.“" },
      { titel: "Kein Dispo ab Start", text: "Eine Kreditlinie gibt es nur, wenn du sie selbst beantragst." },
      { titel: "Debitkarte inklusive", text: "Zum Konto gehört die Postbank Card Business. Sie bucht nur ab, was auf dem Konto liegt." },
    ],
    checklisteTitel: ["2 Regeln halten dein Postbank-Konto", "riba-frei"],
    checkliste: [
      { titel: "Tagesgeld nicht eröffnen.", text: "Die Postbank wirbt mit einem Business Tagesgeld. Das ist ein eigenes Konto mit Zinsen. Dein Geschäftskonto funktioniert ohne." },
      { titel: "Keine Kreditlinie beantragen.", text: "Ohne Antrag gibt es keinen Kredit. Bleib im Guthaben und nutz die Debitkarte." },
    ],
    faqs: [
      allgemeineFaq,
      { q: "Gibt es auf dem Konto Zinsen?", a: "Nein. Die Postbank hat uns am 26.11.2026 geschrieben: „Guthaben auf Geschäftskonten wird nicht verzinst.“" },
    ],
  },
  {
    // VG16 (30.11.2026): financeAds Deutsche Bank 472. Zins schriftlich (Mail 27.11.2026), Dispo und Karte aus geschaeftskontoVergleich.ts (deutscheBank).
    kurzname: "deutsche-bank-business",
    anbieter: "Deutsche Bank",
    kurz: "Deutsche Bank",
    domain: "deutsche-bank.de",
    markenfarbe: "#0018A8",
    art: "girokonto",
    pfad: "/dein-investmentstart/deutsche-bank-business",
    link: START_LINKS["deutsche-bank-business"],
    titel: ["Dein zinsfreies", "Geschäftskonto."],
    knopf: "Bei der Deutschen Bank eröffnen →",
    videoHinweis: false,
    chips: ["Debitkarte inklusive", "Deutsche IBAN", "Filialen", "Für Selbstständige"],
    fakten: [
      { titel: "Guthaben ohne Zinsen", text: "Die Deutsche Bank hat uns am 27.11.2026 geschrieben: „Zahlungsverkehrskonten für Geschäftskunden der Deutschen Bank sind nicht verzinst.“" },
      { titel: "Kein Dispo ab Start", text: "Eine Geschäftskreditlinie gibt es nur, wenn du sie selbst beantragst." },
      { titel: "Debitkarte inklusive", text: "Zu jedem Geschäftskonto gehört die Deutsche Bank Card Business. Sie bucht nur ab, was auf dem Konto liegt." },
    ],
    checklisteTitel: ["2 Regeln halten dein Deutsche-Bank-Konto", "riba-frei"],
    checkliste: [
      { titel: "Kein Tagesgeld und keine Kreditkarte nutzen.", text: "Zinsen gibt es nur auf einem eigenen Einlagenkonto. Im PremiumKonto sind Kreditkarten dabei: Bezahl mit der Debitkarte." },
      { titel: "Keine Kreditlinie beantragen.", text: "Ohne Antrag gibt es keinen Kredit. Bleib im Guthaben." },
    ],
    faqs: [
      allgemeineFaq,
      { q: "Gibt es auf dem Konto Zinsen?", a: "Nein. Die Deutsche Bank hat uns am 27.11.2026 geschrieben: „Zahlungsverkehrskonten für Geschäftskunden der Deutschen Bank sind nicht verzinst.“" },
    ],
  },
  {
    // VG6-04 (25.11.2026): FinanceQuality N26 1782, Business-Werbemittel. Zins und Guthabenkonto aus den N26-AGB
    // (geschaeftskontoVergleich.ts, Konstante N26), Kosten aus dem Geschäftskonto-Vergleich.
    kurzname: "n26-business",
    anbieter: "N26",
    kurz: "N26",
    domain: "n26.com",
    markenfarbe: "#36A18B",
    art: "girokonto",
    pfad: "/dein-investmentstart/n26-business",
    link: START_LINKS["n26-business"],
    titel: ["Dein zinsfreies", "Geschäftskonto."],
    knopf: "Bei N26 eröffnen →",
    videoHinweis: false,
    chips: ["Business Standard 0 €", "Deutsche IBAN", "Mastercard", "Für Selbstständige"],
    schritte: [
      { titel: "Antrag in der App", text: "Name, Adresse, Ausweis und deine Selbstständigkeit angeben. Dauert ein paar Minuten." },
      { titel: "Identität bestätigen", text: "Ausweis in die Kamera halten, alles in der App." },
      { titel: "Loslegen", text: "Die virtuelle Business-Mastercard ist sofort da." },
    ],
    fakten: [
      {
        titel: "Guthaben ohne Zinsen",
        text: "Die N26-AGB sagen in Ziffer 2.5: „Für das Guthaben auf dem Konto erhältst du keine Zinsen.“",
      },
      {
        titel: "Guthabenkonto",
        text: "Laut Ziffer 2.3 der AGB wird das Konto als Guthabenkonto geführt. Einen Kredit gibt es nur, wenn du ihn selbst beantragst.",
      },
      {
        titel: "Für Selbstständige",
        text: "Die Business-Karte gibt N26 nur an selbstständige natürliche Personen, zum Beispiel Freelancer. Business Standard kostet 0 € im Monat.",
      },
    ],
    checklisteTitel: ["2 Regeln halten dein N26-Geschäftskonto", "riba-frei"],
    checkliste: [
      {
        titel: "Keinen Überzug oder Kredit abschließen.",
        text: "Beides kostet Zinsen. Dein Konto funktioniert ohne.",
      },
      {
        titel: "Kein Tagesgeld dazubuchen.",
        text: "Zinsen gibt es bei N26 nur mit einem eigenen Tagesgeldkonto. Eröffne keines.",
      },
    ],
    faqs: [
      allgemeineFaq,
      {
        q: "Ist ein Geschäftskonto überhaupt halal?",
        a: "Ein Konto ohne Zinsen und ohne genutzten Kredit ist nach den gängigen Gelehrten-Standards erlaubt. Entscheidend sind die 2 Regeln aus der Checkliste.",
      },
    ],
  },
  {
    // VG8-02 (25.11.2026): FinanceQuality Tide 2001, Werbemittel 24773. Sätze nur aus den Belegen in
    // geschaeftskontoVergleich.ts (Konstante TIDE), keine Bonus-Beträge.
    kurzname: "tide",
    anbieter: "Tide",
    kurz: "Tide",
    domain: "tide.co",
    markenfarbe: "#4B40EB",
    art: "girokonto",
    pfad: "/dein-investmentstart/tide",
    link: START_LINKS["tide"],
    titel: ["Dein zinsfreies", "Geschäftskonto."],
    knopf: "Bei Tide eröffnen →",
    videoHinweis: false,
    chips: ["Lite 0 € im Monat", "Debit Mastercard", "Ohne Schufa-Prüfung", "Für Selbstständige"],
    schritte: [
      { titel: "Konto online eröffnen", text: "Du richtest das Geschäftskonto in der App ein, ohne Filiale." },
      { titel: "Identität bestätigen", text: "Ausweis in die Kamera halten, alles in der App." },
      { titel: "Loslegen", text: "Die Debit Mastercard bestellst du in der App, die erste blaue Karte ist kostenlos." },
    ],
    fakten: [
      {
        titel: "Geschäftskonto ohne Zinsen",
        text: "In der Kontovereinbarung steht: „Your Tide Business Account is subject to 0% interest.“",
      },
      {
        titel: "Kein Dispo",
        text: "Im Preis- und Leistungsverzeichnis heißt es: Dispokredite nicht verfügbar. Ins Minus kommst du mit dem Konto nicht.",
      },
      {
        titel: "Debit Mastercard",
        text: "Tide gibt eine kostenlose Debit Mastercard aus, ohne Schufa-Prüfung. Die Karte bucht nur ab, was auf dem Konto liegt.",
      },
    ],
    checklisteTitel: ["2 Regeln halten dein Tide-Konto", "riba-frei"],
    checkliste: [
      {
        titel: "Nichts auf das Tagesgeldkonto buchen.",
        text: "Tide legt mit dem Geschäftskonto automatisch ein Tagesgeldkonto an. Zinsen gibt es nur auf Geld, das du selbst dorthin buchst. Lass es leer.",
      },
      {
        titel: "Mit der Debit Mastercard bezahlen.",
        text: "Die Karte bucht nur ab, was auf dem Konto liegt. Es entsteht kein Kredit.",
      },
    ],
    faqs: [
      allgemeineFaq,
      {
        q: "Ist ein Geschäftskonto überhaupt halal?",
        a: "Ein Konto ohne Zinsen und ohne genutzten Kredit ist nach den gängigen Gelehrten-Standards erlaubt. Entscheidend sind die 2 Regeln aus der Checkliste.",
      },
    ],
  },
  {
    // VG8-02 (25.11.2026): FinanceQuality Vivid Business 2036, Werbemittel 390901, seit VG20 (01.12.2026) financeAds 3448, Textlink 120568. Sätze nur aus den Belegen in
    // geschaeftskontoVergleich.ts (Konstante VIVID), keine Bonus-Beträge.
    kurzname: "vivid-business",
    anbieter: "Vivid",
    kurz: "Vivid",
    domain: "vivid.money",
    markenfarbe: "#7B2DFF",
    art: "girokonto",
    pfad: "/dein-investmentstart/vivid-business",
    link: START_LINKS["vivid-business"],
    titel: ["Dein zinsfreies", "Geschäftskonto."],
    knopf: "Bei Vivid eröffnen →",
    videoHinweis: false,
    chips: ["Business Free Start 0 €", "Visa Debit", "Für Selbstständige und Firmen"],
    schritte: [
      { titel: "Konto online eröffnen", text: "Du richtest das Geschäftskonto in der App ein, ohne Filiale." },
      { titel: "Identität bestätigen", text: "Ausweis in die Kamera halten, alles in der App." },
      { titel: "Loslegen", text: "Die Visa-Karte bestellst du in der App." },
    ],
    fakten: [
      {
        titel: "Guthaben ohne Zinsen",
        text: "Die Vivid-AGB sagen in Ziffer 3.10: „Ihr Guthaben auf dem Vivid-Konto berechtigt Sie nicht zu Zinsen.“",
      },
      {
        titel: "Kein Overdraft",
        text: "Laut Hilfe-Center bietet Vivid Business keinen Überziehungsservice an.",
      },
      {
        titel: "Visa Debit auf Guthabenbasis",
        text: "Die Visa-Karten von Vivid sind Debitkarten auf Guthabenbasis, ohne Kreditrahmen. Business Free Start kostet 0 € im Monat.",
      },
    ],
    checklisteTitel: ["2 Regeln halten dein Vivid-Konto", "riba-frei"],
    checkliste: [
      {
        titel: "Kein Zinskonto eröffnen.",
        text: "Zinsen gibt es bei Vivid nur auf dem Zinskonto, das du selbst eröffnest. Eröffne keines.",
      },
      {
        titel: "Mit der Visa Debit bezahlen.",
        text: "Die Karte nutzt nur das Geld, das auf dem Konto liegt. Es entsteht kein Kredit.",
      },
    ],
    faqs: [
      allgemeineFaq,
      {
        q: "Ist ein Geschäftskonto überhaupt halal?",
        a: "Ein Konto ohne Zinsen und ohne genutzten Kredit ist nach den gängigen Gelehrten-Standards erlaubt. Entscheidend sind die 2 Regeln aus der Checkliste.",
      },
    ],
  },
  {
    // DR33 (22.12.2026): financeAds 3448, Textlink Freelancer-Konto 120606, für die vier Freelance-Tarife. Sätze nur aus den Belegen in
    // geschaeftskontoVergleich.ts (Konstante VIVID, FREELANCE_FUER), keine Bonus-Beträge.
    kurzname: "vivid-freelance",
    anbieter: "Vivid",
    kurz: "Vivid",
    domain: "vivid.money",
    markenfarbe: "#7B2DFF",
    art: "girokonto",
    pfad: "/dein-investmentstart/vivid-freelance",
    link: START_LINKS["vivid-freelance"],
    titel: ["Dein zinsfreies", "Freelance-Konto."],
    knopf: "Bei Vivid eröffnen →",
    videoHinweis: false,
    chips: ["Freelance Standard 0 €", "Visa Debit", "Für Freiberufler und Gewerbe"],
    schritte: [
      { titel: "Konto online eröffnen", text: "Du richtest das Freelance-Konto in der App ein, ohne Filiale." },
      { titel: "Identität bestätigen", text: "Ausweis in die Kamera halten, alles in der App." },
      { titel: "Loslegen", text: "Die Visa-Karte bestellst du in der App." },
    ],
    fakten: [
      {
        titel: "Guthaben ohne Zinsen",
        text: "Die Vivid-AGB sagen in Ziffer 3.10: „Ihr Guthaben auf dem Vivid-Konto berechtigt Sie nicht zu Zinsen.“",
      },
      {
        titel: "Kein Overdraft",
        text: "Laut Hilfe-Center bietet Vivid Business keinen Überziehungsservice an.",
      },
      {
        titel: "Visa Debit auf Guthabenbasis",
        text: "Die Visa-Karten von Vivid sind Debitkarten auf Guthabenbasis, ohne Kreditrahmen. Freelance Standard kostet 0 € im Monat.",
      },
    ],
    checklisteTitel: ["2 Regeln halten dein Vivid-Konto", "riba-frei"],
    checkliste: [
      {
        titel: "Kein Zinskonto eröffnen.",
        text: "Zinsen gibt es bei Vivid nur auf dem Zinskonto, das du selbst eröffnest. Eröffne keines.",
      },
      {
        titel: "Mit der Visa Debit bezahlen.",
        text: "Die Karte nutzt nur das Geld, das auf dem Konto liegt. Es entsteht kein Kredit.",
      },
    ],
    faqs: [
      allgemeineFaq,
      {
        q: "Ist ein Geschäftskonto überhaupt halal?",
        a: "Ein Konto ohne Zinsen und ohne genutzten Kredit ist nach den gängigen Gelehrten-Standards erlaubt. Entscheidend sind die 2 Regeln aus der Checkliste.",
      },
    ],
  },
  {
    kurzname: "finom",
    anbieter: "FINOM",
    kurz: "FINOM",
    domain: "finom.co",
    markenfarbe: "#0057FA",
    art: "girokonto",
    pfad: "/dein-investmentstart/finom",
    link: START_LINKS["finom"],
    titel: ["Dein zinsfreies", "Geschäftskonto."],
    knopf: "Bei FINOM eröffnen →",
    videoHinweis: false,
    chips: ["Solo 0 € im Monat", "Visa Debit", "Apple Pay", "Ohne Filiale"],
    schritte: [
      { titel: "Online registrieren", text: "Du wählst, ob du als Freelancer oder mit einem Unternehmen startest." },
      { titel: "Identität bestätigen", text: "Per Videoanruf oder mit Selfie und einer Überweisung über 0,10 €, ohne Filiale." },
      { titel: "Loslegen", text: "Danach richtest du Karte und Apple Pay in der App ein." },
    ],
    fakten: [
      {
        titel: "Guthaben ohne Zinsen",
        text: "In den Tarifen Solo, Basic und Smart zahlt FINOM auf dem Geschäftskonto keine Zinsen. Zinsen gibt es dort nur im Interest Wallet, in das du selbst Geld überträgst.",
      },
      {
        titel: "Kein Dispo ab Start",
        text: "Im Tarif Solo gibt es keinen Dispo. Ab Basic schaltet FINOM ihn nie ohne deine Bestätigung frei.",
      },
      {
        titel: "Für Selbstständige und Firmen",
        text: "Freelancer und Unternehmen wie GmbH, UG oder GbR können ein Konto eröffnen. Solo für 0 € gibt es für Freiberufler und neu eingetragene Unternehmen.",
      },
    ],
    checklisteTitel: ["3 Regeln halten dein FINOM-Konto", "riba-frei"],
    checkliste: [
      {
        titel: "Solo, Basic oder Smart wählen.",
        text: "Im Tarif Core zahlt FINOM Zinsen aufs Guthaben. Lass ihn weg.",
      },
      {
        titel: "Kein Geld ins Interest Wallet übertragen.",
        text: "Dort gibt es Zinsen. Dein Geschäftskonto funktioniert ohne.",
      },
      {
        titel: "Keinen Dispo aktivieren.",
        text: "Ein Dispo kostet Zinsen. Er erscheint in der App nur als Angebot, aktiviere ihn nicht.",
      },
    ],
    faqs: [allgemeineFaq],
  },
  {
    kurzname: "commerzbank-girokonto",
    anbieter: "Commerzbank",
    kurz: "Commerzbank",
    domain: "commerzbank.de",
    markenfarbe: "#FFCC00",
    art: "girokonto",
    pfad: "/dein-investmentstart/commerzbank-girokonto",
    link: START_LINKS["commerzbank-girokonto"],
    titel: ["Dein zinsfreies", "Girokonto."],
    knopf: "Bei Commerzbank eröffnen →",
    videoHinweis: false,
    chips: ["Filialen", "Debitkarte 0 €", "Apple Pay"],
    schritte: [
      { titel: "Antrag ausfüllen", text: "Du beantragst das GiroKonto auf der Seite der Commerzbank." },
      { titel: "Per Video- oder Post-Ident bestätigen", text: "Ausweis in die Kamera halten oder in der Postfiliale vorzeigen." },
      { titel: "Loslegen", text: "Mit der Debitkarte richtest du danach Apple Pay ein." },
    ],
    fakten: [
      {
        titel: "Guthaben ohne Zinsen",
        text: "Der Preisaushang der Commerzbank nennt für Guthaben auf Girokonten 0,00 % im Jahr.",
      },
      {
        titel: "Kein Dispo ab Start",
        text: "Einen Dispo richtet die Commerzbank auf Wunsch und bei ausreichender Bonität ein. Ohne Antrag gibt es keinen.",
      },
    ],
    checklisteTitel: ["2 Regeln halten dein Commerzbank-Konto", "riba-frei"],
    checkliste: [
      {
        titel: "Keinen Dispo beantragen.",
        text: "Ein Dispo kostet Zinsen. Das GiroKonto funktioniert ohne.",
      },
      {
        titel: "Nicht ins Minus rutschen.",
        text: "Behalte deinen Kontostand im Blick, bevor Lastschriften abgehen. Ein Minus kostet Zinsen.",
      },
    ],
    faqs: [
      allgemeineFaq,
      {
        q: "Was kostet das GiroKonto?",
        a: "Die Kontoführung kostet laut Entgeltinformation der Commerzbank 4,90 € im Monat.",
      },
      {
        q: "Ist ein Girokonto überhaupt halal?",
        a: "Ein Girokonto ohne Zinsen und ohne genutzten Kredit ist nach den gängigen Gelehrten-Standards erlaubt. Entscheidend sind die 2 Regeln aus der Checkliste.",
      },
    ],
  },
  {
    kurzname: "smartbroker",
    anbieter: "Smartbroker+",
    kurz: "Smartbroker+",
    domain: "smartbrokerplus.de",
    markenfarbe: "#80FF04",
    art: "depot",
    pfad: "/dein-investmentstart/smartbroker",
    link: START_LINKS["smartbroker"],
    titel: ["In 10 Minuten steht", "dein Halal-Depot."],
    knopf: "Bei Smartbroker+ eröffnen →",
    videoHinweis: true,
    chips: ["Aktien", "ETFs", "Sukuk", "Sparpläne ab 1 €"],
    fakten: [
      {
        titel: "Verrechnungskonto ohne Zinsen",
        text: "Laut Konditionen gibt es Guthabenzinsen nur auf dem separaten Zinskonto. Das musst du eigens eröffnen.",
      },
      {
        titel: "Halal-Anlagen kaufbar",
        text: "Mindestens 8 von 12 Halal-ETFs und Fonds unserer Liste, alle 3 Sukuk-Fonds und alle 7 Gold- und Silber-Anlagen sind bei Smartbroker+ kaufbar.",
      },
      {
        titel: "Keine Depotgebühr",
        text: "Die Depotführung kostet nichts. ETF- und Aktien-Sparpläne laufen kostenlos ab 1 € im Monat.",
      },
    ],
    checklisteTitel: ["2 Regeln halten dein Smartbroker+-Depot", "riba-frei"],
    checkliste: [
      {
        titel: "Kein Zinskonto eröffnen.",
        text: "Smartbroker+ bietet ein Zinskonto mit Guthabenzins an. Eröffne es nicht, dein Depot funktioniert ohne.",
      },
      derivate,
    ],
    faqs: [
      allgemeineFaq,
      {
        q: "Warum zeigt das Video Scalable Capital?",
        a: "Das Video zeigt die Einrichtung am Beispiel Scalable. Kontoeröffnung, Ausweis bestätigen, Geld einzahlen und erste Anlage wählen laufen bei Smartbroker+ genauso ab, nur die Menüs heißen anders.",
      },
      boerseFaq,
    ],
  },
  {
    kurzname: "smartbroker-krypto",
    anbieter: "Smartbroker+",
    kurz: "Smartbroker+",
    domain: "smartbrokerplus.de",
    markenfarbe: "#80FF04",
    art: "krypto",
    pfad: "/dein-investmentstart/smartbroker-krypto",
    link: START_LINKS["smartbroker-krypto"],
    titel: ["In 10 Minuten steht", "dein Krypto-Konto."],
    knopf: "Bei Smartbroker+ starten →",
    videoHinweis: false,
    chips: ["Echte Coins", "39+ Coins", "Sparplan", "MiCA-Lizenz"],
    schritte: [
      { titel: "Depot eröffnen", text: "Krypto handelst du über dein Smartbroker+-Depot. Bestätigen per Video-, Post- oder E-Ident." },
      { titel: "Zinskonto weglassen", text: "Das Zinskonto ist freiwillig. Lass es weg, dann bleibt dein Guthaben ohne Zins." },
      { titel: "Erste Coins kaufen", text: "Der Mindestbetrag je Kauf liegt bei 0,01 €." },
    ],
    fakten: [
      {
        titel: "Echte Coins",
        text: "Du kaufst echte Coins, kein Zertifikat auf den Kurs. Auf eine eigene Wallet übertragen kannst du sie nicht.",
      },
      {
        titel: "Ohne Zinsen",
        text: "Smartbroker+ hat uns schriftlich bestätigt: Das Verrechnungskonto wird nicht verzinst, das Zinskonto ist freiwillig.",
      },
      {
        titel: "39+ Coins, Sparplan möglich",
        text: "MiCA-Lizenz aus Deutschland, Sparpläne sind möglich. Der Mindestbetrag je Kauf liegt bei 0,01 €.",
      },
    ],
    checklisteTitel: ["2 Regeln halten dein Smartbroker+-Konto", "riba-frei"],
    checkliste: [
      {
        titel: "Kein Zinskonto eröffnen.",
        text: "Smartbroker+ bietet ein Zinskonto mit Guthabenzins an. Eröffne es nicht, dein Konto funktioniert ohne.",
      },
      {
        titel: "Keine Kreditfunktionen nutzen.",
        text: "Smartbroker+ bietet Kreditfunktionen an. Laut Kundenservice funktioniert das Konto ohne.",
      },
    ],
    faqs: [
      allgemeineFaq,
      {
        q: "Warum ist hier kein Video?",
        a: "Das Einrichtungsvideo zeigt ein Depot. Bei Smartbroker+ sind es drei Schritte, die oben stehen: Depot eröffnen, Zinskonto weglassen, erste Coins kaufen.",
      },
      {
        q: "Kann ich meine Coins auf eine eigene Wallet holen?",
        a: "Nein. Laut Smartbroker+ ist eine Übertragung in eine externe Wallet nicht möglich. Wer seine Coins selbst verwahren will, braucht einen Anbieter mit Auszahlung.",
      },
    ],
  },
  {
    kurzname: "umweltbank",
    anbieter: "UmweltBank",
    kurz: "UmweltBank",
    domain: "umweltbank.de",
    markenfarbe: "#0B8A3B",
    art: "girokonto",
    pfad: "/dein-investmentstart/umweltbank",
    link: START_LINKS["umweltbank"],
    titel: ["Dein zinsfreies", "Girokonto."],
    knopf: "Bei UmweltBank eröffnen →",
    videoHinweis: false,
    chips: ["Debitkarte", "Apple Pay", "Kein Dispo ab Start", "Online-Konto"],
    schritte: [
      { titel: "Antrag online ausfüllen", text: "Das UmweltGiro ist ein Online-Konto, du eröffnest es ohne Filiale." },
      { titel: "Per Video-, Post- oder E-Ident bestätigen", text: "Ausweis in die Kamera halten, in der Postfiliale vorzeigen oder mit dem Online-Ausweis bestätigen." },
      { titel: "Loslegen", text: "Die Karte kommt per Post, danach Apple Pay einrichten." },
    ],
    fakten: [
      {
        titel: "Guthaben ohne Zinsen",
        text: "Laut UmweltBank erhältst du für Geld auf dem Girokonto keine Zinsen.",
      },
      {
        titel: "Kein Dispo ab Start",
        text: "Einen Dispo gibt es nur, wenn du ihn beantragst. Die Karte ist eine Debitkarte und bucht direkt vom Konto ab.",
      },
      {
        titel: "4,90 € im Monat",
        text: "Die Kontoführung kostet 4,90 € im Monat, im Jahr 58,80 €.",
      },
    ],
    checklisteTitel: ["2 Regeln halten dein UmweltBank-Konto", "riba-frei"],
    checkliste: [
      {
        titel: "Bei der Eröffnung keinen Dispo beantragen.",
        text: "Die UmweltBank bietet im Antrag einen Dispokredit von 500 € an. Wähle ihn nicht, das Konto funktioniert ohne.",
      },
      {
        titel: "Nicht ins Minus rutschen.",
        text: "Auch ohne Dispo kann ein geduldetes Minus Zinsen kosten. Behalte deinen Kontostand im Blick, bevor Lastschriften abgehen.",
      },
    ],
    faqs: [
      allgemeineFaq,
      {
        q: "Ist ein Girokonto überhaupt halal?",
        a: "Ein Girokonto ohne Zinsen und ohne genutzten Kredit ist nach den gängigen Gelehrten-Standards erlaubt. Entscheidend sind die 2 Regeln aus der Checkliste.",
      },
    ],
  },
  {
    kurzname: "finst",
    anbieter: "Finst",
    kurz: "Finst",
    domain: "finst.com",
    markenfarbe: "#34C4CC",
    art: "krypto",
    pfad: "/dein-investmentstart/finst",
    link: START_LINKS["finst"],
    pflichthinweis:
      "Investitionen in Kryptowerte sind mit dem Risiko des Kapitalverlusts verbunden. Kryptowerte sind sehr volatil und du kannst einen Teil oder deine gesamte Investition verlieren. Informiere dich immer selbst, bevor du investierst, und investiere nur Geld, dessen Verlust du dir leisten kannst.",
    titel: ["In 10 Minuten steht", "dein Krypto-Konto."],
    knopf: "Bei Finst starten →",
    videoHinweis: false,
    chips: ["Echte Coins", "Eigene Wallet", "400+ Coins", "MiCA-Lizenz"],
    schritte: [
      { titel: "Konto eröffnen", text: "Registrieren, dann per Foto-Ident mit dem Ausweis bestätigen." },
      { titel: "Staking aus lassen", text: "Staking läuft bei Finst nur, wenn du es selbst aktivierst. Lass es aus, dann bleiben deine Coins ohne Zins." },
      { titel: "Erste Coins kaufen", text: "Ab 0,05 € per Echtzeitüberweisung. Danach auf deine eigene Wallet übertragbar." },
    ],
    fakten: [
      {
        titel: "Echte Coins, keine Zertifikate",
        text: "Du kaufst den Coin selbst und kannst ihn laut Finst auf eine eigene Wallet senden. Kein ETP, kein Zertifikat auf den Kurs.",
      },
      {
        titel: "Ohne Zinsen nutzbar",
        text: "Staking startet bei Finst erst, wenn du es mit einem Klick aktivierst. Lass es aus, dann bleiben deine Coins ohne Zins.",
      },
      {
        titel: "400+ Coins, 0,15 % Gebühr",
        text: "MiCA-Lizenz aus den Niederlanden, laut Finst 0,15 % Gebühr ohne extra Spread. Die Auszahlung von Bitcoin kostet 2,61 €.",
      },
    ],
    checklisteTitel: ["2 Regeln halten dein Finst-Konto", "riba-frei"],
    checkliste: [
      {
        titel: "Staking aus lassen.",
        text: "Finst startet Staking erst, wenn du es selbst aktivierst. Lass den Schalter aus.",
      },
      derivate,
    ],
    faqs: [
      allgemeineFaq,
      {
        q: "Warum ist bei Finst kein Video?",
        a: "Das Einrichtungsvideo zeigt ein Depot. Bei Finst sind es drei Schritte, die oben stehen: Konto eröffnen, Staking aus lassen, erste Coins kaufen.",
      },
      {
        q: "Ist Finst halal nutzbar?",
        a: "Mit den 2 Regeln aus der Checkliste. Du besitzt echte Coins, kannst sie auf deine eigene Wallet holen, und ohne Staking fällt kein Zins an.",
      },
    ],
  },
  {
    kurzname: "flatex",
    anbieter: "flatex",
    kurz: "flatex",
    domain: "flatex.de",
    markenfarbe: "#F47323",
    art: "depot",
    pfad: "/dein-investmentstart/flatex",
    link: START_LINKS["flatex"],
    pflichthinweis: "Investieren birgt Verlustrisiken.",
    titel: ["In 10 Minuten steht", "dein Halal-Depot."],
    knopf: "Bei flatex eröffnen →",
    videoHinweis: true,
    chips: ["Aktien", "ETFs", "Alle 22 Halal-Anlagen", "Sparpläne ab 1 €"],
    fakten: [
      {
        titel: "Guthaben ohne Zinsen",
        text: "Das Preisverzeichnis nennt für Guthaben auf dem Cash-Konto 0,00 % Zins.",
      },
      {
        titel: "Alle Halal-Anlagen kaufbar",
        text: "Alle 12 Halal-ETFs und Fonds unserer Liste, alle 3 Sukuk-Fonds und alle 7 Gold- und Silber-Anlagen sind bei flatex kaufbar.",
      },
      {
        titel: "Keine Depotgebühr",
        text: "Das Depot kostet nichts, exkl. Verwahrgebühr für Xetra-Gold, ADRs, GDRs. Eine Order kostet 5,90 €, an einigen Handelsplätzen kommen 2 € Fremdkosten dazu. ETF-Sparpläne kosten 0 € zzgl. marktüblicher Spreads, Zuwendungen und Produktkosten.",
      },
    ],
    checklisteTitel: ["3 Regeln halten dein flatex-Depot", "riba-frei"],
    checkliste: [
      {
        // VG27 (flatex-Mail 03.12.2026, Elias VG26-02): kein automatischer Kredit mehr bei Eröffnung.
        titel: "Keinen Wertpapierkredit beantragen.",
        text: "flatex richtet bei der Kontoeröffnung keinen Kredit mehr ein. Einen Wertpapierkredit gibt es nur, wenn du ihn später extra beantragst. Das lässt du einfach weg.",
      },
      {
        titel: "Keine Zinsangebote annehmen.",
        text: "Bietet dir flatex später Zinsen an, lehne ab. Dein Depot funktioniert ohne.",
      },
      derivate,
    ],
    faqs: [
      allgemeineFaq,
      {
        q: "Warum zeigt das Video Scalable Capital?",
        a: "Das Video zeigt die Einrichtung am Beispiel Scalable. Kontoeröffnung, Ausweis bestätigen, Geld einzahlen und erste Anlage wählen laufen bei flatex genauso ab, nur die Menüs heißen anders.",
      },
      {
        q: "Richtet flatex einen Kredit ein?",
        a: "Nein. flatex richtet bei der Kontoeröffnung keinen Wertpapierkredit mehr ein, er kommt nur auf deinen Antrag. Hast du aus früherer Zeit noch einen flex-Kredit, teilst du flatex in Textform mit, dass du darauf verzichtest.",
      },
      boerseFaq,
    ],
  },
  {
    kurzname: "flatex-krypto",
    anbieter: "flatex",
    kurz: "flatex",
    domain: "flatex.de",
    markenfarbe: "#F47323",
    art: "krypto",
    pfad: "/dein-investmentstart/flatex-krypto",
    link: START_LINKS["flatex-krypto"],
    pflichthinweis:
      "Investieren birgt Verlustrisiken. Kryptowerte sind hochvolatile Vermögenswerte. Der Wert kann stark schwanken. Es besteht das Risiko des vollständigen Verlusts des Kapitals.",
    titel: ["In 10 Minuten steht", "dein Krypto-Konto."],
    knopf: "Bei flatex starten →",
    videoHinweis: false,
    chips: ["Echte Coins", "25 Coins", "0,6 % inkl. Spreads", "Verwahrung in München"],
    schritte: [
      { titel: "Depot eröffnen", text: "Krypto handelst du über dein flatex-Depot. Laut flatex brauchst du ein Einzeldepot, einen Wohnsitz in Deutschland und musst volljährig sein." },
      { titel: "Identität bestätigen", text: "Per Video-, Post- oder E-Ident." },
      { titel: "Erste Coins kaufen", text: "Bitcoin und 24 weitere Kryptowerte stehen zur Wahl." },
    ],
    fakten: [
      {
        titel: "Echte Coins, verwahrt in München",
        text: "Du kaufst echte Coins, verwahrt beim deutschen Kryptoverwahrer Tangany in München. Auf eine eigene Wallet übertragen kannst du sie nicht.",
      },
      {
        titel: "Guthaben ohne Zinsen",
        text: "Das Preisverzeichnis nennt für Guthaben auf dem Cash-Konto 0,00 % Zins.",
      },
      {
        titel: "Kosten",
        text: "Liquide Kryptowerte wie Bitcoin kosten laut flatex 0,6 % Gesamtkosten inkl. Spreads bei handelsüblichem Ordervolumen, weniger liquide 0,7 %.",
      },
    ],
    checklisteTitel: ["2 Regeln halten dein flatex-Konto", "riba-frei"],
    checkliste: [
      {
        // VG27 (flatex-Mail 03.12.2026, Elias VG26-02): kein automatischer Kredit mehr bei Eröffnung.
        titel: "Keinen Wertpapierkredit beantragen.",
        text: "flatex richtet bei der Kontoeröffnung keinen Kredit mehr ein. Einen Wertpapierkredit gibt es nur, wenn du ihn später extra beantragst. Das lässt du einfach weg.",
      },
      derivate,
    ],
    faqs: [
      allgemeineFaq,
      {
        q: "Warum ist hier kein Video?",
        a: "Das Einrichtungsvideo zeigt ein Depot. Bei flatex sind es drei Schritte, die oben stehen: Depot eröffnen, Identität bestätigen, erste Coins kaufen.",
      },
      {
        q: "Kann ich meine Coins auf eine eigene Wallet holen?",
        a: "Nein. Laut flatex ist die Auslieferung von Kryptowerten derzeit nicht möglich. Wer seine Coins selbst verwahren will, braucht einen Anbieter mit Auszahlung.",
      },
    ],
  },
  {
    kurzname: "zoya",
    anbieter: "Zoya",
    kurz: "Zoya",
    domain: "zoya.finance",
    markenfarbe: "#123331",
    art: "app",
    pfad: "/dein-investmentstart/zoya",
    link: START_LINKS["zoya"],
    titel: ["Ist deine Aktie halal?", "Prüf sie nach AAOIFI."],
    knopf: "Zoya laden \u2192",
    videoHinweis: false,
    chips: ["Maßstab AAOIFI", "Gelehrte mit Namen", "Deutsche Aktien", "Kostenlos laden"],
    schritte: [
      { titel: "App laden", text: "Über den Knopf lädst du Zoya. Laden kostet nichts, die App ist auf Englisch." },
      { titel: "Aktie suchen", text: "Gib Namen oder Kürzel ein. Deutschland gehört zu den Märkten, die Zoya abdeckt, neben den USA, Großbritannien und weiteren." },
      { titel: "Status lesen", text: "Kostenlos siehst du den Status jeder Aktie. Die Zahlen hinter dem Urteil zeigt Zoya in Pro." },
    ],
    fakten: [
      {
        titel: "Maßstab AAOIFI, Gelehrte mit Namen",
        text: "Zoya prüft nach AAOIFI, den Standards einer gemeinnützigen Organisation in Bahrain für islamische Finanzen. Die Gelehrten dahinter stehen mit Namen da: Sheikh Joe Bradford und Sheikh Umer Khan.",
      },
      {
        titel: "Aktien, ETFs und Fonds",
        text: "Über 40.000 Papiere. Bei ETFs und Fonds aus den USA prüft Zoya die Positionen im Fonds, kostenlos die zehn größten.",
      },
      {
        titel: "Depot und Zakat",
        text: "Du kannst dein Depot verbinden, kostenlos ein Konto. Der Zakat Rechner zeigt dir, was auf deine Investments fällig ist.",
      },
    ],
    checklisteTitel: ["2 Dinge, die die App", "nicht für dich macht"],
    checkliste: [
      {
        titel: "Die Reinigung rechnest du selbst.",
        text: "Zoya zeigt dir in Pro den Anteil unerlaubter Einnahmen einer Aktie. Welchen Betrag du davon spendest, rechnest du selbst aus.",
      },
      {
        titel: "Eine andere App kann anders ausfallen.",
        text: "Apps rechnen nach unterschiedlichen Regelwerken. AAOIFI misst Schulden am Marktwert, andere am Gesamtwert der Bilanz. Bei Firmen nahe der Grenze kann das Ergebnis kippen.",
      },
    ],
    faqs: [
      {
        q: "Kostet mich der Link etwas?",
        a: "Laden kostet nichts, im App Store ist Zoya kostenlos mit In-App-Käufen. Die Preise für Zoya Pro stehen im App Store unter In-App-Käufe, auf der Website nennt Zoya keinen. Startest du über meinen Link, gibt Zoya einen Teil an mich weiter.",
      },
      {
        q: "Warum ist hier kein Video?",
        a: "Das Einrichtungsvideo zeigt ein Depot. Bei Zoya sind es drei Schritte, die oben stehen: App laden, Aktie suchen, Status lesen.",
      },
      {
        q: "Gibt es Zoya auf Deutsch?",
        a: "Nein, nur auf Englisch. Die Begriffe dafür erklären wir in unseren Beiträgen auf Deutsch.",
      },
    ],
  },  /* ------------------------------------------------------------------ Österreich und Schweiz (DACH1, 23.11.2026)
     Eigene Startseiten je Land: Kurzname mit -at oder -ch, Texte nur mit Belegen für das Land (src/data/land/). Keine
     deutschen Steuerversprechen. Traders Place, Smartbroker+ und DKB sind dieselben Produkte wie in Deutschland, in
     Österreich aber nicht steuereinfach (Finanzfluss Depot-Vergleich Österreich, Stand 01.10.2026). */
  {
    kurzname: "scalable-at",
    anbieter: "Scalable Capital",
    kurz: "Scalable",
    domain: "scalable.capital",
    markenfarbe: "#22DFCF",
    art: "depot",
    pfad: "/dein-investmentstart/scalable-at",
    link: START_LINKS["scalable-at"],
    risikoUrl: "https://de.scalable.capital/risiko",
    /* VG16 (30.11.2026): Zins schriftlich belegt (Scalable, Mail 26.11.2026). VW5 (15.12.2026): Seite offen, AT-Link aus dem Direktprogramm (cpid 6). */
    titel: ["In 10 Minuten steht", "dein Depot."],
    knopf: "Bei Scalable eröffnen →",
    videoHinweis: false,
    chips: ["Steuereinfach für Neukunden", "ETFs", "Gold", "Sparpläne ab 1 €"],
    fakten: [
      {
        titel: "Halal-Anlagen für Österreich",
        text: "Laut justETF Österreich gibt es bei Scalable den iShares MSCI World Islamic, zwei weitere Halal-ETFs, den iShares USD Sukuk und den Royal Mint Gold-ETC als Sparplan.",
      },
      {
        titel: "Steuereinfach für Neukunden",
        text: "Laut Finanzfluss führt Scalable die KESt für Neukunden in Österreich ab.",
      },
      {
        titel: "Start ab 1 €, Depot kostenlos",
        text: "Keine Depotgebühr, ETF-Sparpläne ohne Ausführungskosten ab 1 €, eine Order kostet 0,99 €.",
      },
    ],
    checklisteTitel: ["2 Regeln vor dem Start bei", "Scalable"],
    checkliste: [
      {
        titel: "Tagesgeldkonto nicht eröffnen.",
        text: "Scalable zahlt Zinsen auf ein getrenntes Tagesgeldkonto. Eröffne es nicht, dein Depot funktioniert ohne.",
      },
      derivate,
    ],
    faqs: [
      allgemeineFaq,
      {
        q: "Bleibt mein Guthaben ohne Zinsen?",
        a: "Ja. Scalable hat uns am 26.11.2026 geschrieben: „Zinsen gibt es nur im separaten Tagesgeldkonto.“ Eröffne das Tagesgeld nicht.",
      },
      {
        q: "Kann ich mit Wohnsitz in Österreich eröffnen?",
        a: "Ja. Scalable hat eine Seite für Österreich und nimmt Neukunden mit Wohnsitz in Österreich an.",
      },
      boerseFaq,
    ],
  },
  {
    kurzname: "traders-place-at",
    anbieter: "Traders Place",
    kurz: "Traders Place",
    domain: "tradersplace.de",
    markenfarbe: "#12A391",
    art: "depot",
    pfad: "/dein-investmentstart/traders-place-at",
    link: START_LINKS["traders-place-at"],
    titel: ["In 10 Minuten steht", "dein Halal-Depot."],
    knopf: "Bei Traders Place eröffnen →",
    videoHinweis: true,
    chips: ["Aktien", "ETFs", "Gold", "Sukuk"],
    fakten: [
      {
        /* Prüfung DACH1 M-2: Zählung für Österreich (nur dort zugelassene Papiere, src/data/land/oesterreich.ts), nie die deutsche. */
        titel: "Halal-Anlagen für Österreich",
        text: "Laut der Wertpapiersuche von Traders Place handelbar: fünf der sechs Halal-ETFs und Fonds, die in Österreich zugelassen sind (iShares MSCI World Islamic, Invesco Dow Jones Islamic, Invesco MSCI ACWI Islamic, HANetf Saturna Al-Kawthar, Comgest Growth Europe S), dazu iShares USD Sukuk und die acht Edelmetall-ETCs. Der Franklin Shariah Technology Fund steht dort nicht im Angebot. Für diese Papiere liegt die Zulassung in Österreich vor.",
      },
      {
        titel: "Guthaben ohne Zinsen",
        text: "Dein Guthaben auf dem Verrechnungskonto hat 0 % Zinsen. Zinsen gibt es nur auf dem eigenen Zinskonto.",
      },
      {
        titel: "Nicht steuereinfach",
        text: "Traders Place führt die KESt nicht für dich ab. Deine Erträge gibst du in Österreich selbst in der Steuererklärung an.",
      },
    ],
    checklisteTitel: ["2 Regeln halten dein Traders-Place-Depot", "riba-frei"],
    checkliste: [
      {
        titel: "Kein Zinskonto eröffnen.",
        text: "Traders Place bietet zusätzlich ein verzinstes Zinskonto an. Das Depot funktioniert ohne. Einfach nicht abschließen.",
      },
      derivate,
    ],
    faqs: [
      allgemeineFaq,
      {
        q: "Kann ich mit Wohnsitz in Österreich eröffnen?",
        a: "Ja. Finanzfluss führt Traders Place im Depot-Vergleich für Österreich, und das Partnerprogramm gilt für Deutschland und Österreich.",
      },
      {
        q: "Warum zeigt das Video Scalable Capital?",
        a: "Das Video zeigt die Einrichtung am Beispiel Scalable. Kontoeröffnung, Ausweis bestätigen, Geld einzahlen und erste Anlage wählen laufen bei Traders Place genauso ab, nur die Menüs heißen anders.",
      },
      boerseFaq,
    ],
  },
  {
    kurzname: "smartbroker-at",
    anbieter: "Smartbroker+",
    kurz: "Smartbroker+",
    domain: "smartbrokerplus.de",
    markenfarbe: "#80FF04",
    art: "depot",
    pfad: "/dein-investmentstart/smartbroker-at",
    link: START_LINKS["smartbroker-at"],
    titel: ["In 10 Minuten steht", "dein Halal-Depot."],
    knopf: "Bei Smartbroker+ eröffnen →",
    videoHinweis: true,
    chips: ["Aktien", "ETFs", "Sukuk", "Sparpläne ab 1 €"],
    fakten: [
      {
        titel: "Verrechnungskonto ohne Zinsen",
        text: "Laut Konditionen gibt es Guthabenzinsen nur auf dem separaten Zinskonto. Das musst du eigens eröffnen.",
      },
      {
        titel: "Halal-Anlagen kaufbar",
        /* Prüfung DACH1 M-2 und Prüfung 2: nur Papiere mit Zulassungsbeleg des Herausgebers für Österreich. */
        text: "Bei Smartbroker+ kaufbar: alle sechs Halal-ETFs und Fonds, die in Österreich zugelassen sind (iShares MSCI World Islamic, Invesco Dow Jones Islamic, Invesco MSCI ACWI Islamic, HANetf Saturna Al-Kawthar, Comgest Growth Europe S, Franklin Shariah Technology Fund), dazu iShares USD Sukuk und die acht Edelmetall-ETCs. Für diese Papiere liegt die Zulassung in Österreich vor.",
      },
      {
        titel: "Nicht steuereinfach",
        text: "Smartbroker+ führt die KESt nicht für dich ab. Deine Erträge gibst du in Österreich selbst in der Steuererklärung an.",
      },
    ],
    checklisteTitel: ["2 Regeln halten dein Smartbroker+-Depot", "riba-frei"],
    checkliste: [
      {
        titel: "Kein Zinskonto eröffnen.",
        text: "Smartbroker+ bietet ein Zinskonto mit Guthabenzins an. Eröffne es nicht, dein Depot funktioniert ohne.",
      },
      derivate,
    ],
    faqs: [
      allgemeineFaq,
      {
        q: "Warum zeigt das Video Scalable Capital?",
        a: "Das Video zeigt die Einrichtung am Beispiel Scalable. Kontoeröffnung, Ausweis bestätigen, Geld einzahlen und erste Anlage wählen laufen bei Smartbroker+ genauso ab, nur die Menüs heißen anders.",
      },
      boerseFaq,
    ],
  },
  {
    kurzname: "dkb-depot-at",
    anbieter: "DKB",
    kurz: "DKB",
    domain: "dkb.de",
    markenfarbe: "#1283E0",
    art: "depot",
    pfad: "/dein-investmentstart/dkb-depot-at",
    link: START_LINKS["dkb-depot-at"],
    titel: ["In 10 Minuten steht", "dein Halal-Depot."],
    knopf: "Bei DKB eröffnen →",
    videoHinweis: true,
    chips: ["Aktien", "ETFs", "Fonds", "Sparpläne"],
    fakten: [
      {
        titel: "Depot und Girokonto aus einer Hand",
        text: "Das DKB-Depot rechnet über das DKB-Girokonto ab. Das Guthaben dort liegt ohne Zinsen, du brauchst kein Tagesgeld.",
      },
      {
        /* Prüfung 2 (S-4): Quelle ist die Programmbeschreibung der DKB bei FinanceQuality, nicht die DKB-Website. */
        titel: "Auch mit Wohnsitz in Österreich",
        text: "Laut Partnerprogramm der DKB kannst du das Depot mit Wohnsitz in Österreich eröffnen. Den Ausweis bestätigst du per Video-Ident.",
      },
      {
        /* Prüfung 2: Finanzfluss Depot-Vergleich Österreich, deutsche Depotanbieter führen die KESt nicht ab. */
        titel: "Nicht steuereinfach",
        text: "Die DKB führt die KESt nicht für dich ab. Deine Erträge gibst du in Österreich selbst in der Steuererklärung an.",
      },
    ],
    checklisteTitel: ["2 Regeln halten dein DKB-Depot", "riba-frei"],
    checkliste: [
      {
        titel: "Kein Tagesgeld und keine Überziehung nutzen.",
        text: "Die DKB bietet Tagesgeld und einen Überziehungsrahmen an. Beides bringt Zinsen ins Spiel. Das Depot funktioniert ohne.",
      },
      derivate,
    ],
    faqs: [
      allgemeineFaq,
      {
        q: "Warum zeigt das Video Scalable Capital?",
        a: "Das Video zeigt die Einrichtung am Beispiel Scalable. Kontoeröffnung, Ausweis bestätigen, Geld einzahlen und erste Anlage wählen laufen bei der DKB genauso ab, nur die Menüs heißen anders.",
      },
      boerseFaq,
    ],
  },
  {
    kurzname: "easybank-depot-at",
    anbieter: "easybank",
    kurz: "easybank",
    domain: "easybank.at",
    markenfarbe: "#84B816",
    art: "depot",
    pfad: "/dein-investmentstart/easybank-depot-at",
    link: START_LINKS["easybank-depot-at"],
    titel: ["In 10 Minuten steht", "dein Depot."],
    knopf: "Bei easybank eröffnen →",
    videoHinweis: true,
    chips: ["Steuereinfach", "Wiener Börse", "Sparpläne ab 50 €", "BAWAG-Gruppe"],
    fakten: [
      {
        titel: "Verrechnungskonto ohne Zinsen",
        text: "Das Verrechnungskonto zum Depot hat laut easybank 0,00 % Grundzinssatz. Du musst nichts abschalten.",
      },
      {
        titel: "Steuereinfach",
        text: "easybank führt die KESt in Österreich für dich ab, laut Finanzfluss ist das Depot steuereinfach.",
      },
      {
        titel: "Kosten",
        text: "Eine Order kostet 4,95 €, ein Sparplan 1,25 € je Ausführung. Dazu kommen eine Depotgebühr und 18 € im Jahr fürs Verrechnungskonto.",
      },
    ],
    checklisteTitel: ["2 Regeln halten dein easybank-Depot", "riba-frei"],
    checkliste: [
      {
        titel: "Kein Sparkonto und keinen Kredit abschließen.",
        text: "easybank bietet verzinste Sparkonten und Kredite an. Dein Depot funktioniert ohne. Einfach nicht abschließen.",
      },
      derivate,
    ],
    faqs: [
      allgemeineFaq,
      {
        q: "Welche Halal-ETFs gibt es bei easybank?",
        a: "Welche Anlagen aus unserer Halal-Liste bei easybank kaufbar sind, prüfen wir gerade. Den aktuellen Stand siehst du im Depot-Vergleich für Österreich.",
      },
      boerseFaq,
    ],
  },
  {
    kurzname: "easybank-girokonto-at",
    anbieter: "easybank",
    kurz: "easybank",
    domain: "easybank.at",
    markenfarbe: "#84B816",
    art: "girokonto",
    pfad: "/dein-investmentstart/easybank-girokonto-at",
    link: START_LINKS["easybank-girokonto-at"],
    titel: ["Dein zinsfreies", "Girokonto."],
    knopf: "Bei easybank eröffnen →",
    videoHinweis: false,
    chips: ["0 € ab 400 € Gehalt", "Debitkarte gratis", "Hauptwohnsitz Österreich"],
    schritte: [
      { titel: "Antrag online ausfüllen", text: "Name, Adresse und Ausweis. Dauert ein paar Minuten." },
      { titel: "Identität bestätigen", text: "Den Ausweis bestätigst du im Antrag online." },
      { titel: "Karte kommt per Post", text: "Die easy karte ist eine Debitkarte und bucht direkt vom Konto ab." },
    ],
    fakten: [
      {
        titel: "Guthaben ohne Zinsen",
        text: "Laut easybank gibt es auf das Guthaben 0 % Zinsen. Du musst nichts abschalten.",
      },
      {
        titel: "Debitkarte gratis",
        text: "Die easy karte ist eine Debitkarte ohne Kreditrahmen. Eine Kreditkarte gibt es nur, wenn du sie extra beantragst.",
      },
      {
        titel: "0 € ab 400 € Gehalt",
        text: "Ab 400 € Gehaltseingang im Monat oder unter 27 kostet das Konto nichts, sonst 14,70 € im Quartal.",
      },
    ],
    checklisteTitel: ["2 Regeln halten dein easybank-Konto", "riba-frei"],
    checkliste: [
      {
        titel: "Keine Überziehung beantragen.",
        text: "Eine Überziehung kostet Zinsen, sobald du sie nutzt. Beantrage sie nicht.",
      },
      {
        titel: "Kein Sparkonto und keine Kreditkarte mit Teilzahlung.",
        text: "Beides bringt Zinsen ins Spiel. Die Debitkarte reicht für alles im Alltag.",
      },
    ],
    faqs: [
      allgemeineFaq,
      {
        q: "Ist ein Girokonto überhaupt halal?",
        a: "Ein Girokonto ohne Zinsen und ohne genutzten Kredit ist nach den gängigen Gelehrten-Standards erlaubt. Entscheidend sind die 2 Regeln aus der Checkliste.",
      },
    ],
  },
  /* VG17 (30.11.2026): flatex Österreich, financeAds 335 angenommen. Zahlen aus src/data/land/oesterreich.ts (flatex-depot-at), nie die
     deutschen (12 Halal-ETFs, 22 Anlagen). Pflichthinweise von flatex (Liste „AT / DE“, financeAds, 30.11.2026) stehen im Text der Seite:
     Fußnote zur Verwahrgebühr bei 0 €, Kostenhinweis beim Sparplan 0 €, „Investieren birgt Verlustrisiken.“ unter den Fakten. */
  {
    kurzname: "flatex-at",
    anbieter: "flatex",
    kurz: "flatex",
    domain: "flatex.de",
    markenfarbe: "#F47323",
    art: "depot",
    pfad: "/dein-investmentstart/flatex-at",
    link: START_LINKS["flatex-at"],
    pflichthinweis: "Investieren birgt Verlustrisiken.",
    titel: ["In 10 Minuten steht", "dein Depot."],
    knopf: "Bei flatex eröffnen →",
    videoHinweis: true,
    chips: ["Steuereinfach", "Wiener Börse", "ETFs und Gold", "Sparpläne"],
    fakten: [
      {
        titel: "Guthaben ohne Zinsen",
        text: "Das Preis- und Leistungsverzeichnis der flatex Niederlassung Österreich nennt ab 20.11.2026: „Guthabenzins (freibleibend) 0,00 % p.a.“",
      },
      {
        titel: "Halal-Anlagen für Österreich",
        text: "Laut broker-test.at gibt es bei flatex Österreich den iShares MSCI World Islamic und den Saturna Al-Kawthar, laut Finanzfluss den Royal Mint Gold-ETC.",
      },
      {
        titel: "Keine Depotgebühr",
        text: "Das Depot kostet nichts, exkl. Verwahrgebühr für Xetra-Gold, ADRs, GDRs. Eine Order kostet 5,90 €, ein ETF-Sparplan 1,50 € je Ausführung, über 700 Premium-Sparpläne 0 € zzgl. marktüblicher Spreads, Zuwendungen und Produktkosten.",
      },
    ],
    checklisteTitel: ["2 Regeln halten dein flatex-Depot", "riba-frei"],
    checkliste: [
      {
        titel: "Keine Zinsangebote annehmen.",
        text: "Bietet dir flatex später Zinsen an, lehne ab. Dein Depot funktioniert ohne.",
      },
      derivate,
    ],
    faqs: [
      allgemeineFaq,
      {
        q: "Kann ich mit Wohnsitz in Österreich eröffnen?",
        a: "Ja. flatex führt Kunden in Österreich über die Niederlassung Österreich der flatexDEGIRO Bank SE und hat dafür ein eigenes Partnerprogramm.",
      },
      {
        q: "Führt flatex die Steuer für mich ab?",
        a: "Laut Finanzfluss führt flatex die KESt in Österreich für dich ab.",
      },
      {
        q: "Warum zeigt das Video Scalable Capital?",
        a: "Das Video zeigt die Einrichtung am Beispiel Scalable. Kontoeröffnung, Ausweis bestätigen, Geld einzahlen und erste Anlage wählen laufen bei flatex genauso ab, nur die Menüs heißen anders.",
      },
      boerseFaq,
    ],
  },
  /* VG17 (30.11.2026): BAWAG KontoBox Small, financeAds 500 angenommen. Zahlen und Zitate aus src/data/land/oesterreich.ts (bawag-kontobox-small-at). */
  {
    kurzname: "bawag-kontobox-small-at",
    anbieter: "BAWAG",
    kurz: "BAWAG",
    domain: "bawag.at",
    markenfarbe: "#990000",
    art: "girokonto",
    pfad: "/dein-investmentstart/bawag-kontobox-small-at",
    link: START_LINKS["bawag-kontobox-small-at"],
    titel: ["Dein zinsfreies", "Girokonto."],
    knopf: "Bei BAWAG eröffnen →",
    videoHinweis: false,
    chips: ["Debitkarte inklusive", "6 Monate gratis", "Mit Filialen"],
    schritte: [
      { titel: "Konto online beantragen", text: "Auf der BAWAG-Seite wählst du die KontoBox Small und füllst den Antrag aus." },
      { titel: "Identität bestätigen", text: "Die Bank führt dich durch die Bestätigung deines Ausweises." },
      { titel: "Kontokarte nutzen", text: "Die Kontokarte ist eine Debitkarte und bucht direkt vom Konto ab." },
    ],
    fakten: [
      {
        titel: "Guthaben ohne Zinsen",
        text: "Laut Preisblatt der BAWAG gibt es auf das Guthaben „Habenzinssatz 0,00% p.a.“. Du musst nichts abschalten.",
      },
      {
        titel: "Debitkarte, keine Kreditkarte",
        text: "Die Kontokarte der KontoBox Small ist eine Debitkarte ohne Kreditrahmen. Eine Kreditkarte gibt es laut BAWAG nur in der KontoBox Large oder gegen Entgelt.",
      },
      {
        titel: "6 Monate gratis",
        text: "Die KontoBox Small kostet 6,08 € im Monat, die ersten 6 Monate sind gratis. Eine Automaten-Transaktion im Monat ist inklusive, jede weitere kostet 0,51 €.",
      },
    ],
    checklisteTitel: ["2 Regeln halten dein BAWAG-Konto", "riba-frei"],
    checkliste: [
      {
        titel: "Das Konto im Plus halten.",
        text: "Laut BAWAG gibt es bei der KontoBox Small keine eingeräumte Überziehung. Eine Überschreitung kostet 12,50 % Sollzinsen.",
      },
      {
        titel: "Kein Sparprodukt und keinen Kredit dazu abschließen.",
        text: "BAWAG bietet auch verzinste Sparprodukte und Kredite an. Das Konto funktioniert ohne.",
      },
    ],
    faqs: [
      allgemeineFaq,
      {
        q: "Ist ein Girokonto überhaupt halal?",
        a: "Ein Girokonto ohne Zinsen und ohne genutzten Kredit ist nach den gängigen Gelehrten-Standards erlaubt. Entscheidend sind die 2 Regeln aus der Checkliste.",
      },
    ],
  },
  {
    kurzname: "dkb-girokonto-at",
    anbieter: "DKB",
    kurz: "DKB",
    domain: "dkb.de",
    markenfarbe: "#1283E0",
    art: "girokonto",
    pfad: "/dein-investmentstart/dkb-girokonto-at",
    link: START_LINKS["dkb-girokonto-at"],
    titel: ["Dein zinsfreies", "Girokonto."],
    knopf: "Bei DKB eröffnen →",
    videoHinweis: false,
    chips: ["0 € ab 700 € Geldeingang", "Visa-Debitkarte", "Apple Pay", "Wohnsitz Österreich"],
    schritte: [
      { titel: "Antrag online ausfüllen", text: "Name, Adresse und Ausweis. Dauert ein paar Minuten." },
      { titel: "Per Video-Ident bestätigen", text: "Mit Wohnsitz in Österreich geht es nur per Video-Ident." },
      { titel: "App einrichten", text: "Die Karte kommt per Post, danach Apple Pay einrichten." },
    ],
    fakten: [
      {
        titel: "Guthaben ohne Zinsen",
        text: "Das Girokonto hat laut DKB 0,00 % Guthabenzins. Du musst nichts abschalten.",
      },
      {
        titel: "Karte ohne Kreditrahmen",
        text: "Die Visa-Debitkarte bucht direkt vom Konto ab, ohne Kreditrahmen und ohne Teilzahlung.",
      },
      {
        titel: "Kostenlos ab 700 € Geldeingang",
        text: "Bei mindestens 700 € Geldeingang im Monat oder unter 28 kostet die Kontoführung nichts, sonst 4,50 €.",
      },
    ],
    checklisteTitel: ["2 Regeln halten dein DKB-Konto", "riba-frei"],
    checkliste: [
      {
        titel: "Keine Überziehung nutzen.",
        text: "Die DKB räumt in der Regel einen Überziehungsrahmen ein. Er kostet Zinsen, sobald du ihn nutzt. Lass ihn auf null setzen.",
      },
      {
        titel: "Kein Tagesgeld und keine Kreditkarte mit Teilzahlung.",
        text: "Beides bringt Zinsen ins Spiel. Die Debitkarte reicht für alles im Alltag.",
      },
    ],
    faqs: [
      allgemeineFaq,
      {
        q: "Kann ich mit Wohnsitz in Österreich eröffnen?",
        a: "Ja, laut Partnerprogramm der DKB nimmt sie Kunden mit Wohnsitz in Österreich an. Die Legitimation läuft dann nur per Video-Ident.",
      },
    ],
  },
  {
    kurzname: "n26-at",
    anbieter: "N26",
    kurz: "N26",
    domain: "n26.com",
    markenfarbe: "#36A18B",
    art: "girokonto",
    pfad: "/dein-investmentstart/n26-at",
    link: START_LINKS["n26-at"],
    titel: ["Dein zinsfreies", "Girokonto."],
    knopf: "Bei N26 eröffnen →",
    videoHinweis: false,
    chips: ["0 € im Monat", "Mastercard", "Apple Pay", "Keine Überziehung ab Start"],
    schritte: [
      { titel: "Antrag in der App", text: "Name, Adresse und Ausweis. Dauert ein paar Minuten." },
      { titel: "Identität bestätigen", text: "Ausweis in die Kamera halten, alles in der App." },
      { titel: "Loslegen", text: "Die virtuelle Karte ist sofort da, danach Apple Pay oder Google Pay einrichten." },
    ],
    fakten: [
      {
        titel: "Guthaben ohne Zinsen",
        text: "Zinsen gibt es laut N26 nur auf dem separaten Tagesgeldkonto. Dein Hauptkonto wird nicht verzinst.",
      },
      {
        titel: "Keine Überziehung ab Start",
        text: "Einen Überziehungsrahmen musst du in der App selbst aktivieren. Ohne das gibt es keinen.",
      },
      {
        titel: "Kostenlos ohne Bedingung",
        text: "N26 Standard kostet nichts. Abheben in Euro ist laut Preisliste für Österreich kostenlos, die Plastikkarte kostet einmalig 10 €.",
      },
    ],
    checklisteTitel: ["2 Regeln halten dein N26-Konto", "riba-frei"],
    checkliste: [
      {
        titel: "Keinen Überziehungsrahmen oder Kredit aktivieren.",
        text: "N26 bietet beides in der App an. Beides kostet Zinsen. Einfach nicht aktivieren.",
      },
      {
        titel: "Kein Tagesgeld eröffnen.",
        text: "Das N26-Tagesgeld bringt Zinsen. Dein Girokonto funktioniert ohne.",
      },
    ],
    faqs: [
      allgemeineFaq,
      {
        q: "Ist ein Girokonto überhaupt halal?",
        a: "Ein Girokonto ohne Zinsen und ohne genutzten Kredit ist nach den gängigen Gelehrten-Standards erlaubt. Entscheidend sind die 2 Regeln aus der Checkliste.",
      },
    ],
  },
  {
    kurzname: "n26-ch",
    anbieter: "N26",
    kurz: "N26",
    domain: "n26.com",
    markenfarbe: "#36A18B",
    art: "girokonto",
    pfad: "/dein-investmentstart/n26-ch",
    link: START_LINKS["n26-ch"],
    titel: ["Dein zinsfreies", "Eurokonto."],
    knopf: "Bei N26 eröffnen →",
    videoHinweis: false,
    chips: ["0 € im Monat", "Konto in Euro", "Mastercard", "Kein Überzug ab Start"],
    schritte: [
      { titel: "Antrag in der App", text: "Name, Adresse und Ausweis. Dauert ein paar Minuten." },
      { titel: "Identität bestätigen", text: "Ausweis in die Kamera halten, alles in der App." },
      { titel: "Loslegen", text: "Die virtuelle Mastercard ist sofort da." },
    ],
    fakten: [
      {
        titel: "Guthaben ohne Zinsen",
        text: "Laut den Bedingungen von N26 gibt es auf das Guthaben im Konto keine Zinsen.",
      },
      {
        titel: "Kein Überzug ab Start",
        text: "Das Konto läuft auf Guthabenbasis. Einen Überzug gibt es nur mit einem eigenen Vertrag, den du nicht abschließen musst.",
      },
      {
        titel: "Ein Konto in Euro",
        text: "N26 führt das Konto in Euro, nicht in CHF. Praktisch für Zahlungen im Euroraum, Kartenzahlungen in anderen Währungen kosten keinen Aufschlag.",
      },
    ],
    checklisteTitel: ["2 Regeln halten dein N26-Konto", "riba-frei"],
    checkliste: [
      {
        titel: "Keinen Überzug oder Kredit abschließen.",
        text: "Beides kostet Zinsen. Dein Konto funktioniert ohne.",
      },
      {
        titel: "Kein verzinstes Sparprodukt dazubuchen.",
        text: "Zinsen gibt es bei N26 nur mit einem eigenen Sparprodukt. Eröffne keines.",
      },
    ],
    faqs: [
      allgemeineFaq,
      {
        q: "Ist ein Girokonto überhaupt halal?",
        a: "Ein Girokonto ohne Zinsen und ohne genutzten Kredit ist nach den gängigen Gelehrten-Standards erlaubt. Entscheidend sind die 2 Regeln aus der Checkliste.",
      },
    ],
  },
  /* VG28: DEGIRO Schweiz, vorbereitet und aus (Partnervertrag noch nicht unterschrieben, Kurzname in zurueckgestellt.ts, Link leer in startLinks.ts).
     Texte nur aus den belegten Angaben von degiro-depot-ch in src/data/land/schweiz.ts: kein Zins auf nicht investiertes Bargeld und Konto-Typ Basic ohne Margin
     (Mail von flatexDEGIRO Affiliates vom 02.12.2026), 9 von 10 Halal-ETFs bestätigt, iShares USD Sukuk, Depotgebühr 0 CHF, Order an der SIX 6 CHF.
     Gold steht nicht drin: der Royal Mint Gold-ETC ist für Schweizer DEGIRO-Konten nicht verfügbar. Pflichthinweise des DEGIRO-Vertrags stehen im Text der Seite. */
  {
    kurzname: "degiro-ch",
    anbieter: "DEGIRO",
    kurz: "DEGIRO",
    domain: "degiro.ch",
    markenfarbe: "#0088CC",
    art: "depot",
    pfad: "/dein-investmentstart/degiro-ch",
    link: START_LINKS["degiro-ch"],
    pflichthinweis: "Anzeige. Anlegen birgt Verlustrisiken. Dies ist keine Anlageberatung.",
    titel: ["In 10 Minuten steht", "dein Depot."],
    knopf: "Bei DEGIRO eröffnen →",
    videoHinweis: true,
    chips: ["0 CHF Depotgebühr", "Börsen in CH, EU und USA", "Kein Kredit ab Start", "Halal-ETFs und Sukuk"],
    fakten: [
      {
        titel: "Kein Zins auf dein Bargeld",
        text: "DEGIRO zahlt keine Zinsen auf nicht investiertes Bargeld im Geldkonto. Das hat DEGIRO am 02.12.2026 auch schriftlich bestätigt.",
      },
      {
        titel: "Kein Kredit ab Start",
        text: "Neue Kunden eröffnen das Konto vom Typ Basic, das keinen Margin-Handel erlaubt. Einen Wertpapierkredit gibt es erst, wenn du ihn selbst aktivierst.",
      },
      {
        titel: "Halal-Anlagen für die Schweiz",
        text: "Von den 10 Halal-ETFs in unserem Vergleich sind 9 bei DEGIRO Schweiz bestätigt. Dazu kannst du den iShares USD Sukuk UCITS ETF kaufen.",
      },
    ],
    checklisteTitel: ["2 Regeln halten dein DEGIRO-Depot", "riba-frei"],
    checkliste: [
      {
        titel: "Keinen Wertpapierkredit aktivieren.",
        text: "Du kannst ihn später in deinem Konto freischalten. Lass ihn aus, dein Depot funktioniert ohne.",
      },
      derivate,
    ],
    faqs: [
      allgemeineFaq,
      {
        q: "Was kostet das Depot?",
        a: "Die Depotgebühr liegt bei 0 CHF. Eine Order an der SIX Swiss Exchange kostet 5 CHF Provision plus 1 CHF Bearbeitung, zusammen 6 CHF.",
      },
      {
        q: "Gilt das auch für Konten in der Schweiz?",
        a: "Ja. Diese Seite zeigt nur Angaben, die DEGIRO für Schweizer Konten bestätigt hat, die Halal-ETFs stehen dort in der Liste von degiro.ch.",
      },
      {
        q: "Warum zeigt das Video Scalable Capital?",
        a: "Das Video zeigt die Einrichtung am Beispiel Scalable. Kontoeröffnung, Ausweis bestätigen, Geld einzahlen und erste Anlage wählen laufen bei DEGIRO genauso ab, nur die Menüs heißen anders.",
      },
      boerseFaq,
    ],
  },
  {
    kurzname: "finst-at",
    anbieter: "Finst",
    kurz: "Finst",
    domain: "finst.com",
    markenfarbe: "#34C4CC",
    art: "krypto",
    pfad: "/dein-investmentstart/finst-at",
    link: START_LINKS["finst-at"],
    pflichthinweis:
      "Investitionen in Kryptowerte sind mit dem Risiko des Kapitalverlusts verbunden. Kryptowerte sind sehr volatil und du kannst einen Teil oder deine gesamte Investition verlieren. Informiere dich immer selbst, bevor du investierst, und investiere nur Geld, dessen Verlust du dir leisten kannst.",
    titel: ["In 10 Minuten steht", "dein Krypto-Konto."],
    knopf: "Bei Finst starten →",
    videoHinweis: false,
    chips: ["Echte Coins", "Eigene Wallet", "400+ Coins", "MiCA-Lizenz"],
    schritte: [
      { titel: "Konto eröffnen", text: "Registrieren, dann per Foto-Ident mit dem Ausweis bestätigen." },
      { titel: "Staking aus lassen", text: "Staking läuft bei Finst nur, wenn du es selbst aktivierst. Lass es aus, dann bleiben deine Coins ohne Zins." },
      { titel: "Erste Coins kaufen", text: "Ab 0,05 € per Echtzeitüberweisung. Danach auf deine eigene Wallet übertragbar." },
    ],
    fakten: [
      {
        titel: "Echte Coins, keine Zertifikate",
        text: "Du kaufst den Coin selbst und kannst ihn laut Finst auf eine eigene Wallet senden. Kein ETP, kein Zertifikat auf den Kurs.",
      },
      {
        titel: "Ohne Zinsen nutzbar",
        text: "Staking startet bei Finst erst, wenn du es mit einem Klick aktivierst. Lass es aus, dann bleiben deine Coins ohne Zins.",
      },
      {
        titel: "400+ Coins, 0,15 % Gebühr",
        text: "MiCA-Lizenz aus den Niederlanden, laut Finst 0,15 % Gebühr ohne extra Spread. Die Auszahlung von Bitcoin kostet 2,61 €.",
      },
    ],
    checklisteTitel: ["2 Regeln halten dein Finst-Konto", "riba-frei"],
    checkliste: [
      {
        titel: "Staking aus lassen.",
        text: "Finst startet Staking erst, wenn du es selbst aktivierst. Lass den Schalter aus.",
      },
      derivate,
    ],
    faqs: [
      allgemeineFaq,
      {
        q: "Ist Finst halal nutzbar?",
        a: "Mit den 2 Regeln aus der Checkliste. Du besitzt echte Coins, kannst sie auf deine eigene Wallet holen, und ohne Staking fällt kein Zins an.",
      },
    ],
  },
];

/** DACH1 Prüfung 2: Startseiten zurückgestellter Anbieter (Beleg fehlt, `src/data/land/zurueckgestellt.ts`) gibt es nicht. */
export const startSeiteOffen = (p: StartPartner): boolean => !kurznameZurueckgestellt(p.kurzname);

export const findStartPartner = (kurzname?: string): StartPartner | undefined =>
  startPartner.find((p) => p.kurzname === (kurzname ?? "scalable") && startSeiteOffen(p));


export const LEER_FASSUNG = {
  titel: ["Dein Depot ist da?", "Zahl den ersten Euro ein."] as [string, string],
  knopf: "Halal-ETFs ansehen →",
  ziel: "/blog/halal-etf",
};

/** Sparplan ab 1 € ist nur bei diesen Depots belegt (ein-euro-je-depot.md, Top 3). */
const SPARPLAN_AB_1 = ["scalable", "traders-place", "smartbroker"];

export const leerSchritte = (partner: StartPartner): { titel: string; text: string }[] => [
  {
    titel: "1 € überweisen",
    text:
      partner.kurzname === "scalable"
        ? "Vom Girokonto, das du bei Scalable angegeben hast. Erst dann ist dein Depot frei."
        : "Vom Girokonto auf das Konto in deinem Depot.",
  },
  { titel: "Halal-ETF aussuchen", text: "Welche halal sind und was sie kosten, steht in meiner Liste." },
  {
    titel: SPARPLAN_AB_1.includes(partner.kurzname) ? "Sparplan ab 1 € anlegen" : "Sparplan anlegen",
    text: "Einmal einrichten, dann kauft dein Depot jeden Monat.",
  },
];
