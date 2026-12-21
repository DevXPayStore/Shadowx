import { defaults, isStyle } from "../src/presets.mjs";
import { createServer } from "node:http";
import { DatabaseSync } from "node:sqlite";
import { randomBytes, timingSafeEqual, createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { fields, valid } from "../src/fields.mjs";
const dir = process.env.DATA_DIR || "/store";
const key = readFileSync(dir + "/admin.key", "utf8").trim();
if (key.length < 40) throw Error("Missing strong admin key");
const db = new DatabaseSync(dir + "/shadowx.sqlite");
db.exec(`PRAGMA journal_mode=WAL;
CREATE TABLE IF NOT EXISTS settings(id INTEGER PRIMARY KEY,version INTEGER,body TEXT);
INSERT OR IGNORE INTO settings VALUES(1,0,'{}');
CREATE TABLE IF NOT EXISTS leads(id TEXT PRIMARY KEY,created INTEGER,summary TEXT,status TEXT);
CREATE TABLE IF NOT EXISTS sessions(hash TEXT PRIMARY KEY,expires INTEGER);`);
const digest = (s) => createHash("sha256").update(s).digest();
const settings = () => {
  const { version, body } = db
    .prepare("SELECT * FROM settings WHERE id=1")
    .get();
  return { version, values: JSON.parse(body) };
};
db.prepare("INSERT OR IGNORE INTO settings VALUES(2,0,?)").run(
  JSON.stringify(defaults),
);
function appearance() {
  const row = db.prepare("SELECT version,body FROM settings WHERE id=2").get();
  return { revision: row.version, style: JSON.parse(row.body) };
}
const attempts = new Map();
function limited(bucket, max) {
  const now = Date.now();
  if (attempts.size > 5000)
    for (const [k, v] of attempts) if (v.until < now) attempts.delete(k);
  if (!attempts.has(bucket) && attempts.size > 10000) return true;
  let row = attempts.get(bucket);
  if (!row || row.until < now) {
    row = { n: 0, until: now + 60000 };
    attempts.set(bucket, row);
  }
  return ++row.n > max;
}
createServer(async (req, res) => {
  const reply = (status, data = {}) => {
    res.writeHead(status, {
      "content-type": "application/json",
      "cache-control": "no-store",
    });
    res.end(JSON.stringify(data));
  };
  try {
    if (
      req.method !== "POST" ||
      req.headers["content-type"] !== "application/json"
    )
      return reply(400);
    let raw = "";
    req.setEncoding("utf8");
    for await (const chunk of req) {
      raw += chunk;
      if (raw.length > 30000) return reply(413);
    }
    const { action, data = {}, session = "", client = "" } = JSON.parse(raw);
    const now = Date.now();
    if (action === "content")
      return reply(200, { ...settings(), appearance: appearance() });
    if (action === "submit") {
      const { id, summary } = data;
      if (
        !/^[a-f0-9-]{36}$/.test(id) ||
        typeof summary !== "string" ||
        !summary.trim() ||
        summary.length > 1500
      )
        return reply(400);
      if (limited("submit" + client, 5) || limited("global", 80))
        return reply(429);
      db.prepare("INSERT OR IGNORE INTO leads VALUES(?,?,?,'new')").run(
        id,
        now,
        summary,
      );
      return reply(200, { saved: true });
    }
    if (action === "login") {
      if (limited("login" + client, 8)) return reply(429);
      if (
        typeof data.key !== "string" ||
        !timingSafeEqual(digest(key), digest(data.key))
      )
        return reply(401);
      const token = randomBytes(32).toString("hex");
      db.prepare("DELETE FROM sessions WHERE expires<=?").run(now);
      db.prepare("INSERT INTO sessions VALUES(?,?)").run(
        digest(token),
        now + 28800000,
      );
      return reply(200, { token });
    }
    const hash = digest(session);
    if (
      !session ||
      !db
        .prepare("SELECT 1 FROM sessions WHERE hash=? AND expires>?")
        .get(hash, now)
    )
      return reply(401);
    if (action === "logout") {
      db.prepare("DELETE FROM sessions WHERE hash=?").run(hash);
      return reply(200);
    }
    if (action === "dashboard") {
      const page =
        Number.isSafeInteger(data.page) && data.page >= 0 ? data.page : 0;
      return reply(200, {
        ...settings(),
        appearance: appearance(),
        leads: db
          .prepare(
            "SELECT * FROM leads ORDER BY created DESC LIMIT 30 OFFSET ?",
          )
          .all(page * 30),
        counts: db
          .prepare("SELECT status,count(*) AS total FROM leads GROUP BY status")
          .all(),
      });
    }
    if (action === "appearance") {
      if (!isStyle(data.style) || !Number.isSafeInteger(data.revision))
        return reply(400);
      const { palette, button, effect } = data.style;
      const result = db
        .prepare(
          "UPDATE settings SET body=?,version=version+1 WHERE id=2 AND version=?",
        )
        .run(JSON.stringify({ palette, button, effect }), data.revision);
      return result.changes ? reply(200, appearance()) : reply(409);
    }
    if (action === "save") {
      const values = {};
      for (const field of fields) {
        const v = data.values[field.path];
        if (!valid(field, v)) return reply(400, { field: field.label });
        if (v !== field.value) values[field.path] = v;
      }
      const result = db
        .prepare(
          "UPDATE settings SET body=?,version=version+1 WHERE id=1 AND version=?",
        )
        .run(JSON.stringify(values), data.version);
      return result.changes ? reply(200, settings()) : reply(409);
    }
    if (
      action === "status" &&
      ["new", "active", "done"].includes(data.status)
    ) {
      db.prepare("UPDATE leads SET status=? WHERE id=?").run(
        data.status,
        data.id,
      );
      return reply(200);
    }
    if (action === "remove") {
      db.prepare("DELETE FROM leads WHERE id=?").run(data.id);
      return reply(200);
    }
    reply(400);
  } catch {
    reply(400);
  }
}).listen(Number(process.env.PORT || 3100), process.env.BIND || "0.0.0.0");
