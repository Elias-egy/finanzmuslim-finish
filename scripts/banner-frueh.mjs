/**
 * Der vorgerenderte Cookie-Banner, bevor die App läuft (LGB9, 31.12.2026).
 *
 * Der Banner steht im HTML jeder Seite. Bis die App ihn übernimmt, war er tot: Wer schon gewählt hatte, sah ihn trotzdem, und ein Tipp
 * auf einen Knopf ging verloren. Dieses Skript steht direkt hinter dem Banner: Es blendet ihn aus, wenn eine Wahl gespeichert ist, und
 * merkt sich einen frühen Tipp. Die Wahl trägt allein `Einwilligung.tsx` ein, sobald sie läuft; vorher wird nichts gespeichert oder
 * gemessen. Ob die gespeicherte Wahl noch gilt (Fassung), prüft ebenfalls erst die App und zeigt den Banner sonst wieder.
 */
export const BANNER_FRUEH =
  `(function(){var b=document.currentScript.previousElementSibling;if(!b)return;` +
  `try{if(localStorage.getItem("fm-einwilligung")){b.style.display="none";return}}catch(e){}` +
  `b.addEventListener("click",function(e){var k=e.target.closest("button");if(!k)return;window.fmBannerTipp=k.textContent.trim();b.style.display="none"})})()`;
