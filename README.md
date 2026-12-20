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

### Créer ou modifier une session

Pour une édition en cours, modifiez la session dans **Sessionize** : l'agenda
en direct ne lit pas les fichiers Markdown du dépôt. Ne maintenez pas une
seconde copie de ces sessions pendant l'événement.

Pour une édition archivée :

1. Vérifiez que l'édition existe dans [`src/content/editions/`](src/content/editions/)
   et que les intervenant·es existent dans
   [`src/content/speakers/`](src/content/speakers/). Réutilisez leurs `entityId`,
   sans créer de nouvelles identités pour une même personne.
2. Créez ou modifiez un fichier dans
   [`src/content/sessions/`](src/content/sessions/) en suivant le
   [modèle de session](docs/CONTENT-TEMPLATES.md#session).
3. Renseignez `locale`, `entityId`, `eventId`, `title`, `description`,
   `speakerIds`, `startTime` et `endTime`. `eventId` doit correspondre à
   l'`entityId` de l'édition, et les dates-heures doivent inclure un fuseau
   horaire. Conservez la source vérifiée dans `sourceUrl`.
4. Ajoutez la traduction approuvée dans
   [`src/content/sessions/en/`](src/content/sessions/en/) avec `locale: en`
   et les mêmes identifiants, horaires et informations factuelles.
5. Validez et proposez une pull request. L'agenda de l'édition est généré depuis
   ces données ; il n'est pas nécessaire de créer une page Astro par session.

### Archiver une édition

L'archivage est une opération manuelle et relue, pas une synchronisation
automatique avec Sessionize.

1. Confirmez que l'édition est entièrement terminée et récupérez son URL
   officielle Sessionize ainsi que son programme final.
2. Vérifiez les sessions réellement présentées et archivez les profils
   d'intervenant·es, puis les sessions, dans les collections Markdown.
3. Créez ou mettez à jour les fichiers français et anglais de l'édition dans
   [`src/content/editions/`](src/content/editions/) en suivant le
   [modèle d'édition précédente](docs/CONTENT-TEMPLATES.md#previous-edition).
   Utilisez `status: completed` uniquement après vérification.
4. Vérifiez séparément les dates, le lieu, les inscriptions, les partenaires,
   leurs niveaux de partenariat et les rôles de l'équipe d'organisation :
   une URL Sessionize ne suffit pas à confirmer ces informations.
5. Validez les références, les traductions et les droits des images avant
   d'ouvrir une pull request.

Suivez la [procédure complète d'archivage](docs/CONTENT-WORKFLOW.md) pour les
sources, les relations entre collections et les points de relecture.

### Modifier les cartes de l'accueil

La section « Des points de vue à partager. » / « Perspectives worth sharing. »
utilise une sélection manuelle d'intervenant·es, pas une liste automatiquement
importée depuis Sessionize.

1. Ouvrez [`src/content/pages/home.md`](src/content/pages/home.md) et
   [`src/content/pages/en/home.md`](src/content/pages/en/home.md).
2. Ajoutez, retirez ou réordonnez les identifiants dans `featuredSpeakerIds`.
   La liste accepte **10 cartes maximum**, sans doublon ; son ordre détermine
   celui des cartes. Gardez les mêmes identifiants dans le même ordre dans les
   deux langues. Une liste vide (`featuredSpeakerIds: []`) masque les cartes.
3. Utilisez l'`entityId` d'un profil existant dans
   [`src/content/speakers/`](src/content/speakers/), pas simplement son nom.
   Actuellement, chaque profil sélectionné doit exister dans les deux langues
   et être associé à une session de l'édition **2025**.
4. Pour modifier le nom, la biographie ou le portrait, modifiez le profil
   d'intervenant·e et sa version anglaise, pas les fichiers de l'accueil.
   Le champ facultatif `profileImage` indique le chemin local ou l'URL du
   portrait, après vérification des droits ; sans image, la carte affiche
   l'initiale du nom. Ajouter un identifiant ne récupère pas automatiquement
   une photo depuis Sessionize.

Exemple de sélection utilisant des identifiants existants :

```yaml
featuredSpeakerIds:
  - sessionize-5671f156-3a5c-4886-aa52-5d090dc65420
  - sessionize-6c6905aa-6922-4a0c-92f5-cf64772cca48
```

Les flèches apparaissent lorsque les cartes dépassent la largeur disponible.
Les cartes de partenaires Gold de 2026 sont, elles, générées depuis les
relations `sponsors` de l'édition ; elles ne se configurent pas dans
`featuredSpeakerIds`.

### Valider une modification de contenu

Depuis la racine du dépôt, lancez les contrôles pertinents avant la relecture :

```sh
npm run validate:content
npm run test:content
npm run check
npm run test:i18n # inclut la construction et les tests des pages FR/EN
```

Vérifiez aussi visuellement les pages concernées avec `npm run dev`, notamment
l'ordre des cartes, les portraits et le défilement du carrousel sur mobile.
Les contrôles automatiques ne prouvent pas l'exactitude des informations ni
les droits de réutilisation des images. Consultez les
[schémas de contenu](docs/CONTENT-SCHEMAS.md) et les
[consignes de validation des contributions](docs/CONTRIBUTING.md).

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

L'accueil présente les partenaires Gold de 2026 à partir de ces mêmes données
et les intervenant·es sélectionné·es dans `featuredSpeakerIds`, comme expliqué
ci-dessus. Les portraits distants restent dépendants de leur hébergeur.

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
