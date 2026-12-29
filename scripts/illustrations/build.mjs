/*
 * Сборка иллюстраций: npm run illustrations
 * Векторные исходники сохраняются в illustrations/, на сайт идут WebP (1x и 2x):
 * тени и зерно бумаги в SVG слишком тяжелы для отрисовки на телефонах.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import { C, G, P, F, S, O, at, circ, curve, def, dk, doc, glyph, grad, lt, mix, prepare, rng, rrect } from "./lib.mjs";
import * as p from "./parts.mjs";

const src = new URL("../../illustrations/", import.meta.url);
const out = new URL("../../public/images/illustrations/", import.meta.url);
mkdirSync(src, { recursive: true });
mkdirSync(out, { recursive: true });
const jobs = [];
await prepare();
const save = (name, svg) => {
  const source = new URL(`${name}.svg`, src);
  const file = (k) => fileURLToPath(new URL(`${name}@${k}x.webp`, out));
  if (existsSync(source) && readFileSync(source, "utf8") === svg && existsSync(file(1)) && existsSync(file(2))) return;
  jobs.push(async () => {
    const width = Number(svg.match(/width="(\d+)"/)[1]);
    const big = await sharp(Buffer.from(svg), { density: 144, unlimited: true }).resize({ width: width * 2 }).png({ compressionLevel: 1 }).toBuffer();
    for (const k of [2, 1]) await sharp(big).resize({ width: width * k }).webp({ quality: 84, alphaQuality: 90 }).toFile(file(k));
    writeFileSync(source, svg);
    console.log(name);
  });
};
/** Скругляет низ сцены, чтобы поляна читалась как островок. */
const island = (w, h, body, r = 0.24) => {
  def(`<clipPath id="isl"><path d="M0,-20H${w}V${h * (1 - r)}C${w},${h * 0.965} ${w * 0.86},${h} ${w / 2},${h}C${w * 0.14},${h} 0,${h * 0.965} 0,${h * (1 - r)}Z"/></clipPath>`);
  return `<g clip-path="url(#isl)">${body}</g>`;
};
const row = (cnt, f) => Array.from({ length: cnt }, (_, i) => f(i)).join("");
const TUL = [C.coral, C.yellow, C.pinkD, C.orange, "#C77BD8", C.coral, C.white];

/* --- Главный экран --- */
save("hero-house", doc(680, 560, () => [
  p.blossomTree(112, 456, 1.12), p.roundTree(602, 456, 1.06), p.roundTree(548, 440, 0.8, C.lime),
  P(curve([[2, 566], [22, 492], [110, 446], [240, 430], [380, 428], [540, 436], [636, 466], [668, 520], [678, 566], [600, 620], [80, 620]]), grad("#9ADB74", C.green), { sh: 2 }),
  p.fence(50, 470, 5, 0.86), p.fence(586, 470, 4, 0.86),
  p.house(342, 446),
  P("M308,462C330,456 362,456 380,462C392,490 344,506 372,532C380,546 392,556 402,570H226C222,540 284,520 296,500C304,486 300,472 308,462Z", grad("#FFEFC9", "#F6D79C"), { sh: 1 }),
  O(330, 478, 8, "#E8C78A", 0.6, 3), O(318, 512, 11, "#E8C78A", 0.6, 4), O(300, 540, 13, "#E8C78A", 0.6, 4),
  p.bush(250, 462, 0.62), p.bush(436, 464, 0.66, C.green), p.bush(150, 466, 0.6, C.green), p.bush(560, 470, 0.6),
  p.tulip(196, 500, 0.5, C.coral, -6), p.tulip(216, 506, 0.56, C.yellow, 4), p.tulip(446, 506, 0.54, C.pinkD, -4), p.tulip(466, 500, 0.48, C.coral, 6),
  p.butterfly(520, 196, 0.62, 18), p.butterfly(268, 88, 0.5, -20, C.skyD, C.pink),
].join("")));

function hillStrip(w, h, seed, cols, flowers, sMin, sMax) {
  const r = rng(seed); let o = "";
  cols.forEach((c, i) => {
    const base = h * (0.2 + (i * 0.62) / cols.length), pts = [];
    for (let x = -80; x <= w + 160; x += 200) pts.push([x, base + Math.sin(x / (190 + i * 60) + i * 2 + seed) * h * 0.09 + (r() - 0.5) * h * 0.05]);
    const d = curve([...pts], false) + `L${w + 200},${h + 40}L-100,${h + 40}Z`;
    o += P(d, grad(lt(c, 0.18), c), { sh: 3 });
    if (i < cols.length - 1) for (let k = 0; k < 9; k++) o += p.grass(r() * w, base + h * 0.12 + r() * h * 0.1, 0.55 + r() * 0.3, dk(c, 0.1), k + seed);
  });
  for (let k = 0; k < flowers; k++) {
    const x = (w / flowers) * (k + 0.2 + r() * 0.6), s = sMin + r() * (sMax - sMin), y = h + 4 - r() * h * 0.1;
    o += k % 5 === 3 ? p.daisy(x, y, 62 * s, 17 * s, (r() - 0.5) * 16) : p.tulip(x, y, s, TUL[Math.floor(r() * TUL.length)], (r() - 0.5) * 14, r() > 0.5);
    if (k % 2) o += p.grass(x + 24, h + 2, 0.9, C.greenX, k);
  }
  return o;
}
save("hills-hero", doc(1920, 300, () => hillStrip(1920, 300, 4, ["#A5E07C", "#8CD36B", C.green], 34, 0.62, 1.05)));
save("hills-contact", doc(1920, 260, () => hillStrip(1920, 260, 9, ["#A5E07C", C.green], 14, 0.4, 0.62)));
save("lawn", doc(1920, 110, () => {
  const r = rng(12); let o = P("M-20,50" + row(49, (i) => `Q${i * 40 + 6},${14 + r() * 22} ${i * 40 + 20},${34 + r() * 14}`) + "V150H-20Z", C.greenD, { sh: 2 }) + P("M-20,80" + row(34, (i) => `Q${i * 60 + 6},${46 + r() * 20} ${i * 60 + 40},${72 + r() * 12}`) + "V150H-20Z", "#11654F", { sh: 2, grain: false, edge: 0.2 });
  for (let k = 0; k < 26; k++) { const x = 74 * k + r() * 40; o += k % 3 === 0 ? p.daisy(x, 112, 44, 13, (r() - 0.5) * 14) : k % 3 === 1 ? p.tulip(x, 112, 0.6 + r() * 0.2, TUL[k % 7], (r() - 0.5) * 12) : p.grass(x, 110, 1.3, C.greenX, k); }
  return o;
}));

save("kite", doc(200, 420, () => p.kite(100, 112)));
save("cloud", doc(240, 120, () => p.cloud(120, 76)));
save("butterfly", doc(110, 90, () => p.butterfly(55, 48, 1, 14)));
save("butterfly-blue", doc(110, 90, () => p.butterfly(55, 48, 1, -14, C.skyD, C.pink)));
save("swallow", doc(170, 130, () => p.swallow(100, 60, 1)));
save("ladybug", doc(48, 56, () => p.ladybug(24, 30, 1)));
save("chick", doc(240, 270, () => p.chick(120, 146)));
save("sprout", doc(240, 240, () => p.sprout(120, 214) + p.drop(62, 74, 0.8)));
save("tulips", doc(170, 130, () => p.tulip(48, 128, 1, C.coral, -12) + p.tulip(122, 128, 0.94, C.pinkD, 12) + p.tulip(85, 130, 1.08, C.yellow)));
save("branch", doc(220, 130, () => S("M6,118C60,96 120,70 206,20", C.woodD, 6) + S("M6,116C60,94 120,68 206,18", C.wood, 2.4) + p.leaf(60, 96, 46, -30, C.green) + p.leaf(96, 80, 42, 100, C.greenD) + p.leaf(140, 58, 46, -20, C.lime) + p.leaf(176, 38, 38, 95, C.green) + p.blossom(48, 100, 18, C.pink) + p.blossom(116, 72, 22, "#FFD9E5", 20) + p.blossom(158, 46, 17, C.pink, 40) + p.blossom(204, 20, 14, "#FFD9E5")));

/* --- О нас: раскрытая книга, из которой вырастает весна --- */
save("about-book", doc(620, 566, () => [
  p.cloud(110, 110, 0.7), p.cloud(520, 78, 0.6), p.rainbow(310, 330, 222, 17), p.sun(456, 128, 32),
  P(curve([[70, 372], [130, 304], [220, 284], [320, 300], [420, 280], [510, 306], [556, 372], [310, 420]]), grad("#A9E27F", C.green), { sh: 2 }),
  p.blossomTree(148, 330, 0.94), p.roundTree(486, 330, 0.92),
  G("translate(312,338) scale(.62) translate(-342,-440)", G("translate(342,440)", p.house(0, 0))),
  P(curve([[60, 392], [150, 342], [250, 350], [330, 344], [420, 352], [480, 340], [566, 392], [310, 430]]), grad("#8AD36C", C.greenD), { sh: 2 }),
  p.openBook(310, 394, 1.86, C.coral),
  P("M96,366C160,338 250,352 310,384C370,352 460,338 524,366C470,372 380,380 310,404C240,380 150,372 96,366Z", grad("#A9E27F", C.green), { sh: 2 }),
  p.tulip(124, 376, 0.72, C.coral, -8), p.tulip(156, 380, 0.82, C.yellow, 5), p.daisy(200, 384, 44, 15, -5), p.tulip(424, 384, 0.72, C.pinkD, -5), p.tulip(462, 380, 0.84, C.coral, 6), p.daisy(500, 374, 42, 14, 8), p.grass(236, 388, 0.9), p.grass(388, 390, 0.9, C.greenD, 5),
  S("M92,428C140,408 200,408 246,424M92,450C140,430 200,430 246,446M374,424C420,408 480,408 528,428M374,446C420,430 480,430 528,450", "#E2CB98", 4, 0.9), p.butterfly(330, 52, 0.72, -16, C.coral, C.yellow),
].join("")));

/* --- Характеристики --- */
save("fact-groups", doc(120, 120, () => S("M60,112C58,90 62,78 60,60", C.greenX, 6) + p.leaf(60, 78, 66, -48, C.green, { w: 0.42, sh: 2 }) + p.leaf(60, 72, 66, 42, C.yellowD, { w: 0.42, sh: 2 }) + p.ladybug(36, 48, 0.6, -40)));
save("fact-age", doc(120, 120, () => p.leaf(42, 98, 40, -70, C.green) + p.leaf(80, 98, 40, 70, C.green) + p.leaf(60, 104, 34, 8, C.greenD) + p.blossom(38, 60, 29, C.pinkD, 0, 2) + p.blossom(84, 54, 26, C.yellow, 20, 2) + p.daisyHead(64, 84, 22) + p.blossom(62, 26, 18, C.coral, 30, 2)));
save("fact-language", doc(120, 120, () => p.openBook(60, 66, 0.37, C.teal) + S("M22,64Q36,56 50,62M22,74Q36,66 50,72M70,62Q84,56 98,64", "#CDB27C", 2.6) + p.leaf(80, 60, 38, 22, C.green) + p.blossom(60, 32, 18, C.pink, 0, 2) + p.leaf(44, 56, 30, -26, C.lime)));
save("fact-week", doc(120, 120, () => P(rrect(17, 24, 86, 80, 12), "#E9D9B4", { sh: 2, t: "rotate(-4 60 60)" }) + P(rrect(17, 22, 86, 78, 12), C.white, { sh: 2 }) + P("M17,46V34Q17,22 29,22H91Q103,22 103,34V46Z", grad("#FF8C76", C.coral)) + S("M38,14V30M82,14V30", C.dark, 5) +
  row(5, (i) => { const x = [34, 60, 86, 46, 74][i], y = i < 3 ? 61 : 84; return P(circ(x, y, 9), [C.yellow, C.green, C.skyD, C.pinkD, C.orange][i]) + S(`M${x - 4},${y}l3,3.4l5.4,-6.4`, "#fff", 2.6); })));
save("fact-food", doc(120, 120, () => P(circ(60, 68, 50, 42), C.white, { sh: 3 }) + P(circ(60, 67, 38, 31), grad("#DDF5FF", "#C5EBFB"), { sh: 0 }) + p.pear(44, 56, 0.62, "#CFE05A", -10) + p.apple(74, 60, 0.68) + p.strawberry(48, 86, 0.56, -20) + p.blueberry(68, 88, 0.7) + p.blueberry(82, 84, 0.62)));

/* --- Группы --- */
save("group-balapan", doc(340, 330, () => island(340, 330, [
  p.sun(278, 62, 27),
  P(curve([[-20, 300], [70, 262], [180, 254], [290, 264], [370, 304], [340, 380], [0, 380]]), grad("#C5EA8C", C.green), { sh: 2 }),
  p.daisy(44, 296, 66, 21, -10), p.daisy(300, 300, 58, 19, 10), p.chick(170, 178, 0.98, { feet: false }),
  P("M76,212L96,232L114,208L134,236L154,210L174,238L194,210L214,236L232,208L248,232L266,212C268,268 232,306 170,306C110,306 74,268 76,212Z", grad("#FFFDF3", "#F6E4BE"), { sh: 3 }),
  F("M248,232L266,212C268,268 232,306 170,306C220,296 246,268 248,232Z", C.dark, 0.1), O(120, 262, 5, "#EBCB92", 0.9, 4), O(206, 274, 6, "#EBCB92", 0.9, 5), O(158, 284, 4, "#EBCB92", 0.9, 3), O(228, 250, 4, "#EBCB92", 0.9, 3),
  P("M34,316L48,300L62,316L78,298L94,318C88,330 44,332 34,316Z", grad("#FFFDF3", "#F6E4BE"), { sh: 2 }),
  p.grass(112, 318, 1.1, C.greenD, 3), p.grass(238, 318, 1.2, C.greenD, 8), p.daisyHead(272, 306, 13), p.grass(312, 318, 0.9, C.greenX, 5), p.butterfly(58, 98, 0.66, -16, C.coral, C.orange),
].join(""))));
save("group-balausa", doc(340, 330, () => island(340, 330, [
  P(curve([[-20, 300], [70, 266], [180, 254], [290, 266], [370, 304], [340, 380], [0, 380]]), grad("#8FDDB9", C.mintD), { sh: 2 }),
  p.sprout(168, 288, 1.3), p.drop(82, 120, 0.9), p.ladybug(236, 104, 0.8, 52),
  p.wateringCan(276, 306, 0.82), p.tulip(40, 312, 0.86, C.pinkD, -8), p.tulip(70, 318, 0.7, C.yellow, 6), p.blossom(104, 306, 14, "#FFD9E5"), p.grass(206, 318, 1.1, C.greenX, 3), p.grass(18, 318, 1, C.greenX, 7), p.leaf(214, 322, 32, 52, C.lime), p.leaf(96, 324, 30, -60, C.lime),
].join(""))));

/* --- Питание --- */
save("picnic", doc(680, 500, () => {
  const bl = "M112,300C200,290 480,290 568,300C594,340 628,392 652,440C560,466 120,466 28,440C52,392 86,340 112,300Z";
  def(`<clipPath id="bl"><path d="${bl}"/></clipPath>`);
  let ging = "";
  const X = (u, v) => 340 + (u - 0.5) * (470 + v * 190), Y = (v) => 286 + v * 180;
  for (let i = 0; i < 16; i += 2) ging += `<path d="M${X(i / 16, 0)},${Y(0)}L${X((i + 1) / 16, 0)},${Y(0)}L${X((i + 1) / 16, 1)},${Y(1)}L${X(i / 16, 1)},${Y(1)}Z" fill="${C.coral}" opacity=".55"/>`;
  for (let j = 0; j < 8; j += 2) ging += `<rect x="0" y="${Y(Math.pow(j / 8, 1.15))}" width="680" height="${Y(Math.pow((j + 1) / 8, 1.15)) - Y(Math.pow(j / 8, 1.15))}" fill="${C.coral}" opacity=".55"/>`;
  const five = glyph("5"), k = 0.33;
  const fg = (dx, dy, fill) => `<g transform="translate(${322 + dx},${302 + dy}) scale(${k},${-k})"><path d="${five.d}" fill="${fill}"/></g>`;
  const b = p.basket(180, 352, 1.06);
  return island(680, 500, [
    P(curve([[-20, 420], [40, 290], [160, 224], [330, 200], [500, 222], [640, 292], [700, 420], [600, 520], [80, 520]]), grad("#B7E889", C.green), { sh: 2 }),
    p.blossomTree(596, 290, 0.92), p.roundTree(68, 286, 0.86),
    P(bl, C.cream, { sh: 3 }), `<g clip-path="url(#bl)">${ging}</g>`, S("M40,436C130,460 550,460 640,436", "#fff", 3, 0.8),
    `<g filter="url(#s3)">${fg(9, 9, C.coralD)}${fg(0, 0, C.cream)}</g>`, `<g filter="url(#s1)">${fg(5, 4, C.coral)}</g>`,
    p.leaf(352, 72, 52, -34, C.green, { sh: 2 }), p.leaf(368, 72, 46, 30, C.lime, { sh: 2 }), p.blossom(360, 74, 21, C.pink, 0, 2),
    b.back, p.leaf(120, 288, 54, -50, C.greenD, { sh: 2 }), p.leaf(246, 288, 50, 48, C.green, { sh: 2 }), p.pear(144, 262, 0.98, "#CFE05A", -12), p.apple(196, 266, 1.02), p.apple(232, 278, 0.78, "#9CCB4B", 10), p.strawberry(168, 288, 0.9, 10), b.front,
    P(circ(494, 392, 84, 40), C.white, { sh: 3 }), P(circ(494, 389, 62, 27), grad("#CDEFFF", C.sky), { sh: 0 }),
    p.apple(468, 366, 0.72, C.coral, -8), p.pear(510, 356, 0.7, "#F0CF4A", 12), p.strawberry(538, 382, 0.72, 20), p.blueberry(494, 394, 0.82), p.blueberry(512, 398, 0.74), p.blueberry(477, 399, 0.7),
    P("M578,336H634C634,366 630,388 624,398C612,404 600,404 588,398C582,388 578,366 578,336Z", grad("#FFE07A", C.yellow), { sh: 2 }), S("M634,348C658,346 656,382 628,380", C.yellowD, 7), P(circ(606, 336, 28, 8), "#FFF3BF"), P(circ(606, 337, 22, 5), C.white, { sh: 0 }), p.leaf(606, 388, 26, 0, C.green, { veins: false }),
    p.strawberry(330, 428, 0.86, -28), p.strawberry(366, 432, 0.74, 24), p.blueberry(302, 436, 0.9), p.leaf(398, 446, 34, 70, C.greenD), p.apple(82, 412, 0.72, "#FF8A55", 6),
    p.daisy(104, 484, 40, 16, -4), p.daisy(584, 484, 40, 16, 6), p.tulip(136, 492, 0.62, C.pinkD, 6), p.grass(550, 490, 1), p.butterfly(238, 118, 0.8, -14, C.skyD, C.pink), p.ladybug(424, 418, 0.62, 60),
  ].join(""));
}));

/* --- Родителям --- */
save("pencils", doc(190, 210, () => p.pencil(62, 184, 118, -20, C.coral) + p.pencil(96, 188, 138, 0, C.skyD) + p.pencil(128, 184, 112, 20, C.green) + p.leaf(66, 196, 52, -72, C.greenD, { sh: 2 }) + p.leaf(128, 196, 48, 72, C.lime, { sh: 2 }) + p.blossom(96, 184, 24, C.yellow, 0, 2)));
save("backpack", doc(230, 240, () => [
  p.leaf(44, 218, 60, -40, C.greenD, { sh: 2 }), p.leaf(188, 218, 58, 42, C.green, { sh: 2 }),
  S("M84,48C84,6 146,6 146,48", C.teal, 11), p.pencil(150, 70, 34, 14, C.yellow), p.tulip(84, 84, 0.72, C.coral, -12),
  P("M44,92C44,48 74,38 115,38C156,38 186,48 186,92V190Q186,218 158,218H72Q44,218 44,190Z", grad("#7FD3FA", C.skyD), { sh: 3 }), F("M160,48C178,58 186,72 186,92V190Q186,218 158,218H140C168,200 172,100 160,48Z", C.dark, 0.1),
  P("M44,96C44,50 74,38 115,38C156,38 186,50 186,96C160,116 70,116 44,96Z", grad("#A5E3FF", C.sky), { sh: 2 }), P(rrect(64, 134, 102, 68, 18), grad("#FFE07A", C.yellow), { sh: 2 }), S("M76,152H154", C.yellowD, 3), P(rrect(106, 98, 18, 26, 6), C.coral), p.blossom(115, 178, 18, C.white, 0, 1), p.butterfly(30, 60, 0.5, -14, C.coral, C.yellow),
].join("")));

/* --- Галерея --- */
save("camera", doc(480, 380, () => [
  S("M96,170C10,60 120,14 200,46C262,70 330,14 392,54C440,86 420,140 386,168", C.teal, 12), S("M96,170C10,60 120,14 200,46C262,70 330,14 392,54C440,86 420,140 386,168", C.mint, 4),
  P(rrect(42, 196, 140, 128, 8), C.white, { sh: 2, t: "rotate(-14 110 260)" }), P(rrect(54, 208, 116, 88, 4), grad(C.sky, "#C9EFFF"), { sh: 0, t: "rotate(-14 110 260)" }),
  P(rrect(302, 200, 138, 128, 8), C.white, { sh: 2, t: "rotate(13 372 262)" }), P(rrect(314, 212, 114, 88, 4), grad("#FFE9A8", C.yellow), { sh: 0, t: "rotate(13 372 262)" }),
  p.leaf(76, 330, 76, -58, C.greenD, { sh: 2 }), p.leaf(402, 332, 76, 56, C.green, { sh: 2 }),
  P("M176,132L194,100Q198,94 206,94H276Q284,94 288,100L306,132Z", grad("#FF8C76", C.coral), { sh: 2 }), P(rrect(116, 108, 42, 24, 8), C.yellow, { sh: 1 }),
  P(rrect(84, 124, 314, 192, 34), grad("#FF8C76", C.coral), { sh: 3 }), P("M84,196H398V260H84Z", C.cream, { sh: 1 }), F("M362,124Q398,126 398,160V282Q398,316 362,316C382,260 382,180 362,124Z", C.dark, 0.1),
  P(circ(241, 222, 82), C.white, { sh: 3 }), P(circ(241, 222, 68), grad("#3E7F73", C.dark), { sh: 1 }), P(circ(241, 222, 50), grad("#8EDCFF", "#2E86B8"), { sh: 0 }), P(curve([[196, 238], [220, 226], [246, 236], [270, 224], [287, 240], [262, 268], [222, 268]]), C.green, { sh: 0, edge: 0.3 }), p.sun(258, 200, 9), F("M206,214C208,196 220,184 236,180C224,192 216,204 214,222Z", "#fff", 0.75), O(222, 236, 5, "#fff", 0.6),
  P(rrect(330, 142, 48, 30, 9), grad("#E7F8FF", "#A9DDF3")), F("M336,166L352,144L362,144L346,168Z", "#fff", 0.7), O(118, 156, 12, C.yellow), O(116, 153, 4, "#fff", 0.7),
  p.blossom(92, 312, 28, C.pink, 0, 2), p.daisyHead(132, 328, 21), p.blossom(392, 316, 26, C.yellow, 20, 2), p.tulip(360, 352, 0.82, C.pinkD, 12), p.butterfly(420, 116, 0.8, 18, C.skyD, C.yellow),
].join("")));

/* --- Документы --- */
save("folder", doc(460, 370, () => {
  const sheet = (x, y, r, tab) => G(at(x, y, 1, r), P(rrect(-70, -170, 140, 180, 8), C.white, { sh: 2 }), P(rrect(40, -186, 20, 34, 3), tab), S("M-50,-138H20M-50,-116H48M-50,-96H48M-50,-76H30", "#BFD9CF", 6), p.leaf(36, -30, 30, 20, C.green, { veins: false }));
  return [p.leaf(70, 330, 86, -52, C.greenD, { sh: 2 }), p.leaf(396, 330, 82, 52, C.green, { sh: 2 }), P("M66,118Q66,100 84,100H176L198,124H380Q396,124 396,142V318H66Z", grad(C.yellowD, "#E29A22"), { sh: 3 }), sheet(160, 262, -9, C.coral), sheet(302, 262, 8, C.skyD), sheet(232, 246, 0, C.pinkD),
    P("M44,190Q42,172 60,172H402Q420,172 417,190L398,318Q394,334 378,334H84Q68,334 64,318Z", grad("#FFE07A", C.yellow), { sh: 3 }), P(circ(230, 254, 44), C.cream, { sh: 1 }), p.blossom(230, 254, 32, C.coral, 0, 1), p.blossom(74, 326, 24, C.pink, 0, 2), p.daisyHead(394, 326, 22), p.butterfly(400, 82, 0.78, 14, C.coral, C.pink)].join("");
}));

/* --- Контакты: дорожка к домику --- */
save("contact-path", doc(660, 520, () => island(660, 520, [
  p.cloud(540, 70, 0.66), p.cloud(120, 92, 0.56),
  P(curve([[-30, 350], [70, 262], [200, 232], [330, 250], [460, 214], [600, 240], [700, 330], [640, 420], [40, 420]]), grad("#C2EC95", "#94D872"), { sh: 2 }),
  p.roundTree(92, 288, 0.84, C.lime), p.blossomTree(562, 280, 0.96), p.roundTree(478, 262, 0.62),
  G("translate(338,276) scale(.6)", p.house(0, 0)),
  P(curve([[-40, 440], [80, 330], [220, 306], [400, 300], [560, 320], [700, 400], [660, 600], [0, 600]]), grad("#A0DD78", C.green), { sh: 2 }),
  P("M322,280C334,276 350,276 358,280C372,312 470,322 456,366C440,410 268,404 270,452C272,484 340,504 372,530H150C130,480 150,424 226,396C290,372 372,376 374,352C376,326 316,322 322,280Z", grad("#FFF1CE", "#F3D194"), { sh: 1 }),
  ...[[410, 350, 11], [380, 384, 13], [300, 402, 14], [232, 440, 17], [220, 486, 20], [348, 304, 7]].map(([x, y, r]) => O(x, y, r, "#E3BF80", 0.55, r * 0.4)),
  p.bush(500, 330, 0.7), p.bush(200, 316, 0.6, C.green), p.fence(520, 352, 7, 0.9),
  /* почтовый ящик */
  P("M91,350H105V486H91Z", grad(C.wood, C.woodD, "h"), { sh: 2 }), P("M46,356V312C46,286 66,276 84,276H132C152,276 160,292 160,312V356Z", grad("#5BC3F2", "#2E94CB"), { sh: 3 }), P("M46,356V312C46,274 108,274 108,312V356Z", grad("#8EDCFF", C.skyD), { sh: 1 }), P(rrect(58, 306, 38, 7, 3), C.dark, { edge: 0 }), P("M62,310L66,290H98L92,310Z", C.white), S("M69,292L82,302L95,292", C.coral, 2), S("M138,316V270", C.woodD, 5), P("M138,270H164L158,279L164,288H138Z", grad("#FF8C76", C.coral)), p.blossom(134, 338, 13, C.yellow),
  p.tulip(68, 480, 0.86, C.coral, -6), p.tulip(128, 498, 1.02, C.yellow, 7), p.tulip(440, 470, 0.86, C.pinkD, -6), p.tulip(476, 480, 0.98, C.coral, 5), p.tulip(514, 470, 0.84, C.yellow, 9), p.daisy(560, 478, 58, 19, 6), p.daisy(598, 462, 46, 15, -6), p.grass(400, 482, 1.1), p.grass(588, 486, 1.1, C.greenX, 4), p.grass(96, 498, 1.2, C.greenX, 6), p.butterfly(446, 96, 0.66, 14),
].join(""))));

/* --- Кружки (раздел появится, когда заполнят data/clubs.ts) --- */
save("clubs", doc(260, 240, () => P(curve([[40, 130], [70, 70], [130, 50], [196, 66], [228, 120], [206, 180], [150, 186], [130, 204], [80, 194]]), grad("#F4C48F", C.wood), { sh: 3 }) + O(150, 162, 14, "#FFF1D2") + row(5, (i) => P(circ([78, 104, 144, 184, 196][i], [132, 94, 82, 100, 140][i], 15), [C.coral, C.yellow, C.green, C.skyD, C.pinkD][i])) + p.pencil(208, 212, 96, 24, C.teal) + p.leaf(56, 214, 50, -50, C.green, { sh: 2 }) + p.blossom(66, 206, 22, C.pink, 0, 2)));

/* --- Логотип и иконка: весеннее солнце и два листочка --- */
const logo = () => [
  row(9, (i) => { const a = -80 + i * 20; return `<path transform="translate(50,50) rotate(${a})" d="M-4.6,-27Q0,-${i % 2 ? 44 : 48} 4.6,-27Z" fill="${i % 2 ? C.orange : C.yellowD}"/>`; }),
  `<circle cx="50" cy="50" r="25" fill="${C.yellowD}"/><circle cx="50" cy="50" r="21.5" fill="${C.yellow}"/><path d="M34,44A18,18 0 0 1 47,32" stroke="#FFF3BF" stroke-width="4" stroke-linecap="round" fill="none"/>`,
  `<path d="M50,95C22,96 7,78 6,54C32,52 50,68 50,95Z" fill="${C.green}"/><path d="M50,95C44,76 28,62 6,54C32,52 50,68 50,95Z" fill="#9ADB74"/><path d="M50,95C78,96 93,78 94,54C68,52 50,68 50,95Z" fill="#11654F"/><path d="M50,95C56,76 72,62 94,54C68,52 50,68 50,95Z" fill="${C.greenD}"/>`,
].flat().join("");
const logoSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100">${logo()}</svg>`;
writeFileSync(new URL("logo.svg", src), logoSvg);
writeFileSync(new URL("../../public/icons/logo.svg", import.meta.url), logoSvg);
writeFileSync(new URL("../../app/icon.svg", import.meta.url), logoSvg);

await Promise.all([1, 2, 3, 4].map(async () => { while (jobs.length) await jobs.shift()(); }));
