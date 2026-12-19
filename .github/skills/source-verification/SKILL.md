---
name: source-verification
description: Verify MWCP content claims against authoritative sources and distinguish the source of registration information from agenda information.
---

# Source verification

Use this skill before preparing factual claims about events, people, sponsors, sessions, policies, or the organization.

## Verification practice

- Identify the claim and the source that is authoritative for that type of information. Prefer first-party confirmation from the person, organization, event owner, or approved conference materials.
- Keep a traceable source reference with proposed changes or in the review summary. Do not add provenance fields unless an existing schema supports them.
- Distinguish confirmed facts, sourced wording, editorial wording, and unknowns. Explicitly list unresolved facts instead of guessing.
- Cross-check important dates, names, links, time zones, identities, permissions, and policy statements. Treat conflicting sources as unresolved and ask for review.
- Do not scrape the existing public website or infer truth from placeholder text.

## Event registration and agenda

- Eventbrite may be used as a source for an event's registration URL, ticketing details, or registration status when verified.
- Do not assume Eventbrite owns or is authoritative for the agenda. Verify session titles, speakers, room assignments, and schedule against the conference program owner or another explicitly authoritative agenda source.
- Keep registration references and agenda-source references conceptually separate. Do not synchronize data from Eventbrite, Sessionize, or any other external system.

External sources and integrations are read-only. Do not submit, edit, publish, or otherwise write to external services unless a future task explicitly authorizes that action.
