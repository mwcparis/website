# Modern Workplace Conference Paris

The official MWCP website is a static, community-focused site built with Astro, TypeScript, Tailwind CSS and Markdown. It includes verified historical content alongside clearly identified placeholders where information is unavailable.

## Development

Use Node.js 24 and npm:

```sh
npm ci
npm run dev       # local development server
npm run check     # Astro and strict TypeScript diagnostics
npm run build     # static production output in dist/
npm run test:i18n # build and verify localized routes and language switches
npm run test:repository # verify repository link detection
npm run preview   # preview the production build
```

The site uses `/website/` as its base path, including during local development. Open the URL printed by Astro, followed by `/website/`.

See the [contributor validation guidance](docs/CONTRIBUTING.md) for all local
checks, PR evidence, and required status check configuration.

## Architecture

- `src/layouts/` contains the shared document layout, metadata, header and footer.
- `src/components/` contains reusable Astro UI components. Navigation uses native disclosures, with JavaScript enhancing dismissal and focus management.
- `src/pages/` contains the homepage, localized editorial and edition routes, and robots endpoint.
- `src/content/` holds Markdown collections, validated by `src/content.config.ts`.
- `src/i18n/` holds the supported locales and the shared UI translation dictionaries.
- `src/styles/global.css` contains Tailwind's import, theme tokens and shared responsive styles.
- `astro.config.mjs` configures static output, the GitHub Pages base path and sitemap integration.

The organization avatar is served directly from GitHub at an appropriately sized URL; it is not a locally generated logo. For future editorial images, prefer Astro's image components with local, appropriately sized assets and meaningful alternative text. Do not process untrusted SVG files.

The footer's GitHub link is determined at build time from `GITHUB_REPOSITORY` (as provided by GitHub Actions), or from the local Git `origin` if the variable is unset. If neither identifies a supported GitHub repository, the link is hidden and a warning is emitted. Restart the development server after changing repository metadata.

## Content

All collection files are Markdown with YAML frontmatter. Each page declares its locale and URL slug (for example, the French page with `pageSlug: contact` is published at `/website/contact/`). Non-default locales use a locale prefix, such as `/website/en/contact/`.

| Collection | Required frontmatter | Purpose |
| --- | --- | --- |
| `pages` | `locale: supported locale`, `pageSlug: string`, `title: string`, `description: string` | Localized editorial pages and SEO descriptions |
| `speakers`, `sponsors`, `editions` | Localized records or explicitly marked placeholders | Conference entities |
| `sessions`, `organizers` | Localized records with stable identifiers | Session and organizing-team information |

For example:

```md
---
locale: fr
pageSlug: conference
title: La conférence
description: Un rendez-vous porté par la communauté du monde du travail.
---

Cette page est provisoire.
```

Explicit `placeholder: true` entries must not be treated as announcements. See [content schemas](docs/CONTENT-SCHEMAS.md) for record fields and relationships. Edition navigation and routes are generated from localized edition records; add or update other navigation links in `src/i18n/ui.ts`.

### Modifier une page depuis GitHub

1. Connectez-vous à GitHub et ouvrez le dossier [`src/content/pages/`](src/content/pages/).
2. Ouvrez la page à modifier, par exemple `contact.md`, puis cliquez sur l'icône crayon.
3. Modifiez le texte sous la seconde ligne `---`. Conservez les informations au-dessus, notamment `locale` et `pageSlug`.
4. Proposez votre modification dans une nouvelle branche et ouvrez une pull request pour relecture par l'équipe.
5. Si la page existe aussi en anglais, modifiez sa version dans [`src/content/pages/en/`](src/content/pages/en/) avec le même `pageSlug`.

Le bloc consacré à l'édition 2026 sur l'accueil se modifie dans
[`src/content/pages/home.md`](src/content/pages/home.md) et
[`src/content/pages/en/home.md`](src/content/pages/en/home.md). Son titre et sa
date figurent dans les champs `title` et `description` ; le texte se trouve
sous la seconde ligne `---`. Les autres textes de l'accueil restent dans
[`src/i18n/ui.ts`](src/i18n/ui.ts). Les contrôles automatiques vérifient la
construction du site ; une relecture reste nécessaire avant publication.

### Sessionize 2026

L'agenda et le mur des intervenants 2026 utilisent les vues intégrées Sessionize
de l'endpoint `5sz2xx1y` ; la page de l'édition 2025 propose également la liste
des intervenants de l'endpoint `mdbg56ai`. Ces vues sont chargées dans le navigateur depuis
Sessionize et peuvent évoluer indépendamment du dépôt ; le contenu et sa langue
dépendent des réglages de l'endpoint. Les liens directs restent disponibles si
JavaScript ou Sessionize est indisponible. Les scripts et portraits sont chargés
depuis Sessionize dans le navigateur des visiteurs. Les données 2026 ne sont pas
archivées dans le dépôt ; les profils 2025 archivés restent dans le dépôt mais
ne sont pas affichés sur la page, qui utilise la liste en direct.

Les portraits de l'équipe d'organisation peuvent être renseignés dans le champ
`profileImage` des fichiers Markdown `src/content/organizers/` et de leurs
versions `en/`. Les URL d'images Sessionize sont enregistrées explicitement :
elles ne se mettent pas à jour automatiquement si Sessionize change l'adresse
des images. Les autres profils doivent être identifiés avant leur ajout ;
l'équipe reverra les autorisations avant publication.

Les partenaires sont définis dans `src/content/sponsors/` et associés à chaque
édition dans `src/content/editions/` avec leur niveau de partenariat. Répéter
les mêmes identifiants et niveaux dans les versions `en/` ; les cartes des
partenaires sont générées depuis ces données sur la page de chaque édition.
La page principale des partenaires présente uniquement l'édition la plus
récente, même si sa liste de partenaires est vide. Le champ
`logo` pointe vers un fichier local dans `public/images/sponsors/`.

L'accueil présente les partenaires Gold de 2026 à partir de ces mêmes données et
jusqu'à trois intervenant·es associé·es à une session 2025, par ordre
alphabétique parmi les profils disposant d'un `profileImage` dans
`src/content/speakers/`. Renseigner la même image dans la version `en/`, après
vérification de l'identité et des autorisations. Les portraits distants restent
dépendants de Sessionize.

La section souvenirs de l'accueil réutilise les photos locales et propose des
liens vers les photos Facebook et les vidéos YouTube de la communauté. Ces
galeries restent hébergées par ces services ; leur contenu n'est pas archivé
dans ce dépôt. Aucun lecteur tiers n'est chargé tant que le visiteur ne suit
pas un lien.

## Localization

The site remains fully static. Astro generates each localized route at build time; there is no runtime translation service or client-side i18n framework. French (`fr`) is the default locale and keeps the existing unprefixed URLs; English (`en`) uses `/en/`. The header switches between available translations of the current page. The UI strings live in `src/i18n/ui.ts`, while page metadata and editorial content live in locale-tagged Markdown. Content collections are filtered by the current locale.

To add a language:

1. Add its locale code to `src/i18n/config.ts` (and therefore Astro's locale routing).
2. Add a complete UI dictionary in `src/i18n/ui.ts`, matching the French dictionary's keys.
3. Add translated Markdown entries with that locale and the corresponding `pageSlug`; non-default pages are generated below `/<locale>/`. Use `pageSlug`, not Astro's reserved `slug` field, so translations do not collide in the collection.
4. Add translated speaker, sponsor, and edition entries as needed. The localized homepage route is generated for each non-default locale.

Only locales listed in `src/i18n/config.ts` are buildable. The switcher and alternate-language links only include languages with a matching page slug.

## Theme customization

Edit the color tokens in the `@theme` block of `src/styles/global.css`, then adjust the shared component styles there. The design uses system fonts, responsive layouts and reduced-motion preferences. Reusable components can be composed in Astro pages without adding a client framework.

See [the website brand kit](docs/BRAND.md) for the design audit, proposed visual guidelines and accessibility considerations. It is not an official MWCP brand standard.

## Deployment

In the repository's **Settings → Pages**, select **GitHub Actions** as the source. Push to `main` or run the **Deploy to GitHub Pages** workflow manually. The workflow runs `npm ci` and `npm run check`, then the official Astro action builds and uploads the site for `actions/deploy-pages`.

The configured URL is <https://mwcparis.github.io/website/>. No custom domain or DNS changes are required. The generated sitemap is at `/website/sitemap-index.xml` and the generated robots file is at `/website/robots.txt`. Crawlers normally look for `/robots.txt` at the host root, which a project Pages site cannot control; a host-level robots file would need to reference this sitemap separately.
