import type { ReactNode } from "react";
import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import eliasPortrait from "@/assets/elias-autor.webp";
import { motive, type MotivName } from "@/components/motive";
import { emailGueltig } from "@/lib/anmeldung";
import { gemerkteQuelle } from "@/lib/attribution";
import { gemerktLesen, merken, stufeMerken, vergessen, type Gemerkt } from "@/lib/merken";
import { EINWILLIGUNG, optinAnmelden, optinDaten, optinNachtragen, type Anmeldung, type Stufe, type Vorhaben } from "@/lib/optin";
import type { OptinFreebie } from "@/data/optin";

/** Was die Danke-Seite über den Router-State bekommt. Nie über die Adresse. */
export type DankeState = { vorname: string; stufe?: Stufe; vorhaben?: Vorhaben[] };

export const stufen: { key: Stufe; titel: string; text: string }[] = [
  { key: "einsteiger", titel: "Einstieg", text: "Ich starte neu und brauche klare Grundlagen." },
  { key: "fortgeschritten", titel: "Fortgeschritten", text: "Ich kenne die Grundlagen und will Anlagen besser einordnen." },
  { key: "profi", titel: "Profi", text: "Ich investiere schon und will Prüfung und Reinigung vertiefen." },
];

/** Wortgleich die erste Frage des Vergleichs-Assistenten (Test in `optinKarte.test.ts`). */
export const vorhabenFrage = "Wobei kann ich dir helfen?";
export const vorhabenAntworten: { key: Vorhaben; titel: string; bild: MotivName }[] = [
  { key: "anlegen", titel: "Sparen und anlegen", bild: "wachsen" },
  { key: "konto", titel: "Konto für den Alltag", bild: "karte" },
  { key: "steuer", titel: "Steuererklärung", bild: "steuer" },
];

/**
 * Der Satz unter den Feldern, derselbe auf jeder Karte, gebaut wie auf der Seite des Girokonto Guide (GuideSeite).
 * Elias, 31.12.2026: „Das haben wir doch schon bei dem Girokonto-Guide … Das kannst du dir einfach da abgucken.“
 * Vorher stand hier nur der Hinweis auf die Datenschutzerklärung, nichts von späteren Mails. Kein Häkchen (AG4-05).
 * Ändert sich der Wortlaut, bekommt `EINWILLIGUNG` in `src/lib/optin.ts` einen neuen Wert.
 */
export const EINWILLIGUNG_TEXT = "Du bekommst den Link und danach ein paar Mails von mir, abmelden geht jederzeit.";

const gross = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/**
 * Was diese Seite schon gesendet hat. Nur im Speicher, nie im Browser abgelegt. Auf
 * einer Seite können zwei Karten stehen; wer dieselbe Adresse zweimal abschickt, bekäme sonst
 * eine zweite Bestätigungsmail.
 */
const gesendet = new Map<string, Promise<Anmeldung>>();

const feld =
  "h-12 w-full rounded-lg border border-border bg-background px-4 text-[16px] text-foreground placeholder:text-muted-foreground/70 transition focus:border-primary/60 focus:outline-none focus:ring-2 focus:ring-primary/15";

/** Was die Karte vom Freebie braucht: die Opt-in-Freebies aus `optin.ts`. */
export type KartenFreebie = Pick<OptinFreebie, "ueberschrift" | "nutzen" | "knopf"> & { id: string; direkt?: boolean };

type Props = {
  freebie: KartenFreebie;
  /** GG2-04: ohne Rahmen, Felder am Laptop nebeneinander, sehr großer Knopf. Den Datenschutz-Satz zeigt dann die Seite selbst (GuideSeite). */
  schlicht?: boolean;
  /** `seite`: eigene Opt-in-Seite mit Kopf und H1. `eingebettet`: an der Schnittkante einer Vorlage. */
  variante?: "seite" | "eingebettet";
  /** Ohne eigene Überschrift, wenn die Seite drumherum schon eine hat (z. B. /guide). */
  ohneUeberschrift?: boolean;
  /** Ein Satz direkt unter dem Knopf (z. B. „Ich schicke dir den Guide direkt zu.“). */
  knopfHinweis?: ReactNode;
  /**
   * Statt Klickfragen und Danke-Seite: was nach dem Speichern der Adresse passiert (für eine Unterseite je Freebie wie /guide: das
   * Freebie öffnet sich sofort; die Zwischenseiten /hol/<wort> sind seit VG24-05 weg). Bekommt den Vornamen.
   */
  nachAbsenden?: (vorname: string) => void;
};

/**
 * Die Opt-in-Karte (Baustein 29 der Bauanleitung), drei Schritte nach GoodMorning
 * (Vault raw 2026-09-26-doomscroll-web/bilder/goodmorning-01): E-Mail zuerst und sofort
 * gespeichert, dann zwei Klickfragen mit „Überspringen“. Die Einwilligung ist ein Häkchen wie
 * bei SKAILE (skaile-danke-04). Danach die Danke-Seite, der Vorname reist im Router-State.
 *
 * Seit 09.10.2026 merkt sich das Gerät die Anmeldung (`src/lib/merken.ts`): Wer wiederkommt,
 * holt die nächste Vorlage mit einem Klick, ohne Felder. Seit 27.10.2026 (Elias, MC1, Nachricht 8)
 * schaltet das Gerät nichts mehr frei: Jede Vorlage kommt als Link per Mail, auch beim Klick
 * ohne Felder, die Karte ist die Tür Webseite. Das Freebie selbst liegt unter einem versteckten
 * Pfad (`vollPfad`), den die Instagram-DM und die Mail kennen. Vor dem ersten Klick steht nichts
 * von den zwei Fragen, auch keine Schrittzahl (Elias, 09.10.2026).
 *
 * AG4 (23.11.2026, Elias: „Vorname, Mail und dann kriegen die den zugesendet“): Der Guide hat keine Klickfragen mehr.
 * Nach Vorname und Adresse geht es sofort auf /danke/guide; die Stufe wird nicht mehr gefragt (Make legt ohne Stufe
 * alle in „Einsteiger“, dort hängt die Mail mit dem einen Guide).
 */
const OptinKarte = ({ freebie, variante = "eingebettet", ohneUeberschrift = false, schlicht = false, knopfHinweis, nachAbsenden }: Props) => {
  const { pathname, search } = useLocation();
  const navigate = useNavigate();
  const [schritt, setSchritt] = useState<1 | 2 | 3>(1);
  const [vorname, setVorname] = useState("");
  const [email, setEmail] = useState("");
  const [firma, setFirma] = useState("");
  const [sendet, setSendet] = useState(false);
  const [fehler, setFehler] = useState<string | null>(null);
  const [anmeldung, setAnmeldung] = useState<Anmeldung | null>(null);
  /** Die Adresse, die wirklich gesendet wurde, eingefroren beim Absenden. */
  const [gespeichert, setGespeichert] = useState("");
  const [stufe, setStufe] = useState<Stufe | undefined>();
  const [vorhaben, setVorhaben] = useState<Vorhaben[]>([]);
  const [gemerkt, setGemerkt] = useState<Gemerkt | null>(() => gemerktLesen());
  const [mailOffen, setMailOffen] = useState(false);
  /**
   * GG2-10 (Elias 20.12.2026: „wenn man darauf klickt schon die vorgefertigte Mail zum anklicken steht … aber nicht, dass sie einfach
   * hinterlegt wird“): Auf den Guide-Seiten bleiben die Felder immer stehen, die zuletzt benutzte Adresse ist nur ein Vorschlag.
   */
  const einKlickKarte = !schlicht && !!gemerkt;
  const vorschlag = schlicht && gemerkt && !email ? gemerkt : null;
  const frage = useRef<HTMLParagraphElement>(null);
  const emailFeld = useRef<HTMLInputElement>(null);
  const zurueck = useRef(false);

  useEffect(() => {
    if (schritt > 1) frage.current?.focus();
    else if (zurueck.current) emailFeld.current?.focus();
  }, [schritt]);

  const nachtragen = (werte: { stufe?: Stufe; vorhaben?: Vorhaben[] }) => {
    if (!anmeldung?.token || !gespeichert) return;
    void optinNachtragen({ abonnent: gespeichert, token: anmeldung.token, freebie: freebie.id, ...werte });
  };

  const absenden = async (e: React.FormEvent) => {
    e.preventDefault();
    if (sendet) return;
    if (!emailGueltig(email)) {
      setFehler("Bitte gib eine gültige E-Mail-Adresse ein.");
      return;
    }
    const adresse = email.trim();
    const schluessel = `${freebie.id}|${adresse.toLowerCase()}`;
    setSendet(true);
    setFehler(null);
    try {
      let laeuft = gesendet.get(schluessel);
      if (!laeuft) {
        const src = new URLSearchParams(search).get("src") ?? gemerkteQuelle();
        laeuft = optinAnmelden(
          optinDaten({ email: adresse, vorname, freebie: freebie.id, pfad: pathname, src, lang: document.documentElement.lang, firma }),
        );
        gesendet.set(schluessel, laeuft);
      }
      setAnmeldung(await laeuft);
      setGespeichert(adresse);
      setGemerkt(merken({ email: adresse, vorname, einwilligung: EINWILLIGUNG, freebie: freebie.id }));
      if (nachAbsenden) {
        nachAbsenden(vorname.trim());
        return;
      }
      if (freebie.id === "guide" || freebie.direkt) {
        const state: DankeState = { vorname: vorname.trim() };
        navigate(`/danke/${freebie.id}`, { state });
        return;
      }
      setSchritt(2);
    } catch {
      gesendet.delete(schluessel);
      setFehler("Das hat gerade nicht geklappt. Versuch es gleich noch einmal oder schreib an elias@finanzmuslim.com.");
    } finally {
      setSendet(false);
    }
  };

  /** Wer wiederkommt: ein Klick, keine Felder, der Link kommt per Mail. */
  const einKlick = async () => {
    if (sendet || !gemerkt) return;
    setSendet(true);
    setFehler(null);
    try {
      const src = new URLSearchParams(search).get("src") ?? gemerkteQuelle();
      await optinAnmelden(
        optinDaten({
          email: gemerkt.email,
          vorname: gemerkt.vorname,
          freebie: freebie.id,
          pfad: pathname,
          src,
          lang: document.documentElement.lang,
          firma: "",
          einwilligung: gemerkt.einwilligung,
        }),
      );
      merken({ email: gemerkt.email, vorname: gemerkt.vorname, einwilligung: gemerkt.einwilligung, freebie: freebie.id });
      if (nachAbsenden) {
        setSendet(false);
        nachAbsenden(gemerkt.vorname);
        return;
      }
      const state: DankeState = { vorname: gemerkt.vorname, stufe: gemerkt.stufe };
      navigate(`/danke/${freebie.id}`, { state });
    } catch {
      setFehler("Das hat gerade nicht geklappt. Versuch es gleich noch einmal oder schreib an elias@finanzmuslim.com.");
      setSendet(false);
    }
  };

  const stufeWaehlen = (s?: Stufe) => {
    setStufe(s);
    if (s) {
      nachtragen({ stufe: s });
      stufeMerken(s);
    }
    setSchritt(3);
  };

  const fertig = (auswahl: Vorhaben[]) => {
    if (auswahl.length) nachtragen({ stufe, vorhaben: auswahl });
    const state: DankeState = { vorname: vorname.trim(), stufe, vorhaben: auswahl };
    navigate(`/danke/${freebie.id}`, { state });
  };

  const andereAdresse = () => {
    zurueck.current = true;
    setSchritt(1);
    setEmail("");
    setGespeichert("");
    setAnmeldung(null);
    setStufe(undefined);
    setVorhaben([]);
    setFehler(null);
    vergessen();
    setGemerkt(null);
  };

  const Ueberschrift = variante === "seite" ? "h1" : "h2";

  return (
    <div className={schlicht ? "relative text-left" : "relative overflow-hidden rounded-lg border border-border bg-card p-6 text-left shadow-[0_4px_24px_rgba(0,0,0,0.08)] sm:p-8"}>

      {variante === "seite" && (
        <div className="mb-5 flex items-center gap-3">
          <span className="h-11 w-11 shrink-0 overflow-hidden rounded-full bg-primary">
            <img src={eliasPortrait} alt="" className="h-full w-full object-cover" />
          </span>
          <span className="leading-tight">
            <span className="block text-[15px] font-bold text-foreground">Elias El-Gendy</span>
            <span className="block text-[13px] text-muted-foreground">finanzmuslim</span>
          </span>
        </div>
      )}

      {schritt > 1 && (
        <>
          <p className="text-[12px] font-semibold text-muted-foreground">Frage {schritt - 1} von 2</p>
          <div className="mt-2 h-1 w-full overflow-hidden rounded bg-accent" aria-hidden>
            <div
              className="h-full rounded bg-primary transition-[width] duration-300"
              style={{ width: `${((schritt - 1) / 2) * 100}%` }}
            />
          </div>
        </>
      )}

      <div>
        {schritt === 1 && gemerkt && einKlickKarte && (
          <>
            {!ohneUeberschrift && (
              <>
                <Ueberschrift className="text-[26px] font-bold leading-[1.15] tracking-tight text-foreground sm:text-[30px]">
                  {freebie.ueberschrift[0]} <span className="text-primary">{freebie.ueberschrift[1]}</span>
                </Ueberschrift>
                <p className="mt-3 text-[16px] leading-relaxed text-foreground/75">{freebie.nutzen}</p>
              </>
            )}
            {fehler && (
              <p role="alert" className="mt-4 text-[14px] leading-relaxed text-destructive">
                {fehler}
              </p>
            )}
            <button
              type="button"
              disabled={sendet}
              onClick={einKlick}
              className={`btn-leuchte h-[52px] w-full px-6 text-[17px] disabled:opacity-60 ${ohneUeberschrift ? "" : "mt-5"}`}
            >
              {sendet ? "Wird gesendet …" : freebie.knopf}
              {!sendet && <ArrowRight className="h-5 w-5" aria-hidden />}
            </button>
            {knopfHinweis && <p className="mt-3 text-center text-[15px] font-medium leading-snug text-foreground">{knopfHinweis}</p>}
            <Bekannt adresse={gemerkt.email} andereAdresse={andereAdresse} />
          </>
        )}

        {schritt === 1 && !einKlickKarte && (
          <>
            {!ohneUeberschrift && (
              <>
                <Ueberschrift className="text-[26px] font-bold leading-[1.15] tracking-tight text-foreground sm:text-[30px]">
                  {freebie.ueberschrift[0]} <span className="text-primary">{freebie.ueberschrift[1]}</span>
                </Ueberschrift>
                <p className="mt-3 text-[16px] leading-relaxed text-foreground/75">{freebie.nutzen}</p>
              </>
            )}

            <form onSubmit={absenden} noValidate className={ohneUeberschrift ? "" : "mt-5"}>
              <fieldset disabled={sendet} className={schlicht ? "grid gap-3 lg:grid-cols-2" : "flex flex-col gap-3"}>
              <input
                type="text"
                name="vorname"
                autoComplete="given-name"
                placeholder={freebie.id === "guide" || freebie.direkt ? "Vorname" : "Vorname (freiwillig)"}
                aria-label={freebie.id === "guide" || freebie.direkt ? "Vorname" : "Vorname, freiwillig"}
                value={vorname}
                onChange={(e) => setVorname(e.target.value)}
                className={feld}
              />
              <div
                className="relative"
                onFocus={() => setMailOffen(true)}
                onBlur={(e) => !e.currentTarget.contains(e.relatedTarget as Node | null) && setMailOffen(false)}
              >
                <input
                  ref={emailFeld}
                  type="email"
                  name="email"
                  autoComplete={vorschlag ? "off" : "email"}
                  inputMode="email"
                  placeholder="E-Mail-Adresse"
                  aria-label="E-Mail-Adresse"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={feld}
                />
                {vorschlag && mailOffen && (
                  <button
                    type="button"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => {
                      setEmail(vorschlag.email);
                      if (!vorname.trim() && vorschlag.vorname) setVorname(vorschlag.vorname);
                      setFehler(null);
                      emailFeld.current?.focus();
                    }}
                    className="absolute inset-x-0 top-full z-20 mt-1 flex min-h-[48px] items-center truncate rounded-lg border border-border bg-background px-4 text-left text-[16px] text-foreground shadow-lg hover:bg-accent"
                  >
                    <span className="truncate">{vorschlag.email}</span>
                  </button>
                )}
              </div>
              <input
                type="text"
                name="firma"
                value={firma}
                onChange={(e) => setFirma(e.target.value)}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="hidden"
              />
              {/* Elias AG4-05 (24.11.2026): no newsletter tick box, only a plain notice with the privacy link. */}
              {!schlicht && (
                <p className="text-[13px] leading-snug text-muted-foreground">
                  {EINWILLIGUNG_TEXT} Mit dem Absenden hast du die{" "}
                  <a href="/datenschutz" className="underline">Datenschutzerklärung</a> zur Kenntnis genommen.
                </p>
              )}
              {fehler && (
                <p role="alert" className="text-[14px] leading-relaxed text-destructive lg:col-span-full">
                  {fehler}
                </p>
              )}
              <button
                type="submit"
                disabled={sendet}
                className={`btn-leuchte w-full px-6 disabled:opacity-60 ${schlicht ? "h-[64px] text-[20px] lg:col-span-full" : "mt-1 h-[52px] text-[17px]"}`}
              >
                {sendet ? "Wird gesendet …" : freebie.knopf}
                {!sendet && <ArrowRight className="h-5 w-5" aria-hidden />}
              </button>
              {knopfHinweis && <p className="text-center text-[15px] font-medium leading-snug text-foreground lg:col-span-full">{knopfHinweis}</p>}
              </fieldset>
            </form>

            {!schlicht && (
              <p className="mt-4 text-[12px] leading-relaxed text-muted-foreground">
                Hinweise zur Erfolgsmessung und zum Widerruf:{" "}
                <Link to="/datenschutz" className="text-primary underline underline-offset-2">
                  Datenschutz
                </Link>
              </p>
            )}
          </>
        )}

        {schritt === 2 && (
          <div className="mt-4">
            <p ref={frage} tabIndex={-1} className="text-[22px] font-bold leading-tight text-foreground outline-none">
              Wo stehst du beim Anlegen?
            </p>
            <div className="mt-5 flex flex-col gap-3">
              {stufen.map((s) => (
                <button
                  key={s.key}
                  type="button"
                  onClick={() => stufeWaehlen(s.key)}
                  className="min-h-[64px] rounded-lg border border-border bg-background p-4 text-left transition-colors hover:border-primary hover:bg-accent"
                >
                  <span className="block text-[16px] font-semibold text-foreground">{s.titel}</span>
                  <span className="mt-0.5 block text-[14px] leading-relaxed text-muted-foreground">{s.text}</span>
                </button>
              ))}
            </div>
            <Fuss adresse={gespeichert} andereAdresse={andereAdresse} ueberspringen={() => stufeWaehlen(undefined)} />
          </div>
        )}

        {schritt === 3 && (
          <div className="mt-4">
            <p ref={frage} tabIndex={-1} className="text-[22px] font-bold leading-tight text-foreground outline-none">
              {vorhabenFrage}
            </p>
            <p className="mt-2 text-[15px] text-muted-foreground">Mehrere möglich.</p>
            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              {vorhabenAntworten.map((a) => {
                const aktiv = vorhaben.includes(a.key);
                const Motiv = motive[a.bild];
                return (
                  <button
                    key={a.key}
                    type="button"
                    aria-pressed={aktiv}
                    onClick={() => setVorhaben((v) => (aktiv ? v.filter((x) => x !== a.key) : [...v, a.key]))}
                    className={`flex min-h-[64px] items-center gap-3 rounded-lg border p-3 text-left transition-colors sm:flex-col sm:items-start ${
                      aktiv ? "border-primary bg-accent" : "border-border bg-background hover:border-primary"
                    }`}
                  >
                    <span className="block h-12 w-12 shrink-0 overflow-hidden rounded-lg" aria-hidden>
                      <Motiv />
                    </span>
                    <span className="flex-1 text-[16px] font-semibold leading-snug text-foreground">{a.titel}</span>
                    {aktiv && <Check className="h-5 w-5 shrink-0 text-primary sm:hidden" aria-hidden />}
                  </button>
                );
              })}
            </div>
            <button
              type="button"
              disabled={!vorhaben.length}
              onClick={() => fertig(vorhaben)}
              className="btn-leuchte mt-5 h-[52px] w-full px-6 text-[17px] disabled:opacity-50"
            >
              Weiter
              <ArrowRight className="h-5 w-5" aria-hidden />
            </button>
            <Fuss adresse={gespeichert} andereAdresse={andereAdresse} ueberspringen={() => fertig([])} />
          </div>
        )}
      </div>
    </div>
  );
};

/** Für Wiederkehrer: welche Adresse gemerkt ist, und der Weg, sie zu löschen. */
const Bekannt = ({ adresse, andereAdresse }: { adresse: string; andereAdresse: () => void }) => (
  <p className="mt-3 text-center text-[13px] text-muted-foreground">
    <span className="ph-no-capture ph-mask [overflow-wrap:anywhere]">{adresse}</span>{" "}
    <button type="button" onClick={andereAdresse} className="min-h-[44px] underline underline-offset-2 hover:text-foreground">
      Andere Adresse
    </button>
  </p>
);

/** Unter den Fragen: die gespeicherte Adresse statt eines Zurück ins Formular, dazu Überspringen. */
const Fuss = ({ adresse, andereAdresse, ueberspringen }: { adresse: string; andereAdresse: () => void; ueberspringen: () => void }) => (
  <div className="mt-4 flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
    <p className="min-w-0 text-[13px] text-muted-foreground">
      Gespeichert: <span className="ph-no-capture ph-mask [overflow-wrap:anywhere]">{adresse.trim()}</span>{" "}
      <button type="button" onClick={andereAdresse} className="min-h-[44px] underline underline-offset-2 hover:text-foreground">
        Andere Adresse
      </button>
    </p>
    <button
      type="button"
      onClick={ueberspringen}
      className="min-h-[44px] text-[14px] font-semibold text-primary hover:underline"
    >
      Überspringen
    </button>
  </div>
);

export default OptinKarte;
