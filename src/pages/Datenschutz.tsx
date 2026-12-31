import { AUFBAU_KONTO } from "@/config/aufbauKonto";
import { CHECK_AUSBAU } from "@/config/checkAusbau";
import Seo from "@/components/Seo";
import { messungAktiv } from "@/lib/messung";
import { MIT_OS } from "@/config/phase";

const Datenschutz = () => (
  <div className="min-h-screen bg-background text-foreground">
    <Seo
      title="Datenschutz | finanzmuslim"
      description="Datenschutzerklärung von finanzmuslim mit Informationen zur Verarbeitung personenbezogener Daten, zu Cookies und Messung und zu deinen Rechten als Besucher."
      path="/datenschutz"
      brotkrumen={[{ name: "Datenschutz", path: "/datenschutz" }]}
    />

    <main className="container mx-auto px-4 py-16 max-w-3xl">
      <h1 className="text-3xl md:text-4xl font-bold mb-10">Datenschutzerklärung</h1>

      <section className="mb-10">
        <h2 className="text-xl font-semibold mb-4">1. Verantwortlicher</h2>
        <p className="text-muted-foreground leading-relaxed">
          Elias El-Gendy
          <br />
          Otto-Speckter-Straße 19a
          <br />
          22307 Hamburg
          <br />
          E-Mail: elias@finanzmuslim.com
        </p>
      </section>

      <section className="mb-10">
        <h2 className="text-xl font-semibold mb-4">2. Allgemeines zur Datenverarbeitung</h2>
        <p className="text-muted-foreground leading-relaxed">
          Der Schutz deiner persönlichen Daten ist uns wichtig. Wir verarbeiten deine Daten
          ausschließlich auf Grundlage der Datenschutz-Grundverordnung (DSGVO) und des
          Bundesdatenschutzgesetzes.{" "}
          {messungAktiv()
            ? "Analyse-Cookies setzen wir nur, wenn du im Banner zustimmst (Abschnitt Messung). Werbe-Tools setzen wir nicht ein."
            : "Diese Seite setzt keine Analyse- oder Werbe-Tools ein und setzt keine Cookies, die eine Einwilligung brauchen."}{" "}
          Schriften liegen auf unserem eigenen Server, es wird keine Schrift von Google geladen.
        </p>
        {/* VG21 (01.12.2026): Länderwahl. Das Cookie ist für die gewählte Darstellung nötig (§ 25 Abs. 2 Nr. 2 TDDDG) und wird nur nach einer Wahl gesetzt. */}
        <p className="text-muted-foreground leading-relaxed mt-3">
          Wählst du ein Land, merken wir die Wahl in einem Cookie fm_land (nur de, at oder ch; Deutschland ein Jahr, Österreich und Schweiz bis du den Browser schließt). Welches Land zuerst
          gezeigt wird, entscheidet dein Browser aus Zeitzone und Spracheinstellung; diese Angaben verlassen dein Gerät nicht.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="text-xl font-semibold mb-4">3. Hosting und Server-Logfiles</h2>
        <p className="text-muted-foreground leading-relaxed">
          Diese Website wird über GitHub Pages ausgeliefert, einen Dienst der GitHub, Inc.,
          88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, USA. Beim Aufruf einer Seite
          verarbeitet GitHub technische Daten wie IP-Adresse, Browsertyp, Datum und Uhrzeit der
          Anfrage und die aufgerufene Adresse, um die Seite auszuliefern und den Betrieb abzusichern
          (Art. 6 Abs. 1 lit. f DSGVO). GitHub ist nach dem EU-US Data Privacy Framework
          zertifiziert. Wir haben auf diese Logfiles keinen Zugriff und werten sie nicht aus.
          Weitere Informationen:{" "}
          <a
            href="https://docs.github.com/de/site-policy/privacy-policies/github-general-privacy-statement"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary underline underline-offset-2"
          >
            Datenschutzerklärung von GitHub
          </a>
          .
        </p>
      </section>

      <section className="mb-10">
        <h2 className="text-xl font-semibold mb-4">4. Newsletter, Guide und kostenlose Vorlagen</h2>
        <p className="text-muted-foreground leading-relaxed">
          Wenn du die Halal-News, den Halal Starter Guide oder eine unserer Vorlagen
          anforderst, erheben wir deine E-Mail-Adresse und, falls du sie angibst, deinen Vornamen.
          Bei den Vorlagen fragen wir zusätzlich nach deinem Erfahrungslevel. Dazu speichern wir, über welchen Weg du dich eingetragen hast
          (zum Beispiel eine bestimmte Vorlage auf dieser Website oder ein Stichwort auf
          Instagram), in welcher Sprache du unsere E-Mails bekommen möchtest und welche Themen dich
          interessieren. So bekommst du die passenden E-Mails in deiner Sprache. Die Verarbeitung
          erfolgt auf Grundlage deiner Einwilligung (Art. 6 Abs. 1 lit. a DSGVO) und dient dem
          Versand der angeforderten Inhalte und unseres Newsletters rund um islamkonformes
          Finanzwissen.
        </p>
        <p className="mt-3 text-muted-foreground leading-relaxed">
          Damit du deine Angaben nicht für jede Vorlage neu eingeben musst, legt die Seite nach
          deinem Klick auf den Knopf des Formulars einen Eintrag in deinem Browser ab (§ 25 Abs. 2
          Nr. 2 TDDDG). Er enthält deine E-Mail-Adresse, deinen Vornamen, die Fassung und den Tag
          deiner Einwilligung, dein Erfahrungslevel und welche Vorlagen du auf diesem Gerät geholt
          hast. Der Eintrag bleibt auf deinem Gerät. An uns geht deine Adresse erst wieder, wenn du
          die nächste Vorlage anforderst. Über „Andere Adresse“ im Formular oder in den
          Einstellungen deines Browsers löschst du ihn jederzeit.
        </p>
        <p className="mt-3 text-muted-foreground leading-relaxed">
          Forderst du auf dieser Website einen Guide oder eine Vorlage an, bekommst du sie und
          danach unsere E-Mails direkt, ohne eine Bestätigungsmail. Zum Nachweis speichern wir den
          Zeitpunkt der Anmeldung, die Seite und die Fassung des Hinweises am Formular. Meldest du
          dich nur für den Newsletter an, bekommst du zuerst eine E-Mail mit einem
          Bestätigungslink. Erst wenn du ihn anklickst, bist du eingetragen (Double-Opt-in). Dabei
          speichern wir den Zeitpunkt der Anmeldung und der Bestätigung sowie die verwendete
          IP-Adresse. Beides dient dazu, deine Einwilligung nachweisen zu können (Art. 6 Abs. 1
          lit. f DSGVO, unser berechtigtes Interesse an diesem Nachweis). Ein Abmeldelink steht in
          jeder E-Mail.
        </p>
        <p className="mt-3 text-muted-foreground leading-relaxed">
          Schreibst du deine E-Mail-Adresse im Instagram-Chat in den automatischen Ablauf, bekommst
          du die angeforderte Vorlage und unseren Newsletter, ohne eine Bestätigungsmail. Du
          schreibst die Adresse selbst in dein eigenes Konto, der Ablauf nennt dir vorher, dass wir
          dir damit weitere kostenlose Vorlagen und Empfehlungen schicken und dass du dich jederzeit
          abmelden kannst. Zum Nachweis speichern wir den Weg (das Stichwort), den Zeitpunkt und
          deinen Instagram-Namen (Art. 6 Abs. 1 lit. a und f DSGVO). Ein Abmeldelink steht in jeder
          E-Mail.
        </p>
        <p className="mt-3 text-muted-foreground leading-relaxed">
          In unseren E-Mails messen wir, ob sie geöffnet und welche Links angeklickt werden. Dafür
          enthält jede E-Mail ein unsichtbares Bild, das beim Öffnen vom Server von MailerLite
          geladen wird, und die Links führen zunächst über MailerLite. So sehen wir, welche Themen
          dich interessieren, und machen den Newsletter besser. Maßgeblich ist für uns die
          Klickrate, weil manche E-Mail-Programme das Bild auch ohne Öffnen laden. Diese Messung ist
          Teil deiner Einwilligung in den Newsletter (Art. 6 Abs. 1 lit. a DSGVO, § 25 Abs. 1
          TDDDG). Wenn du nicht gemessen werden möchtest, kannst du dich jederzeit abmelden.
        </p>
        <p className="mt-3 text-muted-foreground leading-relaxed">
          Du kannst deine Einwilligung jederzeit widerrufen, über den Abmeldelink in jeder E-Mail
          oder per E-Mail an elias@finanzmuslim.com.
        </p>
        <p className="mt-3 text-muted-foreground leading-relaxed">
          Für die Verwaltung, den Versand und die Messung nutzen wir MailerLite (MailerLite Limited,
          88 Harcourt Street, Dublin 2, D02 DK18, Irland). MailerLite speichert die Daten in der
          EU. Die Übergabe der Formulardaten an MailerLite läuft über den Automatisierungsdienst
          Make. Vertragspartner für Make ist Celonis, Inc., One World Trade Center, 87th Floor,
          New York, NY 10007, USA. Celonis, Inc. ist nach dem EU-US Data Privacy Framework
          zertifiziert. Beide Anbieter verarbeiten die Daten in unserem Auftrag nach Art. 28 DSGVO.
        </p>
        <p className="mt-3 text-muted-foreground leading-relaxed">
          Schreibst du uns auf Instagram ein Stichwort als Kommentar oder Nachricht, antwortet dir
          ein automatischer Ablauf und schickt dir den Link zu dem, was du angefordert hast. Dafür
          nutzen wir ManyChat (Manychat, Inc., 8605 Santa Monica Blvd, #64372, West Hollywood, CA
          90069, USA). ManyChat verarbeitet dabei deinen Instagram-Namen, deine Nachricht und deine
          Antworten im Ablauf, auch eine E-Mail-Adresse, wenn du sie dort eingibst. Das geschieht in
          unserem Auftrag nach Art. 28 DSGVO. Nach Angaben von ManyChat liegen die Daten in einem
          Rechenzentrum in Frankfurt. Manychat, Inc. ist nach dem EU-US Data Privacy Framework
          zertifiziert. Rechtsgrundlage ist unser berechtigtes Interesse, deine Anfrage zu
          beantworten (Art. 6 Abs. 1 lit. f DSGVO).
        </p>
        <p className="mt-3 text-muted-foreground leading-relaxed">
          Verantwortlich für Instagram ist nach der Datenschutzrichtlinie von Meta die Meta
          Platforms Ireland Limited, Merrion Road, Dublin 4, D04 X2K5, Irland. Was Meta mit deinen
          Kommentaren und Nachrichten macht, steht dort:{" "}
          <a
            href="https://privacycenter.instagram.com/policy/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary underline underline-offset-2"
          >
            Datenschutzrichtlinie von Meta
          </a>
          .
        </p>
        {/* Offen vor dem Livegang: Vertragspartner für Make mit Elias' Make-Rechnung abgleichen.
            Makes AV-Vertrag (Version Mai 2024, Ziffer 7) kennt Celonis, Inc. (USA, DPF) und
            Celonis-Firmen in der EU. Stand der Angaben: 24.09.2026. */}
      </section>

      {/* Website-Aufbau 31.12.2026: Jeder Absatz erscheint mit dem Schalter der Sache, die er beschreibt (checkAusbau.ts, aufbauKonto.ts). */}
      {(CHECK_AUSBAU.dokument || AUFBAU_KONTO.kontoFertig) && (
        <section id="auf-deinem-geraet" className="mb-10 scroll-mt-24">
          <h2 className="text-xl font-semibold mb-4">4a. Was nur dein Gerät sich merkt</h2>
          <div className="space-y-3 text-muted-foreground leading-relaxed">
            {CHECK_AUSBAU.dokument && (
              <p>
                Forderst du nach dem Selbsttest deinen großen Vergleich an, bekommen wir deine E-Mail-Adresse, deinen
                Vornamen und ob es um ein Girokonto oder ein Depot geht. Deine Antworten und deine Bank stehen nicht in
                der Anforderung. Dein Browser baut den Vergleich selbst und legt dafür den Eintrag „fm-mein-vergleich“
                ab: deine Antworten als kurzer Code, den Tag und die Schritte, die du abhakst. Wir brauchen ihn, damit
                der Link aus der E-Mail auf diesem Gerät wieder deinen Vergleich öffnet (§ 25 Abs. 2 Nr. 2 TDDDG). Mit
                „Von diesem Gerät löschen“ im Vergleich entfernst du ihn. Schickst du den Link weiter, sieht der
                Empfänger deinen Vergleich mit deinen Antworten.
              </p>
            )}
            {AUFBAU_KONTO.kontoFertig && (
              <p>
                Hakst du auf der Seite „Girokonto fertig eröffnen“ einen Schritt ab, merkt sich dein Browser die Haken im
                Eintrag „fm-konto-fertig“, damit sie beim nächsten Öffnen noch da sind (§ 25 Abs. 2 Nr. 2 TDDDG). An uns
                geht davon nichts.
              </p>
            )}
          </div>
        </section>
      )}

      <section className="mb-10">
        <h2 className="text-xl font-semibold mb-4">5. Umfragen</h2>
        <p className="text-muted-foreground leading-relaxed">
          In einigen E-Mails verlinken wir eine kurze Umfrage. Sie läuft über Tally (Tally BV,
          Sint-Pietersnieuwstraat 11, 9000 Gent, Belgien), das die Antworten in unserem Auftrag nach
          Art. 28 DSGVO in der EU speichert. Die Teilnahme ist freiwillig. Wir verarbeiten deine
          Antworten auf Grundlage deiner Einwilligung durch die Teilnahme (Art. 6 Abs. 1 lit. a
          DSGVO) und werten sie aus, um den Newsletter an deinen Fragen auszurichten. Welche Angaben
          eine Umfrage abfragt, steht in der Umfrage selbst.
        </p>
      </section>

      {/* RN4-01 (15.11.2026): Bewerbung für das Halal-Investment-OS statt Screenshot. Begründung und offene Punkte in der
          Vault-Notiz hermes/renovierungskampagne/os-bewerbung-datenschutz.md. Offen vor dem Livegang: Empfänger (Make,
          MailerLite oder eigener Server und Zoho) und die Löschfrist mit dem gebauten Versand abgleichen; Prüfung durch
          einen Anwalt empfohlen (Art. 9 DSGVO). Das Formular schickt bis dahin nichts weg. */}
      {/* RN5: der Abschnitt gilt erst mit Phase 2, in Phase 1 gibt es das Formular nicht. */}
      {MIT_OS && (
      <section id="os-bewerbung" className="mb-10 scroll-mt-24">
        <h2 className="text-xl font-semibold mb-4">5a. Bewerbung für das Halal-Investment-OS</h2>
        <p className="text-muted-foreground leading-relaxed">
          Wenn du dich für das Halal-Investment-OS bewirbst, verarbeiten wir deine Angaben aus dem Formular: bei welchem
          Anbieter dein Depot liegt, welche Anlagen du gekauft hast, falls du sie angibst die Bank deines zinsfreien
          Girokontos, deinen Vornamen und deine E-Mail-Adresse. Beträge, Kontostände, Kontonummern oder einen Screenshot
          fragen wir nicht ab. Wir nutzen die Angaben, um deine Bewerbung zu prüfen, dich freizuschalten und dir deinen
          Zugang per E-Mail zu schicken.
        </p>
        <p className="mt-3 text-muted-foreground leading-relaxed">
          Aus der Angabe, dass du halal anlegst, lässt sich auf deine religiöse Überzeugung schließen. Solche Daten sind
          nach Art. 9 DSGVO besonders geschützt. Wir verarbeiten sie nur mit deiner ausdrücklichen Einwilligung, die du mit
          dem Häkchen im Formular gibst (Art. 9 Abs. 2 lit. a und Art. 6 Abs. 1 lit. a DSGVO). Den Zugang selbst stellen
          wir dir auf Grundlage von Art. 6 Abs. 1 lit. b DSGVO bereit. Du kannst deine Einwilligung jederzeit per E-Mail an
          elias@finanzmuslim.com widerrufen. Dann löschen wir deine Bewerbung, und dein Zugang endet.
        </p>
        <p className="mt-3 text-muted-foreground leading-relaxed">
          Mit der Bewerbung trägst du dich nicht in den Newsletter ein. Wir speichern deine Angaben, solange du deinen
          Zugang nutzt. Nehmen wir eine Bewerbung nicht an, löschen wir sie spätestens nach drei Monaten. Für Speicherung
          und Versand nutzen wir Make und MailerLite, die in Abschnitt 4 genannt sind und in unserem Auftrag nach Art. 28
          DSGVO arbeiten.
        </p>
      </section>
      )}

      <section className="mb-10">
        <h2 className="text-xl font-semibold mb-4">6. Videos und Anbieter-Logos</h2>
        <p className="text-muted-foreground leading-relaxed">
          Videos auf dieser Website liegen auf unserem eigenen Server. Davon ausgenommen sind YouTube-Videos in
          Blogbeiträgen: Zuerst siehst du nur ein Vorschaubild von unserem Server. Erst wenn du auf Abspielen oder ein Kapitel tippst,
          lädt dein Browser das Video von youtube-nocookie.com, einem Dienst der Google Ireland Limited. Dabei werden deine IP-Adresse und Angaben zu
          deinem Gerät an Google übertragen, möglicherweise auch in die USA. Rechtsgrundlage ist deine Einwilligung durch den Klick
          (Art. 6 Abs. 1 lit. a DSGVO, § 25 Abs. 1 TDDDG). Weitere Informationen:{" "}
          <a
            href="https://policies.google.com/privacy"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary underline underline-offset-2"
          >
            Datenschutzerklärung von Google
          </a>
          .
        </p>
        <p className="mt-3 text-muted-foreground leading-relaxed">
          In den Vergleichen und auf einigen anderen Seiten zeigen wir die Logos der Anbieter. Einen Teil davon lädt dein Browser vom
          Dienst logo.dev.
          Dabei wird deine IP-Adresse an logo.dev übertragen. Rechtsgrundlage ist unser berechtigtes Interesse an
          einer übersichtlichen Darstellung (Art. 6 Abs. 1 lit. f DSGVO). Weitere Informationen:{" "}
          <a
            href="https://www.logo.dev/legal/privacy"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary underline underline-offset-2"
          >
            Datenschutzerklärung von logo.dev
          </a>
          .
        </p>
      </section>

      {messungAktiv() && (
        <section id="messung" className="mb-10 scroll-mt-24">
          <h2 className="text-xl font-semibold mb-4">Messung mit deiner Einwilligung</h2>
          <div className="space-y-3 text-muted-foreground leading-relaxed">
            <p>
              Wenn du im Banner auf „Alles erlauben“ tippst, nutzen wir PostHog, um zu sehen, welche Seiten
              gelesen werden, wie lange und wie weit, worauf geklickt wird, woher Besucher kommen und an welcher
              Stelle sie aufhören. Dazu gehören aufgezeichnete Abläufe der Seite, Klickkarten, die Antworten, die du im
              Selbsttest antippst, und nach einem Klick auf einen Partnerlink die Zeit, bis du auf unsere Seite
              zurückkommst. Was du beim Anbieter eingibst, sehen wir nicht. Eingaben in Formularfeldern werden dabei
              verdeckt und nicht übertragen.
            </p>
            <p>
              PostHog setzt dafür Cookies und Einträge im Speicher deines Browsers mit einer zufälligen Kennung.
              Verarbeitet werden die aufgerufene Adresse, die Seite davor, Gerät, Browser, Bildschirmgröße, ungefährer
              Ort aus der IP-Adresse und deine Klicks. Wir verbinden das nicht mit deinem Namen oder deiner
              E-Mail-Adresse.
            </p>
            <p>
              Anbieter ist PostHog Inc., 2261 Market St., San Francisco, USA. Die Daten liegen auf Servern in
              Frankfurt am Main (EU). Mit PostHog besteht ein Vertrag zur Auftragsverarbeitung nach Art. 28 DSGVO.
              Rechtsgrundlage ist deine Einwilligung (Art. 6 Abs. 1 lit. a DSGVO, § 25 Abs. 1 TDDDG).
            </p>
            {AUFBAU_KONTO.rueckkehr && (
              <p>
                Mit deiner Einwilligung merkt sich der Browser außerdem im Eintrag „fm-rueckkehr“, dass du auf den Knopf
                zu einer Bank getippt hast und wann. Kommst du zurück, können wir dich fragen, ob etwas nicht gepasst hat. Der
                Eintrag endet, wenn du den Tab schließt.
              </p>
            )}
            <p>
              Ohne Einwilligung lädt PostHog nicht. Du kannst deine Wahl jederzeit über „Cookie-Einstellungen“ unten
              auf jeder Seite ändern; ein Widerruf gilt ab dann. Aufzeichnungen werden nach 30 Tagen gelöscht,
              übrige Messdaten nach spätestens zwölf Monaten.
            </p>
          </div>
        </section>
      )}

      <section className="mb-10">
        <h2 className="text-xl font-semibold mb-4">7. Partnerlinks</h2>
        <p className="text-muted-foreground leading-relaxed">
          Links, die mit einem Sternchen (*) markiert sind, sind Partnerlinks. Klickst du darauf und
          eröffnest beim Anbieter ein Konto, bekommen wir eine Provision. Für dich ändert sich der
          Preis nicht. Beim Klick wird dein Browser zum Anbieter beziehungsweise zu dessen
          Partnernetzwerk weitergeleitet, das den Klick zur Zuordnung der Provision speichert. Ab
          diesem Moment gilt die Datenschutzerklärung des jeweiligen Anbieters.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="text-xl font-semibold mb-4">8. Weitergabe an Dritte</h2>
        <p className="text-muted-foreground leading-relaxed">
          Wir geben deine Daten nicht an unbefugte Dritte weiter. Außer den oben genannten
          Dienstleistern (GitHub, MailerLite, Make, ManyChat, Tally, logo.dev{messungAktiv() ? ", PostHog" : ""}) setzen
          wir keine weiteren Auftragsverarbeiter ein.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="text-xl font-semibold mb-4">9. Dauer der Speicherung</h2>
        <p className="text-muted-foreground leading-relaxed">
          Deine Daten werden so lange gespeichert, wie sie für den jeweiligen Zweck erforderlich
          sind oder bis du deine Einwilligung widerrufst. Nach einer Abmeldung vom Newsletter
          löschen wir deine Adresse aus der Verteilerliste.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="text-xl font-semibold mb-4">10. Deine Rechte</h2>
        <p className="text-muted-foreground leading-relaxed">
          Du hast das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung,
          Datenübertragbarkeit und Widerspruch (Art. 15 bis 21 DSGVO) sowie das Recht, dich bei
          einer Datenschutz-Aufsichtsbehörde zu beschweren. Zum Ausüben deiner Rechte oder bei
          Fragen zum Datenschutz erreichst du uns unter elias@finanzmuslim.com.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="text-xl font-semibold mb-4">11. Kontakt für Datenschutzanfragen</h2>
        <p className="text-muted-foreground leading-relaxed">
          Elias El-Gendy
          <br />
          E-Mail: elias@finanzmuslim.com
        </p>
        <p className="mt-3 text-[13px] text-muted-foreground">Stand: 31. Dezember 2026</p>
      </section>

    </main>
  </div>
);

export default Datenschutz;
