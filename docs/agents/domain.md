# Domain docs layout

This repo uses a **single-context** domain doc layout:

- **Root context**: [/CONTEXT.md](../../CONTEXT.md) — repo-level glossary, terminology, and domain model
- **Architecture decisions**: [/docs/adr/](../../docs/adr/) — architectural decision records (ADRs) for major choices

When you work on a feature, start by reading `CONTEXT.md` to ground yourself in the domain vocabulary. If an ADR exists for the area you're changing, read it to understand the historical context and tradeoffs.

## Create context and ADRs

If you discover a new architectural decision or domain concept worth recording:

1. **CONTEXT.md** — add a section describing the term or architectural principle
2. **docs/adr/NNNN-short-title.md** — create a new ADR if the decision is substantial (affects multiple files, is non-obvious, or has tradeoffs worth documenting)

Use the [ADR template](./adr-template.md) to get started.
