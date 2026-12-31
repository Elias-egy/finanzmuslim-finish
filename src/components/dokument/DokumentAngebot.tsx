import { useMemo, useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { AnbieterLogo } from "@/components/AnbieterLogo";
import type { Antworten } from "@/data/halalFinanzCheck";
import { dokumentAus, type DZelle, type VergleichsDokument } from "@/data/vergleichsDokument";
import { emailGueltig } from "@/lib/anmeldung";
import { gemerkteQuelle } from "@/lib/attribution";
import { codeAus, vergleichMerken } from "@/lib/meinVergleich";
import { gemerktLesen, merken } from "@/lib/merken";
import { ereignis } from "@/lib/messung";
import { VERGLEICH_PFAD } from "@/lib/vergleichAdresse";
import { VERGLEICH_EINWILLIGUNG, VERGLEICH_KENNUNG, vergleichAnfordern, vergleichDaten } from "@/lib/vergleichMail";
import "@/styles/checkAusbau.css";

/**
 * Das Angebot unter dem kleinen Ergebnis (Elias 31.12.2026: „dass die Leute ein kleines Ergebnis bekommen und sagen, hey, du kriegst was Größeres …
 * Hier deine E-Mail-Adresse“). Das kleine Ergebnis bleibt vollständig; hier gibt es mehr davon.
 * Der Ausschnitt zeigt echte Zeilen des eigenen Dokuments. Satz unter dem Knopf wie beim Girokonto Guide, kein Häkchen.
 * Nach dem Absenden öffnet sich das Dokument sofort (wie DankeKonto), die Mail bringt den Weg dorthin noch einmal.
 */
const AUSSCHNITT = { konto: ["keinDispoAbStart", "kontofuehrung", "bargeldEinzahlen"], depot: ["halalEtfsFonds", "sparrate", "orderkosten"] } as const;
const SPALTEN = 3;

const Wert = ({ z }: { z: DZelle }) => (z.art === "ja" ? <Check className="hc-dok-ja" role="img" aria-label="Ja" /> : <b>{z.text}</b>);

const Ausschnitt = ({ d }: { d: VergleichsDokument }) => {
  const zeilen = d.gruppen.flatMap((g) => g.zeilen);
  const gezeigt = AUSSCHNITT[d.art].map((k) => zeilen.find((z) => z.key === k)!);
  return (
    <div className="hc-dok-vorschau" aria-hidden>
      <div className="hc-dok-blatt">
        <div className="hc-dok-reihe hc-dok-reihe--kopf">
          {d.spalten.slice(0, SPALTEN).map((s) => (
            <span key={s.id}>
              <AnbieterLogo name={s.name} domain={s.domain} gross />
            </span>
          ))}
        </div>
        {gezeigt.map((z) => (
          <div key={z.key} className="hc-dok-zeile">
            <p>{z.label}</p>
            <div className="hc-dok-reihe">
              {z.zellen.slice(0, SPALTEN).map((c, i) => (
                <span key={d.spalten[i].id}>
                  {/* Bei der Sparkasse ist die Gebühr ein Beispiel (HaspaJoker), im Dokument steht es ausgeschrieben. */}
                  <Wert z={z.key === "kontofuehrung" && i === 0 && d.heute?.beispiel ? { ...c, text: `z. B. ${c.text}` } : c} />
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
      <p>und {d.punkte - gezeigt.length} weitere Punkte</p>
    </div>
  );
};

/** Wer schon bei der Empfehlung ist, bekommt im Dokument keine Schritte; dann verspricht der Satz auch keine. */
export const angebotSatz = (d: VergleichsDokument): string => {
  if (d.art === "konto") {
    const dazu = [...(d.heute ? ["was du im Jahr sparst"] : []), ...(d.schonDa ? [] : ["jeder Schritt bis zum fertigen Konto"])];
    return `${d.heute ? `${d.heute.name} und fünf` : "Fünf"} Girokonten in ${d.punkte} Punkten nebeneinander.${dazu.length ? ` Dazu ${dazu.join(" und ")}.` : ""}`;
  }
  return `${d.spalten.length === 5 ? "Fünf" : "Sechs"} Depots in ${d.punkte} Punkten nebeneinander. Dazu die Halal-ETFs, die es dort gibt${d.schonDa ? "" : ", und jeder Schritt bis zum ersten Sparplan"}.`;
};

const DokumentAngebot = ({ antworten }: { antworten: Antworten }) => {
  const navigate = useNavigate();
  const d = useMemo(() => dokumentAus(antworten), [antworten]);
  const code = codeAus(antworten);
  const [gemerkt] = useState(() => gemerktLesen());
  const [vorname, setVorname] = useState("");
  const [email, setEmail] = useState("");
  const [firma, setFirma] = useState("");
  const [sendet, setSendet] = useState(false);
  const [fehler, setFehler] = useState<string | null>(null);
  if (!d || !code) return null;
  const kennung = VERGLEICH_KENNUNG[d.art];
  const schonGeholt = gemerkt?.geholt.includes(kennung) ?? false;

  const oeffnen = (name: string) => {
    vergleichMerken(code);
    navigate(VERGLEICH_PFAD, { state: { code, vorname: name } });
  };

  const absenden = async (e: React.FormEvent) => {
    e.preventDefault();
    if (sendet) return;
    if (!emailGueltig(email)) {
      setFehler("Bitte gib eine gültige E-Mail-Adresse ein.");
      return;
    }
    setSendet(true);
    setFehler(null);
    try {
      await vergleichAnfordern(vergleichDaten({ email, vorname, art: d.art, src: gemerkteQuelle(), lang: document.documentElement.lang, firma }));
      merken({ email, vorname, einwilligung: VERGLEICH_EINWILLIGUNG, freebie: kennung });
      ereignis("dokument_angefordert", { art: d.art });
      oeffnen(vorname.trim());
    } catch {
      setFehler("Das hat gerade nicht geklappt. Versuch es gleich noch einmal.");
      setSendet(false);
    }
  };

  return (
    <section className="hc-dok" aria-labelledby="hc-dok-h" data-angebot={d.art}>
      <h2 id="hc-dok-h">Hol dir den großen Vergleich</h2>
      <p>{angebotSatz(d)}</p>
      <Ausschnitt d={d} />
      {schonGeholt ? (
        <button type="button" className="hc-btn hc-dok-knopf" onClick={() => oeffnen(gemerkt!.vorname)}>
          Großen Vergleich öffnen
          <ArrowRight className="hc-pfeil" aria-hidden />
        </button>
      ) : (
        <form onSubmit={absenden} noValidate>
          <label>
            <span className="hc-nur-sr">Vorname</span>
            <input name="vorname" autoComplete="given-name" placeholder="Vorname" value={vorname} onChange={(e) => setVorname(e.target.value)} />
          </label>
          <label>
            <span className="hc-nur-sr">E-Mail-Adresse</span>
            <input
              name="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              placeholder="E-Mail-Adresse"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-invalid={fehler ? true : undefined}
              aria-describedby={fehler ? "hc-dok-fehler" : undefined}
            />
          </label>
          <input className="hc-dok-falle" name="firma" tabIndex={-1} autoComplete="off" aria-hidden value={firma} onChange={(e) => setFirma(e.target.value)} />
          {fehler && (
            <p id="hc-dok-fehler" role="alert" className="hc-dok-fehler">
              {fehler}
            </p>
          )}
          <button type="submit" className="hc-btn hc-dok-knopf" disabled={sendet}>
            {sendet ? "Einen Moment" : "Schick mir den Vergleich"}
            <ArrowRight className="hc-pfeil" aria-hidden />
          </button>
          {/* Wortlaut geändert? Dann bekommt VERGLEICH_EINWILLIGUNG (vergleichMail.ts) einen neuen Wert. */}
          <p className="hc-dok-satz">
            Du bekommst dein Dokument und danach ein paar Mails von mir, abmelden geht jederzeit. Mit dem Absenden hast du die{" "}
            <Link to="/datenschutz">Datenschutzerklärung</Link> zur Kenntnis genommen.
          </p>
          <p className="hc-dok-satz">Deine Antworten stehen nicht in der Mail.</p>
        </form>
      )}
    </section>
  );
};

export default DokumentAngebot;
