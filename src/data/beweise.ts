import { depotAnzeige } from "@/data/anzeige/depot";
import { girokontoAnzeige } from "@/data/anzeige/girokonto";
import { kryptoAnzeige } from "@/data/anzeige/krypto";
import { screenerAnzeige } from "@/data/anzeige/screener";
import { steuerAnzeige } from "@/data/anzeige/steuer";

/**
 * Zahlen für die Beweisleiste der Danke-Seite (Vorbild SKAILE, Vault raw
 * 2026-09-26-doomscroll-web/bilder/skaile-danke-02). Nur Zahlen mit Quelle, keine Sterne:
 * Es gibt keine Bewertungen (BGH I ZR 143/23).
 */

/**
 * Follower von @finanz.muslim. Quelle: Vault `data/ig-history.csv`, Zeile vom 08.10.2026
 * (13.877, Instagram Graph API). Abgerundet, damit die Zahl auch morgen noch stimmt. Elias will
 * „über 14.000“ (Vault raw 2026-10-08-elias-funnel-instagram-zahl-und-bekannte-logos.md): umstellen,
 * sobald die Messung 14.000 zeigt.
 */
export const instagramFollower = "13.800";

/**
 * Follower auf Instagram und TikTok zusammen, abgerundet. Quelle: Instagram 16.671 (Vault
 * raw/2026-11-14-rk1-app-stories-rohdaten/ig-zielgruppe-14-11.json, konto.followers_count), TikTok 5.708
 * (Vault data/tiktok.json, Stand 15.11.2026). Elias RN6 (15.11.2026): „Über 22.000 folgen mir (Empfohlen)“,
 * Vault raw/2026-11-15-elias-rn6-01-entscheidungen-check-phase1.md Nr. 10.
 */
// RN17-15 (Elias 18.11.: „mit YouTube und mit Facebook kannst du irgendwie 27.000 draus machen … Oder 26.000“): mit YouTube und Facebook.
// VG24-02 (Elias 03.12.: „ich habe viel mehr als 26.000 Follower“): Stand 03.12.2026 gemessen, Instagram 20.903 (Server agentos-vps,
// content-analyse/data/ig-account-history.csv, Graph API), TikTok 6.143 (Vault data/tiktok.json, Display API), YouTube 998 (yt-account-history.csv),
// Facebook 2.832 (fb-account-history.csv), zusammen 30.876, auf volle Tausend abgerundet.
export const followerGesamt = "30.000";

/**
 * Alle Anbieter, die die Vergleiche zeigen, jedes Haus einmal (gleiche Domain, gleiches Haus).
 * Gezählt wird die Anzeige, nicht die Datendatei: Die Zahl stimmt mit dem überein, was der
 * Besucher im Vergleich findet, und wächst mit jedem Beleg. Ohne den Edelmetall-Vergleich: Der
 * vergleicht Produktformen (Barren, Sparplan, ETC), keine Anbieter.
 */
export const anbieterZahl = new Set(
  [...depotAnzeige, ...girokontoAnzeige, ...kryptoAnzeige, ...steuerAnzeige, ...screenerAnzeige].map((a) =>
    (("domain" in a && a.domain) || a.name).trim().toLowerCase(),
  ),
).size;

/** Die Vergleichsseiten, die es gibt, fürs Laufband „Vergleiche für“. */
export const vergleichsSeiten = [
  { name: "Depot", pfad: "/vergleich/depot" },
  { name: "Girokonto", pfad: "/vergleich/girokonto" },
  { name: "Krypto", pfad: "/vergleich/krypto" },
  { name: "Edelmetalle", pfad: "/vergleich/edelmetalle" },
  { name: "Steuersoftware", pfad: "/vergleich/steuersoftware" },
  { name: "Prüf-Apps", pfad: "/vergleich/screening-apps" },
];
