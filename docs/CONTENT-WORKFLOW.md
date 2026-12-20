# MWCP post-event content workflow

Use this procedure to preserve an edition after the full conference has ended.
Sessionize is the working source for the live agenda and speaker listing; the
repository's Markdown collections are the reviewed, durable archive. Do not
maintain a second, hand-edited copy of live sessions or speaker profiles in
Markdown while the edition is in progress.

## Start the archive task

The maintainer can start an archive request by providing the official
Sessionize event or schedule URL and confirming that the full conference
edition has ended. Treat the URL as the starting point for a manual, reviewed
archive task, not as permission to synchronize automatically or as proof that
the event is over.

The URL supplies agenda and speaker source material only. Sponsor participation
and tiers, registration details, venue information, and organizer roles still
need their own authoritative sources. Ask for missing information rather than
guessing.

The website generates the edition overview and agenda pages from structured
edition, session, and related entity records. Do not create a separate
hand-authored Markdown page for every talk; an individual session page would
require a separately authorized routing and rendering change.

## 1. Confirm the edition and sources

- Check the existing `editions`, `sessions`, `speakers`, `sponsors`, and
  `organizers` collections before creating records. Reuse stable `entityId`
  values and existing relationships.
- Confirm the edition's official Sessionize event and use its final published
  schedule and speaker profiles as the source for the program snapshot.
- Verify which sessions were actually delivered. Do not silently include
  cancelled or withdrawn sessions as delivered; ask the event owner when the
  final status is unclear.
- Verify edition dates, venue, registration information, sponsor identities,
  sponsor tiers, organizer participation, and image reuse rights from their
  appropriate authoritative sources. Registration pages are not agenda sources.
- Keep source links in the supported fields, especially each session's
  `sourceUrl`. Do not add unsupported provenance fields.

## 2. Archive speakers and sessions

- Create or update speaker records first so every session's `speakerIds` points
  to a real speaker record. Search for the speaker before creating an identity;
  reuse the existing `entityId` when the person is already known.
- Create one session record per delivered session in the `sessions` collection.
  Set `eventId` to the edition's stable `entityId`, and use stable speaker
  `entityId` values in `speakerIds`.
- Preserve Sessionize identifiers where the existing archive uses them, such as
  `sessionize-<Sessionize ID>`. Do not use filenames as relationship IDs.
- Store start and end times with an explicit timezone offset. Preserve the
  verified local times and room; do not infer missing details.
- Add French records at the collection root and English records under `en/`.
  Locale variants share `entityId` and factual fields; localize titles and
  descriptions. If an approved translation is unavailable, do not invent one.
- Reuse published Sessionize profile material only when its wording is verified
  and image permissions are confirmed. Sessionize is read-only for this
  workflow; archive reviewed records in the repository rather than synchronizing
  automatically.
- To curate up to 10 homepage speaker carousel cards, edit
  `featuredSpeakerIds` in both `pages/home.md` and `pages/en/home.md`. Use
  existing speaker `entityId` values
  for speakers with a 2025 session, keep the same IDs in the same order in both
  locales, and do not duplicate speaker biographies or image URLs in page
  frontmatter.

## 3. Archive sponsors and edition participation

- Reuse an existing sponsor identity when the same organization has
  participated before. Add a sponsor record only for a verified organization
  that is not already represented.
- Keep sponsor identity fields in `sponsors/<entityId>.md` and its English
  variant in `sponsors/en/`. Do not put an edition-specific tier on the sponsor
  record.
- Record each confirmed sponsor and its tier on the edition's `sponsors` list.
  Likewise, record verified event-specific organizer roles on the edition's
  `organizers` list.
- Use only approved descriptions, links, and logo assets. A Sessionize listing
  or a logo URL alone does not establish reuse permission.

## 4. Complete the edition record

- Create or update the French and English edition records with the same stable
  `entityId`, verified dates and venue, and `status: completed`.
- Record registration details only in the supported registration fields.
  Session records own `eventId` and `speakerIds`; do not duplicate a session
  list on the edition.
- Do not add an agenda URL or other field that the edition schema does not
  support. Keep the Sessionize reference on the session records' `sourceUrl`.

## 5. Validate and review

Run the relevant checks from the repository root:

```sh
npm run validate:content
npm run test:content
npm run check
npm run build
npm run test:i18n
```

Resolve validation failures before review. Include the sources used, any
remaining unknowns, and the actual commands and results in the change summary.
Build success does not verify the truth of event facts, translation quality,
image rights, or whether every listed session was delivered; those require
source review.

Copy-ready field shapes are in [CONTENT-TEMPLATES.md](./CONTENT-TEMPLATES.md).
The authoritative collection fields and relationship rules remain in
[CONTENT-SCHEMAS.md](./CONTENT-SCHEMAS.md).
