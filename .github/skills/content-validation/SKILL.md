---
name: content-validation
description: Inspect MWCP content schemas, follow the shared content workflow, and run relevant validation checks before review.
---

# Content validation

Use this skill before and after any requested content change.

## Shared content lifecycle

1. Inspect the target content, its collection definition, and the relevant route or rendering code.
2. Identify the authoritative information source and record any uncertainty.
3. Retrieve or receive verified information; do not scrape the existing website or present placeholders as facts.
4. Search for existing entities and relationships before adding or changing records.
5. Prepare French and English content using the repository's existing conventions where both locales apply.
6. Validate frontmatter against the actual schema, verify supported references and links, and preserve existing content not covered by the request.
7. Run the smallest relevant project checks, report their results, and present changes for human review.

If the schema cannot represent requested information, stop before adding unsupported fields or changing architecture. Explain the limitation and request a separately authorized schema task. Never set placeholder records to appear factual or invent missing information.

## Repository checks

Use scripts defined in `package.json`; currently they include:

- `npm run check` for Astro and TypeScript diagnostics.
- `npm run build` for static generation and content schema validation.
- `npm run validate:content` for cross-collection references and cross-locale entity consistency.
- `npm run test:content` for content-schema and relationship tests.
- `npm run test:i18n` when localized routes or translation consistency are affected.
- `npm run test:repository` when repository metadata handling is affected.

Choose checks relevant to the change. Do not add dependencies or validation frameworks for routine content edits. Report failures explicitly; do not hide them or claim a check passed if it was not run.

Never publish directly to production or write to external services. External integrations are read-only unless a future task explicitly authorizes otherwise.
