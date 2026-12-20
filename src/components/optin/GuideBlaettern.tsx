/**
 * Der Guide zum Blättern (GG2-04, Elias 20.12.2026: „das Buch als Animation … leicht geblättert“). Drei echte Seiten liegen als Stapel,
 * die Titelseite blättert einmal nach links weg und liegt danach hinten, die zweite Seite der Liste bleibt still vorn (GG2-05).
 * Nur CSS (`.guide-blatt` in index.css); wer weniger Bewegung eingestellt hat, sieht den ruhigen Stapel.
 * Reihenfolge: Titelseite, die Seite, auf die geblättert wird, eine dritte, von der nur die Kante zu sehen ist.
 */
const GuideBlaettern = ({ seiten, alt }: { seiten: [string, string, string]; alt: string }) => (
  <div role="img" aria-label={alt} className="guide-stapel relative mx-auto aspect-[720/1019] w-[184px] sm:w-[250px] lg:w-[330px]">
    {seiten.map((s, i) => (
      <img
        key={s}
        src={s}
        alt=""
        width={720}
        height={1019}
        draggable={false}
        {...(i === 0 ? { fetchPriority: "high" as const } : {})}
        className={`guide-blatt guide-blatt-${i + 1} absolute inset-0 h-full w-full rounded-md bg-white`}
      />
    ))}
  </div>
);

export default GuideBlaettern;
