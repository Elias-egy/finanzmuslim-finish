/**
 * Belegte Halal-Sätze für die Beschreibungsblöcke unter den Depot-Vergleichen (DE und AT), SEO96, 01.12.2026.
 *
 * Auftrag: Elias VG19-04 (Vault raw/2026-12-01-elias-vg19-04-intern-durchgang-fakten-sterne-reiter-geld.md) zum Text unter dem Vergleich:
 * „Jetzt nur noch das mit Halal und so, ne? … Also wir dürfen es nicht nachmachen von Finanzfluss, aber relativ ähnliches Prinzip.“ und zum
 * deutschen Depot „Unten den Blog, das macht dann die SEO Session.“
 *
 * Regel: Halal nur mit Beleg, nie ein eigenes Urteil (~/.claude/CLAUDE.md §5). Jeder Satz hier steht neben seiner Quelle, alle aus
 * ~/hourani/positionen/ (Sheikh Ibrahim Hourani, ilmCast). Wer einen Satz ändert, prüft ihn gegen dieselbe Stelle.
 */

/* ~/hourani/positionen/bankkonten.md, Ep. 13, 00:10:23 und 00:12:36 („Das ist Riba und Haram.“). Wortgleich wie in GiroRatgeber.tsx. */
export const ZINS_RIBA = "Viele Broker zahlen Zinsen auf das Guthaben im Verrechnungskonto, und Zinsen sind Riba.";

/* ~/hourani/positionen/bankkonten.md, Ep. 13, 00:11:33: „dass du das Geld weggibst, erlaubt dir nicht, das Konto zu haben.“ */
export const ZINS_SPENDEN = "Die Zinsen am Ende zu spenden, reicht nicht. Das macht ein verzinstes Konto nicht erlaubt.";

/* ~/hourani/positionen/aktien.md, Ep. 18, 00:19:20 („diese Aktien darf man natürlich nur bei einer Firma kaufen, die einen
   Halal-Geschäftszweck hat“) und 00:19:56 (Beispielliste, ausdrücklich nicht abschließend: „Banken, Versicherungen, die Tabakindustrie,
   Erotikindustrie, sei es nicht Halal-Fleisch, Alkohol, Waffen und Rüstung“). Darum „zum Beispiel“. */
export const KAUF_GESCHAEFT =
  "Eine Aktie kaufst du nur von einer Firma, deren Geschäft erlaubt ist. Banken, Versicherungen, Alkohol, Tabak und Waffen fallen zum Beispiel weg.";

/* ~/hourani/positionen/aktien.md, Ep. 18, 00:59:08 (zweistufiges Prüfschema: erst Geschäftszweck, dann Finanzmanagement) und 01:23:57
   („die einen Halal-Geschäftszweck hat und Halal-Finanzmanagement hat, dann ist es inshallah halal“). */
export const KAUF_FINANZEN =
  "Danach zählt, wie die Firma mit Geld umgeht: etwa wie viele Schulden mit Zinsen sie hat. Erst wenn beides passt, ist die Aktie halal.";

/* ~/hourani/positionen/aktien.md, Ep. 18, 01:18:56: „Margin ist haram, dass der Broker dir so eine Art Zinsdarlehen gibt.“
   Ausnahme keine: „egal in welcher Art und Weise das vorkommen sollte, das Ding ist haram.“ */
export const KREDIT_MARGIN =
  "Manche Broker leihen dir Geld auf dein Depot, als Wertpapierkredit oder Margin. Das ist ein Darlehen mit Zinsen und damit haram.";

/* ~/hourani/positionen/aktien.md, Ep. 18, 01:15:04 („relativ einfach sind diese Dinge islamisch gesehen haram“, Futures, Optionen, Swaps,
   „In Einstimmigkeit“). Kein Satz, ob ein Broker dadurch schlechter wird (Regelbuch vergleiche-und-rangfolge, Nie 30.11.). */
export const DERIVATE = "Optionen, Futures und Swaps sind haram. Kauf sie nicht, auch wenn dein Broker sie anbietet.";
