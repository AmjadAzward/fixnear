import http from "node:http";
import { createReadStream } from "node:fs";
import { resolve, extname } from "node:path";
process.env.FIXNEAR_LOCAL = "1";
const { default: handler } = await import("../api/account.mjs");
http
  .createServer(async (req, res) => {
    const path = new URL(req.url, "http://localhost").pathname;
    if (path === "/api/account") {
      let data = "";
      for await (const chunk of req) data += chunk;
      try {
        req.body = JSON.parse(data);
      } catch {}
      return handler(req, res);
    }
    const file = resolve("dist", "." + (path === "/" ? "/index.html" : path));
    if (!file.startsWith(resolve("dist") + "/")) return res.end();
    res.setHeader(
      "Content-Type",
      { ".html": "text/html", ".js": "application/javascript", ".ttf": "font/ttf", ".css": "text/css" }[
        extname(file)
      ] || "application/octet-stream",
    );
    createReadStream(file)
      .on("error", () => {
        res.statusCode = 404;
        res.end();
      })
      .pipe(res);
  })
  .listen(4174, "127.0.0.1", () => console.log("http://127.0.0.1:4174"));
