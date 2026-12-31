import { bewertungsreife, finanzMaxOhne, NOCH_KEINE_BEWERTUNG } from "@/lib/bewertungsreife";
import type { RohAnbieter, RohWert } from "@/data/vergleichHelfer";
import { halalExtraFuer } from "@/data/halalExtra";
import { GESCHAEFT_ABZUG, GESCHAEFT_TEILER } from "@/data/geschaeftskontoKosten";
import { DEPOT_FINANZ_MAX, EDELMETALL_FINANZ_MAX, GESCHAEFT_FINANZ_MAX, GIRO_FINANZ_MAX, KRYPTO_FINANZ_MAX } from "@/data/finanzMax";
import { finanzNote, kostenlosReicht } from "@/lib/vergleichLeser";
import { anzeigeNote, sterne } from "@/lib/anzeigeNote";
import { ROYAL_MINT_HAEUSER } from "@/data/royalMint";
import { belegIdFuerOesterreich, depotRechenweg, LAENDER_METHODIK, zusatzZeilen, type LandOptionen } from "@/lib/depotMethodik";
import { ANBIETER_BELEGE } from "@/data/anbieterBelege";
import { DEPOT_ZUSATZ } from "@/data/depotMethodikDaten";

/**
 * Rechenkern der Rangfolge für alle sechs Vergleiche (P3, 26.09.2026).
 * Spezifikation: `docs/rangfolge/P3-SPEC.md`, Abschnitt 10 hat Vorrang.
 *
 * Regeln, die hier gelten und getestet sind:
 *
 * 1. Nur Belegtes zählt. Fehlt ein Merkmal der Formel, gibt es keinen Platz und
 *    keine Note, sondern "noch nicht geprüft" mit der Liste, was fehlt.
 *    Ausnahme Depot (Elias, 06.10.2026: "Wir können mit diesem Depot-Ranking nicht an den
 *    Start gehen"): Jedes Depot, das nicht abgeraten ist, bekommt eine Note. In den
 *    Halal-Anteil zählen nur Anlagen mit Kaufbeleg, Unbelegtes zählt als nicht vorhanden
 *    (0 Punkte), nie als geschätzt. Dasselbe gilt für ein nicht belegtes Zins-Tor (Halal-Teil 0,
 *    nie Nummer 1) und fehlende Kosten-Punkte (Kosten 0). Edelmetall rechnet dieselben Depots
 *    nach derselben Regel, im Halal-Teil zählen aber nur die Gold- und Silber-ETCs und bei den
 *    Kosten nur, was ein Kauf kostet (`EDELMETALL_FINANZ_MAX`).
 *    Steuersoftware folgt seit 06.10.2026 derselben Regel: Unbelegte Leistungs- und Preiswerte
 *    zählen 0 Punkte und die Zelle zeigt einen Strich. Das Tor Anlage KAP bleibt: ohne Beleg
 *    dafür gibt es keinen Platz.
 * 2. [Link-Vorrang aufgehoben am 07.12.2026, Regel 20; die Note kennt weiter keinen Link] Partner kaufen keine Note: Halal- und Kosten-Teil lesen weder `link` noch
 *    Finanzfluss-Rang, Etikett, alte Note, Partnerlinks oder Deals. Was wir verdienen, zählt nie. Seit 25.11.2026
 *    kennt die Note den Link gar nicht mehr: Das Kriterium „Bei meinen Lesern beliebt“ ist raus (Regel 8). Nur die Reihenfolge in
 *    Depot, Girokonto und Krypto kennt den eigenen Link (Elias, 06.10.2026: "Die Eins muss
 *    immer von uns kaufbar sein"): Bei gleicher Sternzahl (`sterne`, halbe Schritte) steht
 *    zuerst, was über unseren Link eröffnet werden kann, danach entscheidet die Note. Ein
 *    Link hebt nie über eine höhere Sternzahl. Steuer und Screener ordnen allein nach der
 *    Note (`LINK_VORRANG`). Edelmetall stellt seit 04.11.2026 die Depots mit belegtem Royal
 *    Mint Gold-ETC vor alle anderen, danach die Note (`royalMintKaufbar`).
 * 3. Jede Eingabe landet in genau einer Gruppe. Vorrang: abgeraten vor nicht
 *    bewertet vor gerankt.
 * 4. Reihenfolge: zuerst Regel 2 (`vorrang`), dann Note, Kosten, Halal, jeweils auf zwei
 *    Stellen gerundet und absteigend, dann Name, Produkt, id. Gleiche Note, Kosten und
 *    Halal teilen den Platz (1, 1, 3), seit 07.12.2026 ohne Link-Stand (Regel 20).
 * 5. Die Nummer 1 für Kasten und geführten Vergleich kommt nur aus Einträgen
 *    ohne Einschränkung: Zins-Tor grün und keine rote Grundlage (`BASIS`).
 *    So gilt "gelb halbiert" (Elias, 14.09.2026) für die Liste und "kein Mensch
 *    will Zinsen" (19.09.2026) für die Empfehlung.
 * 6. [Link-Teil aufgehoben am 07.12.2026, Regel 20: Platz 1 braucht keinen Partnerlink] Platz 1 der Liste ist derselbe Eintrag: der erste ohne Einschränkung rückt nach vorn, alle anderen
 *    behalten ihre Reihenfolge (Elias, 07.11.2026, CV20F: "1 muss immer etwas für die Mehrheit kostengünstig
 *    sein", Regel "Platz 1 nur ohne Abstellen"). Seit 15.11.2026 zählt ein Kredit ab Start im Depot-Vergleich nicht
 *    mehr als Einschränkung (Elias, RN3-07: „Flatex als einzige Nummer 1 benutzen ist gut. Smartbroker als Nummer 2.“,
 *    raw/2026-11-15-elias-rn3-07-uebergabe-phase1-quiz-flatex-nr1-zwei-localhosts.md im Vault). Der Hinweis „Lehne
 *    ihn in Textform ab“ bleibt am Angebot. Im Edelmetall-Vergleich gilt die alte Regel weiter (`KREDIT_NIE_PLATZ_EINS`).
 * 7. Die Reihenfolge liest die angezeigte Note (`anzeigeNote`, eine Stelle, abgerundet), so stehen Zahl und Sterne
 *    immer absteigend (Elias, 08.11.2026, A11). Bei gleicher angezeigter Note entscheidet die genaue Note (bis 07.12.2026 stand zuerst der eigene Link, Regel 20). Die feste Liste `LESER_REIHENFOLGE` (A9) ist seit 15.11.2026 abgelöst durch Regel 8:
 *    Die Reihenfolge entsteht aus der Note, nicht aus einer Liste.
 * 9. Geschäftskonto (Elias, 23.11.2026, VG2-04: „Ich will jeden einzelnen Anbieter ranken … mach es wirklich, wie du es machen würdest,
 *    unabhängig vom Link“, raw/2026-11-23-elias-vg2-04-alle-anbieter-rein-eine-mailrunde-dach.md im Vault): kein Link-Vorrang. Die Liste
 *    steht in drei Stufen (`geschaeftStufe`): erst alle mit belegt zinsfreiem Hauptkonto, dann alle, bei denen der Anbieter dazu nichts
 *    Ausdrückliches schreibt (`zinsfreiAbStart` "unbekannt", kein Urteil), ganz hinten, wer laut Anbieter Zinsen auf das Guthaben zahlt
 *    ("schlecht", nicht abgeraten: auch er bekommt einen Platz). In jeder Stufe gilt die normale Note, halb Halal, halb Kosten. Ein
 *    unbelegter Dispo oder eine unbelegte Karte zählt 0 Punkte. Nummer 1 wird nur, wer belegt zinsfrei ist.
 * 10. Depot und Girokonto (Elias, 23.11.2026, VG2-04: „Ich will jeden einzelnen Anbieter ranken … handle nicht immer mit deinen eigenen
 *    Gedanken, sondern bleib offen“): Jeder Anbieter steht auf der Liste (`NUR_VOLLSTAENDIG` gilt dort nicht mehr), in denselben drei Stufen
 *    wie Regel 9 (`stufe`): Zins belegt aus oder abschaltbar, dann offen (der Anbieter belegt dazu nichts), ganz hinten belegt verzinst. Was
 *    nicht belegt ist, zählt 0 Punkte, nie geschätzt. Der Link-Vorrang innerhalb der Stufe gilt seit 07.12.2026 nicht mehr (Regel 20).
 * 11. Depot (VG3, Elias 23.11.2026, VG2-05 zu S Broker: „Sparkassenbroker kann sogar ziemlich weit nach vorne … 11 von 12 wusste ich gar
 *    nicht“, raw/2026-11-23-elias-vg2-05-kt-bank-aussehen-sparplan-sbroker-fuehrung.md im Vault): Bei gleicher angezeigter Note steht zuerst der größere Halal-Teil, dann wer mehr Halal-ETFs belegt kaufbar hat, erst danach die genaue Note. Die genaue Note
 *    trennt sonst nur der Feinwert (Regel 4). Die Sterne bleiben
 *    absteigend (Regel 7), Platz 1 bleibt Regel 6.
 * 8. Depot, Girokonto und Edelmetall: Die Note ist Halal-Teil und Kosten je zur Hälfte (Elias' Formel). Ein Kriterium „Bei meinen Lesern
 *    beliebt“ (5 % nach Eröffnungen über unsere Partnerlinks) gab es vom 15.11. bis 25.11.2026; seit 25.11.2026 entfernt, Elias VG5-05:
 *    „Nimm mal die Sternbewertung, wie beliebt was ist … die können keine Abzüge bekommen, weil wir noch keine Abschlüsse haben über die.
 *    Das ist kein faires Kriterium“ (raw/2026-11-25-elias-vg5-05-beliebt-raus-agenten-mailstand.md im Vault). Die Zahlen liegen weiter in
 *    `src/data/leserEroeffnungen.ts`, rechnen aber in keine Note und stehen auf keiner Seite.
 * 12. Halal-Teil der Depots seit 24.11.2026 (Elias, VG4-03, wörtlich: „ein Halal-ETF mehr zählt mehr als ein Sukuk oder Edelmetall mehr.
 *    Also das Doppelte. Außer der Han-ETF, der zählt so viel wie ein normaler ETF … Zinsen ausschalten ist ein riesen Minuspunkt … Dispo von
 *    Anfang an … ist auch ein relativ großer Minuspunkt“, raw/2026-11-24-elias-vg4-03-kriterien-halal-etf-doppelt-zinsen-dispo-kosten.md;
 *    VG5-01: „Flatex würde ich das mit dem Dispo 10 Prozent nur runternehmen“, raw/2026-11-24-elias-vg5-01-programme-dach-suchen-mailplan-
 *    reihenfolge-final.md, beide im Vault): Ein Halal-ETF oder Fonds zählt 2 Punkte, ein Sukuk und ein Edelmetall je 1 (`HALAL_GEWICHT`), der
 *    Royal Mint Gold-ETC von HANetf 2 (`GEWICHT_ROYAL_MINT`, nur mit Kaufbeleg und nur in den deutschen Listen). Kredit ab Start (Depot,
 *    Edelmetall) und abschaltbarer Dispo ab Start (Girokonto, Geschäftskonto) kosten je 10 % des Halal-Teils (`FAKTOR_KREDIT`,
 *    `FAKTOR_DISPO`), Zinsen, die erst abgeschaltet werden müssen, weiter die Hälfte (`FAKTOR_ABSCHALTBAR`).
 * 13. [aufgehoben am 07.12.2026, Regel 20] Depot Deutschland, feste Spitze (Elias, 24.11.2026, VG5-03, wörtlich: „Warum ist Smart Broker VS Broker? Ich würde es sonst
 *    andersrum machen. Dann Flatex, Traders Place, Trading, Scalable, BB Bank. Erstmal“, raw/2026-11-24-elias-vg5-03-ja-beides-s-broker-
 *    eins-feste-reihenfolge.md im Vault): Die Einträge aus `DEPOT_SPITZE` stehen in dieser Reihenfolge vorn, jeder auf eigenem Platz,
 *    alle anderen danach nach Note. Noten und Sterne rechnen weiter nach Regel 8 und 12; an der Spitze gilt die Liste vor Regel 7
 *    (S Broker 4,3 vor Smartbroker+ 4,4). Regel 6 bleibt Wächter für Platz 1. Gilt für Depot und ETF-Sparplan.
 * 14. [aufgehoben am 07.12.2026, Regel 20] Feste Noten an der Depot-Spitze und Edelmetall-Spitze (Elias, 25.11.2026, VG5-06, wörtlich: „S-Broker eine 4,6 oder so … Dann Smart
 *    Broker eine 4,5 oder so. Und Flatex auch. Und vielleicht Traders Place auch. Und darüber Scalable 4,4. Trading 2 4,4.“ und „Smart Broker
 *    hat doch alle Edelmetalle … Da kann Smart Broker bei Edelmetall auf 1.“, raw/2026-11-25-elias-vg5-06-edelmetall-smartbroker-eins-depot-
 *    noten-fest.md im Vault): Wer in `DEPOT_FESTE_NOTE` steht, zeigt diese Note statt der gerechneten (`noteGerechnet` behält sie). Die
 *    Seite sagt das offen über der Liste (`SPITZE_SATZ_DEPOT`). Im Edelmetall stand Smartbroker+ fest vorn (`EDELMETALL_SPITZE`, ohne feste Note); seit VG21-03 gilt
 *    dort Regel 18.
 * 16. [aufgehoben am 07.12.2026, Regel 20] Platz 1 und 2 mit Partnerlink (Elias, 01.12.2026, VG18, wörtlich: „Wir wollen die ersten 1-2 Plätze auf jeden Fall als Link haben.“,
 *    raw/2026-12-01-elias-vg18-02-plan-release-heute-logins-einmal.md im Vault): Platz 2 ist der beste Eintrag nach Platz 1, der einen Link hat, Zins
 *    belegt aus oder abschaltbar und keine rote Grundlage (`PLATZ_ZWEI_MIT_LINK`); alle übrigen stehen nach Note. Gibt es keinen, bleibt Platz 2 nach Note.
 * 15. [aufgehoben am 07.12.2026, Regel 20] Girokonto, feste Spitze (Elias, 25.11.2026, wörtlich: „Und im Girokonto-Vergleich steht BB Bank auf Platz 1. Und lass uns da gucken,
 *    nicht BB Bank, Norris Bank, sorry … Aber also erstmal Norris Bank, BB Bank, Consobank“): norisbank steht fest auf Platz 1
 *    (`GIRO_SPITZE`), alle anderen danach nach Note wie bisher. Die Note blieb bis VG21-03 gerechnet (jetzt Regel 18). Die Seite sagt das offen über der Liste
 *    (`SPITZE_SATZ_GIRO`). Gilt für jede Girokonto-Liste (die Hauptliste). Regel 6 bleibt Wächter für Platz 1. Seit VG21-03 (Regel 18) steht
 *    die Spitze auf drei Plätzen mit festen Noten.
 * 18. [aufgehoben am 07.12.2026, Regel 20] Feste Spitzen und Deckel, Durchgang Deutschland (Elias, 02.12.2026, VG21-03, wörtlich: „Ich würde schon Norisbank über die anderen machen.
 *    Also ich würde Norisbank 4,8 und die anderen 4,7 zum Beispiel.“; „dann mach S Broker auf die Eins, Smartbroker auf zwei, Tradersplace auf
 *    drei. Und hier können alle 4,7 haben“; „S Broker auf eins, Flatex auf zwei, Tradersplace auf drei und dann Smartbroker auf vier“; „Bitvavo darf
 *    nicht mit 4,7 Platz drei sein. Mach den auf 4,5 einfach runter“, raw/2026-12-02-elias-vg21-03-durchgang-intern-de-at-ch.md im Vault).
 *    Girokonto: norisbank 4,8 auf 1, BBBank und Consorsbank je 4,7 auf 2 und 3 (`GIRO_SPITZE`, `GIRO_FESTE_NOTE`). Edelmetall: S Broker, Smartbroker+,
 *    Traders Place je 4,7 auf 1 bis 3 (`EDELMETALL_SPITZE`, `EDELMETALL_FESTE_NOTE`), alle anderen höchstens 4,7 (`EDELMETALL_DECKEL`). ETF-Sparplan:
 *    eigene Spitze S Broker, flatex, Traders Place, Smartbroker+ (`ETF_SPARPLAN_SPITZE`, `RangOptionen.liste`), die Noten bleiben die des Depots. Krypto:
 *    Bitvavo fest 4,5 (`KRYPTO_FESTE_NOTE`). Immer gilt: Die angezeigten Noten steigen in der Reihe nie (Regel 7, `anzeigeNote`).
 * 19. Halal-Extra (Elias NP3-06 und VL1-02, 06.12.2026, raw/2026-12-06-elias-vl1-02-ja-halal-extra-vl-guide-kampagne.md im Vault): Wer ein
 *    Halal-Angebot hat, das es im Vergleich bei höchstens zwei Anbietern gibt, bekommt 0,5 Punkte auf die Note, höchstens 5 (`src/data/halalExtra.ts`,
 *    Liste mit Beleg je Eintrag). Heute KT Bank Giro- und Geschäftskonto (Islamic Banking). Geld zählt dafür nie. comdirect und finvesto nicht:
 *    Kein Halal-ETF ist dort VL-fähig (FNZ Bank, 06.12.2026), siehe Kopf von `halalExtra.ts`.
 * 20. Unabhängig (Elias, 07.12.2026, SEO115-07, wörtlich: „mach die Rangfolge oder mach die Methodik so und gib an, dass sie komplett unabhängig ist“,
 *    raw/2026-12-07-elias-seo115-07-chatgpt-audit-unabhaengig-autoritaet-sport.md im Vault): Die Rangfolge entsteht allein aus der Formel. Kein Platz
 *    und keine Note werden von Hand gesetzt, ein Partnerlink zählt weder bei gleicher Note (`vorrang`) noch für Platz 1 (Regel 6) oder Platz 2.
 *    Aufgehoben sind damit die Regeln 13, 14, 15, 16, 17 und 18 (feste Spitzen, feste Noten, Deckel, Platz 2 mit Link, Geschäftskonto-Spitze
 *    und Haus-Deckel), der Link-Teil der Regeln 2, 6, 7, 10 und 11, und in den Länderlisten die feste `reihenfolge` und die Ausnahme Österreich
 *    (`landRangfolge.ts`). Es bleiben, für alle gleich: Stufen (Regeln 9 und 10), Halal-Gewichte und Abzüge (Regel 12), Regel 11 ohne Link, Royal Mint
 *    vorn im Edelmetall (`royalMintKaufbar`), `KREDIT_NIE_PLATZ_EINS`, das Halal-Extra (Regel 19) und `feinwert`. Der Test
 *    `src/lib/unabhaengig.test.ts` rechnet jede Liste mit und ohne Partnerlinks und verlangt dieselbe Reihenfolge und dieselben Noten.
 * 21. Methodik 2 (Elias, 07.12.2026, SEO115-14): Depot, ETF-Sparplan und Edelmetall zählen bei den Kosten nur Depotgebühr, Order- und Sparplankosten,
 *    Steuerabführung und versteckte Gebühren, mit den Finanzfluss-Punkten; eine Mindestgebühr zählt wie eine feste Gebühr (kleine Orders). App-Bewertung,
 *    Handelsplätze, Service, Sparraten und Intervalle zählen dort nicht, auch nicht im `feinwert`. Halal-Gewichte (Regel 12) und Zins-Check bleiben.
 *    Siehe `KOSTEN_MERKMALE_DEPOT`, `kostenPunkteDepot`, `depotKosten`.
 * 22. Methodik Dezember 2026 (Release 2, Elias, 08.12.2026, SEO115-16, wörtlich: „Die Note genau. Ist dann S-Broker auf der 1. Dann Flatex auf der 2.“, Vault
 *    raw/2026-12-08-elias-seo115-16-methodik-entscheidung-sbroker-flatex-vl.md): Depot-Vergleich Deutschland und ETF-Sparplan (kategorie "depot" ohne `anteilN`)
 *    rechnen nach den Gewichten aus Elias' Methodik-Rechner (`src/lib/depotMethodik.ts`): jede kaufbare Halal-Anlage 1 Punkt, Royal Mint 1,75, Kosten mit
 *    Order-Stufen, Handelsplätzen, Kundenservice und Sitz. Die Reihenfolge ist Stufe (Regel 10), dann die genaue, ungerundete und ungekappte Note (`noteExakt`),
 *    dann der Name; bei genau gleicher Note laufen die Plätze fortlaufend (3 und 4), nicht geteilt (Elias, 08.12.2026, SEO116); kein Halal-Teil, keine Zahl der
 *    Halal-ETFs, kein Partnerlink entscheidet. Vermögenswirksame Leistungen: +0,5 auf die Note je Depot mit
 *    belegtem Angebot (`src/data/vlAngebot.ts`), angezeigt höchstens 5,0, geordnet nach der ungekappten Note. Österreich, Schweiz, Edelmetall, Girokonto,
 *    Geschäftskonto und Krypto rechnen weiter nach Regel 8 bis 12 und 21 (`RangOptionen.alterKern` rechnet den Kern von vor Release 2, nur für Tests).
 *    Trading 212 steht nicht mehr im Depot-Vergleich Deutschland, im ETF-Sparplan (`AUS_DEM_DEPOT_VERGLEICH` in `src/data/anzeige/depot.ts`) und im Edelmetall-Vergleich
 *    Deutschland (`AUS_DEM_EDELMETALL_VERGLEICH` in `src/data/edelmetallVergleich.ts`, Elias SEO116-05).
 * 23. Länderlisten (Prüfung des Release-Kandidaten SEO116, 08.12.2026): Wer eine eigene Zahl der Anlagen führt (`opt.anteilN`, nur die Listen in
 *    `src/data/land/`), rechnet den Kern, der live steht, ohne Regel 21 und 22 (alle Kostenmerkmale mit den Finanzfluss-Punkten, App und Service entscheiden bei Gleichstand).
 *    Aufgehoben für Österreich (Elias, 08.12.2026, SEO117-02: „Smart Broker muss auf 1 anhand der 4 Kriterien, Flatex auf 2, Trader Space auf 3. Das muss auch geändert
 *    werden“, dazu Trading 212 raus): Mit `opt.land = "at"` rechnen Depot und ETF-Sparplan nach Regel 22 und Edelmetalle nach Regel 24, mit den Papieren des Landes (6, 1, 8)
 *    und den Anbieter-Belegen des deutschen Depots derselben Bank. Die Schweiz bleibt wie live; `src/lib/landUnveraendert.test.ts` hält sie gegen origin/main.
 * 26. Festgelegter Gleichstand (Elias, 27.12.2026, LG3B-03: „Pack mal neon vor Yuh. Beides ist ja eh mit einer 4,4.“): Trägt ein Anbieter einer Länderliste `gleichstandVor`,
 *    steht er direkt vor dem genannten, aber nur solange beide dieselbe angezeigte Note haben. Das ändert nur die Reihenfolge, nie eine Note.
 * 25. Länderlisten, Methodik und Gleichstand (Elias, 22.12.2026, Sitzung LG3e; Vault raw/2026-12-22-elias-lg3e-02-methodik-nach-elias-prioritaeten-nicht-staendig-wechseln.md und
 *    raw/2026-12-22-elias-lg3e-01-easybank-gleichstand-vorn-trade-republic-zu-weit-vorn.md, Rechnung in data/vergleiche-ausbau/lg3e/methodik-depot-at.md): Wer `opt.land` ("at" oder "ch")
 *    setzt, rechnet Depot, ETF-Sparplan und Gold (Edelmetall) mit der Methodik der Länderlisten (`LAENDER_METHODIK` in `src/lib/depotMethodik.ts`): Halal-Teil 60 %, Kosten 40 %, ein
 *    Halal-ETF zählt 1,5 (Sukuk und Gold-ETC je 1), feste Orderkosten bis 6 € 3 von 6 Punkten, die Steuerabführung halbes Gewicht. Ohne Beleg 0 Punkte, ein Partnerlink ist nie ein
 *    Kriterium. Deutschland (ohne `opt.land`) rechnet unverändert nach Regel 22 und 24. Gleichstand in Länderlisten: Bei gleicher angezeigter Note (`anzeigeNote`) steht der Anbieter
 *    mit aktivem Partnerlink vorn (`opt.partnerAktiv`), vor der genauen Note. Das ändert nur die Reihenfolge, nie eine Note, und ändert Regel 20 nur beim Gleichstand; Regel 6 (Platz 1 nur
 *    ohne Einschränkung) bleibt. Die Schweiz hat damit keinen eigenen alten Kern mehr (Regel 23 gilt nur noch für Listen ohne `opt.land`, das sind die Tests des alten Kerns).
 * 24. Edelmetall (Elias, 08.12.2026, SEO117-05, „Irgendwelche Kriterien ziehst du da nicht ein“): Der Kosten-Teil zählt zu den Kosten eines Kaufs dieselben Zusatzkriterien wie
 *    der Depot-Vergleich, Handelsplätze, Kundenservice-Wege und Sitz, nur mit Anbieter-Beleg, sonst 0 Punkte (`edelmetallKosten`). Die App-Bewertung zählt nicht.
 * 26. Edelmetall, Halal-Teil nur die Metalle (Elias, 22.12.2026, SN2-01, wörtlich: „Ich verstehe nicht, warum im Edelvergleich Flatex so weit oben ist. Das macht
 *    keinen Sinn, weil alle anderen haben die gleichen Anlagen und hier sind die Kosten viel zu hoch. Also Flatex, guck auch nochmal, was du da falsch gemacht
 *    hast. Bei Flatex sollte da eigentlich nicht in den Top 3 sein.“, Vault raw/2026-12-22-elias-sn2-01-startseite-urteil-too-much-titel-top3-beige.md; Regelbuch
 *    vergleiche-und-rangfolge.md, Gold und Edelmetalle: „Bei Gold zählen die Anbieter, die besser bei Edelmetallen sind“, 06.10.): Der Halal-Teil im Edelmetall-
 *    Vergleich zählt nur noch die Gold- und Silber-ETCs mit dem Royal Mint Gold-ETC (Gewichte nach Regel 12), nicht mehr zur Hälfte alle Halal-Anlagen des Depots
 *    (ETFs und Sukuk). Das gilt in Deutschland und in den Länderlisten gleich. Kosten (Regel 24) und Gewichtung (Regel 25) bleiben. Ersetzt den Halal-Teil seit
 *    23.11.2026 (VG1, „zur Hälfte Metalle, zur Hälfte alle Halal-Anlagen“).
 */

/**
 * Welche Liste innerhalb einer Kategorie gemeint ist, wenn sie nicht die Hauptliste ist. Seit 07.12.2026 ohne Wirkung auf die Reihenfolge
 * (Regel 20: keine feste Spitze mehr, auch nicht im ETF-Sparplan); der Typ bleibt, damit die Seiten ihre Liste weiter benennen.
 */
export type RangListe = "etf-sparplan";

export type RangKategorie = "depot" | "girokonto" | "krypto" | "steuer" | "screener" | "edelmetall" | "geschaeftskonto";

export type Bewertet = {
  anbieter: RohAnbieter;
  platz: number;
  /** 0 bis 5, zwei Nachkommastellen. */
  note: number;
  /** Halal-Teil nach der Halbierung. Bei Steuer die Leistung, beim Screener die Transparenz. */
  halal: number;
  /** Kosten-Teil. Bei Steuer der Preis, beim Screener der Nutzen. */
  kosten: number | null;
  /** Zins-Tor grün und keine rote Grundlage. Nur solche Einträge können Nummer 1 werden. */
  uneingeschraenkt: boolean;
  /**
   * Das Haus räumt Neukunden automatisch einen Kredit ein (`kreditAbStart` "teils"). Kostet seit 24.11.2026 10 % des Halal-Teils
   * (`FAKTOR_KREDIT`, Regel 12); nie Nummer 1 nur, wo `KREDIT_NIE_PLATZ_EINS` es sagt (Edelmetall).
   */
  kredit: boolean;
  /** Halal-Teil vor dem Abzug für den Kredit. Der geführte Test sortiert damit, wer möglichst viele Anlagen will. */
  halalVorKredit: number;
  /** Regel 19: Punkte aus dem Halal-Extra, die in `note` stecken (0,5), sonst nicht gesetzt. */
  halalExtra?: number;
  /** Regel 22: Punkte für belegte vermögenswirksame Leistungen, die in `note` stecken (0,5), sonst nicht gesetzt. */
  vl?: number;
  /** Regel 22: Die Note ungerundet und ungekappt (mit Halal-Extra und VL). Danach ordnet die Liste im Depot-Vergleich Deutschland. */
  noteExakt: number;
};
export type NichtBewertet = { anbieter: RohAnbieter; grund: "noch nicht geprüft" | "Anfrage läuft" | typeof NOCH_KEINE_BEWERTUNG; fehlt: string[] };
export type Abgeraten = { anbieter: RohAnbieter; grund: string };
export type Rangliste = { gerankt: Bewertet[]; nichtBewertet: NichtBewertet[]; abgeraten: Abgeraten[] };

export type RangOptionen = {
  /** Hausschlüssel (sonst id) mit laufender Anfrage, aus `src/data/anfragenOffen.ts`. */
  offeneAnfragen?: ReadonlySet<string>;
  /** Höchstpunkte der Finanzkriterien. Standard je Kategorie aus den Datendateien. */
  finanzMax?: Record<string, number>;
  /**
   * DACH1 (23.11.2026): Wie viele Anlagen je Halal-Zeile im Land zählen. Österreich und Schweiz zählen nur Papiere, die
   * dort zum Vertrieb zugelassen sind (Länderlisten in `src/data/land/`). Standard `ANTEIL_N` (Deutschland, 12, 3, 7).
   * Eine Zeile mit 0 fällt weg.
   */
  anteilN?: Record<string, number>;
  /** Benennt die Liste (ETF-Sparplan rechnet als Depot). Seit 07.12.2026 ohne Wirkung auf die Reihenfolge (Regel 20). */
  liste?: RangListe;
  /**
   * Rechnet den Depot-Kern von vor Release 2 (Regel 12 und 21: ein Halal-ETF zählt 2, Kosten nur Gebühren, Gleichstand nach Halal-Teil) statt der Methodik
   * Dezember 2026 (Regel 22). Nur die Tests des Kerns setzen das; kein Vergleich auf der Seite tut es.
   */
  alterKern?: boolean;
  /**
   * Österreich (Elias, 08.12.2026, SEO117-02: Österreich rechnet nach der Methodik Dezember wie Deutschland): Depot und ETF-Sparplan nach Regel 22, Edelmetalle nach Regel 24.
   * Seit LG3e (22.12.2026, Regel 25) gilt `land` auch für die Schweiz ("ch") und rechnet dort ebenso, mit der Methodik der Länderlisten.
   */
  land?: "at" | "ch";
  /**
   * Regel 25 (Länderlisten, nur mit `land`): Hat der Anbieter einen aktiven Partnerlink im Land? Nur der Gleichstand bei gleicher angezeigter Note liest das, nie eine Note.
   * Die Funktion liefert `aktiverLandPartner` aus `src/data/land/partnerAktiv.ts`; dieses Modul bleibt frei von Linkdaten (Regel 20, `rangfolge.test.ts`: Reinheit).
   */
  partnerAktiv?: (a: RohAnbieter) => boolean;
  /**
   * LG3e (Elias 22.12.2026): Bewertungsreife der Länderlisten, `src/lib/bewertungsreife.ts`. Fehlt ein großer Punkt oder ist zu viel offen, steht der Anbieter
   * unter `nichtBewertet` mit „Noch keine endgültige Bewertung“ statt mit einer Note; offene Kleinigkeiten fallen aus Punkten und Höchstwert.
   */
  reife?: boolean;
};

/** Faktor auf den Halal-Teil, wenn Zinsen ab Start laufen und erst abgeschaltet werden müssen. */
export const FAKTOR_ABSCHALTBAR = 0.5;

/**
 * Faktor auf den Halal-Teil, wenn ein Depot Neukunden automatisch einen Kredit einräumt und Zinsen nur
 * bei Nutzung anfallen (flatex, flex-Kredit). Elias, 12.10.2026: Der Kredit zählt ins Zins-Kriterium,
 * "du musst halt ehrlich gucken". Elias, 28.09.2026 zum Dispo: "es macht es nicht haram wie zinsen, aber
 * natürlich werten" (kein Urteil eines Gelehrten). Deshalb ein Abzug und kein Tor. Erst ein Viertel (wie ein Dispo auf "gelb"), das ergab Platz 8. Elias am selben Abend:
 * "Platz 8 ist schon echt weit unten", er dachte an Platz 5. Platz 5 gibt es rechnerisch nicht (mit
 * Link steht flatex bei 4,5 Sternen auf 4, bei 4 Sternen auf 6). Ein Zehntel Abzug ergibt Platz 4.
 * Seit 07.11.2026 kein Abzug mehr: "fair ranken heißt ohne Abzug ... das ist ja easy abstellbar"
 * (raw/2026-11-07-elias-cv19f-rangfolge-traders-place-flatex-smartbroker.md im Vault, Ja in CV20F). Platz 1
 * blieb bis 15.11.2026 einem Eintrag ohne Abstellen vorbehalten; seither nur noch im Edelmetall-Vergleich
 * (Regel 6, `KREDIT_NIE_PLATZ_EINS`), dazu `nummerEins` und `siegerDerSeite` in `src/lib/vergleichAssistent.ts`.
 * Seit 24.11.2026 wieder ein Zehntel Abzug (Regel 12, Elias VG4-03: „Dispo von Anfang an … ist auch ein relativ großer Minuspunkt“, VG5-01:
 * „Flatex würde ich das mit dem Dispo 10 Prozent nur runternehmen, dass er ungefähr auf 3 bis 4 kommt“).
 */
export const FAKTOR_KREDIT = 0.9;

/**
 * Faktor auf den Halal-Teil im Geschäftskonto, wenn der Anbieter zum Guthabenzins nichts Ausdrückliches schreibt (`zinsfreiAbStart`
 * "unbekannt"). 1: Der Eintrag wird wie ein zinsfreier gerechnet und steht nur durch die Stufe hinter den belegten (Regel 9). Bei
 * "schlecht" (der Anbieter zahlt Zinsen) ist der Faktor 0.
 */
export const FAKTOR_ZINS_OFFEN = 1;

/**
 * Faktor auf den Halal-Teil im Girokonto, wenn der Dispo ab Start eingeräumt wird, sich aber abschalten lässt
 * (`keinDispoAbStart` "teils"). Vorbild `FAKTOR_KREDIT`. Elias, 13.10.2026: eine abschaltbare Ausnahme soll
 * "hoch ranken mit ehrlichem Hinweis", 28.09.2026: ein Dispo "macht es nicht haram wie Zinsen, aber natürlich
 * werten". Bisher zählte "teils" nur halb (ein Viertel Abzug vom Halal-Teil, ein ganzer Stern). Nie Nummer 1,
 * wie flatex. Seit 07.11.2026 kein Abzug mehr, dieselbe Regel wie beim Kredit: Abstellbares zählt nicht gegen
 * die Note (CV20F), Platz 1 bleibt ihm verwehrt (Regel 6). Seit 24.11.2026 wieder ein Zehntel Abzug wie beim Kredit (Regel 12: dieselben
 * Kriterien für alle Vergleiche).
 */
export const FAKTOR_DISPO = 0.9;

/** Halal-Grundlagen je Kategorie. Steht hier "schlecht", wird der Eintrag gerankt, aber nie Nummer 1. */
export const BASIS: Record<"depot" | "girokonto" | "krypto" | "geschaeftskonto", string[]> = {
  depot: [],
  girokonto: ["keinDispoAbStart", "karteOhneKredit"],
  krypto: ["zinsfreiesModell"],
  // VG2 (23.11.2026): dieselben Merkmale wie beim Girokonto, Vorbild Finanzfluss /vergleich/geschaeftskonto/.
  geschaeftskonto: ["keinDispoAbStart", "karteOhneKredit"],
};

/** Wie viele Anlagen je Zeile im Halal-Anlagen-Vergleich stehen (12, 3, 7). Gewichtet zählen sie nach `HALAL_GEWICHT`. */
export const ANTEIL_N: Record<string, number> = { halalEtfsFonds: 12, halalSukuk: 3, halalEdelmetalle: 7 };

/** Regel 12: Punkte je belegt kaufbarer Anlage einer Zeile. Ein Halal-ETF oder Fonds zählt doppelt (Elias, VG4-03). */
export const HALAL_GEWICHT: Record<string, number> = { halalEtfsFonds: 2, halalSukuk: 1, halalEdelmetalle: 1 };

/** Regel 12: Der Royal Mint Gold-ETC (HANetf, `ROYAL_MINT`) zählt wie ein Halal-ETF (Elias, VG4-03: „so viel wie ein richtiger ETF“). */
export const GEWICHT_ROYAL_MINT = 2;

/** Zeilen des Edelmetall-Teils: nur die Gold- und Silber-ETCs. */
const NUR_METALLE: Record<string, number> = { halalEdelmetalle: ANTEIL_N.halalEdelmetalle };

/** Royal Mint Gold-ETC beim Haus oder Finanzfluss-Produkt belegt kaufbar (`ROYAL_MINT_HAEUSER`, wie `belegt` in `edelmetallVergleich.ts`). */
export const royalMintBelegt = (a: RohAnbieter): boolean =>
  [a.haus, a.finanzfluss?.produkt].some((k) => typeof k === "string" && ROYAL_MINT_HAEUSER.includes(k));

const STANDARD_FINANZ_MAX: Partial<Record<RangKategorie, Record<string, number>>> = {
  depot: DEPOT_FINANZ_MAX,
  girokonto: GIRO_FINANZ_MAX,
  krypto: KRYPTO_FINANZ_MAX,
  edelmetall: EDELMETALL_FINANZ_MAX,
  geschaeftskonto: GESCHAEFT_FINANZ_MAX,
};

const TOR = "zinsfreiAbStart";

/** Sterne auf der Seite: angezeigte Note auf halbe Sterne gerundet (Definition in `anzeigeNote.ts`, dort liest sie auch die Sterne-Zeichnung). */
export { sterne };

/**
 * Vergleiche, in denen ein Kredit ab Start (`kreditAbStart` "teils") Platz 1 weiter ausschließt (Regel 6). Im Depot
 * nicht mehr seit 15.11.2026 (Elias, RN3-07: flatex „als einzige Nummer 1“).
 */
export const KREDIT_NIE_PLATZ_EINS: ReadonlySet<RangKategorie> = new Set<RangKategorie>(["edelmetall"]);

/**
 * Vergleiche, in denen die angezeigte Note (eine Stelle, abgerundet) vor der genauen Note entscheidet, damit Zahl und Sterne in der Reihe nie
 * steigen (Regel 7). Seit 07.12.2026 liest sie keinen Link mehr (Regel 20); vorher hieß das `LINK_VORRANG`.
 */
export const ANZEIGE_REIHENFOLGE: ReadonlySet<RangKategorie> = new Set<RangKategorie>(["depot", "girokonto", "krypto"]);

/** Regel 9: 0 belegt zinsfrei, 1 offen, 2 belegt mit Zins. */
export const geschaeftStufe = (a: RohAnbieter): number => (a.werte[TOR] === "gut" ? 0 : a.werte[TOR] === "schlecht" ? 2 : 1);

/**
 * Regel 10 (Elias, 23.11.2026, VG2-04, wörtlich: „Ich will jeden einzelnen Anbieter ranken. Und wenn dann einer sich rausstellt … der zahlt
 * Zinsen … Dann kommt der hinten auf die Liste … handle nicht immer mit deinen eigenen Gedanken, sondern bleib offen.“): Depot und Girokonto
 * zeigen jeden Anbieter und ordnen wie das Geschäftskonto in drei Stufen, ein Link-Vorrang innerhalb der Stufe gilt seit 07.12.2026 nicht mehr (Regel 20).
 * Stufe 0: Zins belegt aus oder abschaltbar ("gut", "teils"). Stufe 1: offen, der Anbieter belegt dazu nichts (kein Urteil, kein Abzug).
 * Stufe 2: der Anbieter zahlt Zinsen, die sich nicht abschalten lassen ("schlecht"), er steht ganz hinten, bekommt aber einen Platz.
 */
export const STUFEN_ALLE_REIN: ReadonlySet<RangKategorie> = new Set<RangKategorie>(["depot", "girokonto"]);

/** Stufe nach Regel 9 (Geschäftskonto) und Regel 10 (Depot, Girokonto). */
export const stufe = (kategorie: RangKategorie, a: RohAnbieter): number =>
  kategorie === "geschaeftskonto"
    ? geschaeftStufe(a)
    : a.werte[TOR] === "gut" || a.werte[TOR] === "teils"
      ? 0
      : a.werte[TOR] === "schlecht"
        ? 2
        : 1;

type MitNote = { note: number; anbieter: RohAnbieter };

/**
 * Regel 7 und 20 als Vergleich: Stufe (Depot, Girokonto, Geschäftskonto), dann angezeigte Note absteigend. Ein Partnerlink kommt hier nicht vor
 * (Regel 20, Elias 07.12.2026). 0 heißt, die genaue Note entscheidet. Liste, Kasten und geführter Vergleich nutzen dieselbe Funktion.
 */
export const vorrang = (kategorie: RangKategorie, p: MitNote, q: MitNote): number =>
  kategorie === "geschaeftskonto"
    ? anzeigeNote(q.note) - anzeigeNote(p.note)
    : ANZEIGE_REIHENFOLGE.has(kategorie)
    ? (STUFEN_ALLE_REIN.has(kategorie) ? stufe(kategorie, p.anbieter) - stufe(kategorie, q.anbieter) : 0) ||
      anzeigeNote(q.note) - anzeigeNote(p.note)
    : kategorie === "edelmetall"
      ? royalMintKaufbar(q.anbieter) - royalMintKaufbar(p.anbieter)
      : 0;

/**
 * Edelmetall: Depots, bei denen der Royal Mint Gold-ETC belegt kaufbar ist, stehen vor allen anderen, danach
 * entscheidet die Note (Elias, 04.11.2026: „Depots, wo man den Gold kaufen kann, sollten definitiv nach vorne
 * rücken“, raw/2026-11-04-elias-seo50-depots-mit-royal-mint-nach-vorne-sparplan.md im Vault).
 */
const royalMintKaufbar = (a: RohAnbieter): number => Number(String(a.werte.royalMint ?? "").startsWith("ja"));

/**
 * Kleinigkeiten, die nur bei sonst gleichem Stand entscheiden (Elias, 14.10.2026: "alles einbeziehen, aber nur
 * mini minimal", nie "nur weil der eine eine Plastikkarte hat"). Mittel aus App-Bewertung (iOS und Android),
 * kostenlosen Geldautomaten (10.000 und mehr gelten als voll) und Support-Wegen (drei Wege gelten als voll).
 * Es zählt nur, was belegt ist; ohne jede Angabe 0. Steht in `gleichauf` hinter Note, Kosten und Halal-Teil.
 */
export const feinwert = (a: RohAnbieter): number => {
  const zahl = (w: RohWert | undefined) => (typeof w === "string" ? Number(w.match(/\d+(?:[.,]\d+)?/)?.[0].replace(/\./g, "").replace(",", ".")) : NaN);
  const teile: number[] = [];
  const apps = [a.werte.appIos, a.werte.appAndroid]
    .map((w) => (typeof w === "string" ? Number(w.match(/^\s*(\d+(?:,\d+)?)\s*\/\s*5/)?.[1]?.replace(",", ".")) : NaN))
    .filter((x) => Number.isFinite(x));
  if (apps.length > 0) teile.push(apps.reduce((s, x) => s + x, 0) / apps.length / 5);
  const automaten = zahl(a.werte.geldautomaten);
  if (Number.isFinite(automaten)) teile.push(Math.min(1, automaten / 10000));
  const dienst = a.werte.kundenservice;
  if (typeof dienst === "string" && dienst.trim()) teile.push(Math.min(1, dienst.split(",").filter((x) => x.trim()).length / 3));
  // Drei Stellen: Auf zwei Stellen gerundet fiel ein Zehntel Unterschied in der App-Bewertung weg (16.10.2026).
  return teile.length === 0 ? 0 : Math.round((teile.reduce((s, x) => s + x, 0) / teile.length) * 1000) / 1000;
};

export const AMPEL_GEWICHTE: Record<"girokonto" | "krypto" | "geschaeftskonto", Array<[string, number]>> = {
  girokonto: [
    ["keinDispoAbStart", 0.5],
    ["karteOhneKredit", 0.5],
  ],
  geschaeftskonto: [
    ["keinDispoAbStart", 0.5],
    ["karteOhneKredit", 0.5],
  ],
  krypto: [
    ["echteCoins", 0.4],
    ["eigeneWallet", 0.3],
    ["zinsfreiesModell", 0.3],
  ],
};

/** Steuer: Preis, ab dem es keine Preispunkte mehr gibt. */
export const PREIS_MAX_STEUER = 60;

type Urteil =
  | { art: "abgeraten"; grund: string }
  | { art: "offen"; fehlt: string[] }
  | {
      art: "bewertet";
      halal: number;
      kosten: number | null;
      note: number;
      uneingeschraenkt: boolean;
      kredit?: boolean;
      halalVorKredit?: number;
      /** Regel 22: ungerundete Note ohne Halal-Extra, nur im Depot-Vergleich Deutschland gesetzt. */
      noteExakt?: number;
      vl?: number;
    };

const runde = (x: number) => Math.round(x * 100) / 100;
const begrenze = (x: number) => Math.min(5, Math.max(0, x));

/** Ampel: gut 1, teils 0,5, schlecht 0. null, "unbekannt" und alles andere fehlt. */
const ampel = (w: RohWert | undefined): number | null =>
  w === "gut" ? 1 : w === "teils" ? 0.5 : w === "schlecht" ? 0 : null;

const jaNein = (w: RohWert | undefined): number | null => (typeof w === "boolean" ? (w ? 1 : 0) : null);

/** Steuer-Texte: beginnt mit "ja" 1, mit "nur in der Fassung" 0,5, "nein" 0. Alles andere fehlt. */
const fassung = (w: RohWert | undefined): number | null => {
  if (typeof w !== "string") return null;
  const t = w.trim().toLowerCase();
  if (/^ja\b/.test(t)) return 1;
  if (t.startsWith("nur in der fassung")) return 0.5;
  if (/^nein\b/.test(t)) return 0;
  return null;
};

/** Liest Werte, merkt sich fehlende Schlüssel und summiert gewichtet. */
const sammler = () => {
  const fehlt: string[] = [];
  const lies = (key: string, wert: number | null) => {
    if (wert === null) fehlt.push(key);
    return wert ?? 0;
  };
  return { fehlt, lies };
};

const halbe = (halal: number, kosten: number) => 0.5 * halal + 0.5 * kosten;

const kostenAus = (a: RohAnbieter, finanzMax: Record<string, number>): number | null =>
  a.finanzPunkte && Object.keys(a.finanzPunkte).length > 0 ? finanzNote(a, finanzMax, []) : null;

/**
 * Regel 21, Methodik 2 (Elias, 07.12.2026, SEO115-14, wörtlich: „lass uns eine nehmen, die unseren Werten entspricht und sowas wie App oder so
 * komplett liegen lässt“, raw/2026-12-07-elias-seo115-14-methodik-nach-unseren-werten.md im Vault; Kriterien und Gründe vor dem Rechnen festgelegt in
 * data/seo/seo115/methodik-2.md im Vault). Depot, ETF-Sparplan und Edelmetall zählen bei den Kosten nur, was Geld kostet: Depotgebühr, Order- und
 * Sparplankosten (je fest und in Prozent), Steuerabführung und den Abzug für versteckte Gebühren (`abzug`). Die Punkte je Merkmal bleiben die der
 * Finanzfluss-Punktetabelle (`DEPOT_FINANZ_MAX`). App-Bewertung, Handelsplätze, Kundenservice, Sparraten und Intervalle zählen nicht, auch nicht bei
 * Gleichstand (`feinwert` gilt in diesen Listen nicht). Deutschland: 44 Punkte, Edelmetall 34.
 */
export const KOSTEN_MERKMALE_DEPOT: readonly string[] = ["depotgebuehr", "orderPauschal", "orderProzent", "etfSparplanPauschal", "etfSparplanProzent", "kapest"];

/** Höchstpunkte der Kosten nach Regel 21: nur die Merkmale aus `KOSTEN_MERKMALE_DEPOT`, die die Liste führt (Edelmetall ohne Sparplan, Schweiz ohne Steuer). */
export const nurKosten = (finanzMax: Record<string, number>): Record<string, number> =>
  Object.fromEntries(Object.entries(finanzMax).filter(([k]) => KOSTEN_MERKMALE_DEPOT.includes(k)));

/** Mindestgebühr aus dem Kostenwortlaut des Anbieters („min. 9,90€“, „mindestens 19 €“, „min. 5$“), die erste Angabe zählt. Sonst null. */
export const mindestGebuehr = (w: RohWert | undefined): number | null => {
  const m = typeof w === "string" ? w.match(/(?:\bmin\.|\bmindestens)\s*(\d+(?:[.,]\d+)?)\s*(?:€|\$|EUR\b|USD\b)/i) : null;
  return m ? Number(m[1].replace(",", ".")) : null;
};

/** Stufen der festen Gebühr wie in `depot_punkte` von bauen.py: Order 0 € 6, bis 1 € 4, bis 5 € 2; Sparplan 0 € 4, bis 1 € 8/3, bis 2 € 4/3. */
const stufeOrder = (euro: number) => (euro === 0 ? 6 : euro <= 1 ? 4 : euro <= 5 ? 2 : 0);
const stufeSparplan = (euro: number) => (euro === 0 ? 4 : euro <= 1 ? 8 / 3 : euro <= 2 ? 4 / 3 : 0);

/**
 * Regel 21, kleine Orders (Elias: Orderkosten auch bei kleinen Beträgen): Eine Mindestgebühr zählt wie eine feste Gebühr, bei Order und Sparplan.
 * „0,25 %, mindestens 9,90 €“ kostet bei einer kleinen Order 9,90 € und bekommt die Punkte einer festen Gebühr von 9,90 €. Senkt nur, hebt nie.
 * Zuschläge für kleine Orders („1 € unter 500 €“) stehen als belegte Punkte in `PUNKTE_KORREKTUREN` (Daten, nicht Regel).
 */
export const kostenPunkteDepot = (a: RohAnbieter): RohAnbieter["finanzPunkte"] => {
  const p = a.finanzPunkte;
  if (!p) return p;
  const order = mindestGebuehr(a.werte.orderkosten);
  const sparplan = mindestGebuehr(a.werte.etfSparplanKosten);
  return {
    ...p,
    ...(order !== null && typeof p.orderPauschal === "number" ? { orderPauschal: Math.min(p.orderPauschal, stufeOrder(order)) } : {}),
    ...(sparplan !== null && typeof p.etfSparplanPauschal === "number"
      ? { etfSparplanPauschal: Math.min(p.etfSparplanPauschal, stufeSparplan(sparplan)) }
      : {}),
  };
};

/** Kosten-Teil von Depot, ETF-Sparplan und Edelmetall nach Regel 21, 0 bis 5. */
export const depotKosten = (a: RohAnbieter, finanzMax: Record<string, number>): number | null =>
  kostenAus({ ...a, finanzPunkte: kostenPunkteDepot(a) }, nurKosten(finanzMax));

/**
 * Regel 24 (Elias SEO117-05, 08.12.2026: tradegate.direct steht im Gold-Vergleich zu weit oben, „Irgendwelche Kriterien ziehst du da nicht ein“): Der Kosten-Teil im
 * Edelmetall-Vergleich zählt die Kosten eines Kaufs (Depotgebühr, Order, Steuer, Abzug für versteckte Gebühren, Punkte wie `depotKosten`) und dazu dieselben
 * Zusatzkriterien wie der Depot-Vergleich: Handelsplätze (Gewicht 3), Kundenservice-Wege (5) und Sitz (1), jeweils nur mit Beleg von der Seite des Anbieters
 * (`ANBIETER_BELEGE`), sonst 0 Punkte. Die App-Bewertung zählt wie im Depot nicht. Liefert null, wenn der Anbieter keine Kosten-Punkte hat.
 */
export type EdelmetallKosten = {
  /** Punkte der Kostenmerkmale (ohne Abzug) und ihre Höchstpunkte. */
  kosten: { punkte: number; max: number };
  abzug: number;
  zusatz: ReturnType<typeof zusatzZeilen>;
  teil: number;
};
export const edelmetallKosten = (a: RohAnbieter, finanzMax: Record<string, number>, land?: LandOptionen): EdelmetallKosten | null => {
  if (!a.finanzPunkte || Object.keys(a.finanzPunkte).length === 0) return null;
  const kp = kostenPunkteDepot(a) ?? {};
  let punkte = 0;
  let max = 0;
  const schluessel = land?.belegId ?? a.id;
  const zeigt = DEPOT_ZUSATZ[schluessel];
  // Regel 25 (Länderlisten): Die Steuerabführung zählt halb, feste Orderkosten bis 6 € mindestens 3 von 6 Punkten (Order der Bank in `DEPOT_ZUSATZ`, kleine Orders zuerst wie im Depot).
  const orderEuro = typeof zeigt?.orderKlein === "number" ? zeigt.orderKlein : typeof zeigt?.order === "number" ? zeigt.order : null;
  for (const [k, m] of Object.entries(nurKosten(finanzMax))) {
    if (land?.laender && k === "kapest") {
      const f = LAENDER_METHODIK.kapestGewicht / m;
      punkte += (kp[k] ?? 0) * f;
      max += m * f;
      continue;
    }
    const bis6 = land?.laender && k === "orderPauschal" && orderEuro !== null && orderEuro <= 6 + 1e-9 ? LAENDER_METHODIK.orderBis6 : 0;
    punkte += Math.max(kp[k] ?? 0, bis6);
    max += m;
  }
  const abzug = Math.min(0, a.finanzPunkte.abzug ?? 0);
  const zusatz = zusatzZeilen(ANBIETER_BELEGE[schluessel], zeigt, land?.at);
  const gesamt = max + zusatz.max;
  const teil = gesamt === 0 ? 0 : 5 * Math.min(1, Math.max(0, (punkte + abzug + zusatz.punkte) / gesamt));
  return { kosten: { punkte, max }, abzug, zusatz, teil };
};

/**
 * "x von N", "mind. x von N" und "x von N bestätigt": x ist die Zahl der belegten Treffer. Alles andere ist kein Beleg.
 * „bestätigt“ schreiben die Länderlisten statt „mind.“ (DACH1, Regelbuch Nie: keine „mindestens“-Angaben auf der Seite).
 */
const ANLAGEN_ZEILE = /^\s*(?:mind\.\s+)?(\d+)\s+von\s+(\d+)(?:\s+bestätigt)?\s*$/;

/** Belegte, gewichtete Punkte einer Halal-Anlagen-Zeile. Fehlt der Beleg oder passt N nicht, zählt die Zeile 0. */
const anlagenPunkte = (a: RohAnbieter, key: string, n: number): number => {
  const w = a.werte[key];
  const m = typeof w === "string" ? w.match(ANLAGEN_ZEILE) : null;
  const punkte = a.halalAnlagenPunkte?.[key];
  const belegt = m !== null && Number(m[2]) === n && Number(m[1]) <= n && typeof punkte === "number" && punkte >= 0 && punkte <= n;
  return belegt ? punkte : 0;
};

/**
 * Regel 12: gewichtete Halal-Punkte eines Depots über die genannten Zeilen und die Höchstpunkte dazu. Der Royal Mint Gold-ETC zählt nur
 * in den deutschen Listen (`ANTEIL_N` und `NUR_METALLE`), denn die Länderlisten zählen nur dort zugelassene Papiere, und für ihn liegt dort
 * kein Beleg vor. Deutschland: 12 × 2 + 3 + 7 + 2 = 36 Höchstpunkte.
 */
export const halalPunkte = (
  a: RohAnbieter,
  zeilen: Record<string, number> = ANTEIL_N,
  mitRoyalMint = zeilen === ANTEIL_N || zeilen === NUR_METALLE,
  gewicht: Readonly<Record<string, number>> = HALAL_GEWICHT,
): { punkte: number; max: number } => {
  const rm = mitRoyalMint && "halalEdelmetalle" in zeilen;
  const max = Object.entries(zeilen).reduce((s, [key, n]) => s + n * (gewicht[key] ?? 1), 0) + (rm ? GEWICHT_ROYAL_MINT : 0);
  const punkte =
    Object.entries(zeilen).reduce((s, [key, n]) => s + anlagenPunkte(a, key, n) * (gewicht[key] ?? 1), 0) +
    (rm && royalMintBelegt(a) ? GEWICHT_ROYAL_MINT : 0);
  return { punkte, max };
};

/**
 * Halal-Teil eines Depots über die genannten Zeilen der Halal-Anlagen, 0 bis 5: Anteil der belegten, gewichteten Anlagen
 * (`halalPunkte`, Regel 12), mal Zins-Tor, mal Abzug für den Kredit. Der Vergleich zählt alle 22 und Royal Mint, der
 * Edelmetall-Vergleich nur Gold, Silber und Royal Mint, der geführte Test die Zeilen, die der Besucher kaufen will (`werteAus`).
 */
export const depotHalal = (
  a: RohAnbieter,
  zeilen: Record<string, number> = ANTEIL_N,
  offenZaehlt = false,
  mitRoyalMint = zeilen === ANTEIL_N || zeilen === NUR_METALLE,
  gewicht: Readonly<Record<string, number>> = HALAL_GEWICHT,
): { halal: number; halalVorKredit: number; kredit: boolean } => {
  const tuer = a.werte[TOR];
  const { punkte, max } = halalPunkte(a, zeilen, mitRoyalMint, gewicht);
  const anteil = max > 0 ? punkte / max : 0;
  // Regel 10: Im Depot-Vergleich rechnet ein Depot, zu dessen Zins der Anbieter nichts belegt (offen), wie ein zinsfreies; die Stufe stellt es
  // hinter die belegten. Ein belegt verzinstes ("schlecht") rechnet mit 0.
  const faktor = tuer === "gut" ? 1 : tuer === "teils" ? FAKTOR_ABSCHALTBAR : offenZaehlt && tuer !== "schlecht" ? FAKTOR_ZINS_OFFEN : 0;
  const kredit = a.werte.kreditAbStart === "teils";
  const halalVorKredit = 5 * anteil * faktor;
  return { halal: halalVorKredit * (kredit ? FAKTOR_KREDIT : 1), halalVorKredit, kredit };
};

/** Depot zählt alle 22 Halal-Anlagen, Edelmetall nur die Zeile der Gold- und Silber-ETCs. */
const depotUrteil = (
  a: RohAnbieter,
  finanzMax: Record<string, number>,
  kategorie: RangKategorie,
  zeilen: Record<string, number> = ANTEIL_N,
  neueMethodik = false,
  liveKern = false,
  land?: LandOptionen,
): Urteil => {
  const tuer = a.werte[TOR];
  // Regel 10: Im Depot-Vergleich steht auch ein Depot mit belegtem Zins auf der Liste (Stufe 2, ganz hinten).
  const alleRein = kategorie === "depot";
  if (alleRein ? a.abgeraten && tuer !== "schlecht" : tuer === "schlecht" || a.abgeraten) return { art: "abgeraten", grund: "Zinsen nicht abschaltbar" };

  // Regel 22 (Methodik Dezember 2026): Depot-Vergleich Deutschland und ETF-Sparplan rechnen nach Elias' Gewichten, siehe `src/lib/depotMethodik.ts`.
  if (neueMethodik) {
    const w = depotRechenweg(a, ANBIETER_BELEGE, land);
    return {
      art: "bewertet",
      halal: w.halal.teil,
      kosten: w.kosten.teil,
      note: w.note,
      uneingeschraenkt: tuer === "gut",
      kredit: w.kredit,
      halalVorKredit: w.halal.vorFaktor * w.halal.zinsFaktor,
      noteExakt: w.noteExakt,
      vl: w.vl,
    };
  }
  // Regel 21 (Methodik 2): nur Kostenmerkmale, kleine Orders mit Mindestgebühr.
  // Länderlisten (Regel 23) rechnen die Kosten wie live: alle Merkmale mit den Finanzfluss-Punkten, ohne Regel 21.
  const kosten = (liveKern ? kostenAus(a, finanzMax) : depotKosten(a, finanzMax)) ?? 0;
  const { halal, halalVorKredit, kredit } = depotHalal(a, zeilen, alleRein);
  const sperrt = kredit && KREDIT_NIE_PLATZ_EINS.has(kategorie);
  return { art: "bewertet", halal, kosten, note: halbe(halal, kosten), uneingeschraenkt: tuer === "gut" && !sperrt, kredit, halalVorKredit };
};

/**
 * Edelmetall, Halal-Teil seit 22.12.2026 (Regel 26): Er zählt allein die Gold- und Silber-ETCs und den Royal Mint Gold-ETC (`NUR_METALLE`,
 * Regel 12), in Deutschland und in den Länderlisten gleich. Seit 23.11.2026 (VG1) zählte er zur Hälfte die Metalle und zur Hälfte alle Halal-Anlagen
 * des Depots, ETFs und Sukuk. Damit zog flatex mit 12 von 12 ETFs und 3 von 3 Sukuk auf Platz 3, obwohl es bei den Metallen dieselben Anlagen hat wie die
 * anderen und bei den Kosten deutlich teurer ist. Kosten bleiben die Kosten eines Kaufs (`EDELMETALL_FINANZ_MAX`, Regel 24).
 */
const edelmetallUrteil = (
  a: RohAnbieter,
  finanzMax: Record<string, number>,
  anteilN: Record<string, number> = ANTEIL_N,
  liveKern = false,
  land?: LandOptionen,
): Urteil => {
  const metalle = anteilN === ANTEIL_N ? NUR_METALLE : { halalEdelmetalle: anteilN.halalEdelmetalle ?? 0 };
  const u = depotUrteil(a, finanzMax, "edelmetall", metalle, false, liveKern);
  if (u.art !== "bewertet") return u;
  // Regel 24: Der Kosten-Teil im Edelmetall-Vergleich Deutschland (und Österreich) zählt auch Handelsplätze, Kundenservice-Wege und Sitz mit Anbieter-Beleg wie im Depot.
  const kosten = liveKern ? (u.kosten ?? 0) : (edelmetallKosten(a, finanzMax, land)?.teil ?? 0);
  // Regel 25: In den Länderlisten zählt der Halal-Teil 60 %, die Kosten 40 %.
  const halalAnteil = land?.laender ? LAENDER_METHODIK.halalAnteil : 0.5;
  return {
    ...u,
    kosten,
    note: halalAnteil * u.halal + (1 - halalAnteil) * kosten,
  };
};

const zinsUrteil = (a: RohAnbieter, kategorie: "girokonto" | "krypto" | "geschaeftskonto", finanzMax: Record<string, number>): Urteil => {
  const tuer = a.werte[TOR];
  // Regel 9 und 10: Im Geschäftskonto und im Girokonto kommen auch offene und belegt verzinste Konten auf die Liste, die Stufe sortiert sie nach hinten.
  const alleRein = kategorie === "geschaeftskonto" || kategorie === "girokonto";
  if (alleRein ? a.abgeraten && tuer !== "schlecht" : tuer === "schlecht" || a.abgeraten) return { art: "abgeraten", grund: "Zinsen nicht abschaltbar" };

  const { fehlt, lies } = sammler();
  if (kategorie === "geschaeftskonto") return geschaeftUrteil(a, finanzMax);
  // Geschäftskonto: Ein fehlender Zins-Wert (null) heißt „nicht erfasst“, der Tarif fällt aus der Anzeige. Nur „unbekannt“ ist ein gesetzter Wert.
  if (!alleRein && tuer !== "gut" && tuer !== "teils") fehlt.push(TOR);

  // Dispo "teils" im Girokonto: voller Punkt für das Merkmal, dafür ein Zehntel Abzug auf den ganzen Halal-Teil.
  const dispoAbschaltbar = kategorie === "girokonto" && a.werte.keinDispoAbStart === "teils";
  let anteil = 0;
  for (const [key, gewicht] of AMPEL_GEWICHTE[kategorie]) {
    // Geschäftskonto und Girokonto: Was der Anbieter nicht ausdrücklich belegt ("unbekannt"), zählt 0 Punkte, nie geschätzt (wie im Depot).
    // Im Girokonto gilt ein fehlender Wert (null) ebenso als offen, im Geschäftskonto fällt der Tarif dann aus der Anzeige.
    const w = a.werte[key];
    const offen = w === "unbekannt" || (kategorie === "girokonto" && (w === null || w === undefined));
    const punkt = alleRein && offen ? 0 : ampel(w);
    anteil += gewicht * lies(key, key === "keinDispoAbStart" && dispoAbschaltbar ? 1 : punkt);
  }
  const kosten = kostenAus(a, finanzMax);
  if (kosten === null) fehlt.push("finanzPunkte");
  if (fehlt.length > 0) return { art: "offen", fehlt };

  const zinsFaktor = tuer === "teils" ? FAKTOR_ABSCHALTBAR : alleRein && tuer === "schlecht" ? 0 : alleRein && tuer !== "gut" ? FAKTOR_ZINS_OFFEN : 1;
  const halalVorDispo = 5 * anteil * zinsFaktor;
  const halal = halalVorDispo * (dispoAbschaltbar ? FAKTOR_DISPO : 1);
  const basisRot = BASIS[kategorie].some((k) => a.werte[k] === "schlecht");
  return {
    art: "bewertet",
    halal,
    kosten: kosten!,
    note: halbe(halal, kosten!),
    uneingeschraenkt: tuer === "gut" && !basisRot && !dispoAbschaltbar,
    halalVorKredit: halalVorDispo,
  };
};

/**
 * Regel 25 (DR32, 21.12.2026; Elias DR29-02 „Lass einfach nach den gleichen Kriterien bewerten wie er“, DR30-01, DR30-02 „Nummer eins mindestens 4,5“,
 * raw/2026-12-21-elias-dr29-02-vivid-n26-rangfolge-wie-finanzfluss.md und raw/2026-12-21-elias-dr30-02-nummer-eins-mindestens-4-5.md im Vault): Das
 * Geschäftskonto rechnet die Note wie Finanzfluss, Punkte ÷ 238 × 5 + 0,5 − Monatspreis ÷ 1000 (seit DR35 Kontoführung 60, Unterkonten 33), ohne Tagesgeld und Kreditkarte. Abzüge:
 * Dispo auf Antrag, nur Kreditkarte je 0,25, Zinsen auf das Guthaben 1,5. „Zins offen“ zieht seit DR34 nichts ab, für alle Tarife gleich (Elias DR33-04 zu FYRST;
 * ein Abzug nur für einen Anbieter wäre nicht objektiv, Elias DR34-01). Die Zelle zeigt weiter „Offen“. Die Liste ordnet nur nach der Note, ohne Stufen (Regel 9 aufgehoben).
 * Platz 1 weiter nur ohne Einschränkung (Regel 6).
 */
export const geschaeftAbzuege = (a: RohAnbieter): Array<{ grund: string; abzug: number }> => [
  ...(a.werte[TOR] === "schlecht" ? [{ grund: "Zinsen auf das Guthaben", abzug: GESCHAEFT_ABZUG.verzinst }] : []),
  ...(a.werte.keinDispoAbStart === "teils" ? [{ grund: "Dispo auf Antrag", abzug: GESCHAEFT_ABZUG.dispoAufAntrag }] : []),
  ...(a.werte.karteOhneKredit === "schlecht" ? [{ grund: "nur Kreditkarte", abzug: GESCHAEFT_ABZUG.nurKreditkarte }] : []),
];
const geschaeftUrteil = (a: RohAnbieter, finanzMax: Record<string, number>): Urteil => {
  const tuer = a.werte[TOR];
  if (a.abgeraten && tuer !== "schlecht") return { art: "abgeraten", grund: "Zinsen nicht abschaltbar" };
  if (tuer === null || tuer === undefined || !a.finanzPunkte) return { art: "offen", fehlt: [TOR] };
  const punkte = Object.keys(finanzMax).reduce((s, k) => s + (a.finanzPunkte?.[k] ?? 0), 0);
  const kosten = kostenAus(a, finanzMax) ?? 0;
  const abzug = geschaeftAbzuege(a).reduce((s, x) => s + x.abzug, 0);
  const note = Math.max(0, (punkte / GESCHAEFT_TEILER) * 5 + 0.5 - (a.monatspreis ?? 0) / 1000 - abzug);
  const basisRot = BASIS.geschaeftskonto.some((k) => a.werte[k] === "schlecht");
  return { art: "bewertet", halal: 5 - abzug, kosten, note, uneingeschraenkt: tuer === "gut" && !basisRot && a.werte.keinDispoAbStart !== "teils", halalVorKredit: 5 };
};

const steuerUrteil = (a: RohAnbieter): Urteil => {
  if (fassung(a.werte.kapital) === 0) return { art: "abgeraten", grund: "kann keine Anlage KAP" };
  // Das Tor Anlage KAP bleibt: ohne Beleg dafür gibt es keinen Platz.
  if (fassung(a.werte.kapital) !== 1) return { art: "offen", fehlt: ["kapital"] };
  // Wie beim Depot: Was nicht belegt ist, zählt 0 Punkte und nie geschätzt. Jedes Programm mit
  // belegter Anlage KAP bekommt eine Note, die Zelle zeigt dann einen Strich.
  const belegt = (wert: number | null) => wert ?? 0;
  const plattform = a.werte.plattform;
  const leistung =
    5 *
    (0.35 * belegt(jaNein(a.werte.belegabruf)) +
      0.25 * belegt(fassung(a.werte.vermietung)) +
      0.25 * belegt(fassung(a.werte.selbststaendige)) +
      0.15 * belegt(typeof plattform === "string" && plattform.trim() ? (/nur Windows/i.test(plattform) ? 0 : 1) : null));
  const p = a.preisEinzel;
  const preis = belegt(typeof p === "number" && Number.isFinite(p) && p >= 0 ? begrenze(5 * (1 - p / PREIS_MAX_STEUER)) : null);
  return { art: "bewertet", halal: leistung, kosten: preis, note: halbe(leistung, preis), uneingeschraenkt: true };
};

const screenerUrteil = (a: RohAnbieter): Urteil => {
  const { fehlt, lies } = sammler();
  const transparenz = (5 * ["gremium", "begruendung", "reinigung"].reduce((s, k) => s + lies(k, ampel(a.werte[k])), 0)) / 3;
  const extras = ["etfs", "depot", "zakat"].reduce((s, k) => s + lies(k, jaNein(a.werte[k])), 0) / 3;
  const frei = a.werte.kostenlos;
  const reicht = lies("kostenlos", typeof frei === "string" && frei.trim() ? (kostenlosReicht(a) ? 1 : 0) : null);
  if (fehlt.length > 0) return { art: "offen", fehlt };
  const nutzen = 5 * (0.5 * reicht + 0.5 * extras);
  return { art: "bewertet", halal: transparenz, kosten: nutzen, note: halbe(transparenz, nutzen), uneingeschraenkt: true };
};

const urteil = (
  a: RohAnbieter,
  kategorie: RangKategorie,
  finanzMax: Record<string, number>,
  anteilN: Record<string, number> = ANTEIL_N,
  neueMethodik = false,
  liveKern = false,
  land?: LandOptionen,
): Urteil => {
  switch (kategorie) {
    case "steuer":
      return steuerUrteil(a);
    case "screener":
      return screenerUrteil(a);
    case "edelmetall":
      return edelmetallUrteil(a, finanzMax, anteilN, liveKern, land);
    case "depot":
      return depotUrteil(a, finanzMax, kategorie, anteilN, neueMethodik, liveKern, land);
    default:
      return zinsUrteil(a, kategorie, finanzMax);
  }
};

/**
 * Welche Eingaben der Note bei diesem Angebot nicht belegt sind. Depot, Edelmetall und Steuer
 * zählen so etwas als 0 Punkte, Girokonto, Krypto und Screener vergeben dann keinen Platz. Leer
 * heißt: Jeder Wert, aus dem die Note entsteht, ist belegt. Darauf baut `src/lib/vollstaendig.ts`.
 */
export const unbelegteWerte = (a: RohAnbieter, kategorie: RangKategorie, opt: RangOptionen = {}): string[] => {
  const finanzMax = opt.finanzMax ?? STANDARD_FINANZ_MAX[kategorie] ?? {};
  const anteilN = opt.anteilN ? Object.fromEntries(Object.entries(opt.anteilN).filter(([, n]) => n > 0)) : ANTEIL_N;
  if (kategorie === "depot" || kategorie === "edelmetall") {
    const tuer = a.werte[TOR];
    // Edelmetall rechnet seit 22.12.2026 nur die Metalle im Halal-Teil (Regel 26, `edelmetallUrteil`). Eine ETF- oder Sukuk-Zeile des Depots
    // spielt dort keine Rolle: Gefordert sind nur die Metalle.
    const zeilen = kategorie === "depot" ? anteilN : opt.anteilN ? { halalEdelmetalle: anteilN.halalEdelmetalle ?? 0 } : NUR_METALLE;
    return [
      ...(tuer === "gut" || tuer === "teils" || tuer === "schlecht" ? [] : [TOR]),
      ...Object.entries(zeilen)
        .filter(([key, n]) => {
          const w = a.werte[key];
          const m = typeof w === "string" ? w.match(ANLAGEN_ZEILE) : null;
          return !(m !== null && Number(m[2]) === n && typeof a.halalAnlagenPunkte?.[key] === "number");
        })
        .map(([key]) => key),
      ...(depotKosten(a, finanzMax) === null ? ["finanzPunkte"] : []),
    ];
  }
  if (kategorie === "steuer") {
    const plattform = a.werte.plattform;
    const p = a.preisEinzel;
    return [
      ...(["kapital", "vermietung", "selbststaendige"] as const).filter((k) => fassung(a.werte[k]) === null),
      ...(jaNein(a.werte.belegabruf) === null ? ["belegabruf"] : []),
      ...(typeof plattform === "string" && plattform.trim() ? [] : ["plattform"]),
      ...(typeof p === "number" && Number.isFinite(p) && p >= 0 ? [] : ["preisEinzel"]),
    ];
  }
  const u = urteil(a, kategorie, finanzMax, anteilN);
  return u.art === "offen" ? u.fehlt : [];
};

const nachName = (p: RohAnbieter, q: RohAnbieter) =>
  p.name.localeCompare(q.name, "de") || p.produkt.localeCompare(q.produkt, "de") || p.id.localeCompare(q.id, "de");

/** Belegt kaufbare Halal-ETFs und Fonds („11 von 12“ wird 11), sonst 0. */
export const halalEtfZahl = (a: RohAnbieter): number => {
  const m = String(a.werte.halalEtfsFonds ?? "").match(/^(\d+) von \d+/);
  return m ? Number(m[1]) : 0;
};

/** Regel 11: im Depot bei gleicher angezeigter Note zuerst Halal-Teil, dann Zahl der Halal-ETFs. */
export const depotGleichstand = (
  kategorie: RangKategorie,
  p: { halal: number; anbieter: RohAnbieter },
  q: { halal: number; anbieter: RohAnbieter },
): number =>
  kategorie !== "depot"
    ? 0
    : q.halal - p.halal || (p.halal > 0 ? halalEtfZahl(q.anbieter) - halalEtfZahl(p.anbieter) : 0);

export const rangfolge = (liste: readonly RohAnbieter[], kategorie: RangKategorie, opt: RangOptionen = {}): Rangliste => {
  const finanzMax = opt.finanzMax ?? STANDARD_FINANZ_MAX[kategorie] ?? {};
  const anteilN = opt.anteilN ? Object.fromEntries(Object.entries(opt.anteilN).filter(([, n]) => n > 0)) : ANTEIL_N;
  const bewertet: Array<Omit<Bewertet, "platz">> = [];
  const nichtBewertet: NichtBewertet[] = [];
  const abgeraten: Abgeraten[] = [];

  // Regel 22: Depot-Vergleich Deutschland und ETF-Sparplan (ohne eigene Zahl der Anlagen) rechnen nach der Methodik Dezember 2026.
  // Österreich (`opt.land`, Regel 23 aufgehoben) rechnet ebenso, mit den eigenen Papieren des Landes.
  // Regel 25 (LG3e, 22.12.2026): Die Schweiz rechnet seit dem wie Österreich mit der Methodik der Länderlisten (`opt.land` "ch").
  const nachGenauerNote = kategorie === "depot" && (!opt.anteilN || opt.land !== undefined) && !opt.alterKern;
  // Regel 23: Eine Liste mit eigener Zahl der Anlagen (`opt.anteilN`) ohne `opt.land` rechnet den alten Kern, ohne Regel 21 und 22 (nur noch in Tests des Kerns).
  const liveKern = Boolean(opt.anteilN) && opt.land === undefined && !opt.alterKern;
  const laender = opt.land !== undefined;
  for (const anbieter of liste) {
    // Die Schweiz führt keine Steuerabführung (`finanzMaxFuerLand` nimmt `kapest` heraus): Die Zeile fehlt dann auch in der Methodik der Länderlisten.
    const land: LandOptionen | undefined = opt.land
      ? { anteilN, belegId: belegIdFuerOesterreich(anbieter.id), at: opt.land === "at", laender: true, ohneKapest: !("kapest" in finanzMax) }
      : undefined;
    const reife = opt.reife ? bewertungsreife(anbieter, kategorie, finanzMax, Object.keys(anteilN)) : null;
    if (reife?.grau) {
      nichtBewertet.push({ anbieter, grund: NOCH_KEINE_BEWERTUNG, fehlt: reife.fehlt });
      continue;
    }
    const u = urteil(anbieter, kategorie, reife ? finanzMaxOhne(finanzMax, reife.ohne) : finanzMax, anteilN, nachGenauerNote, liveKern, land);
    if (u.art === "abgeraten") abgeraten.push({ anbieter, grund: u.grund });
    else if (u.art === "offen") {
      const angefragt = opt.offeneAnfragen?.has(anbieter.haus ?? anbieter.id) ?? false;
      nichtBewertet.push({ anbieter, grund: angefragt ? "Anfrage läuft" : "noch nicht geprüft", fehlt: u.fehlt });
    } else {
      // Regel 8: Halal-Teil und Kosten je zur Hälfte (seit 25.11.2026). Regel 19: dazu das Halal-Extra (VL1, 06.12.2026, `src/data/halalExtra.ts`),
      // nur im Vergleich selbst, nicht im geführten Test (`opt.anteilN`), der nach den Anlagen des Besuchers rechnet.
      const extra = opt.anteilN ? 0 : halalExtraFuer(kategorie, anbieter.id);
      // Regel 22: Im Depot-Vergleich Deutschland steckt die vermögenswirksame Leistung (VL) schon in `u.noteExakt`. Angezeigt wird höchstens 5, geordnet wird nach der ungekappten Note.
      const noteExakt = (u.noteExakt ?? u.note) + extra;
      const gerechnet = runde(Math.min(5, noteExakt));
      // Regel 20 (07.12.2026): Die Note ist immer die gerechnete, nie eine von Hand gesetzte oder gedeckelte.
      bewertet.push({
        anbieter,
        note: gerechnet,
        noteExakt,
        ...(extra > 0 ? { halalExtra: extra } : {}),
        ...(u.vl ? { vl: u.vl } : {}),
        halal: runde(u.halal),
        kosten: u.kosten === null ? null : runde(u.kosten),
        uneingeschraenkt: u.uneingeschraenkt,
        kredit: u.kredit ?? false,
        halalVorKredit: runde(u.halalVorKredit ?? u.halal),
      });
    }
  }

  // Regel 22: Depot Deutschland und ETF-Sparplan ordnen nach Stufe, dann nach der genauen, ungekappten Note. Sonst nichts entscheidet, auch kein Partnerlink.
  // Regel 25: In Länderlisten steht bei gleicher angezeigter Note der Anbieter mit aktivem Partnerlink vorn, nach der angezeigten und vor der genauen Note. Nur die Reihenfolge, nie die Note.
  const partner = (a: RohAnbieter) => Number(opt.partnerAktiv?.(a) ?? false);
  const laenderGleichstand = (p: Omit<Bewertet, "platz">, q: Omit<Bewertet, "platz">) =>
    laender ? anzeigeNote(q.note) - anzeigeNote(p.note) || partner(q.anbieter) - partner(p.anbieter) : 0;
  const gleichauf = (p: Omit<Bewertet, "platz">, q: Omit<Bewertet, "platz">) =>
    nachGenauerNote
      ? stufe(kategorie, p.anbieter) - stufe(kategorie, q.anbieter) ||
        laenderGleichstand(p, q) ||
        (Math.abs(q.noteExakt - p.noteExakt) < 1e-9 ? 0 : q.noteExakt - p.noteExakt)
      : vorrang(kategorie, p, q) ||
    laenderGleichstand(p, q) ||
    depotGleichstand(kategorie, p, q) ||
    q.note - p.note || (q.kosten ?? 0) - (p.kosten ?? 0) || q.halal - p.halal ||
    // Regel 21: In Depot, ETF-Sparplan und Edelmetall entscheiden App-Bewertung und Service-Wege nie, auch nicht bei Gleichstand.
    (!liveKern && (kategorie === "depot" || kategorie === "edelmetall") ? 0 : feinwert(q.anbieter) - feinwert(p.anbieter));
  bewertet.sort((p, q) => gleichauf(p, q) || nachName(p.anbieter, q.anbieter));
  // Regel 26: festgelegter Gleichstand, nur in Länderlisten und nur bei gleicher angezeigter Note.
  if (laender)
    for (const b of [...bewertet]) {
      const von = bewertet.indexOf(b);
      const ziel = bewertet.findIndex((x) => x.anbieter.id === b.anbieter.gleichstandVor);
      if (ziel >= 0 && ziel < von && anzeigeNote(bewertet[ziel].note) === anzeigeNote(b.note)) bewertet.splice(ziel, 0, ...bewertet.splice(von, 1));
    }
  // Regel 6: Platz 1 bekommt nur, wer ohne Einschränkung ist (Zins-Tor grün, keine rote Grundlage, Edelmetall ohne Kredit ab Start). Ob wir zu
  // diesem Anbieter einen Partnerlink haben, spielt seit 07.12.2026 keine Rolle (Regel 20). Alle anderen behalten ihre Reihenfolge nach Formel.
  const ersterFrei = bewertet.findIndex((b) => b.uneingeschraenkt);
  if (ersterFrei > 0) bewertet.unshift(...bewertet.splice(ersterFrei, 1));
  const vorgezogen = ersterFrei > 0;

  const gerankt: Bewertet[] = [];
  bewertet.forEach((b, i) => {
    const vorher = gerankt[i - 1];
    // Regel 22 (Elias, 08.12.2026, SEO116): Bei genau gleicher Note im Depot-Vergleich Deutschland entscheidet der Name, die Plätze laufen fortlaufend (3 und 4), nicht geteilt.
    const platz = vorher && !nachGenauerNote && !(vorgezogen && i === 1) && gleichauf(vorher, b) === 0 ? vorher.platz : i + 1;
    gerankt.push({ ...b, platz });
  });

  nichtBewertet.sort((p, q) => nachName(p.anbieter, q.anbieter));
  abgeraten.sort((p, q) => nachName(p.anbieter, q.anbieter));
  return { gerankt, nichtBewertet, abgeraten };
};

/**
 * Wer im Kasten "Unsere Nummer 1" steht: die besten Einträge ohne Einschränkung.
 * Mehr als einer heißt gleichauf, keiner heißt kein Kasten.
 */
export const nummerEins = (r: Rangliste): Bewertet[] => {
  const kandidaten = r.gerankt.filter((b) => b.uneingeschraenkt);
  if (kandidaten.length === 0) return [];
  const erster = kandidaten[0];
  // Derselbe Platz heißt gleichauf in allem, was die Reihenfolge bestimmt (Regel 4).
  return kandidaten.filter((b) => b.platz === erster.platz);
};
