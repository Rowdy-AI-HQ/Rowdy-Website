// Rowdy website API client.
// The live site calls APIv2 health/chat; the APIv3 gateway is the
// preferred front door and APIv2 is the direct fallback. Chat falls
// back to local Rowdy logic (mirroring the Rowdy AI module) only if
// both are unreachable, and the UI labels that source honestly.
export const APIV2_BASE_URL = "https://apiv2.areturns13.workers.dev";
export const APIV3_BASE_URL = "https://apiv3.areturns13.workers.dev";

export function localFallbackReply(message) {
  const text = String(message || "").trim();
  const lower = text.toLowerCase();
  if (/^(hi|hello|hey|howdy)\b/.test(lower))
    return "Howdy! I am Rowdy, the AI module for the Rowdy ecosystem by Jayden Imel. (Answering locally — the API could not be reached.)";
  if (lower.includes("card"))
    return "Card-a-Rowt deals from the 52-card deck at APIv2 GET /cards. (Answering locally — the API could not be reached.)";
  if (lower.includes("help"))
    return "I can chat, explain the Rowdy ecosystem, and point you at APIv2 health, version, cards and chat. (Answering locally — the API could not be reached.)";
  return "Rowdy heard: \"" + text.slice(0, 200) + "\". (Answering locally — the API could not be reached.)";
}

export function createRowdyApi(options) {
  const opts = options || {};
  const bases = opts.baseUrls || [opts.baseUrl || APIV3_BASE_URL, APIV2_BASE_URL];
  const fetchImpl = opts.fetchImpl || (typeof fetch !== "undefined" ? fetch : null);
  const timeoutMs = opts.timeoutMs || 8000;
  async function request(path, init) {
    if (!fetchImpl) throw new Error("no_fetch_available");
    let lastError = null;
    for (const base of bases) {
      const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
      const timer = controller ? setTimeout(() => controller.abort(), timeoutMs) : null;
      try {
        const res = await fetchImpl(base.replace(/\/$/, "") + path, {
          ...(init || {}),
          signal: controller ? controller.signal : undefined,
          headers: { accept: "application/json", ...((init && init.headers) || {}) },
        });
        const body = await res.json().catch(() => ({}));
        if (!res.ok) throw new Error("api_status_" + res.status);
        return { ...body, _baseUrl: base };
      } catch (err) {
        lastError = err;
      } finally { if (timer) clearTimeout(timer); }
    }
    throw lastError || new Error("api_unreachable");
  }
  return {
    bases,
    health: () => request("/health"),
    version: () => request("/version"),
    cards: () => request("/cards"),
    async chat(message) {
      try {
        return await request("/chat", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ message }),
        });
      } catch {
        return { ok: true, reply: localFallbackReply(message), source: "local-fallback (API unreachable)" };
      }
    },
  };
}
export default createRowdyApi;
