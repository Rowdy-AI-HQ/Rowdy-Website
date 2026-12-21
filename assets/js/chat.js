// Rowdy website live status + chat UI wiring.
// Calls APIv2 health (via APIv3 gateway, direct fallback) on load and
// sends chat to the Rowdy AI module through APIv2 POST /chat.
import { createRowdyApi } from "./api.js";

export function formatHealth(health) {
  if (!health || health.ok !== true) return "API status unknown";
  const upstream = health.upstream && health.upstream.body;
  const version = health.version || (upstream && upstream.version) || "?";
  const service = upstream ? "APIv3 gateway + APIv2 upstream" : (health.service || "APIv2");
  return service + " healthy · version " + version;
}

export function initChat(documentRef, api) {
  const client = api || createRowdyApi();
  const statusEl = documentRef.getElementById("api-status");
  const detailEl = documentRef.getElementById("api-detail");
  const checkBtn = documentRef.getElementById("api-check");
  const logEl = documentRef.getElementById("chat-log");
  const formEl = documentRef.getElementById("chat-form");
  const inputEl = documentRef.getElementById("chat-input");
  const sourceEl = documentRef.getElementById("chat-source");
  if (!statusEl || !formEl) return null;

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
      if (detailEl) detailEl.textContent = "Chat will answer locally until the API is back.";
      return false;
    }
  }
  if (checkBtn) checkBtn.addEventListener("click", checkHealth);

  formEl.addEventListener("submit", async (event) => {
    event.preventDefault();
    const message = inputEl.value.trim();
    if (!message) return;
    inputEl.value = "";
    const mine = documentRef.createElement("div");
    mine.className = "chat-msg me";
    mine.textContent = message;
    logEl.append(mine);
    const reply = documentRef.createElement("div");
    reply.className = "chat-msg";
    reply.textContent = "Rowdy is thinking...";
    logEl.append(reply);
    const res = await client.chat(message);
    reply.textContent = res.reply;
    if (sourceEl) sourceEl.textContent = "Source: " + (res.source || "api") + (res._baseUrl ? " via " + res._baseUrl + "/chat" : "");
  });

  checkHealth();
  return { checkHealth };
}

if (typeof document !== "undefined") {
  initChat(document);
}
