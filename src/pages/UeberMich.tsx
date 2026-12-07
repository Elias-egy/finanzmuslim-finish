import { Link } from "react-router-dom";
import Aufruf from "@/components/Aufruf";
import Seo, { GRUENDER_TITEL, LINKEDIN_ELIAS, ORGANISATION_ID, PERSON_ID, organizationJsonLd } from "@/components/Seo";
import { INSTAGRAM, PROFILE, TL } from "@/components/blog/bausteine";
import { Tabelle } from "@/components/beitrag";
import { ANZAHL_DEPOTS, ANZAHL_HALAL_ANLAGEN, ANZAHL_KONTEN, ANZAHL_KRYPTO } from "@/data/anzahlen";
import { BookOpen, Mail, Scale, ShieldCheck } from "lucide-react";
import portrait from "@/assets/story-elias-paneele.jpg";

/**
 * /ueber-mich — wer hinter finanzmuslim steht.
 *
 * Wichtigste Vertrauensseite bei Geldthemen, fuer Leser, fuer Google und fuer
 * Partnernetzwerke, die eine Bewerbung pruefen. Nur belegbare Aussagen.
 * Reichweite steht auf /kooperationen und wird dort mit Datum gepflegt.
 */

const SITE = "https://finanzmuslim.com";

/**
 * SEO115 (Upgrade 6, Vault data/seo/seo115/entwuerfe-upgrades-3-6.md): ProfilePage mit der Person (gleiche @id wie in jedem Beitrag, sameAs gleich `PROFILE`) und, als zweiter
 * Knoten, derselbe Organization-Block wie auf der Startseite (`organizationJsonLd`, sameAs gleich `ORGANISATION_SAMEAS` in Seo.tsx). Nichts Neues erfunden: Sitz Hamburg steht im Impressum.
 * Nicht gesetzt, bis Elias antwortet: foundingDate, Qualifikation, Abonnentenzahl.
 */
const person = [
  {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: `${SITE}/ueber-mich`,
    mainEntity: {
      "@type": "Person",
      "@id": PERSON_ID,
      name: "Elias El-Gendy",
      jobTitle: GRUENDER_TITEL,
      email: "elias@finanzmuslim.com",
      url: `${SITE}/ueber-mich`,
      knowsAbout: organizationJsonLd.founder.knowsAbout,
      worksFor: { "@id": ORGANISATION_ID },
      address: { "@type": "PostalAddress", addressLocality: "Hamburg", addressCountry: "DE" },
      sameAs: PROFILE,
    },
  },
  organizationJsonLd,
];

/** Entitätssatz in dritter Person, Marke in den ersten fünf Wörtern (Rob, About-SOP Abschnitt 1). */
const ENTITAETSSATZ =
  "finanzmuslim ist ein Vergleichsportal für Muslime in Deutschland, das Girokonten, Depots, Gold und Krypto-Börsen danach prüft, ob sich ein Angebot ohne Zinsen nutzen lässt. Gegründet hat es Elias El-Gendy, der es von Hamburg aus betreibt.";

const punkte = [
  {
    icon: BookOpen,
    titel: "Erklären statt verkaufen",
    text: "Jeder Beitrag beantwortet eine Frage, die mir Muslime wirklich stellen: Sind Aktien halal? Darf ich ein Girokonto mit Zinsen haben? Wie berechne ich Zakat auf ETFs? Jede Antwort nennt ihre Quelle.",
  },
  {
    icon: Scale,
    titel: "Prüfen nach festen Kriterien",
    text: "Depots, Konten, Krypto-Börsen und Edelmetalle vergleiche ich immer mit denselben Fragen. Kann ich das Konto ohne Zinsen nutzen? Welche Halal-Anlagen gibt es dort? Die Methodik ist offen.",
  },
  {
    icon: ShieldCheck,
    titel: "Offen, womit ich Geld verdiene",
    text: "Manche Links sind Partnerlinks und mit * markiert. Geprüft wird vorher, und wer die Kriterien nicht erfüllt, bekommt keinen Link, auch wenn er zahlen würde.",
  },
];

const UeberMich = () => (
  <main className="bg-background">
    <Seo
      title="Über mich: Elias El-Gendy, Gründer von finanzmuslim"
      description="Lerne, wer hinter finanzmuslim steht: wie ich Anbieter prüfe, womit ich Geld verdiene und wie du mich erreichst. Elias El-Gendy, Hamburg."
      path="/ueber-mich"
      brotkrumen={[{ name: "Über mich", path: "/ueber-mich" }]}
      jsonLd={person}
    />

    <section className="container max-w-4xl pt-14 md:pt-20">
      <div className="grid items-center gap-8 md:grid-cols-[260px_1fr] md:gap-12">
        <img
          src={portrait}
          alt="Elias El-Gendy, Gründer von finanzmuslim"
          width={720}
          height={900}
          className="mx-auto aspect-[4/5] h-auto w-full max-w-[240px] rounded-lg object-cover md:max-w-none"
        />
        <div>
          <span className="badge-note">Über mich</span>
          <h1 className="headline mt-5 text-4xl leading-[1.05] md:text-[52px]">Assalamu alaikum, ich bin Elias</h1>
          <p className="mt-5 text-base font-medium leading-relaxed text-foreground md:text-[17px]">{ENTITAETSSATZ}</p>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-[17px]">
            Ich habe finanzmuslim gegründet und betreibe es unabhängig. Hier erkläre ich, wie Muslime in
            Deutschland ihr Geld anlegen können, ohne Zinsen und ohne sich etwas schönzureden.
          </p>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-[17px]">
            Angefangen hat es auf Instagram und TikTok als{" "}
            <a
              href={INSTAGRAM}
              className="font-semibold text-primary hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              @finanz.muslim
            </a>
            . Dazu kommen Vorträge an Universitäten. Die Fragen dort sind immer dieselben, und die Antworten
            stehen jetzt gesammelt auf dieser Seite.
          </p>
        </div>
      </div>
    </section>

    <section className="container max-w-4xl py-12 md:py-16">
      <h2 className="headline text-2xl md:text-3xl">Wie ich arbeite</h2>
      <ul className="mt-6 grid gap-4 md:grid-cols-3">
        {punkte.map(({ icon: Icon, titel, text }) => (
          <li key={titel} className="card-surface p-6">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-accent text-accent-foreground">
              <Icon className="h-5 w-5" aria-hidden />
            </span>
            <h3 className="mt-4 text-[18px] font-bold text-foreground">{titel}</h3>
            <p className="mt-2 leading-relaxed text-muted-foreground">{text}</p>
          </li>
        ))}
      </ul>
      <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[15px] font-semibold">
        <Link to="/vergleiche/methodik" className="text-primary hover:underline">
          So bewerte ich Anbieter
        </Link>
        <Link to="/wie-ich-geld-verdiene" className="text-primary hover:underline">
          So verdiene ich Geld
        </Link>
        <a
          href={LINKEDIN_ELIAS}
          className="text-primary hover:underline"
          target="_blank"
          rel="me noopener noreferrer"
        >
          Mein LinkedIn-Profil
        </a>
      </div>
      {/* SEO106 (Linkplan): Über mich hat viele eingehende Links und gab bisher keinen an einen Vergleich weiter. */}
      <p className="mt-6 text-base leading-relaxed text-muted-foreground md:text-[17px]">
        Das vergleiche ich:{" "}
        <Link to="/vergleich/depot" className="font-semibold text-primary hover:underline">
          Halal Depot Vergleich
        </Link>
        ,{" "}
        <Link to="/vergleich/girokonto" className="font-semibold text-primary hover:underline">
          Halal Girokonto Vergleich
        </Link>
        ,{" "}
        <Link to="/vergleich/geschaeftskonto" className="font-semibold text-primary hover:underline">
          Geschäftskonto Vergleich
        </Link>{" "}
        und{" "}
        <Link to="/vergleich/edelmetalle" className="font-semibold text-primary hover:underline">
          Edelmetalle kaufen im Depot
        </Link>
        .
      </p>
    </section>

    <section className="container max-w-4xl pb-4 md:pb-6">
      <h2 className="headline text-2xl md:text-3xl">Kurz und knapp</h2>
      {/* Faktentabelle (Rob, About-SOP Abschnitt 7 „Key Facts“): nur Fakten aus Repo und Impressum, Zahlen aus anzahlen.ts. */}
      <Tabelle
        unterschrift="finanzmuslim auf einen Blick: Name, Art, Gründer, Sitz, Zahl der verglichenen Depots, Girokonten und Krypto-Börsen, Halal-Anlagen im Katalog, Einnahmen, Kontakt und Profile"
        kopf={["Angabe", "Wert"]}
        zeilen={[
          ["Name", "finanzmuslim"],
          ["Art", "Vergleichsportal und Bildungsseite für halal Investieren, mit Vergleichen, Rechnern und Beiträgen"],
          ["Gründer und Betreiber", "Elias El-Gendy"],
          ["Sitz", "Hamburg"],
          ["Verglichene Depots", String(ANZAHL_DEPOTS)],
          ["Verglichene Girokonten", String(ANZAHL_KONTEN)],
          ["Geprüfte Krypto-Börsen", String(ANZAHL_KRYPTO)],
          ["Halal-Anlagen im Katalog", String(ANZAHL_HALAL_ANLAGEN)],
          [
            "Womit die Seite Geld verdient",
            <>
              Partnerlinks, mit * markiert. Anbieter, die die Kriterien nicht erfüllen, bekommen keinen Link. <TL to="/wie-ich-geld-verdiene">So verdiene ich Geld</TL>
            </>,
          ],
          ["Kontakt", <a key="mail" href="mailto:elias@finanzmuslim.com" className="text-primary hover:underline">elias@finanzmuslim.com</a>],
          [
            "Profile",
            <span key="profile" className="flex flex-wrap gap-x-4 gap-y-1">
              {[
                ["Instagram", PROFILE[0]],
                ["TikTok", PROFILE[1]],
                ["YouTube", PROFILE[2]],
                ["Elias El-Gendy auf LinkedIn", PROFILE[3]],
              ].map(([name, href]) => (
                <a key={href} href={href} className="text-primary hover:underline" target="_blank" rel="me noopener noreferrer">
                  {name}
                </a>
              ))}
            </span>,
          ],
        ]}
      />
    </section>

    <section className="container max-w-4xl pb-12 md:pb-16">
      <div className="card-surface border-l-4 border-l-primary p-6 md:p-8">
        <h2 className="headline text-xl md:text-2xl">Was ich nicht bin</h2>
        <p className="mt-3 leading-relaxed text-muted-foreground">
          Ich bin kein Gelehrter und spreche keine Fatwa. Wo es um religiöse Urteile geht, nenne ich die
          Quelle, auf die ich mich stütze. Ich bin auch kein Anlageberater: Die Inhalte helfen dir, selbst
          eine gute Entscheidung zu treffen, sie ersetzen keine Beratung.
        </p>
      </div>
    </section>

    <section className="container max-w-4xl pb-16 md:pb-24">
      <div className="card-surface flex flex-col gap-4 p-6 md:flex-row md:items-center md:justify-between md:p-8">
        <div className="flex items-start gap-4">
          <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Mail className="h-5 w-5" aria-hidden />
          </span>
          <div>
            <h2 className="headline text-xl">Schreib mir</h2>
            <p className="mt-1 text-muted-foreground">
              Fragen, Fehler auf der Seite oder ein Thema, das fehlt:{" "}
              <a href="mailto:elias@finanzmuslim.com" className="font-semibold text-primary hover:underline">
                elias@finanzmuslim.com
              </a>
            </p>
          </div>
        </div>
        <Aufruf to="/kooperationen" className="block sm:inline-block shrink-0">
          Für Partner
        </Aufruf>
      </div>
    </section>
  </main>
);

export default UeberMich;
