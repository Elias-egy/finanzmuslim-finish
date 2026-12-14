import type { AnbieterBelegeJeDepot } from "./depotMethodikDaten";

/**
 * Handelsplätze, Kundenservice und Sitz je Depot mit Beleg von der Seite des Anbieters (Elias, 08.12.2026, SEO116-05: „Anbieter-Seiten“). ERZEUGT mit
 * `node scripts/anbieter-belege-uebernehmen.mjs <Beleg-Tabelle>`, nicht von Hand ändern. Jeder Eintrag: Wert, Anteil der möglichen Punkte, Adresse, Stand, Zitat.
 * Was hier fehlt, rechnet mit dem Wert aus `depotMethodikDaten.ts` weiter und hat in der Quelle-Spalte keinen Eintrag (offen).
 */
export const ANBIETER_BELEGE: Readonly<Record<string, AnbieterBelegeJeDepot>> = {
  "1822direkt-aktiv-depot": {
    "handelsplaetze": {
      "wert": "10 deutsche Börsen, 39 bis 41 Auslandsbörsen, 15 Direkthandelspartner (Aufteilung des Auslands nach Region nicht genannt)",
      "anteil": 1,
      "url": "https://www.1822direkt.de/anlegen-depot/wertpapierdepot/ ; https://www.1822direkt.de/anlegen-depot/wertpapierangebot/ ; https://www.1822direkt.de/anlegen-depot/wertpapierangebot/direkthandel/",
      "stand": "08.12.2026",
      "zitat": "\"Handel an 10 deutschen Börsen, 39 Auslandsbörsen und 15 Direkthandelspartner\" (Wertpapierdepot) ; \"Handele deine Wertpapiere an 10 deutschen Börsen, 41 Auslandsbörsen sowie bei 15 Direkthandelspartnern.\" (Wertpapierangebot)"
    },
    "kundenservice": {
      "wert": "Telefon, E-Mail",
      "anteil": 0.8,
      "url": "https://www.1822direkt.de/impressum/",
      "stand": "08.12.2026",
      "zitat": "\"Kontakt: Kundenbetreuung: 069 94170-0 Interessentenbetreuung: 069 505093-0 E-Mail: info@1822direkt.de\" ; \"Für allgemeine Fragen und Anliegen sowie bei Interesse an unseren Produkten und Services nutzen Sie bitte unser Kontaktformular\". Kein Chat gefunden."
    },
    "sitz": {
      "wert": "ja, depotführende Bank Frankfurter Sparkasse, Frankfurt am Main",
      "anteil": 1,
      "url": "https://www.1822direkt.de/fileadmin/pdf-statisch/pv_gesamt_1822direkt.pdf ; https://www.frankfurter-sparkasse.de/de/home/toolbar/impressum.html",
      "stand": "08.12.2026"
    }
  },
  "bank-direkt-depot-at": {
    "handelsplaetze": {
      "wert": "Österreich 1, Europa ohne Österreich 31 (Deutschland 9), USA 6, Sonstige 5; insgesamt 43 Online-Börsenplätze, Seite nennt auch „65 internationale Börsen“",
      "anteil": 1,
      "url": "https://www.bankdirekt.at/de/kurse-und-maerkte/basiswissen/Orderrichtlinien/boersehandel.html ; https://www.bankdirekt.at/de/produkte/wertpapiere.html",
      "stand": "08.12.2026",
      "zitat": "\"Folgende Börsenplätze sind über Internet verfügbar Wien Deutsche Börse Xetra Deutsche Börse Frankfurt München Stuttgart Düsseldorf Hamburg Hannover Tradegate-Berlin gettex Amsterdam London Schweiz Schweizer Börse Blue Chips Paris Brüssel Athen Hongkong Kopenhagen Dublin Helsinki Lissabon Luxemburg Madrid Spanische Börse Mailand Stockholm New York Nasdaq Nasdaq OTC Nasdaq OTC BB NYSE MKT NYSE Arca Toronto Bratislava Budapest Prag Warschau SWX Quotematch AG Tokio Singapur Sydney Oslo\" ; \"ermöglichen den Handel von Wertpapieren an 65 internationalen Börsen\""
    },
    "kundenservice": {
      "wert": "Telefon, E-Mail",
      "anteil": 0.8,
      "url": "https://www.bankdirekt.at/de/ueber-uns/kontakt.html",
      "stand": "08.12.2026",
      "zitat": "\"Kundenservice Tel: +43 (0) 599 34000 075 E-Mail: service@bankdirekt.at\" ; \"Bankwerktage 7:00 - 21:00 Uhr, Samstags 9:00 - 17:00 Uhr\" (kein Chat auf der Kontaktseite oder der Wertpapierseite gefunden)"
    },
    "sitz": {
      "wert": "nein, depotführende Bank Raiffeisenlandesbank Oberösterreich AG, Linz",
      "anteil": 0,
      "url": "https://www.bankdirekt.at/de/ueber-uns/kontakt.html ; https://www.bankdirekt.at/de/home/agb-und-impressum.html",
      "stand": "08.12.2026",
      "wertAt": "ja, depotführende Bank Raiffeisenlandesbank Oberösterreich AG, Linz",
      "anteilAt": 1
    }
  },
  "bbbank-depot": {
    "kundenservice": {
      "wert": "Telefon, E-Mail",
      "anteil": 0.8,
      "url": "https://www.bbbank.de/services/kontakt/bbbank-kontakt.html",
      "stand": "08.12.2026",
      "zitat": "\"Ob per Telefon, Video, Nachricht ins E-Postfach oder persönlich in Ihrer BBBank-Filiale – wir sind für Sie da.\" ; \"Nachricht per E-Postfach Kunden mit Online-Banking-Zugang können uns direkt eine Nachricht senden.\" ; \"Rufen Sie uns bequem von zu Hause oder unterwegs an unter der Telefonnummer 0721 141-0. Unser Beratungsteam ist von montags bis freitags von 08:00 Uhr bis 19:00 Uhr für Sie da.\""
    },
    "sitz": {
      "wert": "ja, depotführende Bank BBBank eG, Karlsruhe",
      "anteil": 1,
      "url": "https://www.bbbank.de/privatkunden/geldanlage/depot.html ; https://www.bbbank.de/impressum.html",
      "stand": "08.12.2026"
    }
  },
  "bbbank-depot-neo": {
    "kundenservice": {
      "wert": "Telefon, E-Mail",
      "anteil": 0.8,
      "url": "https://www.bbbank.de/services/kontakt/bbbank-kontakt.html",
      "stand": "08.12.2026",
      "zitat": "\"Ob per Telefon, Video, Nachricht ins E-Postfach oder persönlich in Ihrer BBBank-Filiale – wir sind für Sie da.\" ; \"Nachricht per E-Postfach Kunden mit Online-Banking-Zugang können uns direkt eine Nachricht senden.\" ; \"Rufen Sie uns bequem von zu Hause oder unterwegs an unter der Telefonnummer 0721 141-0. Unser Beratungsteam ist von montags bis freitags von 08:00 Uhr bis 19:00 Uhr für Sie da.\""
    },
    "sitz": {
      "wert": "ja, depotführende Bank BBBank eG, Karlsruhe",
      "anteil": 1,
      "url": "https://www.bbbank.de/privatkunden/geldanlage/depot-neo.html ; https://www.bbbank.de/impressum.html",
      "stand": "08.12.2026"
    }
  },
  "bison-broker": {
    "handelsplaetze": {
      "wert": "Deutschland 1 (nur Trade Rebel), Europa 0, USA 0, Sonstige 0",
      "anteil": 0,
      "url": "https://bisonapp.com/wp-content/static/documents/202603/9_Vertragsbedingungen_BISON_Feb_2026_bfr.pdf",
      "stand": "08.12.2026",
      "zitat": "\"Aktuell ist der Handel im Rahmen des WP-BISON Service ausschließlich über den Handelsplatz Trade Rebel möglich. Trade Rebel ist ein deutscher Handelsplatz im Sinne des Börsengesetzes (BörsG), Börsenträger ist die Baden-Württembergische Wertpapierbörse GmbH aus Stuttgart.\" ; \"Die Erteilung von Aufträgen durch den Kunden an einem anderen Ausführungsplatz ist bis auf Weiteres ausgeschlossen.\""
    },
    "kundenservice": {
      "wert": "E-Mail",
      "anteil": 0.4,
      "url": "https://bisonapp.com/impressum/",
      "stand": "08.12.2026",
      "zitat": "Impressum: \"KONTAKT: Website der EUWAX AKTIENGESELLSCHAFT Kontaktformular für Supportanfragen\" (Link auf support.bisonapp.com/hc/de/requests/new)"
    },
    "sitz": {
      "wert": "ja, depotführende Bank Sutor Bank GmbH, Hamburg",
      "anteil": 1,
      "url": "https://bisonapp.com/wp-content/static/documents/202603/4_Informationen_ueber_Bank_Dienstl_Feb_2026_bfr_1.pdf ; https://bisonapp.com/wp-content/static/documents/202603/9_Vertragsbedingungen_BISON_Feb_2026_bfr.pdf",
      "stand": "08.12.2026"
    }
  },
  "bitpanda-depot": {
    "handelsplaetze": {
      "wert": "Deutschland 1, Europa 0, USA 0, Sonstige 0 (nur Quotrix, Börse Düsseldorf)",
      "anteil": 0,
      "url": "https://cdn.bitpanda.com/terms-and-conditions/execution-policy-bitpanda-de-latest.pdf",
      "stand": "08.12.2026",
      "zitat": "\"nutzt als Ausführungsplatz Quotrix, das elektronische Handelssystem der Börse Düsseldorf. Als Handelsteilnehmer an Quotrix (MIC XQTX) führt Bitpanda Financial Services Transaktionen im eigenen Namen, jedoch auf Rechnung seiner Kunden aus.\""
    },
    "kundenservice": {
      "wert": "E-Mail, Chat",
      "anteil": 0.6,
      "url": "https://www.bitpanda.com/de/support",
      "stand": "08.12.2026",
      "zitat": "\"Live Chat 24/7 Sofortige KI-Antworten und die Möglichkeit, mit nur einem Klick mit einem Mitarbeiter zu sprechen\" ; \"Kontaktiere unser Support-Team über das Helpdesk.\" (Impressum: \"Bitte verwende unser Kontaktformular um uns eine Nachricht zu senden.\") ; Telefon nur als \"TERMIN VEREINBAREN Mo-Fr 9-17 Uhr, sprich mit unseren muttersprachlichen Experten\", keine Rufnummer genannt"
    },
    "sitz": {
      "wert": "nein, depotführende Bank Bitpanda Financial Services GmbH (Zweigniederlassung Berlin für Kunden mit Wohnsitz in Deutschland), Wien (Hauptsitz laut Impressum); Berlin Branch nur als Zweigniederlassung genannt",
      "anteil": 0,
      "url": "https://cdn.bitpanda.com/terms-and-conditions/investor-information-equity-bitpanda-de-latest.pdf ; https://www.bitpanda.com/de/legal/legal-notice",
      "stand": "08.12.2026",
      "wertAt": "ja, depotführende Bank Bitpanda Financial Services GmbH, Wien",
      "anteilAt": 1
    }
  },
  "boerse-live-depot-at": {
    "handelsplaetze": {
      "wert": "Österreich 1, Europa ohne Österreich 31 (Deutschland 9), USA 6, Sonstige 5; insgesamt 43 Online-Börsenplätze, Seite nennt auch „65 Handelsplätze weltweit“",
      "anteil": 1,
      "url": "https://www.boerse-live.at/de/handeln/orderrichtlinien/boersehandel.html ; https://www.boerse-live.at/de/handeln/auftragserfassung/boersehandel.html",
      "stand": "08.12.2026",
      "zitat": "\"Folgende Börsenplätze sind über Internet verfügbar Wien Deutsche Börse Xetra Deutsche Börse Frankfurt München Stuttgart Düsseldorf Hamburg Hannover Tradegate-Berlin gettex Amsterdam London Schweiz Schweizer Börse Blue Chips Paris Brüssel Athen Hongkong Kopenhagen Dublin Helsinki Lissabon Luxemburg Madrid Spanische Börse Mailand Stockholm New York Nasdaq Nasdaq OTC Nasdaq OTC BB NYSE MKT NYSE Arca Toronto Bratislava Budapest Prag Warschau SWX Quotematch AG Tokio Singapur Sydney Oslo\" ; \"aus 65 Handelsplätzen weltweit auswählen\""
    },
    "kundenservice": {
      "wert": "Telefon, E-Mail",
      "anteil": 0.8,
      "url": "https://www.boerse-live.at/de/start/agb-impressum.html",
      "stand": "08.12.2026",
      "zitat": "\"Telefon: +43 732 / 6596 - 0 E-Mail: boerse-live@rlbooe.at\" (Telefon ist die Zentrale der Raiffeisenlandesbank OÖ laut Impressum; keine eigene Hotline und kein Chat auf boerse-live.at gefunden)"
    },
    "sitz": {
      "wert": "nein, depotführende Bank Raiffeisenlandesbank Oberösterreich AG, Linz",
      "anteil": 0,
      "url": "https://www.boerse-live.at/de/start/agb-impressum.html",
      "stand": "08.12.2026",
      "wertAt": "ja, depotführende Bank Raiffeisenlandesbank Oberösterreich AG, Linz",
      "anteilAt": 1
    }
  },
  "bunq-stocks": {
    "kundenservice": {
      "wert": "Chat, E-Mail",
      "anteil": 0.6,
      "url": "https://www.bunq.com/de-de/contact",
      "stand": "08.12.2026",
      "zitat": "\"Chatte mit uns Schreib uns in der bunq-App. Das ist meistens der schnellste Weg, um eine Antwort von unserem Support zu bekommen.\" ; \"Schreib uns eine E-Mail Nicht dringend? Schreib uns eine E-Mail, dann melden wir uns bei dir.\" ; Telefon nur Notrufleitung: \"Ruf +31 20 808 3666 an, um deine Karte sofort zu sperren oder dein Konto direkt einzufrieren.\""
    },
    "sitz": {
      "wert": "ja, depotführende Bank Upvest Securities GmbH, Berlin",
      "anteil": 1,
      "url": "https://www.bunq.com/de-de/personal/features/stocks ; https://upvest.co/legal/company-information",
      "stand": "08.12.2026"
    }
  },
  "bux-basic": {
    "kundenservice": {
      "wert": "E-Mail, Chat",
      "anteil": 0.6,
      "url": "https://bux.com/de/",
      "stand": "08.12.2026",
      "zitat": "Startseite: \"Support Unser Team steht dir jederzeit in deiner Sprache per Chat oder E-Mail zur Verfügung.\" ; Kundenvereinbarung: \"unseren Kundendienst unter support@bux.com\" ; keine Rufnummer genannt"
    },
    "sitz": {
      "wert": "nein, depotführende Bank ABN AMRO Clearing Bank N.V. (Verwahrer und ausführender Broker für BUX B.V.), Amsterdam, Niederlande (BUX B.V. ebenfalls Amsterdam)",
      "anteil": 0,
      "url": "https://docs.bux.com/legal/BUX-Order-Execution-Policy-20240711-DE.pdf ; https://bux.com/documents/ABN-Amro-Clearing-Bank-CTA-Client-Agreement-DE.pdf ; https://bux.com/de/uber-bux/",
      "stand": "08.12.2026"
    }
  },
  "bux-plus": {
    "kundenservice": {
      "wert": "E-Mail, Chat",
      "anteil": 0.6,
      "url": "https://bux.com/de/",
      "stand": "08.12.2026",
      "zitat": "Startseite: \"Support Unser Team steht dir jederzeit in deiner Sprache per Chat oder E-Mail zur Verfügung.\" ; Kundenvereinbarung: \"unseren Kundendienst unter support@bux.com\" ; keine Rufnummer genannt"
    },
    "sitz": {
      "wert": "nein, depotführende Bank ABN AMRO Clearing Bank N.V. (Verwahrer und ausführender Broker für BUX B.V.), Amsterdam, Niederlande (BUX B.V. ebenfalls Amsterdam)",
      "anteil": 0,
      "url": "https://docs.bux.com/legal/BUX-Order-Execution-Policy-20240711-DE.pdf ; https://bux.com/documents/ABN-Amro-Clearing-Bank-CTA-Client-Agreement-DE.pdf ; https://bux.com/de/uber-bux/",
      "stand": "08.12.2026"
    }
  },
  "bux-prime": {
    "kundenservice": {
      "wert": "E-Mail, Chat",
      "anteil": 0.6,
      "url": "https://bux.com/de/",
      "stand": "08.12.2026",
      "zitat": "Startseite: \"Support Unser Team steht dir jederzeit in deiner Sprache per Chat oder E-Mail zur Verfügung.\" ; Kundenvereinbarung: \"unseren Kundendienst unter support@bux.com\" ; keine Rufnummer genannt"
    },
    "sitz": {
      "wert": "nein, depotführende Bank ABN AMRO Clearing Bank N.V. (Verwahrer und ausführender Broker für BUX B.V.), Amsterdam, Niederlande (BUX B.V. ebenfalls Amsterdam)",
      "anteil": 0,
      "url": "https://docs.bux.com/legal/BUX-Order-Execution-Policy-20240711-DE.pdf ; https://bux.com/documents/ABN-Amro-Clearing-Bank-CTA-Client-Agreement-DE.pdf ; https://bux.com/de/uber-bux/",
      "stand": "08.12.2026"
    }
  },
  "captrader-depot": {
    "handelsplaetze": {
      "wert": "mehr als 175 Börsen in 37 Ländern; Tabelle der Börsenplätze: Deutschland 9, Europa 51, USA 56, Sonstige 27 (143 Einträge)",
      "anteil": 1,
      "url": "https://www.captrader.com/handelsplaetze/",
      "stand": "08.12.2026",
      "zitat": "\"CapTrader, das ist Handel an mehr als 175 internationalen Börsen weltweit. Das ist Trading rund um die Uhr an spannenden Märkten aus 37 Ländern.\" ; Tabellenzeilen: \"Deutschland | XETRA (IBIS) | ETFs, Indizes, Aktien\" ; \"Tradegate Berlin Stock Exchange (TGATE) | Aktien\" ; \"USA | New York Stock Exchange (NYSE) | Indizes, Aktien, Warrants\""
    },
    "kundenservice": {
      "wert": "Telefon, E-Mail, Chat",
      "anteil": 1,
      "url": "https://www.captrader.com/kontakt/",
      "stand": "08.12.2026",
      "zitat": "\"Sie erreichen uns Montags bis Freitags unter der kostenlosen Servicenummer sowie im Live-Chat oder per E-Mail: info@captrader.com\" ; \"KOSTENFREIE HOTLINE (DEUTSCHLAND): 0800-8723370 (Mo.-Fr. 08:30 - 20:00 Uhr)\""
    },
    "sitz": {
      "wert": "nein, depotführende Bank Interactive Brokers (je nach Konto Ireland, UK, Central Europe oder Australia), offen, Seite nennt vier Gesellschaften, keine davon in Deutschland (Irland, Vereinigtes Königreich, Zentraleuropa, Australien)",
      "anteil": 0,
      "url": "https://www.captrader.com/kundeninformation-und-agb/ ; https://www.captrader.com/impressum/",
      "stand": "08.12.2026"
    }
  },
  "comdirect-depot": {
    "sitz": {
      "wert": "ja, depotführende Bank Commerzbank AG (Marke comdirect), Frankfurt am Main (Handelsregister laut PLV); comdirect-Anschrift Quickborn",
      "anteil": 1,
      "url": "https://www.comdirect.de/cms/docs/cori7105.pdf",
      "stand": "08.12.2026"
    }
  },
  "comdirect-pure-depot": {
    "sitz": {
      "wert": "ja, depotführende Bank Commerzbank AG (Marke comdirect), Frankfurt am Main (Handelsregister laut PLV); comdirect-Anschrift Quickborn",
      "anteil": 1,
      "url": "https://www.comdirect.de/cms/docs/cori7105.pdf",
      "stand": "08.12.2026"
    }
  },
  "commerzbank-direktdepot": {
    "handelsplaetze": {
      "wert": "Deutschland 12, Europa 22, USA 3, Sonstige 10",
      "anteil": 1,
      "url": "https://www.commerzbank.de/privatkunden/investieren/depot/depot-eroeffnen/",
      "stand": "08.12.2026",
      "zitat": "\"Handelbar an bis zu 64 Handelsplätzen weltweit.\" ; Übersicht der Ausführungsplätze (Stand: 21. Januar 2026): \"Börse Düsseldorf - Quotrix ... Börse Frankfurt ... Tradegate Berlin Stock Exchange ... Xetra\" ; \"Zusätzlich können Wertpapieraufträge für folgende Ausführungsplätze erteilt werden ... Athens Stock Exchange London Stock Exchange Australian Stock Exchange ... NASDAQ New York Stock Exchange ... Warsaw Stock Exchange\""
    },
    "kundenservice": {
      "wert": "Telefon, E-Mail",
      "anteil": 0.8,
      "url": "https://www.commerzbank.de/privatkunden/investieren/depot/depot-eroeffnen/ ; https://www.commerzbank.de/service/",
      "stand": "08.12.2026",
      "zitat": "Depotseite: \"Bei telefonischer Order über Servicehotline (069 98 66 03 00, Montag bis Freitag von 8 bis 20 Uhr)\" ; Hilfebereich: \"Kontaktformular Das Kontaktformular bietet Hilfe zu verschiedenen Themen sowie die automatische Erstellung von E-Mails.\" ; Chat nur \"Chatbot verwenden\" (Bot), kein Mensch im Chat belegt"
    },
    "sitz": {
      "wert": "ja, depotführende Bank Commerzbank AG, Frankfurt am Main",
      "anteil": 1,
      "url": "https://www.commerzbank.de/privatkunden/investieren/depot/depot-eroeffnen/ ; https://www.commerzbank.de/hinweise/impressum/",
      "stand": "08.12.2026"
    }
  },
  "commerzbank-klassikdepot": {
    "handelsplaetze": {
      "wert": "Deutschland 12, Europa 22, USA 3, Sonstige 10",
      "anteil": 1,
      "url": "https://www.commerzbank.de/privatkunden/investieren/depot/depot-eroeffnen/",
      "stand": "08.12.2026",
      "zitat": "\"Handelbar an bis zu 64 Handelsplätzen weltweit.\" ; Übersicht der Ausführungsplätze (Stand: 21. Januar 2026): \"Börse Düsseldorf - Quotrix ... Börse Frankfurt ... Tradegate Berlin Stock Exchange ... Xetra\" ; \"Zusätzlich können Wertpapieraufträge für folgende Ausführungsplätze erteilt werden ... Athens Stock Exchange London Stock Exchange Australian Stock Exchange ... NASDAQ New York Stock Exchange ... Warsaw Stock Exchange\""
    },
    "kundenservice": {
      "wert": "Telefon, E-Mail",
      "anteil": 0.8,
      "url": "https://www.commerzbank.de/privatkunden/investieren/depot/depot-eroeffnen/ ; https://www.commerzbank.de/service/",
      "stand": "08.12.2026",
      "zitat": "Depotseite: \"Bei telefonischer Order über Servicehotline (069 98 66 03 00, Montag bis Freitag von 8 bis 20 Uhr)\" ; Hilfebereich: \"Kontaktformular Das Kontaktformular bietet Hilfe zu verschiedenen Themen sowie die automatische Erstellung von E-Mails.\" ; Chat nur \"Chatbot verwenden\" (Bot), kein Mensch im Chat belegt"
    },
    "sitz": {
      "wert": "ja, depotführende Bank Commerzbank AG, Frankfurt am Main",
      "anteil": 1,
      "url": "https://www.commerzbank.de/privatkunden/investieren/depot/depot-eroeffnen/ ; https://www.commerzbank.de/hinweise/impressum/",
      "stand": "08.12.2026"
    }
  },
  "commerzbank-premiumdepot": {
    "handelsplaetze": {
      "wert": "Deutschland 12, Europa 22, USA 3, Sonstige 10",
      "anteil": 1,
      "url": "https://www.commerzbank.de/privatkunden/investieren/depot/depot-eroeffnen/",
      "stand": "08.12.2026",
      "zitat": "\"Handelbar an bis zu 64 Handelsplätzen weltweit.\" ; Übersicht der Ausführungsplätze (Stand: 21. Januar 2026): \"Börse Düsseldorf - Quotrix ... Börse Frankfurt ... Tradegate Berlin Stock Exchange ... Xetra\" ; \"Zusätzlich können Wertpapieraufträge für folgende Ausführungsplätze erteilt werden ... Athens Stock Exchange London Stock Exchange Australian Stock Exchange ... NASDAQ New York Stock Exchange ... Warsaw Stock Exchange\""
    },
    "kundenservice": {
      "wert": "Telefon, E-Mail",
      "anteil": 0.8,
      "url": "https://www.commerzbank.de/privatkunden/investieren/depot/depot-eroeffnen/ ; https://www.commerzbank.de/service/",
      "stand": "08.12.2026",
      "zitat": "Depotseite: \"Bei telefonischer Order über Servicehotline (069 98 66 03 00, Montag bis Freitag von 8 bis 20 Uhr)\" ; Hilfebereich: \"Kontaktformular Das Kontaktformular bietet Hilfe zu verschiedenen Themen sowie die automatische Erstellung von E-Mails.\" ; Chat nur \"Chatbot verwenden\" (Bot), kein Mensch im Chat belegt"
    },
    "sitz": {
      "wert": "ja, depotführende Bank Commerzbank AG, Frankfurt am Main",
      "anteil": 1,
      "url": "https://www.commerzbank.de/privatkunden/investieren/depot/depot-eroeffnen/ ; https://www.commerzbank.de/hinweise/impressum/",
      "stand": "08.12.2026"
    }
  },
  "consorsbank-depot": {
    "handelsplaetze": {
      "wert": "Deutschland 11, Europa 15, USA 1, Sonstige 6",
      "anteil": 1,
      "url": "https://www.consorsbank.de/web/Wertpapierhandel/Boersen-und-Handelsplaetze/Deutschland ; https://www.consorsbank.de/web/Wertpapierhandel/Boersen-und-Handelsplaetze/International ; https://www.consorsbank.de/web/Wertpapierhandel/Boersen-und-Handelsplaetze/Smart-Order",
      "stand": "08.12.2026",
      "zitat": "\"An den folgenden deutschen Börsenplätzen können Sie handeln: Tradegate Exchange XETRA Frankfurt Lang & Schwarz Exchange Stuttgart München gettex Düsseldorf Hamburg Hannover Quotrix\" ; International: \"Australien – Sydney* Belgien – Brüssel China – Hongkong* Dänemark – Kopenhagen Finnland – Helsinki Frankreich – Paris Großbritanien – London Irland – Dublin Italien – Mailand Japan – Tokio* Kanada – Canada Smart Order Neuseeland – Wellington* Niederlande – Amsterdam Norwegen – Oslo Österreich – Wien Portugal – Lissabon Schweden – Stockholm Schweiz – Zürich, Bern Singapur – Singapur* Spanien – Madrid USA – USA Smart Order\""
    },
    "kundenservice": {
      "wert": "Telefon, E-Mail",
      "anteil": 0.8,
      "url": "https://www.consorsbank.de/web/Service/Beschwerden ; https://www.consorsbank.de/ev/Service-Beratung/Sicherheit",
      "stand": "08.12.2026",
      "zitat": "\"Kontaktwege bei Beschwerden ganz einfach über unser Kontaktformular oder per E-Mail an kundenbetreuung@consorsbank.de oder per Brief an Consorsbank – Bahnhofstraße 55, 90402 Nürnberg oder Sie rufen uns an unter 0911 / 369–30 00 (Mo. – So.: 07:30 Uhr – 22:00 Uhr)\" ; Sicherheit: \"Sie erreichen uns unter 0911 / 369–30 00: Mo. – Fr.: 08:00 Uhr – 22:00 Uhr Sa. – So.: 09:00 Uhr – 20:00 Uhr\""
    },
    "sitz": {
      "wert": "nein, depotführende Bank BNP Paribas S.A. Niederlassung Deutschland (Consorsbank), Nürnberg (Standort/Niederlassung); Hauptniederlassung Paris, Frankreich",
      "anteil": 0,
      "url": "https://www.consorsbank.de/web/Service/Impressum",
      "stand": "08.12.2026"
    }
  },
  "dadat-depot-at": {
    "handelsplaetze": {
      "wert": "Österreich 1, Europa ohne Österreich 15 (Deutschland 3 Zeilen, 12 weitere Länder), USA 1, Sonstige 4",
      "anteil": 1,
      "url": "https://www.dad.at/boerse-depot/depot-trading/wertpapierdepot",
      "stand": "08.12.2026",
      "zitat": "\"Börse WIEN\" ; \"Deutschland - Xetra Frankfurt\" ; \"Deutschland - Gettex\" ; \"Deutschland - alle weiteren Börsen\" ; \"Belgien, Italien, Portugal, Niederlande, Frankreich\" ; \"Schweiz (SWX)\" ; \"UK (GBP, EUR, USD notiert)\" ; \"Hongkong\" ; \"Alle anderen Märkte auf Anfrage\""
    },
    "kundenservice": {
      "wert": "Telefon, E-Mail, Rückrufwunsch",
      "anteil": 0.8,
      "url": "https://www.dad.at/ueber-uns/kontakt/kontaktdaten ; https://www.dad.at/ueber-uns/kontakt/rueckruf",
      "stand": "08.12.2026",
      "zitat": "\"Service- & Orderhotline: 050 - 33 66 99\" ; \"Rückruf anfordern\" ; \"Mo - Fr 8:00 - 16:30 Uhr\" ; \"Mailadresse\" (E-Mail-Adresse steht auf der Seite geschützt, im Seitencode office@dad.at; kein Chat auf Kontakt- und Rückrufseite)"
    },
    "sitz": {
      "wert": "nein, depotführende Bank Schelhammer Capital Bank AG (Marke DADAT), Wien",
      "anteil": 0,
      "url": "https://www.dad.at/footer-menue/rechtliches/impressum",
      "stand": "08.12.2026",
      "wertAt": "ja, depotführende Bank Schelhammer Capital Bank AG (Marke DADAT), Wien",
      "anteilAt": 1
    }
  },
  "degiro-depot": {
    "handelsplaetze": {
      "wert": "Deutschland 3, Europa 17, USA 4, Sonstige 6",
      "anteil": 1,
      "url": "https://www.degiro.de/boersen",
      "stand": "08.12.2026",
      "zitat": "\"Du hast Zugang zu mehr als 45 Handelsplätze in 30 Ländern.\" ; \"Europäische Handelsplätze Xetra Deutsche Börse ... Börse Frankfurt ... Tradegate ... Euronext Amsterdam ... Wiener Börse AG ... SIX Swiss Exchange ...\" ; \"Nordamerikanische Handelsplätze NASDAQ, NYSE, NYSE MKT (AMEX), NYSE Arca ... Toronto Stock Exchange ... Toronto Ventures Exchange\" ; \"Handelsplätze in Asien und Ozeanien Australian Securities Exchange ... Hong Kong Stock Exchange ... Tokyo Stock Exchange ... Singapore Exchange\""
    },
    "kundenservice": {
      "wert": "Telefon, E-Mail",
      "anteil": 0.8,
      "url": "https://www.degiro.de/helpdesk/kontakt",
      "stand": "08.12.2026",
      "zitat": "\"Sie erreichen unseren Kundenservice von Montag bis Freitag zwischen 08:00 und 17:30 Uhr unter +49 (0)69 96 755 001 (auf Deutsch, lokaler Tarif)\" ; \"E-Mail Sie können uns Ihre Frage oder Ihren Kommentar 24 Stunden am Tag, 7 Tage die Woche schicken. kundenservice@degiro.de\""
    },
    "sitz": {
      "wert": "ja, depotführende Bank flatexDEGIRO Bank SE, Frankfurt am Main",
      "anteil": 1,
      "url": "https://www.degiro.de/ueber-degiro/impressum",
      "stand": "08.12.2026"
    }
  },
  "dkb-depot": {
    "handelsplaetze": {
      "wert": "Deutschland 11 (namentlich im PLV), Europa/USA/Sonstige: nur 'zahlreiche ausländische Börsen' ohne Namen oder Zahl",
      "anteil": 1,
      "url": "https://dok.dkb.de/pdf/plv_pk_depot.pdf ; https://www.dkb.de/privatkunden/investieren/depot",
      "stand": "08.12.2026",
      "zitat": "\"Gettex, Quotrix, Tradegate kostenlos ... Sonstige Handelsplätze (z. B. Xetra, Börsen Berlin, Düsseldorf, Frankfurt, Hamburg, Hannover, München und Stuttgart) 2,50 EUR ... Ausländische Handelsplätze 20,00 EUR\" ; \"Handle an allen deutschen und zahlreichen ausländischen Börsen Aktien, ETFs, Fonds, Derivate oder Anleihen ganz einfach mit nur wenigen Klicks.\""
    },
    "kundenservice": {
      "wert": "Telefon, E-Mail",
      "anteil": 0.8,
      "url": "https://dok.dkb.de/pdf/plv_pk_depot.pdf ; https://www.dkb.de/privatkunden/service",
      "stand": "08.12.2026",
      "zitat": "PLV: \"Telefonische Erreichbarkeit Allgemeine Anfragen: Mo.– Fr. 08:00 – 20:00 Uhr ... Hotline: 030 120 300 00 E-Mail: info@dkb.de\" ; Service-Seite: \"Erhalte mit unserem KI Support in Sekunden eine Antwort ... Falls doch mal eine Frage offenbleibt, wirst du direkt zum passenden Kontaktformular weitergeleitet.\""
    },
    "sitz": {
      "wert": "ja, depotführende Bank Deutsche Kreditbank AG (DKB), Berlin",
      "anteil": 1,
      "url": "https://dok.dkb.de/pdf/plv_pk_depot.pdf ; https://www.dkb.de/ueber-uns/impressum",
      "stand": "08.12.2026"
    }
  },
  "easybank-depot-at": {
    "handelsplaetze": {
      "wert": "Österreich 1, Europa ohne Österreich 20 (Deutschland 9, 11 weitere Länder), USA 4, Sonstige 5",
      "anteil": 1,
      "url": "https://www.easybank.at/easybank/boersenhandel",
      "stand": "08.12.2026",
      "zitat": "\"Österreich – Börse Wien\" ; \"Deutschland – Börse Gettex\" ; \"Deutschland – Börse Tradegate\" ; \"Deutschland – Börse Xetra Frankfurt\" ; \"Deutschland – Parkettbörsen\" ; \"Amerika, Nasdaq, NYSE & Co\" ; \"Australien – Börse Sydney\" ; \"Kanada – Börse Toronto & Börse Vancouver\" ; \"Spanien – Börse Madrid\" (Parkettbörsen: Düsseldorf, Frankfurt, Frankfurt Zertifikate, Hamburg, Hannover, Stuttgart; weitere Länder: Belgien, Dänemark, Finnland, Frankreich, Großbritannien, Italien, Niederlande, Norwegen, Portugal, Schweden, Spanien; Sonstige: Sydney, Hongkong, Tokyo, Toronto, Vancouver)"
    },
    "kundenservice": {
      "wert": "Telefon, E-Mail, Chat",
      "anteil": 1,
      "url": "https://www.easybank.at/easybank/faq ; https://www.easybank.at/easybank/impressum ; https://www.easybank.at/easybank/kontaktnummern",
      "stand": "08.12.2026",
      "zitat": "\"Telefon: +43 (0) 570 05 - 500\" ; \"Wertpapierservices: Mo. – Fr. 9:00 17:30 Uhr\" ; \"E-Mail: kundenservice@bawag.at\" ; \"Der easybank Chat in der App gibt Ihnen sofort eine Antwort auf Ihre Frage.\" ; \"Wenn Sie persönliche Unterstützung benötigen, werden Sie zu unserem Kundenservice weitergeleitet.\""
    },
    "sitz": {
      "wert": "nein, depotführende Bank BAWAG P.S.K. Bank für Arbeit und Wirtschaft und Österreichische Postsparkasse AG (Marke easybank), Wien",
      "anteil": 0,
      "url": "https://www.easybank.at/easybank/impressum",
      "stand": "08.12.2026",
      "wertAt": "ja, depotführende Bank BAWAG P.S.K. Bank für Arbeit und Wirtschaft und Österreichische Postsparkasse AG (Marke easybank), Wien",
      "anteilAt": 1
    }
  },
  "erste-bank-selfinvest-depot-at": {
    "kundenservice": {
      "wert": "Telefon, E-Mail",
      "anteil": 0.8,
      "url": "https://www.sparkasse.at/erstebank/wir-ueber-uns/impressum",
      "stand": "08.12.2026",
      "zitat": "\"Telefon – 24h Service: +43 (0)5 0100 - 20111\" ; \"E-Mail: service@s-servicecenter.at\" (kein Chat geprüft gefunden)"
    },
    "sitz": {
      "wert": "nein, depotführende Bank Erste Bank der oesterreichischen Sparkassen AG, Wien",
      "anteil": 0,
      "url": "https://www.sparkasse.at/erstebank/wir-ueber-uns/impressum",
      "stand": "08.12.2026",
      "wertAt": "ja, depotführende Bank Erste Bank der oesterreichischen Sparkassen AG, Wien",
      "anteilAt": 1
    }
  },
  "fidelity-fondsdepot": {
    "kundenservice": {
      "wert": "Telefon, E-Mail",
      "anteil": 0.8,
      "url": "https://www.fidelity.de/ueber-uns/kontakt/unsere-ansprechpartner/",
      "stand": "08.12.2026",
      "zitat": "\"Rufen Sie uns an Privatanleger Tel.: 06173 / 509 1923 (Mo. bis Fr. von 8 bis 18 Uhr)\" ; \"Schicken Sie uns eine E-Mail an info@fidelity-direkt.de\" ; kein Chat auf der Kontaktseite gefunden"
    },
    "sitz": {
      "wert": "ja, depotführende Bank FIL Fondsbank GmbH, Kronberg im Taunus",
      "anteil": 1,
      "url": "https://www.fidelity.de/produkte-services/depotloesungen/fondsdepotplus/ ; https://www.fidelity.de/impressum/",
      "stand": "08.12.2026"
    }
  },
  "finanzen-net-zero-depot": {
    "handelsplaetze": {
      "wert": "Deutschland 3, Europa 0, USA 0, Sonstige 0",
      "anteil": 0.5,
      "url": "https://mein.finanzen-zero.net/api/documents/20261101/ZERO_PLV_WERTPAPIERE",
      "stand": "08.12.2026",
      "zitat": "\"a) Aktien, ETFs, Fonds und Renten über den Handelsplatz gettex\" ; \"b) Aktien, ETFs, Fonds und Renten über den Handelsplatz Tradegate\" ; \"c) Aktien, ETFs, Fonds und Renten über den Handelsplatz Xetra\" ; \"d) Zertifikate und Optionsscheine im außerbörslichen Handel und über den Handelsplatz gettex\""
    },
    "sitz": {
      "wert": "ja, depotführende Bank Baader Bank AG, Unterschleißheim (Hauptgeschäftssitz laut Impressum: München)",
      "anteil": 1,
      "url": "https://mein.finanzen-zero.net/api/documents/20261101/ZERO_PLV_WERTPAPIERE ; https://www.baaderbank.de/impressum",
      "stand": "08.12.2026"
    }
  },
  "finvesto-depot": {
    "kundenservice": {
      "wert": "Telefon, E-Mail",
      "anteil": 0.8,
      "url": "https://www.finvesto.de/beratung-service/kontakt/",
      "stand": "08.12.2026",
      "zitat": "\"Telefon +49 89 45460 - 380 E-Mail: service@fnz.de\" (Montag bis Freitag 08:00 und 18:00 Uhr); Kein Live-Chat auf der Seite (\"Videochat\" kommt nur bei der Legitimation vor)"
    },
    "sitz": {
      "wert": "ja, depotführende Bank FNZ Bank SE, München",
      "anteil": 1,
      "url": "https://banking.fnz.de/p/eoxpublic/rest/download-public-formular/getCustomerFormPdf/customerFormId/511/customerFormVersion/13 ; https://www.finvesto.de/impressum/",
      "stand": "08.12.2026"
    }
  },
  "finvesto-depot-basis": {
    "kundenservice": {
      "wert": "Telefon, E-Mail",
      "anteil": 0.8,
      "url": "https://www.finvesto.de/beratung-service/kontakt/",
      "stand": "08.12.2026",
      "zitat": "\"Telefon +49 89 45460 - 380 E-Mail: service@fnz.de\" (Montag bis Freitag 08:00 und 18:00 Uhr); Kein Live-Chat auf der Seite (\"Videochat\" kommt nur bei der Legitimation vor)"
    },
    "sitz": {
      "wert": "ja, depotführende Bank FNZ Bank SE, München",
      "anteil": 1,
      "url": "https://banking.fnz.de/p/eoxpublic/rest/download-public-formular/getCustomerFormPdf/customerFormId/511/customerFormVersion/13 ; https://www.finvesto.de/impressum/",
      "stand": "08.12.2026"
    }
  },
  "finvesto-wertpapierdepot": {
    "handelsplaetze": {
      "wert": "Über 60 Börsenplätze, alle gängigen deutschen und viele internationale Handelsplätze (keine Aufteilung nach Region, keine Namen)",
      "anteil": 1,
      "url": "https://www.finvesto.de/depots-konten/wertpapierdepot/",
      "stand": "08.12.2026",
      "zitat": "\"Handeln an über 60 Börsenplätzen Wählen Sie aus allen gängigen deutschen und vielen internationalen Handelsplätzen.\" ; FAQ: \"Alle gängigen deutschen Handelsplätze und viele internationale Handelsplätze. Zusätzlich ist der außerbörsliche Handel mit verschiedenen Handelspartnern möglich.\""
    },
    "kundenservice": {
      "wert": "Telefon, E-Mail",
      "anteil": 0.8,
      "url": "https://www.finvesto.de/beratung-service/kontakt/",
      "stand": "08.12.2026",
      "zitat": "Zeile Aktien und Einzeltitel: \"Für alle Fragen rund um das Wertpapierdepot stehen Ihnen unsere Experten gerne zur Verfügung. Telefon +49 89 45460 - 890 E-Mail wertpapierdepot@fnz.de\" ; allgemein: \"Telefon +49 89 45460 - 380 ... E-Mail: service@fnz.de\"; kein Live-Chat auf der Seite"
    },
    "sitz": {
      "wert": "ja, depotführende Bank FNZ Bank SE, München",
      "anteil": 1,
      "url": "https://portal.fnz.de/p/spdfNoSession.aspx?n=4193 ; https://www.finvesto.de/impressum/",
      "stand": "08.12.2026"
    }
  },
  "flatex-depot": {
    "handelsplaetze": {
      "wert": "Deutschland 10, Europa 7, USA 4, Sonstige 1",
      "anteil": 1,
      "url": "https://www.flatex.de/produkte-handel/handelsplaetze/boerslicher-handel/ ; https://www.flatex.de/produkte-handel/handelsplaetze/ausland/",
      "stand": "08.12.2026",
      "zitat": "\"Handelsplatz Xetra Tradegate Exchange Stuttgart / Stuttgart-Euwax Quotrix München Hamburg, Hannover gettex Frankfurt Düsseldorf\" (Tabelle inländische Börsenplätze) ; \"Handelsmöglichkeit von Aktien an Auslandsbörsen in Frankreich, Italien, Belgien, Portugal und den Niederlanden\" ; Tabelle Ausland: NYSE American, NYSE, NASDAQ, NASDAQ OTC (OTCBB), Toronto, Euronext Brüssel/Lissabon/Paris/Amsterdam, Mailand, Wien, Zürich"
    },
    "kundenservice": {
      "wert": "Telefon, E-Mail",
      "anteil": 0.8,
      "url": "https://www.flatex.de/service/kontakt/",
      "stand": "08.12.2026",
      "zitat": "\"Wir freuen uns auf Ihren Anruf unter +49 9221 7035 898.\" ; \"Sie sind bereits Kunde? Dann nutzen Sie einfach die Kontaktanfrage in Ihrer Anwendung im Benutzermenü unter dem Menüpunkt „Support“.\" ; Interessenten: \"Wir freuen uns auf Ihren Anruf unter +49 9221 - 7035 897 oder schreiben Sie uns eine E-Mail.\""
    },
    "sitz": {
      "wert": "ja, depotführende Bank flatexDEGIRO Bank SE, Frankfurt am Main",
      "anteil": 1,
      "url": "https://www.flatex.de/impressum/",
      "stand": "08.12.2026"
    }
  },
  "fnz-flex-basic": {
    "kundenservice": {
      "wert": "Telefon, E-Mail",
      "anteil": 0.8,
      "url": "https://fnz.de/ueber-uns/unternehmen/kontakt/",
      "stand": "08.12.2026",
      "zitat": "\"Telefonisch sind wir Montag bis Freitag von 08:00 bis 18:00 Uhr für Sie da. Telefon: +49 89 45460 - 890 ... E-Mail Schreiben Sie uns eine Nachricht.\" Kein Chat genannt."
    },
    "sitz": {
      "wert": "ja, depotführende Bank FNZ Bank SE, München",
      "anteil": 1,
      "url": "https://banking.fnz.de/p/eoxpublic/rest/download-public-formular/getCustomerFormPdf/customerFormId/399/customerFormVersion/32 ; https://fnz.de/impressum/",
      "stand": "08.12.2026"
    }
  },
  "fnz-flex-premium": {
    "kundenservice": {
      "wert": "Telefon, E-Mail",
      "anteil": 0.8,
      "url": "https://fnz.de/ueber-uns/unternehmen/kontakt/",
      "stand": "08.12.2026",
      "zitat": "\"Telefonisch sind wir Montag bis Freitag von 08:00 bis 18:00 Uhr für Sie da. Telefon: +49 89 45460 - 890 ... E-Mail Schreiben Sie uns eine Nachricht.\" Kein Chat genannt."
    },
    "sitz": {
      "wert": "ja, depotführende Bank FNZ Bank SE, München",
      "anteil": 1,
      "url": "https://banking.fnz.de/p/eoxpublic/rest/download-public-formular/getCustomerFormPdf/customerFormId/399/customerFormVersion/32 ; https://fnz.de/impressum/",
      "stand": "08.12.2026"
    }
  },
  "fnz-flex-select": {
    "kundenservice": {
      "wert": "Telefon, E-Mail",
      "anteil": 0.8,
      "url": "https://fnz.de/ueber-uns/unternehmen/kontakt/",
      "stand": "08.12.2026",
      "zitat": "\"Telefonisch sind wir Montag bis Freitag von 08:00 bis 18:00 Uhr für Sie da. Telefon: +49 89 45460 - 890 ... E-Mail Schreiben Sie uns eine Nachricht.\" Kein Chat genannt."
    },
    "sitz": {
      "wert": "ja, depotführende Bank FNZ Bank SE, München",
      "anteil": 1,
      "url": "https://banking.fnz.de/p/eoxpublic/rest/download-public-formular/getCustomerFormPdf/customerFormId/399/customerFormVersion/32 ; https://fnz.de/impressum/",
      "stand": "08.12.2026"
    }
  },
  "fnz-flex-standard": {
    "kundenservice": {
      "wert": "Telefon, E-Mail",
      "anteil": 0.8,
      "url": "https://fnz.de/ueber-uns/unternehmen/kontakt/",
      "stand": "08.12.2026",
      "zitat": "\"Telefonisch sind wir Montag bis Freitag von 08:00 bis 18:00 Uhr für Sie da. Telefon: +49 89 45460 - 890 ... E-Mail Schreiben Sie uns eine Nachricht.\" Kein Chat genannt."
    },
    "sitz": {
      "wert": "ja, depotführende Bank FNZ Bank SE, München",
      "anteil": 1,
      "url": "https://banking.fnz.de/p/eoxpublic/rest/download-public-formular/getCustomerFormPdf/customerFormId/399/customerFormVersion/32 ; https://fnz.de/impressum/",
      "stand": "08.12.2026"
    }
  },
  "fnz-wertpapierdepot": {
    "handelsplaetze": {
      "wert": "über 60 Börsenplätze weltweit, darunter alle gängigen deutschen und viele internationale; zusätzlich außerbörslicher Direkthandel",
      "anteil": 1,
      "url": "https://fnz.de/geld-anlegen/weitere-wertpapiere/ ; https://fnz.de/wertpapierdepot/",
      "stand": "08.12.2026",
      "zitat": "\"Handeln Sie bequem weitere Wertpapiergattungen wie Anleihen, ETFs, Zertifikate und Optionsscheine an allen gängigen deutschen und vielen internationalen Börsenplätzen.\" ; \"An über 60 Börsenplätzen weltweit handeln\" ; Wertpapierdepot: \"Wählen Sie aus über 60 Börsenplätzen weltweit\""
    },
    "kundenservice": {
      "wert": "Telefon, E-Mail",
      "anteil": 0.8,
      "url": "https://fnz.de/ueber-uns/unternehmen/kontakt/",
      "stand": "08.12.2026",
      "zitat": "\"Telefonisch sind wir Montag bis Freitag von 08:00 bis 18:00 Uhr für Sie da. Telefon: +49 89 45460 - 890 ... E-Mail Schreiben Sie uns eine Nachricht.\" Kein Chat genannt."
    },
    "sitz": {
      "wert": "ja, depotführende Bank FNZ Bank SE, München",
      "anteil": 1,
      "url": "https://banking.fnz.de/p/eoxpublic/rest/download-public-formular/getCustomerFormPdf/customerFormId/63/customerFormVersion/17 ; https://fnz.de/impressum/",
      "stand": "08.12.2026"
    }
  },
  "geno-broker-genobasis-depot": {
    "handelsplaetze": {
      "wert": "Keine Zahl, nur Wortlaut: deutsche Börsen (inklusive Xetra, Quotrix, Tradegate namentlich) und bestimmte ausländische Börsen",
      "anteil": 1,
      "url": "https://atruvia.scene7.com/is/content/atruvia/10013100D_Setpdf-1 ; https://atruvia.scene7.com/is/content/atruvia/10000013_PLVpdf",
      "stand": "08.12.2026",
      "zitat": "Depoteröffnungs-Set, Nr. 11.4: \"Der Teilnehmer kann über Internet und Telefon grundsätzlich Wertpapiere kaufen oder verkaufen, die an deutschen Börsen (inklusive Xetra) gehandelt werden. Darüber hinaus kann der Teilnehmer über Internet Wertpapiere kaufen und verkaufen, die an bestimmten ausländischen Börsen gehandelt werden.\" ; PLV: \"Erfolgt die Orderausführung nicht über die Börsenplätze Quotrix oder Tradegate\" ; \"Zusätzliches Handelsplatzentgelt für ausländische Börsenplätze 25,00 EUR\""
    },
    "kundenservice": {
      "wert": "Telefon, E-Mail",
      "anteil": 0.8,
      "url": "https://www.genobroker.de/hilfe-services/kontakt.html",
      "stand": "08.12.2026",
      "zitat": "Seite Kontakt: \"Weitere Fragen beantwortet Ihnen gerne unser Service-Center Montag bis Freitag: 8:00 - 18:00 Uhr service@genobroker.de 069 210 875 181\" ; Chat nur KI-Bot: \"Fragen Sie zuerst unseren neuen FAQ-Bot\" (Seite Chatbot: \"Die Antworten werden mithilfe künstlicher Intelligenz generiert\") also kein Mensch im Chat"
    },
    "sitz": {
      "wert": "ja, depotführende Bank GENO Broker GmbH, Frankfurt am Main",
      "anteil": 1,
      "url": "https://atruvia.scene7.com/is/content/atruvia/10000013_PLVpdf ; https://www.genobroker.de/impressum.html",
      "stand": "08.12.2026"
    }
  },
  "geno-broker-genoprofi": {
    "handelsplaetze": {
      "wert": "Keine Zahl, nur Wortlaut: deutsche Börsen (inklusive Xetra, Quotrix, Tradegate namentlich) und bestimmte ausländische Börsen",
      "anteil": 1,
      "url": "https://atruvia.scene7.com/is/content/atruvia/10013100D_Setpdf-1 ; https://atruvia.scene7.com/is/content/atruvia/10000013_PLVpdf",
      "stand": "08.12.2026",
      "zitat": "Depoteröffnungs-Set, Nr. 11.4: \"Der Teilnehmer kann über Internet und Telefon grundsätzlich Wertpapiere kaufen oder verkaufen, die an deutschen Börsen (inklusive Xetra) gehandelt werden. Darüber hinaus kann der Teilnehmer über Internet Wertpapiere kaufen und verkaufen, die an bestimmten ausländischen Börsen gehandelt werden.\" ; PLV: \"Erfolgt die Orderausführung nicht über die Börsenplätze Quotrix oder Tradegate\" ; \"Zusätzliches Handelsplatzentgelt für ausländische Börsenplätze 25,00 EUR\""
    },
    "kundenservice": {
      "wert": "Telefon, E-Mail",
      "anteil": 0.8,
      "url": "https://www.genobroker.de/hilfe-services/kontakt.html",
      "stand": "08.12.2026",
      "zitat": "Seite Kontakt: \"Weitere Fragen beantwortet Ihnen gerne unser Service-Center Montag bis Freitag: 8:00 - 18:00 Uhr service@genobroker.de 069 210 875 181\" ; Chat nur KI-Bot: \"Fragen Sie zuerst unseren neuen FAQ-Bot\" (Seite Chatbot: \"Die Antworten werden mithilfe künstlicher Intelligenz generiert\") also kein Mensch im Chat"
    },
    "sitz": {
      "wert": "ja, depotführende Bank GENO Broker GmbH, Frankfurt am Main",
      "anteil": 1,
      "url": "https://atruvia.scene7.com/is/content/atruvia/10000013_PLVpdf ; https://www.genobroker.de/impressum.html",
      "stand": "08.12.2026"
    }
  },
  "geno-broker-meindepot-neo": {
    "handelsplaetze": {
      "wert": "Keine Zahl, nur Wortlaut: Handelsplatz wählbar, ausländische Börsen möglich, deutsche Börsen inklusive Xetra",
      "anteil": 1,
      "url": "https://www.genobroker.de/unsere-depots/meindepot-neo.html ; https://atruvia.scene7.com/is/content/atruvia/10013100D_Setpdf-1",
      "stand": "08.12.2026",
      "zitat": "Seite meinDepot Neo: \"Kann ich einen bestimmten Handelsplatz auswählen? Ja.\" ; \"Kann ich an ausländischen Börsen handeln? Für den Handel an ausländischen Börsen sieht das Preis- und Leistungsverzeichnis ein zusätzliches Handelsplatzentgelt von 25,00 € vor.\" ; Set: \"Wertpapiere kaufen oder verkaufen, die an deutschen Börsen (inklusive Xetra) gehandelt werden\""
    },
    "kundenservice": {
      "wert": "Telefon, E-Mail",
      "anteil": 0.8,
      "url": "https://www.genobroker.de/hilfe-services/kontakt.html",
      "stand": "08.12.2026",
      "zitat": "Seite Kontakt: \"Weitere Fragen beantwortet Ihnen gerne unser Service-Center Montag bis Freitag: 8:00 - 18:00 Uhr service@genobroker.de 069 210 875 181\" ; Chat nur KI-Bot: \"Fragen Sie zuerst unseren neuen FAQ-Bot\" (Seite Chatbot: \"Die Antworten werden mithilfe künstlicher Intelligenz generiert\") also kein Mensch im Chat"
    },
    "sitz": {
      "wert": "ja, depotführende Bank GENO Broker GmbH, Frankfurt am Main",
      "anteil": 1,
      "url": "https://atruvia.scene7.com/is/content/atruvia/10000013_PLVpdf ; https://www.genobroker.de/impressum.html",
      "stand": "08.12.2026"
    }
  },
  "gls-bank-depot": {
    "handelsplaetze": {
      "wert": "Keine Zahl: \"viele inländische und ausländische Handelsplätze sowie außerbörslicher Handel\" (keine Namen)",
      "anteil": 1,
      "url": "https://www.gls.de/sparen-investieren/investieren/digital-investieren/gls-depot/",
      "stand": "08.12.2026",
      "zitat": "\"viele inländische und ausländische Handelsplätze sowie außerbörslicher Handel\""
    },
    "kundenservice": {
      "wert": "Telefon, E-Mail, Rückrufwunsch",
      "anteil": 0.8,
      "url": "https://www.gls.de/gls-bank/service/kontakt/",
      "stand": "08.12.2026",
      "zitat": "\"+49 234 5797 100 Mo – Do 08:30 – 17:00 Uhr Fr 08:30 – 16:00 Uhr Rückrufwunsch\" ; Seitentitel: \"Kontakt zur GLS Bank: per Onlineformular oder im Banking\" ; \"Postfach im Onlinebanking\"; kein Chat auf der Seite"
    },
    "sitz": {
      "wert": "ja, depotführende Bank GLS Gemeinschaftsbank eG (GLS Bank), Bochum",
      "anteil": 1,
      "url": "https://www.gls.de/media/PDF/Broschueren/Angebote/Fonds/GRWP-10461_Info_Wertpapiergeschaeft_v07_web_260923.pdf ; https://www.gls.de/impressum/",
      "stand": "08.12.2026"
    }
  },
  "hypovereinsbank-hvb-depot": {
    "handelsplaetze": {
      "wert": "Deutschland 11, Europa 20, USA 2, Sonstige 2",
      "anteil": 1,
      "url": "https://www.hypovereinsbank.de/hvb/privatkunden/geldanlage/wertpapiere",
      "stand": "08.12.2026",
      "zitat": "\"Welche Handelsplätze gibt es? National Berlin CATS Düsseldorf Frankfurt gettex Hamburg Hannover München Stuttgart Tradegate XETRA International Amsterdam Athen Belgrad Bern Brüssel Budapest Helsinki Johannesburg Kopenhagen Lissabon London Luxemburg Madrid Mailand NASDAQ NYSE Oslo Paris Prag Sofia Stockholm Toronto XETRA Wien Zürich\""
    },
    "kundenservice": {
      "wert": "Telefon, E-Mail",
      "anteil": 0.8,
      "url": "https://www.hypovereinsbank.de/hvb/privatkunden/geldanlage/wertpapiere ; https://www.hypovereinsbank.de/hvb/footer/impressum",
      "stand": "08.12.2026",
      "zitat": "\"Sie haben eine Frage? Wir stehen Ihnen zur Verfügung. Kontaktieren Sie uns telefonisch +49 89 378 480 00 Montag bis Freitag: 8–20 Uhr\" ; Impressum: \"E-Mail: info@unicredit.de\". Kein Chat auf der Seite sichtbar (Chat-Schaltfläche im Seitencode, per Stil ausgeblendet)."
    },
    "sitz": {
      "wert": "ja, depotführende Bank UniCredit Bank GmbH (HypoVereinsbank), München",
      "anteil": 1,
      "url": "https://www.hypovereinsbank.de/hvb/footer/impressum",
      "stand": "08.12.2026"
    }
  },
  "hypovereinsbank-smartdepot": {
    "handelsplaetze": {
      "wert": "Deutschland 11, Europa 20, USA 2, Sonstige 2",
      "anteil": 1,
      "url": "https://www.hypovereinsbank.de/hvb/privatkunden/geldanlage/wertpapiere",
      "stand": "08.12.2026",
      "zitat": "\"Welche Handelsplätze gibt es? National Berlin CATS Düsseldorf Frankfurt gettex Hamburg Hannover München Stuttgart Tradegate XETRA International Amsterdam Athen Belgrad Bern Brüssel Budapest Helsinki Johannesburg Kopenhagen Lissabon London Luxemburg Madrid Mailand NASDAQ NYSE Oslo Paris Prag Sofia Stockholm Toronto XETRA Wien Zürich\""
    },
    "kundenservice": {
      "wert": "Telefon, E-Mail",
      "anteil": 0.8,
      "url": "https://www.hypovereinsbank.de/hvb/privatkunden/geldanlage/wertpapiere ; https://www.hypovereinsbank.de/hvb/footer/impressum",
      "stand": "08.12.2026",
      "zitat": "\"Sie haben eine Frage? Wir stehen Ihnen zur Verfügung. Kontaktieren Sie uns telefonisch +49 89 378 480 00 Montag bis Freitag: 8–20 Uhr\" ; Impressum: \"E-Mail: info@unicredit.de\". Kein Chat auf der Seite sichtbar (Chat-Schaltfläche im Seitencode, per Stil ausgeblendet)."
    },
    "sitz": {
      "wert": "ja, depotführende Bank UniCredit Bank GmbH (HypoVereinsbank), München",
      "anteil": 1,
      "url": "https://www.hypovereinsbank.de/hvb/footer/impressum",
      "stand": "08.12.2026"
    }
  },
  "ing-direkt-depot": {
    "handelsplaetze": {
      "wert": "Deutschland 9, Europa 0, USA 3, Sonstige 3",
      "anteil": 1,
      "url": "https://www.ing.de/sparen-anlegen/direkt-depot/handelsplaetze/ ; https://www.ing.de/sparen-anlegen/direkt-depot/handelsplaetze/usa/ ; https://www.ing.de/sparen-anlegen/direkt-depot/handelsplaetze/kanada/ ; https://www.ing.de/sparen-anlegen/direkt-depot/handelsplaetze/direkthandel/ ; https://www.ing.de/sparen-anlegen/direkt-depot/handelsplaetze/handelspartner/",
      "stand": "08.12.2026",
      "zitat": "\"Bei der ING können Sie Wertpapiere an allen Börsen in Deutschland, in den USA und Kanada sowie außerbörslich im Direkthandel kaufen und verkaufen.\" ; \"New York Stock Exchange (NYSE), die größte Börse der Welt New York Stock Exchange (NYSE) Arca NASDAQ\" ; \"Toronto Stock Exchange (TSX), die Leitbörse Kanadas TSX Venture Exchange ... CNSX\" ; \"Ihre Order wird über Tradegate, Gettex oder außerbörslich über unsere Handelspartner ausgeführt.\""
    },
    "kundenservice": {
      "wert": "Telefon, E-Mail",
      "anteil": 0.8,
      "url": "https://www.ing.de/hilfe/internetbanking/kundenservice/ ; https://www.ing.de/hilfe/",
      "stand": "08.12.2026",
      "zitat": "\"Oder Sie rufen uns wie gewohnt an unter 069 / 34 22 24.\" ; \"Dann schreiben Sie uns bitte eine Nachricht über unser Kontaktformular\" ; Chat nur als Bot: \"Noch Fragen? Unser Chatbot ist rund um die Uhr für Sie da.\""
    },
    "sitz": {
      "wert": "ja, depotführende Bank ING-DiBa AG, Frankfurt am Main",
      "anteil": 1,
      "url": "https://www.ing.de/dokumente/agb-direkt-depot-extra-konto/ ; https://www.ing.de/ueber-uns/unternehmen/impressum/",
      "stand": "08.12.2026"
    }
  },
  "interactive-brokers-depot": {
    "handelsplaetze": {
      "wert": "Deutschland 13, Europa 95, USA 28, Sonstige 24",
      "anteil": 1,
      "url": "https://www.interactivebrokers.ie/en/trading/products-exchanges.php ; https://www.interactivebrokers.ie/webrest/exchanges/",
      "stand": "08.12.2026",
      "zitat": "{\"id\": \"TGATE\", \"name\": \"TradeGate\", \"country\": \"Germany\", \"region\": \"Europe\", \"assets\": \"Stocks\", \"country_code\": \"DE\"} ; {\"id\": \"FWB\", \"name\": \"Frankfurter Wertpapierboerse\", \"country\": \"Germany\", \"region\": \"Europe\", \"assets\": \"Stocks,Structured Products,Warrants\", \"country_code\": \"DE\"} ; {\"id\": \"NYSE\", \"name\": \"New York Stock Exchange\", \"country\": \"United States\", ...} (Auszug aus der Börsenliste der Anbieterseite)"
    },
    "kundenservice": {
      "wert": "Telefon, E-Mail, Chat",
      "anteil": 1,
      "url": "https://www.interactivebrokers.ie/en/support/customer-service.php",
      "stand": "08.12.2026",
      "zitat": "\"Europe +800 4227 6537 Toll-Free\" ; \"IBKR offers online chat services to current clients.\" ; \"Existing clients as well as clients in the application phase may submit formal inquiries via the Message Center located within Account Management\" (E-Mail als Nachricht im Message Center gewertet)"
    },
    "sitz": {
      "wert": "nein, depotführende Bank Interactive Brokers Ireland Limited, Dublin, Irland",
      "anteil": 0,
      "url": "https://www.interactivebrokers.ie/de/home.php",
      "stand": "08.12.2026"
    }
  },
  "joe-broker-depot": {
    "handelsplaetze": {
      "wert": "Deutschland 5, Europa 0, USA 0, Sonstige 0",
      "anteil": 0.5,
      "url": "https://www.joebroker.de/Preise%20%26%20Leistungen",
      "stand": "08.12.2026",
      "zitat": "\"Aktuelle Transaktionspreise Wertpapiere Handelsplatz gettex\" ; \"Sonstige inländische Handelsplätze (Frankfurt, Stuttgart, Düsseldorf) Transaktionskosten je Order 4,90 EUR zzgl. Fremdkosten der Börse\" ; \"Xetra 2,90 EUR zzgl. 0,01 % des Ordervolumens (min. 1,50 EUR)\""
    },
    "sitz": {
      "wert": "ja, depotführende Bank Baader Bank AG, Unterschleißheim (Hauptgeschäftssitz laut Impressum: München)",
      "anteil": 1,
      "url": "https://www.joebroker.de/ ; https://www.baaderbank.de/impressum",
      "stand": "08.12.2026"
    }
  },
  "justtrade-depot": {
    "handelsplaetze": {
      "wert": "Deutschland 3, Europa 0, USA 0, Sonstige 0",
      "anteil": 0.5,
      "url": "https://www.justtrade.com/boersliche-handelsplaetze ; https://www.justtrade.com/handelspartner",
      "stand": "08.12.2026",
      "zitat": "\"3 deutsche Börsen, Sie entscheiden!\" ; \"Börsliche Handelsplätze im Überblick LS Exchange Quotrix Tradegate BSX\" ; \"JETZT AN DREI BÖRSEN HANDELN\""
    },
    "kundenservice": {
      "wert": "E-Mail",
      "anteil": 0.4,
      "url": "https://www.justtrade.com/service",
      "stand": "08.12.2026",
      "zitat": "\"Sie sind bereits Kunde? Dann kontaktieren Sie uns per E-Mail: service(at)justtrade.com\" ; Impressum: \"Sonstiges (kein Kundenservice): info(at)justtrade.com 069 3487130-30\""
    },
    "sitz": {
      "wert": "ja, depotführende Bank Sutor Bank GmbH, Hamburg",
      "anteil": 1,
      "url": "https://www.justtrade.com/impressum",
      "stand": "08.12.2026"
    }
  },
  "lynx-depot": {
    "handelsplaetze": {
      "wert": "über 100 Börsen in mehr als 30 Ländern; namentlich genannt: Deutschland 5 (Xetra, Börse Frankfurt, Börse Stuttgart, Tradegate, gettex; zusätzlich Eurex), USA 2 (NYSE, Nasdaq)",
      "anteil": 1,
      "url": "https://www.lynxbroker.de/maerkte/ ; https://www.lynxbroker.de/boerse/boerse-kurse/boerseninfo/boersenplaetze/tradegate/ ; https://www.lynxbroker.de/boerse/boerse-kurse/boerseninfo/boersenplaetze/xetra/ ; https://www.lynxbroker.de/boerse/boerse-kurse/boerseninfo/boersenplaetze/nyse/",
      "stand": "08.12.2026",
      "zitat": "\"Über LYNX erhalten Sie Zugang zu über 100 Börsen in mehr als 30 Ländern\" ; \"Über den Online-Broker LYNX handeln Sie Aktien an der Tradegate Exchange bereits ab 5,80 Euro pro Trade.\" ; \"Über den Online-Broker LYNX handeln Sie Aktien und ETFs an der NYSE bereits ab 5,00 US-Dollar pro Trade.\""
    },
    "kundenservice": {
      "wert": "Telefon, E-Mail, Chat",
      "anteil": 1,
      "url": "https://www.lynxbroker.de/service/kontakt/",
      "stand": "08.12.2026",
      "zitat": "\"Rufen Sie unser Service-Team an Aus Deutschland und dem Ausland +49 30 303 28 66 90\" ; \"Schreiben Sie uns eine E-Mail service@lynxbroker.de\" ; \"Sie benötigen persönliche Hilfe? So erreichen Sie uns Öffnungszeiten: Mo. – Do.: 8:00 – 20:00 Uhr, Fr.: 8:00 – 18:00 Uhr. ... Jetzt chatten\""
    },
    "sitz": {
      "wert": "nein, depotführende Bank Interactive Brokers Ireland Limited, Dublin, Irland",
      "anteil": 0,
      "url": "https://www.lynxbroker.de/lp/p/interactive-brokers/ ; https://www.interactivebrokers.ie/de/home.php",
      "stand": "08.12.2026"
    }
  },
  "lynx-margin-konto": {
    "handelsplaetze": {
      "wert": "über 100 Börsen in mehr als 30 Ländern; namentlich genannt: Deutschland 5 (Xetra, Börse Frankfurt, Börse Stuttgart, Tradegate, gettex; zusätzlich Eurex), USA 2 (NYSE, Nasdaq)",
      "anteil": 1,
      "url": "https://www.lynxbroker.de/maerkte/ ; https://www.lynxbroker.de/boerse/boerse-kurse/boerseninfo/boersenplaetze/tradegate/ ; https://www.lynxbroker.de/boerse/boerse-kurse/boerseninfo/boersenplaetze/xetra/ ; https://www.lynxbroker.de/boerse/boerse-kurse/boerseninfo/boersenplaetze/nyse/",
      "stand": "08.12.2026",
      "zitat": "\"Über LYNX erhalten Sie Zugang zu über 100 Börsen in mehr als 30 Ländern\" ; \"Über den Online-Broker LYNX handeln Sie Aktien an der Tradegate Exchange bereits ab 5,80 Euro pro Trade.\" ; \"Über den Online-Broker LYNX handeln Sie Aktien und ETFs an der NYSE bereits ab 5,00 US-Dollar pro Trade.\""
    },
    "kundenservice": {
      "wert": "Telefon, E-Mail, Chat",
      "anteil": 1,
      "url": "https://www.lynxbroker.de/service/kontakt/",
      "stand": "08.12.2026",
      "zitat": "\"Rufen Sie unser Service-Team an Aus Deutschland und dem Ausland +49 30 303 28 66 90\" ; \"Schreiben Sie uns eine E-Mail service@lynxbroker.de\" ; \"Sie benötigen persönliche Hilfe? So erreichen Sie uns Öffnungszeiten: Mo. – Do.: 8:00 – 20:00 Uhr, Fr.: 8:00 – 18:00 Uhr. ... Jetzt chatten\""
    },
    "sitz": {
      "wert": "nein, depotführende Bank Interactive Brokers Ireland Limited, Dublin, Irland",
      "anteil": 0,
      "url": "https://www.lynxbroker.de/lp/p/interactive-brokers/ ; https://www.interactivebrokers.ie/de/home.php",
      "stand": "08.12.2026"
    }
  },
  "maxblue-depot": {
    "handelsplaetze": {
      "wert": "Deutschland 7, Europa 21, USA 3, Sonstige 9",
      "anteil": 1,
      "url": "https://www.maxblue.de/geldanlage/geld-anlegen/uebersicht-boerslicher-handel.html",
      "stand": "08.12.2026",
      "zitat": "Seite maxblue Depot: \"Zugang zu 40 Börsenplätzen weltweit\" ; Übersicht aller Börsenplätze: \"Deutschland Börse Düsseldorf ... Xetra (elektronische Handelsplattform) ... Europa Euronext Brussels ... Welt Australian Stock Exchange ... American Stock Exchange USA NASDAQ USA New York Stock Exchange USA\""
    },
    "kundenservice": {
      "wert": "Telefon, E-Mail",
      "anteil": 0.8,
      "url": "https://www.maxblue.de/wertpapierhandel/handeln/depot.html",
      "stand": "08.12.2026",
      "zitat": "Fußzeile: \"Kontaktformular\" ; \"Service-Hotline 24 Std. / 7 Tage (069) 910 - 10002 Deutsche Bank AG maxblue Kundenservice 04024 Leipzig info.maxblue@db.com\" ; Leistungsliste: \"Service-Hotline 24 Stunden am Tag. 7 Tage die Woche\" ; kein Chat auf den Seiten gefunden"
    },
    "sitz": {
      "wert": "ja, depotführende Bank Deutsche Bank AG, Frankfurt am Main",
      "anteil": 1,
      "url": "https://www.maxblue.de/wertpapierhandel/handeln/depot.html ; https://www.maxblue.de/landingpage/impressum.html",
      "stand": "08.12.2026"
    }
  },
  "maxblue-wertpapier-sparplan": {
    "kundenservice": {
      "wert": "Telefon, E-Mail",
      "anteil": 0.8,
      "url": "https://www.maxblue.de/wertpapierhandel/handeln/depot.html",
      "stand": "08.12.2026",
      "zitat": "Fußzeile: \"Kontaktformular\" ; \"Service-Hotline 24 Std. / 7 Tage (069) 910 - 10002 Deutsche Bank AG maxblue Kundenservice 04024 Leipzig info.maxblue@db.com\" ; Leistungsliste: \"Service-Hotline 24 Stunden am Tag. 7 Tage die Woche\" ; kein Chat auf den Seiten gefunden"
    },
    "sitz": {
      "wert": "ja, depotführende Bank Deutsche Bank AG, Frankfurt am Main",
      "anteil": 1,
      "url": "https://www.maxblue.de/geldanlage/geld-anlegen/wertpapiersparplan.html ; https://www.maxblue.de/landingpage/impressum.html",
      "stand": "08.12.2026"
    }
  },
  "mintos-depot": {
    "handelsplaetze": {
      "wert": "Deutschland 1, Europa 0, USA 0, Sonstige 0",
      "anteil": 0,
      "url": "https://assets.mintos.com/74EEBD64-CD0E-4DF7-580E-AA28491068A8.pdf",
      "stand": "08.12.2026",
      "zitat": "\"Anhang A – Liste der Ausführungsplätze und Broker: Tradegate BSX (für Krypto-ETPs, ETFs und Aktien (Eigenkapitalwertpapiere)) ; Upvest Securities GmbH (externer Broker für die Auftragsausführung über Tradegate).\""
    },
    "sitz": {
      "wert": "nein, depotführende Bank AS Mintos Marketplace, Riga, Lettland",
      "anteil": 0,
      "url": "https://www.mintos.com/de/sicherheit/investor-protection/ ; https://www.mintos.com/de/impressum/",
      "stand": "08.12.2026"
    }
  },
  "n26-standard-depot": {
    "handelsplaetze": {
      "wert": "Deutschland 2, Europa 1 (J.P. Morgan, Region nicht angegeben), USA 0, Sonstige 0",
      "anteil": 0.5,
      "url": "https://static-assets.upvest.co/Upvest_Execution_Principles_German.pdf",
      "stand": "08.12.2026",
      "zitat": "\"Auflistung der derzeit verfügbaren Ausführungsplätze: Aktien (EUR denominiert) Tradegate Exchange, Quotrix (elektronisches Handelssegment der Börse Düsseldorf) ; ETP (exchange-traded products) (EUR denominiert) Tradegate Exchange, Quotrix ; Aktien (GBP denominiert) J.P. Morgan ; ETP (GBP denominiert) J.P. Morgan\""
    },
    "kundenservice": {
      "wert": "Chat",
      "anteil": 0.2,
      "url": "https://support.n26.com/de-de/app-und-produkte/app/wie-kontaktiere-ich-n26",
      "stand": "08.12.2026",
      "zitat": "\"Die beste Möglichkeit ist, einen sicheren Chat zu öffnen, während du in der App eingeloggt bist ... Im Chat erreichst du uns täglich von 07:00–23:00 Uhr, auch an Sonn- und Feiertagen.\" ; \"Wie du uns anrufen kannst (nur für Premiumkonten) ... Um uns telefonisch zu kontaktieren, brauchst du ein N26 Premiumkonto (Go, Smart oder Metal).\""
    },
    "sitz": {
      "wert": "ja, depotführende Bank Upvest Securities GmbH, Berlin",
      "anteil": 1,
      "url": "https://n26.com/de-de/anlagemoeglichkeiten ; https://upvest.co/legal/company-information",
      "stand": "08.12.2026"
    }
  },
  "pax-bank-klassisches-depot": {
    "handelsplaetze": {
      "wert": "Keine Zahl, nur Wortlaut: \"an deutschen und internationalen Börsen\"",
      "anteil": 1,
      "url": "https://www.pax-bkc.de/privatkunden/sparen-und-anlegen/depot-und-brokerage/wertpapierdepot.html",
      "stand": "08.12.2026",
      "zitat": "Seite Wertpapierdepot: \"Handeln Sie einzelne Aktien und andere Wertpapiere an deutschen und internationalen Börsen.\" ; Seite Brokerage: \"Marktdaten und Kurse von nationalen und internationalen Börsen in Echtzeit erhalten\""
    },
    "kundenservice": {
      "wert": "Telefon, E-Mail",
      "anteil": 0.8,
      "url": "https://www.pax-bkc.de/privatkunden/service-und-kontakt/kundenserviceteam.html ; https://www.pax-bkc.de/privatkunden/service-und-kontakt.html",
      "stand": "08.12.2026",
      "zitat": "\"Rufen Sie uns an! 05251 121-2400 Schreiben Sie uns! info@pax-bkc.de Mo-Do: 08:30-17:00 Uhr Fr: 08:30-15:30 Uhr\" ; Service & Kontakt: \"Ihre Nachricht an uns ... Nachricht schreiben\" ; Chat nur als Chatbot-Widget in der Seitenkonfiguration (\"okpb-chatbot\", \"showChatbotWidget\"), kein Mensch im Chat belegt"
    },
    "sitz": {
      "wert": "ja, depotführende Bank Pax-Bank für Kirche und Caritas eG, Paderborn",
      "anteil": 1,
      "url": "https://www.pax-bkc.de/privatkunden/sparen-und-anlegen/depot-und-brokerage/wertpapierdepot.html ; https://www.pax-bkc.de/impressum.html",
      "stand": "08.12.2026"
    }
  },
  "pax-bank-online-brokerage": {
    "handelsplaetze": {
      "wert": "Keine Zahl, nur Wortlaut: \"an deutschen und internationalen Börsen\"",
      "anteil": 1,
      "url": "https://www.pax-bkc.de/privatkunden/sparen-und-anlegen/depot-und-brokerage/brokerage.html ; https://www.pax-bkc.de/privatkunden/sparen-und-anlegen/depot-und-brokerage/wertpapierdepot.html",
      "stand": "08.12.2026",
      "zitat": "Seite Wertpapierdepot: \"Handeln Sie einzelne Aktien und andere Wertpapiere an deutschen und internationalen Börsen.\" ; Seite Brokerage: \"Marktdaten und Kurse von nationalen und internationalen Börsen in Echtzeit erhalten\""
    },
    "kundenservice": {
      "wert": "Telefon, E-Mail",
      "anteil": 0.8,
      "url": "https://www.pax-bkc.de/privatkunden/service-und-kontakt/kundenserviceteam.html ; https://www.pax-bkc.de/privatkunden/service-und-kontakt.html",
      "stand": "08.12.2026",
      "zitat": "\"Rufen Sie uns an! 05251 121-2400 Schreiben Sie uns! info@pax-bkc.de Mo-Do: 08:30-17:00 Uhr Fr: 08:30-15:30 Uhr\" ; Service & Kontakt: \"Ihre Nachricht an uns ... Nachricht schreiben\" ; Chat nur als Chatbot-Widget in der Seitenkonfiguration (\"okpb-chatbot\", \"showChatbotWidget\"), kein Mensch im Chat belegt"
    },
    "sitz": {
      "wert": "ja, depotführende Bank Pax-Bank für Kirche und Caritas eG, Paderborn",
      "anteil": 1,
      "url": "https://www.pax-bkc.de/privatkunden/sparen-und-anlegen/depot-und-brokerage/wertpapierdepot.html ; https://www.pax-bkc.de/impressum.html",
      "stand": "08.12.2026"
    }
  },
  "s-broker-direkt-depot": {
    "handelsplaetze": {
      "wert": "Deutschland 12, Europa 17, USA 2, Sonstige 10",
      "anteil": 1,
      "url": "https://www.sbroker.de/handel/handelsplaetze/boersen-inland ; https://www.sbroker.de/handel/handelsplaetze/boersen-international ; https://www.sbroker.de/handel/handelsplaetze/direkthandel",
      "stand": "08.12.2026",
      "zitat": "\"Deutsche Börse Frankfurt Deutsche Börse Xetra Frankfurt Zertifikatsbörse gettex exchange Lang und Schwarz Exchange Quotrix Tradegate Berlin Stock Exchange\" ; \"Parketthandel Börse Orderänderung Börse Düsseldorf Börse Hamburg Börse Hannover Börse München Börse Stuttgart\" ; \"Mit dem S Broker Depot haben Sie Zugriff auf 29 Börsen in 27 Ländern.\" ; \"Handeln Sie im Direkthandel bei einem von 14 Partnern.\""
    },
    "kundenservice": {
      "wert": "Telefon, E-Mail",
      "anteil": 0.8,
      "url": "https://www.sbroker.de/kontakt",
      "stand": "08.12.2026",
      "zitat": "\"Schriftlich ist unser Kundenservice erreichbar unter service@sbroker.de\" ; \"Kunden: 0611 2044-1911\" (Mo-Fr 8-23 Uhr, Sa-So 10-19 Uhr) ; \"Sie wollen lieber unseren S Broker Chatbot befragen? Der steht Ihnen auf jeder Seite rund um die Uhr Rede und Antwort.\""
    },
    "sitz": {
      "wert": "ja, depotführende Bank S Broker AG & Co. KG, Wiesbaden",
      "anteil": 1,
      "url": "https://www.sbroker.de/sites/default/files/documents/agb.pdf ; https://www.sbroker.de/impressum",
      "stand": "08.12.2026"
    }
  },
  "santander-wertpapierdepot": {
    "kundenservice": {
      "wert": "Telefon, E-Mail",
      "anteil": 0.8,
      "url": "https://www.openbank.de/banking-und-service/kontakt/",
      "stand": "08.12.2026",
      "zitat": "\"Telefonzentrale 02161 9060 – 599 Mo. – Fr.: 8:00 – 19:00 Uhr\" ; \"Über unser Kontaktformular kannst du ganz einfach Kontakt mit uns aufnehmen.\" ; \"über unser Nachrichtencenter in Verbindung setzen\". Kein Chat genannt."
    },
    "sitz": {
      "wert": "ja, depotführende Bank Openbank Deutschland AG, Mönchengladbach",
      "anteil": 1,
      "url": "https://www.openbank.de/content/dam/openbank/dokumente/preis-und-leistungsverzeichnisse/preisverzeichnis.pdf ; https://www.openbank.de/impressum/",
      "stand": "08.12.2026"
    }
  },
  "scalable-capital-free-broker": {
    "handelsplaetze": {
      "wert": "Deutschland 3, Europa 0, USA 0, Sonstige 0",
      "anteil": 0.5,
      "url": "https://help.scalable.capital/handeln-1541d52f/welche-b%C3%B6rsenpl%C3%A4tze-stehen-zur-auswahl-1023d3a3 ; https://help.scalable.capital/en/trading-1541d52f/how-can-i-place-a-manual-order-fe004f86",
      "stand": "08.12.2026",
      "zitat": "\"Sie können Ihre Order über die European Investor Exchange, gettex (Börse München) oder Xetra (Deutsche Börse) zur Ausführung beauftragen.\" ; \"In addition to the standard trading venues gettex, Xetra and European Investor Exchange (EIX), orders can also be placed at other German stock exchanges such as Frankfurt, Stuttgart or Tradegate.\""
    },
    "kundenservice": {
      "wert": "Telefon, E-Mail, Chat",
      "anteil": 1,
      "url": "https://de.scalable.capital/kundenservice ; https://de.scalable.capital/cockpit/api/pdf/legal-document/terms-and-conditions?branch=GERMANY&version=20261120&diff=false",
      "stand": "08.12.2026",
      "zitat": "Kundenservice-Seite: \"Sie haben bereits ein Konto? Wir helfen Ihnen gerne per Chat weiter.\" ; \"Wir unterstützen Sie von Montag bis Freitag zwischen 9:00 und 18:00 Uhr.\" ; \"kontaktieren Sie uns über service@scalable.capital\" ; AGB Fernabsatzinformationen: \"Scalable Capital ist erreichbar unter der Telefonnummer: +498938038067 und der E-Mail-Adresse: service@scalable.capital.\""
    },
    "sitz": {
      "wert": "ja, depotführende Bank Scalable Capital Bank GmbH, München",
      "anteil": 1,
      "url": "https://de.scalable.capital/cockpit/api/pdf/legal-document/terms-and-conditions?branch=GERMANY&version=20261120&diff=false ; https://de.scalable.capital/impressum",
      "stand": "08.12.2026"
    }
  },
  "scalable-capital-prime-plus-broker": {
    "handelsplaetze": {
      "wert": "Deutschland 3, Europa 0, USA 0, Sonstige 0",
      "anteil": 0.5,
      "url": "https://help.scalable.capital/handeln-1541d52f/welche-b%C3%B6rsenpl%C3%A4tze-stehen-zur-auswahl-1023d3a3 ; https://help.scalable.capital/en/trading-1541d52f/how-can-i-place-a-manual-order-fe004f86",
      "stand": "08.12.2026",
      "zitat": "\"Sie können Ihre Order über die European Investor Exchange, gettex (Börse München) oder Xetra (Deutsche Börse) zur Ausführung beauftragen.\" ; \"In addition to the standard trading venues gettex, Xetra and European Investor Exchange (EIX), orders can also be placed at other German stock exchanges such as Frankfurt, Stuttgart or Tradegate.\""
    },
    "kundenservice": {
      "wert": "Telefon, E-Mail, Chat",
      "anteil": 1,
      "url": "https://de.scalable.capital/kundenservice ; https://de.scalable.capital/cockpit/api/pdf/legal-document/terms-and-conditions?branch=GERMANY&version=20261120&diff=false",
      "stand": "08.12.2026",
      "zitat": "Kundenservice-Seite: \"Sie haben bereits ein Konto? Wir helfen Ihnen gerne per Chat weiter.\" ; \"Wir unterstützen Sie von Montag bis Freitag zwischen 9:00 und 18:00 Uhr.\" ; \"kontaktieren Sie uns über service@scalable.capital\" ; AGB Fernabsatzinformationen: \"Scalable Capital ist erreichbar unter der Telefonnummer: +498938038067 und der E-Mail-Adresse: service@scalable.capital.\""
    },
    "sitz": {
      "wert": "ja, depotführende Bank Scalable Capital Bank GmbH, München",
      "anteil": 1,
      "url": "https://de.scalable.capital/cockpit/api/pdf/legal-document/terms-and-conditions?branch=GERMANY&version=20261120&diff=false ; https://de.scalable.capital/impressum",
      "stand": "08.12.2026"
    }
  },
  "smartbroker-plus-depot": {
    "handelsplaetze": {
      "wert": "Deutschland 11, Europa 13, USA 2, Sonstige 2",
      "anteil": 1,
      "url": "https://www.smartbrokerplus.de/de-de/konditionen/",
      "stand": "08.12.2026",
      "zitat": "\"Tradegate, L&S Exchange, Baader Trading 4 EUR Xetra ... Düsseldorf, Frankfurt, Hamburg, Hannover, München 4 EUR + börsenplatzabhängige Entgelte Internationale Handelsplätze\" ; \"Auslandshandel Detail Handelsplatz Nasdaq (USA) ... NYSE (USA) ... Toronto Stock Exchange (Kanada) ... TSX Venture Exchange (Kanada) ... Amsterdam (Niederlande) ... Zürich (Schweiz)\" ; Startseite: \"30 nationale und internationale Handelsplätze warten auf dich.\""
    },
    "kundenservice": {
      "wert": "Telefon, E-Mail",
      "anteil": 0.8,
      "url": "https://www.smartbrokerplus.de/de-de/kundenservice/",
      "stand": "08.12.2026",
      "zitat": "\"Du erreichst unseren Kundenservice telefonisch von Montag bis Freitag zwischen 9 Uhr und 17 Uhr unter 030 257708403\" ; \"Wenn du uns lieber eine Mail schreiben möchtest, erreichst du unseren Kundenservice via kundenservice@smartbrokerplus.de\" ; \"Du kannst uns auch über das Kontaktformular in der SMARTBROKER+ App kontaktieren.\""
    },
    "sitz": {
      "wert": "ja, depotführende Bank Baader Bank AG, Unterschleißheim (Hauptgeschäftssitz laut Impressum: München)",
      "anteil": 1,
      "url": "https://content-hub.smartbrokerplus.de/api/sb-media/2026_07_Kundendokumente_c8c67b1f2b.pdf ; https://www.baaderbank.de/impressum",
      "stand": "08.12.2026"
    }
  },
  "targobank-direkt-depot": {
    "kundenservice": {
      "wert": "Telefon, E-Mail",
      "anteil": 0.8,
      "url": "https://www.targobank.de/de/vermoegen/depot-modelle.html ; https://www.targobank.de/de/kontakt/index.html",
      "stand": "08.12.2026",
      "zitat": "Seite Depotmodelle: \"Telefon persönlich über einen Mitarbeiter 0211 - 900 200 71 (Mo - Fr 9:00 - 18:00 Uhr)\" ; Kontaktseite: \"Kontaktformular\" mit Feldern E-Mail und Telefonnummer ; kein Live-Chat gefunden (\"Video-Chat\" nur zur Legitimation bei Depoteröffnung)"
    },
    "sitz": {
      "wert": "ja, depotführende Bank TARGOBANK AG, Düsseldorf",
      "anteil": 1,
      "url": "https://www.targobank.de/de/vermoegen/depot-modelle.html ; https://www.targobank.de/de/impressum/index.html",
      "stand": "08.12.2026"
    }
  },
  "targobank-klassik-depot": {
    "kundenservice": {
      "wert": "Telefon, E-Mail",
      "anteil": 0.8,
      "url": "https://www.targobank.de/de/vermoegen/depot-modelle.html ; https://www.targobank.de/de/kontakt/index.html",
      "stand": "08.12.2026",
      "zitat": "Seite Depotmodelle: \"Telefon persönlich über einen Mitarbeiter 0211 - 900 200 71 (Mo - Fr 9:00 - 18:00 Uhr)\" ; Kontaktseite: \"Kontaktformular\" mit Feldern E-Mail und Telefonnummer ; kein Live-Chat gefunden (\"Video-Chat\" nur zur Legitimation bei Depoteröffnung)"
    },
    "sitz": {
      "wert": "ja, depotführende Bank TARGOBANK AG, Düsseldorf",
      "anteil": 1,
      "url": "https://www.targobank.de/de/vermoegen/depot-modelle.html ; https://www.targobank.de/de/impressum/index.html",
      "stand": "08.12.2026"
    }
  },
  "targobank-plus-depot": {
    "kundenservice": {
      "wert": "Telefon, E-Mail",
      "anteil": 0.8,
      "url": "https://www.targobank.de/de/vermoegen/depot-modelle.html ; https://www.targobank.de/de/kontakt/index.html",
      "stand": "08.12.2026",
      "zitat": "Seite Depotmodelle: \"Telefon persönlich über einen Mitarbeiter 0211 - 900 200 71 (Mo - Fr 9:00 - 18:00 Uhr)\" ; Kontaktseite: \"Kontaktformular\" mit Feldern E-Mail und Telefonnummer ; kein Live-Chat gefunden (\"Video-Chat\" nur zur Legitimation bei Depoteröffnung)"
    },
    "sitz": {
      "wert": "ja, depotführende Bank TARGOBANK AG, Düsseldorf",
      "anteil": 1,
      "url": "https://www.targobank.de/de/vermoegen/depot-modelle.html ; https://www.targobank.de/de/impressum/index.html",
      "stand": "08.12.2026"
    }
  },
  "trade-republic-depot": {
    "kundenservice": {
      "wert": "Telefon, Chat",
      "anteil": 0.6,
      "url": "https://traderepublic.com/de-de/support ; https://assets.traderepublic.com/assets/files/CA_DE-de.pdf",
      "stand": "08.12.2026",
      "zitat": "Seitentitel traderepublic.com/de-de/support: \"Hilfe 24/7: Telefon und Chat\" ; Kundenvereinbarung: \"Für Fragen bezüglich des Marktdaten-Abonnements steht dem Kunden der Kundenservice telefonisch sowie per Chat in der Trade Republic Applikation zur Verfügung.\""
    },
    "sitz": {
      "wert": "ja, depotführende Bank Trade Republic Bank GmbH, Berlin",
      "anteil": 1,
      "url": "https://assets.traderepublic.com/assets/files/CA_DE-de.pdf ; https://traderepublic.com/de-de/imprint",
      "stand": "08.12.2026"
    }
  },
  "tradegate-direct-depot": {
    "handelsplaetze": {
      "wert": "Deutschland 1, Europa 0, USA 0, Sonstige 0 (nur Tradegate BSX)",
      "anteil": 0,
      "url": "https://tradegate.direct/tradegate-bsx ; https://tradegate.direct/aktien",
      "stand": "08.12.2026",
      "zitat": "\"Sämtliche Orders werden direkt an der Tradegate BSX platziert, einer vollregulierten Börse mit Sitz in Berlin, die von der Börsenaufsicht streng überwacht wird.\" ; \"Preisstellung über regulierte Börse, kein außerbörslicher Handel\" ; \"Mit tradegate.direct handeln Anleger direkt über das Orderbuch der Tradegate BSX\""
    },
    "kundenservice": {
      "wert": "E-Mail",
      "anteil": 0.4,
      "url": "https://tradegate.direct/depot",
      "stand": "08.12.2026",
      "zitat": "\"Qualifizierter Kundensupport Menschen statt Bots: Die qualifizierten Experten in unserem Berliner Büro stehen Ihnen bei Fragen gerne zur Verfügung.\" ; Footer-Link Kontakt = mailto:info@tradegate.direct ; \"Senden Sie eine E-Mail an support@tradegate.direct\""
    },
    "sitz": {
      "wert": "ja, depotführende Bank Tradegate AG, Berlin",
      "anteil": 1,
      "url": "https://tradegate.direct/depot ; https://www.tradegate.ag/impressum",
      "stand": "08.12.2026"
    }
  },
  "traders-place-depot": {
    "handelsplaetze": {
      "wert": "Deutschland 11, Europa 15, USA 3, Sonstige 7",
      "anteil": 1,
      "url": "https://www.tradersplace.de/service/service-tools/handelsplaetze",
      "stand": "08.12.2026",
      "zitat": "\"Rund 40 Handelsplätze ab € 0,- handelbar\" ; \"Deutsche Börsen gettex Berlin Düsseldorf/Quortix Frankfurt/Main Hamburg Hannover LSX Lang Schwarz Exchange München Stuttgart/Euwax Tradegate XETRA Frankfurt\" ; \"Ausländische Handelsplätze Australien Belgien Dänemark Finnland Frankreich Griechenland Hongkong Italien Irland Japan Kanada Neuseeland Niederlande Norwegen Österreich Portugal Schweden Schweiz Singapur Spanien Südafrika UK USA (NYSE, NYSE Arca, NASDAQ)\""
    },
    "kundenservice": {
      "wert": "E-Mail, Chat, Rückrufservice (ohne Rufnummer, zählt nicht als Telefon)",
      "anteil": 0.6,
      "url": "https://www.tradersplace.de/service/service-tools/kontakt",
      "stand": "08.12.2026",
      "zitat": "\"Du erreichst uns per Mail, über unsere Chat-Funktion als auch über unseren Rückrufservice.\" ; \"Chat Website & App\" ; \"Rückruf-Service zum Online-Formular\" ; \"E-Mail kundenservice@tradersplace.de\" ; \"Für dich erreichbar Montag bis Freitag 9:00 - 16:30 Uhr\""
    },
    "sitz": {
      "wert": "ja, depotführende Bank Baader Bank AG, Unterschleißheim (Hauptgeschäftssitz laut Impressum: München)",
      "anteil": 1,
      "url": "https://www.tradersplace.de/service/service-tools/sicherheit-stabilitaet ; https://www.baaderbank.de/impressum",
      "stand": "08.12.2026"
    }
  },
  "vivid-plus-depot": {
    "kundenservice": {
      "wert": "E-Mail, Chat",
      "anteil": 0.6,
      "url": "https://vivid.money/de-de/support/ ; https://support.vivid.money/de/articles/8662255-wie-kontaktiert-vivid-seine-kunden",
      "stand": "08.12.2026",
      "zitat": "\"Wir bieten einen Chat-Service direkt in der Vivid Money-App an.\" ; \"Um eine zeitnahe Antwort zu erhalten, kontaktiere uns bitte im Chat.\" ; Support-Seite: Webformular \"Anfrage absenden\" ; \"stelle deine Frage über unseren Chat innerhalb der App oder über das Kontaktformular\" ; \"Wir rufen unsere Kund:innen niemals in Bezug auf ihre persönlichen Konten an.\" ; keine Rufnummer genannt"
    },
    "sitz": {
      "wert": "nein, depotführende Bank Vivid Money B.V. (hält die Wertpapiere im eigenen Namen, gekauft bei Interactive Brokers Ireland, Upvest, Lemon Markets), Amsterdam, Niederlande",
      "anteil": 0,
      "url": "https://support.vivid.money/de/articles/16592752-wie-werden-meine-investments-und-mein-nicht-investiertes-geld-von-vivid-money-b-v-geschutzt ; https://vivid.money/de-de/impressum/",
      "stand": "08.12.2026"
    }
  },
  "vivid-prime-depot": {
    "kundenservice": {
      "wert": "E-Mail, Chat",
      "anteil": 0.6,
      "url": "https://vivid.money/de-de/support/ ; https://support.vivid.money/de/articles/8662255-wie-kontaktiert-vivid-seine-kunden",
      "stand": "08.12.2026",
      "zitat": "\"Wir bieten einen Chat-Service direkt in der Vivid Money-App an.\" ; \"Um eine zeitnahe Antwort zu erhalten, kontaktiere uns bitte im Chat.\" ; Support-Seite: Webformular \"Anfrage absenden\" ; \"stelle deine Frage über unseren Chat innerhalb der App oder über das Kontaktformular\" ; \"Wir rufen unsere Kund:innen niemals in Bezug auf ihre persönlichen Konten an.\" ; keine Rufnummer genannt"
    },
    "sitz": {
      "wert": "nein, depotführende Bank Vivid Money B.V. (hält die Wertpapiere im eigenen Namen, gekauft bei Interactive Brokers Ireland, Upvest, Lemon Markets), Amsterdam, Niederlande",
      "anteil": 0,
      "url": "https://support.vivid.money/de/articles/16592752-wie-werden-meine-investments-und-mein-nicht-investiertes-geld-von-vivid-money-b-v-geschutzt ; https://vivid.money/de-de/impressum/",
      "stand": "08.12.2026"
    }
  },
  "vivid-standard": {
    "kundenservice": {
      "wert": "E-Mail, Chat",
      "anteil": 0.6,
      "url": "https://vivid.money/de-de/support/ ; https://support.vivid.money/de/articles/8662255-wie-kontaktiert-vivid-seine-kunden",
      "stand": "08.12.2026",
      "zitat": "\"Wir bieten einen Chat-Service direkt in der Vivid Money-App an.\" ; \"Um eine zeitnahe Antwort zu erhalten, kontaktiere uns bitte im Chat.\" ; Support-Seite: Webformular \"Anfrage absenden\" ; \"stelle deine Frage über unseren Chat innerhalb der App oder über das Kontaktformular\" ; \"Wir rufen unsere Kund:innen niemals in Bezug auf ihre persönlichen Konten an.\" ; keine Rufnummer genannt"
    },
    "sitz": {
      "wert": "nein, depotführende Bank Vivid Money B.V. (hält die Wertpapiere im eigenen Namen, gekauft bei Interactive Brokers Ireland, Upvest, Lemon Markets), Amsterdam, Niederlande",
      "anteil": 0,
      "url": "https://support.vivid.money/de/articles/16592752-wie-werden-meine-investments-und-mein-nicht-investiertes-geld-von-vivid-money-b-v-geschutzt ; https://vivid.money/de-de/impressum/",
      "stand": "08.12.2026"
    }
  },
  "willbe-depot": {
    "kundenservice": {
      "wert": "Telefon, E-Mail",
      "anteil": 0.8,
      "url": "https://willbe-invest.com/de/ueber-willbe/faq ; https://willbe-invest.com/de/ueber-willbe/kontakt",
      "stand": "08.12.2026",
      "zitat": "\"Sende uns deine Fragen rund ums Onboarding an: service@willbe-invest.com . Unsere Telefon-Hotline FL: +423 236 81 85 (Normaltarif) CH: +41 552 85 71 85 (Normaltarif) DE: +49 69 210855520 (Normaltarif) hilft dir bei technischen Problemen gerne weiter.\" Kein Chat genannt."
    },
    "sitz": {
      "wert": "nein, depotführende Bank Liechtensteinische Landesbank AG, Vaduz, Liechtenstein",
      "anteil": 0,
      "url": "https://willbe-invest.com/de/ueber-willbe/faq ; https://llb.li/de/impressum",
      "stand": "08.12.2026"
    }
  },
  "xtb-depot": {
    "handelsplaetze": {
      "wert": "Deutschland 2, Europa 11, USA 3, Sonstige 0",
      "anteil": 1,
      "url": "https://www.xtb.com/de/dateien/richtlinien-fu-r-die-auftragsausfu-hrung_omi-from-30.09.2026.pdf ; https://www.xtb.com/de/Orderausfuehrungsgrundsaetze_neu.pdf",
      "stand": "08.12.2026",
      "zitat": "\"Die Ausführung erfolgt an organisierten Handelsplätzen, insbesondere: London Stock Exchange, Deutsche Börse, Euronext, SIX Swiss Exchange, Borsa Italiana, Bolsa de Madrid, Nasdaq OMX, Oslo Børs, CBOE EU, Turquoise, Equiduct\" ; \"Dieser Broker führt die Aufträge an organisierten Handelsplätzen aus, insbesondere: NYSE, NASDAQ, CBOE US\" ; \"an die Börse Tradegate weitergeleitet und dort ausgeführt\""
    },
    "kundenservice": {
      "wert": "Telefon, E-Mail, Chat",
      "anteil": 1,
      "url": "https://www.xtb.com/de/Kontakt",
      "stand": "08.12.2026",
      "zitat": "\"Kundenservice +49 (0) 30 3149 4490 Telefonische Erreichbarkeit Montag bis Freitag 9 bis 18 Uhr Erreichbarkeit per Chat 24/5\" ; \"info@xtb.de\" ; Kopfzeile: \"Kontaktiere uns per Chat, E-Mail oder Telefon\""
    },
    "sitz": {
      "wert": "nein, depotführende Bank XTB S.A., Warschau, Polen (Niederlassung Berlin)",
      "anteil": 0,
      "url": "https://xtb.com/de/Allgemeine-Geschaeftsbedingungen-AGB_aktuell.pdf ; https://www.xtb.com/de/impressum",
      "stand": "08.12.2026"
    }
  }
};
