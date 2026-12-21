// Local Vercel adapter for isolated browser tests only.
import handler from "../api/bridge.js";
import { createServer } from "node:http";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import "../server/start.mjs";
const realFetch = global.fetch;
process.env.SHADOWX_ORIGIN = "https://mock.invalid";
process.env.SHADOWX_PORT_TOKEN = "test-port";
global.fetch = (url, options) => {
  if (
    url !== "https://mock.invalid" ||
    options.headers.authorization !== "Bearer test-port"
  )
    throw Error();
  return realFetch("http://127.0.0.1:13100", options);
};
createServer(async (req, res) => {
  if (req.url === "/api/bridge") {
    let body = "";
    for await (const chunk of req) body += chunk;
    req.body = JSON.parse(body);
    req.headers.origin = req.headers.origin?.replace("http://", "https://");
    res.status = (status) => {
      res.statusCode = status;
      return res;
    };
    res.json = (data) => {
      res.setHeader("content-type", "application/json");
      res.end(JSON.stringify(data));
    };
    return handler(req, res);
  }
  const file = resolve(
    "." + req.url + (req.url.endsWith("/") ? "index.html" : ""),
  );
  if (!file.startsWith(process.cwd() + "/")) return res.end();
  res.setHeader(
    "content-type",
    {
      js: "text/javascript",
      mjs: "text/javascript",
      html: "text/html",
      css: "text/css",
      png: "image/png",
      woff2: "font/woff2",
    }[file.split(".").pop()] || "text/plain",
  );
  try {
    res.end(readFileSync(file));
  } catch {
    res.writeHead(404);
    res.end();
  }
}).listen(13101, "127.0.0.1");
