# Modern Workplace Conference Paris

The foundation for the official MWCP website: a static, community-focused site built with Astro, TypeScript, Tailwind CSS and Markdown. This first phase contains **illustrative placeholders**, not migrated content or announcements.

## Development

Use Node.js 24 and npm:

```sh
npm ci
npm run dev       # local development server
npm run check     # Astro and strict TypeScript diagnostics
npm run build     # static production output in dist/
npm run preview   # preview the production build
```

The site uses `/website/` as its base path, including during local development. Open the URL printed by Astro, followed by `/website/`.

## Architecture

- `src/layouts/` contains the shared document layout, metadata, header and footer.
- `src/components/` contains reusable Astro UI components. Navigation uses native HTML and requires no client-side JavaScript.
- `src/pages/` contains the homepage, Markdown page route and robots endpoint.
- `src/content/` holds Markdown collections, validated by `src/content.config.ts`.
- `src/i18n/` holds the supported locales and the shared UI translation dictionaries.
- `src/styles/global.css` contains Tailwind's import, theme tokens and shared responsive styles.
- `astro.config.mjs` configures static output, the GitHub Pages base path and sitemap integration.

The organization avatar is served directly from GitHub at an appropriately sized URL; it is not a locally generated logo. For future editorial images, prefer Astro's image components with local, appropriately sized assets and meaningful alternative text. Do not process untrusted SVG files.

## Content

All collection files are Markdown with YAML frontmatter. Each page declares its locale and URL slug (for example, the French page with `slug: contact` is published at `/website/contact/`). Non-default locales use a locale prefix, such as `/website/en/contact/`.

| Collection | Required frontmatter | Purpose |
| --- | --- | --- |
| `pages` | `locale: supported locale`, `slug: string`, `title: string`, `description: string` | Localized editorial pages and SEO descriptions |
| `speakers` | `locale: supported locale`, `name: string`, `role: string`, `placeholder: true` | Example speaker cards |
| `sponsors` | `locale: supported locale`, `name: string`, `tier: string`, `placeholder: true` | Example sponsor cards |
| `editions` | `locale: supported locale`, `title: string`, `description: string`, `placeholder: true` | Example edition entries |

For example:

```md
---
locale: fr
slug: conference
title: La conférence
description: Un rendez-vous porté par la communauté du monde du travail.
---

Cette page est provisoire.
```

The `placeholder: true` constraint deliberately prevents the sample collections from being mistaken for real content. Extend the schemas and presentation when actual content is introduced; do not treat the sample cards as announcements. Add or update navigation links in `src/i18n/ui.ts` when adding pages.

## Localization

The site remains fully static. Astro generates each localized route at build time; there is no runtime translation service or client-side i18n framework. French (`fr`) is the default locale and keeps the existing unprefixed URLs. The UI strings live in `src/i18n/ui.ts`, while page metadata and editorial content live in locale-tagged Markdown. Content collections are filtered by the current locale.

To add a language:

1. Add its locale code to `src/i18n/config.ts` (and therefore Astro's locale routing).
2. Add a complete UI dictionary in `src/i18n/ui.ts`, matching the French dictionary's keys.
3. Add translated Markdown entries with that locale and the corresponding page `slug`; non-default pages are generated below `/<locale>/`.
4. Add translated speaker, sponsor, and edition entries as needed. The localized homepage route is generated for each non-default locale.

Only locales listed in `src/i18n/config.ts` are buildable. No alternate language or language switcher is published until translations are available.

## Theme customization

Edit the color tokens in the `@theme` block of `src/styles/global.css`, then adjust the shared component styles there. The design uses system fonts, responsive layouts and reduced-motion preferences. Reusable components can be composed in Astro pages without adding a client framework.

## Deployment

In the repository's **Settings → Pages**, select **GitHub Actions** as the source. Push to `main` or run the **Deploy to GitHub Pages** workflow manually. The workflow runs `npm ci` and `npm run check`, then the official Astro action builds and uploads the site for `actions/deploy-pages`.

The configured URL is <https://mwcparis.github.io/website/>. No custom domain or DNS changes are required. The generated sitemap is at `/website/sitemap-index.xml` and the generated robots file is at `/website/robots.txt`. Crawlers normally look for `/robots.txt` at the host root, which a project Pages site cannot control; a host-level robots file would need to reference this sitemap separately.
