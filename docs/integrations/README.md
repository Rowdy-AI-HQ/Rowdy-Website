# External integrations index — Rowdy-Website


Licenses checked 2026-12-22 via GitHub license metadata. 50 external repos: 10 UI + 10 features/agents + 10 Cloudflare + 10 Claude/Anthropic/MCP + 10 Gemini/Google. Reference only — nothing is vendored, no upstream code/branding/assets copied. Listing ≠ already integrated. Re-check upstream `LICENSE` before adopting code; `NOASSERTION`/`none detected` means GitHub could not map a standard license (custom/multi-license/no license file) — treat as all-rights-reserved until reviewed. No keys in source or in this static site; chat/AI features need a server/Worker holding keys.


Priority here (static multi-page website): UI polish patterns (assistant-ui, lobe-chat, novel), Cloudflare Pages/templates/pages-plugins, Turnstile for the contact form (note #27 not found upstream — use Cloudflare Turnstile docs), sanitized markdown if a blog/chat is added, streaming only via APIv3/APIv2 Workers. Safe improvement in this change: this index + public integrations.html page (all 50 links) + polish checklist below; no runtime dependency added.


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
|21|[cloudflare/workers-
