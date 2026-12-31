import test from "node:test";
import assert from "node:assert/strict";
import { readPower, signed, sum, validate } from "../src/card.js";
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
test("Konfiguration wird geprüft", () => {
  const pv = [{ slot: "roof1", entity: "sensor.a" }];
  assert.throws(() => validate({}));
  assert.throws(() => validate({ pv, battery: { power: "x" } }), /positive/);
  assert.doesNotThrow(() => validate({ pv, grid: { import: "x", export: "y" } }));
});
