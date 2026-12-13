---
title: "node:sqlite is built into Node now"
description: "Node v22 ships with SQLite. No gyp, no native compilation, no Xcode license prompts."
pubDate: 2026-06-09
tags: ["node", "sqlite", "tooling"]
---

I tried to install `better-sqlite3` for a side project last month and hit a gyp build failure. The fix was agreeing to the Xcode license (`sudo xcodebuild -license`). I've done this before. I'll probably do it again. Native Node modules are a recurring low-grade pain.

While debugging it, I noticed something in the Node v22 release notes: `node:sqlite` — a built-in SQLite module using `DatabaseSync`. No native compilation. No dependencies. Just works.

```js
import { DatabaseSync } from 'node:sqlite';
const db = new DatabaseSync(':memory:');
db.exec('CREATE TABLE notes (id INTEGER PRIMARY KEY, content TEXT)');
```

It requires `--experimental-sqlite` for now, which is easy to handle in a wrapper script. The API is synchronous, which is actually fine for most use cases — especially small tools where you're not juggling thousands of concurrent reads.

I rewrote `mind`'s storage layer with it. The code got shorter. The build got simpler. No more gyp.

The experimental flag is a reasonable tradeoff. For production systems at scale, `better-sqlite3` is probably still the right call. For personal tools and side projects, the built-in module is good enough and the developer experience is significantly better.

Worth knowing about.
