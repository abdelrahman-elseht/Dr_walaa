---
name: project-memory
description: Use when starting any task in this repository, when context may be stale, or when updating durable project memory. Keeps the agent grounded in Dr. Walaa clinic template decisions without relying on chat history.
---

# Project Memory Skill

## Purpose

Prevent hallucination and context drift by grounding work in repository files, not prior conversation.

## When to use

Use at the start of:
- any implementation task
- any design-to-code task
- any Sanity schema task
- any production-hardening task
- any handoff or continuation task

## Steps

1. Read `memory/PROJECT_MEMORY.md`.
2. Read `memory/DECISIONS.md`.
3. Read the latest relevant entries in `memory/TASK_LEDGER.md`.
4. If a task is large, create or update an ExecPlan using `PLANS.md`.
5. Do not assume details that are absent from memory or source files.
6. When making a new decision, append it to `memory/DECISIONS.md`.
7. When finishing a meaningful step, append a compact entry to `memory/TASK_LEDGER.md`.

## Anti-hallucination rules

- If the HTML file is missing, create a placeholder workflow and record that the source design is pending.
- If a credential is missing, add an `.env.example` placeholder; do not invent secrets.
- If a URL is missing, add a CMS field and fallback placeholder.
- If an API behavior is uncertain, inspect installed package docs/types or official docs before implementing.
