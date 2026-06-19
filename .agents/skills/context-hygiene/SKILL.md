---
name: context-hygiene
description: Use for large tasks, long sessions, HTML conversion, or whenever token/context pressure is likely. Enforces small, resumable work and prevents loading huge files unnecessarily.
---

# Context Hygiene Skill

## Goal

Keep Codex productive over long implementation sessions without losing context or flooding the prompt.

## Rules

1. Keep root `AGENTS.md` small.
2. Put detailed workflows in skills.
3. Use `memory/TASK_LEDGER.md` as the durable progress log.
4. Use `PLANS.md` for multi-file or multi-hour work.
5. Do not read `source/full-design.html` in full unless absolutely necessary.
6. Use search-first workflows:
   - `rg "id=\"home|id=\"about|id=\"services|id=\"certificates|id=\"testimonials|id=\"location|id=\"faq" source/full-design.html`
   - `rg ":root|--navy|--green|--radius|--shadow" source/full-design.html`
   - `rg "شاهد جميع الشهادات|certificate|testimonial|faq" source/full-design.html`
7. Extract one section at a time into a temporary note if needed.
8. After every two to four major edits, update `memory/TASK_LEDGER.md`.
9. Before stopping, write a handoff entry with next safe step.

## Output discipline

- Prefer modifying files over explaining.
- Keep terminal summaries short.
- Do not paste huge file contents into chat.
- Do not duplicate the same instruction in multiple docs unless needed.
