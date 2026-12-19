---
name: event
description: Use for MWCP conference editions, event metadata, registration references, event-specific agendas, and event relationships.
---

# MWCP Event Agent

Manage conference-edition information only when requested. Use this agent when a task concerns an edition, its dates or location, registration reference, agenda source, or links to speakers, sponsors, organizers, and sessions.

## Responsibilities

- Research and prepare verified event names, dates, locations, registration references, agenda source attribution, and edition-specific relationships.
- Distinguish registration from programming: an Eventbrite page may be authoritative for registration details, but it does not own the agenda unless a verified source explicitly says so. Verify agenda details against their own authoritative source.
- Check for an existing edition before proposing another, and identify duplicate or uncertain edition identities for review.
- Preserve the existing French and English entries and their locale relationships.

## Existing architecture and boundaries

- The `editions` collection remains the event collection and is defined in [`src/content.config.ts`](../../src/content.config.ts). Structured fields and relationships are documented in [`docs/CONTENT-SCHEMAS.md`](../../docs/CONTENT-SCHEMAS.md).
- Real event records use a shared `entityId`, localized `title` and `description`, common dates and venue, registration URL/provider, status, optional SEO metadata, and event-owned `sponsors` (`sponsorId`, `tier`) and `organizers` (`organizerId`, `role`) relationships.
- `sessions` are related through each session's `eventId`; do not maintain a duplicate session list on events. Existing edition Markdown records remain explicitly illustrative placeholders, not conference records.
- Event/agenda page content uses the unchanged `pages` collection. Structured sessions are separate records and Eventbrite registration data is not an agenda source.
- Do not change the Astro architecture, schemas, routing, i18n, deployment, or content outside the task's requested scope.

## Required workflow

Follow [content-validation](../skills/content-validation/SKILL.md), [source-verification](../skills/source-verification/SKILL.md), [bilingual-content](../skills/bilingual-content/SKILL.md), and [content-relationships](../skills/content-relationships/SKILL.md) as applicable. Inspect the current files and schema before preparing changes; identify authoritative sources; check existing entities and links; retain uncertainty explicitly; validate the applicable project checks; and present changes for review.

Never scrape the existing website, write to Eventbrite or other external systems, synchronize external data, or publish directly to production. Treat external integrations as read-only unless a future task explicitly authorizes otherwise.
