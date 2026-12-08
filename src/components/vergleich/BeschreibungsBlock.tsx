import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import type { RohAnbieter } from "@/data/vergleichHelfer";
import { RH2, RListe, VergleichsRatgeber, type RatgeberEintrag } from "./VergleichsRatgeber";

/**
 * Beschreibungsblock unter einem Vergleich, für Vergleiche ohne eigenen Ratgeber (Edelmetalle, Krypto, ETF-Sparplan).
 *
 * SEO93-04, Elias 01.12.2026: „Es gibt einen Unterschied zwischen Blog oder ich mache einen Girokonto-Vergleich wie bei Finanzfluss. Und darunter
 * noch sozusagen ein Beschreibungsblock. Der hilft, dass wir hoch gerankt werden.“ Vorbild Finanzfluss /vergleich/girokonto und /vergleich/depot
 * (01.12.2026 am DOM gelesen): unter der Tabelle links das Inhaltsverzeichnis, in der Mitte H2-Abschnitte (erste H2 groß), am Ende „Häufig gestellte
 * Fragen“ als aufklappbare Kästen. Kein Autor, kein Datum. Rahmen und Bausteine wie `DepotRatgeber` (`VergleichsRatgeber`).
 *
 * Reihenfolge: die Abschnitte der Seite, dann „So vergleichen wir“ (Guide D52: Kriterien als Stichpunkte mit fettem Anfang), dann die Fragen.
 * Die Fragen stehen ausgeklappt im Quelltext (`forceMount`), damit sie zum FAQPage-Schema passen.
 */
export type BeschreibungsAbschnitt = {
  id: string;
  /** Kurzname im Inhaltsverzeichnis. */
  titel: string;
  /** H2 über dem Abschnitt; ohne Angabe der Kurzname. */
  ueberschrift?: string;
  inhalt: ReactNode;
};

export const BeschreibungsBlock = ({
  abschnitte,
  kriterienTitel,
  kriterien,
  faq,
  nummerEins,
  auszeichnung,
  methodik = true,
}: {
  abschnitte: BeschreibungsAbschnitt[];
  kriterienTitel: string;
  kriterien: Array<{ titel: string; text: ReactNode }>;
  faq: Array<{ frage: string; antwort: string; weiter?: { to: string; text: string } }>;
  nummerEins?: RohAnbieter | null;
  auszeichnung?: string;
  /** Link „So entsteht die Bewertung“. Länderseiten setzen `false`: die Methodik zählt deutsch (DACH1 Prüfung 2, S-7). */
  methodik?: boolean;
}) => {
  const eintraege: RatgeberEintrag[] = [
    /* VG23: im Verzeichnis (Blog-Karte) die volle H2, wenn sie in eine bis zwei Zeilen passt (bis 46 Zeichen), sonst der Kurzname. */
    ...abschnitte.map((a) => ({ id: a.id, titel: a.ueberschrift && a.ueberschrift.length <= 46 ? a.ueberschrift : a.titel })),
    { id: "so-vergleichen-wir", titel: kriterienTitel.length <= 46 ? kriterienTitel : "So vergleichen wir" },
    ...(faq.length ? [{ id: "haeufige-fragen", titel: "Häufige Fragen" }] : []),
  ];
  return (
    <VergleichsRatgeber eintraege={eintraege} nummerEins={nummerEins} auszeichnung={auszeichnung}>
      {abschnitte.map((a, i) => (
        <section key={a.id} aria-labelledby={a.id}>
          <RH2 id={a.id} gross={i === 0}>
            {a.ueberschrift ?? a.titel}
          </RH2>
          {a.inhalt}
        </section>
      ))}

      <RH2 id="so-vergleichen-wir">{kriterienTitel}</RH2>
      <RListe punkte={kriterien} />
      {methodik && (
        <p className="mt-3 text-[18px] leading-[28px]">
          <Link to="/vergleiche/methodik" className="font-semibold text-primary hover:underline">
            So entsteht die Bewertung
          </Link>
        </p>
      )}

      {faq.length > 0 && (
        <>
          <RH2 id="haeufige-fragen">Häufige Fragen</RH2>
          <Accordion type="single" collapsible className="mt-6 space-y-6">
            {faq.map((item) => (
              <AccordionItem key={item.frage} value={item.frage} className="rounded-lg border border-border bg-card">
                <AccordionTrigger className="gap-4 px-4 py-3.5 text-left text-[18px] font-semibold leading-6 hover:no-underline [&>svg]:h-5 [&>svg]:w-5">
                  {item.frage}
                </AccordionTrigger>
                <AccordionContent forceMount className="px-4 text-[18px] leading-[28px] text-foreground">
                  {item.antwort}
                  {item.weiter && (
                    <>
                      {" "}
                      <Link to={item.weiter.to} className="font-semibold text-primary hover:underline">
                        {item.weiter.text}
                      </Link>
                    </>
                  )}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </>
      )}
    </VergleichsRatgeber>
  );
};
