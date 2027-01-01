// Zeichnet das Haus (Ansicht Südwest) nach Drohnenfotos. Maße geschätzt, Maßstab: Modul 1,76 x 1,13 m.
// x = Osten, y = Norden, z = Höhe (m). Aufruf: npm run haus
// Mit "ev" als Argument: Variante mit Auto, Einfahrt (von Norden) und Wallbox auf der Westseite
const EV = process.argv[2] === "ev";
const S = 26.5, OX = 314, OY = 592;
// Westseite stärker verkürzt als Südseite (wie im Foto). Wände bis 7,2 m überhöht (KW), das Dach bleibt unverzerrt.
const ZW = 7.2, KW = 1.26;
const h = (z) => (z <= 0 ? z : z <= ZW ? z * KW : z + ZW * (KW - 1));
const p = (x, y, z) => [OX + (x * 0.87 - y * 0.81) * S, OY - (x * 0.36 + y * 0.305 + h(z) * 1.14) * S];
const f = (n) => +n.toFixed(1);
const pts = (a) => a.map((q) => p(...q).map(f).join(",")).join(" ");
const o = [];
const poly = (cls, ...a) => o.push(`<polygon class="${cls}" points="${pts(a)}"/>`);
const line = (cls, ...a) => o.push(`<polyline class="${cls}" points="${pts(a)}"/>`);
const flow = (id, ...a) => o.push(`<path id="flow-${id}" class="flow" d="M${a.map((q) => p(...q).map(f).join(" ")).join(" L")}"/>`);
const label = (id, ...q) => { const [x, y] = p(...q); o.push(`<circle id="label-${id}" class="anchor" cx="${f(x)}" cy="${f(y)}" r="1"/>`); };
const south = (y) => (x, z) => [x, y, z];
const west = (y, z) => [0, y, z];
const quad = (cls, fn, a, b, c, d) => poly(cls, fn(a, c), fn(b, c), fn(b, d), fn(a, d));
const win = (fn, a, b, c, d, cls = "window") => { quad("trim", fn, a - 0.15, b + 0.15, c - 0.15, d + 0.15); quad(cls, fn, a, b, c, d); };
const box = (cls, x0, x1, y0, y1, z0, z1) => { o.push(`<g class="${cls}">`);
  poly("side-w", [x0, y0, z0], [x0, y1, z0], [x0, y1, z1], [x0, y0, z1]);
  poly("side-s", [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]);
  poly("side-t", [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]); o.push("</g>"); };
const MW = 1.76, MH = 1.13;
const panel = (id, draw) => { o.push(`<g id="panel-${id}" class="panel">`); draw(); o.push("</g>"); };
const mod = (fn, u, v) => quad("module", fn, u + 0.03, u + MW - 0.03, v + 0.03, v + MH - 0.03);

const L = 10.4, W = 12.7, ZB = 6.15, KB = -3.2, XR = 8.9, XS = 5.8;
const rz = (y) => 7.85 + Math.tan(21 * Math.PI / 180) * y; // Süddach, 21°
const roof = (x, y) => [x, y, rz(y)];
const ZF = 12.55;                                        // First
const nz = (y) => ZF - 0.56 * (y - 4.6);                 // Norddach
const RX0 = -0.6, RX1 = 11.1;

o.push(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${EV ? "-98 0 758 752" : "0 0 660 722"}">
<style>.ew-1,.ew-2,.ew-3{stop-color:#a08c78}.es-1,.es-2,.es-3{stop-color:#b5a18c}.ew-3,.es-3{stop-opacity:0}
.akku-box .side-s{fill:#2b333d}.akku-box .side-w{fill:#1e252d}.akku-box .side-t{fill:#46515e}.akku-pol{fill:#1e252d}
.akku-rand{fill:none;stroke:#1e252d;stroke-width:2;stroke-linejoin:round;transition:stroke .4s}.akku.entladen .akku-rand{stroke:var(--hpf-warn);stroke-width:3}
.seg-leer{fill:#414c59}
.cellar-back{fill:#bcc3cb}.cellar-floor{fill:#a4abb4}.cellar-east{fill:#adb4bd}
:host(.dark) .cellar-back{fill:#59626d}:host(.dark) .cellar-floor{fill:#48505a}:host(.dark) .cellar-east{fill:#505963}
:host(.dark) .akku-box .side-s{fill:#1a2027}:host(.dark) .akku-box .side-w{fill:#12171c}:host(.dark) .akku-box .side-t{fill:#39434e}:host(.dark) .akku-pol,:host(.dark) .akku-rand{fill:#12171c}:host(.dark) .akku-rand{fill:none;stroke:#0e1216}:host(.dark) .seg-leer{fill:#323b46}
:host(.dark) .akku.entladen .akku-rand{stroke:var(--hpf-warn)}
.humus-w{fill:#6b5846}.humus-s{fill:#7d6853}.stone{fill:#d3c7b8;opacity:.75}
:host(.dark) .ew-1,:host(.dark) .ew-2,:host(.dark) .ew-3{stop-color:#5f5245}:host(.dark) .es-1,:host(.dark) .es-2,:host(.dark) .es-3{stop-color:#6f6052}
:host(.dark) .humus-w{fill:#40352b}:host(.dark) .humus-s{fill:#4c4034}:host(.dark) .stone{fill:#8f8273}
.trim{fill:#f7f8f9}.white-w{fill:#dfe1e4}.white-s{fill:#f1f2f4}.grey-w{fill:#b1aeb3}.grey-s{fill:#c3c0c4}.yellow{fill:#e6d968}
.glass{fill:#4a5561}.blind{fill:#a9b0b7}.tiles{fill:#3f4247}.fascia{fill:#2b3035}.fascia2{fill:#aeb3b5}.flash{fill:#77827f}
.collector{fill:#a7adb5;stroke:#e3e6e9;stroke-width:1.4}.leg{fill:none;stroke:#23272b;stroke-width:1.6}.deck{fill:#b9aa98}.wood{fill:#5b463b}.wood-w{fill:#45352d}.post{fill:none;stroke:#b9bec0;stroke-width:4.5}
.chim .side-w{fill:#8b9693}.chim .side-s{fill:#a9b3b0}.chim .side-t{fill:#6d7775}.netz circle{fill:#f4f5f7;stroke:#4d5866;stroke-width:2}.netz path{fill:#2b3542}.pipe{fill:none;stroke:#3b4147;stroke-width:3}
:host(.dark) .trim{fill:#d5dade}
:host(.dark) .white-w{fill:#98a1ab}
:host(.dark) .white-s{fill:#b4bcc5}
:host(.dark) .grey-w{fill:#7b828c}
:host(.dark) .grey-s{fill:#8d949e}
:host(.dark) .yellow{fill:#cdbf58}
:host(.dark) .glass{fill:#2c3642}
:host(.dark) .blind{fill:#858d96}
:host(.dark) .tiles{fill:#4b515a}
:host(.dark) .fascia{fill:#6a727c}
:host(.dark) .fascia2{fill:#969ea6}
:host(.dark) .collector{fill:#8a929c;stroke:#bcc3ca}
:host(.dark) .netz circle{fill:#1b222b;stroke:#aab3be}:host(.dark) .netz path{fill:#e6eaef}
:host(.dark) .deck{fill:#94887a}
:host(.dark) .wood{fill:#76594a}
:host(.dark) .wood-w{fill:#5e473b}
:host(.dark) .post{stroke:#a3aab1}${EV ? `
.drive{fill:#b9bdc2}.car polygon{stroke-linejoin:round}.car-side{fill:#1b1e22;stroke:#1b1e22}.car-front{fill:#2a2e34;stroke:#2a2e34}.car-top{fill:#3a4047;stroke:#3a4047}.car-glass{fill:#6d7c8a}.car-dark{fill:#0f1113}.lamp{fill:#fff3c4}.tyre{fill:#0c0e10}.rim{fill:#a4abb3}.wallbox .side-w{fill:#2a323c}.wallbox .side-s{fill:#3c4652}.wallbox .side-t{fill:#566270}
:host(.dark) .drive{fill:#5d646d}:host(.dark) .car-glass{fill:#566471}` : ""}</style>`);
const X0 = EV ? -5.3 : -1, X1 = 14.6, Y1 = 13.2, ZE = -3.7;
const cell = [[0.2, 0, KB], [L - 0.2, 0, KB], [L - 0.2, 0, -0.35], [0.2, 0, -0.35]];
o.push(`<defs><clipPath id="hpf-keller"><polygon points="${pts(cell)}"/></clipPath></defs><g id="scene">`);
poly("grass", [X0, 0, 0], [X1, 0, 0], [X1, Y1, 0], [X0, Y1, 0]);
if (EV) poly("drive", [-5, 7, 0], [-2, 7, 0], [-2, Y1, 0], [-5, Y1, 0]);
// Erdreich: läuft nach unten weich aus. Verlauf senkrecht zur (schrägen) Oberkante der Schnittfläche.
function soil(id, a, b, face) {
  const [ax, ay] = p(...a), [bx, by] = p(...b), len = Math.hypot(bx - ax, by - ay);
  const sgn = bx > ax ? 1 : -1, nx = (-(by - ay) / len) * sgn, ny = ((bx - ax) / len) * sgn;
  const d = (p(0, 0, ZE)[1] - p(0, 0, 0)[1]) * ny;
  o.push(`<defs><linearGradient id="hpf-${id}" gradientUnits="userSpaceOnUse" x1="${f(ax)}" y1="${f(ay)}" x2="${f(ax + nx * d)}" y2="${f(ay + ny * d)}">` +
    `<stop offset="0" class="${id}-1"/><stop offset=".45" class="${id}-2"/><stop offset="1" class="${id}-3"/></linearGradient></defs>`);
  o.push(`<polygon fill="url(#hpf-${id})" points="${pts([a, b, [b[0], b[1], ZE], [a[0], a[1], ZE]])}"/>`);
  poly(`humus-${face}`, a, b, [b[0], b[1], -0.32], [a[0], a[1], -0.32]);
}
soil("ew", [X0, Y1, 0], [X0, 0, 0], "w");
soil("es", [X0, 0, 0], [X1, 0, 0], "s");
const stone = (x, y, z, rx, ry) => { const [a, b] = p(x, y, z); o.push(`<ellipse class="stone" cx="${f(a)}" cy="${f(b)}" rx="${rx}" ry="${ry}"/>`); };
for (const q of [[10.6, -1.7, 5, 3], [10.1, -2, 3, 2], [4.6, -1.5, 4, 2.6], [2.6, -2.1, 5.5, 3.4], [1.9, -1.75, 3, 2], [3.4, -0.6, 3, 1.8]]) stone(X0, ...q);
for (const q of [[11.3, -0.8, 4, 2.6], [12.1, -1.6, 5.5, 3.4], [12.8, -1.4, 3, 2], [13.7, -0.75, 3.5, 2.2], [11.2, -2.1, 3, 2]]) stone(q[0], 0, ...q.slice(1));
quad("cellar-frame", south(0), 0, L, KB - 0.2, 0);
o.push(`<g clip-path="url(#hpf-keller)">`);
poly("cellar-back", ...cell);
poly("cellar-floor", [0.2, 0, KB], [L - 0.2, 0, KB], [L - 0.2, 2.5, KB], [0.2, 2.5, KB]);
poly("cellar-east", [L - 0.2, 0, KB], [L - 0.2, 2.5, KB], [L - 0.2, 2.5, 0], [L - 0.2, 0, 0]);
o.push("</g>");
// Speicher mit Ladestandsanzeige: Die Karte füllt #soc-1 bis #soc-5 und schreibt den Wert in #soc-text
{ const A0 = 0.95, A1 = 4.4, AT = -1.5, ay = 0.2, front = south(ay), m = 0.17, g = 0.1;
  o.push(`<g id="soc" class="akku">`);
  box("akku-box", A0, A1, ay, 0.62, KB + 0.02, AT);
  quad("akku-pol", front, A1, A1 + 0.14, KB + 0.55, AT - 0.55);
  poly("akku-rand", front(A0, KB + 0.02), front(A1, KB + 0.02), front(A1, AT), front(A0, AT));
  const w = (A1 - A0 - 2 * m - 4 * g) / 5;
  for (let i = 0; i < 5; i++) { const x = A0 + m + i * (w + g), a = [front, x, x + w, KB + 0.02 + m, AT - m];
    quad("seg-leer", ...a);
    o.push(`<polygon id="soc-${i + 1}" class="seg" points="${pts([front(a[1], a[3]), front(a[2], a[3]), front(a[2], a[4]), front(a[1], a[4])])}"/>`); }
  const [tx, ty] = p(6.2, 0, -2.3);
  o.push(`<text id="soc-text" x="${f(tx)}" y="${f(ty + 10)}"></text></g>`); }
box("inverter", 4.5, 5.8, 0.3, 0.6, -1.45, -0.55);
// Netzanschluss: Erdkabel nach Westen, Symbol am Kabelende
{ const [a, b] = p(X0, 12.1, -0.78);
  o.push(`<g class="netz" transform="translate(${f(a)} ${f(b)})"><circle r="16"/><path d="M2.5 -10L-6 2H-0.5L-2.5 10L6 -2H0.5Z"/></g>`); }

// Wände, von hinten nach vorne
quad("yellow", south(5.4), XR, L, 0, rz(5.4));
// Balkonboden: läuft ums Südosteck bis zur Ostwand. Hinterer Teil samt Geländer liegt hinter den Südwänden.
const BX = 14.1, BN = 5, BZ = 2.95;
poly("deck", [XR, 1.2, BZ], [BX, 1.2, BZ], [BX, BN, BZ], [XR, BN, BZ]);
quad("wood", south(BN), L, BX, BZ, 4.15);
poly("wood-w", [BX, -1, BZ], [BX, BN, BZ], [BX, BN, 4.15], [BX, -1, 4.15]);
quad("yellow", south(5.4), 0, L, rz(5.2), ZF - 0.65);
for (const [a, b] of [[1.4, 3.3], [4.5, 5.3], [6.9, 8.5]]) win(south(5.4), a, b, 10.45, 11.25, "glass");
poly("grey-w", west(0, ZB), west(W, ZB), west(W, nz(W)), west(5.4, nz(5.4)), west(5.4, rz(5.4)), west(0, rz(0)));
quad("white-w", west, 0, W, 0, ZB);
for (const w of [[10.5, 11.7, 6.8, 7.5], [8.7, 9.6, 7.6, 8.7], [7, 8, 7.6, 8.7], [10.4, 11.4, 5.1, 5.9], [8.6, 9.4, 4.7, 5.8], [6.8, 7.8, 4.7, 5.8], [8.6, 9.4, 1.6, 2.8], [6.8, 7.8, 1.6, 2.8], [2.2, 3.4, 1.5, 2.8]]) win(west, ...w, "glass");
win(west, 3.5, 4.5, 7.35, 8.25, "glass"); win(west, 2.2, 3.4, 4.5, 5.7, "glass");
quad("white-s", south(1.2), XS - 1.2, XR, 0, ZB); quad("grey-s", south(1.2), XS - 1.2, XR, ZB, 8);
win(south(1.2), 6.3, 8, 4.4, 5.5, "glass"); win(south(1.2), 6.3, 8, 1, 2.3, "glass");
poly("deck", [XS, -1, BZ], [BX, -1, BZ], [BX, 1.2, BZ], [XS, 1.2, BZ]);
quad("white-s", south(0), 0, XS, 0, ZB); quad("grey-s", south(0), 0, XS, ZB, rz(0));
win(south(0), 2.25, 4, 4.2, 5.5, "glass"); win(south(0), 2.25, 4, 1.2, 2.5, "glass");
// Obere Dachkante, Ortgang
quad("fascia", south(4.6), RX0, RX1, ZF - 0.28, ZF);
poly("fascia2", [RX0, 4.6, ZF - 0.28], [RX0, 13.5, nz(13.5) - 0.28], [RX0, 13.5, nz(13.5) - 0.5], [RX0, 4.6, ZF - 0.55]);
poly("fascia", [RX0, 4.6, ZF], [RX0, 13.5, nz(13.5)], [RX0, 13.5, nz(13.5) - 0.3], [RX0, 4.6, ZF - 0.3]);
// Süddach
const E = -0.85;
poly("tiles", roof(RX0, E), roof(RX1, E), roof(RX1, 5.4), roof(RX0, 5.4));
poly("flash", roof(0, 5.1), roof(L, 5.1), [L, 5.4, rz(5.4) + 0.15], [0, 5.4, rz(5.4) + 0.15]);
poly("fascia2", [RX0, E, rz(E) - 0.28], [RX0, 5.7, rz(5.7) - 0.28], [RX0, 5.7, rz(5.7) - 0.5], [RX0, E, rz(E) - 0.5]);
poly("fascia", [RX0, E, rz(E)], [RX0, 5.7, rz(5.7)], [RX0, 5.7, rz(5.7) - 0.3], [RX0, E, rz(E) - 0.3]);
quad("fascia", south(E), RX0, RX1, rz(E) - 0.2, rz(E));
box("chim", 5.1, 5.9, 4, 4.6, rz(4), 11.2);
for (const x of [2.2, 8.2]) poly("blind", roof(x, 1), roof(x + 0.9, 1), roof(x + 0.9, 2.2), roof(x, 2.2));
// Solarthermie (keine PV)
for (const x of [9.5, 6.75, 5.65, 4.55, 3.45, 0.4]) {
  if (x !== 6.75 && x !== 5.65 && x !== 4.55) line("leg", roof(x, 2.7), [x, 2.7, rz(2.7) + 1]);
  poly("collector", [x, 1.2, rz(1.2) + 0.12], [x + 1.08, 1.2, rz(1.2) + 0.12], [x + 1.08, 2.7, rz(2.7) + 1], [x, 2.7, rz(2.7) + 1]);
}
// PV-Module
const rs = (x, v) => roof(x, -0.65 + v * 0.94 * 1.36); // 1.36: gleicht die Überhöhung der Wandmodule aus
panel("roof1", () => [0, 1, 2].forEach((i) => mod(rs, -0.1 + i * MW, 0)));
panel("roof2", () => [3, 4, 5].forEach((i) => mod(rs, -0.1 + i * MW, 0)));
const T = 0.3 + 5 * MH;
panel("west", () => { for (let i = 0; i < 5; i++) mod(west, 0.15 + i * MW, T); for (const c of [0, 2]) for (let r = 0; r < 5; r++) mod(west, 0.15 + c * MW, 0.3 + r * MH); });
panel("south", () => { for (let i = 0; i < 3; i++) mod(south(0), 0.15 + i * MW, T); for (let r = 0; r < 5; r++) mod(south(0), 0.15, 0.3 + r * MH); });
line("pipe", [0, 0, 0], [0, 0, 7.2]);
// Balkon
line("post", [13.4, 0, 0], [13.4, 0, 3]);
poly("wood-w", [XS, 0, 2.85], [XS, -1, 2.85], [XS, -1, 4.15], [XS, 0, 4.15]);
quad("wood", south(-1), XS, 14.1, 2.85, 4.15);
panel("balcony", () => { for (let i = 0; i < 4; i++) mod(south(-1), 6.55 + i * MW, 2.92); });
if (EV) { // Wallbox an der Westwand, Auto mit der Front nach Süden. Ladestand: #ev-soc-1 bis #ev-soc-5
  box("wallbox", -0.22, 0, 5.85, 6.35, 1.15, 1.95);
  const CX = -4.45, CF = -2.6, CY = 7.5, P = [[0, 0.3], [0.03, 0.74], [0.95, 1], [1.85, 1.56], [2.3, 1.63], [4.3, 1.6], [4.72, 1.02], [4.8, 0.3]]; // schwarzer Van
  const c = (x) => ([u, z]) => [x, CY + u, z], side = c(CX), far = c(CF), front = south(CY);
  const wheel = (u, rad, cls) => poly(cls, ...Array.from({ length: 24 }, (_, i) => side([u + rad * Math.cos(i * Math.PI / 12), 0.34 + (rad / KW) * Math.sin(i * Math.PI / 12)])));
  o.push(`<g id="ev-car" class="car">`);
  for (let i = 4; i >= 0; i--) poly(i === 0 ? "car-front" : i === 2 ? "car-glass" : "car-top", side(P[i]), side(P[i + 1]), far(P[i + 1]), far(P[i]));
  quad("lamp", front, CX + 0.08, CX + 0.42, 0.58, 0.7); quad("lamp", front, CF - 0.42, CF - 0.08, 0.58, 0.7); quad("car-dark", front, CX + 0.35, CF - 0.35, 0.36, 0.5);
  poly("car-side", ...P.map(side));
  for (const w of [[[1.3, 1.05], [1.95, 1.47], [2.45, 1.52], [2.45, 1.06]], [[2.55, 1.06], [2.55, 1.52], [3.45, 1.51], [3.45, 1.06]], [[3.55, 1.06], [3.55, 1.51], [4.2, 1.49], [4.52, 1.06]]]) poly("car-glass", ...w.map(side));
  for (const u of [0.9, 3.85]) { wheel(u, 0.4, "tyre"); wheel(u, 0.23, "rim"); }
  for (let i = 0; i < 5; i++) { const u = 1.48 + (4 - i) * 0.36, q = [[u, 0.46], [u + 0.29, 0.46], [u + 0.29, 0.88], [u, 0.88]].map(side);
    poly("seg-leer", ...q); o.push(`<polygon id="ev-soc-${i + 1}" class="seg" points="${pts(q)}"/>`); }
  o.push("</g>"); }
o.push(`</g><g id="flows">`);
const inv = (x) => [x, 0, -0.95], er = rz(E) - 0.1;
flow("roof1", roof(2.5, -0.65), [2.5, E, er], [5.15, E, er], [5.15, 0, 7], inv(5.15));
flow("roof2", roof(7.8, -0.65), [7.8, E, er], [5.3, E, er], [5.3, 0, 7], inv(5.3));
flow("west", west(4.55, 0.3), west(4.55, 0.12), west(0, 0.12), [4.85, 0, 0.12], inv(4.85));
flow("south", [1.95, 0, 3.35], [5, 0, 3.35], inv(5));
flow("balcony", [6.55, -1, 2.95], [5.45, 0, 2.6], inv(5.45));
flow("battery", [4.5, 0.3, -1.22], [2.5, 0.3, -1.22], [2.5, 0.3, -1.52]);
flow("grid", [4.5, 0.3, -0.72], [4, 0, -0.68], [X0, 0, -0.68], [X0, 11.5, -0.68]);
flow("home", [5.7, 0.3, -0.8], [6.25, 0, -0.72], [6.25, 0, 4.94], [12.2, 1.6, 4.25]);
if (EV) flow("ev", [4.5, 0.3, -0.85], [3.9, 0, -0.3], [-0.3, 0, -0.3], [-0.3, 6.1, -0.3], [-0.2, 6.1, 1.5], [-1.5, 6.9, 0.6], [-2.75, 7.75, 0.9]);
o.push(`</g><g id="labels">`);
label("roof1", 2.5, 0.79, rz(0.79) + 1.76); label("roof2", 7.8, 0.79, rz(0.79) + 1.76); // knapp über der Modulreihe
label("west", 0, 8.2, 3.4); label("south", 3.1, 0, 1.3); label("balcony", 11.6, -1, 1.1);
label("home", 12.2, 1.6, 4.25); label("battery", 9.3, 0, -1.72); label("grid", X0, EV ? 9.6 : 7.6, -2.3);
if (EV) label("ev", -3.6, 1.2, -1.15);
o.push(`</g></svg>`);
console.log(o.join("\n"));
