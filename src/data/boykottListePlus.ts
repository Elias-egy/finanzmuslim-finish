/**
 * BK8 (26.12.2026): die längere Fassung der Boykott-Liste, nur für das Freebie zum Wort BOYKOTT.
 *
 * Elias, 26.12.2026 (Vault raw/2026-12-26-elias-bk8-boykott-freebie-conversion-liste-hochwertiger.md): „gucken, ob du die Liste noch
 * erhöhen kannst und ein bisschen geiler machst“, „wie du die Liste noch qualitativ hochwertiger machen kannst“, „Investiere ohne
 * Boykott als große Session“. Der Blogbeitrag /blog/boykott-liste liest weiter `boykottListe.ts` mit 29 Firmen.
 *
 * Belege der zehn neuen Firmen: AFSC Investigate, je Firma am 26.12.2026 gelesen (voller Text docs/freebies/quellen/bk9-afsc-voll-2026-12-26.md),
 * Hadiklaim und Ahava aus der gesicherten UN-Datenbank 2025. Alle neuen sind „starker Befund“, nicht BDS-Seite.
 * Geschärfte Gründe: Vault data/conversion/dr29/infos-boykott.md (21.12.2026).
 */
import {
  bereiche as basis,
  boykottQuellen as basisQuellen,
  type Alternative,
  type BoykottBereich,
  type BoykottFirma,
} from "@/data/boykottListe";

export const PLUS_STAND = "26.12.2026";

const AFSC = "AFSC Investigate";
const UN = "UN-Datenbank 2025";

const NEU: Record<string, BoykottFirma[]> = {
  essen: [
    { name: "Hadiklaim", domain: "hadiklaim.com", alltag: "Datteln aus Israel, oft Medjool", grund: "Steht auf der Liste der UN zu Firmen in Siedlungen.", gruppe: "stark", quelle: UN, hinweis: "Schau bei Datteln auf das Herkunftsland. Es steht auf der Packung." },
    { name: "Mehadrin", domain: "mehadrin.co.il", alltag: "Obst und Gemüse aus Israel", grund: "Israels größter Exporteur von Obst und Gemüse, mit Plantagen in besetzten Gebieten.", gruppe: "stark", quelle: AFSC },
  ],
  technik: [
    { name: "Cisco", domain: "cisco.com", alltag: "Webex, Netzwerktechnik", grund: "Verkaufte Israels Armee auch im Krieg noch Server.", gruppe: "stark", quelle: AFSC },
    { name: "Hikvision", domain: "hikvision.com", alltag: "Überwachungskameras", grund: "Dutzende Kameras überwachen Palästinenser in Ost-Jerusalem.", gruppe: "stark", quelle: AFSC },
  ],
  reisen: [
    { name: "Tripadvisor", domain: "tripadvisor.de", alltag: "Reisetipps, auch TheFork", grund: "Listet Unterkünfte und Ausflüge in Siedlungen.", gruppe: "stark", quelle: AFSC },
    { name: "Toyota", domain: "toyota.de", alltag: "auch Lexus", grund: "Auf Hilux und Land Cruiser baut der gepanzerte Patrouillenwagen von Israels Armee auf.", gruppe: "stark", quelle: AFSC },
    { name: "Mercedes-Benz", domain: "mercedes-benz.de", alltag: "Autos", grund: "Zog 2023 die Lieferung von 112 Lkw vor, mit denen Israels Armee Panzer transportiert.", gruppe: "stark", quelle: AFSC },
    { name: "Volkswagen", domain: "volkswagen.de", alltag: "auch die Tochter MAN", grund: "Aus Fahrzeugen von MAN werden Wasserwerfer gegen Palästinenser gebaut.", gruppe: "stark", quelle: AFSC },
  ],
  haushalt: [
    { name: "Caterpillar", domain: "caterpillar.com", alltag: "Schuhe und Kleidung mit CAT-Logo", grund: "Mit den Bulldozern reißt Israels Armee Häuser in Gaza und im Westjordanland ab.", gruppe: "stark", quelle: AFSC },
    { name: "Ahava", domain: "ahava.com", alltag: "Kosmetik vom Toten Meer", grund: "Steht auf der Liste der UN zu Firmen in Siedlungen.", gruppe: "stark", quelle: UN },
  ],
};

/** Ein eigener Grund statt des gemeinsamen Satzes, wo es einen Beleg gibt; Siemens und Shell vorsichtiger als vorher. */
const GRUND: Record<string, string> = {
  "Coca-Cola": "Der Abfüller in Israel betreibt ein Lager im besetzten Ost-Jerusalem.",
  "Burger King": "Der Partner in Israel verschenkte im Krieg tausende Essen an Soldaten.",
  "Pizza Hut": "Der Partner in Israel zeigte 2024 auf Instagram Soldaten mit Pizza-Hut-Kartons.",
  Siemens: "Soll Technik für ein Stromkabel liefern, das später bis nach Israel reichen soll.",
  Shell: "Rund 5 % von Israels Rohöl im Krieg kamen aus Ölfeldern, an denen Shell beteiligt ist.",
};
const ALLTAG: Record<string, string> = { Microsoft: "Windows, Office, Xbox" };

const NEUE_ALTERNATIVEN: Record<string, Alternative[]> = {
  technik: [
    { name: "Otto", domain: "otto.de", statt: "Amazon" },
    { name: "Asus", domain: "asus.com", statt: "Dell und HP" },
  ],
};

const TITEL: Record<string, string> = { reisen: "Reisen, Auto, Tanken, Wohnen" };

export const plusBereiche: BoykottBereich[] = basis.map((b) => ({
  ...b,
  titel: TITEL[b.id] ?? b.titel,
  firmen: [...b.firmen, ...(NEU[b.id] ?? [])].map((f) => ({ ...f, grund: GRUND[f.name] ?? f.grund, alltag: ALLTAG[f.name] ?? f.alltag })),
  alternativen: [...b.alternativen, ...(NEUE_ALTERNATIVEN[b.id] ?? [])],
}));

export const plusFirmen = plusBereiche.flatMap((b) => b.firmen);
export const plusStark = plusFirmen.filter((f) => f.gruppe === "stark");
export const neueAlternativen = Object.values(NEUE_ALTERNATIVEN).flat();

/** Die Alternativen direkt an der Firma, statt in einem Kasten am Ende des Bereichs. */
export const alternativenFuer = (b: BoykottBereich, name: string): Alternative[] => b.alternativen.filter((a) => a.statt.includes(name));

const tauschFuer = (name: string) => {
  const b = plusBereiche.find((x) => x.firmen.some((f) => f.name === name))!;
  return { firma: b.firmen.find((f) => f.name === name)!, statt: alternativenFuer(b, name)[0] };
};

/** Fünf Marken, die man heute ohne Aufwand tauscht. */
export const TAUSCH = ["Coca-Cola", "McDonald's", "Amazon", "Booking.com", "Reebok"].map(tauschFuer);

/** BK9: neun bekannte Marken groß im Einstieg zum Antippen, jede mit Alternative. */
export const EINSTIEG = ["Coca-Cola", "McDonald's", "Amazon", "Burger King", "Microsoft", "Booking.com", "Domino's", "Airbnb", "Reebok"].map(tauschFuer);

/** Marken, nach denen viele suchen und die nicht auf der Liste stehen. */
export const OFT_GEFRAGT: { name: string; domain: string; satz: string }[] = [
  { name: "Starbucks", domain: "starbucks.de", satz: "Nicht auf der BDS-Liste, seit 2003 keine Filiale in Israel. Viele boykottieren trotzdem, weil Starbucks seine Gewerkschaft nach einem Palästina-Post verklagte." },
  { name: "Nestlé", domain: "nestle.de", satz: "Nicht auf der BDS-Liste. Der Konzern besitzt aber den israelischen Hersteller Osem." },
  { name: "Puma", domain: "puma.com", satz: "Nicht mehr auf der BDS-Liste. Puma hat das Sponsoring von Israels Fußballverband beendet." },
  { name: "Adidas", domain: "adidas.de", satz: "Nicht auf der BDS-Liste. Sponserte früher Israels Fußballverband, heute nicht mehr." },
  { name: "KFC", domain: "kfc.de", satz: "Nicht auf der BDS-Liste." },
  { name: "Motorola", domain: "motorola.com", satz: "Die Handys kommen von Lenovo. Der Vorwurf trifft Motorola Solutions, eine andere Firma." },
];

/** MSCI World, Datenblatt 30.09.2026 (docs/freebies/quellen/msci-world-2026-09-30.txt): Gewicht in Prozent. Google = Alphabet A 2,23 + C 1,76. */
export const WELT_ETF = [
  { name: "Microsoft", prozent: 4.0 },
  { name: "Google", prozent: 3.99 },
  { name: "Amazon", prozent: 2.67 },
] as const;
export const WELT_ETF_SUMME = WELT_ETF.reduce((s, w) => s + w.prozent, 0);

export const plusQuellen: { titel: string; url: string }[] = [
  ...basisQuellen.map((q) => ({ ...q, titel: q.titel.replace("geprüft 21.11.2026", "geprüft 26.12.2026") })),
  ...[
    ["Mehadrin", "mehadrin"],
    ["Cisco", "cisco"],
    ["Hikvision", "hikvision"],
    ["Tripadvisor", "tripadvisor"],
    ["Toyota", "toyota"],
    ["Mercedes-Benz", "mercedes-benz-group"],
    ["Volkswagen", "volkswagen"],
    ["Caterpillar", "caterpillar"],
  ].map(([n, s]) => ({ titel: `AFSC Investigate, ${n}`, url: `https://investigate.afsc.org/company/${s}` })),
  { titel: "Vereinte Nationen, Firmen in Siedlungen (2025): Hadiklaim, Ahava", url: "https://www.un.org/unispal/wp-content/uploads/2025/09/a-hrc-60-19-aev.pdf" },
  { titel: "Who Profits, Abfüller von Coca-Cola in Israel", url: "https://www.whoprofits.org/companies/company/4081" },
  { titel: "Newsweek, Burger King Israel (23.10.2023)", url: "https://www.newsweek.com/burger-king-faces-boycott-giving-free-food-israeli-soldiers-1837005" },
  { titel: "Ethical Consumer, Boykott-Liste: Pizza Hut, Nestlé", url: "https://www.ethicalconsumer.org/ethicalcampaigns/boycotts" },
  { titel: "Starbucks, Facts about Starbucks in the Middle East", url: "https://about.starbucks.com/press/2023/facts-about-starbucks-in-the-middle-east/" },
  { titel: "MSCI World, Datenblatt vom 30.09.2026", url: "https://www.msci.com/documents/10199/178e6643-6ae6-47b9-82be-e1fc565ededb" },
];
