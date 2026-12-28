import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, resolve } from "node:path";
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
export function serve(port = 4173) {
  return createServer(async (req, res) => {
    try {
      const path = decodeURIComponent(
        new URL(req.url, "http://localhost").pathname,
      );
      const filename = resolve(
        root,
        "." + path + (extname(path) ? "" : "/index.html"),
      );
      if (!filename.startsWith(root)) throw Error();
      const buffer = await readFile(filename);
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
