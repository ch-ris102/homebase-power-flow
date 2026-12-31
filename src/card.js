/* homebase-power-flow – Home-Assistant-Karte: Haus mit PV-Teilanlagen, Speicher und Netz */
const VERSION = "0.1.2";
const DEFAULT_SVG = "__DEFAULT_SVG__";
const NS = "http://www.w3.org/2000/svg";

const CSS = `
:host{--hpf-pv:#f2b632;--hpf-good:#35b37a;--hpf-warn:#ee8434;--hpf-home:#4a9fe0;
 --hpf-panel-off:#1b2c4d;--hpf-panel-on:#58b4f5;
 --wall-w:#c9cdd3;--wall-s:#e6e8eb;--roof:#717a86;--roof-edge:#565e69;--window:#8fa9bf;
 --grass:#a9c19a;--earth-w:#7b6a5a;--earth-s:#8f7d6b;--cellar:#cfd3d8;--cellar-floor:#b4b9c0;--cellar-east:#bcc1c8;--frame:#9ba1a9;--pole:#6b7280;--rail:#aeb4bc;
 --pill:rgba(255,255,255,.93);--pill-text:#1c2430;--pill-sub:#4d5866}
:host(.dark){--hpf-panel-off:#2a4478;--wall-w:#98a1ab;--wall-s:#b4bcc5;--roof:#565d67;--roof-edge:#6a727c;--window:#e0bd62;
 --grass:#587a5c;--earth-w:#57493d;--earth-s:#6a5a4c;--cellar:#79828d;--cellar-floor:#606974;--cellar-east:#6a737e;--frame:#929ba6;--pole:#a9b1bb;--rail:#8f98a3;
 --pill:rgba(20,25,32,.9);--pill-text:#f2f4f7;--pill-sub:#b4bdc9}
ha-card{display:block;overflow:hidden;padding:14px 10px 8px;box-sizing:border-box}
header{display:flex;justify-content:space-between;align-items:flex-end;padding:0 6px;gap:12px}
.title{font-size:1rem;color:var(--secondary-text-color,#5b6572)}
.total{font-size:1.9rem;line-height:1.1;font-weight:600;color:var(--primary-text-color,#1c2430);font-variant-numeric:tabular-nums}
.today{margin-top:4px;font-size:1.1rem;color:var(--primary-text-color,#1c2430);font-variant-numeric:tabular-nums}
.sub{font-size:.85rem;color:var(--secondary-text-color,#5b6572);text-align:right}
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

export function validate(c) {
  if (!c || typeof c !== "object") throw new Error("Konfiguration fehlt");
  if (!Array.isArray(c.pv) || !c.pv.length) throw new Error("„pv“ muss eine Liste mit mindestens einer Teilanlage sein");
  c.pv.forEach((s, i) => { if (!s?.slot || !s?.entity) throw new Error(`pv[${i}]: „slot“ und „entity“ sind Pflicht`); });
  for (const [k, plus, minus] of [["battery", "charge", "discharge"], ["grid", "export", "import"]]) {
    const b = c[k];
    if (!b) continue;
    if (!b.power && !b[plus] && !b[minus]) throw new Error(`${k}: „power“ oder „${plus}“/„${minus}“ angeben`);
    if (b.power && ![plus, minus].includes(b.positive)) throw new Error(`${k}: „positive“ muss „${plus}“ oder „${minus}“ sein`);
  }
}

const Base = globalThis.HTMLElement ?? class {};
class HomebasePowerFlow extends Base {
  static getStubConfig() {
    return { pv: [{ slot: "roof1", name: "Dach 1", entity: "sensor.pv1_power" }] };
  }
  setConfig(config) {
    validate(config);
    this._cfg = { threshold: 20, title: "PV gesamt", ...config };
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
      } catch (e) { error = `Hauszeichnung ${cfg.house_svg} nicht ladbar (${e.message}), Beispielhaus wird gezeigt.`; }
    }
    if (cfg !== this._cfg) return;
    let svg = this._parse(text);
    if (!svg) { error = "Hauszeichnung ist kein gültiges SVG, Beispielhaus wird gezeigt."; svg = this._parse(DEFAULT_SVG); }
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
    root.innerHTML = `<style>${CSS}</style><ha-card><header><div><div class="title"></div><div class="total">–</div><div class="today" hidden></div></div><div class="sub"></div></header><div class="err" hidden></div></ha-card>`;
    root.querySelector(".title").textContent = this._cfg.title;
    const err = root.querySelector(".err");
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
    if (c.battery) add("battery", "var(--hpf-good)", c.battery.power ?? c.battery.charge ?? c.battery.discharge, "Speicher");
    if (c.grid) add("grid", "var(--hpf-good)", c.grid.power ?? c.grid.export ?? c.grid.import, "Netz");
    if (c.home) add("home", "var(--hpf-home)", list(c.home.entity)[0], c.home.name ?? "Haus");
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
    for (const cls of ["line", "halo", "core"]) {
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
    g.setAttribute("role", "button");
    g.setAttribute("tabindex", "0");
    g.innerHTML = `<rect x="-46" y="-25" width="92" height="50" rx="9"/><text class="n" y="-6"></text><text class="v" y="16"></text>`;
    const open = () => entity && this.dispatchEvent(new CustomEvent("hass-more-info", { bubbles: true, composed: true, detail: { entityId: entity } }));
    g.addEventListener("click", open);
    g.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); } });
    anchor.after(g);
    return { g, name, rect: g.querySelector("rect"), n: g.querySelector(".n"), v: g.querySelector(".v") };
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
        p.animate([{ strokeDashoffset: k ? -3 : 0 }, { strokeDashoffset: (k ? -3 : 0) - 110 }], { duration: 3200, iterations: Infinity }));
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
    const ids = [...c.pv.map((s) => s.entity), ...Object.values(c.battery ?? {}), ...Object.values(c.grid ?? {}), ...list(c.home?.entity), ...list(c.energy_today)];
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
    root.querySelector(".total").textContent = this._fmt(total.value);
    root.querySelector(".sub").textContent = total.complete ? "" : "unvollständig";
    if (c.energy_today) {
      const e = sum(list(c.energy_today).map((id) => {
        const v = readPower(h, id), u = h.states[id]?.attributes?.unit_of_measurement;
        return v === null ? null : u === "Wh" ? v / 1000 : u === "MWh" ? v * 1000 : v;
      }));
      const today = root.querySelector(".today");
      today.hidden = false;
      today.textContent = `Heute ${e.value === null ? "–" : e.value.toLocaleString(h.locale?.language ?? "de-AT", { minimumFractionDigits: 1, maximumFractionDigits: 1 })} kWh${e.complete ? "" : " (unvollständig)"}`;
    }

    const two = (slot, cfg, plus, minus, namePlus, nameMinus, idle, extra) => {
      const w = signed(h, cfg, plus, minus);
      const active = w !== null && Math.abs(w) >= t;
      const col = active ? (w > 0 ? "var(--hpf-good)" : "var(--hpf-warn)") : undefined;
      this._setPill(slot, `${active ? (w > 0 ? namePlus : nameMinus) : idle}${extra}`, w !== null && !active ? "Standby" : this._fmt(w), col);
      this._setFlow(slot, w, col);
    };
    if (c.battery) {
      const soc = c.battery.soc ? readPower(h, c.battery.soc) : null;
      two("battery", c.battery, "charge", "discharge", "Laden", "Entladen", "Speicher", soc === null ? "" : ` · ${Math.round(soc)} %`);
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
