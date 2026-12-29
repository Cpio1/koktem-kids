/* Мини-библиотека «бумажной аппликации»: слои с тенью, светлым срезом бумаги и зерном. */
import { readFileSync } from "node:fs";
import sharp from "sharp";

const font = JSON.parse(readFileSync(new URL("./glyphs.json", import.meta.url), "utf8"));

export const C = {
  sky: "#87D8FF", skyL: "#DDF5FF", skyD: "#4BB4E6", green: "#78C960", greenD: "#4FA64A", greenX: "#2F7F4A",
  lime: "#B8E986", mint: "#A8E6CF", mintD: "#5CC2A2", teal: "#2A9C86", yellow: "#FFD354", yellowD: "#F5B32E",
  coral: "#FF715B", coralD: "#E2513D", peach: "#FFB882", orange: "#FF9A45", pink: "#FFB7CE", pinkD: "#F58CB0",
  cream: "#FFFAEE", paper: "#FFF1D2", dark: "#153F37", white: "#FFFFFF", wood: "#C98B57", woodD: "#9E6539", soil: "#8A5A3C",
};

/** Детерминированный генератор: иллюстрации одинаковы при каждом запуске. */
export function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const n = (v) => String(Math.round(v * 10) / 10);
const hex = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
export const mix = (a, b, t) =>
  "#" + hex(a).map((v, i) => Math.round(v + (hex(b)[i] - v) * t).toString(16).padStart(2, "0")).join("");
export const dk = (c, t = 0.18) => mix(c, "#153F37", t);
export const lt = (c, t = 0.3) => mix(c, "#FFFFFF", t);

/** Плавная кривая через точки (Catmull–Rom → Безье). */
export function curve(pts, closed = true, k = 6) {
  const L = pts.length;
  const at = (i) => (closed ? pts[(i + L) % L] : pts[Math.max(0, Math.min(L - 1, i))]);
  let d = `M${n(pts[0][0])},${n(pts[0][1])}`;
  for (let i = 0; i < (closed ? L : L - 1); i++) {
    const [a, b, c, e] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
    d += `C${n(b[0] + (c[0] - a[0]) / k)},${n(b[1] + (c[1] - a[1]) / k)} ${n(c[0] - (e[0] - b[0]) / k)},${n(c[1] - (e[1] - b[1]) / k)} ${n(c[0])},${n(c[1])}`;
  }
  return d + (closed ? "Z" : "");
}

let grads = new Map();
export function grad(c1, c2, dir = "v") {
  const key = `${c1}${c2}${dir}`;
  if (!grads.has(key)) grads.set(key, { id: `l${grads.size}`, c1, c2, dir });
  return `url(#${grads.get(key).id})`;
}
let extraDefs = "";
export const def = (s) => { extraDefs += s; };

/** Бумажный слой. sh: 0 — без тени, 1–3 — высота над листом. */
export function P(d, fill, { sh = 1, edge = 0.4, grain = true, t = "" } = {}) {
  return `<g${t ? ` transform="${t}"` : ""}${sh ? ` filter="url(#s${sh})"` : ""}><path d="${d}" fill="${fill}"/>${grain ? `<path d="${d}" fill="url(#g)"/>` : ""}${edge ? `<path d="${d}" fill="none" stroke="#fff" stroke-opacity="${edge}" stroke-width="1.2"/>` : ""}</g>`;
}
export const G = (t, ...c) => `<g transform="${t}">${c.join("")}</g>`;
export const at = (x, y, s = 1, r = 0, flip = false) =>
  `translate(${n(x)},${n(y)})${r ? ` rotate(${n(r)})` : ""}${s !== 1 || flip ? ` scale(${flip ? -s : s},${s})` : ""}`;
export const F = (d, fill, o = 1) => `<path d="${d}" fill="${fill}"${o < 1 ? ` opacity="${o}"` : ""}/>`;
export const S = (d, stroke, w = 2, o = 1) =>
  `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${o < 1 ? ` opacity="${o}"` : ""}/>`;
export const O = (x, y, r, fill, o = 1, ry = r) =>
  `<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(r)}" ry="${n(ry)}" fill="${fill}"${o < 1 ? ` opacity="${o}"` : ""}/>`;
export const circ = (x, y, r, ry = r) => `M${n(x - r)},${n(y)}a${n(r)},${n(ry)} 0 1 0 ${n(2 * r)},0a${n(r)},${n(ry)} 0 1 0 ${n(-2 * r)},0Z`;
export const rrect = (x, y, w, h, r) =>
  `M${x + r},${y}h${w - 2 * r}q${r},0 ${r},${r}v${h - 2 * r}q0,${r} ${-r},${r}h${-(w - 2 * r)}q${-r},0 ${-r},${-r}v${-(h - 2 * r)}q0,${-r} ${r},${-r}Z`;
export const arch = (x, y, w, h) => `M${x},${y + h}V${y + w / 2}a${w / 2},${w / 2} 0 0 1 ${w},0V${y + h}Z`;

/** Текст контурами: не зависит от шрифта на устройстве. */
export function word(text, x, y, size, fill) {
  const k = size / font.upm;
  let cx = 0, out = "";
  const total = [...text].reduce((s, ch) => s + font.glyphs[ch].w, 0);
  for (const ch of text) {
    out += `<path transform="translate(${cx},0)" d="${font.glyphs[ch].d}"/>`;
    cx += font.glyphs[ch].w;
  }
  return `<g transform="translate(${n(x - (total * k) / 2)},${n(y)}) scale(${k.toFixed(4)},${(-k).toFixed(4)})" fill="${fill}">${out}</g>`;
}
export const glyph = (ch) => font.glyphs[ch];

let grainUri = "";
export async function prepare() {
  const s = 64, r = rng(7), px = Buffer.alloc(s * s * 4);
  for (let i = 0; i < s * s; i++) {
    const v = r(), light = v > 0.5;
    const alpha = Math.floor(Math.abs(v - 0.5) * 2 * 5) * 4;
    px.set(light ? [255, 255, 255, alpha] : [70, 50, 20, Math.round(alpha * 0.7)], i * 4);
  }
  const png = await sharp(px, { raw: { width: s, height: s, channels: 4 } }).png({ palette: true, colours: 10 }).toBuffer();
  grainUri = `data:image/png;base64,${png.toString("base64")}`;
}

export function doc(w, h, draw, { par = "" } = {}) {
  grads = new Map();
  extraDefs = "";
  const body = draw();
  const shadow = (id, dy, b, o) =>
    `<filter id="${id}" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="${dy}" stdDeviation="${b}" flood-color="#0E3A34" flood-opacity="${o}"/></filter>`;
  const g = [...grads.values()].map(({ id, c1, c2, dir }) =>
    `<linearGradient id="${id}" x1="0" y1="0" x2="${dir === "v" ? 0 : 1}" y2="${dir === "h" ? 0 : 1}"><stop stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient>`).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"${par ? ` preserveAspectRatio="${par}"` : ""}><defs>${shadow("s1", 1.5, 1.4, 0.22)}${shadow("s2", 3, 3, 0.24)}${shadow("s3", 6, 6, 0.24)}<pattern id="g" width="64" height="64" patternUnits="userSpaceOnUse"><image href="${grainUri}" width="64" height="64"/></pattern>${g}${extraDefs}</defs>${body}</svg>`;
}
