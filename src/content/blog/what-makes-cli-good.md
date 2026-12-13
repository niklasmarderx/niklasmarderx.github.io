---
title: "What makes a CLI tool good"
description: "Some notes on what I try to get right when building command-line tools."
pubDate: 2026-08-11
tags: ["cli", "tooling", "rust", "typescript"]
---

I've built a few CLI tools now — `glow`, `mind`, `hotswap`, various internal things — and I keep running into the same tension: when does a collection of scripts become a product?

A few things I've landed on:

**Compose, don't integrate.** The temptation when building a hub tool like `glow` is to absorb the functionality of everything it wraps. Don't. `glow review` calls `gh pr diff` and pipes it to `ember`. It doesn't reimplement git diff parsing. When one of those tools gets better, `glow` gets better for free.

**Fail loudly, degrade gracefully.** If a dependency isn't installed, say so and suggest how to fix it. If a feature requires an optional dependency, disable that feature with a clear message rather than crashing. Users don't read documentation until something breaks.

**Output for humans by default.** Structured output (`--json`) is useful for scripting, but the default should be something a human can read without a manual. Spinners, colors, and formatting aren't decoration — they're communication.

**The binary is the documentation.** `--help` should be enough to figure out what a command does and how to call it. If it isn't, the interface is probably wrong, not the help text.

The tools I find myself using daily are the ones that feel obvious after five minutes. That's the goal.
