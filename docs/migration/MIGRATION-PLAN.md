# MWCP content migration plan

**Status:** Discovery and planning only. No content has been migrated.
**Recommended pilot:** 2025 historical edition, conditional on source recovery and schema authorization.

## Readiness summary

`READY` means the facts and representation are sufficiently verified and supported to migrate. `PARTIALLY READY` means a limited subset is verified but has gaps. `BLOCKED` means essential authority, policy, rights, or schema support is missing. **No category is fully READY today.**

| Category | Readiness | Verified content available | Main blockers / transformations | Responsible agent |
| --- | --- | --- | --- | --- |
| Event editions | **PARTIALLY READY** | MWCP 2026 Eventbrite listing details were directly verified. Indexed legacy URLs surfaced 2022–2026 content. | Complete edition timeline and per-edition facts are unavailable; current edition schema accepts only placeholder records and cannot store date, location, registration, or relations. Reconcile marketing location wording with Eventbrite. | Event |
| Registration | **PARTIALLY READY** | 2026 Eventbrite link, listing dates/location, organizer label, and ended/sold-out status. | No verified registration records for earlier editions; edition schema has no registration field. Preserve registration provenance separately from agenda details. | Event |
| Sessions / agendas | **PARTIALLY READY** | Indexed leads for 2023, 2025, and 2026; the 2025 Sessionize app address is real but returned an unpopulated app template. | No complete, directly verified schedule or confirmed canonical agenda owner; no structured session schema or session-speaker/edition links. Recover organizer-approved export and FR/EN text. | Session |
| Speakers | **PARTIALLY READY** | Two directly accessible Sessionize profiles with bilingual biography text, profile image URLs, and self-reported details; indexed 2025 speaker-list leads. | MWCP-approved biographies and edition/session associations need confirmation; photo licenses/consent unknown; existing speaker schema requires placeholder and lacks requested profile fields. Do not merge same-name candidates without confirmation. | Speaker |
| Sponsors / tiers | **PARTIALLY READY** | Search-index leads for sponsors and some tiers across 2023–2026. | Legacy pages inaccessible; completeness, exact identities, tiers, and logo source/rights unverified; schema requires placeholder and has no event, logo, or provenance fields. | Sponsor |
| Organizers / staff | **BLOCKED** | Collective references to an organizing team; one speaker profile self-identifies as an organizer. | No verified organizer roster, roles, responsibilities, or event relationships; no organizer collection. Obtain approved list and separate model authorization if structured profiles are required. | Organizer |
| Community presentation | **PARTIALLY READY** | Search-indexed homepage describes the event as community-led; current preview contains French/English presentation copy. | Legacy homepage returned 403; indexed numeric claims are unverified. Confirm current approved wording and translate/pair FR/EN using the page collection. | Content |
| Code of Conduct | **BLOCKED** | Indexed historical policy excerpt and accessible preview placeholders explicitly show that the new policy is not yet published. | Legacy policy is inaccessible, apparently old, and has conflicting edition/date context. Obtain current policy-owner-approved source and approved translations before migration. | Content |
| Contact information | **PARTIALLY READY** | Email and `@mwcparis` appeared in indexed legacy snippets. | Currentness and ownership need confirmation; legacy contact page returned 403 and current preview contact pages are placeholders. Confirm which channels should be published in both locales. | Content |
| Media / images | **PARTIALLY READY** | Profile image URLs are visible on two Sessionize profiles. | No license, consent, or attribution permission verified; sponsor logos and legacy media could not be inventoried; no local historical asset set found. | Speaker / Sponsor |
| Historical edition archive | **PARTIALLY READY** | Indexed pages surfaced at least 2022–2026 program/editorial leads and a claim of nine MWCP editions. | Not a complete archive; dates, titles, location, relationships, and status of each edition must be verified. No supported historical-edition relationship exists. | Event, then relevant entity agents |

## Pilot recommendation: MWCP 2025

Use **MWCP 2025 as the first historical-edition pilot candidate**, not as authorization to begin data entry.

Why 2025 is the strongest candidate among the surfaced leads:

- It has an indexed edition-specific agenda page with at least one session title and named speakers, including French- and English-language session leads.
- It has a conference-branded [Sessionize mobile app](https://mwcp25.sessionize.com/) and an indexed [speaker page](https://mwcp25.sessionize.com/speakers), providing a plausible program/speaker source path to ask organizers about.
- It has an indexed [edition-specific sponsor page](https://modern-workplace.pro/sponsors-2025/).
- Its age makes it a bounded historical trial before expanding to earlier editions or the current-event workflow.

Important caveat: none of those legacy pages could be directly reviewed here, and the Sessionize app returned only an unpopulated template. Treat 2025 as a **source-recovery pilot** first. Do not migrate it until the event owner supplies accessible, authoritative records and approves the necessary schema scope.

## Incremental sequence and dependencies

1. **Recover and approve sources.** Ask organizers for the complete edition list, official source URLs or exports, the canonical agenda source, current policy/contact copy, and image/logo rights evidence. Record source ownership separately for ticketing and programming.
2. **Authorize schema capability if needed.** Review [SCHEMA-MAPPING.md](./SCHEMA-MAPPING.md). The current factual-record constraint (`placeholder: true`) and missing session/organizer/relationship fields block structured entity migration. Get a separate approval before any schema change; do not work around the schema in Markdown.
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
- Do not invent IDs, relationship frontmatter, or organizer/session collections. Schema gaps require separate approval.

## Validation criteria for a future authorized migration

- Each factual field has a direct, authoritative source; conflicting sources are resolved by the event/content owner.
- The full edition list, date/timezone/location, registration source, and canonical agenda source are confirmed.
- Every session is assigned to the correct edition and speaker(s); schedule/room values are confirmed or explicitly absent.
- Each speaker and sponsor has an identity review; no suspected duplicate is silently merged or duplicated.
- Organizer roles and responsibilities are approved; participation is not inferred from speaking or attendance.
- Images/logos have documented permission and attribution, or are omitted.
- French/English page pairs share the intended `pageSlug`; translations preserve meaning and policy approval.
- Content frontmatter validates against the approved existing schema scope; no unsupported keys or fake placeholder data are added.
- Run `npm run check`, `npm run build`, and `npm run test:i18n` when the related content/schema implementation is authorized. This planning-only change does not require those content/build checks.
