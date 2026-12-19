# MWCP external source mapping

**Discovery date:** 2026-12-19
**Scope:** Identify public source systems and distinguish observed ownership from assumptions. No external system was modified.

## Findings

| Source / platform | Authoritative for (verified or apparent) | Evidence and authoritative URLs | Limits / status |
| --- | --- | --- | --- |
| Eventbrite | **Registration and ticket listing for MWCP 2026.** The event listing also publishes its date, hours, location, organizer label, and ticket status. | The legacy [Agenda 2026](https://modern-workplace.pro/agenda-2026/) search-index snippet links to [mwcp-2026.eventbrite.fr](https://mwcp-2026.eventbrite.fr/). Direct retrieval redirects to [Eventbrite's MWCP 2026 listing](https://www.eventbrite.fr/e/billets-mwcp-2026-1986801275097?aff=oddtdtcreator), which identifies Events by aMP Community, June 23–24, 2026, 9:30–17:30, Microsoft France in Issy-les-Moulineaux, and ended/sold-out ticket sales. | The fetched page did not expose a program or session schedule. Treat Eventbrite as the registration/listing source, not the agenda source. Confirm date/timezone and venue wording with the event owner before reuse. Only 2026 registration was directly verified. |
| Sessionize | **Speaker-authored profile data** is directly available on individual public profiles. The legacy MWCP pages identify Sessionize app addresses as mobile-app/program surfaces, but agenda ownership is **not verified**. | [Clément Serafin profile](https://sessionize.com/clement-serafin/); [Sébastien Paulet profile](https://sessionize.com/sebastien-paulet/); [MWCP 2025 app](https://mwcp25.sessionize.com/), [schedule](https://mwcp25.sessionize.com/schedule), [speakers](https://mwcp25.sessionize.com/speakers). The legacy [Agenda 2026](https://modern-workplace.pro/agenda-2026/) index snippet names `mwcp26.sessionize.com` as a mobile app. | The 2025 app pages returned a template with no populated schedule or speaker data; the [MWCP 2026 app address](https://mwcp26.sessionize.com/) returned a generic “Your event mobile app can be here” page. Sessionize's profile page says profile data is provided by speakers and the platform does not guarantee its accuracy. These observations do not establish which system is the approved source of the conference program. |
| aMP Community web pages | Potential event/program source; source ownership and canonical domain are **unconfirmed**. | Indexed program lead: [ampcommunity.org MWCP 2026](https://ampcommunity.org/mwcp-2026/). Another surfaced URL is [ampcommunity.online MWCP 2026](https://ampcommunity.online/mwcp-2026/). | Direct requests to both domains returned 403 in this inspection. The indexed excerpt from `.org` and the `.online` URL do not resolve which domain is canonical or which page is organizer-approved. |
| modern-workplace.pro (legacy website) | Public-facing first-party source for MWCP presentation, edition pages, program links, sponsors, contact, and conduct policy, **to the extent its pages can be verified**. | [Homepage](https://modern-workplace.pro/), [Agenda 2026](https://modern-workplace.pro/agenda-2026/), [Agenda 2025](https://modern-workplace.pro/agenda-2025/), [Code de conduite](https://modern-workplace.pro/code-de-conduite/). | Direct requests to the homepage and checked legacy pages returned 403. Search-index excerpts can help locate pages but are incomplete and do not establish that snippets remain current. |

## Platform responsibility by data type

| Data type | Best-supported source identified | What is not established |
| --- | --- | --- |
| Event registration / ticket status | Eventbrite for MWCP 2026, linked from the indexed MWCP 2026 agenda page | Eventbrite URLs and listing completeness for other editions |
| Event date and location | Eventbrite listing for 2026; organizer confirmation remains advisable | Canonical timezone, exact venue naming, and authoritative event metadata for historical editions |
| Agenda / schedule | Sessionize app is named as a mobile-app surface in indexed MWCP pages; legacy agenda pages and an aMP Community page also surfaced | A verified canonical agenda owner, complete schedule, and reliable populated historical dataset |
| Sessions and session descriptions | Indexed agenda pages and Sessionize profile session lists are leads | Session-to-edition assignments, full abstracts, language, schedule, room, and approved source for each session |
| Speaker profile / biography | Individual Sessionize profiles, with self-provided profile data | MWCP's approval of each biography, event/session participation, and permission to reuse profile content |
| Speaker photographs | Profile-image URLs are visible on individual Sessionize profiles | Copyright/license, consent, image attribution requirements, and permission for republication |
| Sponsors / tiers | Legacy sponsor pages are the only surfaced edition-specific source | Complete roster, exact tiers, logo provenance, and reuse permission; no external sponsor platform was found |
| Organizers | Legacy homepage and policy excerpts refer to an organizing team collectively | No verified person-level roster or role source was found |

## Safe source-handling rules for the migration

1. Keep registration references separate from agenda/session records. Do not use Eventbrite as an agenda source without explicit organizer evidence.
2. Treat Sessionize as a likely program-delivery tool and speaker-profile publisher, not a confirmed canonical MWCP program database until the organizers confirm it.
3. Use indexed snippets only to ask targeted source questions. Do not migrate names, schedules, policy text, sponsor claims, or assets from snippets alone.
4. Confirm the canonical aMP Community domain and request organizer-approved exports or direct URLs for any inaccessible program source.
5. Keep external sources read-only; any future content preparation should be manually verified and approved, not synchronized.
