---
name: bilingual-content
description: Prepare and review MWCP French and English content using the repository's existing locale and page-pairing conventions.
---

# Bilingual content

Use this skill whenever content has French and English versions or when a change affects localized routes.

## Existing conventions

- [`src/i18n/config.ts`](../../../src/i18n/config.ts) defines `fr` as the default locale and `fr` plus `en` as the supported locales.
- For the `pages` collection, French Markdown files are at the collection root and English variants are under `en/`. Each entry declares its own `locale` and shares the same `pageSlug` with its paired page.
- Structured entity collections follow the same locale file layout. Translations of one entity share a stable `entityId`; shared factual fields must agree, while reader-facing text can be localized.
- Collection schemas are defined in [`src/content.config.ts`](../../../src/content.config.ts). Inspect the relevant collection before creating files; do not assume every collection has the same directory or pairing rules.
- Localized page routes and available language links are derived in [`src/pages/[...slug].astro`](../../../src/pages/[...slug].astro). UI translations are maintained in [`src/i18n/ui.ts`](../../../src/i18n/ui.ts).

## Guidance

- Preserve facts, intent, policy meaning, links, and publication state across languages; write naturally rather than translating word-for-word.
- Check that locale frontmatter and shared page slug agree. Verify that every requested locale exists; call out a missing translation rather than silently treating one language as complete.
- For structured entities, validate `entityId` and shared-field consistency with `npm run validate:content`. An unapproved or unavailable translation may be absent; never create a duplicate identity or invent translation text.
- Do not create new locale identifiers, routing patterns, translation frameworks, or a parallel i18n system.
- Do not claim a translation is verified when source text or authoritative terminology is missing. Request review for policy, legal, or other meaning-sensitive language.
