# PLANS.md — Codex ExecPlan Rules

Use an ExecPlan for large features, repo migrations, design conversion, Sanity schema changes, production hardening, or any task that touches more than five files.

An ExecPlan must be self-contained. It must not rely on chat history. It must name exact files and commands.

Every ExecPlan must contain:

## Purpose

Explain what user-visible result will exist after completion.

## Current State

Summarize relevant files, design constraints, existing code, and any known placeholders.

## Target State

Describe the final behavior and structure.

## Milestones

Each milestone must be independently verifiable.

## Progress

Use checkboxes. Update after every meaningful step.

## Decision Log

Record decisions, date, and rationale.

## Surprises & Discoveries

Record unexpected constraints, package/API behavior, build errors, or design mismatches.

## Validation

List exact commands:
- `npm run lint`
- `npm run typecheck`
- `npm run build`
- other available tests

Include expected results.

## Handoff

At the end, state:
- what changed
- files touched
- commands run
- unresolved issues
- next safe task

When implementing an ExecPlan, do not stop to ask for next steps unless a secret, credential, or missing asset blocks progress. Use reasonable defaults and record them.
