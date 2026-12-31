import { lazy, Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import Seo from "@/components/Seo";
import CheckVerkaufsseite from "@/components/CheckVerkaufsseite";
import CheckChat from "@/components/CheckChat";
import BankSuche, { DepotSuche } from "@/components/BankSuche";
import CheckErgebnis from "@/components/CheckErgebnis";
import CheckErgebnisLand from "@/components/CheckErgebnisLand";
import CheckGeschaeftRunde from "@/components/CheckGeschaeftRunde";
import { LandZeile } from "@/components/land/LandZeile";
import CheckLaden, { LADEN_VORHANG_MS } from "@/components/CheckLaden";
import { checkAusbau } from "@/config/checkAusbau";
import { ereignis } from "@/lib/messung";
import { abFassung } from "@/lib/abTest";
import { useBesucherLand } from "@/lib/useLand";
import { landAusAbfrage, partnerLinkMitLand, type Land } from "@/lib/land";
import {
  AB_TEST,
  DEPOTS_VERGLICHEN,
  FRAGEN,
  artAus,
  artVon,
  ergebnisAus,
  ladenTexte,
  ersteAntwortAus,
  fragenGesamt,
  frageFuer,
  naechsteFrage,
  UNSICHER_SATZ,
  quelleAus,
  type Antworten,
  type Art,
  type FrageId,
} from "@/data/halalFinanzCheck";
import { geschaeftEinstiegAusCheck, gEinstiegAus, type GHerkunft } from "@/data/geschaeftskontoCheckPfad";
import { girokontoAnzeige } from "@/data/anzeige/girokonto";
import type { BankWahl } from "@/data/bankSuche";
import type { DepotWahl } from "@/data/depotSuche";
import "@/styles/halalFinanzCheck.css";
import "@/styles/checkAusbau.css";

const DokumentAngebot = lazy(() => import("@/components/dokument/DokumentAngebot"));

/**
 * Halal-Finanz-Check, RN8 (15.11.2026): zwei Arten auf einem Gerüst, gesteuert über die Adresse.
 *  /check?art=konto   Bankkonto-Check: Wie bezahlst du, Bank von heute (Suchleiste), Ergebnis „Von der <Bank> zur norisbank“
 *  /check?art=depot   Depot-Check (RN10-07): Hast du schon ein Depot (bei Ja: Wo?), Was ist dir wichtiger, Worin willst du investieren
 *                     (Fassung b: Monatsbetrag), Ergebnis mit Passung in Prozent
 *  /check             überall dieselbe erste Frage „Was suchst du gerade?“; nur das grüne Etikett wandert je Quelle (hinweisJeQuelle)
 * Wer direkt kommt (Startseite, Instagram), sieht zuerst die Verkaufsseite (CheckVerkaufsseite), „Check starten“ führt auf derselben
 * Route zur ersten Frage (?schritt=fragen). Wer aus einem Freebie kommt (CheckEinstieg.tsx: ?quelle=…&start=2&a1=konto|invest|unsicher),
 * sieht keine Verkaufsseite, die Antwort auf „Was suchst du gerade?“ ist schon da und der Chat geht bei Frage 2 weiter. Alte Adressen mit ?ziel=konto|invest|beides
 * laufen weiter (Konto und Beides in den Bankkonto-Weg, Investieren in den Depot-Weg).
 * Die Bank von heute bleibt im Zustand der Seite: nie in der Adresse, nie im /out-Link, in der Messung nur die Gruppe.
 * VG24-02 (03.12.2026, Elias: „du hast nur ein Selbsttest. Der sagt neues Bankkonto, Depot zum Investieren oder Geschäftskonto. Und dann kann
 * noch unsicher raus … Weil dann kann man den von überall machen“): „Geschäftskonto“ ist die dritte Antwort auf „Was suchst du gerade?“ und führt
 * im selben Chat in die Geschäftskonto-Runde (src/components/CheckGeschaeftRunde.tsx). Das ersetzt die alte Regel „Normalos sehen Geschäftskonten
 * nie“ (SEO89-01). Wer mit Geschäftskonto-Herkunft kommt (?art=geschaeftskonto, ?quelle=business|geschaeftskonto-blog|geschaeftskonto-freebie,
 * ?a1=geschaeft), hat die erste Frage schon beantwortet; dort steht „passt zu deiner Anfrage“. Die alte Adresse /check/geschaeftskonto leitet hierher
 * weiter (src/pages/GeschaeftskontoCheck.tsx).
 * 50:50-Test check-depotfrage (?ab=a|b) auf dem Depot-Weg bleibt, die Fassung steht am Ende der Kennung am Knopf.
 * Logik und Texte: src/data/halalFinanzCheck.ts, Bank-Suche: src/data/bankSuche.ts.
 */
const ZIEL_ZU_ART: Record<string, Art> = { konto: "konto", beides: "konto", invest: "depot" };

/** Herkunft aus der Adresse, wenn der Besucher ein Geschäftskonto sucht (dann ist die erste Frage schon beantwortet); sonst null. */
const geschaeftHerkunft = (params: URLSearchParams): GHerkunft | null =>
  geschaeftEinstiegAusCheck(params.get("art"), params.get("quelle"), params.get("a1"));

const anfang = (params: URLSearchParams): { antworten: Antworten; verlauf: FrageId[]; gestartet: boolean } => {
  if (geschaeftHerkunft(params)) return { antworten: { ziel: "geschaeft" }, verlauf: ["ziel"], gestartet: true };
  const art = artAus(params.get("art"));
  const start = params.get("start") === "2";
  if (start) {
    // Aus einem Freebie (RN10-07): ?a1= ist die Antwort auf „Was suchst du gerade?“ (alte Adressen mit Zahlung oder Erfahrung laufen weiter).
    const a = ersteAntwortAus(art, params.get("a1"));
    const verlauf = (["ziel", "zahlung", "hatDepot"] as FrageId[]).filter((id) => a[id] !== undefined);
    return { antworten: a, verlauf, gestartet: true };
  }
  const legacy = ZIEL_ZU_ART[params.get("ziel") ?? ""];
  if (legacy) return { antworten: { art: legacy }, verlauf: [], gestartet: true };
  // Direkter Einstieg (auch mit ?art=): zuerst „Was suchst du gerade?“ wie im Original (Elias RN8-06); ?art= wählt nur die Verkaufsseite.
  return { antworten: {}, verlauf: [], gestartet: params.get("schritt") === "fragen" };
};

const HalalFinanzCheck = () => {
  const [params, setParams] = useSearchParams();
  const navigate = useNavigate();
  const quelle = quelleAus(params.get("quelle"));
  const artAdresse = artAus(params.get("art"));
  // Zuteilung einmal je Besucher, ?ab=a oder ?ab=b erzwingt eine Fassung (src/lib/abTest.ts).
  const [fassung] = useState(() => abFassung(AB_TEST));
  const [ausbau] = useState(() => checkAusbau(params.toString()));
  const start = useRef(anfang(params));
  const [antworten, setAntworten] = useState<Antworten>(start.current.antworten);
  const [verlauf, setVerlauf] = useState<FrageId[]>(start.current.verlauf);
  const [gewaehlt, setGewaehlt] = useState<string | null>(null);
  const oben = useRef<HTMLDivElement>(null);
  // Kam jemand von einer anderen Seite direkt zur ersten Frage (Startseite, 31.12.2026)? Dann führt „Zurück“ dorthin, nicht auf die Verkaufsseite.
  const direktEinstieg = useRef(params.get("schritt") === "fragen");

  const gHerkunft = geschaeftHerkunft(params);
  const gestartet =
    params.get("schritt") === "fragen" || params.get("start") === "2" || Boolean(ZIEL_ZU_ART[params.get("ziel") ?? ""]) || gHerkunft !== null;
  // Quelle der Geschäftskonto-Runde: die Herkunft aus der Adresse, sonst Kopf oder Menü, alles andere „homepage“ (Kennung fg…hp).
  const gQuelle: GHerkunft = gHerkunft ?? (quelle === "kopf" || quelle === "menue" ? (gEinstiegAus(quelle) ?? "homepage") : "homepage");
  const geschaeft = gestartet && antworten.ziel === "geschaeft";
  // VG21: Besucher aus Österreich bekommen den Match nur mit Anbietern für Wohnsitz in Österreich (src/data/landCheck.ts, wird erst
  // dann geladen), ohne die Frage nach der Bank von heute. Deutsche und Roboter sehen den Check wie bisher.
  const land = useBesucherLand();
  const [landCheck, setLandCheck] = useState<typeof import("@/data/landCheck") | null>(null);
  useEffect(() => {
    if (land === "de") return;
    let weg = false;
    void import("@/data/landCheck").then((m) => {
      if (!weg) setLandCheck(m);
    });
    return () => {
      weg = true;
    };
  }, [land]);
  const frageId = naechsteFrage(antworten, fassung, land);
  const deErgebnis = useMemo(() => (land === "de" ? ergebnisAus(antworten, quelle, fassung) : null), [antworten, quelle, fassung, land]);
  const landErgebnis = useMemo(
    () => (land !== "de" && landCheck && naechsteFrage(antworten, fassung, land) === null ? landCheck.landErgebnis(antworten, quelle, fassung, land) : null),
    [antworten, quelle, fassung, land, landCheck],
  );
  // Hält die ausdrückliche Länderwahl auch beim Öffnen eines Ergebnislinks in einem neuen Tab fest.
  const landGewaehlteAdresse = landAusAbfrage(params.toString());
  const ergebnis = useMemo(() => {
    const e = deErgebnis ?? landErgebnis;
    if (!e || landGewaehlteAdresse !== land) return e;
    const mitLand = <T extends { link?: string; auchGut?: { link: string } }>(wert: T, land: Land): T => ({
      ...wert,
      ...(wert.link ? { link: partnerLinkMitLand(wert.link, land) } : {}),
      ...(wert.auchGut ? { auchGut: { ...wert.auchGut, link: partnerLinkMitLand(wert.auchGut.link, land) } } : {}),
    });
    return mitLand(e, land);
  }, [deErgebnis, landErgebnis, landGewaehlteAdresse, land]);
  // LGC 13: Alle Fragen beantwortet, aber im Land gibt es keinen Anbieter, den wir empfehlen (Schweiz: Depot, Gold). Statt einer leeren Seite der Vergleich im Land.
  const landOhne = gestartet && !geschaeft && land !== "de" && landCheck && frageId === null && !ergebnis ? landCheck.landOhneMatch(antworten, land) : null;
  const art = artVon(antworten);
  const nummer = verlauf.length + 1;
  const gesamt = fragenGesamt(antworten, fassung, land);
  // Ladescreen vor dem Ergebnis (Elias RN9-01, RN9-02): „an“ läuft, „zu“ zieht den Vorhang (700 ms), „aus“ ist weg.
  // Das Ergebnis liegt schon darunter (inert), damit es beim Vorhang da ist.
  const [laden, setLaden] = useState<"an" | "zu" | "aus">("aus");
  const hatErgebnis = gestartet && ergebnis !== null;
  useEffect(() => {
    setLaden(hatErgebnis ? "an" : "aus");
    if (hatErgebnis) window.scrollTo?.(0, 0);
  }, [hatErgebnis]);
  const ladenFertig = () => {
    setLaden("zu");
    window.setTimeout(() => setLaden("aus"), LADEN_VORHANG_MS);
  };

  useEffect(() => {
    // Mit Geschäftskonto-Herkunft meldet die Runde selbst den Start (runde: "geschaeftskonto"), wie auf der alten Seite.
    if (gHerkunft) return;
    // `vorwahl` (31.12.2026): welche Antwort schon vor dem Test angetippt war (Startseite „Was suchst du gerade?“, Freebies); leer beim Knopf.
    ereignis("check_start", { quelle, art: artAdresse ?? "", fassung, vorwahl: params.get("start") === "2" ? (params.get("a1") ?? "") : "" });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [quelle]);

  useEffect(() => {
    if (!ergebnis) return;
    ereignis("quiz_ergebnis", {
      check: true,
      quelle,
      fassung,
      art: ergebnis.art === "konto" ? "konto" : "depot",
      ergebnis: ergebnis.art,
      anbieter: ergebnis.anbieter.out || ergebnis.anbieter.name,
      land,
      // Nur die Gruppe der Bank von heute, nie der freie Text. In Österreich gibt es weder Bank-Frage noch Prozent-Passung.
      ...("passung" in ergebnis
        ? ergebnis.art === "konto"
          ? { bank_gruppe: antworten.bank?.gruppe ?? "" }
          : { passung: ergebnis.passung }
        : {}),
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ergebnis, quelle, fassung]);

  // Beim Wechsel der Frage oder zur Verkaufsseite oben anfangen.
  useEffect(() => {
    if (gestartet) oben.current?.scrollIntoView({ block: "start" });
  }, [frageId, gestartet]);

  // Zurück bei der Verkaufsseite (Browser oder Knopf): die Antworten beginnen von vorn.
  useEffect(() => {
    if (gestartet) return;
    setAntworten({});
    setVerlauf([]);
    setGewaehlt(null);
  }, [gestartet, artAdresse]);

  // Zurück während der kurzen Antwortanimation: die alte Antwort darf danach nicht mehr eingetragen werden, sonst fehlt eine Frage (LGC 13).
  const antwortUhr = useRef<number | null>(null);
  const uhrAus = () => {
    if (antwortUhr.current !== null) window.clearTimeout(antwortUhr.current);
    antwortUhr.current = null;
  };
  useEffect(() => uhrAus, []);

  const starte = (stelle: string) => {
    ereignis("check_klick", { quelle, stelle, fassung });
    const neu = new URLSearchParams(params);
    neu.set("schritt", "fragen");
    setParams(neu);
  };

  /** Schalter `start`: Der Tipp auf der Verkaufsseite ist schon die erste Antwort, der Chat geht bei Frage 2 weiter. */
  const sofortAntwort = (wert: string) => {
    starte("sofort");
    ereignis("quiz_frage", { check: true, quelle, fassung, art: "", frage: "ziel", antwort: wert, nummer: 1 });
    setAntworten({ ziel: wert as Antworten["ziel"] });
    setVerlauf(["ziel"]);
  };

  const weiter = (id: FrageId, wert: string, zusatz: Partial<Antworten>, messwert: string) => {
    if (gewaehlt) return;
    setGewaehlt(wert);
    ereignis("quiz_frage", { check: true, quelle, fassung, art: art ?? "", frage: id, antwort: messwert, nummer });
    antwortUhr.current = window.setTimeout(() => {
      antwortUhr.current = null;
      setAntworten((a) => ({ ...a, ...zusatz }));
      setVerlauf((v) => [...v, id]);
      setGewaehlt(null);
    }, 260);
  };

  const waehle = (id: FrageId, wert: string) => weiter(id, wert, { [id]: wert } as Partial<Antworten>, wert);

  /** Die Bank von heute: im Zustand, nie in der Adresse. Die Messung bekommt nur die Gruppe. */
  const waehleBank = (b: BankWahl) => weiter("bank", b.id, { bank: b }, b.gruppe);

  /** Das Depot von heute (RN10): im Zustand, nie in der Adresse; die Messung bekommt nur die Gruppe. */
  const waehleDepot = (d: DepotWahl) => weiter("depotHeute", d.id, { depotHeute: d }, d.gruppe);

  const zurueck = () => {
    uhrAus();
    setGewaehlt(null);
    const letzte = verlauf[verlauf.length - 1];
    if (!letzte) {
      // Erste Frage: aus einem Freebie oder von der Startseite zurück dorthin, sonst zur Verkaufsseite. `idx` zählt der Router im Verlauf;
      // 0 heißt, der Link wurde von außen geöffnet, dann gäbe es kein Zurück auf unserer Seite.
      const vorher = ((window.history.state as { idx?: number } | null)?.idx ?? 0) > 0;
      if (params.get("start") === "2" || (direktEinstieg.current && vorher)) {
        navigate(-1);
        return;
      }
      const neu = new URLSearchParams(params);
      neu.delete("schritt");
      neu.delete("ziel");
      setParams(neu);
      return;
    }
    setVerlauf((v) => v.slice(0, -1));
    setAntworten((a) => {
      const neu = { ...a };
      delete neu[letzte];
      return neu;
    });
  };

  const neu = () => {
    setAntworten({});
    setVerlauf([]);
  };

  /** Vom Konto-Ergebnis in den Depot-Weg: „Depot zum Investieren“ ist damit beantwortet, der Chat geht bei Frage 2 weiter. */
  const zumDepot = () => {
    ereignis("check_klick", { quelle, stelle: ergebnis?.art === "konto" ? "ergebnis-depot" : "ergebnis", fassung });
    setAntworten({ ziel: "invest" });
    setVerlauf(["ziel"]);
  };
  /** Weg unter dem Ergebnis: dieselben Antworten, nur anders bezahlt. */
  const mitZahlung = (z: "karte" | "bar") => {
    ereignis("check_klick", { quelle, stelle: `ergebnis-${z}`, fassung });
    setAntworten((a) => ({ ...a, zahlung: z }));
    window.scrollTo?.(0, 0);
  };

  const titel =
    artAdresse === "konto"
      ? "Bankkonto-Check: Welches Konto passt zu dir? | finanzmuslim"
      : artAdresse === "depot"
        ? "Depot-Check: Welches Halal-Depot passt zu dir? | finanzmuslim"
        : "Halal-Finanz-Check: Konto, Depot oder beides? | finanzmuslim";

  // LGT 16: Ein frei getippter Name kann alles sein. Er steht danach in Ladeanzeige und Ergebnis, darum ist dann der ganze Text in Aufzeichnungen verdeckt.
  const freiGetippt = antworten.bank?.kind === "frei" || antworten.depotHeute?.kind === "frei";

  return (
    <div ref={oben} className={freiGetippt ? "hc ph-mask" : "hc"}>
      <Seo
        title={titel}
        description="Beantworte kurze Fragen und sieh, womit du halal startest: zinsfreies Bankkonto oder Halal-Depot."
        path="/check"
        noindex
      />

      {!gestartet && (
        <CheckVerkaufsseite
          onStart={starte}
          art={artAdresse}
          sofort={ausbau.start ? { frage: frageFuer("ziel", {}, quelle), onWaehle: sofortAntwort, konten: girokontoAnzeige.length, depots: DEPOTS_VERGLICHEN } : undefined}
        />
      )}

      {geschaeft && (
        <CheckGeschaeftRunde key="geschaeft" quelle={gQuelle} vorn={verlauf.length} onZurueck={zurueck} onNeu={neu} />
      )}

      {gestartet && !geschaeft && frageId && (
        <CheckChat
          key={frageId}
          frage={frageFuer(frageId, antworten, quelle)}
          nummer={nummer}
          gesamt={gesamt}
          gewaehlt={gewaehlt}
          onWaehle={(wert) => waehle(frageId, wert)}
          onZurueck={zurueck}
          antwort={
            frageId === "bank" ? (
              <BankSuche onWahl={waehleBank} />
            ) : frageId === "depotHeute" ? (
              <DepotSuche onWahl={waehleDepot} />
            ) : undefined
          }
          warum={frageId === "zahlung" && antworten.ziel === "unsicher" ? UNSICHER_SATZ : undefined}
        />
      )}

      {landOhne && (
        <section className="hc-erg hc-erg--a hc-erg--bereit" data-land-ohne-match>
          <LandZeile land={land} className="mb-4" />
          <div className="hc-erg-kopf">
            <div className="hc-erg-kopf-text">
              <h1 className="hc-erg-h1">{landOhne.ueberschrift}</h1>
              <p className="hc-erg-match-satz">{landOhne.satz}</p>
            </div>
          </div>
          <Link to={landOhne.pfad} className="hc-btn hc-erg-btn mt-6">
            {landOhne.knopf}
          </Link>
          <button type="button" onClick={neu} className="hc-neu hc-neu--klein !ml-0">
            Check neu starten
          </button>
        </section>
      )}

      {gestartet && !geschaeft && ergebnis && (
        <div {...({ inert: laden === "an" ? "" : undefined } as Record<string, string | undefined>)}>
          {"land" in ergebnis ? (
            <CheckErgebnisLand e={ergebnis} onNeu={neu} bereit={laden !== "an"} />
          ) : (
            <CheckErgebnis
              e={ergebnis}
              antworten={antworten}
              onNeu={neu}
              bereit={laden !== "an"}
              kurz={ausbau.kurz}
              onDepot={ausbau.weiter ? zumDepot : undefined}
              onZahlung={ausbau.wege ? mitZahlung : undefined}
              angebot={
                ausbau.dokument ? (
                  <Suspense fallback={null}>
                    <DokumentAngebot antworten={antworten} />
                  </Suspense>
                ) : undefined
              }
            />
          )}
        </div>
      )}
      {gestartet && !geschaeft && ergebnis && laden !== "aus" && (
        <CheckLaden text={land !== "de" && landCheck ? landCheck.landLadenTexte(antworten, land) : ladenTexte(antworten, ausbau.weiter && ergebnis.schonDa)} onFertig={ladenFertig} zu={laden === "zu"} />
      )}
    </div>
  );
};

export default HalalFinanzCheck;
