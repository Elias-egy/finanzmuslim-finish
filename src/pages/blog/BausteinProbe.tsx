import { Link } from "react-router-dom";
import Seo from "@/components/Seo";
import { Etikett, TL } from "@/components/blog/bausteine";
import {
  AufrufBlock,
  BeitragsKopf,
  BeitragsRahmen,
  BildMitUnterzeile,
  DasWichtigsteListe,
  Fliesstext,
  FragenOffen,
  GoogleKastenRuhig,
  H2,
  H3,
  InhaltLinks,
  RuhigeTabelle,
  SchlussAufruf,
  SchrittKopf,
  SeitenKarte,
  TOP3_ZIEL,
  TitelbildBlau,
  TitelbildStartseiten,
  faqSchema,
  topDrei,
  type Eintrag,
  type Frage,
} from "@/components/blog/bausteine2";
import { anzahl, depotReihe } from "@/data/depotRatgeber";

/**
 * Probeseite der neuen Blog-Bausteine (SEO99, noindex, nicht in der Sitemap): jeder Baustein aus bausteine2.tsx einmal mit echtem
 * Beispieltext, damit man Maße und Verhalten bei 1440 und 390 px prüfen kann. Kein Beitrag, keine Halal-Aussage; Zahlen der Tabelle
 * und die Logos kommen aus der Rangfolge des Depot-Vergleichs.
 * Runde 3 (Elias SEO99-13): Kopf mit Titelbild T2 und Muslim-Band, Einstieg neben dem Inhaltsverzeichnis, Ring P2, Karte R2 in der
 * Leiste und R1 zum Vergleich, die vier Aufrufe C1, C3, C5, C6, Foto-Rahmen F2.
 */

const PFAD = "/blog/baustein-probe";
const URL_VOLL = `https://finanzmuslim.com${PFAD}`;
const DATUM = { text: "02.12.2026", iso: "2026-12-02T09:00:00+01:00" };

// `titel` ist der kurze Name; ohne `voll` liest das Inhaltsverzeichnis die ganze Überschrift aus dem Dokument. Ein Eintrag zeigt
// `voll` als Beispiel dafür, dass ein Beitrag die Überschrift auch selbst übergeben kann.
const EINTRAEGE: Eintrag[] = [
  { id: "das-wichtigste", titel: "Das Wichtigste" },
  { id: "was-ist-das", titel: "Depotübertrag" },
  { id: "wann-lohnt", titel: "Wechsel", tief: true },
  { id: "tabelle", titel: "Vergleich", voll: "Die drei vorderen Depots im Vergleich" },
  { id: "kosten", titel: "Kosten", tief: true },
  { id: "schritte", titel: "Schritte" },
  { id: "bilder", titel: "Bilder" },
  { id: "haeufige-fragen", titel: "Fragen" },
];

const FRAGEN: Frage[] = [
  {
    frage: "Was ist ein Depotübertrag?",
    antwort: [
      "Beim Depotübertrag wandern deine Wertpapiere von einem Anbieter zum anderen. Du verkaufst nichts. Du gibst beim neuen Anbieter einen Auftrag auf, der alte Anbieter bucht die Papiere dorthin um.",
      "Danach liegen sie im neuen Depot, und das alte kannst du schließen.",
    ],
  },
  {
    frage: "Muss ich dafür verkaufen?",
    antwort: (
      <>
        Nein. Ein Übertrag ersetzt den Verkauf. Das ist der Grund, warum er sich lohnt, wenn du deine Papiere behalten willst. Prüfe vorab bei beiden
        Anbietern, ob jedes Papier übertragbar ist, denn nicht jeder Anbieter nimmt jedes Papier an. Welche Depots viele Halal-ETFs führen, zeigt der{" "}
        <TL to="/vergleich/depot">Depot-Vergleich</TL>.
      </>
    ),
  },
  {
    frage: "Wie lange dauert ein Übertrag?",
    antwort:
      "Das hängt von beiden Anbietern ab. Frag beim neuen Anbieter nach der üblichen Dauer und plane einige Wochen als Puffer ein. In dieser Zeit kannst du die betroffenen Papiere meist weder kaufen noch verkaufen.",
  },
];

/** Die drei Startseiten-Fotos aus dem Versus (public/blog/versus), für T2 und F2. */
const STARTSEITEN = [
  { src: "/blog/versus/scalable-capital-startseite.jpg", name: "Scalable Capital", domain: "scalable.capital", ausschnitt: "54% 0" },
  { src: "/blog/versus/trade-republic-startseite.jpg", name: "Trade Republic", domain: "traderepublic.com", ausschnitt: "48% 0" },
  { src: "/blog/versus/s-broker-startseite.jpg", name: "S Broker", domain: "sbroker.de", ausschnitt: "64% 100%" },
];

const Marker = ({ children }: { children: string }) => <Etikett className="mb-3 mt-16 text-primary">{children}</Etikett>;

const BausteinProbe = () => {
  const drei = topDrei();
  const spalten = drei.map((d) => d.anbieter.name);
  const zahl = (a: (typeof drei)[number]["anbieter"], key: "halalEtfsFonds" | "halalSukuk") => {
    const z = anzahl(a, key);
    return z ? `${z.x} von ${z.y}` : "–";
  };
  const dritter = spalten.length - 1;

  return (
    <main className="bg-background">
      <Seo
        title="Baustein-Probe | finanzmuslim"
        description="Interne Probeseite der neuen Blog-Bausteine, nicht für Leser."
        path={PFAD}
        noindex
        jsonLd={{
          "@context": "https://schema.org",
          "@graph": [faqSchema(FRAGEN, URL_VOLL)],
        }}
      />
      <BeitragsRahmen
        kopf={
          <BeitragsKopf
            variante="bild-rechts"
            rubrik="Vergleich"
            rubrikZiel="/vergleich/depot"
            titel="Trade Republic Depotübertrag 2026"
            bild={
              <TitelbildStartseiten
                bilder={STARTSEITEN}
                muslimBezug="Für Muslime verglichen: Halal ETFs, Sukuk und Zinsen"
                alt="Startseiten von Scalable Capital, Trade Republic und S Broker nebeneinander"
              />
            }
            veroeffentlicht={DATUM}
            aktualisiert={DATUM}
            lesezeit={6}
            rolle="Gründer von finanzmuslim"
            url={URL_VOLL}
          />
        }
        leiste={
          <InhaltLinks eintraege={EINTRAEGE} karte="r2" />
        }
        einstieg={
          <p>
            Beim Depotübertrag ziehen deine Wertpapiere zu einem neuen Anbieter um, ohne dass du verkaufst. Hier siehst du, wie das in drei
            Schritten geht.
          </p>
        }
        schluss={
          <>
            <Marker>Baustein: SchlussAufruf (S1)</Marker>
            <SchlussAufruf
              oberzeile="Dein nächster Schritt"
              titel={
                <>
                  Genug gelesen.
                  <br />
                  Jetzt vergleichen.
                </>
              }
              satz="Im Depot-Vergleich siehst du, welche Depots vorn liegen."
              knopfText="Top 3 Depots ansehen"
              ziel={TOP3_ZIEL}
            />
          </>
        }
      >
        <Etikett className="mb-6 text-primary">Baustein: SeitenKarte R1 (Match) neben R2 (oben links in der Leiste)</Etikett>
        <div className="mb-14 max-w-[300px] p-2.5">
          <SeitenKarte fassung="r1" platz="probe" />
        </div>
        <Etikett className="mb-6 text-primary">Baustein: TitelbildBlau, die drei Aufrufe (Versus mit drei Logos in einer Reihe oben im Kopf, hier Anleitung und Bestenliste)</Etikett>
        <div className="mb-6 grid max-w-[760px] gap-4 sm:grid-cols-2">
          <TitelbildBlau zeilen={["Trade Republic", "neues Depot"]} trenner="→" alt="Anleitung: von Trade Republic zum neuen Depot" />
          <TitelbildBlau themenwort="Halal ETFs" alt="Bestenliste: Halal ETFs" />
        </div>
        <Etikett className="mb-6 text-primary">Baustein: DasWichtigsteListe (Aussehen des alten DasWichtigste, ganze Sätze oder Leitwort)</Etikett>
        <DasWichtigsteListe
          punkte={[
            "Ein Depotübertrag zieht deine Wertpapiere um, ohne dass du verkaufst.",
            "Den Auftrag gibst du je nach Anbieter beim neuen oder beim alten Depot auf.",
            { lead: "Bruchstücke bleiben oft zurück.", text: "Anteile aus Sparplänen ziehen nicht immer mit um." },
            "Plane einige Wochen Puffer ein, in dieser Zeit sind die Papiere gesperrt.",
          ]}
        />
        <Etikett className="mt-10 text-primary">Baustein: GoogleKastenRuhig (schmal, für weit oben)</Etikett>
        <GoogleKastenRuhig />
        <Etikett className="mt-16 text-primary">Baustein: Fliesstext mit H2 und H3</Etikett>
        <H2 id="was-ist-das">Was ist ein Depotübertrag?</H2>
        <Fliesstext>
          <p>
            Beim Depotübertrag zieht dein Depot von einem Anbieter zum anderen um, ohne dass du etwas verkaufst. Die Wertpapiere bleiben deine, nur
            der Ort wechselt, an dem sie verwahrt werden. Du gibst den Auftrag beim neuen Anbieter auf, der alte bucht die Papiere um.
          </p>
          <p>
            Wer einen Anbieter verlässt, verkauft sonst oft alles und kauft beim neuen Anbieter neu. Das kostet Gebühren und kann Steuern auslösen.
            Der Übertrag vermeidet beides, wenn beide Anbieter ihn für deine Papiere anbieten. Mehr zu den Anbietern findest du im{" "}
            <TL to="/vergleich/depot">Depot-Vergleich</TL>.
          </p>
        </Fliesstext>
        <H3 id="wann-lohnt">Wann lohnt sich der Wechsel zu einem anderen Depot?</H3>
        <Fliesstext>
          <p>
            Der Wechsel lohnt sich, wenn der neue Anbieter für dich passender ist: bei den Papieren, die du kaufen willst, bei den Kosten oder bei den
            Zinsen auf dein Guthaben. Fang mit der Frage an, was dich am alten Depot stört, und prüfe dann, ob der neue Anbieter genau das besser
            macht.
          </p>
        </Fliesstext>

        <Marker>Baustein: AufrufBlock c5 (Base44-Block in Blau, führt zur Top-3-Seite)</Marker>
        <AufrufBlock variante="c5" stelle="probe-c5" />

        <section>
          <Marker>Baustein: RuhigeTabelle (B1), der Dritte hervorgehoben</Marker>
          <H2 id="tabelle">Die drei vorderen Depots im Vergleich</H2>
          <Fliesstext>
            <p>Die Tabelle liest ihre Zahlen aus demselben Depot-Vergleich wie die Rangliste. Die letzte Spalte ist hier hell hinterlegt.</p>
          </Fliesstext>
          <RuhigeTabelle
            beschriftung="Halal-ETFs, Sukuk und Platz der drei vorderen Depots"
            spalten={spalten}
            hervorgehobeneSpalte={dritter}
            zeilen={[
              { schluessel: "etf", merkmal: "Halal-ETFs und Fonds aus unserer Liste", werte: drei.map((d) => zahl(d.anbieter, "halalEtfsFonds")) },
              { schluessel: "sukuk", merkmal: "Sukuk", werte: drei.map((d) => zahl(d.anbieter, "halalSukuk")) },
              {
                schluessel: "platz",
                merkmal: "Platz im Depot-Vergleich",
                werte: drei.map((d) => String(depotReihe.findIndex((x) => x.id === d.anbieter.id) + 1)),
              },
            ]}
            quelle="Zahlen aus unserem Depot-Vergleich auf finanzmuslim.com."
          />
          <H3 id="kosten">Was kostet der Wechsel?</H3>
          <Fliesstext>
            <p>
              Ob dein alter Anbieter für den Übertrag Geld nimmt, steht in seinem Preisverzeichnis. Schau dort unter „Depotübertrag“ oder „Übertrag
              ausgehend“ nach, bevor du den Auftrag aufgibst.
            </p>
          </Fliesstext>
        </section>

        <Marker>Baustein: AufrufBlock c3 (Top 3 mit Logos der Top-3-Seite)</Marker>
        <AufrufBlock variante="c3" stelle="probe-c3" />

        <Marker>Baustein: AufrufBlock c1 (dunkel, Match als Bild, abgespeckt)</Marker>
        <AufrufBlock variante="c1" stelle="probe-c1" />

        <Marker>Baustein: AufrufBlock c6 (Gold mit Match)</Marker>
        <AufrufBlock variante="c6" stelle="probe-c6" />

        <section>
          <Marker>Baustein: SchrittKopf</Marker>
          <H2 id="schritte">Der Übertrag in drei Schritten</H2>
          <SchrittKopf nummer={1} titel="Neues Depot eröffnen" />
          <Fliesstext>
            <p>
              Eröffne das neue Depot, bevor du etwas anderes tust. Erst wenn es freigeschaltet ist, kannst du den Übertrag dort beauftragen. Halte
              die Nummer deines alten Depots und die Namen der Papiere bereit.
            </p>
          </Fliesstext>
          <SchrittKopf nummer={2} titel="Übertrag beim neuen Anbieter beauftragen" />
          <Fliesstext>
            <p>
              Suche im neuen Depot nach dem Punkt „Depotübertrag“ oder „Wertpapiere übertragen“. Du gibst den alten Anbieter, die Depotnummer und die
              Papiere an, die umziehen sollen.
            </p>
          </Fliesstext>
          <SchrittKopf nummer={3} titel="Auf die Buchung warten" />
          <Fliesstext>
            <p>Der alte Anbieter bucht die Papiere um. Sobald sie im neuen Depot stehen, kannst du das alte Depot schließen.</p>
          </Fliesstext>
        </section>

        <section>
          <Marker>Baustein: BildMitUnterzeile (echtes Bild; Platzhalter nur hier per Schalter; ohne Bild und ohne Schalter nichts)</Marker>
          <H2 id="bilder">Bilder mit Unterzeile</H2>
          <BildMitUnterzeile
            src="/blog/versus/scalable-capital-startseite.jpg"
            alt="Startseite von Scalable Capital"
            unterzeile="Rahmen F2: die Startseite randlos mit dunklem Rahmen, so wie Teamtown seine Beispiele zeigt."
          />
          <BildMitUnterzeile
            src="/blog/muster/ishares-msci-world-islamic-factsheet.webp"
            alt="Produktseite des iShares MSCI World Islamic UCITS ETF bei iShares"
            breite={1356}
            hoehe={896}
            unterzeile="Die Produktseite eines Halal-ETFs beim Anbieter, aufgenommen am 01.12.2026."
          />
          <BildMitUnterzeile
            format="hoch"
            alt="Bildschirm der App, Seite für den Depotübertrag"
            platzhalter="App, Seite für den Depotübertrag"
            unterzeile="Hier kommt später mein Bild aus der App: die Seite, auf der du den Übertrag beauftragst."
          />
          {/* Ohne src und ohne platzhalter: gibt nichts aus, auch keine Unterzeile. */}
          <BildMitUnterzeile alt="Wird nicht gezeigt" unterzeile="Diese Unterzeile erscheint nicht, weil das Bild fehlt." />
        </section>

        <section>
          <Marker>Baustein: FragenOffen mit FAQPage-JSON-LD über Seo</Marker>
          <H2 id="haeufige-fragen">Häufige Fragen</H2>
          <FragenOffen fragen={FRAGEN} />
          <Fliesstext>
            <p>
              <Link to="/blog" className="font-medium text-primary underline underline-offset-2 hover:no-underline">
                Zurück zum Blog
              </Link>
            </p>
          </Fliesstext>
        </section>
      </BeitragsRahmen>
    </main>
  );
};

export default BausteinProbe;
