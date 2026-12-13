---
title: "What I shipped in 2026"
description: "A look back at the projects, experiments, and decisions that defined this year."
pubDate: 2026-12-08
tags: ["reflection", "open-source"]
---

A quick accounting of what this year looked like.

**glow** — a CLI hub that connects Ember, rune, mind, agentcron, and notemind under one command. The idea was to avoid having a dozen disconnected tools. It's become the thing I actually use every day: `glow research`, `glow review`, `glow mind search`. Probably the most useful thing I built this year.

**mind** — local semantic memory using Ollama embeddings and SQLite. Every research note I write gets indexed, and future research queries get relevant context injected automatically. It also runs as an MCP server so Claude Code can query my notes directly.

**agentcron** — scheduled AI automation. I added an OpenAI-compatible provider so it can run against local models via Ollama as well as hosted APIs.

**revscope** — upgraded the Angular version from 17 to 21. Mostly a dependency maintenance task, but the merge conflict archaeology was interesting.

**glow review** — PR review via `gh pr diff` piped to Ember. It's been useful for catching things I'd otherwise miss in my own PRs.

A few things I'd do differently: I started too many projects that need a lot of work to become truly useful. `context-rs` and `patchwork` are both half-finished in ways that matter. Next year I want to spend more time deepening existing tools than starting new ones.

The MSc thesis is submitted and graded. That's the other thing that happened this year.
