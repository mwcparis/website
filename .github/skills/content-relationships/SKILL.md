---
name: content-relationships
description: Check for duplicate MWCP entities and verify content links without inventing unsupported identity or relationship fields.
---

# Content relationships

Use this skill when adding or updating an event, speaker, sponsor, organizer, session, or related page.

## Identity and duplicate checks

- Inspect all relevant collection entries, including language variants and earlier editions, before proposing a new entity.
- Compare verified distinguishing details, not just display names. Treat likely matches as candidates for human confirmation; do not merge records or decide identity from a name alone.
- Reuse a verified identity across editions when the existing content model supports that relationship. Do not create one person or sponsor record per edition just to represent participation.
- Check existing links and references for target, locale, and consistency. Report broken or ambiguous references.

## Schema limits

- Inspect [`src/content.config.ts`](../../../src/content.config.ts) before adding any relationship.
- The current schemas do not define entity IDs, foreign keys, event participation, speaker-to-session, sponsor-to-edition, or organizer relationships. The repository has no structured organizer or session collection.
- Do not invent frontmatter keys, use filenames as undocumented global identifiers, or imply a relationship is recorded when it is not. Explain unsupported links and request a separately authorized schema change.
- A suspected duplicate, unclear identity, or missing target must be surfaced for review, not silently resolved.
