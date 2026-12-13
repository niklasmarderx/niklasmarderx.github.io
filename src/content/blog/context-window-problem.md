---
title: "The LLM context window problem"
description: "Why I built context-rs, and how I think about splitting codebases for LLM consumption."
pubDate: 2026-11-10
tags: ["rust", "llm", "tooling"]
---

The basic problem: a codebase has 200,000 tokens worth of content. A model context window is 200,000 tokens. So you can just dump the whole codebase in, right?

Not quite. Even if it fits, you don't want to. Most of the codebase isn't relevant to the question you're asking. Drowning a model in irrelevant context degrades response quality. You want to give it the right subset of the code — the files, functions, and types that are actually related to what you're working on.

This is what `context-rs` is for. It takes a codebase and produces structured context windows: relevant files and their relationships, sized to fit a target token budget.

The hard part is "relevant." My current approach is a combination of:
- File path and name proximity to a seed set
- Import/dependency graph traversal
- Recency (recently modified files are probably more relevant)
- Explicit includes and excludes

None of this is magic. It's heuristics. Sometimes the wrong files get included; sometimes important ones get dropped. The goal is to be better than "dump everything" without being so complex that the curation itself becomes a problem.

The other issue is freshness. Context windows for LLM tools need to be generated quickly — you don't want to wait 30 seconds for context before you can ask a question. `context-rs` is fast enough to run inline, which is what matters for the interactive use case.

There's a lot of room to improve the relevance model. It's one of those problems where 80% of the value comes from getting the basics right.
