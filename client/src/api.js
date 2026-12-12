function getGuestId() {
  let id = localStorage.getItem("study_id");
  if (!id) {
    id = (crypto.randomUUID?.() || `${Date.now()}_${Math.random().toString(36).slice(2, 10)}`);
    localStorage.setItem("study_id", id);
  }
  return id;
}

export async function api(path, body) {
  const geminiKey = (localStorage.getItem("gemini_api_key") || "").trim();
  let r;
  try {
    r = await fetch("/api" + path, {
      method: body ? "POST" : "GET",
      headers: {
        "Content-Type": "application/json",
        "X-Guest-Id": getGuestId(),
        ...(geminiKey ? { "X-Gemini-Key": geminiKey } : {}),
      },
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new Error("Cannot reach quiz server. Make sure the server is running.");
  }
  const d = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(d.error || "Request failed");
  return d;
}
