import { useEffect, useRef, useState } from "react";

/**
 * Der Guide zum Blättern (GG2-04, Elias 20.12.2026: „das Buch als Animation … leicht geblättert“). Drei echte Seiten liegen als Stapel,
 * die Titelseite blättert einmal nach links weg und liegt danach hinten, die zweite Seite der Liste bleibt still vorn (GG2-05).
 * Nur CSS (`.guide-blatt` in index.css); wer weniger Bewegung eingestellt hat, sieht den ruhigen Stapel.
 * Reihenfolge: Titelseite, die Seite, auf die geblättert wird, eine dritte, von der nur die Kante zu sehen ist.
 * `erstWennSichtbar`: blättert erst, wenn der Guide im Bild ist (Startseite).
 */
type Props = { seiten: [string, string, string]; alt: string; erstWennSichtbar?: boolean };

const GuideBlaettern = ({ seiten, alt, erstWennSichtbar = false }: Props) => {
  const stapel = useRef<HTMLDivElement>(null);
  const [wartet, setWartet] = useState(erstWennSichtbar);

  useEffect(() => {
    const el = stapel.current;
    if (!wartet || !el || typeof IntersectionObserver === "undefined") return;
    const beobachter = new IntersectionObserver(([e]) => e.isIntersecting && setWartet(false), { threshold: 0.6 });
    beobachter.observe(el);
    return () => beobachter.disconnect();
  }, [wartet]);

  return (
    <div
      ref={stapel}
      role="img"
      aria-label={alt}
      className={`guide-stapel relative mx-auto aspect-[720/1019] w-[184px] sm:w-[250px] lg:w-[330px] ${wartet ? "guide-wartet" : ""}`}
    >
      {seiten.map((s, i) => (
        <img
          key={s}
          src={s}
          alt=""
          width={1320}
          height={1868}
          draggable={false}
          {...(erstWennSichtbar ? { loading: "lazy" as const } : i === 0 ? { fetchPriority: "high" as const } : {})}
          className={`guide-blatt guide-blatt-${i + 1} absolute inset-0 h-full w-full rounded-md bg-white`}
        />
      ))}
    </div>
  );
};

export default GuideBlaettern;
