/**
 * Platz 1 bis 3 der Seite /vorlagen/broker-vergleich (VG23, Elias SEO99-17, 02.12.2026: „Die Top 3 soll an die neuen
 * Vergleich angeglichen werden. Ja, soll sie.“; Übergabe: „S Broker 1 wie im Depot-Vergleich“).
 *
 * Die Seite führt keine eigene Reihenfolge mehr: Sie liest die drei besten Depots (mit oder ohne Partnerweg, Variante A, Regel 20) aus derselben Quelle wie
 * die Top-3-Kästen der Freebies (`depotTop3.ts`, Rangfolge des Depot-Vergleichs /vergleich/depot). Wechselt dort die
 * Rangfolge, wechselt die Seite mit. Die Werte je Karte kommen aus `brokerFreebie.ts` (ebenfalls Depot-Vergleich).
 */
import { TOP3 } from "@/data/depotTop3";
import { BROKER_KARTEN, BROKER_SRC, baueBrokerKarte, type BrokerKarte } from "@/data/brokerFreebie";

/** Seite der ganzen Rangliste: direkter Link „zum ganzen Vergleich“, ohne Umweg. */
export const DEPOT_VERGLEICH_PFAD = "/vergleich/depot";

/** Platz 1 bis 3 in der Reihenfolge des Depot-Vergleichs; ein Depot, das die Seite noch nicht kennt, bekommt die Sammel-Kennung. */
export const BROKER_PLAETZE: BrokerKarte[] = TOP3.map(
  (t) =>
    BROKER_KARTEN.find((k) => k.id === t.id) ??
    // Ohne Partnerlink bleibt `out` leer; die Seite zeigt dann den normalen Link zur Website des Anbieters.
    baueBrokerKarte(t.id, t.partner ? t.link.replace(/^\/out\//, "").split("?")[0] : "", "weitere", BROKER_SRC.vergleich),
);
