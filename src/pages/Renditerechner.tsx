import ReturnCalculator from "@/components/ReturnCalculator";
import RechnerSeite from "@/components/RechnerSeite";
import { Link } from "react-router-dom";
import Seo, { calculatorJsonLd, faqJsonLd } from "@/components/Seo";
import { ANKER_VERGLEICH } from "@/data/ankertexte";
import { beitragName } from "@/data/wissenBeitraege";

/**
 * /renditerechner — nutzt jetzt das einheitliche Rechner-Muster (RechnerSeite).
 * Die Rechenlogik in ReturnCalculator ist unveraendert.
 */

const rechnerFaq: { q: string; a: string; link?: { to: string; text: string } }[] = [
  {
    q: "Ist der Renditerechner für halal Investments gedacht?",
    a: "Ja. Der Rechner arbeitet mit Anlageklassen, die in einem islamkonformen Depot vorkommen: Aktien und Aktien-ETFs nach Shariah-Screening, Sukuk, Gold und Silber. Zinsprodukte sind bewusst nicht enthalten.",
  },
  {
    q: "Rechnet der Rechner mit Zinsen?",
    a: "Nein. Es geht um Wertentwicklung von Beteiligungen und Sachwerten, nicht um verzinste Guthaben. Riba ist im islamischen Recht untersagt, deshalb bildet der Rechner bewusst keine Zinsprodukte ab.",
  },
  {
    q: "Sind die Ergebnisse eine Prognose?",
    a: "Nein. Der Rechner zeigt eine Modellrechnung auf Basis der Werte, die du selbst einträgst. Er ist keine Vorhersage und keine Anlageberatung. Kapitalanlagen bergen Risiken.",
  },
  {
    q: "Was ist ein Sukuk?",
    // SEO106 (Umbau-Karte renditerechner, Widerspruch): angeglichen an /blog/sukuk FAQ „Deshalb gilt der Sukuk als islamkonforme Alternative zur Anleihe.“ Satz zu Bauform und Prüfstelle gestrichen (Prüfung 4, M2: kein Gelehrtenbeleg, gegen Elias' Regel „Sukuk ist in sich Halal“, vergleiche-und-rangfolge.md Z. 87).
    a: "Sukuk gelten als islamkonforme Alternative zur Anleihe. Anders als eine Anleihe verbriefen sie keinen verzinsten Kredit, sondern einen Anteil an einem realen Vermögenswert und dessen Erträgen.",
    // Linktext gleich Titel der Zielseite (05-system.md Regel 27, TITLE_TAG in src/pages/wissen/Sukuk.tsx).
    link: { to: "/blog/sukuk", text: beitragName("/blog/sukuk") },
  },
  {
    q: "Mit welcher Rendite rechnet der Rechner?",
    a: "Beim Öffnen mit 6 Prozent im Jahr, die du selbst änderst. Wählst du Anlageklassen, rechnet er mit langfristigen Annahmen: Aktien und ETFs rund 8 Prozent, Gold rund 6 Prozent, Silber rund 5 Prozent, Sukuk rund 3 Prozent im Jahr. Das sind Annahmen, keine Prognosen.",
  },
  {
    q: "Soll ich mit 0 Prozent oder mit Rendite rechnen?",
    a: "Für Geld, das du in unter drei Jahren brauchst, mit 0 Prozent. Es gehört auf ein Konto ohne Zins, wo es nicht schwankt. Für Ziele, die weiter weg sind, kann ein Depot mit geprüften Anlagen mehr bringen, mit dem Risiko, dass es im falschen Moment im Minus steht.",
  },
];

const Renditerechner = () => (
  <>
    <Seo
      title="Renditerechner 2026: was dein Geld ohne Zinsen bringt"
      description="Renditerechner ohne Zinsen: Rechne kostenlos aus, wie dein Vermögen mit geprüften Aktien-ETFs und Sachwerten wachsen kann. Startbetrag und Sparrate eintragen."
      path="/renditerechner"
      brotkrumen={[{ name: "Rechner", path: "/rechner" }, { name: "Renditerechner", path: "/renditerechner" }]}
      jsonLd={[
        calculatorJsonLd({
          name: "Renditerechner",
          description:
            "Kostenloser Rechner für islamkonformen Vermögensaufbau mit Aktien, Sukuk, Gold und Silber.",
          path: "/renditerechner",
        }),
        faqJsonLd(rechnerFaq),
      ]}
    />
    <RechnerSeite
      name="Renditerechner"
      title="Renditerechner"
      intro={
        <p>
          Der Renditerechner zeigt, wie dein Geld mit Aktien-ETFs, Sukuk, Gold und Silber wachsen kann, ohne
          Zinsprodukte. Mit der Annahme von 6 Prozent im Jahr werden 1.000 € Start und 200 € im Monat in 10 Jahren zu 34.286 €.
        </p>
      }
      erklaerung={
        <>
          <div>
            <h2 className="text-2xl font-bold text-foreground">Wie funktioniert Vermögensaufbau über die Zeit?</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              Vermögensaufbau lebt von zwei Dingen: von dem, was du regelmäßig zurücklegst, und von
              der Zeit, die dein Kapital arbeiten kann. Erträge, die du nicht entnimmst, bleiben
              investiert und erwirtschaften selbst wieder Erträge. Deshalb wirken kleine Beträge über
              lange Zeiträume deutlich stärker als große Beträge über kurze Zeiträume. Der Rechner
              macht diesen Effekt sichtbar.{" "}
              {/* SEO106 (Linkplan): Zubringer für den ETF-Sparplan-Vergleich, der Rechner rechnet einen Betrag im Monat.
                  K-Korr4 (Prüfung 5, M1 und S8): Elias' freigegebener Wortlaut (SEO28) statt „Wo du … anlegst, siehst du unter …“. */}
              Das beste Depot, um als Muslim langfristig ein gutes Portfolio aufzubauen, findest du im{" "}
              <Link to="/vergleich/etf-sparplan" className="text-primary hover:underline">
                {ANKER_VERGLEICH["/vergleich/etf-sparplan"]}
              </Link>
              . Wie du startest, steht in{" "}
              <Link to="/blog/halal-investieren" className="text-primary hover:underline">
                {beitragName("/blog/halal-investieren")}
              </Link>
              .
            </p>
          </div>

          {/* SEO106 (Umbau-Karte renditerechner, Länge): Werte beim Öffnen aus ReturnCalculator.tsx (1.000 €, 200 €, 10 Jahre, 6 %), Ergebnis dort gerechnet. */}
          <div>
            <h2 className="text-2xl font-bold text-foreground">Wie viel wird aus 200 € im Monat?</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              Bei 6 Prozent Rendite im Jahr werden aus 1.000 € Startbetrag und 200 € im Monat nach 10 Jahren 34.286 €.
              Eingezahlt hast du dann 25.000 €, also sind es 9.286 € mehr, als du selbst eingezahlt hast.
              Mit 0 Prozent blieben es 25.000 €. Stell auf 20 Jahre, und aus 49.000 € Eingezahltem werden
              93.895 €. Der Rechner startet mit genau diesen Werten. Die 6 Prozent sind eine Annahme zum
              Vergleichen, keine Zusage.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-foreground">Warum heißt es Rendite und nicht Zins?</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              Zins ist eine feste Vergütung dafür, dass Geld verliehen wird, unabhängig davon, ob
              damit etwas erwirtschaftet wird. Genau das ist Riba und im islamischen Recht untersagt.
              Rendite dagegen entsteht aus Beteiligung: du trägst unternehmerisches Risiko mit und
              nimmst am Ergebnis teil, im Guten wie im Schlechten. Dieser Rechner arbeitet deshalb
              ausschließlich mit Beteiligungen und Sachwerten, nicht mit verzinsten Guthaben.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-foreground">Das Ergebnis ist eine Annahme, keine Zusage</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              Der Rechner rechnet mit den Werten, die du selbst einträgst. Er ist damit eine
              Modellrechnung und keine Vorhersage. Kursverläufe schwanken, Rückgänge gehören dazu, und
              niemand kann eine bestimmte Entwicklung zusagen. Nutze das Ergebnis, um Größenordnungen
              einzuschätzen, nicht als Versprechen.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-foreground">Häufige Fragen</h2>
            <div className="mt-5 divide-y divide-border border-y border-border">
              {rechnerFaq.map((item) => (
                <div key={item.q} className="py-5">
                  <h3 className="font-semibold text-foreground">{item.q}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">
                    {item.a}
                    {item.link && (
                      <>
                        {" "}
                        <Link to={item.link.to} className="text-primary hover:underline">
                          {item.link.text}
                        </Link>
                      </>
                    )}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </>
      }
      aufrufImRechner
      weitereRechner={[
        { name: "Zakat Rechner", desc: "deine Zakat auf Vermögen und Depot berechnen.", to: "/zakat-rechner" },
        { name: "Alle Rechner", desc: "Übersicht aller Werkzeuge.", to: "/rechner" },
        {
          name: "Depot-Vergleich",
          desc: "welcher Broker zu islamkonformem Investieren passt.",
          to: "/vergleich/depot",
        },
      ]}
    >
      <ReturnCalculator />
    </RechnerSeite>
  </>
);

export default Renditerechner;
