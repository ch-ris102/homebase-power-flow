/* homebase-power-flow – Home-Assistant-Karte: Haus mit PV-Teilanlagen, Speicher und Netz */
const VERSION = "0.7.0";
const DEFAULT_SVG = "__DEFAULT_SVG__";
const NS = "http://www.w3.org/2000/svg";

const CSS = `
:host{--hpf-pv:#f2b632;--hpf-good:#35b37a;--hpf-warn:#ee8434;--hpf-low:#e0453c;--hpf-home:#4a9fe0;
 --hpf-panel-off:#1b2c4d;--hpf-panel-on:#58b4f5;
 --wall-w:#c9cdd3;--wall-s:#e6e8eb;--roof:#717a86;--roof-edge:#565e69;--window:#8fa9bf;
 --grass:#a9c19a;--earth-w:#7b6a5a;--earth-s:#8f7d6b;--cellar:#cfd3d8;--cellar-floor:#b4b9c0;--cellar-east:#bcc1c8;--frame:#9ba1a9;--pole:#6b7280;--rail:#aeb4bc;
 --pill:rgba(255,255,255,.93);--pill-text:#1c2430;--pill-sub:#4d5866}
:host(.dark){--hpf-panel-off:#2a4478;--wall-w:#98a1ab;--wall-s:#b4bcc5;--roof:#565d67;--roof-edge:#6a727c;--window:#2c3642;
 --grass:#587a5c;--earth-w:#57493d;--earth-s:#6a5a4c;--cellar:#79828d;--cellar-floor:#606974;--cellar-east:#6a737e;--frame:#929ba6;--pole:#a9b1bb;--rail:#8f98a3;
 --pill:rgba(20,25,32,.9);--pill-text:#f2f4f7;--pill-sub:#b4bdc9}
ha-card{display:block;overflow:hidden;padding:14px 10px 8px;box-sizing:border-box}
header{display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;padding:0 2px 6px;gap:8px}
.pv{display:flex;flex-direction:column;gap:5px}
.pv .cap{text-align:left;padding-left:4px}
.badge.total{min-height:65px;font-size:1.45rem;gap:7px;cursor:default}
.badge.total svg{width:23px;height:23px}
.badge.total .bv{flex:1;text-align:right}
.sub{flex-basis:100%;font-size:.85rem;color:var(--secondary-text-color,#5b6572)}
.sub:empty{display:none}
.day:not([hidden]){display:flex;flex-direction:column;gap:5px;margin-left:auto}
.cap{font-size:.85rem;color:var(--secondary-text-color,#5b6572);text-align:right;padding-right:4px}
.badge{display:flex;align-items:center;gap:5px;min-height:30px;padding:3px 8px 3px 6px;box-sizing:border-box;border:1.5px solid var(--c);border-radius:9px;
 background:var(--pill);color:var(--pill-text);font:inherit;font-size:.78rem;line-height:1.1;cursor:pointer;text-align:left}
.badge:focus-visible{outline:2px solid var(--c);outline-offset:2px}
.badge svg{width:15px;height:15px;flex:none;fill:var(--c)}
.badge .bn{flex:1;color:var(--pill-sub);white-space:nowrap}
.badge .bv{font-weight:600;white-space:nowrap;font-variant-numeric:tabular-nums}
.err{padding:8px 6px;color:var(--error-color,#c62828);font-size:.85rem}
svg{display:block;width:100%;height:auto}
.grass{fill:var(--grass)}.earth-w{fill:var(--earth-w)}.earth-s{fill:var(--earth-s)}
.cellar-frame{fill:var(--frame)}.cellar-back{fill:var(--cellar)}.cellar-floor{fill:var(--cellar-floor)}.cellar-east{fill:var(--cellar-east)}
.wall-w{fill:var(--wall-w)}.wall-s{fill:var(--wall-s)}.roof{fill:var(--roof)}.roof-edge{fill:var(--roof-edge)}.window{fill:var(--window)}
.slab{fill:var(--frame)}.rail{fill:var(--rail)}
.battery .side-s{fill:#3c4652}.battery .side-w{fill:#2a323c}.battery .side-t{fill:#566270}
.inverter .side-s{fill:#f4f5f7}.inverter .side-w{fill:#c5cad1}.inverter .side-t{fill:#fff}
:host(.dark) .battery .side-s{fill:#46515e}:host(.dark) .battery .side-w{fill:#343d48}:host(.dark) .battery .side-t{fill:#6b7887}
.pole path{fill:none;stroke:var(--pole);stroke-width:4;stroke-linecap:round}
.panel{--lvl:0}
.module{fill:color-mix(in oklab,var(--hpf-panel-on) calc(var(--lvl)*100%),var(--hpf-panel-off));stroke:rgba(255,255,255,.28);stroke-width:.8;transition:fill 1s}
.anchor{fill:none}
.flow{fill:none;stroke:none}
.line,.halo,.core{fill:none;stroke:var(--c);stroke-linejoin:round;stroke-linecap:round;transition:opacity .8s,stroke .4s}
.line{stroke-width:2;opacity:.12}.halo{stroke-width:9;opacity:0}.core{stroke-width:3;opacity:0}
.on .line{opacity:.5}.on .halo{opacity:calc(.12 + .2*var(--i))}.on .core{opacity:calc(.6 + .4*var(--i))}
.still .halo,.still .core{opacity:0}.still.on .line{opacity:.9}
.akku{cursor:pointer;outline:none}
.seg{fill:var(--soc-c,var(--hpf-good));fill-opacity:0;transition:fill-opacity .8s,fill .4s}
.seg.puls{animation:hpf-puls 2.4s ease-in-out infinite}
@keyframes hpf-puls{50%{opacity:.35}}
@media (prefers-reduced-motion:reduce){.seg.puls{animation:none}}
#soc-text{text-anchor:middle;font:700 29px var(--paper-font-body1_-_font-family,Roboto,system-ui,sans-serif);fill:var(--pill-text);font-variant-numeric:tabular-nums}
.akku:focus-visible .akku-rand{stroke:var(--hpf-home);stroke-width:4}
.pill{cursor:pointer;outline:none}
.pill rect{fill:var(--pill);stroke:var(--c,transparent);stroke-width:1.6}
.pill:focus-visible rect{stroke-width:4}
.pill text{text-anchor:middle;font-family:var(--paper-font-body1_-_font-family,Roboto,system-ui,sans-serif)}
.pill .n{font-size:17px;fill:var(--pill-sub)}
.pill .v{font-size:21px;font-weight:600;fill:var(--pill-text);font-variant-numeric:tabular-nums}
`;

const BAD = new Set(["unavailable", "unknown", "none", ""]);

/** Leistung in Watt oder null. Rechnet kW/MW anhand der Einheit um. */
export function readPower(hass, id) {
  const st = id && hass?.states?.[id];
  if (!st || st.state == null || BAD.has(String(st.state).toLowerCase())) return null;
  const n = Number(st.state);
  if (!Number.isFinite(n)) return null;
  const u = st.attributes?.unit_of_measurement;
  return u === "kW" ? n * 1000 : u === "MW" ? n * 1e6 : n;
}
/** Energie in kWh oder null */
export function readEnergy(hass, id) {
  const v = readPower(hass, id), u = hass?.states?.[id]?.attributes?.unit_of_measurement;
  return v === null ? null : u === "Wh" ? v / 1000 : u === "MWh" ? v * 1000 : v;
}
const list = (v) => (v == null ? [] : Array.isArray(v) ? v : [v]);

/** Summe; complete=false, sobald ein Wert fehlt. value=null, wenn alle fehlen. */
export function sum(values) {
  const ok = values.filter((v) => v !== null);
  return { value: ok.length ? ok.reduce((a, b) => a + b, 0) : null, complete: ok.length === values.length };
}
/** Vorzeichenbehaftete Leistung: positiv = Laden bzw. Einspeisung. */
export function signed(hass, cfg, plus, minus) {
  if (!cfg) return null;
  if (cfg[plus] || cfg[minus]) {
    const a = cfg[plus] ? readPower(hass, cfg[plus]) : 0;
    const b = cfg[minus] ? readPower(hass, cfg[minus]) : 0;
    return a === null || b === null ? null : Math.abs(a) - Math.abs(b);
  }
  const v = readPower(hass, cfg.power);
  return v === null ? null : cfg.positive === minus ? -v : v;
}

/** Feste Plätze am Haus: Schlüssel in der Konfiguration -> Standardname */
export const SLOTS = { roof1: "Dach 1", roof2: "Dach 2", south: "Südseite", west: "Westseite", balcony: "Balkon" };
/** Tages-Badges rechts oben: Schlüssel -> Text, Farbe, Symbol (24 x 24) */
const DAY = {
  home_energy: ["Verbrauch", "var(--hpf-home)", "M12 3 2.5 11.5H5V20h5v-6h4v6h5v-8.5h2.5z"],
  import_energy: ["Netzbezug", "var(--hpf-warn)", "M10.5 3h3v9H18l-6 6-6-6h4.5zM4 19.5h16V22H4z"],
  export_energy: ["Einspeisung", "var(--hpf-good)", "M10.5 18h3V9H18l-6-6-6 6h4.5zM4 19.5h16V22H4z"],
};
const ICON_SUN = "M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zM11 1h2v4h-2zM11 19h2v4h-2zM1 11h4v2H1zM19 11h4v2h-4zM3.5 4.9l1.4-1.4 2.8 2.8-1.4 1.4zM16.3 17.7l1.4-1.4 2.8 2.8-1.4 1.4zM3.5 19.1l2.8-2.8 1.4 1.4-2.8 2.8zM16.3 6.3l2.8-2.8 1.4 1.4-2.8 2.8z";
const ICON_YIELD = "M4 13h4v8H4zM10 8h4v13h-4zM16 3h4v18h-4z";
const svgIcon = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
/** Bedeutung eines positiven Werts, falls nicht angegeben */
const POSITIVE = { battery: "discharge", grid: "import" };
const has = (o, keys) => !!o && keys.some((k) => list(o[k]).length > 0 && o[k] !== "");

/** Sensoren aus Text, Liste oder { entity, entity_2, … } */
export const entities = (v) => (v && typeof v === "object" && !Array.isArray(v)
  ? ["entity", "entity_2", "entity_3", "entity_4"].flatMap((k) => list(v[k])) : list(v)).filter(Boolean);

/** Bringt die Konfiguration in eine einheitliche Form. Noch leere Abschnitte werden ausgelassen. */
export function normalize(c) {
  if (!c || typeof c !== "object") throw new Error("Konfiguration fehlt");
  const out = { ...c, title: c.title || "PV gesamt", threshold: c.threshold ?? 20 };
  if (c.pv !== undefined) {
    if (!Array.isArray(c.pv)) throw new Error("„pv“ muss eine Liste sein");
    c.pv.forEach((s, i) => { if (!s?.slot || !s?.entity) throw new Error(`pv[${i}]: „slot“ und „entity“ sind Pflicht`); });
    out.pv = c.pv;
  } else {
    out.pv = Object.keys(SLOTS).filter((k) => c[k]?.entity).map((k) => ({ ...c[k], slot: k, name: c[k].name || SLOTS[k] }));
  }
  for (const [k, plus, minus] of [["battery", "charge", "discharge"], ["grid", "export", "import"]]) {
    out[k] = has(c[k], ["power", plus, minus, "soc"]) ? { ...c[k], positive: c[k].positive || POSITIVE[k] } : null;
    if (out[k] && ![plus, minus].includes(out[k].positive)) throw new Error(`${k}: „positive“ muss „${plus}“ oder „${minus}“ sein`);
  }
  const home = entities(c.home);
  out.home = home.length ? { name: c.home.name || "Haus", entity: home } : null;
  out.day = Object.keys(DAY).filter((k) => typeof c.today?.[k] === "string" && c.today[k]).map((k) => [k, c.today[k]]);
  out.energy_today = entities(c.energy_today);
  return out;
}

const entity = (name) => ({ name, selector: { entity: { filter: { domain: "sensor" } } } });
const choice = (options) => ({ name: "positive", selector: { select: { mode: "dropdown", options: options.map(([value, label]) => ({ value, label })) } } });
const watt = (name, max) => ({ name, selector: { number: { min: 0, max, step: 1, mode: "box", unit_of_measurement: "W" } } });
const percent = (name) => ({ name, selector: { number: { min: 0, max: 100, step: 1, mode: "box", unit_of_measurement: "%" } } });
const section = (name, title, icon, schema) => ({ type: "expandable", name, title, icon, schema });

/** Formular für den visuellen Editor von Home Assistant */
export function configForm() {
  const labels = {
    title: "Überschrift", entity_2: "Sensor 2 (optional)", entity_3: "Sensor 3 (optional)", entity_4: "Sensor 4 (optional)", house_svg: "Andere Hauszeichnung (Pfad)", threshold: "Ruheschwelle",
    home_energy: "Heute im Haus verbraucht", import_energy: "Heute vom Netz bezogen", export_energy: "Heute ins Netz eingespeist",
    entity: "Sensor", name: "Beschriftung", max: "Leistung bei voller Helligkeit", power: "Leistung", soc: "Ladestand (%)", low: "Orange unter", critical: "Rot unter",
    positive: "Positiver Wert bedeutet", charge: "Getrennter Sensor: Laden", discharge: "Getrennter Sensor: Entladen",
    import: "Getrennter Sensor: Netzbezug", export: "Getrennter Sensor: Einspeisung",
  };
  const helpers = {
    entity_2: "Mehrere Sensoren werden summiert.",
    house_svg: "Leer lassen für die eingebaute Hauszeichnung.",
    home_energy: "Energiesensoren (kWh), die täglich auf 0 zurückgesetzt werden.",
    threshold: "Darunter stehen die Linien still. Standard: 20 W.",
    max: "Standard: 2000 W.",
    low: "Standard: 30 %.",
    critical: "Standard: 15 %.",
    charge: "Nur ausfüllen, wenn es keinen gemeinsamen Leistungssensor gibt.",
    import: "Nur ausfüllen, wenn es keinen gemeinsamen Leistungssensor gibt.",
  };
  return {
    schema: [
      ...Object.entries(SLOTS).map(([k, t]) => section(k, `PV ${t}`, "mdi:solar-panel", [entity("entity"), { name: "name", selector: { text: {} } }, watt("max", 50000)])),
      section("energy_today", "PV-Ertrag heute", "mdi:counter", ["entity", "entity_2", "entity_3", "entity_4"].map(entity)),
      section("today", "Tageswerte rechts oben", "mdi:calendar-today", Object.keys(DAY).map(entity)),
      section("battery", "Speicher", "mdi:home-battery", [entity("power"), choice([["discharge", "Entladen (Laden ist negativ)"], ["charge", "Laden (Entladen ist negativ)"]]), entity("soc"), percent("low"), percent("critical"), entity("charge"), entity("discharge")]),
      section("grid", "Netz", "mdi:transmission-tower", [entity("power"), choice([["import", "Netzbezug (Einspeisung ist negativ)"], ["export", "Einspeisung (Netzbezug ist negativ)"]]), entity("import"), entity("export")]),
      section("home", "Hausverbrauch", "mdi:home-lightning-bolt", [entity("entity"), entity("entity_2"), entity("entity_3"), { name: "name", selector: { text: {} } }]),
      { name: "house_svg", selector: { text: {} } },
      { name: "title", selector: { text: {} } },
      watt("threshold", 1000),
    ],
    computeLabel: (s) => labels[s.name],
    computeHelper: (s) => helpers[s.name],
    assertConfig: (c) => {
      if (c.pv !== undefined) throw new Error("Die Schreibweise mit „pv:“ lässt sich nur als YAML bearbeiten.");
      if (typeof c.energy_today === "string" || Array.isArray(c.energy_today) || Array.isArray(c.home?.entity))
        throw new Error("Listen bei „energy_today“ und „home.entity“ lassen sich nur als YAML bearbeiten.");
    },
  };
}

/** Füllung (0 bis 1) der n Segmente für einen Ladestand in % */
export const segments = (soc, n = 5) => Array.from({ length: n }, (_, i) => Math.min(1, Math.max(0, (soc / 100) * n - i)));
/** Farbe nach Ladestand; Grenzen in % */
export const socLevel = (soc, low, critical) => (soc < critical ? "low" : soc < low ? "warn" : "good");

const Base = globalThis.HTMLElement ?? class {};
class HomebasePowerFlow extends Base {
  static getStubConfig() {
    return { battery: { positive: POSITIVE.battery }, grid: { positive: POSITIVE.grid } };
  }
  static getConfigForm() { return configForm(); }
  setConfig(config) {
    this._cfg = normalize(config);
    this._built = false;
    this._last = null;
    if (!this.shadowRoot) this.attachShadow({ mode: "open" });
    this._load();
  }
  set hass(h) {
    this._hass = h;
    this._update();
  }
  getCardSize() { return 8; }
  getGridOptions() { return { columns: 12, min_columns: 6 }; }
  connectedCallback() {
    this._mq ??= matchMedia("(prefers-reduced-motion: reduce)");
    this._mqCb ??= () => { this._last = null; this._update(); };
    this._mq.addEventListener("change", this._mqCb);
    this._last = null;
    this._update();
  }
  disconnectedCallback() { this._mq?.removeEventListener("change", this._mqCb); }

  async _load() {
    const cfg = this._cfg;
    let text = DEFAULT_SVG, error = "";
    if (cfg.house_svg) {
      try {
        const r = await fetch(cfg.house_svg);
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        text = await r.text();
      } catch (e) { error = `Hauszeichnung ${cfg.house_svg} nicht ladbar (${e.message}), eingebaute Zeichnung wird gezeigt.`; }
    }
    if (cfg !== this._cfg) return;
    let svg = this._parse(text);
    if (!svg) { error = "Hauszeichnung ist kein gültiges SVG, eingebaute Zeichnung wird gezeigt."; svg = this._parse(DEFAULT_SVG); }
    this._build(svg, error);
  }
  _parse(text) {
    const doc = new DOMParser().parseFromString(text, "image/svg+xml");
    const svg = doc.documentElement;
    if (doc.querySelector("parsererror") || svg.localName !== "svg") return null;
    svg.querySelectorAll("script,foreignObject").forEach((e) => e.remove());
    for (const el of [svg, ...svg.querySelectorAll("*")])
      for (const a of [...el.attributes])
        if (/^on/i.test(a.name) || /^\s*javascript:/i.test(a.value)) el.removeAttribute(a.name);
    return document.importNode(svg, true);
  }
  _build(svg, error) {
    const root = this.shadowRoot;
    root.innerHTML = `<style>${CSS}</style><ha-card><header><div class="pv"><div class="cap title"></div><div class="badge total" style="--c:var(--hpf-pv)">${svgIcon(ICON_SUN)}<span class="bv">–</span></div></div><div class="day" hidden><div class="cap">Heute in kWh</div></div><div class="sub"></div></header><div class="err" hidden></div></ha-card>`;
    root.querySelector(".title").textContent = this._cfg.title;
    const err = root.querySelector(".err"), day = root.querySelector(".day");
    day.hidden = !this._cfg.day.length;
    const badge = (parent, id, text, color, icon) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "badge";
      b.style.setProperty("--c", color);
      b.innerHTML = `${svgIcon(icon)}<span class="bn">${text}</span><span class="bv">–</span>`;
      b.addEventListener("click", () => this._moreInfo(id));
      parent.append(b);
      return b.querySelector(".bv");
    };
    this._badges = this._cfg.day.map(([key, id]) => [id, badge(day, id, ...DAY[key])]);
    const yields = this._cfg.energy_today;
    this._yield = yields.length ? badge(root.querySelector(".pv"), yields[0], "Heute", "var(--hpf-pv)", ICON_YIELD) : null;
    this._flows = {}; this._pills = {}; this._panels = {};
    const c = this._cfg, missing = [];
    svg.setAttribute("role", "group");
    svg.setAttribute("aria-label", "Energiefluss im Haus");
    root.querySelector("ha-card").append(svg);
    const add = (slot, color, entity, name) => {
      const path = svg.querySelector(`#flow-${CSS_escape(slot)}`), anchor = svg.querySelector(`#label-${CSS_escape(slot)}`);
      if (path) this._flows[slot] = this._makeFlow(path, color);
      if (anchor) this._pills[slot] = this._makePill(anchor, name, entity);
      else missing.push(`label-${slot}`);
    };
    for (const s of c.pv) {
      add(s.slot, "var(--hpf-pv)", s.entity, s.name ?? s.slot);
      this._panels[s.slot] = svg.querySelector(`#panel-${CSS_escape(s.slot)}`);
    }
    this._akku = c.battery?.soc && svg.querySelector("#soc-text") ? svg.querySelector("#soc") : null;
    if (this._akku) this._clickable(this._akku, c.battery.soc);
    if (c.battery) add("battery", "var(--hpf-good)", c.battery.power ?? c.battery.charge ?? c.battery.discharge, "Speicher");
    if (c.grid) add("grid", "var(--hpf-good)", c.grid.power ?? c.grid.export ?? c.grid.import, "Netz");
    if (c.home) add("home", "var(--hpf-home)", list(c.home.entity)[0], c.home.name ?? "Haus");
    if (!c.pv.length) error = `${error} Noch keine PV-Sensoren ausgewählt.`.trim();
    if (missing.length) error = `${error} In der Hauszeichnung fehlt: ${missing.join(", ")}`.trim();
    err.hidden = !error;
    err.textContent = error;
    this._built = true;
    this._last = null;
    this._update();
  }
  _makeFlow(path, color) {
    const g = document.createElementNS(NS, "g");
    g.style.setProperty("--c", color);
    for (const cls of this._cfg.lite ? ["line", "core"] : ["line", "halo", "core"]) {
      const p = document.createElementNS(NS, "path");
      p.setAttribute("d", path.getAttribute("d"));
      p.setAttribute("class", cls);
      if (cls !== "line") p.style.strokeDasharray = cls === "halo" ? "20 90" : "14 96";
      g.append(p);
    }
    path.after(g);
    return { g, dir: 0, anims: null };
  }
  _makePill(anchor, name, entity) {
    const g = document.createElementNS(NS, "g");
    g.setAttribute("class", "pill");
    g.setAttribute("transform", `translate(${anchor.getAttribute("cx")} ${anchor.getAttribute("cy")})`);
    g.innerHTML = `<rect x="-46" y="-25" width="92" height="50" rx="9"/><text class="n" y="-6"></text><text class="v" y="16"></text>`;
    this._clickable(g, entity);
    anchor.after(g);
    return { g, name, rect: g.querySelector("rect"), n: g.querySelector(".n"), v: g.querySelector(".v") };
  }
  _clickable(g, entity) {
    g.setAttribute("role", "button");
    g.setAttribute("tabindex", "0");
    const open = () => this._moreInfo(entity);
    g.addEventListener("click", open);
    g.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); } });
  }
  _setSoc(soc, watt) {
    const c = this._cfg.battery, a = this._akku, on = watt !== null && Math.abs(watt) >= this._cfg.threshold;
    const text = soc === null ? "–" : `${Math.round(soc)} %`;
    a.querySelector("#soc-text").textContent = text;
    a.setAttribute("aria-label", `Ladestand: ${text}`);
    a.style.setProperty("--soc-c", `var(--hpf-${socLevel(soc ?? 100, c.low ?? 30, c.critical ?? 15)})`);
    a.classList.toggle("entladen", on && watt < 0);
    const fill = segments(soc ?? 0), last = Math.max(0, fill.filter((v) => v > 0).length - 1);
    fill.forEach((v, i) => {
      const s = a.querySelector(`#soc-${i + 1}`);
      if (!s) return;
      s.style.fillOpacity = v > 0 ? 0.3 + 0.7 * v : 0;
      s.classList.toggle("puls", on && watt > 0 && i === last && !this._cfg.lite);
    });
  }
  _moreInfo(entityId) {
    if (entityId) this.dispatchEvent(new CustomEvent("hass-more-info", { bubbles: true, composed: true, detail: { entityId } }));
  }
  _num(v) {
    const opt = { minimumFractionDigits: 1, maximumFractionDigits: 1 };
    return v === null ? "–" : v.toLocaleString(this._hass?.locale?.language ?? "de-AT", opt);
  }
  _setPill(slot, name, value, color) {
    const p = this._pills[slot];
    if (!p) return;
    p.n.textContent = name;
    p.v.textContent = value;
    p.g.setAttribute("aria-label", `${name}: ${value}`);
    p.g.style.setProperty("--c", color ?? "transparent");
    const w = Math.max(84, name.length * 8.8 + 18, value.length * 11.6 + 18);
    p.rect.setAttribute("width", w);
    p.rect.setAttribute("x", -w / 2);
  }
  _setFlow(slot, watt, color) {
    const f = this._flows[slot];
    if (!f) return;
    const on = watt !== null && Math.abs(watt) >= this._cfg.threshold;
    const i = on ? Math.min(1, Math.abs(watt) / 5000) : 0;
    const still = this._mq?.matches ?? false;
    f.g.setAttribute("class", `${on ? "on" : ""} ${still ? "still" : ""}`);
    f.g.style.setProperty("--i", i.toFixed(2));
    if (color) f.g.style.setProperty("--c", color);
    if (!on || still) { f.anims?.forEach((a) => a.cancel()); f.anims = null; f.dir = 0; return; }
    const dir = Math.sign(watt);
    if (!f.anims) {
      f.anims = [...f.g.querySelectorAll(".halo,.core")].map((p, k) =>
        p.animate([{ strokeDashoffset: k ? -3 : 0 }, { strokeDashoffset: (k ? -3 : 0) - 110 }], { duration: 3200, iterations: Infinity, easing: this._cfg.lite ? "steps(32)" : "linear" }));
    }
    if (dir !== f.dir) f.anims.forEach((a) => a.effect.updateTiming({ direction: dir > 0 ? "normal" : "reverse" }));
    f.dir = dir;
    f.anims.forEach((a) => a.updatePlaybackRate(0.8 + 1.2 * i));
  }
  _fmt(w) {
    if (w === null) return "–";
    const a = Math.abs(w), loc = this._hass?.locale?.language ?? "de-AT";
    return a < 1000 ? `${Math.round(a)} W` : `${(a / 1000).toLocaleString(loc, { minimumFractionDigits: 1, maximumFractionDigits: a < 9950 ? 2 : 1 })} kW`;
  }
  _update() {
    if (!this._built || !this._hass || !this.isConnected) return;
    const h = this._hass, c = this._cfg, t = c.threshold;
    this.classList.toggle("dark", !!h.themes?.darkMode);
    const ids = [...c.pv.map((s) => s.entity), ...Object.values(c.battery ?? {}), ...Object.values(c.grid ?? {}), ...list(c.home?.entity), ...c.energy_today, ...c.day.map(([, id]) => id)];
    const key = ids.map((i) => h.states[i]?.state).join("|") + (h.locale?.language ?? "");
    if (key === this._last) return;
    this._last = key;

    const pv = c.pv.map((s) => readPower(h, s.entity));
    c.pv.forEach((s, i) => {
      const w = pv[i];
      this._setPill(s.slot, s.name ?? s.slot, this._fmt(w === null ? null : Math.max(0, w)), "var(--hpf-pv)");
      this._setFlow(s.slot, w === null ? null : Math.max(0, w));
      this._panels[s.slot]?.style.setProperty("--lvl", Math.min(1, Math.max(0, w ?? 0) / (s.max ?? 2000)).toFixed(2));
    });
    const total = sum(pv.map((w) => (w === null ? null : Math.max(0, w))));
    const root = this.shadowRoot;
    root.querySelector(".total .bv").textContent = this._fmt(total.value);
    const notes = total.complete ? [] : ["Leistung unvollständig"];
    if (c.energy_today.length) {
      const e = sum(c.energy_today.map((id) => readEnergy(h, id)));
      this._yield.textContent = `${this._num(e.value)} kWh`;
      if (!e.complete) notes.push("Ertrag unvollständig");
    }

    root.querySelector(".sub").textContent = notes.join(", ");
    for (const [id, el] of this._badges) el.textContent = this._num(readEnergy(h, id));

    const two = (slot, cfg, plus, minus, namePlus, nameMinus, idle, extra) => {
      const w = signed(h, cfg, plus, minus);
      const active = w !== null && Math.abs(w) >= t;
      const col = active ? (w > 0 ? "var(--hpf-good)" : "var(--hpf-warn)") : undefined;
      this._setPill(slot, `${active ? (w > 0 ? namePlus : nameMinus) : idle}${extra}`, w !== null && !active ? "Standby" : this._fmt(w), col);
      this._setFlow(slot, w, col);
    };
    if (c.battery) {
      const soc = c.battery.soc ? readPower(h, c.battery.soc) : null;
      two("battery", c.battery, "charge", "discharge", "Laden", "Entladen", "Speicher", soc === null || this._akku ? "" : ` · ${Math.round(soc)} %`);
      if (this._akku) this._setSoc(soc, signed(h, c.battery, "charge", "discharge"));
    }
    if (c.grid) two("grid", c.grid, "export", "import", "Einspeisung", "Netzbezug", "Netz", "");
    if (c.home) {
      const w = sum(list(c.home.entity).map((id) => readPower(h, id)));
      const v = w.complete ? w.value : null;
      this._setPill("home", c.home.name ?? "Haus", this._fmt(v), "var(--hpf-home)");
      this._setFlow("home", v === null ? null : Math.abs(v));
    }
  }
}
const CSS_escape = (s) => globalThis.CSS.escape(String(s));

if (globalThis.customElements && !customElements.get("homebase-power-flow")) {
  customElements.define("homebase-power-flow", HomebasePowerFlow);
  window.customCards = window.customCards || [];
  window.customCards.push({ type: "homebase-power-flow", name: "Homebase Power Flow", description: "Haus mit PV-Teilanlagen, Speicher, Netz und Verbrauch" });
  console.info(`homebase-power-flow ${VERSION}`);
}
