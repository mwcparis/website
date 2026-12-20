# MWCP content templates

These are field-shape templates, not verified conference records. Replace every
`<...>` value with verified information and remove optional fields that are
unknown or unused before saving. They intentionally do not validate as written.
Use the collection schemas in [CONTENT-SCHEMAS.md](./CONTENT-SCHEMAS.md) as the
source of truth.

For each entity, save French at the collection root and English under `en/`.
Keep the same `entityId` and shared factual fields in both locale files; write
localized titles and descriptions rather than copying an unreviewed translation.

## Session

Create `src/content/sessions/<session-id>.md` and, when an approved English
version is available, `src/content/sessions/en/<session-id>.md`.

```yaml
---
locale: fr
entityId: <stable-session-id>
eventId: <edition-entity-id>
title: <verified-session-title-in-French>
description: <verified-session-description-in-French>
speakerIds:
  - <existing-speaker-entity-id>
startTime: "<YYYY-MM-DD>T<HH:MM:SS>+<UTC-offset>"
endTime: "<YYYY-MM-DD>T<HH:MM:SS>+<UTC-offset>"
room: <verified-room>
sourceUrl: <verified-Sessionize-session-or-schedule-URL>
track: <verified-track>
topic: <verified-topic>
---
```

Use the same `entityId`, `eventId`, speaker IDs, times, room, and source in the
English record; set `locale: en` and provide an approved English title and
description. `room`, `track`, and `topic` are optional. Omit unknown values
rather than guessing. The `speakerIds` list may be empty only when the session
has no confirmed speakers.

## Sponsor

Create `src/content/sponsors/<sponsor-id>.md` and, when available,
`src/content/sponsors/en/<sponsor-id>.md`.

```yaml
---
locale: fr
entityId: <stable-sponsor-id>
name: <verified-organization-name>
description: <verified-description-in-French>
websiteUrl: <verified-HTTP-or-HTTPS-URL>
logo: <approved-repository-image-path-or-verified-HTTP(S)-URL>
links:
  - label: <link-label>
    url: <verified-HTTP-or-HTTPS-URL>
---
```

`websiteUrl`, `logo`, and `links` are optional; omit them if unverified or
unused. Confirm logo reuse rights before adding an asset or URL. Do not add a
`tier` here: record the confirmed edition-specific tier in that edition's
`sponsors` list:

```yaml
sponsors:
  - sponsorId: <existing-sponsor-entity-id>
    tier: <confirmed-tier-for-this-edition>
```

## Previous edition

Create `src/content/editions/<year>.md` and
`src/content/editions/en/<year>.md`. Use `status: completed` only after the
edition has ended and its details have been verified.

```yaml
---
locale: fr
entityId: <stable-edition-id>
title: <verified-edition-title-in-French>
description: <verified-edition-description-in-French>
year: <four-digit-year>
startDate: "<YYYY-MM-DD>"
endDate: "<YYYY-MM-DD>"
venue:
  name: <verified-venue-name>
  locality: <verified-city>
  region: <verified-region>
  country: <verified-country>
registrationUrl: <verified-registration-page-URL>
registrationProvider: <verified-provider-name>
status: completed
sponsors:
  - sponsorId: <existing-sponsor-entity-id>
    tier: <confirmed-tier>
organizers:
  - organizerId: <existing-organizer-entity-id>
    role: <verified-role-for-this-edition>
---
```

Use the same `entityId`, year, dates, venue, status, sponsor relationships, and
organizer relationships in the English file. Set `locale: en` and provide
approved English title and description. `venue.region`, `venue.country`,
`registrationUrl`, `registrationProvider`, `sponsors`, `organizers`, and the
edition's SEO fields are optional; remove them if not verified or not
applicable. Do not add session lists or an agenda URL to the edition record:
sessions link to the edition through `eventId`.
