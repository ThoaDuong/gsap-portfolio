# Triage labels

This repo uses the canonical five-label triage vocabulary:

| Label | Purpose |
|-------|---------|
| `needs-triage` | Issue awaits triage (no status yet) |
| `needs-info` | Agent is blocked; needs more context from the user |
| `ready-for-agent` | Issue is clear and actionable; ready for an agent to work on it |
| `ready-for-human` | Agent has prepared the work; a human should review and decide |
| `wontfix` | Intentionally not fixing (rejected, out of scope, etc.) |

The `triage` skill applies these labels automatically. Do not override these names — if you need different label strings, edit this file and re-run the `setup-matt-pocock-skills` skill to update the label mapping.
