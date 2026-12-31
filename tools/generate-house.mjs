// Zeichnet das Beispielhaus (Ansicht von Südwest) aus einfachen Maßen in Metern.
// x = Osten, y = Norden, z = Höhe. Aufruf: node tools/generate-house.mjs > examples/haus-beispiel.svg
const S = 30, OX = 300, OY = 470;
const p = (x, y, z) => [OX + (x - y) * 0.866 * S, OY - ((x + y) * 0.5 + z) * S];
const f = (n) => +n.toFixed(1);
const pts = (a) => a.map((q) => p(...q).map(f).join(",")).join(" ");
const poly = (cls, a) => `<polygon class="${cls}" points="${pts(a)}"/>`;
const path = (id, a) => `<path id="flow-${id}" class="flow" d="M${a.map((q) => p(...q).map(f).join(" ")).join(" L")}"/>`;
const label = (id, q) => { const [x, y] = p(...q); return `<circle id="label-${id}" class="anchor" cx="${f(x)}" cy="${f(y)}" r="1"/>`; };

const L = 10, W = 8, H = 5, R = 2.9, O = 0.5;          // Länge, Breite, Traufe, Firsthöhe über Traufe, Überstand
const KB = -3.4;                                        // Kellerboden
const roof = (x, t) => [x, -O + t * (W / 2 + O), H - O * R / (W / 2) + t * (R + O * R / (W / 2))]; // t: 0 Traufe, 1 First
const south = (x, z) => [x, 0, z];
const west = (y, z) => [0, y, z];

// Modulfeld auf einer Fläche: fn(u,v) -> 3D
function field(id, fn, u0, u1, v0, v1, cols, rows) {
  const g = 0.06, out = [];
  const du = (u1 - u0) / cols, dv = (v1 - v0) / rows;
  for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
    const a = u0 + i * du + g * du, b = u0 + (i + 1) * du - g * du;
    const c = v0 + j * dv + g * dv, d = v0 + (j + 1) * dv - g * dv;
    out.push(poly("module", [fn(a, c), fn(b, c), fn(b, d), fn(a, d)]));
  }
  return `<g id="panel-${id}" class="panel">${out.join("")}</g>`;
}
function box(cls, x0, x1, y0, y1, z0, z1) {
  return `<g class="${cls}">` +
    poly("side-w", [[x0, y0, z0], [x0, y1, z0], [x0, y1, z1], [x0, y0, z1]]) +
    poly("side-s", [[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]]) +
    poly("side-t", [[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]]) + `</g>`;
}
const win = (fn, a, b, c, d) => poly("window", [fn(a, c), fn(b, c), fn(b, d), fn(a, d)]);

const X0 = -1.5, X1 = 13.3, Y1 = 9, ZE = -3.9;
const open = [[0.2, 0, KB], [9.8, 0, KB], [9.8, 0, -0.3], [0.2, 0, -0.3]];
const o = [];
o.push(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="15 0 640 625">`);
o.push(`<defs><clipPath id="hpf-cellar"><polygon points="${pts(open)}"/></clipPath></defs>`);
o.push(`<g id="scene">`);
// Gelände mit Schnitt an der Südseite
o.push(poly("grass", [[X0, 0, 0], [X1, 0, 0], [X1, Y1, 0], [X0, Y1, 0]]));
o.push(poly("earth-w", [[X0, 0, 0], [X0, Y1, 0], [X0, Y1, ZE], [X0, 0, ZE]]));
o.push(poly("earth-s", [[X0, 0, 0], [X1, 0, 0], [X1, 0, ZE], [X0, 0, ZE]]));
// Keller
o.push(poly("cellar-frame", [[0, 0, KB - 0.2], [10, 0, KB - 0.2], [10, 0, 0], [0, 0, 0]]));
o.push(`<g clip-path="url(#hpf-cellar)">` + poly("cellar-back", open) +
  poly("cellar-floor", [[0.2, 0, KB], [9.8, 0, KB], [9.8, 2.5, KB], [0.2, 2.5, KB]]) +
  poly("cellar-east", [[9.8, 0, KB], [9.8, 2.5, KB], [9.8, 2.5, 0], [9.8, 0, 0]]) + `</g>`);
o.push(box("battery", 4, 5.6, 0.2, 0.8, KB, -2.1));
o.push(box("inverter", 4.2, 5.4, 0.3, 0.6, -1.5, -0.55));
// Netzanschluss
{ const [a, b] = p(12.6, 1.2, 0), [c, d] = p(12.6, 1.2, 4.6);
  o.push(`<g class="pole"><path d="M${f(a)} ${f(b)}L${f(c)} ${f(d)}M${f(c - 22)} ${f(d + 14)}H${f(c + 22)}M${f(c - 15)} ${f(d + 30)}H${f(c + 15)}"/></g>`); }
// Baukörper
o.push(poly("wall-w", [west(0, 0), west(W, 0), west(W, H), [0, W / 2, H + R], west(0, H)]));
o.push(poly("wall-s", [south(0, 0), south(L, 0), south(L, H), south(0, H)]));
o.push(win(west, 3.4, 4.6, 5.3, 6.3), win(west, 5.9, 7, 1, 2.2));
o.push(win(south, 6.2, 7.4, 0, 2.1), win(south, 8, 9.2, 0.9, 2.1), win(south, 6.4, 7.6, 2.7, 4.6), win(south, 8, 9, 3.4, 4.5));
o.push(poly("roof", [roof(-0.4, 0), roof(L + 0.4, 0), roof(L + 0.4, 1), roof(-0.4, 1)]));
o.push(poly("roof-edge", [roof(-0.4, 0), roof(-0.4, 1), [-0.4, W + O, H - O * R / 4], [-0.4, W + O, H - O * R / 4 - 0.22], [-0.4, W / 2, H + R - 0.22], [-0.4, -O, H - O * R / 4 - 0.22]]));
// Balkon
o.push(poly("slab", [[5.8, 0, 2.6], [9.6, 0, 2.6], [9.6, -1.1, 2.6], [5.8, -1.1, 2.6]]));
o.push(poly("rail", [[5.8, 0, 2.5], [5.8, -1.1, 2.5], [5.8, -1.1, 3.6], [5.8, 0, 3.6]]));
o.push(poly("rail", [[5.8, -1.1, 2.4], [9.6, -1.1, 2.4], [9.6, -1.1, 3.6], [5.8, -1.1, 3.6]]));
// Module
o.push(field("roof1", roof, 0.3, 4.7, 0.12, 0.88, 4, 2));
o.push(field("roof2", roof, 5.3, 9.7, 0.12, 0.88, 4, 2));
o.push(field("south", south, 0.6, 3.8, 1.1, 3.9, 3, 2));
o.push(field("west", west, 1, 5.2, 2.6, 4.5, 4, 1));
o.push(field("balcony", (x, z) => [x, -1.1, z], 5.95, 9.45, 2.5, 3.5, 3, 1));
o.push(`</g><g id="flows">`);
const inv = (x) => [x, 0, -0.9];
o.push(path("roof1", [roof(2.5, 0.12), roof(2.5, 0), [4.4, -O, H - 0.36], south(4.4, 4.2), inv(4.4)]));
o.push(path("roof2", [roof(7.5, 0.12), roof(7.5, 0), [4.6, -O, H - 0.36], south(4.6, 4.2), inv(4.6)]));
o.push(path("west", [west(3.1, 2.6), west(3.1, 0.35), west(0, 0.35), south(4.8, 0.35), inv(4.8)]));
o.push(path("south", [south(2.2, 1.1), south(2.2, 0.7), south(5, 0.7), inv(5)]));
o.push(path("balcony", [[6.2, -1.1, 2.5], south(5.2, 2.4), inv(5.2)]));
o.push(path("battery", [[4.8, 0.2, -1.5], [4.8, 0.2, -2.3]]));
o.push(path("grid", [[5.4, 0.3, -1.25], [11.4, 0, -1.25], [12.6, 1.2, -0.2], [12.6, 1.2, 4.1]]));
o.push(path("home", [[5.4, 0.3, -0.8], [7.4, 0, -0.8], [7.4, 0, 0.5]]));
o.push(`</g><g id="labels">`);
o.push(label("roof1", roof(2.5, 0.5)), label("roof2", roof(7.5, 0.5)), label("south", south(2, 0.5)),
  label("west", west(3.3, 1.6)), label("balcony", [8.2, -1.1, 3.3]), label("home", south(7.4, 0.5)),
  label("battery", south(8, -2.3)), label("grid", [12.3, 1.2, 2.2]));
o.push(`</g></svg>`);
console.log(o.join("\n"));
