export async function call(action, data = {}, timeout = 55000) {
  const r = await fetch("/api/bridge", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ action, data }),
    signal: AbortSignal.timeout(timeout),
  });
  if (!r.ok) throw Object.assign(Error("Request failed"), { status: r.status });
  return r.json();
}
