/*
 * Находит фотографии и видео в public/, создаёт лёгкие WebP-копии и список data/media.generated.json.
 * Запускается автоматически перед dev и build. Регистр и расширение файла значения не имеют.
 */
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";

const root = path.resolve(import.meta.dirname, "..");
const pub = path.join(root, "public");
const outDir = path.join(pub, "images", "_optimized");
const manifest = path.join(root, "data", "media.generated.json");
const PHOTO = /\.(jpe?g|png|webp|avif)$/i;
const VIDEO = /\.(mp4|webm)$/i;
const WIDTHS = [480, 960, 1600];

mkdirSync(outDir, { recursive: true });
const kept = new Set();
const list = (dir) => {
  const abs = path.join(pub, dir);
  return existsSync(abs) ? readdirSync(abs).filter((f) => !f.startsWith(".") && statSync(path.join(abs, f)).isFile()).map((f) => path.join(dir, f)) : [];
};
const stem = (f) => path.basename(f).replace(/\.[^.]+$/, "").toLowerCase();
const url = (rel) => "/" + rel.split(path.sep).map(encodeURIComponent).join("/");
const byNumber = (a, b) => stem(a).localeCompare(stem(b), "en", { numeric: true });

async function photo(rel) {
  const src = path.join(pub, rel);
  try {
    const meta = await sharp(src).metadata();
    const turned = (meta.orientation ?? 1) >= 5;
    const width = turned ? meta.height : meta.width;
    const height = turned ? meta.width : meta.height;
    const id = rel.replace(/^images[\\/]/, "").replace(/[^a-z0-9]+/gi, "-").toLowerCase();
    const sizes = [...new Set(WIDTHS.map((w) => Math.min(w, width)))];
    const sources = await Promise.all(sizes.map(async (w) => {
      const name = `${id}-${w}.webp`;
      const dest = path.join(outDir, name);
      kept.add(name);
      if (!existsSync(dest) || statSync(dest).mtimeMs < statSync(src).mtimeMs)
        await sharp(src).rotate().resize({ width: w, withoutEnlargement: true }).webp({ quality: 80 }).toFile(dest);
      return { w, src: url(path.join("images", "_optimized", name)) };
    }));
    return { type: "image", width, height, sources, original: rel.split(path.sep).join("/") };
  } catch (e) {
    console.warn(`⚠ ${rel}: файл не читается и пропущен (${e.message})`);
    return null;
  }
}
const media = (rel) => (VIDEO.test(rel) ? { type: "video", width: 16, height: 9, src: url(rel) } : photo(rel));
const unique = (files) => {
  const seen = new Set();
  return files.sort(byNumber).filter((f) => !seen.has(stem(f)) && seen.add(stem(f)));
};

const top = list("images");
const one = async (files, name) => {
  const f = files.find((x) => stem(x) === name && PHOTO.test(x));
  return f ? photo(f) : null;
};
const galleryFiles = unique([...list("images/gallery"), ...top, ...list("videos")].filter((f) => /^image[\s_-]?\d+$/.test(stem(f)) && (PHOTO.test(f) || VIDEO.test(f))));
const groups = list("images/groups");

const data = {
  mainPage: await one(top, "main-page"),
  mainPage2: await one(top, "main-page2"),
  gallery: (await Promise.all(galleryFiles.map(media))).filter(Boolean),
  food: (await Promise.all(unique(list("images/food").filter((f) => PHOTO.test(f))).map(photo))).filter(Boolean),
  groups: { balapan: await one(groups, "balapan"), balausa: await one(groups, "balausa") },
};
for (const f of [...top, ...list("images/gallery"), ...list("images/food"), ...groups]) if (/\.hei[cf]$/i.test(f)) console.warn(`⚠ ${f}: формат HEIC браузеры не показывают — сохраните фото как JPG.`);
for (const f of readdirSync(outDir)) if (!kept.has(f)) rmSync(path.join(outDir, f));
const json = JSON.stringify(data, null, 2) + "\n";
if (!existsSync(manifest) || readFileSync(manifest, "utf8") !== json) writeFileSync(manifest, json);
console.log(`Медиа: галерея — ${data.gallery.length}, питание — ${data.food.length}, main-page — ${data.mainPage ? "есть" : "нет"}, main-page2 — ${data.mainPage2 ? "есть" : "нет"}`);
