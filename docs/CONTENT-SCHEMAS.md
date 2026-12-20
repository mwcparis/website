# MWCP content schemas

The Astro collections are declared in [`src/content.config.ts`](../src/content.config.ts), with their record schemas in [`src/content/schemas.ts`](../src/content/schemas.ts). Schemas describe content only; they do not add routes, render structured schedules, or migrate conference data.

For the post-event archival procedure, see [CONTENT-WORKFLOW.md](./CONTENT-WORKFLOW.md). Copy-ready examples are in [CONTENT-TEMPLATES.md](./CONTENT-TEMPLATES.md).

## Entities and fields

All structured records use `locale` (`fr` or `en`) and a stable kebab-case `entityId`. Each entity has at most one Markdown record per locale. `entityId` remains the same across translations and editions; it is not derived from a filename.

| Collection | Required fields | Optional fields |
| --- | --- | --- |
| `editions` (events) | `locale`, `entityId`, `title`, `description`, `year`, `startDate`, `endDate`, `venue.name`, `venue.locality`, `status` | `venue.region`, `venue.country`, `registrationUrl`, `registrationProvider`, `sponsors`, `organizers`, `seo.title`, `seo.description` |
| `sessions` | `locale`, `entityId`, `eventId`, `title`, `description`, `speakerIds`, `startTime`, `endTime` | `room`, `format`, `sourceUrl`, `track`, `topic` |
| `speakers` | `locale`, `entityId`, `name`, `role`, `biography` | `organization`, `profileImage`, `links` |
| `sponsors` | `locale`, `entityId`, `name`, `description` | `websiteUrl`, `logo`, `links` |
| `organizers` | `locale`, `entityId`, `displayName`, `biography` | `profileImage`, `links` |
| `pages` | Existing `locale`, `pageSlug`, `title`, `description` | `featuredSpeakerIds` on the homepage; Markdown body and route pairing remain as before |

`role` on a speaker is their professional title. `links` is a list of `{ label, url }`; URLs must use HTTP or HTTPS. Image fields accept a repository-relative path beginning with `/` or `./`, or an HTTP(S) URL. Provide images only when the reuse rights are verified.

Event `status` is one of `upcoming`, `registration-open`, `registration-closed`, `sold-out`, `completed`, or `cancelled`. Event dates use quoted ISO calendar dates (`YYYY-MM-DD`). Session date-times must be ISO date-times with an explicit timezone offset or `Z`.

## Relationships

- Each session declares its single `eventId` and zero or more `speakerIds`. The event's sessions are derived from those session records; do not duplicate a session list on the event.
- Each event may declare `sponsors` as `{ sponsorId, tier }` items and `organizers` as `{ organizerId, role }` items. These are the authoritative participation relationships, so a sponsor's tier and an organizer's role can differ by event.
- Do not add event lists to speakers, sponsors, or organizers. Reverse relationships are derived from sessions and event participation.
- Every referenced identifier must resolve to a structured record in its respective collection. A placeholder record is not a valid relationship target.
- Duplicate `entityId` values are permitted only across different locales of the same collection. Two records in the same locale cannot share an identifier. A relationship list cannot repeat the same target.
- Locale variants of one entity must agree on shared facts: event dates, venue, status and participation; session event, speakers, time and room; and person/organization identity, profile image, and public links. Titles, descriptions, biographies, and topics may be localized.

Astro validates each record against Zod during content loading/build. `npm run validate:content` additionally checks cross-collection references, duplicate identities, and shared-field consistency. Both `npm run build` and `npm run test:i18n` run that relationship validation before building.

## Localization

French remains the default language; supported locales remain `fr` and `en`. As with editorial pages, each translation is a locale-specific Markdown entry, and the English variant lives under that collection's `en/` directory. Unlike separate identities, localized entity entries share one `entityId`. Shared factual metadata is repeated consistently; reader-facing text is localized. A locale may be absent until its translation is approved—do not invent translations to complete a pair.

Existing editorial page fields, paired `pageSlug`, localized routes, and SEO title/description behavior are unchanged. Event SEO metadata is optional and localized through the event's locale-specific entry.

The homepage may set up to 10 `featuredSpeakerIds` to curate its speaker
carousel. Each value is a stable speaker `entityId`; the French and English
homepages should list the same IDs in the same order. The build verifies that
every selected speaker exists in that locale and has a session in the 2025
edition. Speaker names, biographies, and available profile images continue to
come from the speaker collection rather than being duplicated on the page.

## Examples

The snippets below illustrate schema field shapes only. Their values are illustrative and must not be added as conference content. An event record keeps registration distinct from its agenda:

```yaml
---
locale: fr
entityId: example-edition
title: Nom de l'édition
description: Description approuvée de l'édition.
year: 2030
startDate: "2030-06-23"
endDate: "2030-06-24"
venue:
  name: Example venue
  locality: Example city
  country: Example country
registrationUrl: https://tickets.example.org/example-edition
registrationProvider: Example Tickets
status: upcoming
sponsors:
  - sponsorId: example-sponsor
    tier: Gold
organizers:
  - organizerId: example-organizer
    role: Organizing committee
seo:
  title: Nom de l'édition
  description: Approved search description.
---
```

```yaml
# src/content/sessions/<session>.md
---
locale: fr
entityId: example-session
eventId: example-edition
title: Titre approuvé
description: Description approuvée.
speakerIds: [speaker-identifier]
startTime: "2030-06-23T09:30:00+02:00"
endTime: "2030-06-23T10:00:00+02:00"
room: Salle principale
format: Keynote
sourceUrl: https://agenda.example.org/session
track: Collaboration
topic: SharePoint
---
```

```yaml
# src/content/speakers/<speaker>.md
---
locale: fr
entityId: speaker-identifier
name: Nom approuvé
role: Titre professionnel
organization: Organisation
biography: Biographie approuvée.
profileImage: /images/speakers/speaker.jpg
links:
  - label: Profil public
    url: https://example.org/profile
---
```

```yaml
# src/content/sponsors/<sponsor>.md
---
locale: fr
entityId: example-sponsor
name: Organisation partenaire
description: Description approuvée.
websiteUrl: https://example.org
logo: /images/sponsors/example.svg
---
```

```yaml
# src/content/organizers/<organizer>.md
---
locale: fr
entityId: example-organizer
displayName: Nom approuvé
biography: Biographie approuvée.
profileImage: /images/organizers/organizer.jpg
links:
  - label: Profil public
    url: https://example.org/profile
---
```

## Compatibility and responsibilities

Existing edition, speaker, and sponsor placeholder files remain valid and unchanged. They are still examples, not MWCP records. Their legacy `placeholder: true` shape is accepted alongside the structured records; no real records are required for a successful build. Sponsor `tier` on a legacy placeholder is not authoritative event data. To preserve the existing sponsor-card prop contract without making tier global, structured sponsor entries may omit `tier`; the parsed value is an empty string, and any non-empty sponsor-level tier is rejected. Real tiers belong only on an event's `sponsors` relationships.

The Event Agent verifies editions, dates, venue, registration references, and event sponsor/organizer participation. The Session Agent manages localized sessions and their event/speaker references. Speaker, Sponsor, and Organizer Agents manage reusable identities and localized profiles, not event-specific roles or tiers. The Content Agent continues to manage editorial pages and FR/EN consistency without changing their schema.

The schema work does not establish source authority, verify image rights, or authorize factual content migration. Verify sources and permissions before adding any real record.
