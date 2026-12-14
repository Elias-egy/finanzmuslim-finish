import { Fragment } from "react";
import { Link } from "react-router-dom";
import { faqTeile } from "@/lib/faqText";

/** Antwort einer Vergleichs-FAQ: Text mit Links der Form `[Linktext](/pfad)` (SEO112, Prüfer B), sonst unverändert. */
export const FaqAntwort = ({ text }: { text: string }) => (
  <>
    {faqTeile(text).map((t, i) =>
      t.to ? (
        <Link key={i} to={t.to} className="font-medium text-primary underline underline-offset-2 hover:no-underline">
          {t.text}
        </Link>
      ) : (
        <Fragment key={i}>{t.text}</Fragment>
      ),
    )}
  </>
);
