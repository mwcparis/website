# MWCP content inventory

**Discovery date:** 2026-12-19
**Scope:** Read-only discovery for migration planning. No legacy content was migrated.

## Evidence and coverage

Direct requests from this inspection to `modern-workplace.pro` returned HTTP 403 for the homepage and the checked agenda, speaker, sponsor, contact, and conduct pages. The entries below distinguish direct source verification from search-index excerpts. Indexed snippets are leads only: they are incomplete, may be stale, and are not sufficient evidence for migration.

The index exposed edition-specific legacy URLs for 2022, 2023, 2024, 2025, and 2026, but this is not a verified or complete edition list. Search-index evidence for an item must not be treated as confirmation of the complete page or of its current status.

## Events, registration, and historical editions

| Content / title | Source URL and evidence | Edition / language | Metadata and relationships surfaced | Completeness and migration issues |
| --- | --- | --- | --- | --- |
| MWCP 2026 event listing | [Eventbrite short URL](https://mwcp-2026.eventbrite.fr/) redirects to [the event listing](https://www.eventbrite.fr/e/billets-mwcp-2026-1986801275097?aff=oddtdtcreator) — **directly verified** | 2026; French listing | “MWCP 2026”; June 23–24, 2026, 9:30–17:30; Microsoft France, Issy-les-Moulineaux, IDF; organizer displayed as Events by aMP Community; listing says ticket sales ended and sold out | Strong source for the listing, ticket status, and displayed date/location. It does not show an agenda in the fetched content. The homepage search snippet described Microsoft offices in Paris, while Eventbrite gives the more specific Issy-les-Moulineaux location; organizers should confirm canonical wording and timezone. The current edition schema has no event or registration fields. |
| Agenda 2022 | [Agenda 2022](https://modern-workplace.pro/agenda-2022/) — **indexed excerpt only** | 2022; French | Indexed phrase refers to a welcome by “l’équipe d’organisation”; no named organizers | Confirms a historical agenda URL exists, not its contents or completeness. Direct page access was unavailable. |
| Agenda 2023 | [Agenda 2023](https://modern-workplace.pro/agenda-2023/) — **indexed excerpt only** | 2023; French | Indexed titles include “Plénière communautaire : les TOPs et les FLOPS 2022/2023” (Sébastien Paulet) and “Microsoft Entra : Le réveil de l’Identité avec un grand I” (Jean-Sébastien Duchêne) | Names and titles are leads only; abstracts, exact schedule, rooms, and source authority are unverified. |
| Agenda 2025 | [Agenda 2025](https://modern-workplace.pro/agenda-2025/) — **indexed excerpt only** | 2025; French and English sessions reported | Index excerpt reports a June 10 technical day and a session titled “Devenez un boss de la dématérialisation de formulaire avec les listes SharePoint et ses extensions,” attributed to Larry Angama and Clément Passeron Seitre | Not a complete agenda. Date, year-specific associations, language labels, session details, and day/time zone need organizer confirmation. |
| 2025 Sessionize app | [MWCP 2025 Sessionize app](https://mwcp25.sessionize.com/) and its [schedule](https://mwcp25.sessionize.com/schedule) — **directly inspected; only app template rendered** | 2025; app interface in English | App identifies “Modern Workplace Conference Paris 2025” and contains schedule/speaker interface text | No populated sessions, speaker list, or schedule were returned. This verifies a conference-branded app address, not the app as the authoritative agenda source. |
| 2026 program lead | [aMP Community MWCP 2026 page](https://ampcommunity.org/mwcp-2026/) — **indexed excerpt only; direct request returned 403** | 2026; French | Index excerpt names “REX – Agent aRHiane, la collègue IA de 1200 collaborateurs,” Nada Brisville and Corentin Brabant, and 11:15 / 45 minutes / Salle 3 | Details are unverified and incomplete. Another discovered URL uses the `.online` domain ([MWCP 2026](https://ampcommunity.online/mwcp-2026/)); the canonical domain and event association need confirmation. |
| Historical-edition list | [Legacy homepage](https://modern-workplace.pro/) — **indexed excerpt only** | Multiple editions; French and English snippets | Homepage excerpt claims nine MWCP editions in Paris and more than 100 aMP conferences; edition-specific speaker/sponsor URLs surfaced for 2023–2026 | The full timeline, edition names, venues, dates, and relationship to earlier SharePoint Saturday events were not verified. Do not infer a complete list from the “nine editions” claim. |

## Speakers and biographies

| Person / item | Source URL and evidence | Edition / language | Metadata and relationships surfaced | Completeness and migration issues |
| --- | --- | --- | --- | --- |
| Clément Serafin profile | [Sessionize profile](https://sessionize.com/clement-serafin/) — **directly inspected** | Profile includes French and English text; profile lists MWCP participation in 2022, 2024, 2025, and 2026 | Name; “Global Solution Architect AI”; profile biography, professional links, areas/topics, session entries, and a [profile image](https://cdn.sessionize.com/image/f7f9-400o400o2-hZWQX3yT3hDZheynB4uxAN.jpg) | Sessionize notes that profile data is provided by speakers and is not guaranteed by the platform. Individual session entries are not reliably assigned to MWCP editions by the profile. Repeated/similarly titled session entries should not be merged without review. Image reuse permission is not stated. |
| Sébastien Paulet profile | [Sessionize profile](https://sessionize.com/sebastien-paulet/) — **directly inspected** | French and English profile text; an MWCP 2026 event listing is shown | Name; MVP description; biography, professional links, session entries, and a [profile image](https://cdn.sessionize.com/image/8192-400o400o2-sMVWModwrQQqPUMZ8bN1QY.jpg); profile self-describes the person as an MWCP Paris organizer | Self-description is not an organizer-approved roster or proof of a specific edition role. Session entries are not assigned to MWCP editions in the inspected profile. Photo rights are not stated. |
| 2025 speaker-list leads | [MWCP 2025 Sessionize speakers](https://mwcp25.sessionize.com/speakers) — **indexed excerpt only** | 2025; language and profile coverage unverified | Search index names Chloé Moreau, Jean-Sébastien Duchêne, Kirti Prajapati, and others | Direct app page rendered only an unpopulated template. Names, complete roster, roles, biographies, and participation require primary-source confirmation. |
| Edition-specific speaker pages | [2024 speakers](https://modern-workplace.pro/conferenciers-speakers-2024/), [2025 speakers](https://modern-workplace.pro/conferenciers-speakers-2025/), [2026 speakers](https://modern-workplace.pro/conferenciers-speakers-2026/) — **indexed URLs; full pages inaccessible** | 2024–2026; language variants not confirmed | Edition-specific speaker-page URLs are discoverable | No complete, verified speaker inventory or identity mapping. A name match across pages is not proof of the same identity or participation. |

## Sponsors and sponsorship tiers

The following are **search-index leads, not verified sponsor records**. The sponsor pages could not be inspected directly; the lists may be incomplete, and logo rights, tier definitions, and edition participation remain unverified.

| Edition / page | Indexed names and tiers | Language / metadata | Migration issues |
| --- | --- | --- | --- |
| [2026 sponsors](https://modern-workplace.pro/sponsors-2026/) | Orange Business, Expertime, PowerSyncPro, Uni5 Technologies (Gold); AvePoint (Silver); Magellan (Bronze); Abalon (tier not surfaced) | French page; descriptions reportedly indexed | Confirm exact legal/display names, all tiers, edition participation, and source for each logo. |
| [2025 sponsors](https://modern-workplace.pro/sponsors-2025/) | AvePoint; tier not surfaced | French and some English text reportedly indexed | Sponsor list and tier completeness unknown. |
| [2024 sponsors](https://modern-workplace.pro/sponsors-2024/) | Aerow, AvePoint; tiers not surfaced | Language variants not verified | Confirm identities, tiers, and logos. |
| [2023 sponsors](https://modern-workplace.pro/sponsors-2023/) | Inetum, Aerow, Exakis Nelite; tiers not surfaced | Language variants not verified | Confirm identity changes/mergers, exact display names, tiers, and logos before deduplicating. |
| [Generic sponsors page](https://modern-workplace.pro/sponsors/) | LumApps surfaced in an index excerpt; edition association unknown | Language and metadata not verified | Do not assign the sponsor to an edition based on this URL alone. |

## Organizers, community, contact, and policy

| Content / title | Source URL and evidence | Edition / language | Metadata and relationships surfaced | Completeness and migration issues |
| --- | --- | --- | --- | --- |
| Organizing team | [Legacy homepage](https://modern-workplace.pro/) — **indexed excerpt only** | General; French | Collective reference to an organizing team experienced in aMS events; no person-specific role surfaced | No verified named roster, responsibilities, or edition participation. A speaker profile's self-description is not sufficient to create an organizer relationship. |
| Community presentation | [Legacy homepage](https://modern-workplace.pro/) — **indexed excerpt only** | General; mixed French/English snippets | Describes MWCP as community-led and mentions Microsoft/workplace topics and prior community events | Full text and locale pairing were not accessible. Do not carry over numeric claims until an owner confirms them. |
| Contact channels | [Legacy homepage](https://modern-workplace.pro/) and [Agenda 2026](https://modern-workplace.pro/agenda-2026/) — **indexed excerpts only** | General / 2026; French | `mwcparis@outlook.com` and `@mwcparis` surfaced | Currentness and ownership are not independently confirmed. The older `/contact/` page returned 403. |
| Code of Conduct | [Code de conduite](https://modern-workplace.pro/code-de-conduite/) — **indexed excerpt only; direct request returned 403** | Indexed in French and English at one URL; a separate English route was not verified | Search result carries a 2019-10-12 update date and policy wording; another indexed excerpt has a 2026 title but refers to MWCP 2024 | Conflicting edition/date context and no current policy-owner approval. Treat as historical policy material, not current approved text. |

## Media and images

| Item | Source URL and evidence | Association / language | Completeness and migration issues |
| --- | --- | --- | --- |
| Sessionize speaker portraits | Profile images linked from [Clément Serafin](https://sessionize.com/clement-serafin/) and [Sébastien Paulet](https://sessionize.com/sebastien-paulet/) — **directly visible** | Individual speaker profiles; language-independent image assets | Image URLs are identifiable, but license, consent, attribution, and permission to copy to MWCP are not established. |
| Sponsor logos and legacy event media | Legacy sponsor pages — **not directly accessible** | Edition-specific association unknown | No image inventory or rights statements were verifiable. Do not copy indexed/third-party assets without rights confirmation. |
| Repository-local assets | No matching image/media files were found in the repository's `public/` or image-extension paths during inspection | Current Astro site | Current page metadata references the MWCP GitHub avatar for icon/Open Graph use; this does not establish rights for historical speaker or sponsor assets. |

## Current Astro preview as a comparison point

The accessible [French preview homepage](https://mwcparis.github.io/website/) labels its speaker and sponsor cards as fictional examples. The [French Code of Conduct page](https://mwcparis.github.io/website/code-of-conduct/) and [English Code of Conduct page](https://mwcparis.github.io/website/en/code-of-conduct/) explicitly state they are placeholders, not published policy. These preview pages are not sources for legacy event facts.
