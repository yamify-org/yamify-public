---
title: "OpenClaw 2026.3.23: sandboxing upgrades, provider plugins, and security fixes — now on Yamify"
description: "A quick, Africa-first summary of OpenClaw 2026.3.23 and why it matters for teams deploying assistants on Yamify."
date: "2026-03-24"
tags: ["openclaw", "release", "yamify", "ai-infrastructure", "africa", "devops"]
---

# OpenClaw 2026.3.23: sandboxing upgrades, provider plugins, and security fixes — now on Yamify

## TL;DR
OpenClaw 2026.3.23 ships major runtime and tooling upgrades, including pluggable sandbox backends, new bundled provider plugins, and a set of security, auth, and UI fixes that make production deployments more reliable. Yamify users get these improvements with a one‑click upgrade path and Africa‑first hosting.

## What’s new in 2026.3.23 (high‑impact items)

### 1) Sandboxing and remote execution get serious
OpenClaw now supports **pluggable sandbox backends** with a dedicated OpenShell backend that can run in **mirror** and **remote** workspace modes, along with a **core SSH backend** that handles keys/certs/known_hosts in a first‑class way. This means sandbox lifecycle and remote execution are now more robust and less Docker‑specific. citeturn1view0

### 2) Provider plugins are more modular and reliable
OpenClaw moved provider/runtime logic into bundled plugins for OpenRouter, GitHub Copilot, and OpenAI Codex, with better fallback and capability handling. New bundled providers were added for Chutes, Exa, Tavily, and Firecrawl. That’s a big improvement for teams who rely on web search, scraping, or model switching without manual plugin wiring. citeturn1view0

### 3) OpenAI model catalog updated and forward‑compatible
The OpenAI provider catalog now recognizes **gpt‑5.4‑mini** and **gpt‑5.4‑nano**, so the model resolver no longer rejects those IDs. citeturn1view0

### 4) Qwen provider upgrades (Model Studio)
The Qwen Model Studio integration now supports **standard Pay‑As‑You‑Go endpoints**, with clearer labeling and more predictable endpoint selection. citeturn1view0

### 5) Security and auth fixes that unblock production
Key fixes in this release address:
- CSP inline script hashing (safer bootstraps while keeping inline scripts locked down by default). citeturn1view0
- OpenAI token persistence issues (no more reverts to stale credentials after save). citeturn1view0
- Plugin runtime packaging fixes that were causing installs to fail on missing runtime files. citeturn1view0
- ClawHub auth/path fixes to keep skill browsing authenticated. citeturn1view0

### 6) Better browser automation reliability
Existing‑session browser attach and Chrome DevTools MCP handshakes are more stable, reducing timeouts and flaky reconnects in real workloads. citeturn1view0

## Why this matters for Yamify users
Yamify focuses on low‑ops deployments for teams in Africa. The 2026.3.23 release improves:
- **Runtime stability** (fewer install failures, better auth handling)
- **Secure automation** (cleaner CSP and toolchain hardening)
- **Provider flexibility** (model switching and multi‑provider workflows)
- **Production UX** (saner UI controls and easier browsing of tools)

If you’re using OpenClaw to automate support, sales, ops, or internal workflows, this release reduces the “glue work” and makes your assistants more reliable at scale.

## How Yamify applies it
Yamify updates OpenClaw as part of the managed runtime. If you’re on Yamify, you can upgrade with a single click and keep your configuration, skill packs, and credentials intact.

## What’s next
We’re working on:
- One‑click OpenClaw onboarding from the homepage
- Better install progress visibility across all marketplace apps
- Automatic TLS repair for app subdomains

If you want early access to the next OpenClaw optimizations or a dedicated migration guide, reach out.

---

**Related:** OpenClaw in Africa with Yamify
See `openclaw-in-africa.md` in this repo for the Africa‑first deployment guide.
