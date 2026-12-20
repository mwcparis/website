# MWCP external source mapping

**Discovery date:** 2026-12-19
**Scope:** Identify public source systems and distinguish observed ownership from assumptions. No external system was modified.

## Subsequent 2026 sponsor and gallery update

The user supplied a screenshot of the legacy MWCP 2026 sponsor page and
confirmed that the roster belongs to the 2026 edition. It shows Orange Business,
Expertime, PowerSyncPro and Uni5 Technologies as Gold; AvePoint and Luware as
Silver; and CoreView, Abalon and Magellan as Bronze. The screenshot does not
establish that the roster is complete; it was supplied in the conversation,
not archived in the repository. The Eventbrite listing below is the source for
registration and event details, not for sponsorship or the agenda.

Locally archived logo sources: [Expertime](https://expertime.com/_astro/logo-expertime.Br6xe-0L_Z1zXT18.webp),
[PowerSyncPro](https://powersyncpro.com/hs-fs/hubfs/logo.png?width=548&height=100&name=logo.png),
[Uni5 Technologies](https://uni5-technologies.com/wp-content/uploads/2024/09/LOGO-UNI-5-VIOLET.png),
[AvePoint](https://assets.avepoint.com/upload/images/logos/avepoint-logo.svg),
[Luware](https://luware.com/) (inline SVG),
[CoreView](https://cdn.prod.website-files.com/612933c2d902f2ac80205a6f/65b28b20723fca6b6bb16213_CoreView-dark-logo.svg),
[Abalon](https://static.wixstatic.com/media/5f3bfa_cde6becbd8f34cad94e4439588eb9c70~mv2.png),
and [Magellan](https://www.magellangroup.eu/app/themes/magellan-partners-theme/public/images/magellan_logo_blue.svg).
The user identified [Magellan's Microsoft practice](https://www.magellangroup.eu/technology/enterprise-platforms/microsoft/)
and provided [Orange's logo portal](https://brand.orange.com/fr/brand-basics/les-logos-dorange).
No downloadable Orange Business logo was retrieved; its name is displayed
instead until the team supplies the original file.
The user previously confirmed sponsor logo reuse for the event; review
production usage and logo variants with the team.

The homepage links to the Facebook photos and YouTube channel already listed
on the community's contact page. These are external galleries, not archived
copies. Team review of image rights and any production reuse is still needed.

## Findings

| Source / platform | Authoritative for (verified or apparent) | Evidence and authoritative URLs | Limits / status |
| --- | --- | --- | --- |
| Eventbrite | **Registration and event listing for MWCP 2025 and 2026.** The listings publish event dates, venues, organizer labels, and ticket status. | [MWCP 2025 listing](https://www.eventbrite.fr/e/billets-modern-workplace-conference-paris-2025-hybride-1232220387349); [MWCP 2026 listing](https://www.eventbrite.fr/e/billets-mwcp-2026-1986801275097?aff=oddtdtcreator). The 2025 listing identifies June 10–11, 2025, Epitech in Le Kremlin-Bicêtre, Communauté aMP, and ended/closed ticket sales; the 2026 listing identifies June 23–24, 2026, Microsoft France in Issy-les-Moulineaux, and sold-out/ended ticket sales. | Eventbrite is a registration/listing source, not an agenda source. The 2025 listing shows 9:00–18:00, while the Sessionize schedule extends to 17:15 on June 11 and includes an 8:30 entry on June 10; omit daily hours pending owner confirmation. |
| Community Days | An event-listing source for MWCP 2025 date, hybrid format, venue/address, timezone, and registration status. | [MWCP 2025 event page](https://www.communitydays.org/event/2025-06-10/modern-workplace-conference-paris-2025) directly lists June 10–11, EPITECH Paris, Le Kremlin-Bicêtre, hybrid format, GMT+02:00 Central European Summer Time, and closed registration. | The page's speaker/session/schedule tabs yielded no detailed records in the fetched page; it does not verify sponsorship or tiers. |
| Official MWCP LinkedIn page | First-party public announcements about MWCP editions and team membership. | [MWCP25 announcement](https://www.linkedin.com/posts/mwcp_mwcp25-activity-7292098278890876929-StFS) directly lists the June 10–11, 2025 dates, EPITECH venue, and 12 people as the organizing team. | The post verifies team membership only; it does not establish individual responsibilities, biographies, or attendance. |
| Sessionize | **Speaker-authored profile data** is directly available on individual public profiles. The MWCP 2025 app has a directly accessible populated public schedule API, although agenda-owner approval is **not verified**. | [Clément Serafin profile](https://sessionize.com/clement-serafin/); [Sébastien Paulet profile](https://sessionize.com/sebastien-paulet/); [MWCP 2025 app](https://mwcp25.sessionize.com/), [schedule](https://mwcp25.sessionize.com/schedule), [schedule API](https://mwcp25.sessionize.com/api/schedule), [app data](https://mwcp25.sessionize.com/api/data). The legacy [Agenda 2026](https://modern-workplace.pro/agenda-2026/) index snippet names `mwcp26.sessionize.com` as a mobile app. | The 2025 app's client-rendered HTML appeared as a template in non-JavaScript retrieval, but its public API directly returned sessions, speaker profiles, rooms, and timezone metadata. This verifies published app data, not organizer confirmation that Sessionize is the canonical program source. Sessionize profile content is speaker-provided and the platform does not guarantee its accuracy; photo reuse permission is not established. |
| aMP Community web pages | Potential event/program source; source ownership and canonical domain are **unconfirmed**. | Indexed program lead: [ampcommunity.org MWCP 2026](https://ampcommunity.org/mwcp-2026/). Another surfaced URL is [ampcommunity.online MWCP 2026](https://ampcommunity.online/mwcp-2026/). | Direct requests to both domains returned 403 in this inspection. The indexed excerpt from `.org` and the `.online` URL do not resolve which domain is canonical or which page is organizer-approved. |
| modern-workplace.pro (legacy website) | Public-facing first-party source for MWCP presentation, edition pages, program links, sponsors, contact, and conduct policy, **to the extent its pages can be verified**. | [Homepage](https://modern-workplace.pro/), [Agenda 2026](https://modern-workplace.pro/agenda-2026/), [Agenda 2025](https://modern-workplace.pro/agenda-2025/), [Code de conduite](https://modern-workplace.pro/code-de-conduite/). | Direct requests to the homepage and checked legacy pages returned 403. Search-index excerpts can help locate pages but are incomplete and do not establish that snippets remain current. |

## Platform responsibility by data type

| Data type | Best-supported source identified | What is not established |
| --- | --- | --- |
| Event registration / ticket status | Eventbrite listings are directly verified for MWCP 2025 and MWCP 2026; Community Days also reports MWCP 2025 registration closed | Historical registration links beyond these two editions |
| Event date and location | Eventbrite and Community Days listings for 2025; Sessionize's MWCP 2025 speaker-call page also confirms the 2025 dates and venue | 2025 venue/address and GMT+02:00 summer-time offset are cross-checked; daily hours conflict across sources |
| Agenda / schedule | Populated public data in the [MWCP 2025 Sessionize app API](https://mwcp25.sessionize.com/api/schedule), with 65 confirmed non-service sessions; the legacy agenda page and aMP Community pages remain inaccessible | Event-owner confirmation that the app data is the approved final program, plus clarification of six unconfirmed talks |
| Sessions and session descriptions | Sessionize API entries expose titles, descriptions, times, rooms, and speaker IDs for the 65 confirmed non-service sessions | Organizer approval of Sessionize as canonical agenda source; five linked speaker profiles lack biographies, and localized summaries require editorial review |
| Speaker profile / biography | Sessionize API contains profiles linked to the published schedule; profile fields are speaker-provided | Five linked profiles have no biography; verify MWCP acceptance and image permissions before using profile photos |
| Speaker photographs | Profile-image URLs are visible on individual Sessionize profiles | Copyright/license, consent, image attribution requirements, and permission for republication |
| Sponsors / tiers | Legacy sponsor pages are the only surfaced edition-specific source | Complete roster, exact tiers, logo provenance, and reuse permission; no external sponsor platform was found |
| Organizers | The official [MWCP25 LinkedIn announcement](https://www.linkedin.com/posts/mwcp_mwcp25-activity-7292098278890876929-StFS) directly lists 12 people as the organizing team | Individual responsibilities, biographies, and attendance are not established |

## Safe source-handling rules for the migration

1. Keep registration references separate from agenda/session records. Do not use Eventbrite as an agenda source without explicit organizer evidence.
2. Treat Sessionize as a likely program-delivery tool and speaker-profile publisher, not a confirmed canonical MWCP program database until the organizers confirm it.
3. Use indexed snippets only to ask targeted source questions. Do not migrate names, schedules, policy text, sponsor claims, or assets from snippets alone.
4. Confirm the canonical aMP Community domain and request organizer-approved exports or direct URLs for any inaccessible program source.
5. Keep external sources read-only; any future content preparation should be manually verified and approved, not synchronized.
6. For the MWCP 2025 public Sessionize API, retain factual identifiers, titles, times, rooms, and speaker associations from confirmed entries; write concise original localized summaries rather than copying speaker-authored biography or abstract prose, and omit images unless reuse rights are verified.
