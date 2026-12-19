# MWCP content agents

This repository provides six focused GitHub Copilot agents in `.github/agents/` and four reusable skills in `.github/skills/`. The agents help prepare and validate future content changes; they do not authorize a content migration or change the website's architecture.

## Agent responsibilities

| Agent | Primary responsibility | Choose it when |
| --- | --- | --- |
| `event` | Conference editions, event metadata, registration references, agenda-source distinction, and event relationships | A request concerns an edition, its verified details, or its registration/program references |
| `speaker` | Speaker identity, biography, photograph, professional details, session association, and participation | A request concerns a speaker profile or participation across editions |
| `sponsor` | Sponsor identity, description, logo, links, sponsorship tier, and edition participation | A request concerns an existing or proposed sponsor |
| `organizer` | Organizing committee, staff, community contributors, verified roles, and public profiles | A request concerns who organizes or contributes and their confirmed responsibilities |
| `session` | Session title, description, speaker, schedule, room, and edition association | A request concerns an agenda item or structured conference session |
| `content` | Editorial pages, community presentation, Code of Conduct, FR/EN consistency, SEO metadata, and editorial quality | A request concerns general site copy or policy/editorial review |

### Responsibility matrix

`Primary` means the agent owns the content task. `Related` means it should be consulted when that entity is affected; it does not imply the current schema can store the relationship.

| Content entity | Event | Speaker | Sponsor | Organizer | Session | Content |
| --- | --- | --- | --- | --- | --- | --- |
| Conference edition and event metadata | Primary | Related | Related | Related | Related | — |
| Speaker identity and profile | Related | Primary | — | Related | Related | — |
| Sponsor identity and profile | Related | — | Primary | — | — | — |
| Organizer or contributor identity and role | Related | Related | — | Primary | Related | Related |
| Agenda session and schedule | Related | Related | — | Related | Primary | Related |
| General editorial pages and Code of Conduct | Related | — | — | Related | Related | Primary |
| FR/EN editorial consistency | Related | Related | Related | Related | Related | Primary |

For cross-entity changes, select the agent responsible for the requested primary entity and involve the related agent only when its entity is also being changed. For policy or identity disputes, require human confirmation.

## Shared skills

Agents refer to the reusable instructions in `.github/skills/` rather than maintaining separate copies:

- **`content-validation`** — common content lifecycle, schema-first editing, relevant project checks, and review expectations.
- **`bilingual-content`** — existing French/English locale, file-pairing, and route conventions.
- **`source-verification`** — factual source checks, uncertainty tracking, and the distinction between Eventbrite registration and agenda authority.
- **`content-relationships`** — duplicate detection and reference checks, with explicit constraints where relationships are not modeled.

## Existing schema dependencies and limitations

Collection definitions are in [`src/content.config.ts`](../src/content.config.ts). The supported locales are declared in [`src/i18n/config.ts`](../src/i18n/config.ts), and localized editorial page routing is implemented in [`src/pages/[...slug].astro`](../src/pages/[...slug].astro).

| Existing collection | Current schema | Consequence for agents |
| --- | --- | --- |
| `pages` | `locale`, `pageSlug`, `title`, `description` | Editorial pages are Markdown; `agenda` is a page, not structured session data. |
| `editions` | `locale`, `title`, `description`, `placeholder: true` | Edition dates, locations, registration references, agenda sources, and entity relationships are not supported. Existing records are placeholders. |
| `speakers` | `locale`, `name`, `role`, `placeholder: true` | Biographies, photographs, professional links, session associations, and event participation are not supported. Existing records are placeholders. |
| `sponsors` | `locale`, `name`, `tier`, `placeholder: true` | Descriptions, logos, URLs, stable identity, and edition associations are not supported. Existing records are placeholders. |
| Organizer/session collections | None | Do not put structured organizers or sessions in an unrelated collection or invent a new schema. |

The `placeholder: true` literal means these collections currently validate only placeholder records. Do not change placeholder entries into factual records or add unsupported fields. If a request needs fields or relationships the current schema cannot represent, report the blocker and seek a separately authorized architecture task. This agent-foundation work does not change schemas, Markdown content, pages, components, styles, or deployment.

French (`fr`) is the default locale; English (`en`) variants and localized routes follow the existing repository conventions. Do not replace or extend the i18n architecture. See [bilingual-content](../.github/skills/bilingual-content/SKILL.md).

## Content ownership

- The agent matching the primary entity owns preparation and checks for that entity.
- Related agents may clarify their own entity's verified facts, but do not assume responsibility for an unsupported cross-entity link.
- Human maintainers remain the authority for factual approval, identity resolution, policy decisions, permission/rights checks, and acceptance of changes.
- Preserve existing content unless a request explicitly asks for a change. Never invent people, roles, biographies, sponsors, event details, sessions, sources, or relationships.

## Validation workflow

All agents follow the shared lifecycle in [content-validation](../.github/skills/content-validation/SKILL.md):

1. Inspect existing content, schemas, and relevant routing/rendering.
2. Identify authoritative sources and receive or retrieve verified facts.
3. Check for duplicate entities and existing relationships.
4. Prepare FR/EN content using current conventions where applicable.
5. Validate fields and references against the actual repository implementation.
6. Run relevant project checks and report results.
7. Present changes for review; do not publish directly to production.

The current `package.json` scripts include `npm run check`, `npm run build`, `npm run test:i18n`, and `npm run test:repository`. Use only checks relevant to a task, and report failures explicitly. Agents do not modify Eventbrite, Sessionize, or other external systems; external integrations remain read-only unless explicitly authorized in a future task.

## Example invocations

- **event:** “Review the supplied official materials for a new MWCP edition. Identify which facts are verified, distinguish registration from agenda sources, and tell me whether the current edition schema can represent them.”
- **speaker:** “Check the repository for an existing identity matching this verified speaker information, report possible duplicates, and identify which requested profile details the current schema supports.”
- **sponsor:** “Check whether this organization already appears in the sponsor entries, verify the supplied tier and source links, and report unsupported requested fields.”
- **organizer:** “Using only the supplied approved committee information, identify which roles are explicitly confirmed and whether the repository has a supported place to represent them.”
- **session:** “Review this organizer-provided agenda against the existing agenda page and schemas. Identify source gaps, schedule conflicts, and unsupported session fields without creating sample sessions.”
- **content:** “Review the supplied French and English Code of Conduct copy for meaning consistency and existing page conventions; flag policy decisions for human review.”

## Known limitations

- The content collections are a website foundation, not a complete conference content model; their speaker, sponsor, and edition records are placeholders.
- No structured session, organizer, relationship, stable entity identity, or source-provenance schema exists.
- SEO support is limited to the existing editorial page title and description; no per-entity SEO model or added SEO integration is defined here.
- The agents do not validate or publish claims externally, resolve disputed facts, grant image rights, or approve policy changes.
- This foundation does not scrape the current public website, migrate or generate conference content, synchronize external platforms, or change production behavior.
