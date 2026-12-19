# MWCP content migration plan

**Status:** Discovery baseline updated during the MWCP 2025 pilot. See [the pilot migration report](../MIGRATION-REPORT-2025.md). The pilot has populated structured records from directly accessible sources, but sponsor verification and several speaker biographies remain incomplete; do not expand beyond 2025.
**Recommended pilot:** 2025 historical edition, conditional on source recovery.

## Readiness summary

`READY` means the facts and representation are sufficiently verified and supported to migrate. `PARTIALLY READY` means a limited subset is verified but has gaps. `BLOCKED` means essential authority, policy, rights, or schema support is missing. **No category is fully READY today.**

| Category | Readiness | Verified content available | Main blockers / transformations | Responsible agent |
| --- | --- | --- | --- | --- |
| Event editions | **PARTIALLY READY** | MWCP 2025 and 2026 Eventbrite listings were directly verified. Sessionize and Community Days independently confirm MWCP 2025 dates and venue; Community Days also confirms hybrid format and GMT+02:00 local offset. | Complete edition timeline and per-edition facts remain unavailable. MWCP 2025 daily hours differ by source; confirm canonical venue wording and disputed hours with the event owner. | Event |
| Registration | **PARTIALLY READY** | 2025 and 2026 Eventbrite links, dates/locations, organizer labels, and ended/closed ticket status; Community Days also reports 2025 registration closed. | No verified registration records for other editions. Preserve registration provenance separately from agenda details. |
| Sessions / agendas | **PARTIALLY READY** | The public MWCP 2025 Sessionize API directly exposes 65 confirmed non-service sessions with titles, descriptions, times, rooms, and speaker IDs. | Sessionize's canonical status is not organizer-confirmed; exclude six unconfirmed talks and 18 service entries. Five linked speaker profiles lack biographies; confirm agenda ownership and review localized summaries. | Session |
| Speakers | **PARTIALLY READY** | The MWCP 2025 Sessionize API exposes 89 profiles linked to confirmed program sessions; 84 have both a biography and tagline, and no duplicate display names were found in that linked set. | Five linked profiles have no biography and are omitted; confirm public-profile reuse approval and photo rights before using source material or images. Do not merge same-name candidates without confirmation. | Speaker |
| Sponsors / tiers | **PARTIALLY READY** | The Sessionize API includes a session title explicitly naming “Sponsor MARTELLO”; legacy sponsor-page excerpts also surfaced candidates. | No complete organizer-approved sponsor roster or tier evidence is accessible. Sponsor relationships require a non-empty verified tier; logo sources/rights are also unknown. | Sponsor |
| Organizers / staff | **PARTIALLY READY** | The [official MWCP25 LinkedIn announcement](https://www.linkedin.com/posts/mwcp_mwcp25-activity-7292098278890876929-StFS) lists 12 people as the organizing team. | The announcement gives no individual roles or biographies beyond team membership; do not infer responsibilities or attendance. | Organizer |
| Community presentation | **PARTIALLY READY** | Search-indexed homepage describes the event as community-led; current preview contains French/English presentation copy. | Legacy homepage returned 403; indexed numeric claims are unverified. Confirm current approved wording and translate/pair FR/EN using the page collection. | Content |
| Code of Conduct | **BLOCKED** | Indexed historical policy excerpt and accessible preview placeholders explicitly show that the new policy is not yet published. | Legacy policy is inaccessible, apparently old, and has conflicting edition/date context. Obtain current policy-owner-approved source and approved translations before migration. | Content |
| Contact information | **PARTIALLY READY** | Email and `@mwcparis` appeared in indexed legacy snippets. | Currentness and ownership need confirmation; legacy contact page returned 403 and current preview contact pages are placeholders. Confirm which channels should be published in both locales. | Content |
| Media / images | **PARTIALLY READY** | Profile image URLs are visible on two Sessionize profiles. | No license, consent, or attribution permission verified; sponsor logos and legacy media could not be inventoried; no local historical asset set found. | Speaker / Sponsor |
| Historical edition archive | **PARTIALLY READY** | Indexed pages surfaced at least 2022–2026 program/editorial leads and a claim of nine MWCP editions. | Not a complete archive; dates, titles, location, relationships, and status of each edition must be verified. No supported historical-edition relationship exists. | Event, then relevant entity agents |

## Pilot recommendation: MWCP 2025

Use **MWCP 2025 as the first historical-edition pilot candidate**, not as authorization to begin data entry.

Why 2025 is the strongest candidate among the surfaced leads:

- Its public Sessionize API exposes a populated MWCP 2025 schedule with confirmed session titles, descriptions, times, rooms, and speaker IDs.
- It has a conference-branded [Sessionize mobile app](https://mwcp25.sessionize.com/) and an indexed [speaker page](https://mwcp25.sessionize.com/speakers), providing a plausible program/speaker source path to ask organizers about.
- It has an indexed [edition-specific sponsor page](https://modern-workplace.pro/sponsors-2025/).
- Its age makes it a bounded historical trial before expanding to earlier editions or the current-event workflow.

Important caveat: the legacy agenda and speaker pages remain inaccessible, but the public API behind the MWCP 2025 Sessionize app exposes a populated schedule. Treat this as a **bounded source-verification pilot**: use confirmed, non-service entries only, preserve source IDs, and do not claim Sessionize is the canonical agenda owner without organizer confirmation.

## Incremental sequence and dependencies

1. **Recover and approve sources.** Ask organizers for the complete edition list, official source URLs or exports, the canonical agenda source, current policy/contact copy, and image/logo rights evidence. Record source ownership separately for ticketing and programming.
2. **Use the implemented schema capability.** Review [CONTENT-SCHEMAS.md](../CONTENT-SCHEMAS.md) and validate prospective records with `npm run validate:content`. The schema task does not itself authorize or verify factual records.
3. **Run the 2025 pilot.** Event agent verifies event identity/date/location/registration; Session agent verifies full agenda; Speaker agent checks identities, bios, locale content, and photo permissions; Sponsor agent verifies sponsors/tiers/logos; Organizer agent verifies roles; Content agent reviews editorial and FR/EN alignment. Keep each source reference distinct.
4. **Validate the pilot before expanding.** Compare all event facts with the event owner; verify every session-speaker-edition link against the approved program; resolve duplicate candidates; confirm each image's rights and attribution; validate locale pairs; and run the project checks below after implementation is separately approved.
5. **Expand historical editions.** After the pilot's sources and mappings are accepted, build a complete timeline and migrate the next best-documented editions, checking identities across years before reusing entities.
6. **Prepare general editorial pages.** Migrate community presentation and contact only after current wording is approved. Migrate Code of Conduct last among editorial pages, after the policy owner approves authoritative text and both locale versions.
7. **Prepare the current-event workflow separately.** Confirm current-year event registration, schedule, and data owners. Do not infer that the 2026 links or records are reusable for a future edition.

## Transformation and governance requirements

- Preserve original claims, source URL, edition association, language, and uncertainty during review. Do not turn search snippets into facts.
- Prepare French and English versions using the existing conventions: French pages at the `pages` collection root, English variants under `en/`, and matching `pageSlug` values. Do not claim a translation is complete if an authoritative source is missing.
- Keep registration/ticket data separate from agenda and session facts.
- Resolve speaker/sponsor identity candidates using distinguishing verified details, not display-name equality alone.
- Do not reuse headshots or logos without confirmed rights, consent, and attribution requirements.
- Assign stable identifiers only after checking existing entities and identity evidence; do not derive global IDs from filenames. Use only the documented relationship fields and validate them with the content validator.

## Validation criteria for a future authorized migration

- Each factual field has a direct, authoritative source; conflicting sources are resolved by the event/content owner.
- The full edition list, date/timezone/location, registration source, and canonical agenda source are confirmed.
- Every session is assigned to the correct edition and speaker(s); schedule/room values are confirmed or explicitly absent.
- Each speaker and sponsor has an identity review; no suspected duplicate is silently merged or duplicated.
- Organizer roles and responsibilities are approved; participation is not inferred from speaking or attendance.
- Images/logos have documented permission and attribution, or are omitted.
- French/English page pairs share the intended `pageSlug`; translations preserve meaning and policy approval.
- Content frontmatter validates against the schemas documented in [CONTENT-SCHEMAS.md](../CONTENT-SCHEMAS.md); no unsupported keys or fake placeholder data are added.
- Run `npm run check`, `npm run validate:content`, `npm run test:content`, `npm run build`, and `npm run test:i18n` for an authorized content migration.
