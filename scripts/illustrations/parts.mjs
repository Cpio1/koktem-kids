/* Персонажи и элементы весеннего мира. Точка привязки большинства — основание (0,0). */
import { C, G, P, F, S, O, at, circ, curve, dk, grad, lt, mix, rng, rrect, arch, word, def } from "./lib.mjs";

/* ---------- Растения ---------- */

/** Лист, сложенный пополам: светлая и тёмная половины. Растёт вверх от (0,0). */
export function leaf(x, y, len, rot, c = C.green, { w = 0.36, sh = 1, veins = true } = {}) {
  const W = len * w;
  const l = `M0,0C${-W * 1.15},${-len * 0.22} ${-W * 1.05},${-len * 0.72} 0,${-len}`;
  const r = `C${W * 1.05},${-len * 0.72} ${W * 1.15},${-len * 0.22} 0,0Z`;
  let v = "";
  if (veins) for (const k of [0.3, 0.48, 0.66]) {
    const e = W * (0.78 - k * 0.45);
    v += `M0,${-len * k}L${-e},${-len * (k + 0.13)}M0,${-len * k}L${e},${-len * (k + 0.13)}`;
  }
  return G(at(x, y, 1, rot),
    P(l + r, grad(lt(c, 0.22), c), { sh }),
    F(`M0,0L0,${-len}${r}`, dk(c, 0.22), 0.55),
    veins ? S(v, lt(c, 0.55), Math.max(0.8, len * 0.014), 0.55) : "",
    S(`M0,0L0,${-len * 0.9}`, lt(c, 0.6), Math.max(1, len * 0.02), 0.8));
}

export function tulip(x, y, s, c, rot = 0, flip = false) {
  const g = C.greenD;
  return G(at(x, y, s, rot, flip),
    S("M0,2C-2,-24 3,-46 0,-68", dk(g, 0.1), 5), S("M-1,0C-3,-24 2,-46 -1,-66", lt(g, 0.3), 1.6, 0.7),
    P("M0,2C-8,-12 -28,-22 -27,-54C-12,-44 -2,-22 0,2Z", grad(C.green, g)), F("M0,2C-6,-14 -20,-30 -27,-54C-12,-44 -2,-22 0,2Z", dk(g, 0.2), 0.35),
    P("M1,2C6,-10 22,-16 25,-42C11,-36 3,-18 1,2Z", grad(lt(C.green, 0.15), g)),
    G("translate(0,-66)",
      P("M-17,-4C-20,-22 -14,-38 -8,-46C-3,-40 3,-40 8,-46C14,-38 20,-22 17,-4C10,8 -10,8 -17,-4Z", dk(c, 0.16)),
      P("M-1,7C-20,7 -26,-14 -19,-39C-8,-32 2,-14 -1,7Z", grad(lt(c, 0.15), c)),
      P("M1,7C20,7 26,-14 19,-39C8,-32 -2,-14 1,7Z", grad(c, dk(c, 0.06))),
      P("M0,8C-13,1 -12,-20 0,-33C12,-20 13,1 0,8Z", grad(lt(c, 0.4), lt(c, 0.08))),
      S("M0,2L0,-20M-4,0C-6,-6 -5,-12 -4,-15M4,0C6,-6 5,-12 4,-15", dk(c, 0.12), 0.9, 0.4)));
}

const petals = (cnt, r, w, fill, off = 0) => {
  let o = "";
  for (let i = 0; i < cnt; i++)
    o += `<path transform="rotate(${((360 / cnt) * i + off).toFixed(1)})" d="M0,0C${-w},${-r * 0.4} ${-w},${-r} 0,${-r}C${w},${-r} ${w},${-r * 0.4} 0,0Z" fill="${fill}"/>`;
  return o;
};
export const daisyHead = (x, y, r, rot = 0) => G(at(x, y, 1, rot),
  `<g filter="url(#s1)">${petals(11, r, r * 0.26, "#E9F0E4", 16)}${petals(11, r * 0.97, r * 0.25, "#fff")}</g>`,
  P(circ(0, 0, r * 0.33), grad("#FFE07A", C.yellowD)), O(-r * 0.09, -r * 0.1, r * 0.1, "#FFF3BF", 0.9));
export const daisy = (x, y, h, r, bend = 0) =>
  S(`M${x},${y}Q${x + bend * 0.2},${y - h * 0.6} ${x + bend},${y - h}`, C.greenD, 3) +
  leaf(x + bend * 0.15, y - h * 0.3, h * 0.42, bend < 0 ? 55 : -55, C.green, { veins: false }) + daisyHead(x + bend, y - h, r, bend);

export function blossom(x, y, r, c = C.pink, rot = 0, sh = 1) {
  const pt = `M0,0C${-r * 0.72},${-r * 0.28} ${-r * 0.56},${-r * 1.02} ${-r * 0.14},${-r * 0.98}L0,${-r * 0.84}L${r * 0.14},${-r * 0.98}C${r * 0.56},${-r * 1.02} ${r * 0.72},${-r * 0.28} 0,0Z`;
  let a = "", b = "";
  for (let i = 0; i < 5; i++) {
    a += `<path transform="rotate(${i * 72})" d="${pt}" fill="${i % 2 ? c : lt(c, 0.2)}"/>`;
    b += `<path transform="rotate(${i * 72})" d="M0,${-r * 0.2}L0,${-r * 0.52}" stroke="${dk(c, 0.3)}" stroke-width="${(r * 0.05).toFixed(1)}" stroke-linecap="round" opacity=".5"/>`;
  }
  return G(at(x, y, 1, rot), `<g${sh ? ` filter="url(#s${sh})"` : ""}>${a}</g>`, b, O(0, 0, r * 0.2, C.yellow), O(-r * 0.05, -r * 0.06, r * 0.08, "#FFF3BF"));
}

export function grass(x, y, s = 1, c = C.greenD, seed = 1) {
  const r = rng(seed); let o = "";
  for (let i = 0; i < 6; i++) {
    const bx = (i - 2.5) * 5, h = 16 + r() * 18, lean = (i - 2.5) * 4 + (r() - 0.5) * 6;
    o += F(`M${bx - 2.6},2Q${bx + lean * 0.2},${-h * 0.6} ${bx + lean},${-h}Q${bx + lean * 0.3 + 3},${-h * 0.5} ${bx + 2.8},2Z`, i % 2 ? c : lt(c, 0.25));
  }
  return G(at(x, y, s), o);
}

/** Крона из бумажных слоёв с фестончатым краем. */
function scallop(cx, cy, rx, ry, cnt, bump) {
  let d = "";
  for (let i = 0; i <= cnt; i++) {
    const a = (Math.PI * 2 * i) / cnt - Math.PI / 2, x = cx + rx * Math.cos(a), y = cy + ry * Math.sin(a);
    d += i ? `A${bump},${bump} 0 0 1 ${x.toFixed(1)},${y.toFixed(1)}` : `M${x.toFixed(1)},${y.toFixed(1)}`;
  }
  return d + "Z";
}
export function blossomTree(x, y, s = 1, { seed = 3, a = C.pinkD, b = C.pink } = {}) {
  const r = rng(seed);
  let fl = "";
  const spots = [[-58, -150], [-30, -186], [8, -204], [44, -184], [66, -148], [44, -118], [-8, -150], [-40, -118], [16, -168], [30, -146], [-24, -132], [70, -124], [-70, -124], [2, -118]];
  spots.forEach(([fx, fy], i) => { fl += blossom(fx + r() * 6, fy + r() * 6, 11 + r() * 6, i % 3 ? lt(b, 0.35) : "#FFFFFF", r() * 70); });
  return G(at(x, y, s),
    P("M-13,4C-8,-26 -10,-52 -14,-74C-28,-88 -42,-96 -50,-112L-42,-116C-34,-104 -20,-98 -10,-92C-8,-108 -10,-122 -8,-136L2,-136C2,-120 4,-106 8,-94C18,-102 30,-108 36,-120L44,-116C38,-98 22,-86 14,-74C10,-50 10,-24 16,4Z", grad(C.wood, C.woodD, "h"), { sh: 2 }),
    S("M-3,-6C-1,-30 -4,-52 -2,-70M5,-20C4,-36 5,-46 5,-58", dk(C.woodD, 0.2), 1.6, 0.5),
    P(scallop(0, -148, 82, 62, 15, 19), grad(a, dk(a, 0.05)), { sh: 2 }),
    P(scallop(-34, -140, 46, 38, 11, 14), grad(mix(a, b, 0.5), a), { sh: 2 }),
    P(scallop(36, -146, 46, 40, 11, 14), grad(b, mix(a, b, 0.4)), { sh: 2 }),
    P(scallop(2, -174, 48, 36, 11, 14), grad(lt(b, 0.35), b), { sh: 2 }), fl);
}
export function roundTree(x, y, s = 1, c = C.green) {
  let lv = "";
  [[-34, -120, -30], [-10, -150, 10], [22, -132, 35], [40, -100, 60], [-44, -88, -60], [4, -106, -10], [20, -84, 40], [-20, -86, -25]].forEach(([a, b, r], i) => { lv += leaf(a, b, 24, r, i % 2 ? lt(c, 0.35) : dk(c, 0.1), { sh: 1, veins: false }); });
  return G(at(x, y, s),
    P("M-9,4C-6,-20 -7,-40 -8,-70L8,-70C7,-40 7,-20 11,4Z", grad(C.wood, C.woodD, "h")),
    P(scallop(0, -112, 60, 62, 14, 15), grad(dk(c, 0.12), dk(c, 0.24)), { sh: 2 }),
    P(scallop(-14, -116, 42, 44, 11, 13), grad(c, dk(c, 0.12)), { sh: 2 }),
    P(scallop(12, -132, 36, 32, 10, 12), grad(lt(c, 0.3), c), { sh: 2 }), lv);
}
export const bush = (x, y, s, c = C.greenD) => G(at(x, y, s),
  P("M-50,4C-62,-14 -46,-32 -32,-28C-28,-48 -4,-50 4,-36C18,-50 42,-40 38,-22C54,-22 60,-4 48,4Z", grad(c, dk(c, 0.15)), { sh: 2 }),
  P("M-34,4C-40,-10 -28,-20 -18,-16C-12,-30 8,-28 10,-16C22,-22 32,-8 26,4Z", grad(lt(c, 0.28), c)));

/* ---------- Небо ---------- */
export function cloud(x, y, s = 1, tint = "#CDEBFB") {
  return G(at(x, y, s),
    P("M-92,18C-112,12 -108,-18 -82,-18C-84,-48 -42,-62 -26,-40C-12,-70 40,-66 44,-34C66,-48 96,-30 88,-6C112,-4 112,20 90,22Z", tint, { sh: 2, edge: 0.6 }),
    P("M-70,24C-90,20 -84,-6 -62,-4C-60,-30 -24,-36 -14,-16C-2,-42 38,-36 38,-10C58,-18 78,-2 68,10C84,14 80,26 66,26Z", "#fff", { sh: 2, edge: 0 }));
}
export function sun(x, y, r) {
  let a = "", b = "";
  for (let i = 0; i < 14; i++) {
    const L = i % 2 ? 1.62 : 1.42;
    const d = `M${(-r * 0.17).toFixed(1)},${-r * 0.9}Q0,${(-r * L).toFixed(1)} ${(r * 0.17).toFixed(1)},${-r * 0.9}Z`;
    a += `<path transform="rotate(${(360 / 14) * i})" d="${d}" fill="${i % 2 ? C.yellow : C.orange}"/>`;
  }
  return G(at(x, y), `<g filter="url(#s1)">${a}</g>`, b, P(circ(0, 0, r), grad("#FFE486", C.yellow), { sh: 2 }), P(circ(0, 0, r * 0.74), grad("#FFEDA8", "#FFDB66"), { sh: 1 }));
}
export function rainbow(x, y, r, w, cs = [C.coral, C.orange, C.yellow, C.green, C.skyD]) {
  return G(at(x, y), cs.map((c, i) => { const R = r - i * w, q = R - w - 1; return P(`M${-R},0A${R},${R} 0 0 1 ${R},0H${q}A${q},${q} 0 0 0 ${-q},0Z`, c, { sh: 1, edge: 0.3 }); }).join(""));
}
export function butterfly(x, y, s, rot, c = C.coral, c2 = C.yellow) {
  const up = "M2,-4C10,-34 40,-42 46,-26C50,-12 28,4 3,2Z", lo = "M3,2C22,2 36,12 30,26C24,38 8,24 2,8Z";
  const side = (f, k) => G(`scale(${f},1)`, P(lo, grad(c2, dk(c2, 0.1))), P(up, grad(lt(c, k), c)),
    F("M12,-10C18,-26 34,-32 38,-23C40,-14 26,-6 12,-10Z", lt(c, 0.55), 0.85), O(24, 18, 4.5, lt(c2, 0.6)), O(41, -25, 2, "#fff", 0.9));
  return G(at(x, y, s, rot), side(-1, 0.25), side(1, 0.1), P("M0,-12C4,-10 3.6,10 0,20C-3.6,10 -4,-10 0,-12Z", C.dark, { edge: 0 }), S("M-1,-12C-4,-22 -10,-26 -14,-26M1,-12C4,-22 10,-26 14,-26", C.dark, 1.5), O(-14, -26, 1.8, C.dark), O(14, -26, 1.8, C.dark));
}
export function ladybug(x, y, s, rot = 0) {
  return G(at(x, y, s, rot), S("M-4,-17C-6,-24 -10,-25 -12,-24M4,-17C6,-24 10,-25 12,-24M-13,-4L-19,-7M-14,4L-20,5M13,-4L19,-7M14,4L20,5", C.dark, 1.8),
    P(circ(0, -11, 8, 7), C.dark, { edge: 0 }), O(-3.4, -14, 1.7, "#fff"), O(3.4, -14, 1.7, "#fff"),
    P("M0,-11C-17,-11 -19,15 0,18Z", grad("#FF8A70", C.coral)), P("M0,-11C17,-11 19,15 0,18Z", grad(C.coral, C.coralD)),
    O(-7, -2, 2.8, C.dark), O(7, -2, 2.8, C.dark), O(-6, 8, 2.3, C.dark), O(6, 8, 2.3, C.dark));
}
/** Ласточка в полёте. */
export function swallow(x, y, s, rot = 0, flip = false) {
  const b = "#244E7A";
  return G(at(x, y, s, rot, flip),
    P("M8,-2C-6,-26 -34,-46 -70,-52C-54,-36 -42,-16 -14,6Z", grad(lt(b, 0.25), b)),
    P("M-22,2C-44,4 -66,14 -92,8C-72,18 -56,18 -44,16C-60,24 -74,34 -88,34C-62,38 -36,26 -14,12Z", dk(b, 0.1)),
    P("M-28,4C-14,-12 14,-18 32,-12C40,-10 46,-6 56,-5C46,0 40,4 32,8C12,18 -12,16 -28,4Z", grad(b, lt(b, 0.1))),
    F("M-22,6C-4,8 14,6 30,8C12,18 -10,16 -22,6Z", C.cream), F("M32,-2C42,-4 44,2 34,7C28,8 26,0 32,-2Z", C.coral), O(37, -7, 2, "#fff"), O(37.4, -7, 1.1, C.dark),
    P("M10,-2C2,18 -16,44 -48,62C-42,38 -34,16 -14,2Z", grad(b, dk(b, 0.12)), { sh: 2 }));
}
/** Главный мотив сайта — воздушный змей. (0,0) — центр крестовины. */
export function kite(x, y, s = 1, rot = 0, tail = "M0,98C-30,130 34,160 4,196C-22,226 30,250 6,288") {
  const bow = (bx, by, r, c) => G(at(bx, by, 1, r), P("M0,0C-8,-13 -22,-12 -20,0C-22,12 -8,13 0,0Z", grad(lt(c, 0.25), c)), P("M0,0C8,-13 22,-12 20,0C22,12 8,13 0,0Z", grad(c, dk(c, 0.1))), O(0, 0, 4, dk(c, 0.2)));
  return G(at(x, y, s, rot),
    S("M-8,96C-54,128 -8,164 -44,200C-60,218 -50,240 -58,254", C.pinkD, 7), S("M-8,96C-54,128 -8,164 -44,200C-60,218 -50,240 -58,254", lt(C.pink, 0.4), 2, 0.9),
    S("M8,96C52,124 20,164 50,192C66,210 54,232 64,246", C.yellowD, 7), S("M8,96C52,124 20,164 50,192C66,210 54,232 64,246", "#FFF0B3", 2, 0.9),
    `<g filter="url(#s1)">${S(tail, C.teal, 4)}</g>`, bow(-6, 134, -20, C.coral), bow(14, 176, 25, C.skyD), bow(-4, 214, -15, C.yellow), bow(12, 258, 20, C.green),
    P("M0,-100C24,-68 50,-42 78,-22C54,18 28,62 0,102C-28,62 -54,18 -78,-22C-50,-42 -24,-68 0,-100Z", C.cream, { sh: 3 }),
    P("M-2,-92C-24,-62 -46,-40 -70,-23L-2,-23Z", grad("#FF8C76", C.coral), { edge: 0.5 }), P("M2,-92C24,-62 46,-40 70,-23L2,-23Z", grad("#FFDF7D", C.yellow), { edge: 0.5 }),
    P("M-70,-19L-2,-19L-2,92C-26,56 -50,18 -70,-19Z", grad("#8FD776", C.greenD), { edge: 0.5 }), P("M70,-19L2,-19L2,92C26,56 50,18 70,-19Z", grad(C.sky, C.skyD), { edge: 0.5 }),
    F("M-2,-92C-10,-60 -26,-36 -70,-23C-46,-40 -24,-62 -2,-92Z", "#fff", 0.28), F("M2,92C8,50 30,10 70,-19C50,18 26,56 2,92Z", C.dark, 0.1),
    S("M0,-98L0,100M-76,-21L76,-21", "#fff", 3, 0.95), blossom(0, -21, 22, C.pink, 10, 1));
}

/* ---------- Персонажи групп ---------- */
export function chick(x, y, s = 1, { feet = true, rot = 0 } = {}) {
  return G(at(x, y, s, rot),
    feet ? S("M-26,88L-27,104M-40,108L-27,102L-28,111M-27,102L-16,109M26,88L27,104M40,108L27,102L28,111M27,102L16,109", C.orange, 6) : "",
    P("M-6,-94C-22,-110 -26,-124 -18,-130C-12,-126 -6,-118 -3,-108C-4,-124 2,-138 10,-138C14,-128 10,-114 5,-104C12,-114 22,-118 28,-114C26,-104 16,-96 6,-92Z", grad("#FFE27A", C.yellowD)),
    P(curve([[0, -100], [44, -86], [64, -46], [76, 6], [70, 58], [34, 90], [-34, 90], [-70, 58], [-76, 6], [-64, -46], [-44, -86]]), grad("#FFE88F", "#FFC63C"), { sh: 2 }),
    F("M58,-60C72,-30 82,10 70,58C62,76 48,86 34,90C56,60 64,0 58,-60Z", C.orange, 0.28),
    P(curve([[0, 4], [38, 20], [46, 56], [24, 82], [-24, 82], [-46, 56], [-38, 20]]), "#FFF3C4", { sh: 0, edge: 0.6 }),
    S("M-18,38q6,7 12,0M6,38q6,7 12,0M-6,54q6,7 12,0M-28,56q6,7 12,0M16,56q6,7 12,0", C.yellowD, 2, 0.7),
    P("M-62,-10C-92,-14 -114,10 -110,36C-101,32 -98,36 -95,44C-88,38 -84,42 -80,50C-66,40 -58,20 -60,4Z", grad("#FFDE70", C.yellowD), { sh: 2 }),
    P("M62,-10C92,-14 114,10 110,36C101,32 98,36 95,44C88,38 84,42 80,50C66,40 58,20 60,4Z", grad("#FFD65C", C.yellowD), { sh: 2 }),
    S("M-98,14C-90,22 -84,24 -76,24M98,14C90,22 84,24 76,24", dk(C.yellowD, 0.15), 2, 0.5),
    O(-44, -20, 12, C.coral, 0.42, 8), O(44, -20, 12, C.coral, 0.42, 8),
    O(-27, -42, 9, "#3A2A20", 1, 11), O(27, -42, 9, "#3A2A20", 1, 11), O(-24, -46, 3.6, "#fff"), O(30, -46, 3.6, "#fff"), O(-30, -37, 1.8, "#fff", 0.8), O(24, -37, 1.8, "#fff", 0.8),
    P("M-13,-24C-8,-10 8,-10 13,-24Z", "#D9632A", { edge: 0 }), P("M-17,-26C-8,-41 8,-41 17,-26C8,-17 -8,-17 -17,-26Z", grad("#FFB05E", "#FF8A33")), S("M-6,-32q6,-4 11,-2", "#fff", 2, 0.6));
}
export function drop(x, y, s) {
  return G(at(x, y, s), P("M0,-20C10,-6 14,0 14,7A14,14 0 0 1 -14,7C-14,0 -10,-6 0,-20Z", grad("#D8F6FF", "#55BFEF"), { edge: 0.8 }), F("M-7,6C-8,0 -4,-5 -2,-9C-3,-2 -2,3 -2,8C-4,11 -7,10 -7,6Z", "#fff", 0.9));
}
export function sprout(x, y, s = 1, { soil = true } = {}) {
  return G(at(x, y, s),
    soil ? P("M-74,10C-66,-20 -34,-30 0,-28C34,-30 66,-20 74,10C40,18 -40,18 -74,10Z", grad("#A8744E", C.soil), { sh: 2 }) + O(-34, -6, 5, "#C79468", 0.7, 3) + O(30, -10, 6, "#C79468", 0.7, 3.4) + O(6, 4, 4, "#6E452C", 0.6, 2.4) : "",
    P("M-6,-20C-4,-60 -8,-90 -2,-118L6,-118C2,-88 8,-60 7,-20Z", grad(C.green, C.greenX), { sh: 1 }),
    leaf(0, -112, 132, -56, C.green, { w: 0.42, sh: 2 }), leaf(2, -112, 124, 50, mix(C.green, C.teal, 0.25), { w: 0.43, sh: 2 }), leaf(2, -110, 46, -4, C.lime, { w: 0.34, sh: 2 }));
}

/* ---------- Архитектура ---------- */
function tiles(id, clip, x0, x1, y0, y1, c, sz = 22) {
  def(`<clipPath id="${id}"><path d="${clip}"/></clipPath>`);
  let o = "", row = 0;
  for (let y = y1; y > y0 - sz; y -= sz * 0.62, row++) {
    let d = "";
    for (let x = x0 - (row % 2 ? sz / 2 : 0); x < x1; x += sz) d += `M${x},${y - sz * 0.7}h${sz}v${sz * 0.3}a${sz / 2},${sz / 2} 0 0 1 ${-sz},0Z`;
    o = `<path d="${d}" fill="${row % 3 === 0 ? c : row % 3 === 1 ? lt(c, 0.1) : dk(c, 0.05)}" stroke="${dk(c, 0.28)}" stroke-opacity=".32" stroke-width="1.1"/>` + o;
  }
  return `<g clip-path="url(#${id})">${o}</g>`;
}
function windowArch(x, y, w, h, frame = C.white, box = null) {
  let o = P(arch(x - 5, y - 5, w + 10, h + 9), frame) + F(arch(x, y, w, h), grad("#BDEBFF", "#6CC6EE")) + F(`M${x + 3},${y + h}L${x + w * 0.62},${y + 4}L${x + w * 0.86},${y + 9}L${x + w * 0.36},${y + h}Z`, "#fff", 0.35) +
    S(`M${x + w / 2},${y}V${y + h}M${x},${y + h * 0.55}H${x + w}`, frame, 3) + P(rrect(x - 8, y + h + 1, w + 16, 6, 3), C.paper);
  if (box) {
    o += P(`M${x - 5},${y + h + 6}h${w + 10}l-4,13h${-(w + 2)}Z`, box);
    for (let i = 0; i < 4; i++) o += leaf(x + (w / 3.2) * i + 1, y + h + 7, 12, -24 + i * 16, C.green, { veins: false, sh: 0 }) + blossom(x + (w / 3.2) * i + 1, y + h - 1 + (i % 2) * 3, 6.5, [C.coral, C.yellow, C.pinkD, C.white][i], i * 20, 0);
  }
  return o;
}
export function house(x, y, s = 1) {
  const roof = "M196,262C232,226 252,176 262,142Q342,128 424,142C434,176 454,226 490,262Q342,274 196,262Z";
  const cone = "M122,214C156,176 180,128 192,78C204,128 228,176 262,214Q192,226 122,214Z";
  const wing = "M434,326C462,304 482,278 498,250C514,278 536,304 566,326Q498,336 434,326Z";
  return G(at(x, y, s) + " translate(-342,-440)",
    /* правое крыло */
    P(rrect(448, 312, 104, 130, 4), grad("#FFE3A6", "#FFD07E"), { sh: 2 }), P(wing, C.teal, { sh: 2 }), tiles("rw", wing, 430, 570, 250, 334, C.mintD, 20), windowArch(478, 352, 40, 46, C.white, C.coral),
    /* главный корпус */
    P(rrect(222, 240, 242, 202, 4), grad("#FFF6DC", "#FFE7B5"), { sh: 3 }), F("M222,412h242v30h-242Z", C.peach, 0.75),
    P(roof, C.coral, { sh: 3 }), tiles("rm", roof, 190, 500, 135, 272, C.coral, 24), F("M196,262Q342,274 490,262L480,252Q342,263 206,252Z", C.dark, 0.1),
    P("M250,146Q342,124 436,146L432,136Q342,114 254,136Z", "#FFD9C9"),
    /* слуховое окно-солнце */
    P("M292,236C292,190 314,170 342,168C370,170 392,190 392,236Z", C.cream, { sh: 2 }), P(circ(342, 206, 25), C.yellow), F(circ(342, 206, 19), grad("#BDEBFF", "#6CC6EE")), S("M342,187V225M323,206H361", C.yellow, 3.4), F("M330,216L346,190L352,193L338,221Z", "#fff", 0.35),
    /* башня */
    P(rrect(142, 200, 100, 242, 4), grad("#D6F3E4", C.mint), { sh: 3 }), F("M142,412h100v30h-100Z", C.mintD, 0.55), P(cone, C.yellow, { sh: 3 }), tiles("rt", cone, 118, 268, 76, 226, C.yellowD, 21),
    S("M192,80V44", C.woodD, 4), P("M194,45C210,38 222,52 240,44C236,54 236,60 240,70C222,76 210,62 194,70Z", grad("#FF8C76", C.coral)), O(192, 43, 4, C.yellow),
    P(circ(192, 258, 23), C.white), F(circ(192, 258, 17.5), grad("#BDEBFF", "#6CC6EE")), S("M192,240V276M174,258H210", C.white, 3), windowArch(172, 326, 40, 50, C.white, C.pinkD),
    /* окна и дверь */
    windowArch(258, 334, 38, 46, C.white, C.teal), windowArch(388, 334, 38, 46, C.white, C.teal),
    P(arch(304, 326, 76, 116), C.white, { sh: 2 }), P(arch(311, 333, 62, 109), grad("#2FA58F", "#11654F")), F(arch(319, 341, 46, 44), grad("#C9F0FF", "#7DD0F2")), S("M342,341V385M319,364H365", C.teal, 3),
    P(rrect(320, 394, 44, 34, 6), "#1B7A62", { edge: 0.25 }), O(364, 404, 3.6, C.yellow), P("M296,440h92v8h-92Z", "#F7E3BE"), P("M286,447h112v9h-112Z", "#EBCF9F"),
    /* вывеска */
    S("M296,268V280M388,268V280", C.woodD, 3), P("M266,280C290,275 394,275 418,280C424,290 424,304 418,313C394,318 290,318 266,313C260,304 260,290 266,280Z", grad("#DDA36E", C.wood), { sh: 2 }), P("M272,285C296,280 388,280 412,285C416,293 416,301 412,308C388,313 296,313 272,308C268,301 268,293 272,285Z", C.cream, { sh: 0 }), word("Көктем", 342, 305, 28, C.greenX));
}
export function fence(x, y, cnt, s = 1) {
  let o = P(rrect(-4, -30, cnt * 17 + 2, 5, 2), "#F6E6C6") + P(rrect(-4, -15, cnt * 17 + 2, 5, 2), "#F6E6C6");
  for (let i = 0; i < cnt; i++) o += P(`M${i * 17},2V-35L${i * 17 + 5.5},-42L${i * 17 + 11},-35V2Z`, C.white);
  return G(at(x, y, s), o);
}

/* ---------- Предметы ---------- */
export function apple(x, y, s, c = C.coral, rot = 0) {
  return G(at(x, y, s, rot), P("M0,-24C-12,-34 -36,-28 -35,-2C-34,22 -16,34 0,27C16,34 34,22 35,-2C36,-28 12,-34 0,-24Z", grad(lt(c, 0.12), dk(c, 0.08)), { sh: 2 }),
    F("M20,-26C38,-16 38,16 14,30C28,10 30,-10 20,-26Z", C.dark, 0.13), F("M-25,-8C-25,-18 -18,-23 -12,-22C-18,-16 -19,-8 -20,0C-23,0 -25,-3 -25,-8Z", "#fff", 0.55), F("M-9,-24Q0,-16 9,-24Q0,-20 -9,-24Z", C.dark, 0.35), S("M0,-22C0,-32 3,-38 6,-42", C.woodD, 3.4), leaf(3, -32, 24, 62, C.green, { sh: 1, veins: false }));
}
export function pear(x, y, s, c = "#CFE05A", rot = 0) {
  return G(at(x, y, s, rot), P("M0,-50C-14,-50 -15,-34 -18,-20C-22,-4 -36,4 -33,24C-30,44 -12,46 0,43C12,46 30,44 33,24C36,4 22,-4 18,-20C15,-34 14,-50 0,-50Z", grad(lt(c, 0.25), dk(c, 0.04)), { sh: 2 }),
    F("M12,-40C18,-14 40,4 32,28C28,42 12,45 6,44C26,30 22,0 12,-40Z", C.dark, 0.12), O(18, 22, 9, C.coral, 0.22, 13), F("M-22,16C-22,6 -14,-2 -12,-10C-12,2 -16,10 -16,22C-20,24 -22,21 -22,16Z", "#fff", 0.5), S("M0,-48C0,-56 -3,-62 -6,-65", C.woodD, 3.4), leaf(-2, -56, 22, 58, C.green, { sh: 1, veins: false }));
}
export function strawberry(x, y, s, rot = 0) {
  let sd = ""; [[-10, -4], [0, -8], [10, -4], [-6, 6], [6, 6], [0, 16], [-13, 4], [13, 4]].forEach(([a, b]) => { sd += O(a, b, 1.4, "#FFE9A8", 1, 2.2); });
  return G(at(x, y, s, rot), P("M0,30C-14,24 -24,4 -20,-8C-16,-18 -6,-16 0,-13C6,-16 16,-18 20,-8C24,4 14,24 0,30Z", grad("#FF6F66", "#E03A42")), sd, P("M0,-12C-6,-6 -14,-6 -18,-10C-12,-12 -10,-16 -8,-18C-4,-16 -2,-18 0,-24C2,-18 4,-16 8,-18C10,-16 12,-12 18,-10C14,-6 6,-6 0,-12Z", grad(C.green, C.greenD)));
}
export const blueberry = (x, y, s) => G(at(x, y, s), P(circ(0, 0, 11), grad("#7B8FE0", "#4656A8")), F("M0,-8L2,-4L6,-5L4,-1L6,3L1,2L-2,5L-2,0L-6,-2L-2,-4Z", "#2F3B80", 0.75), O(-5, -4, 2.4, "#fff", 0.6));
export function basket(x, y, s) {
  const b = "M-92,-62L92,-62C88,-30 82,-6 72,12C40,22 -40,22 -72,12C-82,-6 -88,-30 -92,-62Z";
  def(`<clipPath id="bk"><path d="${b}"/></clipPath>`);
  let w = "";
  for (let r = 0; r < 7; r++) for (let i = -7; i < 8; i++) { const X = i * 26 + (r % 2 ? 13 : 0), Y = -62 + r * 12; w += `<rect x="${X}" y="${Y}" width="24" height="11" rx="5" fill="${(i + r) % 2 ? "#E2A868" : "#D2934F"}" stroke="#9E6539" stroke-opacity=".45"/>`; }
  return { back: G(at(x, y, s), S("M-74,-62C-70,-172 70,-172 74,-62", "#9E6539", 13), S("M-74,-62C-70,-172 70,-172 74,-62", "#D9A063", 9), S("M-73,-72C-66,-166 66,-166 73,-72", "#F3C994", 2.5, 0.8)),
    front: G(at(x, y, s), P(b, "#C98B57", { sh: 3 }), `<g clip-path="url(#bk)">${w}<path d="M30,-62L92,-62L72,20L10,24Z" fill="#153F37" opacity=".08"/></g>`, P("M-100,-72C-60,-78 60,-78 100,-72C104,-66 104,-58 100,-54C60,-48 -60,-48 -100,-54C-104,-58 -104,-66 -100,-72Z", grad("#EDBE85", "#D2934F"), { sh: 2 }), S(Array.from({ length: 13 }, (_, i) => `M${-90 + i * 15},-52l8,-21`).join(""), "#9E6539", 1.8, 0.45)) };
}
export function wateringCan(x, y, s, c = C.coral) {
  return G(at(x, y, s), S("M32,-52C70,-58 72,-6 34,-10", dk(c, 0.18), 9), S("M32,-54C68,-60 70,-8 34,-12", lt(c, 0.2), 3.5),
    P("M-30,-34L-66,-66L-58,-74L-26,-52Z", grad(c, dk(c, 0.1))), P("M-76,-66C-72,-76 -62,-84 -54,-86L-50,-74C-56,-70 -62,-66 -66,-58Z", dk(c, 0.1)),
    P("M-36,-62H36C40,-40 40,-16 34,2C14,8 -14,8 -34,2C-40,-16 -40,-40 -36,-62Z", grad(lt(c, 0.15), c), { sh: 2 }), P("M-40,-68C-14,-74 14,-74 40,-68V-58C14,-53 -14,-53 -40,-58Z", lt(c, 0.25)), blossom(0, -26, 16, C.cream, 12));
}
export function pencil(x, y, len, rot, c) {
  return G(at(x, y, 1, rot), P(`M-9,0V${-len}H9V0Z`, c, { sh: 2 }), F(`M-9,0V${-len}H-3V0Z`, "#fff", 0.28), F(`M4,0V${-len}H9V0Z`, C.dark, 0.15), P(`M-9,${-len}L0,${-len - 24}L9,${-len}Q4.5,${-len - 5} 0,${-len}Q-4.5,${-len - 5} -9,${-len}Z`, "#F7DDB4"), F(`M-3.4,${-len - 15}L0,${-len - 24}L3.4,${-len - 15}Z`, dk(c, 0.2)), P("M-9,0H9V8H-9Z", "#D8DDE0"), P("M-9,8H9V16Q0,22 -9,16Z", C.pinkD));
}
export function openBook(x, y, s, cover = C.coral) {
  const pg = (f) => G(`scale(${f},1)`,
    P("M0,-4C36,-34 104,-36 150,-18V70C104,54 36,56 0,84Z", dk(cover, 0.05), { sh: 2 }), P("M0,-6C36,-34 100,-36 144,-20V60C100,46 36,48 0,74Z", "#F3E2BD"), P("M0,-8C34,-38 98,-40 138,-24V54C98,40 34,42 0,68Z", grad("#FFFDF5", "#FFF1D2")));
  return G(at(x, y, s), pg(-1), pg(1), S("M0,-8V68", "#D9C08E", 2.4, 0.8));
}
