/**
 * Titelbild einer Blogkarte (Startseite „Unsere besten Beiträge“ und /blog).
 *
 * Erste Fassung wie frontal.so/blog (Elias SEO47): dunkelblaue Fläche, Thema in Serifen. Seit VG23-09 (Elias 03.12.2026: „Ich will
 * nicht zwei verschiedene Stils auf Finanzmuslim sehen“; Hauptsitzung: die Base44-Vorlage der neuen SEO-Beiträge ist endgültig) im
 * Stil der neuen Blog-Vorlage: nachgebaut nach `Base44Titelbild` (fm-seo97-muster, Zweig seo99-muster,
 * src/components/blog/bestenlisteBase44.tsx Z. 253 bis 337), verkleinert für eine Karte: helles Blau als Grund, Punkte und feines
 * Gitter, in der Mitte das blaue Quadrat mit dem finanzmuslim-Zeichen und kleinen dunklen Eckmarken. Keine Wörter im Bild (wie dort);
 * das Thema steht als Rubrik-Pille unter dem Bild. Farben nur aus den Variablen (`--primary`, `--blog-dunkel`).
 */
const BlogKachel = ({ className = "" }: { className?: string }) => {
  const dunkel = "hsl(var(--blog-dunkel))";
  const punkte: [number, number][] = [];
  for (let r = 0; r < 4; r++) for (let c = 0; c < 6; c++) punkte.push([20 + c * 14, 150 + r * 12]);
  const kreise: [number, number][] = [
    [300, 40], [318, 28], [332, 62], [312, 84], [338, 100], [296, 118], [326, 140],
  ];
  return (
    <svg
      aria-hidden
      viewBox="0 0 360 202"
      preserveAspectRatio="xMidYMid slice"
      className={`block aspect-[16/9] w-full ${className}`}
      style={{ background: "hsl(var(--primary) / 0.2)" }}
    >
      <defs>
        <pattern id="bk-gitter" width="12" height="12" patternUnits="userSpaceOnUse">
          <path d="M12 0H0V12" fill="none" style={{ stroke: dunkel, opacity: 0.32 }} strokeWidth="0.6" />
        </pattern>
        <pattern id="bk-punkte" width="9" height="9" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="0.9" style={{ fill: dunkel, opacity: 0.55 }} />
        </pattern>
      </defs>
      <rect x="196" y="6" width="84" height="30" fill="url(#bk-gitter)" />
      <rect x="196" y="6" width="84" height="30" fill="none" style={{ stroke: dunkel, opacity: 0.4 }} strokeWidth="0.7" />
      <rect x="6" y="8" width="64" height="22" fill="url(#bk-punkte)" />
      <rect x="260" y="160" width="84" height="36" fill="url(#bk-gitter)" opacity="0.7" />
      {punkte.map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="1.3" style={{ fill: dunkel, opacity: 0.7 }} />
      ))}
      {kreise.map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="2" fill="none" style={{ stroke: dunkel, opacity: 0.6 }} strokeWidth="0.8" />
      ))}
      <path d="M262 160C284 168 306 182 326 200" fill="none" style={{ stroke: dunkel, opacity: 0.7 }} strokeWidth="0.9" strokeDasharray="3 3" />
      {/* Quadrat mit dem finanzmuslim-Zeichen (weißes F auf Blau, wie im Titelbild der Vorlage) */}
      <rect x="128" y="49" width="104" height="104" style={{ fill: "hsl(var(--primary))" }} />
      <g transform="translate(128 49) scale(0.2031)" style={{ fill: "#fff" }}>
        <path d="M185 138H341V188H239V233H321V283H239V374H185Z" />
      </g>
      {[
        [128, 49],
        [232, 49],
        [128, 153],
        [232, 153],
      ].map(([x, y]) => (
        <rect key={`${x}-${y}`} x={x - 3} y={y - 3} width="6" height="6" style={{ fill: dunkel }} />
      ))}
    </svg>
  );
};

export default BlogKachel;
