import { NurDeutschlandZeile } from "@/components/land/LandKnopf";
import { useEffect, useRef, useState } from "react";
import { ereignis } from "@/lib/messung";
import { Link, Navigate, useLocation, useParams } from "react-router-dom";
import { Award, CheckCircle2, ChevronDown, Download, HelpCircle, Plus, ShieldCheck, Volume2 } from "lucide-react";
import AnbieterCheck from "@/components/AnbieterCheck";
import AnbieterLogo from "@/components/AnbieterLogo";
import Seo from "@/components/Seo";
import NorisEignung from "@/components/NorisEignung";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { findStartPartner, istLeerQuelle, LEER_FASSUNG, leerSchritte, STARTVIDEO, type StartPartner } from "@/data/investmentStart";
import { startHinweise } from "@/data/startHinweise";
import { HinweisText } from "@/components/vergleich/HinweisKasten";
import { hatZeichen, istVorteil } from "@/components/vergleich/vergleichTypen";
// Paneelen-Porträt = gleiche Holzwand wie im Tutorial-Video darüber —
// Bild und Video wirken als EINE Szene (Wiedererkennung, Elias 16.7.)
import founderPortrait from "@/assets/story-elias-paneele.jpg";
import { aktuelleSubId, herkunftAufnehmen } from "@/lib/attribution";
import { blockerFest } from "@/lib/direktLink";
import { BROKER_START } from "@/data/brokerStart";
import BrokerStartSeite from "@/pages/BrokerStart";
import { FLATEX_RISIKO, FLATEX_SPARPLAN_KOSTEN } from "@/data/flatexHinweise";

/**
 * Startseite je Partner: /dein-investmentstart (Scalable) und
 * /dein-investmentstart/:partner. Inhalte in src/data/investmentStart.ts.
 *
 * Das Video liegt selbst gehostet unter /videos/ (Elias, 15.09.2026: direkt
 * eingebettet konvertiert deutlich besser als YouTube). Es ist der Schnitt vom
 * 05.09. ohne Werbeblock und ohne Broker-Vergleich, seit 09.10.2026 mit der
 * finanzmuslim-Seite auf dem Handy-Bild am Anfang und ohne die Stelle zu
 * Zinsen bei Scalable PRIME (Schnitt: ~/rebrand/video/schnitt-2026-10-09.sh).
 */
const VIDEO_SRC = STARTVIDEO.src;
const VIDEO_POSTER = STARTVIDEO.poster;


const useSubId = (): string => {
  const [subId, setSubId] = useState("start");
  useEffect(() => {
    // Herkunft bleibt, eine Stelle (Freebie-Knopf, Bonus-Karte) wird angehängt (CV16F, src/lib/attribution.ts).
    herkunftAufnehmen(new URLSearchParams(window.location.search).get("src"));
    setSubId(aktuelleSubId());
  }, []);
  return subId;
};

/** Alle Seiten zu flatex (Depot und Krypto) tragen die Pflichthinweise von flatex (`src/data/flatexHinweise.ts`). */
const istFlatex = (partner: StartPartner): boolean => partner.anbieter === "flatex";

/** pos = Position des Aufrufs, wird an die SubID gehängt: h = Hero, f = Abschluss, s = Sticky. */
const partnerLink = (partner: StartPartner, subId: string) => partner.link.replace("{SUBID}", subId);

const CtaBlock = ({
  partner,
  href,
  onCtaClick,
}: {
  partner: StartPartner;
  href: string;
  onCtaClick?: () => void;
}) => (
  <div className="flex flex-col items-center gap-3">
    {/* flatex (financeAds, 30.11.2026): Werbehinweis und Risikohinweis in der Größe des Textes (16 px, Textfarbe), an jedem Knopf. */}
    <p className={istFlatex(partner) ? "text-[16px] leading-snug text-foreground" : "text-[14px] leading-tight text-muted-foreground"}>
      {partner.art === "app" ? "Werbung/Affiliate-Link." : "Werbung/Affiliate-Link. Gleiche Konditionen, keine Mehrkosten."}
    </p>
    <a
      href={blockerFest(partner.kurzname, href, true).href}
      rel="sponsored noopener"
      target="_blank"
      onClick={(e) => {
        onCtaClick?.();
        blockerFest(partner.kurzname, href, true).oeffnen?.(e);
      }}
      className="inline-flex min-h-[52px] items-center justify-center rounded-lg px-8 py-4 tracking-normal w-full sm:w-auto sm:min-w-[380px] bg-primary text-primary-foreground transition-colors hover:bg-primary-hover text-[17px] md:text-[18px] font-bold"
    >
      {partner.knopf}
    </a>
    {istFlatex(partner) && (
      <p className="text-[16px] leading-snug text-foreground" data-flatex-risiko>
        {FLATEX_RISIKO}
      </p>
    )}
    {partner.art === "depot" && (
      <p className={istFlatex(partner) ? "text-[16px] leading-snug text-foreground" : "text-[14px] leading-tight text-muted-foreground"}>
        {partner.risikoUrl ? (
          <a
            href={partner.risikoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2 transition-colors hover:text-foreground"
          >
            Kapitalanlagen bergen Risiken.
          </a>
        ) : (
          "Kapitalanlagen bergen Risiken."
        )}
      </p>
    )}
  </div>
);

/** Sprunglink innerhalb der Seite, kein Affiliate-Link, deshalb ohne Werbekennzeichnung. */
const JumpLink = ({ to, children, light = false }: { to: "#start" | "#los"; children: React.ReactNode; light?: boolean }) => (
  <div className="mt-8 text-center">
    <a
      href={to}
      className={`text-[14px] font-semibold underline underline-offset-4 transition-colors ${
        light
          ? "text-primary decoration-primary/50 hover:text-primary-hover"
          : "text-foreground/75 decoration-primary/60 hover:text-primary"
      }`}
    >
      {children}
    </a>
  </div>
);

const VideoHinweis = ({ anbieter, vergleich = "/vergleich/depot" }: { anbieter: string; vergleich?: string }) => (
  <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-[13px] leading-snug text-muted-foreground">
    <span>
      (Dieses Beispielvideo zeigt die App von Scalable Capital. Bei {anbieter} unterscheidet sich die Einrichtung nur
      minimal.)
    </span>
    <Popover>
      <PopoverTrigger
        aria-label="Warum ein Beispielvideo?"
        className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-border bg-card text-primary transition-colors hover:bg-accent"
      >
        <HelpCircle className="h-4 w-4" />
      </PopoverTrigger>
      <PopoverContent className="w-80 text-left text-[14px] leading-relaxed">
        <p className="font-semibold text-foreground">Warum ein Beispielvideo?</p>
        <p className="mt-2 text-muted-foreground">
          Die Schritte sind bei allen Brokern gleich: Konto eröffnen, Ausweis bestätigen, Geld einzahlen und die
          erste Anlage wählen. Bei {anbieter} heißen nur die Menüs anders. Welche Halal-Anlagen es dort gibt, siehst du
          im{" "}
          <Link to={vergleich} className="text-primary underline underline-offset-2">
            Depot-Vergleich
          </Link>
          .
        </p>
      </PopoverContent>
    </Popover>
  </p>
);

const InvestmentStartSeite = ({ partner }: { partner: StartPartner }) => {
  const subId = useSubId();
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const heroCtaRef = useRef<HTMLDivElement>(null);
  const finalCtaRef = useRef<HTMLDivElement>(null);
  const [heroCtaVisible, setHeroCtaVisible] = useState(true);
  const [finalCtaVisible, setFinalCtaVisible] = useState(false);
  const istDepot = partner.art === "depot";
  /* Fassung „Depot da, noch leer“ (CV-LEER): nur mit ?src=dmleer… oder fbleer… in der Adresse, nicht aus dem Speicher. */
  const [leer, setLeer] = useState(false);
  useEffect(() => {
    setLeer(istDepot && istLeerQuelle(new URLSearchParams(window.location.search).get("src")));
  }, [istDepot]);
  const titel = leer ? LEER_FASSUNG.titel : partner.titel;
  const schritte = leer ? leerSchritte(partner) : (partner.schritte ?? []);
  const istKrypto = partner.art === "krypto";
  const istSteuer = partner.art === "steuer";
  const istApp = partner.art === "app";
  const produktWort = istDepot ? "Depot" : istSteuer ? "Programm" : istApp ? "App" : "Konto";
  // Seitentitel je Art: Depot, Girokonto, Krypto-Konto, Steuererklärung oder Aktien-Check (Halal-Screening-App).
  const seitenWort = istDepot ? "Investmentstart" : istKrypto ? "Krypto-Konto" : istSteuer ? "Steuererklärung" : istApp ? "Aktien-Check" : "Girokonto";

  // Video startet stumm (o-vegas-Muster). "Ton an" entstummt; jeder Klick auf
  // einen Aufruf pausiert das Video, damit die Stimme nicht in die
  // Kontoeröffnung hineinläuft (vor allem mobil).
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoMuted, setVideoMuted] = useState(true);
  const unmuteVideo = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = false;
    v.volume = 1;
    void v.play();
    setVideoMuted(false);
    ereignis("ton_an", { anbieter: partner.kurzname, sekunde: Math.round(v.currentTime) });
  };
  const pauseVideo = () => videoRef.current?.pause();
  /* Klick auf den Knopf zum Anbieter: welcher Knopf (h oben, f unten, s Leiste) und wie weit das Video lief. */
  const zumAnbieter = (knopf: "h" | "f" | "s") => () => {
    const v = videoRef.current;
    ereignis("partner_klick", {
      anbieter: partner.kurzname,
      weg: "start",
      ziel: "anbieter",
      knopf,
      video_sekunde: v ? Math.round(v.currentTime) : -1,
    });
    pauseVideo();
  };
  /* Video: Start, jedes Viertel, Ende. So sehen wir, wo die Leute im Übergang aussteigen. */
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    let gestartet = false;
    let viertel = 0;
    const lauf = () => {
      if (!v.duration) return;
      if (!gestartet && v.currentTime > 0.5) {
        gestartet = true;
        ereignis("video_start", { anbieter: partner.kurzname, ton: !v.muted });
      }
      const jetzt = Math.floor((v.currentTime / v.duration) * 4);
      if (jetzt > viertel && jetzt < 4) {
        viertel = jetzt;
        ereignis("video_viertel", { anbieter: partner.kurzname, viertel: jetzt * 25, ton: !v.muted });
      }
    };
    const ende = () => ereignis("video_ende", { anbieter: partner.kurzname, ton: !v.muted });
    v.addEventListener("timeupdate", lauf);
    v.addEventListener("ended", ende);
    return () => {
      v.removeEventListener("timeupdate", lauf);
      v.removeEventListener("ended", ende);
    };
  }, [partner.kurzname]);
  const hinweise = startHinweise(partner.kurzname, partner.art);
  /* Elias, 13.10.2026: Das Zeichen steht nur bei einer Ausnahme, und der Text erscheint erst nach dem Druck darauf. */
  const ausnahmen = hinweise.filter(hatZeichen);
  const unterschiede = hinweise.filter((h) => !hatZeichen(h));
  const [ausnahmenOffen, setAusnahmenOffen] = useState(false);
  const [unterschiedeOffen, setUnterschiedeOffen] = useState(false);
  useEffect(() => {
    if (ausnahmenOffen) document.getElementById("start-hinweis")?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, [ausnahmenOffen]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [partner.kurzname]);

  // Reveal-Animationen (identisch zur Startseite)
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("visible");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [partner.kurzname]);

  // Sticky-Leiste: sichtbar, sobald der Hero-Knopf aus dem Bild ist, außer am Seitenende
  useEffect(() => {
    const hero = heroCtaRef.current;
    const final = finalCtaRef.current;
    if (!hero || !final) return;
    // Gezählt wird der Knopf selbst und nur ganz im Bild: Ragte nur die Zeile „Werbung“ darüber herein, fehlten am
    // kleinen Handy Knopf und Leiste zugleich (DKB, comdirect bei 390 × 664, 06.11.2026).
    const heroKnopf = hero.querySelector("a") ?? hero;
    const heroIo = new IntersectionObserver(([e]) => setHeroCtaVisible(e.intersectionRatio >= 0.99), { threshold: [0, 0.99] });
    const finalIo = new IntersectionObserver(([e]) => setFinalCtaVisible(e.isIntersecting));
    heroIo.observe(heroKnopf);
    finalIo.observe(final);
    return () => {
      heroIo.disconnect();
      finalIo.disconnect();
    };
  }, []);

  // Leer-Fassung: keine Leiste zum Eröffnen, die Leute haben schon ein Depot.
  const showSticky = !leer && !heroCtaVisible && !finalCtaVisible;

  return (
    <main className="min-h-screen bg-background">
      {/* Conversion-Seite: nicht indexieren, nicht in Sitemap oder Navigation. */}
      <Seo
        title={`${istSteuer ? "Deine" : "Dein"} ${seitenWort} bei ${partner.anbieter} | finanzmuslim`}
        description={
          istDepot
            ? `Schritt für Schritt zum ${partner.zinsBelegFehlt ? "" : "islamkonformen "}Depot bei ${partner.anbieter}.`
            : istKrypto
              ? `Schritt für Schritt zum zinsfreien Krypto-Konto bei ${partner.anbieter}.`
              : istSteuer
                ? `Deine Steuererklärung bei ${partner.anbieter}, auch mit Kapitalerträgen aus Depot und Krypto.`
                : istApp
                  ? `So prüfst du mit ${partner.anbieter}, ob eine Aktie halal ist.`
                  : `Schritt für Schritt zum zinsfreien Girokonto bei ${partner.anbieter}.`
        }
        path={partner.pfad}
        noindex
      />

      {/* VG21: Besucher aus Österreich sehen oben, dass das Angebot nur für Deutschland gilt, und den Weg zu ihrem Vergleich.
          Österreich-Seiten (Kurzname -at) und Steuer oder App tragen sie nie. */}
      {!/-(at|ch)$/.test(partner.kurzname) && (istDepot || istKrypto || partner.art === "girokonto") && (
        <div className="container pt-4 empty:hidden">
          <NurDeutschlandZeile kategorie={istDepot ? "depot" : istKrypto ? "krypto" : "girokonto"} />
        </div>
      )}

      {/* S1 — Hero */}
      <section
        className="relative overflow-hidden bg-background text-foreground"
      >
        <div className="container relative pt-8 pb-8 md:pt-12 md:pb-12">
          <div className="text-center max-w-[820px] mx-auto">
            <h1 className="headline text-foreground text-[30px] sm:text-[38px] md:text-[46px] leading-[1.06]">
              {titel[0]} <br className="hidden sm:block" />
              <span className="text-primary">{titel[1]}</span>
            </h1>
            <div className="mt-4 flex items-center justify-center gap-2">
            <p
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-card py-1 pl-1 pr-4 text-[14px] font-semibold text-foreground md:text-[15px]"
            >
              <span className="scale-[0.8] -m-1">
                <AnbieterLogo name={partner.anbieter} domain={partner.domain} />
              </span>
              bei {partner.anbieter}
            </p>
            {/* Zeichen rechts neben dem Anbieter (Elias, 13.10.2026): nur bei einer Ausnahme, der Druck darauf zeigt den Hinweis unter dem Knopf. */}
            {ausnahmen.length > 0 && (
              <button
                type="button"
                onClick={() => setAusnahmenOffen((o) => !o)}
                aria-expanded={ausnahmenOffen}
                aria-controls="start-hinweis"
                aria-label={`Wichtiger Hinweis zu ${partner.anbieter}, Klick zeigt ihn`}
                className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border text-[18px] font-bold leading-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${ausnahmen.some((h) => !istVorteil(h)) ? "border-amber-500 bg-amber-500 text-white" : "border-border bg-card text-primary"}`}
              >
                <span aria-hidden>{ausnahmen.some((h) => !istVorteil(h)) ? "!" : "?"}</span>
              </button>
            )}
            </div>
          </div>

          {/* Schritte der anderen Seiten (kein Depot oder Leer-Fassung) stehen wie bisher über dem Knopf. */}
          {!(istDepot && !leer) && (
            <div className={`mx-auto grid max-w-[760px] sm:grid-cols-3 ${leer ? "mt-5 gap-2 md:mt-8 sm:gap-3" : "mt-6 gap-3 md:mt-8"}`}>
              {schritte.map((s, i) => (
                /* Leer-Fassung am Handy enger, damit der Knopf im ersten Bildschirm steht. */
                <div key={s.titel} className={`rounded-lg border border-border bg-card text-left ${leer ? "px-4 py-3 sm:p-5" : "p-5"}`}>
                  {leer ? (
                    <p className="text-[16px] font-bold text-foreground">{i + 1}. {s.titel}</p>
                  ) : (
                    <>
                      <span className="text-[13px] font-semibold text-muted-foreground">Schritt {i + 1}</span>
                      <p className="mt-1 text-[16px] font-bold text-foreground">{s.titel}</p>
                    </>
                  )}
                  <p className="mt-1.5 text-[14px] leading-relaxed text-muted-foreground">{s.text}</p>
                </div>
              ))}
            </div>
          )}

          <div id="start" ref={heroCtaRef} className="mt-5 md:mt-7 scroll-mt-24">
            {leer ? (
              <div className="flex flex-col items-center">
                <Link
                  to={LEER_FASSUNG.ziel}
                  onClick={() => ereignis("leer_klick", { anbieter: partner.kurzname, quelle: subId })}
                  className="inline-flex min-h-[52px] items-center justify-center rounded-lg px-8 py-4 tracking-normal w-full sm:w-auto sm:min-w-[380px] bg-primary text-primary-foreground transition-colors hover:bg-primary-hover text-[17px] md:text-[18px] font-bold"
                >
                  {LEER_FASSUNG.knopf}
                </Link>
              </div>
            ) : (
              <CtaBlock partner={partner} href={partnerLink(partner, `${subId}h`)} onCtaClick={zumAnbieter("h")} />
            )}
            {partner.kurzname === "norisbank" && <NorisEignung className="mx-auto mt-4 max-w-[380px]" />}
          </div>

          {/* Ausnahmen des Angebots unter dem Knopf beim Video, erst nach dem Druck auf das Zeichen (Elias, 13.10.2026): Warnung gelb mit „!“, Vorteil mit „?“ (seit VG23-02 blau statt violett). */}
          {ausnahmen.length > 0 && ausnahmenOffen && (
            <div id="start-hinweis" className="mx-auto mt-5 max-w-[760px] scroll-mt-24 space-y-2 text-left">
              {ausnahmen.map((h) => (
                <HinweisText key={h.titel} hinweis={h} />
              ))}
            </div>
          )}

          {/* Depot: Knopf oben, das Video darunter (Elias, CV15F-02/-03, 06.11.2026: „ein Ziel mit einem Knopf, Knopf oben,
              Video darunter“). Der Knopf steht im ersten Handy-Schirm; die Höhenbegrenzung des Videos für den Laptop entfällt,
              weil darunter kein Knopf mehr Platz braucht. */}
          {istDepot && !leer && (
            <div className="mt-5 md:mt-7 mx-auto w-full max-w-[760px]">
              <div className="relative mx-auto w-full aspect-video rounded-lg overflow-hidden border border-border bg-black">
                <video
                  ref={videoRef}
                  className="absolute inset-0 h-full w-full object-cover"
                  src={VIDEO_SRC}
                  poster={VIDEO_POSTER}
                  autoPlay
                  muted
                  playsInline
                  controls
                  preload="metadata"
                  title="Depot-Eröffnung Schritt für Schritt"
                />
                {videoMuted && (
                  <button
                    onClick={unmuteVideo}
                    className="absolute bottom-14 left-3 md:bottom-16 md:left-4 inline-flex items-center gap-2 min-h-[44px] rounded-lg border border-border bg-card text-foreground px-4 py-2 md:px-5 md:py-2.5 text-[13px] md:text-[14px] font-bold hover:bg-secondary transition-colors"
                  >
                    <Volume2 className="h-4 w-4" /> Ton an
                  </button>
                )}
              </div>
              {partner.videoHinweis && (
                <VideoHinweis
                  anbieter={partner.anbieter}
                  /* DACH1: Startseiten für Österreich und die Schweiz führen in den Vergleich ihres Landes. */
                  vergleich={/-at$/.test(partner.kurzname) ? "/at/vergleich/depot" : /-ch$/.test(partner.kurzname) ? "/ch/vergleich/depot" : "/vergleich/depot"}
                />
              )}
            </div>
          )}

          {/* Was die Produkte eines Hauses unterscheidet: ohne Zeichen und zugeklappt, nur für den, der es wissen will. */}
          {unterschiede.length > 0 && !leer && (
            <div className="mx-auto mt-3 max-w-[760px] text-center">
              <button
                type="button"
                onClick={() => setUnterschiedeOffen((o) => !o)}
                aria-expanded={unterschiedeOffen}
                aria-controls="start-unterschied"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg px-3 text-[14px] font-semibold text-primary underline underline-offset-4 hover:text-primary-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                {unterschiede.length > 1 ? `Was die ${unterschiede.length} Angebote von ${partner.anbieter} unterscheidet` : unterschiede[0].titel}
                <ChevronDown className={`h-4 w-4 shrink-0 transition-transform motion-reduce:transition-none ${unterschiedeOffen ? "rotate-180" : ""}`} aria-hidden />
              </button>
              {unterschiedeOffen && (
                <ul id="start-unterschied" className="mt-2 space-y-2 rounded-lg border border-border bg-card px-4 py-3 text-left text-[15px] leading-[23px] text-foreground">
                  {unterschiede.map((h) => (
                    <li key={h.titel}>
                      {unterschiede.length > 1 && <span className="font-semibold">{h.titel}: </span>}
                      {h.text}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}

          <div className="mt-7 md:mt-9 mx-auto max-w-[760px]">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 md:gap-3">
              {partner.chips.map((label) => (
                <div
                  key={label}
                  className="flex items-center justify-center gap-1.5 md:gap-2 rounded-lg bg-card border border-border px-2 py-2.5"
                >
                  <CheckCircle2 className="h-4 w-4 text-primary shrink-0" aria-hidden />
                  <span className="text-[12px] md:text-[13px] font-medium text-foreground leading-tight">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* S1a — Check je Anbieter aus den Vergleichsdaten */}
      <AnbieterCheck partner={partner} />

      {/* S1b — Transparenz-Absatz */}
      <section className="bg-background py-10 md:py-14">
        <div className="container max-w-2xl text-center">
          <p className="reveal text-[15px] md:text-[17px] text-foreground/85 leading-relaxed">
            {istApp ? (
              <>
                Du kannst {partner.anbieter} auch ohne meinen Link laden: dieselbe App. Der einzige Unterschied ist,
                ob {partner.anbieter} etwas an mich weitergibt.{" "}
                <span className="font-semibold">
                  Wenn dir meine Arbeit geholfen hat, freue ich mich. Wenn nicht, stehen im Vergleich drei weitere Apps.
                </span>
              </>
            ) : (
              <>
                Du kannst {istSteuer ? partner.anbieter : `dein ${produktWort}`} auch ohne meinen Link {istSteuer ? "nutzen" : "eröffnen"}: derselbe Anbieter, dieselben Konditionen. Der
                einzige Unterschied ist, ob {partner.anbieter} etwas an mich weitergibt.{" "}
                <span className="font-semibold">
                  {istSteuer
                    ? "Wenn dir meine Arbeit geholfen hat, freue ich mich. Wenn nicht, nimm gern Mein ELSTER, das kostet nichts."
                    : "Wenn dir meine Arbeit geholfen hat, freue ich mich. Wenn nicht, Hauptsache du startest halal."}
                </span>
              </>
            )}
          </p>
        </div>
        <JumpLink to="#start">Direkt starten ↑</JumpLink>
      </section>

      {/* S4 — PDF-Anleitung, nur Scalable: die Screenshots zeigen die Scalable-Eröffnung */}
      {partner.kurzname === "scalable" && (
        <section className="bg-surface border-y border-border/60 py-10 md:py-12">
          <div className="container max-w-2xl text-center">
            <p className="reveal text-[15px] md:text-[16px] text-foreground/85">
              Lieber lesen statt schauen? Die komplette Anleitung mit Screenshots:
            </p>
            <div className="reveal mt-4">
              <a
                href="/anleitung-halal-depot.pdf"
                download
                className="inline-flex min-h-[44px] items-center justify-center rounded-lg px-8 py-4 font-semibold tracking-normal text-sm md:text-base bg-card text-foreground border border-border hover:border-primary transition-colors gap-2"
              >
                <Download className="h-4 w-4" />
                Anleitung als PDF herunterladen
              </a>
            </div>
          </div>
          <JumpLink to="#start">Lieber gleich loslegen? ↑</JumpLink>
        </section>
      )}

      {/* S5 — Fakten */}
      <section className="bg-background py-14 md:py-20">
        <div className="container">
          <div className="reveal text-center">
            <span className="inline-flex items-center gap-3 text-[11px] font-semibold tracking-wide text-primary">
              <span className="h-px w-6 bg-primary" /> {istDepot ? "Der Broker" : istSteuer ? "Das Programm" : istApp ? "Die App" : "Die Bank"}{" "}
              <span className="h-px w-6 bg-primary" />
            </span>
            <h2 className="headline text-3xl md:text-4xl mt-4">Warum {partner.anbieter}? Drei Fakten.</h2>
          </div>
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-7">
            {partner.fakten.map((f) => (
              <div
                key={f.titel}
                className="reveal rounded-lg bg-card border border-border p-7 md:p-8 text-center"
              >
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-5 mx-auto">
                  <ShieldCheck className="h-6 w-6 text-primary" />
                </div>
                <h3 className="headline text-lg md:text-xl mb-3">{f.titel}</h3>
                <p className="text-muted-foreground leading-relaxed text-[14px]">{f.text}</p>
              </div>
            ))}
          </div>
          {partner.pflichthinweis && (
            <p className="reveal mx-auto mt-8 max-w-2xl text-center text-[15px] md:text-base leading-relaxed text-foreground">
              {partner.pflichthinweis}
            </p>
          )}
        </div>
        <JumpLink to="#los">{istApp ? "Zur" : "Zum"} {produktWort} ↓</JumpLink>
      </section>

      {/* S6 — Riba-Checkliste */}
      <section className="relative overflow-hidden border-t border-border bg-background text-foreground py-14 md:py-20">
        <div className="container relative max-w-3xl">
          <div className="reveal text-center">
            <span className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-1.5 text-[11px] font-semibold tracking-wide text-foreground">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" /> Ehrlichkeit zuerst
            </span>
            <h2 className="headline text-foreground text-3xl md:text-4xl mt-4 leading-[1.1]">
              {partner.checklisteTitel[0]} <span className="text-primary">{partner.checklisteTitel[1]}</span>
            </h2>
          </div>
          <div className="mt-10 space-y-4">
            {partner.checkliste.map((item, i) => (
              <div key={item.titel} className="reveal flex gap-5 rounded-lg bg-card border border-border p-6 md:p-7">
                <span className="headline text-2xl text-primary shrink-0">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="headline text-foreground text-base md:text-lg">{item.titel}</h3>
                  <p className="mt-1.5 text-muted-foreground leading-relaxed text-[14px] md:text-[15px]">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
          {istDepot && (
            <p className="reveal mt-8 text-center text-[14px] text-muted-foreground max-w-xl mx-auto">
              Genau diese Punkte zeige ich dir im Video live, damit dein Start nicht nur bequem, sondern sauber ist.
            </p>
          )}
        </div>
        <JumpLink to="#los" light>
          Alles geklärt? {istApp ? "Zur" : "Zum"} {produktWort} ↓
        </JumpLink>
      </section>

      {/* S7 — Vertrauens-Block */}
      <section className="bg-background py-14 md:py-20">
        <div className="container max-w-4xl">
          <div className="grid md:grid-cols-[280px_1fr] gap-8 md:gap-12 items-center">
            <div className="reveal relative mx-auto max-w-[240px] md:max-w-none">
              <div className="relative overflow-hidden rounded-lg bg-secondary border border-border">
                <img
                  src={founderPortrait}
                  alt="Elias El-Gendy, Gründer von finanzmuslim"
                  className="w-full h-auto object-cover aspect-[4/5]"
                  loading="lazy"
                />
              </div>
            </div>
            <div className="reveal text-center md:text-left">
              <span className="inline-flex items-center gap-3 text-[11px] font-semibold tracking-wide text-primary">
                <span className="h-px w-6 bg-primary" /> Über mich
              </span>
              <h2 className="headline text-3xl md:text-4xl mt-4">Wer führt dich hier durch?</h2>
              <p className="mt-4 text-muted-foreground leading-relaxed text-[15px] md:text-base">
                Assalamu alaikum, ich bin Elias, Gründer von finanzmuslim. Über 10.000 Muslime lernen bei finanzmuslim, wie
                islamkonformes Investieren wirklich funktioniert: ehrlich, mit klaren Quellen, ohne Schönreden.
              </p>
              <div className="mt-5 flex items-center justify-center md:justify-start gap-4 text-[12px] text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 text-primary" /> Vorträge an Universitäten
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Award className="h-3.5 w-3.5 text-primary" /> 10.000+ Community
                </span>
              </div>
            </div>
          </div>
        </div>
        <JumpLink to="#los">{istApp ? "Zur" : "Zum"} {produktWort} ↓</JumpLink>
      </section>

      {/* S8 — Mini-FAQ */}
      <section className="bg-surface border-t border-border/60 py-14 md:py-20">
        <div className="container max-w-3xl">
          <div className="reveal text-center">
            <span className="inline-flex items-center gap-3 text-[11px] font-semibold tracking-wide text-primary">
              <span className="h-px w-6 bg-primary" /> FAQs <span className="h-px w-6 bg-primary" />
            </span>
            <h2 className="headline text-3xl md:text-4xl mt-4">Kurze Fragen, klare Antworten</h2>
          </div>
          <div className="mt-10 space-y-4">
            {partner.faqs.map((f, i) => {
              const isOpen = openFaq === i;
              return (
                <div
                  key={f.q}
                  className="reveal rounded-lg bg-card border border-border"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : i)}
                    className="w-full flex items-center justify-between gap-6 px-6 md:px-8 py-5 text-left"
                    aria-expanded={isOpen}
                  >
                    <span className="headline text-base md:text-lg text-foreground">{f.q}</span>
                    <span
                      className={`shrink-0 inline-flex items-center justify-center h-9 w-9 rounded-full border border-primary/40 text-primary transition-transform ${
                        isOpen ? "rotate-45" : ""
                      }`}
                    >
                      <Plus className="h-4 w-4" />
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-6 md:px-8 pb-6 -mt-1">
                      <p className="text-muted-foreground leading-relaxed text-[15px]">{f.a}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
        <JumpLink to="#los">Keine Fragen mehr offen? ↓</JumpLink>
      </section>

      {/* S9 — Abschluss-Aufruf */}
      <section className="relative overflow-hidden border-t border-border bg-background text-foreground py-16 md:py-24">
        <div id="los" ref={finalCtaRef} className="container relative max-w-3xl text-center scroll-mt-24">
          <span className="reveal inline-flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-1.5 text-[11px] font-semibold tracking-wide text-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" /> Bereit?
          </span>
          <h2 className="reveal headline text-foreground text-3xl md:text-5xl mt-5 leading-[1.05]">
            Dann jetzt, <span className="text-primary">in einem Rutsch.</span>
          </h2>
          <p className="reveal mt-4 text-muted-foreground leading-relaxed text-[15px] md:text-base">
            {istDepot
              ? `Schritt für Schritt, und dein ${partner.zinsBelegFehlt ? "" : "Halal-"}Depot steht.`
              : istSteuer
                ? "Ausfüllen, Erstattung sehen, dann entscheiden."
                : istApp
                  ? "App laden und die erste Aktie prüfen."
                  : "Ein paar Minuten, und dein zinsfreies Konto ist beantragt."}
          </p>
          <div className="reveal mt-8">
            <CtaBlock partner={partner} href={partnerLink(partner, `${subId}f`)} onCtaClick={zumAnbieter("f")} />
          </div>
        </div>
      </section>

      {/* S10 — Pflichthinweise */}
      <section className="bg-surface border-t border-border/60 py-8 pb-28">
        <div className="container max-w-3xl text-center">
          {istDepot && (
            <p className="text-[12px] leading-relaxed text-muted-foreground">
              Die in diesem Beitrag enthaltenen Äußerungen, Kommentare und sonstigen Inhalte sind auch dann, wenn
              einzelne Emittenten oder Finanzinstrumente genannt werden, nicht als Anlageberatung zu verstehen und
              stellen weder direkt noch indirekt eine Empfehlung oder Aufforderung zum Kaufen, Halten oder Verkaufen
              eines Finanzinstruments oder eine diesbezügliche Beratung dar.
            </p>
          )}
          {/* flatex (financeAds, 30.11.2026): Werbe- und Risikohinweise nicht kleiner als der Text, Kostenhinweis zum ETF-Sparplan. */}
          <p className={istFlatex(partner) ? "mt-3 text-[16px] leading-snug text-foreground" : "mt-3 text-[12px] leading-relaxed text-muted-foreground"}>
            {istFlatex(partner) && `${FLATEX_RISIKO} `}
            {istFlatex(partner) && partner.art === "depot" && `ETF-Sparplan bei flatex ${FLATEX_SPARPLAN_KOSTEN}. `}
            {istDepot && "Kapitalanlagen bergen Risiken. "}
            {partner.risikoUrl && (
              <>
                Ausführliche Risikohinweise:{" "}
                <a href={partner.risikoUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
                  {partner.risikoUrl.replace(/^https:\/\//, "")}
                </a>{" "}
                ·{" "}
              </>
            )}
            Diese Seite enthält Werbung/Affiliate-Links zu {partner.anbieter}.{" "}
            <Link to="/wie-ich-geld-verdiene" className="underline underline-offset-2">
              Wie ich Geld verdiene
            </Link>
          </p>
        </div>
      </section>

      {/* Sticky-Leiste unten, mobil über die volle Breite, am Desktop als schwebende Leiste */}
      <div
        aria-hidden={!showSticky}
        className={`fixed inset-x-0 bottom-0 z-50 transition-all duration-300 md:bottom-5 md:px-4 ${
          showSticky ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-full opacity-0"
        }`}
      >
        <div className="mx-auto border-t border-border bg-background px-4 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] md:max-w-[720px] md:rounded-lg md:border md:px-5 md:py-3">
          <div className="flex items-center gap-3">
            <div className="hidden min-w-0 flex-1 md:block">
              <p className="truncate text-[15px] font-semibold text-foreground">
                {istDepot
                  ? `Dein ${partner.zinsBelegFehlt ? "" : "Halal-"}Depot bei ${partner.anbieter}`
                  : istSteuer
                    ? `Deine Steuererklärung bei ${partner.anbieter}`
                    : istApp
                      ? `Deine Aktien prüfen mit ${partner.anbieter}`
                      : `Dein zinsfreies Konto bei ${partner.anbieter}`}
              </p>
              {istFlatex(partner) ? (
                <p className="text-[15px] leading-snug text-foreground">
                  Werbung/Affiliate-Link · {FLATEX_RISIKO}
                </p>
              ) : (
                <p className="text-[12px] text-muted-foreground">
                  Werbung/Affiliate-Link{istDepot ? " · Kapitalanlagen bergen Risiken." : ""}
                </p>
              )}
            </div>
            <span className="text-[10px] tracking-wide text-muted-foreground shrink-0 md:hidden">Werbung</span>
            <a
              href={blockerFest(partner.kurzname, partnerLink(partner, `${subId}s`), true).href}
              rel="sponsored noopener"
              target="_blank"
              tabIndex={showSticky ? 0 : -1}
              onClick={(e) => {
                zumAnbieter("s")();
                blockerFest(partner.kurzname, partnerLink(partner, `${subId}s`), true).oeffnen?.(e);
              }}
              className="inline-flex min-h-[44px] items-center justify-center rounded-lg flex-1 px-8 py-3 bg-primary text-primary-foreground transition-colors hover:bg-primary-hover text-[15px] font-bold md:flex-none"
            >
              {partner.knopf}
            </a>
          </div>
          {istFlatex(partner) ? (
            <p className="mt-1.5 text-center text-[14px] leading-snug text-foreground md:hidden">{FLATEX_RISIKO}</p>
          ) : (
            istDepot && <p className="mt-1.5 text-center text-[10px] text-muted-foreground md:hidden">Kapitalanlagen bergen Risiken.</p>
          )}
        </div>
      </div>
    </main>
  );
};

const InvestmentStart = () => {
  const { partner: kurzname } = useParams();
  const partner = findStartPartner(kurzname);
  const { search } = useLocation();
  if (!partner || (kurzname && kurzname === "scalable")) return <Navigate to="/dein-investmentstart" replace />;
  /* Schlanke Fassung mit eigenem Video (CV21F); die Fassung „Depot da, noch leer“ bleibt auf der alten Seite. */
  const start = BROKER_START[partner.kurzname];
  if (start && !istLeerQuelle(new URLSearchParams(search).get("src")))
    return <BrokerStartSeite key={partner.kurzname} partner={partner} start={start} />;
  return <InvestmentStartSeite key={partner.kurzname} partner={partner} />;
};

export default InvestmentStart;
