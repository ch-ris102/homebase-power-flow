// Baut dist/ (mit eingebauter Zeichnung haus/haus.svg) und die Vorschauseiten
import { readFileSync, writeFileSync } from "node:fs";
const r = (p) => readFileSync(new URL(`../${p}`, import.meta.url), "utf8");
const w = (p, s) => writeFileSync(new URL(`../${p}`, import.meta.url), s);
const card = (svg, ev) => r("src/card.js").replace('"__DEFAULT_SVG__"', () => JSON.stringify(r(svg))).replace('"__DEFAULT_SVG_EV__"', () => JSON.stringify(r(ev)));
const page = (js, note) => r("demo/template.html").replace("Platzhalterhaus mit erfundenen Testwerten.", note)
  .replace("/*CARD*/", () => js.replaceAll("</script", "<\\/script"));
const haus = card("haus/haus.svg", "haus/haus-ev.svg");
w("dist/homebase-power-flow.js", haus);
w("haus/vorschau.html", page(haus, "Testwerte, keine echten Messdaten."));
w("demo/index.html", page(card("examples/haus-beispiel.svg", "haus/haus-ev.svg"), "Beispielhaus mit erfundenen Testwerten."));
