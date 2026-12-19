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
- `src/styles/global.css` contains Tailwind's import, theme tokens and shared responsive styles.
- `astro.config.mjs` configures static output, the GitHub Pages base path and sitemap integration.

The organization avatar is served directly from GitHub at an appropriately sized URL; it is not a locally generated logo. For future editorial images, prefer Astro's image components with local, appropriately sized assets and meaningful alternative text. Do not process untrusted SVG files.

## Content

All collection files are Markdown with YAML frontmatter. Page filenames become URLs (for example, `pages/contact.md` becomes `/website/contact/`).

| Collection | Required frontmatter | Purpose |
| --- | --- | --- |
| `pages` | `title: string`, `description: string` | Editorial pages and SEO descriptions |
| `speakers` | `name: string`, `role: string`, `placeholder: true` | Example speaker cards |
| `sponsors` | `name: string`, `tier: string`, `placeholder: true` | Example sponsor cards |
| `editions` | `title: string`, `description: string`, `placeholder: true` | Example edition entries |

For example:

```md
---
title: Conference
description: A community-led gathering for the modern workplace.
---

This page is a placeholder.
```

The `placeholder: true` constraint deliberately prevents the sample collections from being mistaken for real content. Extend the schemas and presentation when actual content is introduced; do not treat the sample cards as announcements. Add or update navigation links in `src/lib/site.ts` when adding pages.

## Theme customization

Edit the color tokens in the `@theme` block of `src/styles/global.css`, then adjust the shared component styles there. The design uses system fonts, responsive layouts and reduced-motion preferences. Reusable components can be composed in Astro pages without adding a client framework.

## Deployment

In the repository's **Settings → Pages**, select **GitHub Actions** as the source. Push to `main` or run the **Deploy to GitHub Pages** workflow manually. The workflow runs `npm ci` and `npm run check`, then the official Astro action builds and uploads the site for `actions/deploy-pages`.

The configured URL is <https://mwcparis.github.io/website/>. No custom domain or DNS changes are required. The generated sitemap is at `/website/sitemap-index.xml` and the generated robots file is at `/website/robots.txt`. Crawlers normally look for `/robots.txt` at the host root, which a project Pages site cannot control; a host-level robots file would need to reference this sitemap separately.
