import AuswanderungsRechner from "@/components/AuswanderungsRechner";
import RechnerSeite from "@/components/RechnerSeite";
import Seo, { calculatorJsonLd, faqJsonLd } from "@/components/Seo";
import { Link } from "react-router-dom";
import { alleQuellen } from "@/data/auswandern";
import { ANKER_VERGLEICH } from "@/data/ankertexte";
import { beitragName } from "@/data/wissenBeitraege";

/**
 * /auswanderungsrechner
 *
 * Drei Länder, vier Angaben, ein Bild. Der Rechner selbst steht in
 * components/AuswanderungsRechner, die Daten mit Quellen in data/auswandern.
 */

const faq = [
  {
    q: "Wie rechnet der Auswanderungsrechner die Kaufkraft?",
    a: "Er teilt dein Netto durch das Preisniveau des Ziellands im Verhältnis zu Deutschland. Das Preisniveau kommt aus zwei Weltbank-Reihen von 2024: dem Kaufkraftparitäts-Faktor für den privaten Konsum und dem Wechselkurs. Ein Land mit Preisniveau 50 Prozent macht aus 3.000 Euro ein Lebensgefühl von 6.000 Euro.",
  },
  {
    q: "Warum ist Dubai teurer, als der Rechner sagt?",
    a: "Weil das Preisniveau ein Landesdurchschnitt ist. Dubai und Istanbul liegen über dem Schnitt ihres Landes, vor allem bei Mieten. Wer in die Großstadt zieht, rechnet mit weniger Ersparnis. Wir nennen bewusst keine Stadtzahlen, weil es dafür keine amtliche Quelle gibt.",
  },
  {
    q: "Was ist die Wegzugsbesteuerung?",
    // SEO106 (Umbau-Karte auswanderungsrechner): Wortlaut nach § 6 Abs. 1 Satz 1 Nr. 1 AStG („Beendigung der unbeschränkten Steuerpflicht infolge der Aufgabe des Wohnsitzes oder des gewöhnlichen Aufenthalts“), Quelle astg6 in data/auswandern.ts.
    a: "Wer eine wesentliche Beteiligung hält, also mindestens 1 Prozent an einer Kapitalgesellschaft, und beim Wegzug ins Ausland Deutschland verlässt, wird so besteuert, als hätte er die Anteile verkauft, ohne dass Geld fließt. Steuerlich heißt das fiktiver Veräußerungsgewinn. Wegzug heißt: Du gibst Wohnsitz und gewöhnlichen Aufenthalt in Deutschland auf und bist hier nicht mehr unbeschränkt steuerpflichtig. Seit der Neuregelung gilt das auch für Fonds- und ETF-Anteile ab 500.000 Euro Anschaffungskosten. Die Steuer kann in sieben zinslosen Jahresraten gezahlt werden und entfällt bei Rückkehr innerhalb von sieben Jahren.",
  },
  {
    q: "Was bedeutet die zehnjährige Nachwirkung?",
    a: "Deutsche Staatsangehörige, die in ein Gebiet mit niedriger Besteuerung ziehen und wesentliche wirtschaftliche Interessen in Deutschland behalten, bleiben nach § 2 AStG zehn Jahre lang erweitert beschränkt steuerpflichtig. Die VAE und Saudi-Arabien erheben auf Gehälter keine Einkommensteuer und fallen darunter, die Türkei mit ihrem progressiven Tarif nicht.",
  },
  {
    q: "Kann ich mein Depot mitnehmen?",
    a: "Bei den großen deutschen Neobrokern nicht. Scalable Capital beendet die Geschäftsbeziehung bei Umzug außerhalb der EU, Trade Republic setzt einen Wohnsitz in den Ländern voraus, in denen es tätig ist. Vor dem Umzug wird das Depot übertragen oder verkauft, und ein Verkauf ist ein steuerpflichtiger Vorgang.",
  },
  {
    q: "Bekomme ich meine deutsche Rente im Ausland?",
    a: "Grundsätzlich ja, die Rentenversicherung zahlt auch ins Ausland. Bestimmte Versicherungszeiten werden aber nur in EU-Staaten gezahlt, und eine Erwerbsminderungsrente wegen des verschlossenen Arbeitsmarkts kann entfallen. Mit der Türkei besteht ein Sozialversicherungsabkommen, mit den VAE und Saudi-Arabien nicht. Der Umzug soll zwei Monate vorher gemeldet werden.",
  },
  {
    q: "Ist das eine Steuerberatung?",
    a: "Nein. Der Rechner ordnet ein und nennt die Paragraphen, damit du weißt, wonach du fragst. Wer wirklich geht, spricht vorher mit einem Steuerberater, der beide Länder kennt. Jede Zahl auf der Seite hat eine Quelle mit Stand, die Liste steht unter dem Rechner.",
  },
];

const Auswanderungsrechner = () => (
  <>
    <Seo
      title="Auswanderungsrechner: auswandern in die Türkei oder Dubai"
      description="Auswanderungsrechner: Sieh, wie weit dein Netto beim Auswandern in die Türkei oder nach Dubai reicht und wann die Wegzugssteuer greift. Jede Zahl mit Quelle."
      path="/auswanderungsrechner"
      brotkrumen={[{ name: "Rechner", path: "/rechner" }, { name: "Auswanderungsrechner", path: "/auswanderungsrechner" }]}
      jsonLd={[
        calculatorJsonLd({
          name: "Auswanderungsrechner",
          description:
            "Kostenloser Rechner für die Kaufkraft deines Nettos in der Türkei, den VAE und Saudi-Arabien, mit Wegzugsbesteuerung und Länderfakten.",
          path: "/auswanderungsrechner",
        }),
        faqJsonLd(faq),
      ]}
    />
    <RechnerSeite
      name="Auswanderungsrechner"
      title="Auswanderungsrechner"
      intro={
        <p>
          Der Auswanderungsrechner zeigt, wie weit dein Netto beim Auswandern in die Türkei, nach Dubai oder
          Saudi-Arabien reicht: In der Türkei fühlen sich 3.000 Euro an wie rund 5.950 Euro in Deutschland. Dazu
          die Steuer, die Deutschland beim Wegzug noch will.
        </p>
      }
      unterRechner={
        <>
          <div className="rounded-lg border border-border bg-card p-5 md:p-6">
            <h2 className="text-[19px] font-bold text-foreground">Wie viel ist mein Netto beim Auswandern in die Türkei wert?</h2>
            <p className="mt-2 text-[15px] leading-[24px] text-muted-foreground">
              Die Türkei liegt bei rund 50 Prozent des deutschen Preisniveaus, also fühlen sich 3.000 Euro dort
              an wie rund 5.950 Euro hier. So kommt die Zahl zustande.
            </p>
            <p className="mt-3 rounded-lg border border-border bg-card px-4 py-3 text-[16px] font-semibold leading-[26px] text-foreground md:text-[18px]">
              Netto ÷ (Preisniveau Zielland ÷ Preisniveau Deutschland)
            </p>
            <p className="mt-3 text-[15px] leading-[24px] text-muted-foreground">
              Das Preisniveau eines Landes ist sein Kaufkraftparitäts-Faktor für den privaten Konsum
              geteilt durch den Wechselkurs, beides Weltbank, Datenjahr 2024. Es ist ein Landesdurchschnitt,
              keine Stadtzahl.
            </p>
          </div>
          {/* Quellen zugeklappt: wichtig als Beleg, aber niemand liest die Liste zuerst. */}
          <details className="group rounded-lg border border-border bg-card">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 p-5 md:px-6 [&::-webkit-details-marker]:hidden">
              <h2 className="text-[19px] font-bold text-foreground">Quellen</h2>
              <span className="text-[13px] font-semibold text-primary group-open:hidden">{alleQuellen.length} Quellen zeigen</span>
              <span className="hidden text-[13px] font-semibold text-primary group-open:inline">Schließen</span>
            </summary>
            <div className="px-5 pb-5 md:px-6 md:pb-6">
            <p className="text-[13px] text-muted-foreground">
              Jede Zahl auf dieser Seite kommt aus einer dieser Quellen. Steuerregeln aus dem
              Gesetzestext, Länderfakten von Behörden, Preise von der Weltbank.
            </p>
            <ul className="mt-3 space-y-1.5 text-[13px] leading-relaxed">
              {alleQuellen.map((q) => (
                <li key={q.url}>
                  <a
                    href={q.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary underline decoration-primary/30 underline-offset-[3px] hover:decoration-primary"
                  >
                    {q.name}
                  </a>
                  <span className="text-muted-foreground"> · {q.stand}</span>
                </li>
              ))}
            </ul>
            </div>
          </details>
        </>
      }
      erklaerung={
        <>
          <div>
            <h2 className="text-2xl font-bold text-foreground">Was der Rechner zeigt und was nicht</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              Der Rechner beantwortet eine Frage sauber: Wie viel ist dein heutiges Netto im Zielland
              wert, gemessen an den Preisen dort. Dafür nimmt er die Kaufkraftparität der Weltbank,
              die einzige Quelle, die alle Länder gleich misst und ein Datum trägt. Was er nicht
              kann: die Miete in einem bestimmten Stadtteil, das Schulgeld einer bestimmten Schule,
              den Lohn in einem bestimmten Beruf. Diese Zahlen gibt es nur aus Foren und
              Nutzerdatenbanken, und die veröffentlichen wir nicht.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-foreground">Was will Deutschland beim Wegzug noch von mir?</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              Vor allem die Wegzugsbesteuerung: Deutschland besteuert Anteile beim Wegzug, als hättest du
              sie verkauft. Sie galt lange als Thema für Firmeninhaber. Seit sie auch Fonds- und
              ETF-Anteile ab 500.000 Euro Anschaffungskosten erfasst, trifft sie Leute, die einfach lange
              und viel gespart haben.
            </p>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              Dazu kommen die zehnjährige Nachwirkung für deutsche Staatsangehörige in Niedrigsteuerländern
              und die Tatsache, dass die großen Neobroker das Depot nicht mitziehen lassen. Über Preise und
              Visa reden alle, über diesen Teil kaum jemand, und er ist der teurere. Wer das vorher weiß,
              plant anders. Wohin das Depot dann zieht, findest du hier:{" "}
              <Link to="/vergleich/depot" className="text-primary hover:underline">
                {ANKER_VERGLEICH["/vergleich/depot"]}
              </Link>
              .
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-foreground">Welche Länder rechnet der Auswanderungsrechner?</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              Der Rechner zeigt die Türkei, die VAE und Saudi-Arabien, die drei Ziele, nach denen
              unsere Leser am häufigsten fragen. Sie könnten verschiedener kaum sein: Die Türkei hat ein Abkommen mit
              Deutschland, einen progressiven Steuertarif und eine Währung, die Erspartes frisst. Die
              VAE haben keine Steuer auf Gehälter, aber auch kein Abkommen mehr und einen Aufenthalt,
              der am Arbeitgeber hängt. Saudi-Arabien hat eigene Aufenthaltstitel für Investoren und
              Fachkräfte, keine Lohnsteuer und nur ein Abkommen für Fluggesellschaften. Weitere Länder
              kommen dazu, sobald die Quellen dafür stehen.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-foreground">Was das mit halal zu tun hat</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              Wer auswandert, löst oft sein Depot auf und baut es neu auf. Das ist der Moment, in dem
              man es richtig aufsetzt: geprüfte Anlagen, ein Konto ohne Zinsen, ein Stichtag für die
              Zakat. Welche Anlagen dafür in Frage kommen, steht in der{" "}
              <Link to="/halal-anlagen" className="text-primary hover:underline">
                Halal-Datenbank
              </Link>
              , und wie die Zakat auf ein Depot gerechnet wird, in{" "}
              <Link to="/blog/zakat-auf-aktien-etf-krypto" className="text-primary hover:underline">
                {beitragName("/blog/zakat-auf-aktien-etf-krypto")}
              </Link>
              . Wie du neu anlegst, steht in{" "}
              <Link to="/blog/halal-investieren" className="text-primary hover:underline">
                {beitragName("/blog/halal-investieren")}
              </Link>
              .{" "}
              {/* SEO106 (Linkplan): Zubringer für den Depot- und den Girokonto-Vergleich. K-Korr4 (Prüfung 5, S8): Grammatik („findest du unter Die besten …“). */}
              Konten zeigt der{" "}
              <Link to="/vergleich/girokonto" className="text-primary hover:underline">
                {ANKER_VERGLEICH["/vergleich/girokonto"]}
              </Link>
              .
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-foreground">Häufige Fragen zum Auswandern</h2>
            <div className="mt-5 divide-y divide-border border-y border-border">
              {faq.map((item) => (
                <div key={item.q} className="py-5">
                  <h3 className="font-semibold text-foreground">{item.q}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{item.a}</p>
                </div>
              ))}
            </div>
          </div>
        </>
      }
      weitereRechner={[
        { name: "Inflationsrechner", desc: "was dein Geld auf dem Konto in ein paar Jahren noch wert ist.", to: "/inflationsrechner" },
        { name: "Zakat Rechner", desc: "wie viel Zakat auf dein Vermögen fällt, egal wo du wohnst.", to: "/zakat-rechner" },
        { name: "Renditerechner", desc: "wie dein Vermögen mit geprüften Anlagen wachsen kann.", to: "/renditerechner" },
      ]}
    >
      <AuswanderungsRechner />
    </RechnerSeite>
  </>
);

export default Auswanderungsrechner;
