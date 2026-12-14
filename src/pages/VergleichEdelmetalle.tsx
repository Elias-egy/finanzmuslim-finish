import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { VergleichsSeite, registerKarten } from "@/components/vergleich/VergleichsSeite";
import { Tabelle } from "@/components/beitrag";
import {
  EDELMETALL_ZEILEN,
  EDELMETALL_FILTER,
  EDELMETALL_FINANZ_MAX,
  EDELMETALL_WEGE,
  GOLD_ISINS,
  SILBER_ISINS,
  ROYAL_MINT,
  edelmetallVergleich,
} from "@/data/edelmetallVergleich";
import { halalAnlagen } from "@/data/halalAnlagen";
import { edelmetallAnzeige } from "@/data/anzeige/edelmetall";
import { juengsterStand } from "@/lib/juengsterStand";
import { rangfolge } from "@/lib/rangfolge";
import { siegerDerSeite } from "@/lib/vergleichAssistent";
import { BeschreibungsBlock } from "@/components/vergleich/BeschreibungsBlock";
import { RH3, RKurzGesagt, RListe, RTabelle, RText } from "@/components/vergleich/VergleichsRatgeber";
import { UPDATE_MONAT } from "@/data/vergleichUpdate";
import { UNABHAENGIG_SATZ } from "@/data/reihenfolgeText";
import { vornEdelmetalle, einleitungAbsaetze } from "@/data/antwortZuerst";
import { einleitungEdelmetalle } from "@/data/vergleichEinleitung";
import { goldKiFragen } from "@/data/kiFragen";
import { beitragName } from "@/data/wissenBeitraege";
import { anzahl } from "@/data/depotRatgeber";
import { zahlwort } from "@/data/anzahlen";
import { goldPasstZuReihe, goldWasPasst, orderText } from "@/data/zitierbar";

/**
 * Edelmetalle im Vergleich (Elias, 06.10.2026): dieselben Depots wie im Depot-Vergleich, noch
 * einmal nach Gold und Silber gerankt. Darunter die drei Wege, bei denen echtes Metall übergeben
 * wird. Die Wege werden nicht gerankt: Bei Gold entscheidet die Bauart des Geschäfts über die
 * Zulässigkeit, nicht der Name auf der Rechnung.
 */

const METALLE = GOLD_ISINS.length + SILBER_ISINS.length;

/**
 * Der Gold-ETC der Royal Mint (Elias, 04.11.2026). Die Depots kommen aus der Liste: nur, wo der Kauf beim Anbieter belegt ist
 * (anlagenKaufbar.ts). Den Kasten „Unser Favorit für Gold“ über der Liste gibt es seit VG21-03 nicht mehr (Elias, 02.12.2026: „dieses
 * Unser Favorit für Gold, das kann weg, dieses Ganze“). Steuer: BFH, Urteil VIII R 7/17 vom 16.06.2020.
 */
const RM = halalAnlagen.find((a) => a.isin === ROYAL_MINT)!;
const RM_DEPOTS = [
  ...new Map(
    rangfolge(edelmetallAnzeige, "edelmetall", { finanzMax: EDELMETALL_FINANZ_MAX })
      .gerankt.map((b) => b.anbieter)
      .filter((a) => String(a.werte.royalMint).startsWith("ja"))
      .map((a) => [a.name, a]),
  ).values(),
];
/**
 * SEO92, Plan 2026-11-30-seo89-anlagen-seiten-strategie.md Abschnitt 3.4 (Guide D36: ein Produktname gehört genau einer Seite):
 * Die Überschrift trägt nicht mehr den Produktnamen, der gehört der Anlage-Seite. Hier steht der Name nur noch als Link darauf.
 */
const RM_PFAD = `/halal-anlagen/${RM.slug}`;
/** Die drei ETC-Häuser der Zeile „Zertifizierter ETC im Depot“ als Links auf ihre Gold-Seiten (SEO92, Plan 3.4), der Text bleibt wie er war. */
const ETC_LINKS: Record<string, string> = {
  "Royal Mint": RM_PFAD,
  Invesco: "/halal-anlagen/invesco-physical-gold-etc",
  WisdomTree: "/halal-anlagen/wisdomtree-physical-gold",
};
const mitEtcLinks = (text: string): ReactNode =>
  text.includes("Royal Mint")
    ? text.split(/(Royal Mint|Invesco|WisdomTree)/).map((teil, i) =>
        ETC_LINKS[teil] ? (
          <Link key={i} to={ETC_LINKS[teil]} className="font-semibold text-primary hover:underline">
            {teil}
          </Link>
        ) : (
          teil
        ),
      )
    : text;

/* SEO93-04 (Elias 01.12.2026, Vergleich wie Finanzfluss, darunter ein Beschreibungsblock): Die drei freien Abschnitte unter der Tabelle stehen
   jetzt im Beschreibungsblock mit Inhaltsverzeichnis. Text unverändert, nur die Bausteine des Blocks (RText, RListe). */
const WegeText = () => (
  <>
    <RText>
      Bei Gold entscheidet nicht der Händler über halal oder nicht, sondern die Bauart des
      Geschäfts. Der Grund ist eine Regel, die es sonst nirgends gibt: Bei Gold und Silber müssen
      Zahlung und Übergabe im selben Moment stattfinden. Diese drei Wege übergeben echtes Metall.
    </RText>
    <Tabelle
      unterschrift="Die drei Wege zu echtem Gold und Silber: wer sie anbietet, was sie kosten und die Steuer nach einem Jahr"
      kopf={["Weg", "Wer das anbietet", "Was es kostet", "Steuer nach einem Jahr"]}
      zeilen={EDELMETALL_WEGE.map((w) => [
        <>
          {w.name}
          <span className="block text-[14px] font-normal text-muted-foreground">{w.produkt}</span>
        </>,
        typeof w.werte.anbieter === "string" ? mitEtcLinks(w.werte.anbieter) : w.werte.anbieter,
        w.werte.kosten,
        w.werte.steuer,
      ])}
    />
  </>
);

/* SEO118 Runde 10, A3a: „silber kaufen“ (Karte vergleich-edelmetalle), „silber kaufen vergleich“ 110 und „silber kaufen deutschland“ 210 (KD 29). Zahl der
   Silber-ETCs beim Depot vorn aus der Zeile „Silber-ETCs“ (edelmetallVergleich.ts), Nachweis je Papier aus halalAnlagen.ts (zertifikatArt „produkt“,
   zertifizierer: WisdomTree Physical Silver und Core Physical Silver Al-Qalam Shariah Panel, Prüfbericht 22.06.2026; Invesco Physical Silver Amanie,
   Jahreszertifikat 2025). Kein „günstig“ (Regelbuch woerter-und-ton, Nie: „das billigste Gold … scammy“). */
const SILBER = SILBER_ISINS.map((isin) => halalAnlagen.find((a) => a.isin === isin)).filter((a): a is (typeof halalAnlagen)[number] => !!a);
const SILBER_PRODUKT_NACHWEIS = SILBER.filter((a) => a.zertifikatArt === "produkt");
const SILBER_PRUEFER = [...new Set(SILBER_PRODUKT_NACHWEIS.map((a) => (a.zertifizierer ?? "").split(",")[0].trim()).filter(Boolean))].map((n) =>
  /Panel|Board/.test(n) ? `dem ${n}` : n,
);
const silberSatz = (): string | null => {
  const s = SIEGER_DER_SEITE;
  const m = s ? /^(\d+) von (\d+)$/.exec(String(s.werte.silber ?? "")) : null;
  if (!s || !m || Number(m[1]) === 0) return null;
  const zahl = m[1] === m[2] ? `alle ${m[2]} Silber-ETCs` : `${m[1]} der ${m[2]} Silber-ETCs`;
  return `Silber kaufen geht im selben Depot wie Gold. Beim Depot vorn in diesem Vergleich, ${s.name}, bekommst du ${zahl} aus unserem Halal-Anlagen-Vergleich.`;
};
const silberNachweis = (): string | null =>
  SILBER.length > 0 && SILBER_PRODUKT_NACHWEIS.length === SILBER.length && SILBER_PRUEFER.length > 0
    ? `Für jeden dieser ${SILBER.length} Silber-ETCs gibt es ein Shariah-Zertifikat oder einen Prüfbericht für genau dieses Papier, ${
        SILBER_PRUEFER.length === 1 ? `von ${SILBER_PRUEFER[0]}` : `von ${SILBER_PRUEFER.slice(0, -1).join(", ")} oder ${SILBER_PRUEFER[SILBER_PRUEFER.length - 1]}`
      }.`
    : null;

const RohstoffeText = () => (
  <>
    {silberSatz() && (
      <RText>
        {silberSatz()} {silberNachweis()}
      </RText>
    )}
    <RText>
      Für{" "}
      <strong className="font-semibold">
        <Link to="/halal-anlagen/wisdomtree-physical-silver" className="text-primary hover:underline">
          Silber
        </Link>
      </strong>{" "}
      gilt dieselbe Sonderregel wie für Gold:
      Zahlung und Übergabe müssen zusammenfallen. Die drei Wege gelten für Silber unverändert, nur
      der Nisab ist ein anderer.
    </RText>
    <RText>
      Bei{" "}
      <strong className="font-semibold">
        <Link to="/halal-anlagen/wisdomtree-physical-platinum" className="text-primary hover:underline">
          Platin
        </Link>{" "}
        und{" "}
        <Link to="/halal-anlagen/wisdomtree-physical-palladium" className="text-primary hover:underline">
          Palladium
        </Link>
      </strong>{" "}
      ist es einfacher, und das
      überrascht die meisten. Sie gehören nicht zu den Waren, für die diese Sonderregel überhaupt
      gilt. Sie werden behandelt wie Kupfer, Weizen oder ein Auto: ein normaler Kauf, bei dem eine
      spätere Lieferung kein Problem ist. Das Gremium, das die WisdomTree-Produkte prüft, führt
      Platin und Palladium deshalb ohne den Vorbehalt auf, den es bei Gold und Silber ausdrücklich
      diskutiert.
    </RText>
    <RText>
      Bei <strong className="font-semibold">allen anderen Rohstoffen</strong> liegt das Problem
      woanders, und es ist meistens ein Ausschlussgrund. Wer über einen Öl-, Weizen- oder
      Rohstoffkorb-Fonds anlegt, kauft fast nie die Ware. Diese Fonds halten Terminkontrakte, die sie
      vor Fälligkeit weiterrollen. Es wird nie geliefert, nie übernommen und immer nur auf den Preis
      gesetzt. Dazu kommt die Verzinsung der hinterlegten Sicherheiten. Ein breiter Rohstoff-ETF ist
      deshalb in aller Regel kein Weg, und wir führen keinen in der Datenbank.
    </RText>
    <RText>
      Was bleibt, ist der Weg über Unternehmen: Ein geprüfter Aktien-ETF enthält Bergbau-, Energie-
      und Agrarfirmen, sofern sie das Screening bestehen. Damit bist du an Rohstoffen beteiligt, ohne
      auf ihren Preis zu wetten. Welche Produkte das sind, steht in der{" "}
      <Link to="/halal-anlagen" className="font-semibold text-primary hover:underline">
        Anlagen-Datenbank
      </Link>
      .
    </RText>
  </>
);

const HaendlerText = () => (
  <>
    <RText>
      Beim physischen Kauf hängt alles an einer Frage: Gehört der Barren dem Händler schon, bevor du
      zahlst? Drei Dinge verraten es dir, ohne dass du fragen musst.
    </RText>
    <RListe
      punkte={[
        {
          titel: "Die Lieferzeit",
          text: "Zwei oder drei Tage sind Logistik. Zwei oder drei Wochen heißen meist, dass der Barren erst nach deiner Zahlung eingekauft wird.",
        },
        {
          titel: "Der Preis",
          text: "Ein Händler mit eigenem Bestand nennt dir beim Kauf einen festen Preis. Wer den Preis erst bei Lieferung festlegt, hat den Barren noch nicht.",
        },
        {
          titel: "Die Beschreibung",
          text: "Steht auf der Rechnung eine Prägung, ein Gewicht, möglichst eine Nummer? Dann ist das Stück bestimmbar. „Gold im Wert von 2.000 Euro“ ist es nicht.",
        },
      ]}
    />
    <RText>
      Ausführlich mit Begründung, dazu Altgold beim Juwelier und Zakat auf Gold:{" "}
      <Link to="/blog/halal-gold-kaufen" className="font-semibold text-primary hover:underline">
        {beitragName("/blog/halal-gold-kaufen")}
      </Link>
      .
    </RText>
  </>
);

/* ------------------------------------------------------------------------------------------------------------------------------------
 * H9 (01.12.2026), Elias VG19-01: „guck auch nochmal den Blogbeitrag darunter von Finanzfluss an. Was ist ein Depot? Sowas. Da gibt es auch da
 * ist so viel“. Neue Abschnitte für den Rahmen „Halal Gold kaufen“: Was ist ein Gold-ETC?, Physisches Gold oder Gold im Depot?, Kosten beim
 * Goldkauf, Wie sicher ist Gold im Depot?, Gold kaufen im Depot Schritt für Schritt. Zahlen aus halalAnlagen, EDELMETALL_WEGE und den Depots.
 * Halal-Sätze nur, wie sie schon auf dieser Seite stehen (WegeText, FAQ). „in gold investieren“ gehört /blog/halal-gold-kaufen (h4, D24), kein H2.
 * ------------------------------------------------------------------------------------------------------------------------------------ */

/** „0,25 %“ wird 0.25. */
const prozent = (label: string) => Number(/([\d,]+)\s?%/.exec(label)?.[1]?.replace(",", ".") ?? NaN);
const GOLD_ETCS = [ROYAL_MINT, ...GOLD_ISINS]
  .map((isin) => halalAnlagen.find((a) => a.isin === isin))
  .filter((a): a is (typeof halalAnlagen)[number] => !!a && Number.isFinite(prozent(a.kostenLabel)))
  .sort((p, q) => prozent(p.kostenLabel) - prozent(q.kostenLabel));
const KOSTEN_VON = GOLD_ETCS[0]?.kostenLabel;
const KOSTEN_BIS = GOLD_ETCS[GOLD_ETCS.length - 1]?.kostenLabel;
/** Laufende Kosten des Royal-Mint-ETC bei 500 € im Jahr, in Euro. */
const RM_500 = `${((500 * prozent(RM.kostenLabel)) / 100).toLocaleString("de-DE", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} €`;
const ORDER_NULL = edelmetallAnzeige.filter((a) => a.werte.orderkosten === "0€").length;

/**
 * SEO115 U1, M11 und M12 (Vault data/seo/seo115/80-20-upgrades.md): Tabelle der fünf Depots vorn gleich nach dem ersten Absatz, dazu „Kurz gesagt“ und die
 * Tabelle „Wenn du …, nimm …“ wie beim Geschäftskonto. Reihenfolge wie die Liste oben (Nummer 1 zuerst, dann nach Platz), alle Werte aus den Daten.
 */
const SIEGER_DER_SEITE = siegerDerSeite(edelmetallAnzeige, "edelmetall", EDELMETALL_FINANZ_MAX);
const EDELMETALL_REIHE = [
  ...(SIEGER_DER_SEITE ? [SIEGER_DER_SEITE] : []),
  ...rangfolge(edelmetallAnzeige, "edelmetall", { finanzMax: EDELMETALL_FINANZ_MAX })
    .gerankt.map((b) => b.anbieter)
    .filter((a) => a.id !== SIEGER_DER_SEITE?.id),
];
const EDELMETALL_VORN = EDELMETALL_REIHE.slice(0, 5);
const wertText = (a: { werte: Record<string, unknown> }, k: string) => String(a.werte[k] ?? "").trim() || "–";
/** „4 von 4“ und „3 von 3“ als „4 von 4 Gold, 3 von 3 Silber“. */
const goldSilber = (a: { werte: Record<string, unknown> }) => `${wertText(a, "gold")} Gold, ${wertText(a, "silber")} Silber`;

const AnbieterTabelle = () => (
  <>
    <RText>Die {zahlwort(EDELMETALL_VORN.length)} Depots vorn im Vergleich, mit dem, was beim Kauf von Gold und Silber zählt.</RText>
    <RTabelle
      /* SEO118 Runde 10, A3a: „silber kaufen vergleich“ 110 (KD 29) wortgleich in der Unterschrift. */
      unterschrift="Gold und Silber kaufen im Vergleich: die Depots vorn mit Royal-Mint-ETC, Gold- und Silber-ETCs und Order"
      kopf={["Depot", "Royal-Mint-ETC", "Gold- und Silber-ETCs", "Order", "Passt zu"]}
      zeilen={EDELMETALL_VORN.map((a, i) => [
        a.name,
        String(a.werte.royalMint ?? "").startsWith("ja") ? "Kaufbar" : "–",
        goldSilber(a),
        orderText(a),
        goldPasstZuReihe(EDELMETALL_VORN)[i],
      ])}
    />
  </>
);

const kurzGesagt = () => {
  const s = SIEGER_DER_SEITE;
  const rm = s && String(s.werte.royalMint ?? "").startsWith("ja");
  const g = s ? anzahl(s, "halalEdelmetalle") : null;
  const gruende = s
    ? [s.werte.zinsfreiAbStart === "gut" ? "ohne Zinsen nutzbar" : "", rm ? "Royal-Mint-ETC kaufbar" : "", g ? `dort kaufst du ${g.text}` : ""].filter(Boolean)
    : [];
  return [
    ...(s ? [{ titel: "Vorn", text: `${s.name}.${gruende.length ? ` ${gruende.join(", ").replace(/^./, (c) => c.toUpperCase())}.` : ""}` }] : []),
    { titel: "Royal Mint", text: `Bei ${RM_DEPOTS.length} Depots kannst du den Gold-ETC der Royal Mint kaufen.` },
    { titel: "Order", text: `Bei ${ORDER_NULL} von ${edelmetallAnzeige.length} Depots kostet die Order 0 €.` },
    ...(KOSTEN_VON && KOSTEN_BIS ? [{ titel: "Kosten", text: `Die zertifizierten Gold-ETCs kosten ${KOSTEN_VON} bis ${KOSTEN_BIS} im Jahr.` }] : []),
    { titel: "Wege", text: `Neben dem Depot gibt es ${zahlwort(EDELMETALL_WEGE.length)} Wege, bei denen echtes Metall übergeben wird.` },
  ];
};

const WasPasstText = () => {
  const zeilen = goldWasPasst(EDELMETALL_REIHE);
  return (
    <>
      <RText>
        Welches Depot für Gold passt, hängt von dem ab, was dir wichtig ist. Je Lage steht hier das erste Depot ohne Zinsen und ohne Kredit ab Start, in dem
        du den Royal-Mint-ETC kaufen kannst und das dazu passt.
      </RText>
      {zeilen.length > 0 && (
        <RTabelle
          unterschrift="Das Depot für Gold ohne Zinsen und ohne Kredit ab Start, das je Lage vorn liegt"
          kopf={["Wenn du …", "Nimm", "Order"]}
          zeilen={zeilen.map(({ wenn, a, order }) => [wenn, a.name, order])}
        />
      )}
    </>
  );
};

const GoldEtcText = () => (
  <>
    <RText>
      ETC steht für Exchange Traded Commodity. Das ist ein Wertpapier, das den Preis eines Rohstoffs abbildet, hier den
      Goldpreis.
    </RText>
    <RText>
      Du kaufst es im Depot wie eine Aktie oder einen ETF. Steigt der Goldpreis, steigt dein ETC. Fällt er, fällt auch dein
      ETC.
    </RText>
    <RText>
      Bei den Gold-ETCs in diesem Vergleich liegt hinter jedem Anteil echtes Gold im Tresor. Sie haben ein Shariah-Zertifikat.
    </RText>
    <RText>
      Unsere Nummer 1 ist der{" "}
      <Link to={RM_PFAD} className="font-semibold text-primary hover:underline">
        Gold-ETC der Royal Mint
      </Link>{" "}
      (ISIN {RM.isin}). Bei ihm kannst du dir das Gold als Barren oder Münzen ausliefern lassen.
    </RText>
    <RText>Mit einem ETF hat der ETC nur gemeinsam, dass beide an der Börse gehandelt werden.</RText>
    {/* SEO118 Runde 13: Treuhänder und Verwahrer aus den Basisprospekten (HANetf 08.09.2026: Trustee und Security Trustee The Law Debenture Trust Corporation p.l.c.,
        Custodian The Royal Mint Limited; Invesco 04.06.2026: Intertrust Trustees Limited, JPMorgan Chase Bank N.A.; WisdomTree 06.03.2026: Law Debenture, HSBC Bank plc
        und JPMorgan Chase Bank N.A.) und der HANetf-FAQ RMAU („enforcing the security interest over the gold in the unlikely case of an Issuer bankruptcy“). */}
    <RText>
      Fällt der Herausgeber aus, setzt ein Treuhänder die Rechte der Anleger am Gold durch. Beim Royal-Mint-ETC liegt das Gold bei der Royal Mint in Wales, bei den
      anderen bei HSBC oder JPMorgan.
    </RText>
    <RText>
      Ein Gold-ETC passt zu dir, wenn du Gold im selben Depot wie deine Halal-ETFs halten willst und dich nicht um die
      Lagerung kümmern möchtest.
    </RText>
  </>
);

const PhysischText = () => (
  <>
    <RText>
      Gold online kaufen geht auf zwei Arten. Du bestellst Barren oder Münzen bei einem Händler, oder du kaufst einen
      Gold-ETC im Depot.
    </RText>
    <RH3 id="barren-und-muenzen">Barren und Münzen</RH3>
    {/* SEO117 Runde 2, P12: „physisches gold kaufen“ 880, „edelmetall sparplan“ 90 (Karte vergleich-edelmetalle). Goldsparplan-Wörter bleiben bei /blog/goldsparplan (D24, Prüfung R1 MUSS 1). */}
    <RText>
      Physisches Gold kaufen heißt: Du hältst es selbst in der Hand. Dafür zahlst du beim Kauf einen Aufschlag auf den Goldpreis, bei kleinen
      Stücken einen deutlich höheren. Aufbewahren musst du es selbst oder in einem Schließfach.
    </RText>
    <RH3 id="gold-etc-im-depot">Gold-ETC im Depot</RH3>
    <RText>
      Du startest schon mit einem Anteil, oft unter 100 Euro, und kannst einen Edelmetall-Sparplan einrichten, wenn dein Depot ihn für den ETC anbietet. Die Aufbewahrung
      übernimmt eine Verwahrstelle, dafür zahlst du laufende Kosten im Jahr.
    </RText>
    {/* SEO117 R1: ein Link auf /blog/goldsparplan (neu, schwach verlinkt). „goldsparplan vergleich“ gehört dem Beitrag, nicht dieser Liste. */}
    <RText>
      Welche Depots einen Sparplan auf
      den Royal-Mint-ETC führen, steht im Beitrag{" "}
      <Link to="/blog/goldsparplan" className="font-semibold text-primary hover:underline">
        {beitragName("/blog/goldsparplan")}
      </Link>
      .
    </RText>
    <RText>
      Für Muslime gilt bei beiden dieselbe Bedingung: Zahlung und Übergabe müssen zusammenfallen. Was das je Weg heißt, steht
      im nächsten Abschnitt.
    </RText>
    <RText>Du musst dich nicht für einen Weg entscheiden. Beides lässt sich gut kombinieren.</RText>
  </>
);

/* Quelle Umsatzsteuer: https://www.gesetze-im-internet.de/ustg_1980/__25c.html (§ 25c UStG, Lieferung von Anlagegold steuerfrei, nur Gold),
   gelesen 01.12.2026. */
const KostenText = () => (
  <>
    <RText>Beim Gold zahlst du an anderen Stellen als bei einem ETF. Diese Kosten solltest du kennen.</RText>
    <RListe
      punkte={[
        {
          titel: "Aufschlag beim Händler",
          text: "Barren und Münzen kosten mehr als der reine Goldpreis. Je kleiner das Stück, desto größer der Aufschlag. Beim Verkauf zahlt dir der Händler etwas weniger als den Goldpreis.",
        },
        {
          titel: "Laufende Kosten",
          text:
            KOSTEN_VON && KOSTEN_BIS
              ? `Ein Gold-ETC kostet jedes Jahr einen kleinen Anteil. Bei den zertifizierten in unserem Vergleich sind es ${KOSTEN_VON} bis ${KOSTEN_BIS} im Jahr.`
              : "Ein Gold-ETC kostet jedes Jahr einen kleinen Anteil deines Betrags.",
        },
        {
          titel: "Orderkosten",
          text: `Jeder Kauf im Depot kostet die Ordergebühr deines Brokers. Bei ${ORDER_NULL} der ${edelmetallAnzeige.length} Depots hier ist sie 0 €.`,
        },
        {
          titel: "Spread",
          text: "Kauf- und Verkaufskurs liegen etwas auseinander. Den Unterschied zahlst du beim Handel mit.",
        },
        {
          titel: "Lagerung",
          text: "Liegen deine Barren im Schließfach, zahlst du Miete dafür. Beim ETC steckt die Lagerung schon in den laufenden Kosten.",
        },
      ]}
    />
    <RText>
      Ein Beispiel mit 500 €: Beim Royal-Mint-ETC sind es {RM.kostenLabel} im Jahr, also {RM_500}.
    </RText>
    <RText>
      Anlagegold ist in Deutschland von der Umsatzsteuer befreit. Bei Silber gilt diese Befreiung nicht, dort zahlst du sie
      beim Kauf von Barren mit.
    </RText>
  </>
);

const SicherText = () => (
  <>
    <RText>
      Der Gold-ETC liegt in deinem Depot wie jedes andere Wertpapier. Geht dein Broker pleite, ziehst du ihn in ein anderes
      Depot um.
    </RText>
    <RText>
      Das Gold selbst liegt im Tresor einer Verwahrstelle. Beim Royal-Mint-ETC ist das die Royal Mint in Wales.
    </RText>
    <RText>
      Bei Barren zu Hause trägst du das Risiko selbst, etwa bei einem Einbruch. Darum nutzen viele dafür ein Schließfach.
    </RText>
    <RText>
      Ein Restrisiko bleibt beim Herausgeber des ETC. Darum zählt, dass hinter jedem Anteil echtes Gold liegt. Bei den ETCs
      in unserem Vergleich ist das so.
    </RText>
    <RText>
      Vor Kursschwankungen schützt dich der ETC nicht. In manchen Jahren fällt der Goldpreis deutlich, und Gold zahlt dir
      keinen laufenden Ertrag.
    </RText>
  </>
);

const SchritteText = () => (
  <>
    <RListe
      punkte={[
        {
          titel: "Schritt 1",
          text: `Wähle ein Depot aus dem Vergleich oben. Bei ${RM_DEPOTS.length} Depots kannst du den Royal-Mint-ETC kaufen.`,
        },
        { titel: "Schritt 2", text: "Eröffne das Depot beim Anbieter. Lehne Zinsen und Kredit ab, wo er sie anbietet." },
        { titel: "Schritt 3", text: "Überweise Geld von deinem Girokonto auf das Verrechnungskonto des Depots." },
        { titel: "Schritt 4", text: `Such in der App nach der ISIN ${RM.isin} oder nach dem Namen des ETCs.` },
        { titel: "Schritt 5", text: "Kaufe einmal oder richte einen Sparplan ein, wenn dein Depot das für den ETC anbietet." },
      ]}
    />
    {/* SEO118 Runde 13: Auslieferung aus dem Basisprospekt der HANetf ETC Securities plc vom 08.09.2026 (schriftlicher Antrag, Gebühr in Höhe der Kosten „not greater
        than €600“, Lieferung auf ein Goldkonto loco London) und dem HANetf-Artikel vom 18.02.2024 (Barren oder Münzen nach Hause), gelesen 09.12.2026. */}
    <RText>
      Willst du später das echte Gold, stellst du beim Herausgeber HANetf einen schriftlichen Antrag. Die Gebühr liegt bei höchstens 600&nbsp;€. Kleinere Anleger können sich
      Barren oder Münzen auch nach Hause liefern lassen. Alle Daten zum ETC stehen auf der Seite zum{" "}
      <Link to={RM_PFAD} className="font-semibold text-primary hover:underline">
        Royal-Mint-ETC
      </Link>
      .
    </RText>
    <RText>
      Alle Halal-Anlagen je Broker, also auch ETFs und Sukuk, findest du im{" "}
      <Link to="/vergleich/depot" className="font-semibold text-primary hover:underline">
        Depot-Vergleich
      </Link>
      .
    </RText>
  </>
);

/**
 * SEO93-04 (Elias 01.12.2026, „wie bei Finanzfluss“): H1 mit Jahr, darunter die Unterzeile mit dem Monat des Updates. Der Rahmen „Halal Gold
 * kaufen“ bleibt vorn (Vault data/seo/SEITENKARTE.tsv; „in gold investieren“ gehört /blog/halal-gold-kaufen, h4-chance-je-seite). Damals
 * ohne Doppelpunkt in H1 und Title; seit 02.12. ist der Doppelpunkt wieder erlaubt (Elias SEO99-17: „Darf der Doppelpunkt wieder in die
 * Titel? Na klar“, Regelbuch seo-und-blog, Nie Z. 144).
 * SEO106: Semrush schlägt „goldsparplan vergleich“ (260, KD 28) für Title und H1 vor. Nicht übernommen: Die Seite rankt Depots für Gold- und
 * Silber-ETCs; Goldsparpläne (Auvesta, SOLIT, INAIA) stehen nur als einer der drei Wege ohne Rangfolge und in der FAQ, nicht im Vergleich.
 * Title und H1 bleiben, die Meta ist auf 150 bis 160 Zeichen gekürzt („in Euro“ weg, vorher 166).
 * SEO106 K-Titel (Vault data/seo/quellen/semrush-2026-12/beitragsplan/titel/titel.tsv, variante_1): Title und H1 tragen jetzt das Adresswort
 * „Edelmetalle kaufen“ (3.600 Suchen; Regelbuch seo-und-blog, Nie: „Titel und Link nie mit abweichendem Namen“). „Halal Gold kaufen“ gehört dem
 * Blogbeitrag /blog/halal-gold-kaufen (D24, D36). Meta, Anker, Fuß und Menü ziehen mit, damit die Seite einen Namen hat.
 * SEO106 K-Korr2 (Prüfung 4, S9): „im Depot Vergleich“ ist kein deutscher Ausdruck, jetzt „im Depot-Vergleich“ (59 Zeichen).
 * SEO117 Runde 5 (On Page SEO Checker 08.12.2026, Vault data/seo/seo117/semrush-opsc-ideen.md): Title und H1 trugen keines der drei Zielwörter des Checkers
 * (gold etc, goldsparplan, goldsparplan vergleich). Übernommen ist nur „gold etc“ (3.600 Suchen, KD 36): Es ist Nebenwort dieser Seite (Karte
 * vergleich-edelmetalle.seo.json), die Seite rankt Depots für Gold-ETCs und erklärt „Was ist ein Gold-ETC?“. Nicht übernommen sind „goldsparplan“ und
 * „goldsparplan vergleich“: Beide gehören /blog/goldsparplan (Hauptwort „goldsparplan“ 2.400; „goldsparplan vergleich“ seit Prüfung SEO117 R1 MUSS 1 auf der
 * Karte goldsparplan.seo.json, der Beitrag ist selbst der Goldsparplan-Vergleich mit Depots). Ein „Goldsparplan“ hier im Title würde mit dem Beitrag um
 * dasselbe Wort kämpfen. „Edelmetalle kaufen“ bleibt vorn (Adresswort, Test vergleichTitelZielwort). Title 57 Zeichen.
 */
const SEO_TITEL = "Edelmetalle kaufen 2026: Gold-ETC und Silber im Vergleich";

const KRITERIEN = [
  {
    titel: "Ohne Zinsen nutzbar",
    text: "Liegt dein Guthaben ohne Zins, oder lassen sich die Zinsen abschalten? Nur solche Depots stehen in diesem Vergleich.",
  },
  {
    titel: "Royal Mint kaufbar",
    text: "Kannst du dort unsere Nummer 1 bei Gold kaufen? Diese Depots stehen in der Liste vorn.",
  },
  {
    titel: "Gold, Silber und alles andere",
    text: `Wie viele der ${METALLE} weiteren Gold- und Silber-ETCs aus unserem Halal-Anlagen-Vergleich kannst du dort kaufen? Das zählt die Hälfte. Die andere Hälfte: Bekommst du im selben Depot auch Halal-ETFs und Sukuk? Gold gehört zum Anlegen, du brauchst dafür kein zweites Depot.`,
  },
  {
    titel: "Kosten pro Kauf",
    text: "Was kostet dich ein Kauf? Es zählen Depotgebühr, Orderkosten, Steuerabführung, Handelsplätze, Kundenservice-Wege und der Sitz der depotführenden Bank, die letzten drei nur mit Beleg vom Anbieter.",
  },
];

/* SEO112 (Prüfer B 15): „Ist Gold kaufen halal?“ und „Wie viel Gold sollte man haben?“ gehören /blog/halal-gold-kaufen, „Goldsparplan mit Shariah-Zertifikat“ gehört /blog/goldsparplan (R7.4, beide verlinkt). */
const FAQ = [
  {
    frage: "Wie entsteht die Reihenfolge?",
    antwort:
      `Zuerst stehen die Depots, bei denen du unsere Nummer 1 bei Gold kaufen kannst. Dann besteht die Note je zur Hälfte aus Halal-Anlagen und aus den Kosten pro Kauf. Im Halal-Teil zählt zur Hälfte, wie viele der Gold- und Silber-ETCs wir beim Anbieter einzeln belegt haben, und zur Hälfte, wie viele Halal-ETFs und Sukuk du im selben Depot bekommst. Platz 1 bekommt kein Depot, das dir ab Start einen Kredit einräumt. ${UNABHAENGIG_SATZ}`,
  },
  {
    frage: "Welcher Gold-ETC ist eure Nummer 1?",
    antwort:
      "Der Gold-ETC der Royal Mint von HANetf (ISIN XS2115336336). Das Gold liegt im Tresor der Royal Mint in Wales, du kannst es dir als Barren oder Münzen ausliefern lassen, und jedes Jahr gibt es ein Shariah-Zertifikat. Kaufen kannst du ihn unter anderem bei Traders Place, Scalable Capital und Smartbroker+.",
  },
  {
    frage: "Ist ein Gold-ETC halal?",
    antwort:
      "Die Gold-ETCs in diesem Vergleich haben ein Shariah-Zertifikat: Hinter ihnen liegt echtes Gold im Tresor. Ob das als Übergabe reicht, sehen Gelehrte unterschiedlich.",
  },
  {
    frage: "Was ist mit Xetra-Gold und EUWAX Gold II?",
    antwort:
      "Beide sind Schuldverschreibungen. Du kaufst nicht Gold, sondern einen Anspruch auf Lieferung von Gold gegen den Herausgeber. Metall liegt zwar im Tresor, aber zwischen dir und dem Barren steht ein Versprechen. Ein Gutachten eines Gelehrtengremiums haben wir für keines der beiden gefunden. Deshalb stehen sie nicht im Vergleich. Wer diesen Weg trotzdem geht, sollte ihn mit einem Gelehrten besprechen.",
  },
  {
    frage: "Welcher Gold-ETC lässt sich ausliefern?",
    antwort:
      "Von den zertifizierten Gold-ETCs kommt nur einer bis zu dir nach Hause: der ETC der Royal Mint. Das Gold liegt im Tresor der Royal Mint in Wales statt bei einer Bank, und Privatanleger können sich Barren und Münzen ausliefern lassen. Bei Invesco geht das Gold nur auf ein Goldkonto in London, bei WisdomTree Core und Swiss Gold erst ab 1 Kilogramm an eine Bank. Der Anspruch zählt auch für die Steuer: Gibt ein Papier Anspruch auf Lieferung von Gold und ist es voll mit Gold gedeckt, ist der Gewinn nach einem Jahr steuerfrei wie bei einem Barren (Bundesfinanzhof, VIII R 35/14 vom 12.05.2015 und VIII R 7/17 vom 16.06.2020). Der Verkaufsprospekt des Royal-Mint-ETC rechnet für Privatanleger in Deutschland genau damit. Keine Steuerberatung.",
  },
  {
    frage: "Ist Platin halal?",
    antwort:
      "Für Platin und Palladium gilt die Sonderregel von Gold und Silber nicht. Sie werden wie gewöhnliche Waren behandelt, eine spätere Lieferung ist also kein Problem. Physisch hinterlegte Platin- und Palladium-Produkte mit Prüfbericht stehen in unserer Anlagen-Datenbank.",
  },
  /* SEO118 Runde 10, A3b: „in edelmetalle investieren“ 260 (KD 23, Growth Actions B #6), Google schlägt es vor. Erster Satz nennt die zwei Wege dieser Seite
     (Abschnitt „Physisches Gold oder Gold im Depot?“), die Bedingung steht wortgleich dort, der Name vorn kommt aus den Daten. Kein Link auf den Anker
     #drei-wege: Die Seite scrollt bei einem Link auf denselben Pfad nicht zum Anker (App.tsx), darum der Abschnitt mit Namen. */
  ...(SIEGER_DER_SEITE
    ? [
        {
          frage: "Wie kann ich als Muslim in Edelmetalle investieren?",
          antwort: `In Edelmetalle investieren kannst du als Muslim auf zwei Arten: als ETC im Depot oder als Barren und Münzen beim Händler. Für Muslime gilt bei beiden dieselbe Bedingung: Zahlung und Übergabe müssen zusammenfallen. Was das je Weg heißt, steht oben unter „Drei Wege zu Gold und Silber“. Im Depot liegt in diesem Vergleich ${SIEGER_DER_SEITE.name} vorn.`,
        },
      ]
    : []),
  /* SEO118 Runde 10, A3c: „edelmetalldepot vergleich“ 90 (KD 16, Growth Actions A 11), Google schlägt „edelmetalldepot“ mit „vergleich“ und „sinnvoll“ vor.
     Erster Satz trennt das Edelmetalldepot beim Händler vom Wertpapierdepot mit ETC; die Bedingung wie oben. */
  {
    frage: "Was ist ein Edelmetalldepot?",
    antwort:
      "Ein Edelmetalldepot ist ein Lager für echtes Metall: Du kaufst Barren bei einem Händler oder einer Bank, und sie verwahren sie für dich im Tresor. Ein Wertpapierdepot mit Gold- und Silber-ETCs ist etwas anderes, dort kaufst du Wertpapiere, hinter denen Metall im Tresor liegt. Dieser Vergleich zeigt die Wertpapierdepots.",
  },
  {
    frage: "Sind Rohstoff-ETFs halal?",
    antwort:
      "In aller Regel nicht. Breite Rohstofffonds halten Terminkontrakte und rollen sie weiter, statt die Ware zu kaufen. Es wird nie geliefert und nie übernommen, dazu kommen Zinsen auf die hinterlegten Sicherheiten. Wer an Rohstoffen beteiligt sein will, kommt über geprüfte Aktien-ETFs an die Unternehmen dahinter.",
  },
];

/**
 * Aufbau wie Depot und Girokonto (VG24-02, Elias 03.12.2026: „Warum sieht der Halal Gold kaufen Vergleich anders aus als die anderen? Das ist ein
 * bisschen verwirrend.“): am Laptop der Kopf wie Finanzfluss mit zwei Kennzahlen, Autor und dem schmalen hellblauen Kasten der Nummer 1, am Handy
 * dieselben Karten wie im Depot-Vergleich. Die vier Kacheln zeigen, was hier zählt: Royal Mint, Gold, Silber, Kosten pro Order. Inhalt,
 * Filter und Rangfolge unverändert.
 */
const KACHELN = {
  kacheln: [
    { key: "royalMint", label: "Royal Mint Gold-ETC" },
    { key: "gold", label: "Gold-ETCs" },
    { key: "silber", label: "Silber-ETCs" },
    { key: "orderkosten", label: "Kosten pro Order" },
  ],
};

/** Die Nummer 1 der Seite, dieselbe wie im Kasten oben, läuft im Beschreibungsblock rechts mit wie im Depot-Vergleich (VG24-02). */
const SIEGER = siegerDerSeite(edelmetallAnzeige, "edelmetall", EDELMETALL_FINANZ_MAX);

const VergleichEdelmetalle = () => (
  <VergleichsSeite
    pfad="/vergleich/edelmetalle"
    brotkrumen="Edelmetalle"
    titel="Edelmetalle kaufen 2026: Gold-ETC und Silber im Depot"
    untertitel={`Die besten Depots für Gold und Silber ${UPDATE_MONAT}`}
    seoTitel={SEO_TITEL}
    seoText={`Edelmetalle kaufen 2026: ${edelmetallAnzeige.length} Depots im Vergleich, ohne Zinsen nutzbar, mit geprüften Gold- und Silber-ETCs, dem Gold-ETC der Royal Mint und den Kosten pro Kauf.`}
    einheit="Depots"
    vorn={vornEdelmetalle}
    einleitung={(vorn) => <>{einleitungAbsaetze(einleitungEdelmetalle(), vorn).map((t) => <p key={t}>{t}</p>)}</>}
    zeilen={EDELMETALL_ZEILEN}
    anbieter={edelmetallAnzeige}
    ansichtAlle={edelmetallVergleich}
    tabelleWieDepot
    depot={KACHELN}
    sortiertNach={`Depots, bei denen du den Royal Mint Gold-ETC kaufen kannst, stehen vorn. Danach zählen Halal-Anlagen und Kosten pro Kauf je zur Hälfte. Platz 1 bekommt kein Depot, das dir ab Start einen Kredit einräumt.`}
    kategorie="edelmetall"
    finanzMax={EDELMETALL_FINANZ_MAX}
    filter={EDELMETALL_FILTER}
    stand={juengsterStand(edelmetallAnzeige, "14.09.2026")}
    standHinweis="Gold- und Silberpapiere geprüft, Konditionen vom 14.09.2026"
    aktualisiert="09.12.2026"
    quellenHinweis="Kosten und Konditionen: Finanzfluss-Vergleich (Daten: Biallo), Stand 14.09.2026. Gold- und Silberpapiere: je Papier beim Anbieter geprüft, Shariah-Zertifikate in der Anlagen-Datenbank."
    kriterien={KRITERIEN}
    kriterienTitel="Worauf wir achten"
    faq={FAQ}
    ratgeber={
      <BeschreibungsBlock
        abschnitte={[
          /* B4b: Frage, wie Leute sie einer KI stellen (ki-fragen-kaufnah.tsv Nr. 13), als H2 mit Antwortsatz aus den Daten. */
          ...goldKiFragen().map((f, i) => ({
            id: f.id,
            titel: f.kurz ?? f.frage,
            ueberschrift: f.frage,
            inhalt:
              i === 0 ? (
                <>
                  <RText>{f.antwort}</RText>
                  <AnbieterTabelle />
                  <RKurzGesagt punkte={kurzGesagt()} />
                </>
              ) : (
                <RText>{f.antwort}</RText>
              ),
          })),
          { id: "was-ist-ein-gold-etc", titel: "Was ist ein Gold-ETC?", inhalt: <GoldEtcText /> },
          { id: "physisch-oder-depot", titel: "Physisch oder im Depot?", ueberschrift: "Physisches Gold oder Gold im Depot?", inhalt: <PhysischText /> },
          { id: "drei-wege", titel: "Drei Wege zu Gold und Silber", inhalt: <WegeText /> },
          { id: "kosten-goldkauf", titel: "Kosten beim Goldkauf", inhalt: <KostenText /> },
          { id: "welches-depot-gold", titel: "Welches Depot passt?", ueberschrift: "Welches Depot für Gold passt zu dir?", inhalt: <WasPasstText /> },
          { id: "gold-sicher", titel: "Wie sicher ist Gold im Depot?", inhalt: <SicherText /> },
          { id: "gold-kaufen-schritte", titel: "Schritt für Schritt", ueberschrift: "Gold kaufen im Depot Schritt für Schritt", inhalt: <SchritteText /> },
          { id: "silber-platin-rohstoffe", titel: "Silber, Platin und Rohstoffe", ueberschrift: "Silber, Platin und die anderen Rohstoffe", inhalt: <RohstoffeText /> },
          { id: "fragen-beim-haendler", titel: "Die drei Fragen beim Händler", inhalt: <HaendlerText /> },
        ]}
        kriterienTitel="So vergleichen wir die Depots für Gold"
        kriterien={KRITERIEN}
        faq={FAQ}
        nummerEins={SIEGER}
      />
    }
    weiterlesen={[
      /* SEO107 (05-system.md Regel 26): die Gold-Wissensbeiträge des Bündels zuerst, Name und Satz aus dem Beitragsregister (Linktext = Titel der Zielseite).
         /blog/goldsparplan (N02) kommt dazu, sobald es die Seite gibt. */
      ...registerKarten("/blog/halal-gold-kaufen", "/blog/goldsparplan", "/blog/nisab"),
      { to: "/halal-anlagen", name: "Halal-Anlagen-Datenbank", text: "Jede Anlage mit ISIN, Kosten und dem Nachweis der Prüfstelle." },
      // SEO106 (Linkplan): Satz aus dem Beitragsregister (wissenBeitraege).
      { to: "/blog/zakat-auf-aktien-etf-krypto", name: beitragName("/blog/zakat-auf-aktien-etf-krypto"), text: "Rechne aus, was dein Depot an Zakat kostet." },
    ]}
    schluss="Diese Seite ist keine Anlageberatung und keine Fatwa. Sie gibt bekannte Positionen wieder, bei Gold als Wertpapier und bei Sparplänen gibt es abweichende Auffassungen. Investitionen in Wertpapiere sind mit Risiken verbunden, bis hin zum Totalverlust. Steuerliche Angaben sind keine Steuerberatung."
  />
);

export default VergleichEdelmetalle;
