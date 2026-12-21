import { createHash } from "node:crypto";
export default async function handler(req, res) {
  const { SHADOWX_ORIGIN, SHADOWX_PORT_TOKEN } = process.env;
  res.setHeader("Cache-Control", "private, no-store");
  const cookie = "__Host-shadowx";
  const setSession = (token) =>
    res.setHeader(
      "Set-Cookie",
      cookie +
        "=" +
        token +
        "; Path=/; Secure; HttpOnly; SameSite=Strict; Max-Age=" +
        (token ? 28800 : 0),
    );
  if (
    req.method !== "POST" ||
    req.headers["content-type"] !== "application/json" ||
    req.headers.origin !== "https://" + req.headers.host
  )
    return res.status(403).json({});
  const { action, data } = req.body || {};
  if (action === "logout") setSession("");
  if (!SHADOWX_ORIGIN || !SHADOWX_PORT_TOKEN) return res.status(503).json({});
  const session =
    req.headers.cookie?.match(
      /(?:^|; )__Host-shadowx=([a-f0-9]{64})(?:;|$)/,
    )?.[1] || "";
  if (!["content", "submit", "login"].includes(action) && !session)
    return res.status(401).json({});
  const client = createHash("sha256")
    .update(req.headers["x-real-ip"] || req.socket.remoteAddress || "")
    .digest("hex");
  try {
    const url = new URL(SHADOWX_ORIGIN);
    if (url.protocol !== "https:") throw Error();
    const upstream = await fetch(url.origin, {
      method: "POST",
      redirect: "error",
      headers: {
        authorization: "Bearer " + SHADOWX_PORT_TOKEN,
        "content-type": "application/json",
      },
      body: JSON.stringify({ action, data, session, client }),
      signal: AbortSignal.timeout(action === "content" ? 5000 : 50000),
    });
    const result = await upstream.json();
    if (
      action === "login" &&
      upstream.ok &&
      /^[a-f0-9]{64}$/.test(result.token)
    )
      setSession(result.token);
    delete result.token;
    return res.status(upstream.status).json(result);
  } catch {
    return res.status(503).json({});
  }
}
