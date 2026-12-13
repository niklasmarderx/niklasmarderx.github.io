---
title: "Semantic search in 50 lines"
description: "You don't need a vector database for personal-scale semantic search."
pubDate: 2026-09-08
tags: ["ai", "search", "typescript"]
---

When I was planning the search layer for `mind`, I looked at vector databases: Chroma, Qdrant, Weaviate. They're all fine tools. But adding a persistent external service to a personal CLI tool that runs on one machine felt like the wrong call.

The alternative: store embeddings as BLOBs in SQLite, load them into memory at query time, and compute cosine similarity in TypeScript. Here's the core:

```ts
function cosine(a: Float32Array, b: Float32Array): number {
  let dot = 0, normA = 0, normB = 0;
  for (let i = 0; i < a.length; i++) {
    dot += a[i] * b[i];
    normA += a[i] ** 2;
    normB += b[i] ** 2;
  }
  return dot / (Math.sqrt(normA) * Math.sqrt(normB));
}
```

That's it. Embed the query, score every note against it, sort, return the top results.

At the scale I'm operating at — a few hundred notes — this runs in under 10ms. If you had 50,000 notes it would slow down noticeably, but I don't have 50,000 notes. Neither do most people.

The rule I try to follow: reach for the complex solution when you've exhausted the simple one, not before. A vector database adds infrastructure to manage, a process to keep running, and a new failure mode. Fifty lines of TypeScript has none of those.

If `mind` ever needs to index hundreds of thousands of notes, I'll revisit it. Until then, the simple version works.
