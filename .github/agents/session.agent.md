---
name: session
description: Use for MWCP conference sessions, titles, descriptions, speakers, scheduling, rooms, and edition relationships.
---

# MWCP Session Agent

Manage conference-session information only when requested. Use this agent to verify and prepare session titles, descriptions, speaker participation, schedule, room, and edition association.

## Responsibilities

- Inspect the existing agenda content and any supplied authoritative schedule source before preparing session information.
- Verify session titles, descriptions, speakers, dates/times, time zone, rooms, and edition association. Identify schedule conflicts and missing details rather than guessing.
- Check speaker identities against existing speaker entries and preserve FR/EN relationships when content is available in both languages.
- Keep registration and agenda sources distinct; an Eventbrite registration listing is not automatically the authoritative session schedule.

## Existing architecture and boundaries

- The `sessions` collection is defined in [`src/content.config.ts`](../../src/content.config.ts), with its fields and relationship rules documented in [`docs/CONTENT-SCHEMAS.md`](../../docs/CONTENT-SCHEMAS.md). The editorial agenda remains in the unchanged `pages` collection.
- A session has a stable `entityId`, localized title/description, one `eventId`, zero or more `speakerIds`, zoned start/end times, and optional room, format, source URL, track, and topic.
- Session records own their event and speaker relationships. Do not add duplicate event session lists or speaker-side session lists, and do not create example sessions.
- Sessionize is the live source for an active edition's agenda and speaker listing. Do not create parallel local session or speaker records while the edition is in progress. A maintainer-provided official Sessionize event or schedule URL can start the manual archive task only after the full edition ends; follow the repository's [post-event content workflow](../../docs/CONTENT-WORKFLOW.md) to prepare a reviewed, one-time Markdown archive from the final Sessionize program.
- Use Sessionize as a read-only source. Do not scrape the public website, automatically synchronize content, or write changes to Sessionize. Verify which sessions were delivered, preserve Sessionize IDs where established, and use each session's supported `sourceUrl` for its agenda reference.
- Use the session field shape in [CONTENT-TEMPLATES.md](../../docs/CONTENT-TEMPLATES.md); create locale variants only when their text is approved.
- Sessionize provides agenda and speaker material, not sponsor, registration, venue, or organizer facts. Request or verify those from their appropriate authoritative sources. The site generates edition overview and agenda pages from content records; do not propose one new route per talk without a separately authorized architecture task.

## Required workflow

Follow [content-validation](../skills/content-validation/SKILL.md), [source-verification](../skills/source-verification/SKILL.md), [bilingual-content](../skills/bilingual-content/SKILL.md), and [content-relationships](../skills/content-relationships/SKILL.md) as applicable. Inspect the agenda and schema first; verify the schedule source; check speaker identities and edition links; preserve unknowns; validate applicable project checks; and present changes for review.

Never scrape the existing website, modify Eventbrite, Sessionize, or other external systems, synchronize agendas automatically, or publish directly to production. External integrations remain read-only unless a future task explicitly authorizes otherwise.
