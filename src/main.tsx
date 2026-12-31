import { startTransition } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import { nimmCodeAusAdresse } from "@/lib/vergleichAdresse";
import { pruefeVorabInhalt } from "@/lib/vorabInhalt";

// Vor der Messung: Der Code des großen Vergleichs gehört nicht in die Adresse, die PostHog sieht.
nimmCodeAusAdresse();

const wurzel = document.getElementById("root")!;
pruefeVorabInhalt(wurzel);

// Als Übergang: Lädt die Seite noch, wartet React, statt den vorgerenderten Inhalt durch den Platzhalter zu ersetzen (App.tsx,
// `RouteFallback`). Außerdem zeichnet React so in kleinen Stücken und lässt Tippen und Scrollen dazwischen zu.
startTransition(() => createRoot(wurzel).render(<App />));
