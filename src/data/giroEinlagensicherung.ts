import type { RohAnbieter } from "@/data/vergleichHelfer";
import { giroReihe } from "@/data/giroRatgeber";

/**
 * SEO117 Runde 5 (B1, 08.12.2026): Einlagensicherung je Bank im Girokonto-Vergleich. Anlass: ChatGPT-Prüfung Runde 3 (Vault
 * data/seo/seo117/messung-runde3.md, „Einlagensicherung je Anbieter“, P0). Jeder Wert steht nur mit Beleg, abgerufen per curl am 08.12.2026: die Liste der
 * Entschädigungseinrichtung deutscher Banken (edb-banken.de/zugeordnete-banken, Daten aus edb-banken.de/api/members, mit dem Merkmal „Bank ist ESF Mitglied“
 * für den freiwilligen Einlagensicherungsfonds der privaten Banken), die Liste der BVR Institutssicherung (MitgliederISG_20251231.pdf), die Mitgliederliste
 * der litauischen Einlagensicherung (iidraudimas.lt) oder die Seite des Anbieters. Ohne Beleg steht nichts (`null`), geschätzt wird nicht.
 * Die Höhe 100.000 € je Kunde und Bank gilt in jedem EU-Land (§ 8 Abs. 1 EinSiG, Richtlinie 2014/49/EU Art. 6).
 * Schlüssel ist `haus` aus girokontoVergleich.ts (eine Zeile je Bank, wie die Bank-Fragen).
 */
export type EinlagenBeleg = { wert: string; url: string; stand: string; hinweis: string };

const EDB = "https://edb-banken.de/zugeordnete-banken";
const STAND = "08.12.2026";
const edbMitEsf = (bank: string): EinlagenBeleg => ({
  wert: "Deutschland, bis 100.000 €, dazu Einlagensicherungsfonds der privaten Banken",
  url: EDB,
  stand: STAND,
  hinweis: `${bank}: in der Liste der EdB zugeordneten Banken, Merkmal „Bank ist ESF Mitglied“. EdB: „Die EdB schützt Ihr Bankguthaben bis zu 100.000 Euro pro Person und Bank, wenn Ihre Bank der EdB zugeordnet ist.“`,
});
const edb = (bank: string): EinlagenBeleg => ({
  wert: "Deutschland, bis 100.000 €",
  url: EDB,
  stand: STAND,
  hinweis: `${bank}: in der Liste der EdB zugeordneten Banken, Merkmal „Die Bank ist Mitglied der EDB“.`,
});
const BVR = "https://www.bvr-institutssicherung.de/isg.nsf/0/DE46FF9EB0CB3DEEC1257E6E0042B32A/%24FILE/MitgliederISG_20251231.pdf";
const bvr = (bank: string): EinlagenBeleg => ({
  wert: "Deutschland, bis 100.000 €, Sicherung der Volks- und Raiffeisenbanken",
  url: BVR,
  stand: STAND,
  hinweis: `${bank} in der „Liste der der BVR Institutssicherung GmbH gem. § 43 EinSiG beigetretenen CRR-Einlagenkreditinstitute“, Stand 31.12.2025.`,
});

export const GIRO_EINLAGEN: Record<string, EinlagenBeleg | null> = {
  norisbank: edbMitEsf("norisbank GmbH"),
  bbbank: bvr("BBBank eG"),
  consorsbank: {
    wert: "Frankreich, bis 100.000 €, dazu Einlagensicherungsfonds der privaten Banken",
    url: "https://www.consorsbank.de/web/Ueber-uns/Unternehmen/Einlagensicherung",
    stand: STAND,
    hinweis:
      "„Der gesetzliche Schutz besteht über den Fonds des Garantie des Dépôts et de Résolution (FGDR) bis zu einer Höhe von 100.000 Euro pro Person. Zusätzlich ist die Consorsbank Mitglied des Deutschen Einlagensicherungsfonds des Bundesverbands deutscher Banken (BdB).“",
  },
  "trade-republic": edb("Trade Republic Bank GmbH"),
  dkb: edb("Deutsche Kreditbank Aktiengesellschaft"),
  revolut: {
    wert: "Litauen, bis 100.000 €",
    url: "https://www.iidraudimas.lt/en/deposit-insurance-0/list-of-members/",
    stand: STAND,
    hinweis:
      "Mitgliederliste der litauischen Einlagensicherung (Deposit and Investment Insurance), Commercial Banks: „UAB „Revolut Bank““. Höchstbetrag „EUR 100,000“ (iidraudimas.lt/en/deposit-insurance-0/deposit-insurance/).",
  },
  "meine-bank": {
    ...bvr("Volksbank Mittelhessen eG"),
    hinweis:
      "Impressum meinebank.de: „Anbieter: Volksbank Mittelhessen eG MEINE BANK“. Volksbank Mittelhessen eG in der Liste der BVR Institutssicherung (§ 43 EinSiG), Stand 31.12.2025.",
  },
  ing: edbMitEsf("ING-DiBa AG"),
  n26: edb("N26 Bank SE"),
  sumup: {
    wert: "Keine, E-Geld wird getrennt verwahrt",
    url: "https://www.sumup.com/de-de/privat/rechtliches/agb/",
    stand: STAND,
    hinweis:
      "AGB 4.6: „Da es sich bei dem Guthaben in Ihrem Wallet um elektronisches Geld handelt: … (b) ist es nicht durch das litauische Einlagensicherungssystem oder durch ein anderes Einlagensicherungssystem gesichert.“",
  },
  klarna: {
    wert: "Schweden, bis 100.000 €",
    url: "https://cdn.klarna.com/1.0/shared/content/legal/terms/0/de_de/DGS_information_sheet",
    stand: STAND,
    hinweis:
      "„Deine Einlagen sind durch das schwedische Einlagensicherungssystem (Insättningsgarantin) geschützt, das vom schwedischen nationalen Büro für Schulden (Riksgälden) verwaltet wird.“ Obergrenze 100.000 EUR.",
  },
  comdirect: {
    ...edbMitEsf("COMMERZBANK Aktiengesellschaft"),
    hinweis: "comdirect.de: „comdirect - eine Marke der Commerzbank AG“. Commerzbank in der Liste der EdB zugeordneten Banken, Merkmal „Bank ist ESF Mitglied“.",
  },
  postbank: {
    ...edbMitEsf("DEUTSCHE BANK AKTIENGESELLSCHAFT"),
    url: EDB,
    hinweis: "postbank.de: „Postbank – eine Niederlassung der Deutsche Bank AG“. Deutsche Bank in der Liste der EdB zugeordneten Banken, Merkmal „Bank ist ESF Mitglied“.",
  },
  "1822direkt": {
    wert: "Deutschland, bis 100.000 €, Sicherung der Sparkassen",
    url: "https://www.1822direkt.de/ueber-uns/einlagensicherheit/",
    stand: STAND,
    hinweis:
      "„Einlagensicherheit bei der 1822direkt, Institutsbezogenes Sicherungssystem“ der Sparkassen-Finanzgruppe; „hat der Kunde gegen das Sicherungssystem einen Anspruch auf Erstattung seiner Einlagen bis zu 100.000 Euro“.",
  },
  bforbank: {
    wert: "Frankreich, bis 100.000 €",
    url: "https://www.bforbank.de/einlagensicherung",
    stand: STAND,
    hinweis: "„Bei BforBank sind Ihre Einlagen bis zu 100.000 € über den französischen Einlagensicherungsfonds (FGDR) abgesichert“.",
  },
  "kt-bank": edb("KT Bank AG"),
  // SEO117 Runde 6 (ChatGPT-Messung Runde 5, messung-runde5.md): Das Konto führt die Solaris SE, die Grenze gilt je Kunde für alle Guthaben bei Solaris zusammen
  // (§ 7 Abs. 3 EinSiG, gesetze-im-internet.de/einsig/__7.html, gelesen 08.12.2026: „Die Deckungssumme nach § 8 bezieht sich auf die Gesamtforderung des Einlegers gegen
  // das CRR-Kreditinstitut …, unabhängig von der Zahl der Konten“).
  tomorrow: {
    wert: "Deutschland, bis 100.000 €, zusammen mit deinen anderen Konten bei der Solaris SE",
    url: "https://www.tomorrow.one/de-DE/sicherheit/",
    stand: STAND,
    hinweis:
      "„Hinter Tomorrow steht die Solaris SE aus Berlin“, „Dein Geld auf dem Tomorrow Konto ist bis zu 100.000 € geschützt. Dafür sorgt die nationale Einlagensicherung“. „Die Einlagensicherung gilt pro Kund*in / pro Bank - in diesem Fall also der Solaris SE. Solltest du also mehrere Konten bei der Solaris SE führen, gilt die Einlagensicherung für alle deine Konten insgesamt.“ Solaris SE in der Liste der EdB zugeordneten Banken. § 7 Abs. 3 EinSiG: „Die Deckungssumme nach § 8 bezieht sich auf die Gesamtforderung des Einlegers gegen das CRR-Kreditinstitut …, unabhängig von der Zahl der Konten“.",
  },
  "berliner-volksbank": bvr("Berliner Volksbank eG"),
  commerzbank: edbMitEsf("COMMERZBANK Aktiengesellschaft"),
  targobank: edbMitEsf("TARGOBANK AG"),
  hvb: {
    ...edbMitEsf("UniCredit Bank GmbH"),
    hinweis:
      "Impressum hypovereinsbank.de: „Anbieter: UniCredit Bank GmbH“. UniCredit Bank GmbH in der Liste der EdB zugeordneten Banken, Merkmal „Bank ist ESF Mitglied“.",
  },
  "deutsche-bank": edbMitEsf("DEUTSCHE BANK AKTIENGESELLSCHAFT"),
  monese: {
    wert: "Keine, E-Geld wird getrennt verwahrt",
    url: "https://www.monese.com/terms/deutschland-personal-terms-and-conditions-09-10-2025",
    stand: STAND,
    hinweis:
      "AGB: „Your money is protected through a process known as Safeguarding and it’s not covered by EU Deposit guarantee schemes (DGS).“",
  },
  bunq: {
    wert: "Niederlande, bis 100.000 €",
    url: "https://help.bunq.com/en-nl/articles/is-my-money-safe-with-bunq",
    stand: STAND,
    hinweis:
      "„bunq holds a full European banking license, supervised by De Nederlandsche Bank (DNB)“, „Your eligible deposits are protected up to €100,000 under the Deposit Guarantee Scheme (DGS)“.",
  },
  haspa: {
    wert: "Deutschland, bis 100.000 €, Sicherung der Sparkassen",
    url: "https://www.haspa.de/de/home/unternehmen-haspa/ueber-uns/rechtliches/einlagen-und-institutssicherung.html",
    stand: STAND,
    hinweis:
      "„Das institutsbezogene Sicherungssystem der Sparkassen-Finanzgruppe ist als Einlagensicherungssystem nach dem EinSiG amtlich anerkannt. In der gesetzlichen Einlagensicherung hat der Kunde gegen das Sicherungssystem einen Anspruch auf Erstattung seiner Einlagen bis zu 100.000 Euro.“",
  },
  // SEO117 Runde 6: Vivid ist kein Kreditinstitut, sondern ein E-Geld-Institut (Vivid Money S.A., Luxemburg). Gesetzlich gesichert ist nur der Teil des
  // Guthabens auf dem Kundengeldkonto bei Natixis (FGDR Frankreich), der Rest liegt getrennt verwahrt und im Geldmarktfonds. Seite für Privatkunden per curl.
  vivid: {
    wert: "Teilweise: Frankreich, bis 100.000 € für den Teil bei Natixis",
    url: "https://vivid.money/de-de/personal/",
    stand: STAND,
    hinweis:
      "„Zahlungsdienstleistungen werden von Vivid Money S.A. … einem … zugelassenen und regulierten E-Geld-Institut, erbracht.“ „Darüber hinaus sind die Gelder, die wir für dich auf unserem Kundengeldkonto bei Natixis (Frankreich) halten, durch die französische gesetzliche Einlagensicherung mit bis zu 100.000 € pro Kund:in abgesichert, falls diese Bank ausfallen sollte. Diese Absicherung gilt für die auf diesem Konto gehaltenen Gelder, nicht für dein gesamtes Guthaben; Anteile an Geldmarktfonds sind keine Einlagen und daher nicht abgesichert.“",
  },
  "psd-nuernberg": bvr("PSD Bank Nürnberg eG"),
  gls: bvr("GLS Gemeinschaftsbank eG"),
  ethikbank: {
    ...bvr("Volksbank Eisenberg eG"),
    hinweis:
      "Impressum ethikbank.de: „EthikBank eG Zweigniederlassung der Volksbank Eisenberg eG“. Volksbank Eisenberg eG in der Liste der BVR Institutssicherung (§ 43 EinSiG), Stand 31.12.2025.",
  },
  umweltbank: edb("UmweltBank Aktiengesellschaft"),
  wise: {
    wert: "Keine, Geld wird getrennt verwahrt",
    url: "https://wise.com/de/help/articles/2949821/ist-mein-geld-geschutzt",
    stand: STAND,
    hinweis:
      "„Aus diesem Grund verlangen Regierungen, dass Banken ihre Einlagen durch die Teilnahme an länderspezifischen Einlagensicherungssystemen absichern … Da wir dein Geld nicht verleihen, gehen wir anders mit ihm um, indem wir es durch Geldeinlagerung schützen.“",
  },
  "pax-bank": bvr("Pax-Bank für Kirche und Caritas eG"),
  santander: edbMitEsf("Openbank Deutschland Aktiengesellschaft"),
  c24: edb("C24 Bank GmbH"),
  // SEO117 Runde 6: BBVA in Deutschland ist die Zweigniederlassung der spanischen Bank (BaFin-Unternehmensdatenbank, Gattung „Zweigniederlassung (KI) gem.
  // § 53b KWG“, also Einlagensicherung des Herkunftslands). Mitglied des spanischen Fonds: Daten der Mitgliederliste fgd.es (entities.json, Stand der Liste
  // 09.10.2026), per curl am 08.12.2026. bbva.de selbst sperrt den Abruf (HTTP 403).
  bbva: {
    wert: "Spanien, bis 100.000 €",
    url: "https://www.fgd.es/en/member-institutions/",
    stand: STAND,
    hinweis:
      "Mitgliederliste des Fondo de Garantía de Depósitos de Entidades de Crédito (FGD), Stand 09.10.2026: „BANCO BILBAO VIZCAYA ARGENTARIA, S.A.“, „DGS: Fondo de Garantía de Depósitos de Entidades de Crédito (FGD)“. BaFin-Unternehmensdatenbank (portal.mvp.bafin.de, BAK-Nr. 120560): „Banco Bilbao Vizcaya Argentaria, S.A., Niederlassung Deutschland“, „Zweigniederlassung (KI) gem. § 53b KWG“.",
  },
};

/** Je Bank eine Zeile in der Reihenfolge des Vergleichs (erstes Konto der Bank zählt), mit dem Namen der Bank und dem belegten Wert oder `null`. */
export const giroEinlagenZeilen: { bank: string; a: RohAnbieter; beleg: EinlagenBeleg | null }[] = (() => {
  const gesehen = new Set<string>();
  const aus: { bank: string; a: RohAnbieter; beleg: EinlagenBeleg | null }[] = [];
  for (const a of giroReihe) {
    const haus = a.haus ?? a.id;
    if (gesehen.has(haus)) continue;
    gesehen.add(haus);
    aus.push({ bank: a.name, a, beleg: GIRO_EINLAGEN[haus] ?? null });
  }
  return aus;
})();

/** Banken, bei denen das Guthaben ohne Einlagensicherung als E-Geld oder getrennt verwahrt liegt (Wert beginnt mit „Keine“). */
export const giroOhneEinlagensicherung = giroEinlagenZeilen.filter((z) => z.beleg?.wert.startsWith("Keine")).map((z) => z.bank);

/** Anbieter, bei denen nur ein Teil des Guthabens gesetzlich gesichert ist (Wert beginnt mit „Teilweise“, heute Vivid als E-Geld-Institut). */
export const giroTeilweiseGesichert = giroEinlagenZeilen.filter((z) => z.beleg?.wert.startsWith("Teilweise")).map((z) => z.bank);
