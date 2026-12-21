import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { createRowdyApi, localFallbackReply, APIV2_BASE_URL, APIV3_BASE_URL } from "../assets/js/api.js";
import { formatHealth } from "../assets/js/chat.js";

const read = (path) => readFile(new URL("../" + path, import.meta.url), "utf8");

test("all five pages exist and keep navigation", async () => {
  for (const page of ["index.html", "features.html", "download.html", "about.html", "contact.html"]) {
    const html = await read(page);
    assert.match(html, /Rowdy/, page);
    assert.match(html, /assets\/css\/styles\.css/, page);
  }
});

test("home page has live health and chat UI wired to the API", async () => {
  const html = await read("index.html");
  for (const id of ["api-status", "api-check", "chat-log", "chat-form", "chat-input"])
    assert.ok(html.includes('id="' + id + '"'), id);
  assert.match(html, /assets\/js\/chat\.js/);
  assert.match(html, /apiv2\.areturns13\.workers\.dev\/health/);
  const api = await read("assets/js/api.js");
  assert.match(api, /\/health/);
  assert.match(api, /\/chat/);
});

test("api client calls gateway health then falls back to APIv2", async () => {
  const seen = [];
  const stub = async (url) => {
    seen.push(url);
    if (url.startsWith(APIV3_BASE_URL)) throw new Error("gateway down");
    return new Response(JSON.stringify({ ok: true, status: "healthy", service: "APIv2", version: "0.2.0" }), { status: 200 });
  };
  const health = await createRowdyApi({ fetchImpl: stub }).health();
  assert.equal(health.ok, true);
  assert.equal(health._baseUrl, APIV2_BASE_URL);
  assert.deepEqual(seen, [APIV3_BASE_URL + "/health", APIV2_BASE_URL + "/health"]);
  assert.match(formatHealth(health), /APIv2 healthy/);
});

test("chat posts to the Rowdy API and falls back locally offline", async () => {
  const ok = createRowdyApi({
    baseUrls: [APIV2_BASE_URL],
    fetchImpl: async (url, init) => {
      assert.equal(url, APIV2_BASE_URL + "/chat");
      assert.equal(init.method, "POST");
      return new Response(JSON.stringify({ ok: true, reply: "Howdy from API", source: "local" }), { status: 200 });
    },
  });
  assert.equal((await ok.chat("hello")).reply, "Howdy from API");
  const offline = createRowdyApi({ fetchImpl: async () => { throw new Error("down"); } });
  const res = await offline.chat("hello");
  assert.match(res.reply, /Howdy/);
  assert.match(res.source, /local-fallback/);
  assert.match(localFallbackReply("cards?"), /Card-a-Rowt/);
});
