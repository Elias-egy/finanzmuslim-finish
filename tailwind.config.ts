import type { Config } from "tailwindcss";
import tailwindcssAnimate from "tailwindcss-animate";
import plugin from "tailwindcss/plugin";

export default {
  darkMode: ["class"],
  content: ["./pages/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "1.5rem",
      screens: {
        "2xl": "1600px",
      },
    },
    extend: {
      // Eine Schrift (VG23-09, Elias 03.12.2026: „Es muss alles einheitlich sein, die Schriftarten“): die kleinen Etiketten im
      // Blog (Thema, Datum, Brotkrumen, aus dem frontal-Muster) standen in Maschinenschrift (`font-mono`). `font-mono` ergibt jetzt
      // Figtree wie die Wortmarke; so muss keine Beitragsdatei angefasst werden. `font-sans` (Tailwind-Standard: Systemschrift)
      // ergibt ebenfalls Figtree.
      fontFamily: {
        sans: ["Figtree", "system-ui", "-apple-system", "Segoe UI", "sans-serif"],
        mono: ["Figtree", "system-ui", "-apple-system", "Segoe UI", "sans-serif"],
      },
      // Blau als Schrift folgt --primary-text (im dunklen Modus aufgehellt); Hintergründe und Ränder bleiben --primary.
      textColor: {
        primary: {
          DEFAULT: "hsl(var(--primary-text))",
          foreground: "hsl(var(--primary-foreground))",
          hover: "hsl(var(--primary-text-hover))",
        },
        // Gold als Schrift ist auf hellem Grund zu blass: `text-akzent` nimmt --akzent-text (hell Marineblau, dunkel Gold).
        akzent: {
          DEFAULT: "hsl(var(--akzent-text))",
          foreground: "hsl(var(--akzent-foreground))",
        },
      },
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
          hover: "hsl(var(--primary-hover))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        nav: {
          DEFAULT: "hsl(var(--nav))",
          foreground: "hsl(var(--nav-foreground))",
        },
        surface: "hsl(var(--surface))",
        hero: "hsl(var(--hero))",
        success: {
          DEFAULT: "hsl(var(--success))",
          foreground: "hsl(var(--success-foreground))",
        },
        // VG23-02: Gold statt Lila. `violet` bleibt als Name für Altbestand und zeigt auf dasselbe Gold.
        akzent: {
          DEFAULT: "hsl(var(--akzent))",
          hover: "hsl(var(--akzent-hover))",
          foreground: "hsl(var(--akzent-foreground))",
          soft: "hsl(var(--akzent-soft))",
        },
        violet: {
          DEFAULT: "hsl(var(--akzent))",
          foreground: "hsl(var(--akzent-foreground))",
          soft: "hsl(var(--akzent-soft))",
        },
        warning: {
          DEFAULT: "hsl(var(--warning))",
          foreground: "hsl(var(--warning-foreground))",
        },
        gain: {
          DEFAULT: "hsl(var(--gain))",
          soft: "hsl(var(--gain-soft))",
        },
        loss: {
          DEFAULT: "hsl(var(--loss))",
          soft: "hsl(var(--loss-soft))",
        },
        spark: {
          DEFAULT: "hsl(var(--spark))",
          hover: "hsl(var(--spark-hover))",
          soft: "hsl(var(--spark-soft))",
          foreground: "hsl(var(--spark-foreground))",
        },
        asset: {
          sukuk: "hsl(var(--asset-sukuk))",
          gold: "hsl(var(--asset-gold))",
          silber: "hsl(var(--asset-silber))",
        },
        sidebar: {
          DEFAULT: "hsl(var(--sidebar-background))",
          foreground: "hsl(var(--sidebar-foreground))",
          primary: "hsl(var(--sidebar-primary))",
          "primary-foreground": "hsl(var(--sidebar-primary-foreground))",
          accent: "hsl(var(--sidebar-accent))",
          "accent-foreground": "hsl(var(--sidebar-accent-foreground))",
          border: "hsl(var(--sidebar-border))",
          ring: "hsl(var(--sidebar-ring))",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "var(--radius)",
        sm: "calc(var(--radius) - 2px)",
      },
      keyframes: {
        "accordion-down": {
          from: {
            height: "0",
          },
          to: {
            height: "var(--radix-accordion-content-height)",
          },
        },
        "accordion-up": {
          from: {
            height: "var(--radix-accordion-content-height)",
          },
          to: {
            height: "0",
          },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [
    tailwindcssAnimate,
    /* Handy nach Hoehe: "kurz" ist Safari mit Leisten und kleine Android (Startseite, 14.10.2026).
       Als Variante, nicht als screen: ein raw-screen schaltet in Tailwind 3.4 alle min-[...]-Klassen
       ab, dann fehlt am Laptop die Navigation. */
    plugin(({ addVariant }) => {
      addVariant("kurz", "@media (max-width: 767px) and (max-height: 700px)");
    }),
  ],
} satisfies Config;
