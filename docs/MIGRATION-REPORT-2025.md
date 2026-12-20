# MWCP 2025 pilot migration report

**Updated:** 2026-12-19
**Status:** Bounded pilot implemented; organizer review is still required. Do not expand the migration to other editions.

## Subsequent sponsor update

The user supplied a screenshot of the legacy 2025 sponsor page showing Epitech
as an organizing partner and Martello and AvePoint as Platinum partners. These
three relationships and bilingual records are now included. The screenshot does
not establish whether the roster is complete. The original source was the legacy
[2025 sponsor page](https://modern-workplace.pro/sponsors-2025/); the screenshot
was supplied in the conversation, not archived in the repository.

The sponsor logos are archived locally from the organizations' own sites:
[Epitech media library and usage terms](https://newsroom.epitech.eu/),
[Martello logo](https://martellotech.com/wp-content/uploads/2022/03/martello-logo.png),
and [AvePoint logo](https://assets.avepoint.com/upload/images/logos/avepoint-logo.svg).
The user confirmed sponsor permission for the event; review usage and any
updated brand guidelines before production.

For the demo, the user confirmed the organizing team agreed to the use of their
Sessionize portraits and confirmed the organizer–speaker matches. The homepage
reuses the portraits of Chloé Moreau, Fiona Fruhinsholz and Jeff Angama on their
2025 speaker records. Confirm portrait permissions for production.

The sections below document the original pilot and its evidence at the time;
their statements about the absence of sponsor records and speaker photos predate
these updates.

## Summary

The MWCP 2025 historical archive now uses the existing Astro content collections and French/English conventions. The migration added one bilingual event, 65 bilingual sessions, 84 bilingual speaker profiles, and 12 bilingual organizer records. No sponsor records were added because neither a complete sponsor roster nor a sponsorship tier could be verified.

The 2025 event is available through the localized edition index and its own historical pages. Sponsor pages disclose that the 2025 partner list could not be verified. No other conference edition was migrated.

## Migrated entities

| Entity | Migrated | Notes |
| --- | ---: | --- |
| Event | 1 entity / 2 locale records | Stable ID `mwcp-2025`; June 10–11, 2025; completed; hybrid; EPITECH, 24 Rue Pasteur, Le Kremlin-Bicêtre; historical Eventbrite listing. No event-wide hours are displayed. |
| Sessions | 65 / 130 locale records | Confirmed, non-service entries only. Schedule times retain the Paris `+02:00` offset, with rooms and speaker references where verified. Localized descriptions are original concise summaries, not copied source abstracts. |
| Speakers | 84 / 168 locale records | Stable IDs use Sessionize profile UUIDs. Names, profile roles, links, and original concise French/English biography summaries are included. No photos are used. |
| Organizers | 12 / 24 locale records | Team membership is linked to MWCP 2025. Individual responsibilities and biographies were not inferred. |
| Sponsors | 0 | No complete, verified roster or tier was available; no sponsor names or logos were presented as confirmed. |

Speaker profiles without source biographies were omitted: Manon Chaix, Amélie Plockyn, Stéphanie Delcroix, Victorien Dangoumeau, and Olivier Lamer. Three sessions therefore omit one or more unavailable speaker profiles while retaining their other verified speaker associations.

The speaker agent reviewed all 84 profile pairs and revised 164 localized biographies across 82 profiles to remove unsupported gendered phrasing. The remaining four profile pairs were already pronoun-free; no source-expressed third-person gendered pronouns were retained.

## Sources and evidence

- [Eventbrite 2025 listing](https://www.eventbrite.fr/e/billets-modern-workplace-conference-paris-2025-hybride-1232220387349) — registration reference, dates, venue listing, and closed/ended status. Its event-wide hours differ from the schedule and are not displayed.
- [Community Days 2025 listing](https://www.communitydays.org/event/2025-06-10/modern-workplace-conference-paris-2025) — cross-checks the dates, hybrid format, EPITECH address, GMT+02:00 CEST offset, and closed registration. Its fetched Sessions/Speakers/Schedule tabs did not expose agenda records.
- [MWCP 2025 Sessionize app](https://mwcp25.sessionize.com/), [published schedule](https://mwcp25.sessionize.com/schedule), [schedule API](https://mwcp25.sessionize.com/api/schedule), and [app data](https://mwcp25.sessionize.com/api/data) — source for published session fields, profile IDs, speaker relationships, and timezone metadata. Sessionize has not been confirmed by the event owner as the canonical agenda source.
- [Official MWCP LinkedIn announcement](https://www.linkedin.com/posts/mwcp_mwcp25-activity-7292098278890876929-StFS) — directly lists the dates, EPITECH venue, and 12 people as the MWCP25 organizing team. It does not specify their individual roles or responsibilities.
- The legacy [MWCP website](https://modern-workplace.pro/) and checked agenda, speaker, sponsor, contact, and conduct pages returned HTTP 403. No restriction was bypassed; search snippets were not treated as verified facts.

## Unresolved information and exclusions

- Sessionize lists 89 schedule entries: 65 confirmed non-service sessions, 6 unconfirmed non-service talks, and 18 service entries. Only the 65 confirmed non-service sessions were migrated. The event owner must confirm Sessionize as the approved program source and whether the six unconfirmed talks should remain excluded.
- Eventbrite shows 09:00–18:00, while Sessionize data includes an 08:30 entry on June 10 and runs to 17:15 on June 11. Event-wide daily hours are omitted pending organizer confirmation.
- Five speaker profiles linked to confirmed sessions lack biographies and were omitted; portrait reuse rights were not verified, so no profile images were added.
- A Sessionize session title mentions “Sponsor MARTELLO,” but this does not establish a complete sponsor roster or tier. Indexed legacy sponsor excerpts are also unverified, and the legacy page returned 403. No sponsor record, tier, or logo was created.
- The 12 organizer names are supported as MWCP25 team members, but individual roles, biographies, and attendance remain unverified.
- Localized session descriptions and speaker biographies are editorial summaries grounded in Sessionize profile/program fields; organizer review is still needed. They are not represented as approved translations or copied source text.
- The [migration discovery documents](./migration/) remain in place because these source, sponsor, speaker, and organizer questions are unresolved. Their removal is not safe yet.

## Website integration

- The Previous editions page is a concise index; the 2025 overview and its agenda have separate localized routes.
- The 2025 overview embeds the live Sessionize speaker list. The local speaker records remain in the repository but are not displayed there; sponsor pages clearly state that the 2025 partner list is unverified.
- Existing routes, language switching, schemas, identifiers, deployment configuration, and design tokens were preserved. No dependencies, DNS, production settings, or other editions were changed.

The [official MWCP GitHub profile](https://github.com/mwcparis) provides the
community presentation, technology topics, contact email, and social links
used by the editorial pages. The legacy website and its code of conduct
returned HTTP 403 during that update. The user subsequently provided the
French and English 2024 conduct texts, which are now preserved on the local
pages with their edition clearly identified. Their applicability to other
editions requires confirmation from the policy owner.

## Specialized agent execution

| Agent | Outcome |
| --- | --- |
| Event | Created the MWCP 2025 event pair from verified listing sources; omitted disputed event-wide hours. |
| Session | Added the 65 confirmed non-service session pairs with schedule and verified speaker references; excluded unconfirmed talks and service entries. |
| Speaker | Added 84 bilingual profile pairs; omitted five profiles without biographies; revised 164 localized biographies to remove unsupported gendered phrasing; no photos added. |
| Organizer | Added 12 bilingual records limited to verified MWCP25 team membership; did not invent individual duties. |
| Sponsor | Added no records because the roster, tiers, and logo permissions could not be verified. |
| Content | Prepared localized archive and status messaging; source-backed editorial summaries remain subject to organizer review. |

## Pilot migration validation evidence

The following evidence records the initial migration, before the later edition
navigation and editorial corrections. It is not validation of the current UI.

During implementation, an intermediate `npm run check` caught a TypeScript narrowing issue after scoping the speaker list; the filter was split into two typed steps and the final check passed. An initial local preview request omitted the configured `/website/` base path and returned 404; requests using the deployment base path succeeded.

| Command or check | Result |
| --- | --- |
| `npm run check` | PASS — 0 errors, 0 warnings, 0 hints. |
| `npm run validate:content` | PASS — schema relationships and locale consistency valid. |
| `npm run test:content` | PASS — 9/9 tests, including duplicate identifier and relationship checks. |
| `npm run test:repository` | PASS — 3/3 tests. |
| `npm run test:i18n` | PASS — runs the production build and localized route tests; build generated all 16 existing pages and all 6 i18n tests passed. |
| Local Astro production preview at `/website/previous-editions/` and `/website/en/previous-editions/` | PASS — both returned HTTP 200; both rendered the correct event date, 84 speaker profiles, and 65 sessions. |
| Rendered internal-link audit | PASS — 478 internal links across 16 rendered pages resolved, including local anchors. |
| Accessibility / visual screenshot review | NOT RUN — no browser-based accessibility or screenshot review was available; a successful build is not evidence of accessibility. |

## Preparation-document cleanup

The five `docs/migration/` discovery documents have not been deleted. Their unresolved findings are still needed for organizer review and to prevent unverified sponsor, speaker, and agenda claims from being treated as facts. Revisit cleanup only after those blockers are resolved.
