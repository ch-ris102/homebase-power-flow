// Baut dist/ und demo/ aus src/card.js und examples/haus-beispiel.svg
import { readFileSync, writeFileSync } from "node:fs";
const r = (p) => readFileSync(new URL(`../${p}`, import.meta.url), "utf8");
const w = (p, s) => writeFileSync(new URL(`../${p}`, import.meta.url), s);
const js = r("src/card.js").replace('"__DEFAULT_SVG__"', () => JSON.stringify(r("examples/haus-beispiel.svg")));
w("dist/homebase-power-flow.js", js);
w("demo/index.html", r("demo/template.html").replace("/*CARD*/", () => js.replaceAll("</script", "<\\/script")));
// Vorschau mit dem echten Haus
w("haus/vorschau.html", r("demo/template.html").replace("Platzhalterhaus mit erfundenen Testwerten.", "Testwerte, keine echten Messdaten.")
  .replace("/*CARD*/", () => js.replace(/const DEFAULT_SVG = .*;/, () => `const DEFAULT_SVG = ${JSON.stringify(r("haus/haus.svg"))};`).replaceAll("</script", "<\\/script")));
