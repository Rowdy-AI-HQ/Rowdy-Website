# External integrations index — Rowdy-Website

Licenses checked 2026-12-22 via GitHub license metadata. 50 external repos: 10 UI + 10 features/agents + 10 Cloudflare + 10 Claude/Anthropic/MCP + 10 Gemini/Google. Reference only — nothing is vendored, no upstream code/branding/assets copied. Listing ≠ already integrated. Re-check upstream `LICENSE` before adopting code; `NOASSERTION`/`none detected` means GitHub could not map a standard license (custom/multi-license/no license file) — treat as all-rights-reserved until reviewed. No keys in source or in this static site; chat/AI features need a server/Worker holding keys.

Priority here (static multi-page website): UI polish patterns (assistant-ui, lobe-chat, novel), Cloudflare Pages/templates/pages-plugins, Turnstile for the contact form (note #27 not found upstream — use Cloudflare Turnstile docs), sanitized markdown if a blog/chat is added, streaming only via APIv3/APIv2 Workers. Safe improvement in this change: this index + polish checklist below; no runtime dependency added.

| # | Repository | What for / how to use | License | Setup needed |
|---|---|---|---|---|
|1|[vercel/ai-chatbot](https://github.com/vercel/ai-chatbot) (now vercel/chatbot)|Streaming Next.js chat template reference|NOASSERTION|Next.js server, model key, DB|
|2|[danny-avila/LibreChat](https://github.com/danny-avila/LibreChat) (now LibreChat-AI)|Self-hosted multi-provider chat, agents/MCP UI|MIT|Docker server, provider keys, MongoDB|
|3|[open-webui/open-webui](https://github.com/open-webui/open-webui)|Self-hosted LLM UI; branding terms apply|NOASSERTION (custom)|Docker server, Ollama or API key|
|4|[mckaywrigley/chatbot-ui](https://github.com/mckaywrigley/chatbot-ui)|ChatGPT-style layout reference|MIT|Next.js, Supabase, OpenAI key|
|5|[lobehub/lobe-chat](https://github.com/lobehub/lobe-chat)|Polished chat, plugins, markdown/TTS patterns|Apache-2.0|Node/Docker, provider keys, optional DB|
|6|[ChatGPTNextWeb/NextChat](https://github.com/ChatGPTNextWeb/NextChat)|Lightweight PWA chat client|MIT|Hosting, OpenAI-compatible key|
|7|[microsoft/chat-copilot](https://github.com/microsoft/chat-copilot)|Enterprise chat sample (archived)|MIT, archived|.NET+Node, Azure OpenAI|
|8|[steven-tey/novel](https://github.com/steven-tey/novel)|AI rich-text/markdown editor patterns|Apache-2.0|Next.js, OpenAI key|
|9|[vercel/ai](https://github.com/vercel/ai)|AI SDK: streaming, tools, structured output|NOASSERTION (multi)|npm, provider key server-side|
|10|[assistant-ui/assistant-ui](https://github.com/assistant-ui/assistant-ui)|React chat UI primitives, markdown|MIT|React app + backend endpoint/key|
|11|[openai/openai-cookbook](https://github.com/openai/openai-cookbook)|OpenAI recipes: embeddings, tools, evals|MIT|OPENAI_API_KEY|
|12|[langchain-ai/langchain](https://github.com/langchain-ai/langchain)|LLM chains/retrievers/tools framework|MIT|Python/JS, provider keys, vector DB for RAG|
|13|[microsoft/semantic-kernel](https://github.com/microsoft/semantic-kernel)|Agent orchestration SDK|MIT|.NET/Python, Azure/OpenAI key|
|14|[run-llama/llama_index](https://github.com/run-llama/llama_index)|RAG/data framework|MIT|Python, provider key, vector store|
|15|[FlowiseAI/Flowise](https://github.com/FlowiseAI/Flowise)|Visual LLM flow builder (archived)|NOASSERTION, archived|Node/Docker server, provider keys|
|16|[langgenius/dify](https://github.com/langgenius/dify)|LLMOps/workflows/RAG platform, modified terms|NOASSERTION (modified)|Docker server, Postgres/Redis, keys|
|17|[crewAIInc/crewAI](https://github.com/crewAIInc/crewAI)|Multi-agent orchestration|MIT|Python, provider key|
|18|[microsoft/autogen](https://github.com/microsoft/autogen)|Multi-agent conversations (archived)|CC-BY-4.0, archived|Python/.NET, provider key|
|19|[exa-labs/exa-mcp-server](https://github.com/exa-labs/exa-mcp-server)|MCP web-search server|MIT|MCP client, EXA_API_KEY|
|20|[modelcontextprotocol/servers](https://github.com/modelcontextprotocol/servers)|Reference MCP servers|NOASSERTION (multi)|MCP client, per-server tokens|
|21|[cloudflare/workers-sdk](https://github.com/cloudflare/workers-sdk)|Wrangler/Miniflare Workers tooling|Apache-2.0|Cloudflare account, wrangler login|
|22|[cloudflare/agents](https://github.com/cloudflare/agents)|Stateful agents on Workers/Durable Objects, MCP|MIT|Cloudflare account; paid plan may be needed|
|23|[cloudflare/ai](https://github.com/cloudflare/ai)|Workers AI models/demos|MIT|Cloudflare account, Workers AI binding|
|24|[cloudflare/templates](https://github.com/cloudflare/templates)|Workers/Pages starter templates|MIT|Cloudflare account, wrangler|
|25|[cloudflare/pages-plugins](https://github.com/cloudflare/pages-plugins)|Pages plugins (auth/forms)|MIT|Cloudflare Pages project|
|26|[cloudflare/workers-ai-provider](https://github.com/cloudflare/workers-ai-provider)|AI SDK Workers AI provider (archived)|None detected, archived|Prefer current AI SDK provider; Workers AI binding|
|27|cloudflare/turnstile-demo|Turnstile demo — not found at this path 2026-12-22; use Turnstile docs|Not found|Turnstile site+secret keys|
|28|[cloudflare/mcp-server-cloudflare](https://github.com/cloudflare/mcp-server-cloudflare)|MCP servers for Cloudflare APIs/docs|Apache-2.0|MCP client, scoped Cloudflare token|
|29|[cloudflare/cloudflare-docs](https://github.com/cloudflare/cloudflare-docs)|Cloudflare docs source/reference|CC-BY-4.0|None to read|
|30|[cloudflare/vinext](https://github.com/cloudflare/vinext)|Next.js-on-Vite/Workers tooling|MIT|Node, Cloudflare account to deploy|
|31|[anthropics/claude-code](https://github.com/anthropics/claude-code)|Claude Code CLI; dev-tool reference, not vendored|None detected|Anthropic account or API key|
|32|[anthropics/anthropic-sdk-typescript](https://github.com/anthropics/anthropic-sdk-typescript)|Claude API SDK (TS)|Apache-2.0|npm, ANTHROPIC_API_KEY server-side|
|33|[anthropics/anthropic-sdk-python](https://github.com/anthropics/anthropic-sdk-python)|Claude API SDK (Python)|Apache-2.0|pip, ANTHROPIC_API_KEY|
|34|[anthropics/anthropic-cookbook](https://github.com/anthropics/anthropic-cookbook) (now claude-cookbooks)|Claude recipes: tools, RAG, evals|MIT|Python, ANTHROPIC_API_KEY|
|35|[anthropics/claude-quickstarts](https://github.com/anthropics/claude-quickstarts)|Deployable Claude starter apps|MIT|Node/Python, ANTHROPIC_API_KEY, hosting|
|36|[anthropics/courses](https://github.com/anthropics/courses)|Anthropic courses (archived)|NOASSERTION, archived|ANTHROPIC_API_KEY for exercises|
|37|[anthropics/prompt-eng-interactive-tutorial](https://github.com/anthropics/prompt-eng-interactive-tutorial)|Prompt-engineering tutorial|None detected|ANTHROPIC_API_KEY for exercises|
|38|[modelcontextprotocol/typescript-sdk](https://github.com/modelcontextprotocol/typescript-sdk)|MCP SDK (TS)|NOASSERTION|npm, MCP host|
|39|[modelcontextprotocol/python-sdk](https://github.com/modelcontextprotocol/python-sdk)|MCP SDK (Python)|MIT|pip, MCP host|
|40|[anthropics/claude-agent-sdk-typescript](https://github.com/anthropics/claude-agent-sdk-typescript)|Claude Agent SDK (TS)|None detected|npm, ANTHROPIC_API_KEY|
|41|[google-gemini/gemini-cli](https://github.com/google-gemini/gemini-cli)|Gemini terminal agent; dev-tool reference|Apache-2.0|Google account or GEMINI_API_KEY|
|42|[googleapis/js-genai](https://github.com/googleapis/js-genai)|Gemini API SDK (JS/TS)|Apache-2.0|npm, GEMINI_API_KEY server-side|
|43|[googleapis/python-genai](https://github.com/googleapis/python-genai)|Gemini API SDK (Python)|Apache-2.0|pip, GEMINI_API_KEY|
|44|[google-gemini/cookbook](https://github.com/google-gemini/cookbook)|Gemini cookbook notebooks|Apache-2.0|Python, GEMINI_API_KEY|
|45|[google-gemini/generative-ai-js](https://github.com/google-gemini/generative-ai-js)|Earlier Gemini JS SDK; prefer js-genai|Apache-2.0|npm, GEMINI_API_KEY|
|46|[google-gemini/gemini-fullstack-langgraph-quickstart](https://github.com/google-gemini/gemini-fullstack-langgraph-quickstart)|Full-stack Gemini+LangGraph agent|Apache-2.0|Node+Python servers, GEMINI_API_KEY|
|47|[google/adk-python](https://github.com/google/adk-python)|Google Agent Development Kit (Python)|Apache-2.0|pip, GEMINI_API_KEY/Vertex AI|
|48|[google/adk-js](https://github.com/google/adk-js)|Google Agent Development Kit (TS)|Apache-2.0|npm, GEMINI_API_KEY/Vertex AI|
|49|[GoogleCloudPlatform/generative-ai](https://github.com/GoogleCloudPlatform/generative-ai)|Vertex AI/Gemini samples|Apache-2.0|Google Cloud project + billing|
|50|[google-gemini/live-api-web-console](https://github.com/google-gemini/live-api-web-console)|Gemini Live voice/video console reference|Apache-2.0|Node, GEMINI_API_KEY|

## Patterns (original implementation only)
- UI polish: empty/loading states, skeletons, focus-visible styles, reduced-motion, keyboard shortcuts, accessible labels — Rowdy branding stays Rowdy's.
- Streaming: SSE/fetch streams via APIv3/APIv2, incremental render, stop/regenerate; keys never in browser.
- Markdown: sanitized pipeline, no raw HTML passthrough, safe links, code copy buttons.
- MCP: declarative config, placeholder env vars, least-privilege tokens (see Rowdy/Rowdy-Cloudflare `docs/integrations/mcp.example.json`).
- Cloudflare agents: Durable Objects via cloudflare/agents; Worker secrets; check plan limits before promising features.

Count: 50 listed (10+10+10+10+10).
