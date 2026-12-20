# Mapping discovered content to the Astro architecture

**Inspection date:** 2026-12-19
**Scope:** Mapping only. No schema, content, route, or component changes were made.

## Existing structures

The current collection schemas are in [`src/content.config.ts`](../../src/content.config.ts). Supported locales are `fr` and `en`, with French as the default in [`src/i18n/config.ts`](../../src/i18n/config.ts).

| Collection | Current frontmatter schema | Locale/file convention | Current rendering and fit |
| --- | --- | --- | --- |
| `pages` | `locale`, `pageSlug`, `title`, `description`; Markdown body holds editorial copy | French files at `src/content/pages/`; English variants under `src/content/pages/en/`. Paired pages share `pageSlug`. | [`src/pages/[...slug].astro`](../../src/pages/%5B...slug%5D.astro) creates localized routes from this collection. This is the only current route-backed content collection. The 2025 pilot replaces the Agenda and Previous editions placeholder copy with localized links/introductions; Conference, Speakers, Sponsors, Contact, and Code of Conduct remain editorial pages. Structured event/schedule data is rendered by the 2025 archive integration, not stored in page frontmatter. |
| `editions` | `locale`, `title`, `description`, `placeholder: true` | Root for French; `en/` for English | Existing files explicitly say they are examples, not real editions. No dates, venue, registration URL, agenda source, canonical edition identifier, or relationships are accepted. Search found no route or rendering that consumes this collection. |
| `speakers` | `locale`, `name`, `role`, `placeholder: true` | Root for French; `en/` for English | Three placeholder pairs are loaded by [`src/components/Homepage.astro`](../../src/components/Homepage.astro) and displayed with [`src/components/SpeakerCard.astro`](../../src/components/SpeakerCard.astro). There is no biography, profile link, image, session, event, or stable-identity field. The card uses CSS decoration, not a profile image. |
| `sponsors` | `locale`, `name`, `tier`, `placeholder: true` | Root for French; `en/` for English | Two placeholder pairs are loaded by [`src/components/Homepage.astro`](../../src/components/Homepage.astro) and displayed with [`src/components/SponsorCard.astro`](../../src/components/SponsorCard.astro). There is no description, logo, URL, event participation, or stable-identity field. |
| Sessions | No collection | None | [`src/components/SessionCard.astro`](../../src/components/SessionCard.astro) is a display component accepting a title and description, but no structured session collection or session data flow was found. The agenda route is an editorial page. |
| Organizers / staff | No collection | None | No structured organizer/person-role representation exists. Do not place organizer records in `pages`, `speakers`, or another unrelated collection. |

### Identifiers and relationships

- The schemas declare no canonical entity IDs, foreign keys, or relationship fields. File-derived Astro entry IDs are used for sorting speaker/sponsor cards, not as documented cross-edition identity keys.
- No explicit locale-pairing ID exists for speakers, sponsors, or editions. Matching filenames in `en/` and the root are a current file convention, not a general identity model.
- Page pairing is supported by shared `pageSlug` plus `locale`; localized page routes and language alternates are implemented in [`src/pages/[...slug].astro`](../../src/pages/%5B...slug%5D.astro) and [`src/layouts/BaseLayout.astro`](../../src/layouts/BaseLayout.astro).
- `pages` supports metadata and editorial prose. It does not create structured relationships just because a page body mentions a person, event, sponsor, or external URL.

## Relationship mapping

| Desired relationship | Existing representation | Assessment |
| --- | --- | --- |
| Event → Sessions | No edition/session fields or session collection. `pages` has only an editorial agenda page. | **Unsupported as structured data.** |
| Session → Speakers | No session records, speaker reference field, or stable speaker key. | **Unsupported.** A speaker name in prose or an external profile is not a modeled relationship. |
| Event → Sponsors | Sponsor records accept only `name` and `tier` plus the placeholder literal; no event reference. | **Unsupported.** |
| Event → Organizers | No organizer collection or edition relationship. | **Unsupported.** |
| Event → Registration | Edition schema has no registration field. A URL could appear in editorial Markdown, but that is not a typed edition-registration relationship. | **Not structurally supported.** |
| Event → Historical edition | Edition records contain only placeholder title/description and locale; no year, parent/previous-edition reference, or event identity. | **Unsupported as an edition relationship.** |

## Discovered-content fit and gaps

| Discovered category | Existing fit | Missing capabilities or work before migration |
| --- | --- | --- |
| Community presentation, contact, approved Code of Conduct | `pages` collection can store localized editorial copy and current page metadata. | Recover approved source text, verify currentness and contact details, pair FR/EN copy, and obtain policy-owner approval. No additional SEO fields are supported. |
| Event editions and registration | `editions` collection exists, but only accepts explicitly-placeholder records. | A separately authorized schema task is needed to represent factual edition metadata, registration references, and any source relationships. |
| Sessions and agenda | `pages` can hold an editorial agenda narrative; `SessionCard` can display title/description props. | No structured session collection, schedule fields, event link, speaker link, room, language, or agenda source field. Do not imply the display component is a data model. |
| Speakers | `speakers` collection can render only a name and role for placeholder entries. | Factual profiles cannot validate while `placeholder: true` is required. Biography, image/provenance, links, event participation, and session relationship are absent. |
| Sponsors | `sponsors` collection can render only a name and tier for placeholder entries. | Factual records cannot validate while `placeholder: true` is required. Logo/provenance, URL, description, event participation, and identity are absent. |
| Organizers | No suitable collection. | No verified organizer data or model for people, roles, responsibilities, locale, or edition participation. |
| Images and media | Current repository metadata references the MWCP GitHub avatar; no local historical media assets were found in checked public/image paths. | Asset provenance, copyright/consent, attribution, and an approved reuse process must be resolved. Do not add a new image system in this discovery phase. |

## Migration constraint

Do not add real records to the current `editions`, `speakers`, or `sponsors` collections: their schemas require `placeholder: true`, and their existing entries explicitly identify themselves as fictitious. A migration needing factual structured records or relationships is blocked until maintainers authorize a separate schema-capability task. Reuse the current collections and localization/routing conventions in that task; do not create duplicate collections or an undocumented ID convention.

## Follow-up schema evolution

The schema-capability work was authorized and implemented after this discovery snapshot. The existing `editions`, `speakers`, and `sponsors` collections now accept structured records while retaining the legacy placeholder shape; new `sessions` and `organizers` collections provide the previously missing entities. Stable `entityId` values pair localized records, sessions own event and speaker references, and event records own sponsor/tier and organizer/role participation. Cross-collection and cross-locale integrity is checked by `npm run validate:content`. See [`docs/CONTENT-SCHEMAS.md`](../CONTENT-SCHEMAS.md).

This resolves the schema-only blockers identified above. It does not verify or authorize any factual records, establish source authority, or resolve image rights. No conference content was migrated as part of the schema evolution.
