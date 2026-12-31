// Baut dist/ und demo/ aus src/card.js und examples/haus-beispiel.svg
import { readFileSync, writeFileSync } from "node:fs";
const r = (p) => readFileSync(new URL(`../${p}`, import.meta.url), "utf8");
const w = (p, s) => writeFileSync(new URL(`../${p}`, import.meta.url), s);
const js = r("src/card.js").replace('"__DEFAULT_SVG__"', () => JSON.stringify(r("examples/haus-beispiel.svg")));
w("dist/homebase-power-flow.js", js);
w("demo/index.html", r("demo/template.html").replace("/*CARD*/", () => js.replaceAll("</script", "<\\/script")));
