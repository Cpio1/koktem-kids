/* Локальный просмотр готовой папки out/: npm run preview (порт — PORT, подпапка — NEXT_PUBLIC_BASE_PATH). */
import { createReadStream, existsSync, statSync } from "node:fs";
import { createServer } from "node:http";
import path from "node:path";
import { createGzip } from "node:zlib";

const out = path.resolve(import.meta.dirname, "..", "out");
const base = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/$/, "");
const port = Number(process.env.PORT ?? 4173);
const types = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".webp": "image/webp", ".jpg": "image/jpeg", ".png": "image/png", ".woff2": "font/woff2", ".json": "application/json", ".txt": "text/plain; charset=utf-8", ".xml": "application/xml", ".mp4": "video/mp4", ".webm": "video/webm" };

createServer((req, res) => {
  const url = decodeURIComponent(new URL(req.url, "http://x").pathname);
  let file = url.startsWith(base) ? path.join(out, url.slice(base.length)) : "";
  if (file && existsSync(file) && statSync(file).isDirectory()) file = path.join(file, "index.html");
  const ok = file.startsWith(out) && existsSync(file);
  const type = types[path.extname(ok ? file : "x.html")] ?? "application/octet-stream";
  const gzip = /text|json|svg|xml/.test(type) && /gzip/.test(req.headers["accept-encoding"] ?? "");
  res.writeHead(ok ? 200 : 404, { "Content-Type": type, "Cache-Control": "max-age=600", ...(gzip && { "Content-Encoding": "gzip" }) });
  const body = createReadStream(ok ? file : path.join(out, "404.html"));
  (gzip ? body.pipe(createGzip()) : body).pipe(res);
}).listen(port, () => console.log(`http://localhost:${port}${base}/`));
