import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { Check } from "lucide-react";
import { AnbieterLogo } from "@/components/AnbieterLogo";
import { VergleichsSeite } from "@/components/vergleich/VergleichsSeite";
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
import { BeschreibungsBlock } from "@/components/vergleich/BeschreibungsBlock";
import { RListe, RText } from "@/components/vergleich/VergleichsRatgeber";
import { UPDATE_MONAT } from "@/data/vergleichUpdate";

/**
 * Edelmetalle im Vergleich (Elias, 06.10.2026): dieselben Depots wie im Depot-Vergleich, noch
 * einmal nach Gold und Silber gerankt. Darunter die drei Wege, bei denen echtes Metall übergeben
 * wird. Die Wege werden nicht gerankt: Bei Gold entscheidet die Bauart des Geschäfts über die
 * Zulässigkeit, nicht der Name auf der Rechnung.
 */

const METALLE = GOLD_ISINS.length + SILBER_ISINS.length;

/**
 * Unsere Nummer 1 bei Gold (Elias, 04.11.2026). Die Depots kommen aus der Liste unten: nur, wo der
 * Kauf beim Anbieter belegt ist (anlagenKaufbar.ts). Steuer: BFH, Urteil VIII R 7/17 vom 16.06.2020.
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
const RM_GRUENDE = ["Barren und Münzen lieferbar", "Shariah-zertifiziert", "Gewinn nach 1 Jahr steuerfrei"];

const NummerEinsGold = () => (
  <section aria-labelledby="nummer-eins-gold" className="rounded-lg border border-border bg-card p-4 md:p-5">
    <p className="text-[13px] font-semibold uppercase tracking-wide text-violet">Unsere Nummer 1</p>
    <h2 id="nummer-eins-gold" className="mt-1 text-[20px] font-bold leading-snug text-foreground md:text-[22px]">
      Unser Favorit für Gold
    </h2>
    <p className="mt-1 text-[14px] text-muted-foreground">
      <Link to={RM_PFAD} className="font-semibold text-foreground underline underline-offset-[3px] hover:text-primary">
        Royal Mint Gold-ETC
      </Link>{" "}
      · {RM.anbieter} · <span className="hidden md:inline">ISIN {RM.isin} · </span>
      {RM.kostenLabel} im Jahr
    </p>
    <ul className="mt-2 space-y-1 md:mt-3 md:space-y-1.5">
      {RM_GRUENDE.map((g) => (
        <li key={g} className="flex items-center gap-2 text-[15px] text-foreground md:text-[16px]">
          <Check className="h-[18px] w-[18px] shrink-0 text-success" aria-hidden />
          {g}
        </li>
      ))}
    </ul>
    {/* Am Handy nur die Logos, damit die erste Anbieterkarte im ersten Schirm bleibt. Ohne Sparplan-Marke (Elias, 04.11.2026, SEO51: „erstmal egal, mach erstmal nur, dass sie da angeboten werden“). */}
    <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2 md:mt-4 md:block">
      <p className="text-[14px] font-semibold text-foreground">Kaufbar bei</p>
      <ul className="flex flex-wrap items-center gap-x-2 gap-y-2 md:mt-2 md:gap-x-4">
        {RM_DEPOTS.map((a) => (
          <li key={a.name} className="flex items-center gap-2 text-[15px] text-foreground">
            <AnbieterLogo name={a.name} domain={a.domain} klein />
            <span className="sr-only md:not-sr-only">{a.name}</span>
          </li>
        ))}
      </ul>
    </div>
    <Link
      to={RM_PFAD}
      className="mt-3 inline-block md:mt-4 text-[15px] font-semibold text-primary hover:underline"
    >
      Kosten, Kurs und Zertifikat ansehen
    </Link>
  </section>
);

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

const RohstoffeText = () => (
  <>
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
        Halal Gold kaufen
      </Link>
      .
    </RText>
  </>
);

/**
 * SEO93-04 (Elias 01.12.2026, „wie bei Finanzfluss“): H1 mit Jahr, darunter die Unterzeile mit dem Monat des Updates. Der Rahmen „Halal Gold
 * kaufen“ bleibt vorn (Vault data/seo/SEITENKARTE.tsv; „in gold investieren“ gehört /blog/halal-gold-kaufen, h4-chance-je-seite). Kein Doppelpunkt
 * mehr in H1 und Title (Regelbuch seo-und-blog, Nie: „Titel nie mit Doppelpunkt“).
 */
const SEO_TITEL = "Halal Gold kaufen im Depot Vergleich 2026 | finanzmuslim";

const KRITERIEN = [
  {
    titel: "Ohne Zinsen nutzbar",
    text: "Liegt dein Guthaben ohne Zins, oder lassen sich die Zinsen abschalten? Nur solche Depots stehen in diesem Vergleich.",
  },
  {
    titel: "Royal Mint kaufbar",
    text: "Kannst du dort unsere Nummer 1 bei Gold kaufen? Diese Depots stehen in der Liste vorne.",
  },
  {
    titel: "Gold, Silber und alles andere",
    text: `Wie viele der ${METALLE} weiteren Gold- und Silber-ETCs aus unserem Halal-Anlagen-Vergleich kannst du dort kaufen? Das zählt die Hälfte. Die andere Hälfte: Bekommst du im selben Depot auch Halal-ETFs und Sukuk? Gold gehört zum Anlegen, du brauchst dafür kein zweites Depot.`,
  },
  {
    titel: "Kosten pro Kauf",
    text: "Was kostet dich ein Kauf? Es zählen Depotgebühr, Orderkosten, Handelsplätze, Steuerabführung, Service und App.",
  },
];

const FAQ = [
  {
    frage: "Ist Gold kaufen halal?",
    antwort:
      "Ja, mit einer Bedingung: Zahlung und Übergabe müssen zusammenfallen. Du zahlst und bekommst das Gold. Gold auf Raten, Gold mit später Lieferung und Wetten auf den Goldpreis erfüllen das nicht.",
  },
  {
    frage: "Wie entsteht die Reihenfolge?",
    antwort:
      `Depots, bei denen du unsere Nummer 1 bei Gold kaufen kannst, stehen vorn. Danach besteht die Note je zur Hälfte aus Halal-Anlagen und aus den Kosten pro Kauf. Im Halal-Teil zählt zur Hälfte, wie viele der Gold- und Silber-ETCs wir beim Anbieter einzeln belegt haben, und zur Hälfte, wie viele Halal-ETFs und Sukuk du im selben Depot bekommst. Wie viel wir an einem Depot verdienen, zählt nie.`,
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
    frage: "Gibt es einen Goldsparplan mit Shariah-Zertifikat?",
    antwort:
      "Ja, wir haben einen gefunden. INAIA aus Deutschland lässt seinen Gold- und Silbersparplan von Minhaj Shari'ah Financial Advisory in Dubai nach den AAOIFI-Kriterien prüfen, das Metall lagert in Deutschland und der Schweiz und wird auf Wunsch ausgeliefert. Für Auvesta und SOLIT, die bekanntesten deutschen Anbieter, haben wir keinen Nachweis gefunden.",
  },
  {
    frage: "Welcher Gold-ETC lässt sich ausliefern?",
    antwort:
      "Von den zertifizierten kennen wir einen: den ETC der Royal Mint. Das Gold liegt im Tresor der Royal Mint in Wales statt bei einer Bank, und Privatanleger können sich Barren und Münzen ausliefern lassen. Das ist auch steuerlich der Unterschied: Gibt ein Papier Anspruch auf Lieferung von Gold, ist der Gewinn nach einem Jahr steuerfrei wie bei einem Barren (Bundesfinanzhof, Urteil VIII R 7/17 vom 16.06.2020). Keine Steuerberatung.",
  },
  {
    frage: "Ist Platin halal?",
    antwort:
      "Für Platin und Palladium gilt die Sonderregel von Gold und Silber nicht. Sie werden wie gewöhnliche Waren behandelt, eine spätere Lieferung ist also kein Problem. Physisch hinterlegte Platin- und Palladium-Produkte mit Prüfbericht stehen in unserer Anlagen-Datenbank.",
  },
  {
    frage: "Sind Rohstoff-ETFs halal?",
    antwort:
      "In aller Regel nicht. Breite Rohstofffonds halten Terminkontrakte und rollen sie weiter, statt die Ware zu kaufen. Es wird nie geliefert und nie übernommen, dazu kommen Zinsen auf die hinterlegten Sicherheiten. Wer an Rohstoffen beteiligt sein will, kommt über geprüfte Aktien-ETFs an die Unternehmen dahinter.",
  },
  {
    frage: "Wie viel Gold sollte man haben?",
    antwort:
      "Dazu geben wir keine Empfehlung ab, das wäre Anlageberatung. Was sich sagen lässt: Gold wirft nichts ab, es zahlt keine Miete und keinen Gewinn. Es ist ein Wertspeicher, kein Einkommen. Und auf den Bestand fällt jedes Jahr Zakat an.",
  },
];

const VergleichEdelmetalle = () => (
  <VergleichsSeite
    pfad="/vergleich/edelmetalle"
    brotkrumen="Edelmetalle"
    titel="Halal Gold kaufen 2026"
    untertitel={`Die besten Depots für Gold und Silber ${UPDATE_MONAT}`}
    seoTitel={SEO_TITEL}
    seoText={`Halal Gold kaufen 2026: ${edelmetallAnzeige.length} Depots im Vergleich, ohne Zinsen nutzbar, mit geprüften Gold- und Silber-ETCs, Favorit Royal Mint und den Kosten pro Kauf in Euro.`}
    einheit="Depots"
    einleitung={
      <>
        <p>
          Gold und Silber kaufst du im Depot als Wertpapier, das physisch hinterlegt ist: Hinter
          jedem Anteil liegen Barren im Tresor. Beim{" "}
          <Link to={RM_PFAD} className="font-semibold text-primary hover:underline">
            Royal-Mint-ETC
          </Link>{" "}
          kannst du dir das Gold sogar als Barren oder Münze ausliefern lassen.
        </p>
        <p>
          Für Muslime entscheiden zwei Punkte: Liegt dein Geld dort ohne Zinsen, und welche Gold-
          und Silberpapiere mit Shariah-Zertifikat kannst du dort kaufen? Alle Halal-Anlagen je
          Broker stehen im{" "}
          <Link to="/vergleich/depot" className="font-semibold text-primary hover:underline">
            Depot-Vergleich
          </Link>
          .
        </p>
      </>
    }
    zeilen={EDELMETALL_ZEILEN}
    anbieter={edelmetallAnzeige}
    ansichtAlle={edelmetallVergleich}
    sortiertNach={`Depots mit Royal Mint stehen vorn. Danach zählen Halal-Anlagen und Kosten pro Kauf je zur Hälfte. Was wir an einem Depot verdienen, zählt nie.`}
    kategorie="edelmetall"
    finanzMax={EDELMETALL_FINANZ_MAX}
    filter={EDELMETALL_FILTER}
    stand={juengsterStand(edelmetallAnzeige, "14.09.2026")}
    standHinweis="Gold- und Silberpapiere geprüft, Konditionen vom 14.09.2026"
    quellenHinweis="Kosten und Konditionen: Finanzfluss-Vergleich (Daten: Biallo), Stand 14.09.2026. Gold- und Silberpapiere: je Papier beim Anbieter geprüft, Shariah-Zertifikate in der Anlagen-Datenbank."
    kriterien={KRITERIEN}
    kriterienTitel="Worauf wir achten"
    vorneweg={<NummerEinsGold />}
    faq={FAQ}
    ratgeber={
      <BeschreibungsBlock
        abschnitte={[
          { id: "drei-wege", titel: "Drei Wege zu Gold und Silber", inhalt: <WegeText /> },
          { id: "silber-platin-rohstoffe", titel: "Silber, Platin und Rohstoffe", ueberschrift: "Silber, Platin und die anderen Rohstoffe", inhalt: <RohstoffeText /> },
          { id: "fragen-beim-haendler", titel: "Die drei Fragen beim Händler", inhalt: <HaendlerText /> },
        ]}
        kriterienTitel="So vergleichen wir die Depots für Gold"
        kriterien={KRITERIEN}
        faq={FAQ}
      />
    }
    weiterlesen={[
      { to: "/blog/halal-gold-kaufen", name: "Halal Gold kaufen", text: "Fünf Wege von Barren bis Gold-ETC." },
      { to: "/blog/nisab", name: "Nisab verstehen", text: "Welche der beiden Grenzen für dich gilt." },
      { to: "/halal-anlagen", name: "Halal-Anlagen-Datenbank", text: "Jede Anlage mit ISIN, Kosten und dem Nachweis der Prüfstelle." },
    ]}
    schluss="Diese Seite ist keine Anlageberatung und keine Fatwa. Sie gibt bekannte Positionen wieder, bei Gold als Wertpapier und bei Sparplänen gibt es abweichende Auffassungen. Investitionen in Wertpapiere sind mit Risiken verbunden, bis hin zum Totalverlust. Steuerliche Angaben sind keine Steuerberatung."
  />
);

export default VergleichEdelmetalle;
