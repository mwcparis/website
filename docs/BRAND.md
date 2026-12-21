# MWCP website brand kit

This is a proposed design system for the website, not an official MWCP brand
standard. The existing organization avatar is the official asset used here;
the colors, typography and visual guidance below are website design decisions.
Conference details and example cards remain placeholders.

## 1. Positioning

Modern Workplace Conference Paris (MWCP) brings people together in Paris to
share knowledge, explore Microsoft technologies and build connections across
the modern workplace community. The conference is community-led and welcoming
to people with different experiences and perspectives.

## 2. Personality

Curious, generous, approachable and knowledgeable. The website should feel
professional without being formal: technology is the subject, but people and
their relationships are at the center.

## 3. Tone of voice

Write clearly and warmly, using inclusive language and concrete invitations:
“share knowledge,” “meet the community” and “explore together.” Prefer short
sentences and active verbs. Avoid hype, unexplained acronyms, exclusivity and
corporate promises. Do not imply that placeholder speakers, sponsors, dates or
programs are confirmed.

## Audit: foundation and website refinements

| Area | Existing foundation | Website refinement |
| --- | --- | --- |
| Color | Navy text and footer, pale lavender hero, purple accents, warm neutral sections | Name recurring colors as tokens and use contrast-aware combinations |
| Type | Inter when installed, then system sans; Georgia italic for expressive emphasis | Put the full conference name in the hero; retain the existing type pairing |
| Layout | Centered container, generous section spacing, responsive grids | Keep the layouts and name recurring spacing and radius values |
| Components | Native navigation, pill buttons, rounded topic, speaker and sponsor cards | Reuse a single logo/name lockup in header and footer |
| Decoration | Starbursts, circular details and restrained color | Keep decoration subordinate to community photography and conference information |
| Inconsistencies | Footer lacked the logo; hero prioritized a slogan over the event name; some values were repeated; focus blue was not suitable on dark surfaces | Align the lockups, foreground the name, centralize common values and use a light focus outline on dark panels |

Reference sites informed the general emphasis on community, clear event
identification and useful calls to action. They are inspiration, not templates
or sources of MWCP branding.

## 4. Logo

Use the existing [MWCP organization avatar](https://github.com/mwcparis.png)
without redrawing, recoloring, cropping or distorting it. The shared website
lockup displays it at 48 × 48 CSS pixels (32 × 32 on narrow screens) beside the conference name and links
home. Give it breathing room; do not overlay text or decoration. Use the same
lockup in the header and footer, including on mobile.

The image is decorative in the linked lockup because the link has the
accessible name “Modern Workplace Conference Paris, accueil” (or “home” in
English). If the image is
used on its own, provide a meaningful alternative such as “Modern Workplace
Conference Paris logo.” The image is served by GitHub and may be unavailable
when that service or external images are blocked. Do not use the Microsoft
corporate logo as the MWCP logo.

The homepage uses images supplied by the user from the legacy site.
The 2018 caption comes from the photographed event screen. Their reuse rights,
attribution and consent for identifiable people require team review before
production; do not assume they extend to other images or Sessionize portraits.
The [2021 plenary screenshot](https://modern-workplace.pro/wp-content/uploads/2021/11/2021-11-03-22_19_57-MWCP21-pleniere-en-francais-avec-Bernard-Ourghanlian-YouTube.png)
was supplied as a direct legacy-site URL and is archived in the repository;
its embedded video imagery and YouTube interface also require rights review.
The [community photo](https://modern-workplace.pro/wp-content/uploads/2019/09/2019-09-30-11_10_45-2-THIS.-IS.-PARIS-MWCP18.png)
in the photo-album card was supplied as a direct legacy-site URL and is also
archived locally.

## 5. Website color palette

The source of reusable values is `src/styles/global.css`. These colors describe
the website, not official brand colors.

| Role | HEX | Use |
| --- | --- | --- |
| Ink / navy | `#192133` | Main text and footer background |
| Warm paper | `#F8F7F3` | Default background |
| Blue | `#3156C8` | Links, focus on light backgrounds and button hover |
| Purple | `#6D50AF` | Accent palette |
| Lavender surface | `#E9E9F2` | Hero background |
| Purple text | `#5E4C9F` | Hero emphasis on lavender |
| Muted ink | `#586174` | Supporting copy on light surfaces |
| Dark button | `#1B253B` | Primary button background |
| CTA blue | `#263D78` | Call-to-action panel |
| Pale cyan | `#B7E5E3` | Decorative palette, not small text |
| White | `#FFFFFF` | Card surfaces, dark-panel text and dark-panel focus |
| Link blue | `#243F9C` | Inline links on light surfaces |
| Sand / warm surfaces | `#EEEEE9` / `#F0EEE9` | Alternating section backgrounds |
| Hairlines | `rgb(25 33 51 / 10%)` and `18%` | Card and chrome borders (`--color-line`, `--color-line-strong`) |

Keep accents subordinate to readable text. Check the actual foreground and
background together: not every accent is suitable for text or focus on every
surface. Decorative shades and borders remain local to the components.

## 6. Typography and hierarchy

Use the `--font-sans` stack: Inter if already installed, then the platform
system font (`system-ui`, Segoe UI, Roboto, Helvetica Neue, Arial). No web
font is downloaded. Tracking is size-specific: display headings use negative
letter-spacing (`-.035em` to `-.04em`), body copy stays near `0` and small
uppercase eyebrows use positive tracking. Headings use `text-wrap: balance`
and paragraphs `text-wrap: pretty`; the hero H1 keeps its manual line break. Use Georgia italic sparingly for
expressive words in major headings; do not apply it to whole paragraphs.
The homepage has one H1, the full conference name. H2s identify sections and
H3s identify cards. Eyebrows are short uppercase labels, not replacements for
headings. Body copy uses comfortable line height and limited line length.
Heading sizes use `clamp()` and must wrap without horizontal scrolling.

## 7. Spacing and layout

Use the existing centered container (up to 1280px, with Tailwind's responsive
maximum widths and at least 24px side gutters; 16px at 700px and below).
Standard sections use fluid vertical spacing (`clamp(5rem, 9vw, 7.5rem)`),
reduced to 4.5rem on small screens. The header is a sticky translucent layer
(`--header-height`, 4.75rem; 4rem on small screens) and anchors account for it
through `scroll-padding-top`. Short speaker and sponsor introductions use more compact spacing.
Grid gaps and content spacing should preserve the existing generous rhythm.
Topic cards become two columns at 1200px and one at
420px; other grids collapse as space requires. Do not force desktop line
breaks that prevent natural wrapping on a narrow screen.

## 8. Buttons and interactive elements

Use the existing dark pill button for primary actions and light pill button
on dark panels. Both have a 52px minimum height. Use underlined text links for
secondary actions, clear descriptive labels and a visible focus outline.
Navigation uses semantic links and a native disclosure on mobile. Do not use
color alone to convey an action or state. The current header navigation item
is underlined; edition section links use a filled pill without an underline.
Buttons provide immediate press feedback on
pointer-down (`:active` scale), with a restrained lift on hover. The edition
dropdown follows the menu-button keyboard pattern (arrow keys, Home/End,
Escape returns focus to the trigger, tabbing out closes it). Honor
reduced-motion preferences.

Edition overview navigation highlights the section named by the URL fragment
(`speakers` or `sponsors`) using `aria-current="location"`, including direct
links and browser Back/Forward navigation. Programme links to a separate page
and is not marked current on the overview.
The edition selector stays sticky below the header at every viewport width.
Its links remain on one line, with native horizontal scrolling when needed
instead of wrapping the pill surface into multiple rows.
Selected and keyboard-focused links are revealed within that horizontal
scroller without moving the page vertically. On the narrowest screens, the
header wordmark wraps within its brand area, keeping the menu and language
switch on the same row.

The back-to-top link targets the focusable document body, not the sticky
header, so native scrolling reaches the document start with or without
JavaScript. Its zero-height sticky rail sits between main content and footer:
the button follows the viewport, then stops above the footer instead of
covering its links, with no scroll-position JavaScript.

Editorial pages return home through the header brand, without a redundant
button beside the title. Edition overviews and agendas retain their parent-page
navigation.

Agenda header cards link back to their localized edition overview through the
event title. The link's hit area covers the card, with a card-level keyboard
focus ring; session-source links remain independently interactive.
The agenda day selector uses the same filled current-location pill, without
an underline. It tracks the day occupying the most visible space below the
header and day navigation, including manual scrolling, fragment links and
viewport changes; scrolling does not rewrite browser history.

### Motion and materials

Motion tokens live in `global.css`: `--ease-out` (no overshoot), `--duration-fast`
(120ms) for press feedback and `--duration-base` (240ms) for hover and
disclosure transitions. Menus and sheets materialize from their trigger
(`transform-origin` on the summary) and animate only `transform` and `opacity`.
Reduced-motion users keep color feedback without press scaling on edition,
agenda and back-to-top controls.
Section cards reveal with CSS scroll-driven animations (`animation-timeline:
view()`) where supported; nothing depends on JavaScript. Translucent chrome
(header, mobile menu, edition and agenda sub-navigation, hero chips) uses
`backdrop-filter`, with denser header and sub-navigation surfaces to keep
underlying text from competing with navigation labels.
`prefers-reduced-transparency` makes these surfaces solid,
`prefers-reduced-motion` removes entrance and hover motion, and
`prefers-contrast: more` strengthens hairlines and drops decorative shadows.

Sessionize agenda grids have an isolated stacking context so their internal
layers stay below site navigation. Isolation applies to the grid, not the
whole embed, keeping Sessionize's separate detail modal above the page.

## 9. Cards and content components

Topic, speaker and sponsor cards use hairline borders (`--color-line`), light
surfaces, layered soft shadows (`--shadow-card`) and consistent internal
padding. Radii are tokens: `--radius-card` (12px) for compact cards,
`--radius-lg` (1.25rem) for content cards and `--radius-xl` (1.75rem) for
panels such as the hero card and call to action. Cards that link somewhere
lift slightly on hover; informational cards stay still.
Homepage topic cards pair their localized text with original decorative
illustrations stored in `public/images/topics/`.
Edition sponsor cards group partners by their edition-specific tier, with a
clearly labeled, metal-inspired color badge, a separate logo panel and a text
description. The tier names remain visible and are not conveyed by color alone.
The edition index, overviews and agendas share the same gradient header,
circular decoration and light cards; organizer and speaker cards use verified content.
Local agenda cards and embedded Sessionize sessions use light surfaces,
purple accents and readable metadata; the Sessionize schedule remains interactive.
Full Sessionize speaker profiles use the same light cards and purple accents,
while keeping portraits, biographies, social links and session links visible.
Use semantic headings and keep labels and descriptions concise. Placeholder
cards must stay clearly labeled until actual information is available.

## 10. Decorative elements

The existing orbit, fine grid, circular shapes and starbursts suggest
connections and shared ideas. Use them sparingly with lavender, purple and
cyan; they should never compete with text or be mistaken for the logo.
Decorative artwork is hidden from assistive technology. Paris is expressed
through the conference name and editorial copy rather than an invented symbol.

## 11. Accessibility

Target WCAG 2.2 AA: normal text needs at least 4.5:1 contrast, large text 3:1;
meaningful non-text indicators need 3:1 against adjacent colors. The hero
purple on lavender is approximately 5.78:1, muted text on paper 5.80:1 and
CTA body text on blue 8.31:1. Recheck all combinations after changes, including
hover and focus states; these examples are not a full contrast audit.

Retain the skip link, semantic headings and landmarks, keyboard-operable
navigation, descriptive link names and visible focus. Use blue outlines on
light surfaces and white on the dark CTA and footer. Ensure text can reflow
and zoom, controls remain usable on touch screens, and reduced-motion settings
are respected. Do not convey information through color or decoration alone.

**Limitations:** automated checks and sample contrast calculations do not
establish WCAG conformance. Manual keyboard, screen-reader, zoom/reflow, touch
target and contrast testing across browsers and devices is still required,
especially for new content or color combinations.

## 12. Usage examples

| Do | Do not |
| --- | --- |
| Lead with “Modern Workplace Conference Paris” and explain the community | Replace the event name with a generic marketing slogan |
| Use the unchanged MWCP avatar with the shared lockup | Recolor, crop or replace the avatar with Microsoft's logo |
| Use ink on paper or white on dark blue | Put small lavender or cyan text on a light background |
| Keep a clear focus indicator and descriptive action labels | Rely on color, hover or decorative arrows alone |
| Say “example speaker” while content is illustrative | Present placeholder speakers or sponsors as announcements |
