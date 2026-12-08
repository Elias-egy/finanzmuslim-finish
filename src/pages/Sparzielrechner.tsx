import SparzielRechner from "@/components/SparzielRechner";
import RechnerSeite from "@/components/RechnerSeite";
import Seo, { calculatorJsonLd, faqJsonLd } from "@/components/Seo";
import { Link } from "react-router-dom";

/**
 * /sparzielrechner
 *
 * Ein Ziel, ein Betrag im Monat, ein Datum. Hajj, Umrah, Hochzeit, Auto ohne
 * Kredit, Eigenkapital, Notgroschen. Die Beispielbeträge sind Platzhalter.
 */

const faq = [
  {
    q: "Wie funktioniert der Sparrechner?",
    a: "Der Sparzielrechner zählt Monat für Monat, was du zur Seite legst, zu dem, was schon da ist, und hört auf, wenn das Ziel erreicht ist. Bei 0 Prozent Rendite ist das reine Addition. Mit Rendite wächst der Stand jeden Monat um den Monatssatz, der über zwölf Monate genau die Jahresrendite ergibt. Das Ergebnis ist ein Monat und ein Datum.",
  },
  {
    q: "Woher kommen die Beträge bei Hajj, Hochzeit und Auto?",
    a: "Das sind Beispielwerte zum Überschreiben, keine Preisangaben. Was die Hajj kostet, hängt von Reiseanbieter, Jahr und Unterkunft ab, und das gilt für jedes andere Ziel genauso. Trag ein, was dein Ziel nach deiner Recherche wirklich kostet.",
  },
  {
    q: "Wie groß sollte der Notgroschen sein?",
    a: "Eine verbreitete Faustregel sind drei bis sechs Monatsausgaben, damit ein Jobverlust oder eine kaputte Waschmaschine nicht sofort zum Dispo führt. Wer den Budgetrechner benutzt hat, kennt seine Monatsausgaben und kann die Zahl direkt einsetzen.",
  },
  {
    q: "Soll ich mit 0 Prozent oder mit Rendite rechnen?",
    a: "Für alles, was in unter drei Jahren fällig ist, mit 0 Prozent. Das Geld liegt dann auf einem Konto ohne Zins und schwankt nicht. Für Ziele, die weiter weg sind, kann ein ETF-Sparplan in einem Depot mit geprüften Anlagen mehr bringen, mit dem Risiko, dass es im falschen Moment im Minus steht. Der Regler zeigt beides.",
  },
  {
    q: "Fällt auf das Ersparte Zakat an?",
    a: "Ja, wenn es ein Mondjahr lang über der Nisab-Grenze liegt, unabhängig davon, wofür du sparst. Auch das Geld für die Hajj ist zakatpflichtig, solange du es besitzt. Wie viel das ist, rechnet der Zakat Rechner.",
  },
  {
    q: "Was, wenn ich das Ziel schneller erreichen will?",
    a: "Der Kasten Wenn es schneller gehen soll zeigt, was du monatlich bräuchtest, um in einem, zwei oder drei Jahren dort zu sein. Meistens ist der Unterschied kleiner, als man denkt, weil ein paar Monate mehr Laufzeit viel Rate sparen.",
  },
  {
    q: "Ist das eine Beratung?",
    a: "Nein. Der Rechner rechnet mit deinen Zahlen und einer festen Rendite, die du selbst einstellst. Wie sich ein Depot wirklich entwickelt, weiß niemand vorher. Für die Frage, welche Anlagen halal sind, gibt es die Halal-Datenbank und die Gelehrten.",
  },
];

const Sparzielrechner = () => (
  <>
    <Seo
      title="Sparzielrechner 2026: Sparrechner für Hajj, Auto und Haus"
      description="Sparzielrechner und Sparrechner: Rechne aus, wann du die Hajj oder das Eigenkapital fürs Haus zusammen hast. Mit monatlicher Sparrate und Rendite als Kurve."
      path="/sparzielrechner"
      brotkrumen={[{ name: "Rechner", path: "/rechner" }, { name: "Sparzielrechner", path: "/sparzielrechner" }]}
      jsonLd={[
        calculatorJsonLd({
          name: "Sparzielrechner",
          description: "Kostenloser Rechner für den Weg zu einem Sparziel: Hajj, Umrah, Hochzeit, Auto ohne Kredit, Eigenkapital, Notgroschen.",
          path: "/sparzielrechner",
        }),
        faqJsonLd(faq),
      ]}
    />
    <RechnerSeite
      name="Sparzielrechner"
      title="Sparzielrechner"
      intro={
        <p>
          Der Sparzielrechner ist ein Sparrechner für dein Ziel: die Hajj, das Auto ohne Kredit, das
          Eigenkapital. Du gibst den Betrag im Monat ein und siehst das Datum. 8.000 € mit 250 € im Monat
          sind nach 32 Monaten zusammen.
        </p>
      }
      unterRechner={
        <div className="rounded-lg border border-border bg-card p-5 md:p-6">
          <h2 className="text-[19px] font-bold text-foreground">Wie berechne ich mein Sparziel?</h2>
          <p className="mt-2 text-[15px] leading-[24px] text-muted-foreground">
            Du teilst, was bis zum Ziel fehlt, durch den Betrag im Monat. So sieht die Formel aus.
          </p>
          <p className="mt-3 rounded-lg border border-border bg-card px-4 py-3 text-[16px] font-semibold leading-[26px] text-foreground md:text-[18px]">
            Monate = (Ziel − schon gespart) ÷ Betrag im Monat
          </p>
          <p className="mt-3 text-[15px] leading-[24px] text-muted-foreground">
            Bei 8.000 € Ziel und 250 € monatlicher Sparrate: 32 Monate, also 2 Jahre und 8 Monate. Mit Rendite
            wächst der Stand jeden Monat zusätzlich um den Monatssatz, der über zwölf Monate genau die Jahresrendite ergibt,
            dann geht es etwas schneller. Der Rechner zählt Monat für Monat, bis das Ziel erreicht ist.
          </p>
        </div>
      }
      erklaerung={
        <>
          <div>
            <h2 className="text-2xl font-bold text-foreground">Ein Ziel mit Datum wird erreicht</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              „Irgendwann Hajj" ist ein Wunsch. „Hajj im Frühjahr 2029, 250 Euro am Ersten jedes
              Monats" ist ein Plan. Der Unterschied ist nicht die Summe, sondern das Datum. Sobald
              es eines gibt, weißt du jeden Monat, ob du auf Kurs bist, und der Betrag geht raus,
              bevor er im Alltag verschwindet.{" "}
              {/* SEO106 (Linkplan): Zubringer für Haus und Auto, die der Rechner im Title nennt. */}
              Wie du ohne Kredit ans Ziel kommst, steht in den Beiträgen{" "}
              <Link to="/blog/haus-kaufen-ohne-zinsen" className="text-primary hover:underline">
                Haus kaufen ohne Zinsen: Islamische Baufinanzierung 2026
              </Link>{" "}
              und{" "}
              <Link to="/blog/auto-kaufen-ohne-zinsen" className="text-primary hover:underline">
                Auto kaufen ohne Zinsen halal? Halal Auto finanzieren 2026
              </Link>
              .
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-foreground">Soll ich auf ein Konto oder in ein Depot sparen?</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              Für alles unter drei Jahren gehört das Geld auf ein Konto ohne Zins, wo es nicht
              schwankt. Für Ziele in fünf oder zehn Jahren kann ein Depot mit geprüften Anlagen
              mehr bringen, und der Regler zeigt, wie viel das ausmacht. Der Preis dafür ist, dass
              es im falschen Jahr auch weniger sein kann. Welche Anlagen dafür in Frage kommen,
              steht in der{" "}
              <Link to="/halal-anlagen" className="text-primary hover:underline">
                Halal-Datenbank
              </Link>
              , wie ein Konto ohne Zinsen geht, in{" "}
              <Link to="/blog/girokonto-ohne-zinsen" className="text-primary hover:underline">
                Girokonto ohne Zinsen: Was du in zehn Minuten umstellst
              </Link>
              .{" "}
              {/* SEO106 (Linkplan): Zubringer für den Girokonto- und den ETF-Sparplan-Vergleich. K-Korr4 (Prüfung 5, S8): Grammatik („findest du unter Girokonten …“). */}
              Konten ohne Zins stehen unter{" "}
              <Link to="/vergleich/girokonto" className="text-primary hover:underline">
                Halal Girokonto Vergleich
              </Link>
              , Depots mit Sparplan unter{" "}
              <Link to="/vergleich/etf-sparplan" className="text-primary hover:underline">
                ETF Sparplan Vergleich
              </Link>
              .
            </p>
          </div>

          {/* SEO106 (Umbau-Karte sparzielrechner, Länge): Zahlen aus sparMonate() in src/lib/rechner.ts, Startbetrag 0. */}
          <div>
            <h2 className="text-2xl font-bold text-foreground">Wie viel bringt Rendite beim Sparplan?</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              Je weiter dein Ziel weg ist, desto mehr zählt die Rendite. Beim Eigenkapital fürs Haus
              brauchen 60.000 € mit 500 € im Monat bei 0 Prozent 120 Monate, also zehn Jahre. Mit
              5 Prozent im Jahr sind es 98 Monate, gut acht Jahre.
            </p>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              Bei der Hajj macht die Rendite kaum etwas aus. 8.000 € mit 250 € im Monat dauern bei
              0 Prozent 32 Monate, bei 5 Prozent im Jahr 31 Monate. Die 5 Prozent sind eine Annahme
              zum Vergleichen, keine Zusage.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-foreground">Der Notgroschen kommt zuerst</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              Bevor das erste Ziel dran ist, braucht es drei Monatsausgaben auf der Seite. Nicht,
              weil das Spaß macht, sondern weil sonst die kaputte Waschmaschine zum Dispo führt und
              der Dispo zu Zinsen. Wer den{" "}
              <Link to="/budgetrechner" className="text-primary hover:underline">
                Budgetrechner
              </Link>{" "}
              benutzt hat, kennt seine Monatsausgaben und kann den Notgroschen direkt als erstes
              Ziel eintragen.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-foreground">Häufige Fragen zum Sparziel</h2>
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
        { name: "Budgetrechner", desc: "wie viel im Monat wirklich frei ist.", to: "/budgetrechner" },
        { name: "Kreditkostenrechner", desc: "was der Kredit statt des Sparens kosten würde.", to: "/kreditkostenrechner" },
        { name: "Zakat Rechner", desc: "was einmal im Jahr auf das Ersparte fällt.", to: "/zakat-rechner" },
      ]}
    >
      <SparzielRechner />
    </RechnerSeite>
  </>
);

export default Sparzielrechner;
