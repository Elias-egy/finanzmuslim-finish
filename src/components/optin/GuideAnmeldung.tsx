import OptinKarte from "@/components/optin/OptinKarte";
import { optinFreebie } from "@/data/optin";
import { ChevronDown } from "lucide-react";
import guideVorschau from "@/assets/halal-starter-guide-vorschau.webp";

const guideFreebie = optinFreebie("guide")!;

/**
 * SEO89 (Elias 30.11.2026, raw/2026-11-30-elias-seo89-01-antworten-wartet-auf-dich.md: „wie viele Leute den Guide angefordert
 * haben und so, das ist gut. Drei Einwände. Ja, können da drunter gemacht werden. Ein Satz kannst du auch noch einblenden in die
 * Guide-Seite.“), nach Alex Hormozis Landingpage-Reel (raw/2026-11-26-elias-seo86-01-hormozi-landingpage-reel-guide-pruefen.md):
 * ein Satz „warum meine Mail“, eine echte Zahl unter dem Knopf, drei Einwände unter dem Formular, der häufigste zuerst.
 * Zahl: MailerLite 30.11.2026, bestätigte Abonnenten der Gruppen „Guide DM“ (830) und „Guide-Eingang“ (120), ohne Doppelte 931.
 * Reihenfolge der Einwände: DM-Auswertung DP1 vom 21.11.2026 („wie fange ich halal an“ 38 Gespräche, „ist das halal und bleibt
 * es halal“ 32, Konto 20; memory/digitalprodukt-nachfrage-dp1.md). Antworten nach den Kapiteln des Starter Guide v14.
 * Nur auf /guide (Prop voll); die Startseite zeigt den Block unverändert.
 */
const ANFORDERUNGEN = "Über 900 Leute haben ihn schon angefordert.";

const EINWAENDE = [
  {
    frage: "Ich weiß nicht, wo ich anfangen soll.",
    antwort:
      "Genau dafür ist der Guide da. Du gehst Schritt für Schritt vor: erst Zinsen in deinem Alltag finden, dann dein Konto ohne Zinsen aufstellen, dann dein erstes Depot.",
  },
  {
    frage: "Woher weiß ich, ob das wirklich halal ist?",
    antwort:
      "Du prüfst dein Konto in 2 Minuten selbst. Und du siehst, was du im Depot kaufen kannst: Halal-ETFs, Gold und Sukuk, dazu die Fehler, die ich ständig sehe.",
  },
  {
    frage: "Mein Konto hat Zinsen. Muss ich alles umstellen?",
    antwort:
      "Nein. Der Guide zeigt dir, wo bei deinem Konto Zinsen stecken und was du änderst. Danach baust du dein Vermögen ohne Zinsen auf.",
  },
];

/**
 * Der Guide-Block, ein Bauteil für /guide und die Startseite (AG4-06, Elias 24.11.2026: „Und auf der Main-Seite soll es
 * auch … das Design das gleiche sein.“): Pille, Titel mit der Psychologie „Finde heraus, was dich vom Halal-Investieren
 * abhält“, ein Satz, kleines Produktbild, Vorname, E-Mail, Knopf „Guide schicken“ und die eine Zeile zur
 * Datenschutzerklärung (steckt in der Karte).
 */
const GuideAnmeldung = ({ titelAls: Titel = "h1", eager = true, voll = false }: { titelAls?: "h1" | "h2"; eager?: boolean; voll?: boolean }) => (
  <section className="container pb-10 pt-4 max-lg:[.einwilligung-offen_&]:pb-[380px] md:pb-16 md:pt-10">
    <div className="mx-auto flex max-w-[560px] flex-col items-center text-center">
      <span className="inline-flex items-center gap-2 rounded-full bg-[hsl(220_16%_96%)] px-4 py-1.5 text-[12px] font-bold uppercase tracking-wide text-primary-text sm:text-[13px]">
        <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden />
        Kostenloser Halal Starter Guide
      </span>

      <Titel className="headline mt-3 text-balance text-[28px] font-extrabold leading-[1.07] sm:text-[42px]">
        Finde heraus, was dich vom Halal-Investieren abhält
      </Titel>

      <p className="mt-2.5 text-[15.5px] leading-snug text-foreground/75 sm:text-[18px]">
        Hol dir deinen Halal Starter Guide in 30 Sekunden. Bei Fragen antworte einfach auf meine Mail, ich helfe dir.
      </p>

      <img
        src={guideVorschau}
        alt="Der Halal Starter Guide von finanzmuslim: Titelseite und zwei Innenseiten"
        width={960}
        height={540}
        {...(eager ? { fetchPriority: "high" as const } : { loading: "lazy" as const })}
        className="mt-1 h-auto w-full max-w-[360px] sm:max-w-[480px]"
        draggable={false}
      />

      {voll && <p className="mt-1 text-[16px] font-medium leading-snug text-foreground sm:text-[17px]">{guideFreebie.nutzen}</p>}

      <div className={voll ? "mt-3 w-full" : "mt-1 w-full"}>
        <OptinKarte
          freebie={guideFreebie}
          ohneUeberschrift
          knopfHinweis={
            voll ? (
              <>
                Kostenlos. Dauert 30 Sekunden.
                <span className="mt-1 block">{ANFORDERUNGEN}</span>
              </>
            ) : (
              "Kostenlos. Dauert 30 Sekunden."
            )
          }
        />
      </div>

      {voll && (
        <div className="mt-10 w-full text-left">
          {EINWAENDE.map((e) => (
            <details key={e.frage} className="group border-t border-border last:border-b">
              <summary className="flex min-h-[52px] cursor-pointer list-none items-center justify-between gap-3 py-3 text-[16px] font-semibold text-foreground [&::-webkit-details-marker]:hidden">
                {e.frage}
                <ChevronDown className="h-4 w-4 shrink-0 transition-transform group-open:rotate-180" aria-hidden />
              </summary>
              <p className="pb-4 text-[15.5px] leading-relaxed text-foreground">{e.antwort}</p>
            </details>
          ))}
        </div>
      )}
    </div>
  </section>
);

export default GuideAnmeldung;
