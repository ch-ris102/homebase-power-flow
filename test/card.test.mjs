import test from "node:test";
import assert from "node:assert/strict";
import { readPower, signed, sum, normalize, configForm, entities, readEnergy, segments, socLevel } from "../src/card.js";
const H = (o) => ({ states: Object.fromEntries(Object.entries(o).map(([k, [s, u]]) => [k, { state: s, attributes: { unit_of_measurement: u } }])) });
test("Einheiten und fehlende Werte", () => {
  const h = H({ a: ["1.5", "kW"], b: ["300", "W"], c: ["unavailable", "W"] });
  assert.equal(readPower(h, "a"), 1500); assert.equal(readPower(h, "b"), 300);
  assert.equal(readPower(h, "c"), null); assert.equal(readPower(h, "x"), null);
});
test("Summe markiert Lücken", () => {
  assert.deepEqual(sum([100, null, 50]), { value: 150, complete: false });
  assert.deepEqual(sum([null]), { value: null, complete: false });
});
test("Vorzeichen", () => {
  const h = H({ p: ["500", "W"], i: ["200", "W"], e: ["0", "W"] });
  assert.equal(signed(h, { power: "p", positive: "charge" }, "charge", "discharge"), 500);
  assert.equal(signed(h, { power: "p", positive: "discharge" }, "charge", "discharge"), -500);
  assert.equal(signed(h, { import: "i", export: "e" }, "export", "import"), -200);
});
test("Konfiguration aus dem Editor", () => {
  const c = normalize({ west: { entity: "sensor.w" }, roof1: { entity: "sensor.a", name: "" }, south: {}, battery: { power: "sensor.b" }, grid: { positive: "import" } });
  assert.deepEqual(c.pv.map((s) => [s.slot, s.name]), [["roof1", "Dach 1"], ["west", "Westseite"]]);
  assert.equal(c.battery.positive, "discharge");
  assert.equal(c.grid, null); assert.equal(c.home, null);
  const h = H({ "sensor.b": ["-800", "W"] });
  assert.equal(signed(h, c.battery, "charge", "discharge"), 800); // negativ = Laden
});
test("YAML-Liste und Fehler", () => {
  assert.equal(normalize({ pv: [{ slot: "roof1", entity: "sensor.a" }] }).pv.length, 1);
  assert.throws(() => normalize({ pv: [{ slot: "roof1" }] }));
  assert.throws(() => normalize({ grid: { power: "x", positive: "falsch" } }), /positive/);
});
test("Formular: jedes Feld hat Name und Beschriftung", () => {
  const f = configForm();
  const walk = (l) => l.forEach((s) => { assert.ok(s.name); s.schema ? walk(s.schema) : (assert.ok(s.selector), assert.ok(f.computeLabel(s), s.name)); });
  walk(f.schema);
  assert.throws(() => f.assertConfig({ pv: [] })); assert.doesNotThrow(() => f.assertConfig({}));
});
test("Ertrag und Verbrauch: Einzelfelder, Liste oder Text", () => {
  assert.deepEqual(entities({ entity: "a", entity_3: "c", entity_2: "" }), ["a", "c"]);
  assert.deepEqual(entities(["a", "b"]), ["a", "b"]); assert.deepEqual(entities("a"), ["a"]); assert.deepEqual(entities(undefined), []);
  assert.deepEqual(normalize({ home: { entity: "x", entity_2: "y" } }).home, { name: "Haus", entity: ["x", "y"] });
});
test("Tages-Badges", () => {
  assert.deepEqual(normalize({ today: { import_energy: "sensor.i", home_energy: "" } }).day, [["import_energy", "sensor.i"]]);
  assert.deepEqual(normalize({}).day, []);
  const h = H({ a: ["1500", "Wh"], b: ["2.5", "kWh"], c: ["0.004", "MWh"] });
  assert.deepEqual(["a", "b", "c", "x"].map((k) => readEnergy(h, k)), [1.5, 2.5, 4, null]);
});
test("Ladestand", () => {
  assert.deepEqual(segments(0), [0, 0, 0, 0, 0]); assert.deepEqual(segments(100), [1, 1, 1, 1, 1]);
  assert.deepEqual(segments(50), [1, 1, 0.5, 0, 0]);
  assert.deepEqual([10, 15, 29, 30].map((v) => socLevel(v, 30, 15)), ["low", "warn", "warn", "good"]);
});
