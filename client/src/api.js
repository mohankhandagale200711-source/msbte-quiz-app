const tok = () => localStorage.getItem("token");
export async function api(path, body) {
  const r = await fetch("/api" + path, {
    method: body ? "POST" : "GET",
    headers: { "Content-Type": "application/json", ...(tok() ? { Authorization: "Bearer " + tok() } : {}) },
    body: body ? JSON.stringify(body) : undefined });
  const d = await r.json().catch(() => ({}));
  if (r.status === 401 && tok()) { localStorage.removeItem("token"); location.reload(); }
  if (!r.ok) throw new Error(d.error || "Request failed");
  return d;
}
