/**
 * Ankertext der Startseite in den Brotkrumen (SEO117 Runde 2, Punkt 7). Semrush meldet „Start“ als nichtssagenden Ankertext (58 Links).
 * Sichtbar bleibt „Start“ wie vorher, der Linktext für Crawler und Screenreader lautet „finanzmuslim Startseite“.
 */
const StartAnker = () => (
  <>
    <span className="sr-only">finanzmuslim </span>
    Start
    <span className="sr-only">seite</span>
  </>
);

export default StartAnker;
