import { ArrowRight } from "lucide-react";
import { AnbieterLogo } from "@/components/AnbieterLogo";
import { Haken, Leute, Ring } from "@/components/CheckErgebnis";
import { WERBEHINWEIS } from "@/data/halalFinanzCheck";
import type { GErgebnis } from "@/data/geschaeftskontoCheck";
import "@/styles/checkErgebnis.css";

/**
 * Endbildschirm des Geschäftskonto-Checks (SEO89), gebaut aus denselben Teilen und Klassen wie das Ergebnis des Checks
 * (CheckErgebnis.tsx, Fassung A): Kopf „Dein Match: …“ mit dem Satz aus den Antworten und dem Ring, Karte mit Logo, Titel, Preis,
 * Haken und dem einen Knopf, „Über … Menschen informieren sich bei Finanzmuslim“, der offene Block „Jetzt bei … eröffnen“, Werbehinweis
 * als Sternchen, „Check neu starten“. Kein „Passt auch gut“ (beim Konto nie, Elias RN11-03), kein Vergleich mit der Bank von heute
 * (die Runde fragt sie nicht), keine Stimmen aus dem Check (sie handeln vom privaten Girokonto).
 */
type Props = { e: GErgebnis; onNeu: () => void; bereit: boolean };

/** Mit Partnerlink der Knopf mit Stern; ohne (Regel 20) ein normaler Link „Zu {Name}“ zur Website, ohne Stern, ohne /out/, `rel="nofollow noopener"`. */
const Knopf = ({ e, text }: { e: GErgebnis; text?: string }) =>
  e.partner ? (
    <a href={e.link} className="hc-btn hc-erg-btn">
      {text ?? e.knopf}*
      <ArrowRight className="hc-pfeil" aria-hidden />
    </a>
  ) : (
    <a href={e.link} target="_blank" rel="nofollow noopener" data-normaler-link className="hc-btn hc-erg-btn">
      {`Zu ${e.anbieter.name}`}
      <ArrowRight className="hc-pfeil" aria-hidden />
    </a>
  );

const GeschaeftskontoErgebnis = ({ e, onNeu, bereit }: Props) => {
  const a = e.anbieter;
  return (
    <section className={`hc-erg hc-erg--a${bereit ? " hc-erg--bereit" : ""}`} aria-live="polite" data-ergebnis="geschaeftskonto">
      <div className="hc-erg-kopf">
        <div className="hc-erg-kopf-text">
          {e.hinweis && (
            <p className="hc-erg-anfrage" data-e="1">
              <span className="hc-wahl-etikett hc-wahl-etikett--hinweis">{e.hinweis}</span>
            </p>
          )}
          <h1 className="hc-erg-h1" data-e="1">
            {e.ueberschrift}
          </h1>
          <p className="hc-erg-match-satz" data-e="2">
            {e.satz}
          </p>
        </div>
        <div data-e="3">
          <Ring e={e} />
        </div>
      </div>

      <article className="hc-erg-karte" data-e="4">
        <div className="hc-erg-bild">
          <span className="hc-erg-logo">
            <AnbieterLogo name={a.name} domain={a.domain} gross />
          </span>
        </div>
        <div className="hc-erg-inhalt">
          <div className="hc-erg-titelzeile">
            <h2>{e.kartenTitel}</h2>
            <p className="hc-erg-preis">{e.preis}</p>
          </div>
          <Haken zeilen={e.vorteile} />
          <div className="hc-erg-knopfzeile">
            <Knopf e={e} />
          </div>
          {e.pflicht && <p className="hc-erg-pflicht">{e.pflicht}</p>}
        </div>
      </article>

      <section className="hc-erg-community" aria-label="Aus der Community" data-e="6">
        <p className="hc-erg-kicker">Aus der Community</p>
        <Leute />
      </section>

      <section className="hc-erg-eroeffnen" aria-label={`Jetzt bei ${a.name} eröffnen`} data-e="6">
        <span className="hc-wb-platte hc-wb-platte--gross">
          <AnbieterLogo name={a.name} domain={a.domain} gross />
        </span>
        <h2 className="hc-erg-h3">Jetzt bei {a.name} eröffnen</h2>
        <div className="hc-wb-cta">
          <Knopf e={e} text={`Bei ${a.name} eröffnen`} />
          {e.partner && <span className="hc-wb-werbung">Werbung</span>}
        </div>
      </section>

      {e.partner && <p className="hc-werbung">{WERBEHINWEIS}</p>}
      <button type="button" onClick={onNeu} className="hc-neu hc-neu--klein">
        Check neu starten
      </button>
    </section>
  );
};

export default GeschaeftskontoErgebnis;
