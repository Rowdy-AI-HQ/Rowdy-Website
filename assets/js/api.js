// Rowdy website API client.
// Live site calls APIv3 gateway first, APIv2 direct fallback. Chat falls
// back to local logic only if both are unreachable, labeled honestly.
// Image generation never fakes an image: errors are thrown to the UI.
// No keys in the page; Workers AI runs server-side in APIv2.
export const APIV2_BASE_URL = "https://apiv2.areturns13.workers.dev";
export const APIV3_BASE_URL = "https://apiv3.areturns13.workers.dev";

// Rowdy tiers: same base Workers AI; differ by system prompt, temperature,
// and max tokens (see Rowdy/models). Rowdy 3.0 is highest/best and default.
export const ROWDY_MODELS = [
  { id: "rowdy-1.0", label: "Rowdy 1.0", description: "Fast, brief, simple", temperature: 0.2, maxTokens: 256 },
  { id: "rowdy-1.5", label: "Rowdy 1.5", description: "Everyday friendly", temperature: 0.4, maxTokens: 384 },
  { id: "rowdy-2.0", label: "Rowdy 2.0", description: "Balanced, structured", temperature: 0.6, maxTokens: 512 },
  { id: "rowdy-2.5", label: "Rowdy 2.5", description: "Advanced, thorough", temperature: 0.75, maxTokens: 768 },
  { id: "rowdy-3.0", label: "Rowdy 3.0", description: "Highest/best (default)", temperature: 0.65, maxTokens: 1024, default: true },
];
export const DEFAULT_ROWDY_MODEL = "rowdy-3.0";

export function resolveRowdyModel(id) {
  return ROWDY_MODELS.some((m) => m.id === id) ? id : DEFAULT_ROWDY_MODEL;
}

export function localFallbackReply(message) {
  const text = String(message || "").trim();
  const lower = text.toLowerCase();
  if (/^(hi|hello|hey|howdy)\b/.test(lower))
    return "Howdy! I am Rowdy, the AI module for the Rowdy ecosystem by Jayden Imel. (Answering locally — the API could not be reached.)";
  if (lower.includes("card"))
    return "Card-a-Rowt deals from the 52-card deck at APIv2 GET /cards. (Answering locally — the API could not be reached.)";
  if (lower.includes("help"))
    return "I can chat, explain the Rowdy ecosystem, generate AI images, and point you at APIv2 health, version, cards and chat. (Answering locally — the API could not be reached.)";
  return "Rowdy heard: \"" + text.slice(0, 200) + "\". (Answering locally — the API could not be reached.)";
}

export function createRowdyApi(options) {
  const opts = options || {};
  const bases = opts.baseUrls || [opts.baseUrl || APIV3_BASE_URL, APIV2_BASE_URL];
  const fetchImpl = opts.fetchImpl || (typeof fetch !== "undefined" ? fetch : null);
  const timeoutMs = opts.timeoutMs || 8000;
  async function request(path, init, timeoutOverride) {
    if (!fetchImpl) throw new Error("no_fetch_available");
    let lastError = null;
    for (const base of bases) {
      const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
      const timer = controller ? setTimeout(() => controller.abort(), timeoutOverride || timeoutMs) : null;
      try {
        const res = await fetchImpl(base.replace(/\/$/, "") + path, {
          ...(init || {}),
          signal: controller ? controller.signal : undefined,
          headers: { accept: "application/json", ...((init && init.headers) || {}) },
        });
        const body = await res.json().catch(() => ({}));
        if (!res.ok) throw new Error((body && (body.error || body.note)) || "api_status_" + res.status);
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
    models: () => request("/models"),
    cards: () => request("/cards"),
    async chat(message, model) {
      const tier = resolveRowdyModel(model);
      try {
        return await request("/chat", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ message, model: tier }),
        }, opts.chatTimeoutMs || 30000);
      } catch {
        return { ok: true, reply: localFallbackReply(message), source: "local-fallback (API unreachable)", model: tier };
      }
    },
    async generateImage(prompt, model) {
      const tier = resolveRowdyModel(model);
      const result = await request("/image", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ prompt, model: tier }),
      }, opts.imageTimeoutMs || 90000);
      if (!result || !result.image) throw new Error("image_generation_failed");
      return result;
    },
  };
}
export default createRowdyApi;
