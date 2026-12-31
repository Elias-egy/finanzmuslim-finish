import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import { nimmCodeAusAdresse } from "@/lib/vergleichAdresse";

// Vor der Messung: Der Code des großen Vergleichs gehört nicht in die Adresse, die PostHog sieht.
nimmCodeAusAdresse();

createRoot(document.getElementById("root")!).render(
  <App />,
);
