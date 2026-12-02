# RAG sources — "Ask about Jhonne"

Curated sources for the About-page chatbot (see `docs/rag-chatbot-plan.md`).
Only files in `en/` and `pt-BR/` are indexed; this README is not.

## Rules

- Every fact must come from a source listed in the file's `sources` field
  (the CV, this repository, or a public README). No guesses.
- **No phone numbers and no addresses.** City names are fine.
- The same topic has the same file name and `id` in both languages.
- `url` (optional) is the public link shown on the source card; `sources`
  is internal provenance for review and is never shown to visitors.
- After editing, rebuild the index (R2: `scripts/build-rag-index.mjs`).

## Front matter

```yaml
---
id: project-pong            # same in both languages
title: Multiplayer Pong     # shown on the source card
lang: en                    # en | pt-BR
url: https://github.com/... # optional public link
sources: [constants/projects.ts, github.com/Jhonneg/PongJS README]
---
```

## Review checklist (owner)

- [ ] Every statement is true and current.
- [ ] Nothing private (phone, address, salary, personal life).
- [ ] Portuguese and English say the same thing.
