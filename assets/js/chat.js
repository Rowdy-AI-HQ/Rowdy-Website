// Rowdy website live status + chat UI wiring.
// Calls APIv2 health (via APIv3 gateway, direct fallback) on load and
// sends chat to the Rowdy AI module through APIv2 POST /chat.
// Weekly usage: dark rounded "Usage remaining / X% left" card above
// the chat form (mobile + desktop), backed by the rowdy-usage Worker.
// At 100% new chats are blocked until the weekly reset; failed chats
// are refunded so they do not count toward usage.
import { createRowdyApi, ROWDY_MODELS, DEFAULT_ROWDY_MODEL, resolveRowdyModel } from "./api.js";
import { createUsageClient, createUsageCard, renderUsageCard } from "./usage.js";

export function formatHealth(health) {
  if (!health || health.ok !== true) return "API status unknown";
  const upstream = health.upstream && health.upstream.body;
  const version = health.version || (upstream && upstream.version) || "?";
  const service = upstream ? "APIv3 gateway + APIv2 upstream" : (health.service || "APIv2");
  return service + " healthy · version " + version;
}

export function initChat(documentRef, api, usageClient) {
  const client = api || createRowdyApi();
  const usage = usageClient || createUsageClient();
  const statusEl = documentRef.getElementById("api-status");
  const detailEl = documentRef.getElementById("api-detail");
  const checkBtn = documentRef.getElementById("api-check");
  const logEl = documentRef.getElementById("chat-log");
  const formEl = documentRef.getElementById("chat-form");
  const inputEl = documentRef.getElementById("chat-input");
  const sourceEl = documentRef.getElementById("chat-source"); const modelEl = documentRef.getElementById("model-picker"); const imageFormEl = documentRef.getElementById("image-form"); const imagePromptEl = documentRef.getElementById("image-prompt"); const imageButtonEl = documentRef.getElementById("image-button"); const imageStatusEl = documentRef.getElementById("image-status"); const imageResultEl = documentRef.getElementById("image-result"); const generatedImageEl = documentRef.getElementById("generated-image"); const imageMetaEl = documentRef.getElementById("image-meta"); const imageDownloadEl = documentRef.getElementById("image-download"); const storage = (() => { try { return documentRef.defaultView && documentRef.defaultView.localStorage; } catch { return null; } })(); let currentModel = resolveRowdyModel(storage && storage.getItem("rowdy-model")); if (modelEl) { modelEl.value = currentModel; modelEl.addEventListener("change", () => { currentModel = resolveRowdyModel(modelEl.value); modelEl.value = currentModel; try { if (storage) storage.setItem("rowdy-model", currentModel); } catch {} if (sourceEl) sourceEl.textContent = "Model: " + currentModel + (currentModel === DEFAULT_ROWDY_MODEL ? " (highest/best, default)" : ""); }); } function selectedModel() { return resolveRowdyModel(modelEl ? modelEl.value : currentModel); }
  if (!statusEl || !formEl) return null;

  const usageCard = createUsageCard(documentRef);
  formEl.before(usageCard);
  renderUsageCard(usageCard, null);
  async function refreshUsage() {
    try { renderUsageCard(usageCard, await usage.fetchUsage()); }
    catch { renderUsageCard(usageCard, null); }
  }

  async function checkHealth() {
    statusEl.textContent = "Checking APIv2 health...";
    statusEl.className = "pill";
    try {
      const health = await client.health();
      statusEl.textContent = formatHealth(health);
      statusEl.className = "pill ok";
      if (detailEl) detailEl.textContent = "via " + health._baseUrl + "/health";
      return true;
    } catch {
      statusEl.textContent = "API unreachable right now";
      statusEl.className = "pill bad";
      if (detailEl) detailEl.textContent = "Tried APIv3 gateway and APIv2 direct.";
      return false;
    }
  }

  function addMessage(role, text) {
    if (!logEl) return;
    const row = documentRef.createElement("div");
    row.className = "msg " + role;
    const who = documentRef.createElement("strong");
    who.textContent = role === "me" ? "You: " : "Rowdy: ";
    row.append(who, documentRef.createTextNode(text));
    logEl.appendChild(row);
    logEl.scrollTop = logEl.scrollHeight;
  }

  if (checkBtn) checkBtn.addEventListener("click", checkHealth);
  checkHealth();
  refreshUsage();

  if (imageFormEl) imageFormEl.addEventListener("submit", async (event) => { event.preventDefault(); const prompt = (imagePromptEl && imagePromptEl.value || "").trim(); if (!prompt) return; const tier = selectedModel(); if (imageStatusEl) imageStatusEl.textContent = "Generating AI image with " + tier + "…"; if (imageButtonEl) imageButtonEl.disabled = true; try { const result = await client.generateImage(prompt, tier); if (generatedImageEl) { generatedImageEl.src = result.image; generatedImageEl.alt = "AI-generated image: " + prompt; } if (imageMetaEl) imageMetaEl.textContent = (result.modelLabel || result.model || tier) + " · " + (result.baseModel || "Workers AI"); if (imageDownloadEl) { imageDownloadEl.href = result.image; imageDownloadEl.download = "rowdy-" + (result.model || tier) + "-image.jpg"; } if (imageResultEl) imageResultEl.hidden = false; if (imageStatusEl) imageStatusEl.textContent = "AI-generated image ready (" + (result.model || tier) + ")."; } catch (err) { if (imageStatusEl) imageStatusEl.textContent = "Image generation failed — no fake image shown. " + String((err && err.message) || err); } finally { if (imageButtonEl) imageButtonEl.disabled = false; } }); formEl.addEventListener("submit", async (event) => {
    event.preventDefault();
    const message = (inputEl.value || "").trim();
    if (!message) return;
    inputEl.value = "";
    addMessage("me", message);
    // Weekly usage gate (429 at 100% = wait until reset). If the usage
    // worker is unreachable, do not block the chat.
    let gate = null;
    try { gate = await usage.checkChat(); } catch { gate = null; }
    if (gate && !gate.allowed) {
      renderUsageCard(usageCard, gate.usage);
      addMessage("rowdy", gate.message || "You have used 100% of your weekly chat limit. Please wait until next week for new chats.");
      if (sourceEl) sourceEl.textContent = "Weekly limit reached · resets " + (gate.usage && gate.usage.resetAt ? new Date(gate.usage.resetAt).toLocaleString() : "next Monday");
      return;
    }
    const counted = Boolean(gate && gate.allowed);
    if (gate) renderUsageCard(usageCard, gate.usage);
    try {
      const result = await client.chat(message, selectedModel());
      addMessage("rowdy", result.reply);
      if (sourceEl) sourceEl.textContent = "Source: " + (result.source || "APIv2") + " · Model: " + (result.model || selectedModel()) + (result.baseModel ? " · Base: " + result.baseModel : "") + " · " + (result._baseUrl || "") + "/chat";
    } catch {
      addMessage("rowdy", "I could not reach the Rowdy API just now. Please try again in a moment.");
      if (sourceEl) sourceEl.textContent = "Chat failed (APIv3 gateway and APIv2 direct both unreachable).";
      if (counted) {
        try { renderUsageCard(usageCard, await usage.refundChat()); } catch { /* keep card */ }
      }
    }
  });

  return { checkHealth, refreshUsage, usageCard, selectedModel, models: ROWDY_MODELS };
}

if (typeof document !== "undefined" && document.getElementById("chat-form")) {
  initChat(document);
}
