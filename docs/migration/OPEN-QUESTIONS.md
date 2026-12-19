# Migration discovery: open questions

These questions require organizer, policy-owner, rights-holder, or maintainer decisions before content migration. Items marked as index-only cannot be treated as verified content.

## Source access and authority

1. Can organizers provide an accessible export or approved source URLs for the legacy `modern-workplace.pro` pages that returned HTTP 403?
2. What is the complete, organizer-approved list of MWCP editions, including official edition names, dates, locations, and any relationship to SharePoint Saturday events?
3. For each edition, which source is authoritative for dates, venue, timezone, and event status?
4. Is Eventbrite the approved registration source for historical editions as well as MWCP 2026? Which registration URLs should remain publicly linked after ticket sales close?
5. Is Sessionize the canonical agenda/speaker-data source, or only a mobile-app delivery channel? Can the event owner provide the original schedule export or a populated event page for MWCP 2025?
6. Which aMP Community domain is canonical for MWCP (`ampcommunity.org`, `ampcommunity.online`, or another domain), and which program pages are approved for publication?
7. Are there other organizer-maintained sources for sessions, speakers, sponsors, or historical edition archives that were not visible through the inaccessible legacy site?

## Event and program details

8. For MWCP 2026, should public location wording use “Paris,” “Microsoft France, Issy-les-Moulineaux,” or another approved venue name? What timezone applies to the Eventbrite times?
9. For the indexed 2025 agenda, is June 10 the correct date and what is the exact edition association, schedule, language, and status of the identified session?
10. For the indexed 2026 session excerpt, are Nada Brisville, Corentin Brabant, 11:15, 45 minutes, and Salle 3 correct? Which edition day and timezone apply?
11. Can organizers confirm the 2023 indexed session titles and speaker spellings, and supply their descriptions, languages, times, and rooms?
12. What is the authoritative event/session key or cross-reference used by the event owner to assign sessions and speakers to editions? The current repository does not define one.

## People, sponsors, and media

13. Which named individuals are approved to appear as MWCP organizers/staff, what are their exact roles and responsibilities, and for which editions?
14. Are Sessionize profile biographies and portraits approved for republication on the MWCP site? What attribution or license conditions apply?
15. Can organizers verify the indexed 2025 speaker names and the 2024–2026 speaker page contents, including whether similar names refer to the same person?
16. Can sponsors and tiers indexed for 2023–2026 be confirmed against approved sponsor records? Are corporate name changes or mergers relevant to cross-edition identity?
17. Who owns each sponsor logo and historical event photograph, and what reuse permission/attribution is required? Are there approved original media files rather than third-party profile URLs?

## Editorial, policy, and contact details

18. What is the current approved French Code of Conduct, who is the policy owner, and is there an approved English version? The indexed legacy policy appears old and has conflicting edition/date references.
19. Is `mwcparis@outlook.com` still the approved public email, and should `@mwcparis` remain the public social handle? Are there other contact channels?
20. Which community-description statements and numeric claims from the legacy homepage remain current and approved for both French and English audiences?
21. Should previous-edition pages be complete translations, or should the site publish only languages for which approved content exists?

## Architecture and migration approval

22. **Resolved for schema capability:** the schema-evolution task was authorized. The existing edition, speaker, and sponsor collections support real structured records alongside their unchanged legacy placeholder shape; `sessions` and `organizers` collections were added. This does not authorize or verify factual records.
23. **Resolved for the implemented relationships:** sessions own `eventId` and `speakerIds`; events own sponsor/tier and organizer/role participation; event session lists and reverse person relationships are derived. Locale variants share stable `entityId` values. Historical-edition links are not modeled because no requirement or verified relationship was established. See [CONTENT-SCHEMAS.md](../CONTENT-SCHEMAS.md).
24. Which domain should be canonical after migration: `modern-workplace.pro`, `mwcparis.github.io/website/`, or another production domain? Are redirects or legacy URL preservation required?
