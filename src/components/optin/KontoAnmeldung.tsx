import OptinKarte from "@/components/optin/OptinKarte";
import { optinFreebie } from "@/data/optin";
import { ChevronDown } from "lucide-react";
import girokontoGuideVorschau from "@/assets/girokonto-guide-vorschau.webp";
import girokontoCheckVorschau from "@/assets/halal-girokonto-check-vorschau.webp";

/**
 * Anmeldeseite der YouTube-Lead-Magnets (YT13, 06.12.2026): /girokonto-guide und /girokonto-check. Gleicher Aufbau wie /guide
 * (AG4-03, Elias nach dem Muster von Acquisition.com): kurze Überschrift, ein Satz, kleines Bild, Vorname, E-Mail, ein Knopf, darunter
 * nur der schlichte Datenschutz-Satz in der Karte, kein Newsletter-Haken (AG4-05). Das Bild ist das Dreier-Mockup, nie das
 * Titelblatt mit Foto (AG4-15). Drei Einwände unter dem Formular wie auf /guide (SEO89). Keine Zahl, die wir nicht belegen können.
 */
type Einwand = { frage: string; antwort: string };

type Inhalt = {
  pille: string;
  titel: string;
  satz: string;
  bild: string;
  bildAlt: string;
  nutzenZeile?: boolean;
  einwaende: Einwand[];
};

const INHALT: Record<"girokonto-guide" | "girokonto-check", Inhalt> = {
  "girokonto-guide": {
    pille: "Kostenloser Girokonto Guide",
    titel: "Dein Girokonto ohne Zinsen, in 10 Minuten umgestellt",
    satz: "Hol dir deinen Girokonto Guide in 30 Sekunden. Bei Fragen antworte einfach auf meine Mail, ich helfe dir.",
    bild: girokontoGuideVorschau,
    bildAlt: "Der Girokonto Guide von finanzmuslim: Titelseite und zwei Innenseiten",
    einwaende: [
      {
        frage: "Was steht im Guide?",
        antwort:
          "Meine drei Prüffragen, die drei besten Girokonten mit Bedingungen und Bonus und die Checkliste für deinen Kontowechsel, damit keine Lastschrift platzt.",
      },
      {
        frage: "Muss ich ein Konto über dich eröffnen?",
        antwort:
          "Nein. Die Links im Guide sind Partnerlinks: Eröffnest du darüber ein Konto, bekomme ich eine kleine Provision. Für dich ändert sich am Preis nichts.",
      },
      {
        frage: "Was ist, wenn keins der drei passt?",
        antwort: "Auf der letzten Seite wartet ein kurzer Selbsttest. Er zeigt dir, welches Girokonto zu dir passt.",
      },
    ],
  },
  "girokonto-check": {
    pille: "Kostenloser Halal Girokonto Check",
    titel: "Prüfe dein Girokonto auf die fünf häufigsten Fehler",
    satz: "Hol dir deinen Halal Girokonto Check in 30 Sekunden. Bei Fragen antworte einfach auf meine Mail, ich helfe dir.",
    bild: girokontoCheckVorschau,
    bildAlt: "Der Halal Girokonto Check von finanzmuslim: Titelseite und zwei Innenseiten",
    einwaende: [
      {
        frage: "Wie lange dauert der Check?",
        antwort: "Du gehst ihn mit deiner Banking App in der Hand durch. Die meisten Fehler behebst du in ein paar Minuten direkt dort.",
      },
      {
        frage: "Was ist, wenn sich bei meinem Konto nichts abschalten lässt?",
        antwort: "Dann hilft nur ein Wechsel. Am Ende des Checks steht der Weg zu Konten, bei denen es sauber geht.",
      },
      {
        frage: "Ist das ein Urteil von einem Gelehrten?",
        antwort: "Nein. Der Check ist keine Anlageberatung und keine Fatwa. Er zeigt dir, wo du nachsehen musst. Bei Fragen helfe ich dir per Mail.",
      },
    ],
  },
};

const KontoAnmeldung = ({ id }: { id: "girokonto-guide" | "girokonto-check" }) => {
  const freebie = optinFreebie(id)!;
  const inhalt = INHALT[id];
  return (
    <section className="container pb-10 pt-4 max-lg:[.einwilligung-offen_&]:pb-[380px] md:pb-16 md:pt-10">
      <div className="mx-auto flex max-w-[560px] flex-col items-center text-center">
        <span className="inline-flex items-center gap-2 rounded-full bg-[hsl(220_16%_96%)] px-4 py-1.5 text-[12px] font-bold uppercase tracking-wide text-primary-text sm:text-[13px]">
          <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden />
          {inhalt.pille}
        </span>

        <h1 className="headline mt-3 text-balance text-[28px] font-extrabold leading-[1.07] sm:text-[42px]">{inhalt.titel}</h1>

        <p className="mt-2.5 text-[15.5px] leading-snug text-foreground/75 sm:text-[18px]">{inhalt.satz}</p>

        <img
          src={inhalt.bild}
          alt={inhalt.bildAlt}
          width={960}
          height={540}
          fetchPriority="high"
          className="mt-1 h-auto w-full max-w-[360px] sm:max-w-[480px]"
          draggable={false}
        />

        <p className="mt-1 text-[16px] font-medium leading-snug text-foreground sm:text-[17px]">{freebie.nutzen}</p>

        <div className="mt-3 w-full">
          <OptinKarte freebie={freebie} ohneUeberschrift knopfHinweis="Kostenlos. Dauert 30 Sekunden." />
        </div>

        <div className="mt-10 w-full text-left">
          {inhalt.einwaende.map((e) => (
            <details key={e.frage} className="group border-t border-border last:border-b">
              <summary className="flex min-h-[52px] cursor-pointer list-none items-center justify-between gap-3 py-3 text-[16px] font-semibold text-foreground [&::-webkit-details-marker]:hidden">
                {e.frage}
                <ChevronDown className="h-4 w-4 shrink-0 transition-transform group-open:rotate-180" aria-hidden />
              </summary>
              <p className="pb-4 text-[15.5px] leading-relaxed text-foreground">{e.antwort}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
};

export default KontoAnmeldung;
