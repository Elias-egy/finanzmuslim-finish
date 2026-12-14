import { ArrowRight, Check } from "lucide-react";
import { Link } from "react-router-dom";
import { AnbieterLogo } from "@/components/AnbieterLogo";
import { Haken, Leute } from "@/components/CheckErgebnis";
import { LandZeile } from "@/components/land/LandZeile";
import { WERBEHINWEIS } from "@/data/halalFinanzCheck";
import type { LandErgebnis } from "@/data/landCheck";
import "@/styles/checkErgebnis.css";

/**
 * Endbildschirm des Checks für Besucher aus Österreich (VG21, 01.12.2026, Plan Schritt 9), gebaut aus denselben Teilen und
 * Klassen wie `CheckErgebnis.tsx` und `GeschaeftskontoErgebnis.tsx`. Oben die Zeile „Vergleich für Österreich · Deutschland
 * ansehen“ (Elias VG20-03), dann „Dein Match: …“, die Karte mit Haken aus den Werten der Länderliste und dem einen Knopf, „Passt
 * auch gut“ nur mit eigenem Link, der Link zum ganzen Vergleich im Land und der Werbehinweis. Keine Prozent-Passung, kein
 * Vergleich mit der Bank von heute (die Runde fragt sie in Österreich nicht), keine Stimmen aus dem deutschen Check.
 */
type Props = { e: LandErgebnis; onNeu: () => void; bereit: boolean };

/** Mit Partnerlink der Knopf mit Stern; ohne (Regel 20) ein normaler Link „Zu {Name}“ zur Website, ohne Stern, ohne /out/, `rel="nofollow noopener"`. */
const Knopf = ({ link, text, partner, name }: { link: string; text: string; partner: boolean; name: string }) =>
  partner ? (
    <a href={link} className="hc-btn hc-erg-btn">
      {text}*
      <ArrowRight className="hc-pfeil" aria-hidden />
    </a>
  ) : (
    <a href={link} target="_blank" rel="nofollow noopener" data-normaler-link className="hc-btn hc-erg-btn">
      {`Zu ${name}`}
      <ArrowRight className="hc-pfeil" aria-hidden />
    </a>
  );

const CheckErgebnisLand = ({ e, onNeu, bereit }: Props) => {
  const a = e.anbieter;
  return (
    <section className={`hc-erg hc-erg--a${bereit ? " hc-erg--bereit" : ""}`} aria-live="polite" data-ergebnis={`land-${e.land}`}>
      <LandZeile land={e.land} className="mb-4" />
      <div className="hc-erg-kopf">
        <div className="hc-erg-kopf-text">
          <h1 className="hc-erg-h1" data-e="1">
            {e.ueberschrift}
          </h1>
          <p className="hc-erg-match-satz" data-e="2">
            {e.satz}
          </p>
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
          </div>
          <Haken zeilen={e.vorteile} />
          <div className="hc-erg-knopfzeile">
            <Knopf link={e.link} text={e.knopf} partner={e.partner} name={a.name} />
          </div>
        </div>
      </article>

      {e.auchGut && (
        <div data-e="5">
          <section className="hc-auch" aria-label="Passt auch gut">
            <h2 className="hc-auch-h">Passt auch gut</h2>
            <article className="hc-auch-karte">
              <span className="hc-auch-bild">
                <AnbieterLogo name={e.auchGut.anbieter.name} domain={e.auchGut.anbieter.domain} gross />
              </span>
              <div className="hc-auch-text">
                <h3>{e.auchGut.anbieter.name}</h3>
                <ul className="hc-auch-liste">
                  {e.auchGut.vorteile.map((v) => (
                    <li key={v}>
                      <Check aria-hidden />
                      {v}
                    </li>
                  ))}
                </ul>
                <div className="hc-auch-fuss">
                  {e.auchGut.partner ? (
                    <a href={e.auchGut.link} className="hc-auch-btn">
                      {e.auchGut.knopf}*
                      <ArrowRight className="hc-pfeil" aria-hidden />
                    </a>
                  ) : (
                    <a href={e.auchGut.link} target="_blank" rel="nofollow noopener" data-normaler-link className="hc-auch-btn">
                      {`Zu ${e.auchGut.anbieter.name}`}
                      <ArrowRight className="hc-pfeil" aria-hidden />
                    </a>
                  )}
                </div>
              </div>
            </article>
          </section>
        </div>
      )}

      <p className="mt-6 text-[15px]">
        <Link to={e.vergleichPfad} className="font-semibold text-primary underline-offset-2 hover:underline">
          {e.vergleichText}
        </Link>
      </p>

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
          <Knopf link={e.link} text={`Bei ${a.name} eröffnen`} partner={e.partner} name={a.name} />
          {e.partner && <span className="hc-wb-werbung">Werbung</span>}
        </div>
      </section>

      {(e.partner || e.auchGut?.partner) && <p className="hc-werbung">{WERBEHINWEIS}</p>}
      <button type="button" onClick={onNeu} className="hc-neu hc-neu--klein">
        Check neu starten
      </button>
    </section>
  );
};

export default CheckErgebnisLand;
