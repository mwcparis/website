---
name: content-relationships
description: Check for duplicate MWCP entities and verify content links without inventing unsupported identity or relationship fields.
---

# Content relationships

Use this skill when adding or updating an event, speaker, sponsor, organizer, session, or related page.

## Identity and duplicate checks

- Inspect all relevant collection entries, including language variants and earlier editions, before proposing a new entity.
- Compare verified distinguishing details, not just display names. Treat likely matches as candidates for human confirmation; do not merge records or decide identity from a name alone.
- Use the stable `entityId` defined by the relevant collection schema. Locale variants share one `entityId`; do not create an identity per language or event.
- Reuse a verified speaker, sponsor, or organizer identity across editions. Event participation and sponsor tiers / organizer roles belong to the event's `sponsors` and `organizers` fields.
- Sessions own their `eventId` and `speakerIds`. Derive event session lists and reverse person relationships rather than storing duplicate links.
- Check that shared factual fields match across locale variants, and run `npm run validate:content` to detect duplicate IDs and broken references.

## Schema limits

- Inspect [`src/content.config.ts`](../../../src/content.config.ts) before adding any relationship.
- Collection fields and relationship rules are documented in [`docs/CONTENT-SCHEMAS.md`](../../../docs/CONTENT-SCHEMAS.md). Use only those schema fields; filenames are not global identifiers.
- References are stable string identifiers validated across collections; placeholder entries are not valid targets. A requested relationship not represented in the documented schemas remains unsupported.
- A suspected duplicate, unclear identity, or missing target must be surfaced for review, not silently resolved.
