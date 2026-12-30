import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { basename, dirname, extname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
const root = fileURLToPath(new URL("./out/", import.meta.url));
const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css",
  ".js": "application/javascript",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
  ".mp4": "video/mp4",
  ".webm": "video/webm",
  ".woff2": "font/woff2",
  ".txt": "text/plain; charset=utf-8",
};
// Next exporta algunos payloads RSC en carpetas
// (__next.proyectos/$d$slug/__PAGE__.txt) pero el cliente los pide unidos por
// puntos (__next.proyectos.$d$slug.__PAGE__.txt). Sin esto, la precarga da 404.
async function resolveDotted(dir, name) {
  const parts = name.split(".");
  async function walk(current, start) {
    for (let end = start + 1; end <= parts.length; end++) {
      const candidate = resolve(current, parts.slice(start, end).join("."));
      let info;
      try {
        info = await stat(candidate);
      } catch {
        continue;
      }
      if (end === parts.length) {
        if (info.isFile()) return candidate;
      } else if (info.isDirectory()) {
        const found = await walk(candidate, end);
        if (found) return found;
      }
    }
    return null;
  }
  return walk(dir, 0);
}
export function serve(port = 4173) {
  return createServer(async (req, res) => {
    try {
      const path = decodeURIComponent(
        new URL(req.url, "http://localhost").pathname,
      );
      let filename = resolve(
        root,
        "." + path + (extname(path) ? "" : "/index.html"),
      );
      if (!filename.startsWith(root)) throw Error();
      let buffer;
      try {
        buffer = await readFile(filename);
      } catch (missing) {
        const dotted = basename(filename).startsWith("__next.")
          ? await resolveDotted(dirname(filename), basename(filename))
          : null;
        if (!dotted || !dotted.startsWith(root)) throw missing;
        filename = dotted;
        buffer = await readFile(filename);
      }
      const range = req.headers.range?.match(/^bytes=(\d+)-(\d*)$/);
      res.setHeader(
        "Content-Type",
        types[extname(filename)] || "application/octet-stream",
      );
      if (range) {
        const start = Number(range[1]),
          end = Math.min(
            Number(range[2] || buffer.length - 1),
            buffer.length - 1,
          );
        if (start > end) {
          res.writeHead(416);
          res.end();
          return;
        }
        res.writeHead(206, {
          "Content-Range": "bytes " + start + "-" + end + "/" + buffer.length,
          "Content-Length": end - start + 1,
        });
        res.end(buffer.subarray(start, end + 1));
      } else res.end(buffer);
    } catch {
      res.writeHead(404, { "Content-Type": "text/html; charset=utf-8" });
      res.end(
        await readFile(root + "404.html").catch(() => "Ejecuta npm run build"),
      );
    }
  }).listen(port, "127.0.0.1");
}
if (process.argv[1] === fileURLToPath(import.meta.url))
  serve().on("listening", () => console.log("http://127.0.0.1:4173/"));
