/* После сборки: robots.txt, sitemap.xml (если известен адрес сайта) и удаление тяжёлых оригиналов из out/. */
import { existsSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const out = path.join(root, "out");
const site = (process.env.NEXT_PUBLIC_SITE_URL ?? "").replace(/\/$/, "");

writeFileSync(path.join(out, "robots.txt"), `User-agent: *\nAllow: /\n${site ? `\nSitemap: ${site}/sitemap.xml\n` : ""}`);
if (site)
  writeFileSync(path.join(out, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${site}/</loc><lastmod>${new Date().toISOString().slice(0, 10)}</lastmod></url></urlset>\n`);

const m = JSON.parse(readFileSync(path.join(root, "data", "media.generated.json"), "utf8"));
for (const p of [m.mainPage, m.mainPage2, ...m.gallery, ...m.food, ...Object.values(m.groups)]) {
  const f = p?.original && path.join(out, p.original);
  if (f && existsSync(f)) rmSync(f);
}
writeFileSync(path.join(out, ".nojekyll"), "");
console.log(`Готово: out/${site ? ` для ${site}` : " (адрес сайта не задан — sitemap пропущен)"}`);
