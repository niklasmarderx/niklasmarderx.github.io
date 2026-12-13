---
title: "MCP is simpler than I thought"
description: "Building a Model Context Protocol server for mind took about 100 lines."
pubDate: 2026-10-06
tags: ["mcp", "ai", "tooling"]
---

Model Context Protocol (MCP) is Anthropic's standard for giving AI models access to external tools and data. I added MCP support to `mind` so that Claude Code can query my local notes directly — without me having to copy-paste anything.

I expected it to be complicated. It wasn't.

The `@modelcontextprotocol/sdk` package handles the wire protocol. You define tools with a name, a description, and an input schema. The SDK calls your handler when the model invokes a tool. That's the whole model.

```ts
server.tool('search_notes', { query: z.string() }, async ({ query }) => {
  const results = await search(query, 5);
  return { content: [{ type: 'text', text: JSON.stringify(results) }] };
});
```

Three tools — `search_notes`, `get_note`, `list_notes` — took about 100 lines total including error handling.

The tricky part was the transport. MCP servers communicate over stdio when invoked as a subprocess. Claude Code starts the server fresh for each session, so you can't hold state in memory between calls. Everything has to come from the SQLite database.

Adding it to Claude Code's config is one JSON block:

```json
{ "mind": { "command": "mind", "args": ["serve", "--mcp"] } }
```

After that, Claude Code can call `search_notes` directly. It's a small thing but it closes the loop nicely — the notes I write end up as context in the tool I use to write more code.
