/**
 * Skripte erst laden, wenn Text und CSS da sind (LGB9, 31.12.2026), auf allen Vergleichen samt Österreich und Schweiz.
 *
 * Der Browser schreibt beim Vorab-Rendern je Paket einen Vorlade-Hinweis in den Kopf. Auf dem Girokonto-Vergleich waren das rund
 * 490 KB Skript, die sich am Handy die Leitung mit HTML, CSS und Schrift teilten: Das erste Bild kam nach gut 4 s, obwohl der Text
 * längst im HTML steht. Darum kommen Startpaket und Hinweise aus dem Kopf, und ein kleines Skript am Ende trägt sie ein. Ein Skript am
 * Seitenende läuft erst, wenn das CSS geladen ist, die Pakete starten also, während der Browser das erste Bild zeichnet.
 */

/**
 * Pakete, die nur eine Länderseite braucht. Besucher aus Österreich und der Schweiz kommen oft über die deutsche Adresse, `LandWeiche` stellt
 * sie erst um, wenn die App läuft. Damit ihre Seite dann nicht noch einmal auf die Leitung wartet, lädt der Browser sie bei denselben
 * Zeichen wie `erkenneLand` (src/lib/land.ts) gleich mit. Nur ein Vorladen: Über die Umstellung entscheidet weiter allein die App.
 */
const LAND_PAKETE = { at: /^(oesterreich|BeschreibungLand)-/, ch: /^(schweiz|BeschreibungLand)-/ };

const VERGLEICH = /^(?:\/(?:at|ch))?\/vergleich\//;

export const skripteNachCss = (html, pfad, pakete = []) => {
  if (!VERGLEICH.test(pfad)) return html;
  const start = html.match(/<script type="module"[^>]*src="(\/assets\/[^"]+\.js)"[^>]*><\/script>/);
  if (!start) throw new Error(`Startpaket nicht gefunden: ${pfad}`);
  const vorlade = [];
  const ohne = html.replace(start[0], "").replace(/<link rel="modulepreload"[^>]*href="(\/assets\/[^"]+\.js)"[^>]*>/g, (_, href) => {
    vorlade.push(href);
    return "";
  });
  const land = Object.fromEntries(
    Object.entries(LAND_PAKETE).map(([l, muster]) => [l, pakete.filter((p) => p.endsWith(".js") && muster.test(p)).map((p) => `/assets/${p}`)]),
  );
  const deutsch = !/^\/(at|ch)\//.test(pfad);
  const lader =
    `<script>(function(){var k=document.head,v=${JSON.stringify(vorlade)};` +
    (deutsch
      ? `try{var g=(navigator.languages[0]||"").toLowerCase(),z=Intl.DateTimeFormat().resolvedOptions().timeZone,m=${JSON.stringify(land)};` +
        `v=v.concat(g==="de-at"&&z==="Europe/Vienna"?m.at:(g==="de-ch"&&z==="Europe/Zurich")||(g==="de-li"&&z==="Europe/Vaduz")?m.ch:[])}catch(e){}`
      : "") +
    `v.forEach(function(h){var l=document.createElement("link");l.rel="modulepreload";l.crossOrigin="";l.href=h;k.appendChild(l)});` +
    `var s=document.createElement("script");s.type="module";s.crossOrigin="";s.src=${JSON.stringify(start[1])};k.appendChild(s)})()</script>`;
  const ende = ohne.lastIndexOf("</body>");
  return ohne.slice(0, ende) + lader + ohne.slice(ende);
};
