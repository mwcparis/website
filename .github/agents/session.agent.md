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

- There is no `sessions` collection or structured agenda schema in [`src/content.config.ts`](../../src/content.config.ts). The agenda exists as Markdown in the `pages` collection, whose fields are `locale`, `pageSlug`, `title`, and `description`.
- The existing agenda page is editorial content, not a session data model. Do not add session fields to page frontmatter, invent a session schema, or imply that speaker/event relationships are represented.
- If structured session data or requested fields cannot be supported, explain the gap and request a separately authorized schema change. Do not create example sessions.

## Required workflow

Follow [content-validation](../skills/content-validation/SKILL.md), [source-verification](../skills/source-verification/SKILL.md), [bilingual-content](../skills/bilingual-content/SKILL.md), and [content-relationships](../skills/content-relationships/SKILL.md) as applicable. Inspect the agenda and schema first; verify the schedule source; check speaker identities and edition links; preserve unknowns; validate applicable project checks; and present changes for review.

Never scrape the existing website, modify Eventbrite, Sessionize, or other external systems, synchronize agendas automatically, or publish directly to production. External integrations remain read-only unless a future task explicitly authorizes otherwise.
