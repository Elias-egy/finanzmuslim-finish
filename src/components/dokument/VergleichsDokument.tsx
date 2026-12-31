import { lazy, Suspense, useState } from "react";
import { ArrowRight, Check, Link2, Printer, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import { AnbieterLogo } from "@/components/AnbieterLogo";
import DokumentTabelle from "@/components/dokument/DokumentTabelle";
import GebuehrRechner from "@/components/dokument/GebuehrRechner";
import { WERBEHINWEIS } from "@/data/halalFinanzCheck";
import type { DAnders, VergleichsDokument as Dokument } from "@/data/vergleichsDokument";
import "@/styles/vergleichsDokument.css";

const DepotPlan = lazy(() => import("@/components/dokument/DepotPlan"));

/**
 * Das große Dokument zum Selbsttest (Elias 31.12.2026: „ein richtig geiles Dokument … dass die Leute viel individueller nochmal kommen“).
 * Reihenfolge: eigene Antworten, Empfehlung, Gründe als Chat wie im Test, was es in Euro heißt, jedes Kriterium, wann etwas anderes besser passt, Schritte.
 * Aussehen nach data/conversion/website-aufbau/stil-aus-sn4.md: blauer erster Schirm, weiße Ergebniskarte darauf, viel Weiß, keine Rahmen.
 * `ph-no-capture`: Dieses Dokument wird weder geklickt gezählt noch aufgenommen; gezählt werden nur Öffnen und der Klick zum Anbieter.
 */
const Knopf = ({ d, hell }: { d: Dokument; hell?: boolean }) =>
  d.schonDa ? null : (
    <>
      <a href={d.match.link} className={`vd-knopf${hell ? " vd-knopf--hell" : ""}`}>
        {d.match.knopf}
        {d.match.partner ? "*" : ""}
        <ArrowRight aria-hidden />
      </a>
      {d.match.risiko && <p className="vd-risiko">{d.match.risiko}</p>}
    </>
  );

const Anders = ({ x }: { x: DAnders }) => {
  const innen = (
    <>
      <span className="vd-anders-text">
        <b>{x.wenn}</b>
        <span>{x.text}</span>
        {x.risiko && <span>{x.risiko}</span>}
      </span>
      <span className="vd-anders-wer">
        {x.domain ? (
          <span className="vd-anders-logo">
            <AnbieterLogo name={x.name} domain={x.domain} gross />
          </span>
        ) : (
          <strong>{x.name}</strong>
        )}
        <span>
          Ansehen{x.partner ? "*" : ""}
          <ArrowRight aria-hidden />
        </span>
      </span>
    </>
  );
  return <li>{x.partner ? <a href={x.link}>{innen}</a> : <Link to={x.link || "/vergleich/girokonto"}>{innen}</Link>}</li>;
};

type Props = {
  d: Dokument;
  vorname?: string;
  rate: number;
  /** Die Antworten sind hier unbekannt (Link aus der Mail auf einem anderen Gerät). */
  allgemein?: boolean;
  erledigt: string[];
  onErledigt: (id: string) => void;
  onLink: () => Promise<boolean> | boolean;
  onLoeschen?: () => void;
  /** Ersetzt den nachgeladenen Teil in Tests und Entwürfen. */
  plan?: React.ReactNode;
};

const VergleichsDokument = ({ d, vorname, rate, allgemein, erledigt, onErledigt, onLink, onLoeschen, plan }: Props) => {
  const [kopiert, setKopiert] = useState(false);
  const konto = d.art === "konto";
  const wer = vorname?.trim() ? vorname.trim().charAt(0).toUpperCase() + vorname.trim().slice(1) : "";
  const wort = konto ? "Girokonten" : "Depots";
  const testLink = `/check?quelle=vergleich&start=2&a1=${konto ? "konto" : "invest"}`;
  const linkTeilen = async () => {
    if (await onLink()) {
      setKopiert(true);
      window.setTimeout(() => setKopiert(false), 2500);
    }
  };
  return (
    <article className="vd ph-no-capture" data-dokument={d.art}>
      <header className="vd-kopf">
        <div className="vd-innen">
          <div className="vd-kopf-text">
            <Link to="/" className="vd-marke" aria-label="finanzmuslim Startseite">
              <img src="/apple-touch-icon.png" alt="" width={32} height={32} />
              finanzmuslim
            </Link>
            <h1>
              {allgemein ? "Der große" : wer ? `${wer}, dein` : "Dein"} <span className="vd-fest">{konto ? "Girokonto" : "Depot"}-Vergleich</span>
            </h1>
            <p>
              {allgemein
                ? "Beantworte ein paar kurze Fragen, dann ist er auf dich zugeschnitten."
                : `Aus ${d.imVergleich} ${wort} die passenden für dich, in ${d.punkte} Punkten nebeneinander.`}
            </p>
            {allgemein ? (
              <Link to={testLink} className="vd-knopf vd-knopf--hell">
                Selbsttest starten
                <ArrowRight aria-hidden />
              </Link>
            ) : (
              <ul className="vd-antworten" aria-label="Deine Antworten">
                {d.antworten.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            )}
          </div>
          <div className="vd-karte">
            <div className="vd-karte-oben">
              <span className="vd-karte-logo" data-noris={d.match.name === "norisbank" ? "" : undefined}>
                <AnbieterLogo name={d.match.name} domain={d.match.domain} gross />
              </span>
              {!allgemein && (
                <p className="vd-prozent">
                  <b>{d.match.passung}&nbsp;%</b>
                  passt zu dir
                </p>
              )}
            </div>
            <h2>{d.schonDa ? `Du bist bei ${d.match.name} schon richtig` : `${allgemein ? "Meine Nummer 1" : konto ? "Dein Girokonto" : "Dein Depot"}: ${d.match.name}`}</h2>
            <p className="vd-karte-preis">{d.match.preis}</p>
            <Knopf d={d} />
            {d.match.hinweis && <p className="vd-karte-hinweis">{d.match.hinweis}</p>}
          </div>
        </div>
      </header>

      <div className="vd-innen">
        {!allgemein && (
          <section className="vd-teil vd-teil--erst" aria-labelledby="vd-darum-h">
            <h2 id="vd-darum-h" className="vd-h2">
              Darum {d.match.name}
            </h2>
            <dl className="vd-chat">
              {d.gruende.map((g) => (
                <div key={g.du}>
                  <dt>{g.du}</dt>
                  <dd>
                    <img src="/elias-el-gendy.webp" alt="Elias" width={36} height={36} />
                    <span>{g.darum}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        )}

        {konto && d.heute && d.heute.gebuehr !== null && d.heute.gebuehr > 0 && (
          <GebuehrRechner dativ={d.heute.dativ} start={d.heute.gebuehr} beispiel={d.heute.beispiel} />
        )}
        {!konto &&
          (plan ?? (
            <Suspense fallback={<div className="vd-warten" />}>
              <DepotPlan depotId={d.match.id} depotName={d.match.name} start={rate} />
            </Suspense>
          ))}

        <section className="vd-teil" aria-labelledby="vd-alle-h">
          <h2 id="vd-alle-h" className="vd-h2">
            Alle {d.punkte} Punkte im Vergleich
          </h2>
          {d.spalten[0].rolle === "heute" && d.spalten[0].unter && d.heute?.beispiel && (
            <p className="vd-satz">Bei der Sparkasse zeigt die Spalte den {d.heute.beispiel}. Deine kann abweichen.</p>
          )}
          <DokumentTabelle gruppen={d.gruppen} spalten={d.spalten} allgemein={allgemein} />
        </section>

        {d.anders.length > 0 && !d.schonDa && (
          <section className="vd-teil" aria-labelledby="vd-anders-h">
            <h2 id="vd-anders-h" className="vd-h2">
              Wann etwas anderes passt
            </h2>
            <ul className="vd-anders">
              {d.anders.map((x) => (
                <Anders key={x.wenn} x={x} />
              ))}
            </ul>
          </section>
        )}

        {!d.schonDa && (
          <section className="vd-teil vd-teil--seite" aria-labelledby="vd-schritte-h">
            <div>
              <h2 id="vd-schritte-h" className="vd-h2">
                So wird es fertig
              </h2>
              <p className="vd-satz">Hak ab, was du geschafft hast.</p>
            </div>
            <ol className="vd-schritte">
              {d.schritte.map((s) => (
                <li key={s.id}>
                  <label>
                    <input type="checkbox" checked={erledigt.includes(s.id)} onChange={() => onErledigt(s.id)} />
                    <span className="vd-kasten" aria-hidden>
                      <Check />
                    </span>
                    <span>
                      <b>{s.titel}</b>
                      <span>{s.text}</span>
                    </span>
                  </label>
                </li>
              ))}
            </ol>
          </section>
        )}
      </div>

      <footer className="vd-ende">
        <div className="vd-innen">
          <h2>{d.schonDa ? (konto ? "Weiter mit deinem Depot" : "Weiter mit deinem Girokonto") : `Fang mit ${d.match.name} an`}</h2>
          {d.schonDa ? (
            <Link to={`/check?quelle=vergleich&start=2&a1=${konto ? "invest" : "konto"}`} className="vd-knopf vd-knopf--hell">
              Selbsttest starten
              <ArrowRight aria-hidden />
            </Link>
          ) : (
            <Knopf d={d} hell />
          )}
          <div className="vd-werkzeug">
            <button type="button" onClick={linkTeilen}>
              <Link2 aria-hidden />
              <span aria-live="polite">{kopiert ? "Link ist kopiert" : "Link kopieren"}</span>
            </button>
            <button type="button" onClick={() => window.print()} className="vd-nur-breit">
              <Printer aria-hidden />
              Als PDF sichern
            </button>
            {onLoeschen && (
              <button type="button" onClick={onLoeschen}>
                <Trash2 aria-hidden />
                Von diesem Gerät löschen
              </button>
            )}
          </div>
        </div>
      </footer>
      <div className="vd-innen vd-fuss">
        <p>{WERBEHINWEIS}</p>
        <p>
          <Link to="/impressum">Impressum</Link>
          <Link to="/datenschutz">Datenschutz</Link>
        </p>
      </div>
    </article>
  );
};

export default VergleichsDokument;
