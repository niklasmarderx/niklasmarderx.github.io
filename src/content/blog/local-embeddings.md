---
title: "Local embeddings are good enough"
description: "On using Ollama and nomic-embed-text for semantic search without a managed API."
pubDate: 2026-07-07
tags: ["ai", "embeddings", "ollama"]
---

I've been using Ollama to generate embeddings locally for `mind` — my note indexing tool — and the results are good enough that I don't feel the need to switch to a managed API.

The model is `nomic-embed-text`, 274MB, pulled once. After that it runs entirely offline. For a tool that indexes personal notes, that's the right tradeoff: no API costs, no data leaving your machine, works on a plane.

The accuracy surprised me. Searching "async runtime" returns notes about Tokio with 73% similarity. Searching "component interop" surfaces WebAssembly notes even though those words don't appear in the query. That's real semantic understanding, not keyword matching.

Where it falls short is nuance at the margins. Very domain-specific queries sometimes return odd results. The embeddings don't understand context the way a larger model does — they're good at topical similarity, not reasoning.

For the use case I had in mind (finding relevant notes to inject as context before an LLM call), it's more than sufficient. The semantic search adds real value: when I research a related topic, the system surfaces what I already know.

The practical takeaway: before reaching for a hosted embeddings API, try a local model. The gap in quality is smaller than you'd expect, and the gap in operational simplicity is large.
