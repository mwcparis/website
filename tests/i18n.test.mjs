import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { test } from 'node:test';
import { parse } from 'yaml';

const slugs = ['', 'agenda/', 'code-of-conduct/', 'conference/', 'contact/', 'previous-editions/', 'privacy/', 'terms/', 'speakers/', 'sponsors/', 'editions/mwcp-2025/', 'editions/mwcp-2025/agenda/'];
const readPage = (route) => readFile(new URL(`../dist/${route}index.html`, import.meta.url), 'utf8');
const parseFrontmatter = (markdown) => {
  const match = markdown.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
  assert.ok(match, 'Expected YAML frontmatter');
  return parse(match[1]);
};

test('each French and English page links to its matching translation', async () => {
  for (const slug of slugs) {
    for (const [locale, prefix, other, otherPrefix] of [
      ['fr-FR', '', 'en', 'en/'],
      ['en', 'en/', 'fr', ''],
    ]) {
      const html = await readPage(`${prefix}${slug}`);
      const switchLink = html.match(/<a class="language-switch"[^>]*>/)?.[0];
      assert.match(html, new RegExp(`<html lang="${locale}">`));
      assert.ok(switchLink, `Missing language switch on ${prefix}${slug}`);
      assert.ok(switchLink.includes(`href="/website/${otherPrefix}${slug}"`));
      assert.ok(switchLink.includes(`hreflang="${other}"`));
      assert.ok(html.includes(`hreflang="${other}" href="https://mwcparis.github.io/website/${otherPrefix}${slug}"`));
    }
  }
});

test('footer links to localized legal pages and placeholders are clearly identified', async () => {
  for (const [prefix, privacy, terms, conduct, placeholder] of [
    ['', 'Confidentialité', 'Conditions d’utilisation', 'Code de conduite', 'Contenu à compléter.'],
    ['en/', 'Privacy', 'Terms of use', 'Code of Conduct', 'Content to be added.'],
  ]) {
    const home = await readPage(prefix);
    const footer = home.match(/<footer class="site-footer">[\s\S]*?<\/footer>/)?.[0];
    assert.ok(footer);
    for (const [slug, label] of [['privacy/', privacy], ['terms/', terms], ['code-of-conduct/', conduct]]) {
      assert.ok(footer.includes(`href="/website/${prefix}${slug}">${label}</a>`));
      const page = await readPage(`${prefix}${slug}`);
      assert.ok(page.includes(`<h1>${label}</h1>`));
      if (slug !== 'code-of-conduct/') assert.ok(page.includes(placeholder));
    }
  }
});

test('navigation marks the current page in both languages', async () => {
  for (const prefix of ['', 'en/']) {
    for (const route of ['agenda/', 'contact/', 'previous-editions/', 'editions/mwcp-2025/']) {
      const html = await readPage(`${prefix}${route}`);
      const header = html.match(/<header class="site-header"[^>]*>[\s\S]*?<\/header>/)?.[0];
      assert.ok(header);
      assert.ok(header.includes(`href="/website/${prefix}${route}" aria-current="page"`), `${prefix}${route}`);
    }
    const agenda = await readPage(`${prefix}editions/mwcp-2025/agenda/`);
    const header = agenda.match(/<header class="site-header"[^>]*>[\s\S]*?<\/header>/)?.[0];
    assert.ok(header?.includes('nav-section-active'));
    assert.ok(!header.includes('aria-current="page"'));
  }
});

test('pages expose localized back-to-top links targeting the document start, with a no-script fallback', async () => {
  for (const [prefix, label] of [['', 'Haut de page'], ['en/', 'Back to top']]) {
    for (const slug of slugs) {
      const html = await readPage(`${prefix}${slug}`);
      assert.match(html, /<body id="top" tabindex="-1">/);
      assert.equal((html.match(/\bid="top"/g) ?? []).length, 1);
      assert.match(html, /href="#top"[^>]*data-back-to-top hidden/);
      assert.ok(html.includes(label));
      assert.match(html, /<noscript><a class="back-to-top" href="#top"/);
      const railIndex = html.indexOf('<div class="back-to-top-rail"');
      assert.ok(railIndex > html.indexOf('</main>'));
      assert.ok(railIndex < html.indexOf('<footer class="site-footer">'));
    }
  }
});

test('editorial pages use the header brand to return home without a redundant title-area link', async () => {
  for (const prefix of ['', 'en/']) {
    for (const slug of slugs.filter((slug) => slug && !slug.startsWith('editions/'))) {
      const html = await readPage(`${prefix}${slug}`);
      assert.ok(html.includes(`<a class="brand" href="/website/${prefix}"`));
      assert.doesNotMatch(html, /class="(?:edition-)?back-link"/);
    }
  }
});

test('homepages show content in the selected language', async () => {
  const french = await readPage('');
  const english = await readPage('en/');
  assert.ok(french.includes('Intelligence artificielle'));
  assert.ok(!french.includes('Artificial intelligence'));
  assert.ok(english.includes('Artificial intelligence'));
  assert.ok(!english.includes('Intelligence artificielle'));
  assert.ok(!french.includes('Intervenant·e à annoncer'));
  assert.ok(!english.includes('Speaker to be announced'));
  assert.ok(!french.includes('Alexis Conia'));
  assert.ok(!english.includes('Alexis Conia'));
});

test('homepage topic cards show local decorative illustrations in both languages', async () => {
  for (const prefix of ['', 'en/']) {
    const html = await readPage(prefix);
    const section = html.match(/<section class="section topics-section">[\s\S]*?<\/section>/)?.[0];
    assert.ok(section);
    const cards = [...section.matchAll(/<article class="topic-card">[\s\S]*?<\/article>/g)];
    assert.equal(cards.length, 4);
    for (const [index, artwork] of ['cloud', 'ai', 'security', 'platform'].entries()) {
      const card = cards[index][0];
      assert.match(card, new RegExp(`<img class="topic-image" src="/website/images/topics/${artwork}\\.svg" alt=""`));
      assert.match(card, /<h3>[^<]+<\/h3><p>[^<]+<\/p>/);
      await readFile(new URL(`../dist/images/topics/${artwork}.svg`, import.meta.url));
    }
  }
});

test('homepage curates 2025 speakers and shows 2026 Gold partners separately from the organizer', async () => {
  let sharedFeaturedSpeakerIds;
  for (const [prefix, speakersLabel, photosLabel, partnersLabel] of [
    ['', 'Des points de vue à partager.', 'Photos : Sessionize', 'Partenaires Gold de l’édition 2026'],
    ['en/', 'Perspectives worth sharing.', 'Photos: Sessionize', 'Gold partners of the 2026 edition'],
  ]) {
    const localeDirectory = prefix ? 'en/' : '';
    const homepageMarkdown = await readFile(new URL(`../src/content/pages/${localeDirectory}home.md`, import.meta.url), 'utf8');
    const featuredSpeakerIds = parseFrontmatter(homepageMarkdown).featuredSpeakerIds;
    assert.ok(Array.isArray(featuredSpeakerIds) && featuredSpeakerIds.length > 0 && featuredSpeakerIds.length <= 10);
    if (sharedFeaturedSpeakerIds) assert.deepEqual(featuredSpeakerIds, sharedFeaturedSpeakerIds);
    else sharedFeaturedSpeakerIds = featuredSpeakerIds;

    const html = await readPage(prefix);
    const speakers = html.match(/<section class="section compact-section speakers-section">[\s\S]*?<\/section>/)?.[0];
    const partners = html.match(/<section class="section compact-section sponsor-section">[\s\S]*?<\/section>/)?.[0];
    assert.ok(speakers?.includes(speakersLabel) && speakers.includes(photosLabel));
    assert.ok(partners?.includes(partnersLabel));
    assert.ok(speakers.includes(`href="/website/${prefix}speakers/"`));
    assert.ok(partners.includes(`href="/website/${prefix}sponsors/"`));
    const speakerCards = [...speakers.matchAll(/<li class="home-speaker-slide">[\s\S]*?<\/li>/g)].map(([card]) => card);
    assert.equal(speakerCards.length, featuredSpeakerIds.length);
    if (featuredSpeakerIds.length < 4) assert.ok(speakers.includes('home-speakers--compact'));
    for (const [index, speakerId] of featuredSpeakerIds.entries()) {
      const speakerMarkdown = await readFile(new URL(`../src/content/speakers/${localeDirectory}${speakerId}.md`, import.meta.url), 'utf8');
      const speaker = parseFrontmatter(speakerMarkdown);
      assert.ok(speakerCards[index].includes(speaker.name));
      assert.ok(!/<a\b/.test(speakerCards[index]));
      if (speaker.profileImage) {
        assert.ok(speakerCards[index].includes(`src="${speaker.profileImage}"`));
      }
      assert.ok(
        /<img src="[^"]+" alt=""/.test(speakerCards[index])
          || speakerCards[index].includes('<span class="home-speaker-avatar'),
      );
    }
    assert.ok(speakers.includes('data-speaker-previous') && speakers.includes('data-speaker-next'));
    assert.ok(speakers.includes(prefix ? 'aria-label="Previous speaker"' : 'aria-label="Intervenant·e précédent·e"'));
    const list = partners.match(/<ul class="home-partners">[\s\S]*?<\/ul>/)?.[0];
    assert.ok(list);
    for (const name of ['Orange Business', 'Expertime', 'PowerSyncPro', 'Uni5 Technologies']) {
      assert.ok(list.includes(name));
    }
    assert.ok(list.includes('src="/website/images/sponsors/orange-business.svg"'));
    await readFile(new URL('../dist/images/sponsors/orange-business.svg', import.meta.url));
    assert.equal((list.match(/class="home-partner"/g) ?? []).length, 4);
    assert.ok(!list.includes('Epitech') && !list.includes('AvePoint'));
    assert.ok(!list.includes('aMP Community'));
    assert.match(partners, /class="home-organizer"[^>]*>[\s\S]*?href="https:\/\/ampcommunity\.org\/"[^>]*>aMP Community/);
  }
});

test('homepages link to photo and video galleries without embedding third-party media', async () => {
  for (const [prefix, photoLabel, videoLabel] of [
    ['', 'Voir les photos sur Facebook', 'Voir les vidéos sur YouTube'],
    ['en/', 'View photos on Facebook', 'View videos on YouTube'],
  ]) {
    const html = await readPage(prefix);
    const section = html.match(/<section class="section memories-section">[\s\S]*?<\/section>/)?.[0];
    assert.ok(section?.includes(photoLabel) && section.includes(videoLabel));
    assert.ok(section.includes('href="https://www.facebook.com/modernworkplaceconferenceparis/photos"'));
    assert.ok(section.includes('href="https://www.youtube.com/channel/UCD8a5YSZzseev69ZIh1bRGg/videos"'));
    const cards = [...section.matchAll(/<article class="memories-card">[\s\S]*?<\/article>/g)].map(([card]) => card);
    assert.equal(cards.length, 2);
    assert.ok(cards[0].includes('mwcp-2018-audience'));
    assert.ok(cards[1].includes('community-stage'));
    assert.equal((section.match(/<img\b[^>]*\balt(?:=""|(?=\s|>))/g) ?? []).length, 2);
    assert.ok(!section.includes('<iframe') && !section.includes('<script'));
  }
});

test('homepages show the provided historical images and localized 2026 information', async () => {
  for (const [prefix, description, photoAlt, plenaryCaption, agenda, speakers] of [
    ['', '23 et 24 juin 2026', 'La communauté réunie à MWCP 2018', 'Plénière MWCP 2021 · capture d’écran YouTube', 'Voir l’agenda 2026', 'Voir les intervenant·es 2026'],
    ['en/', '23 and 24 June 2026', 'The community together at MWCP 2018', 'MWCP 2021 plenary · YouTube screenshot', 'View the 2026 agenda', 'View the 2026 speakers'],
  ]) {
    const html = await readPage(prefix);
    assert.ok(html.includes('id="edition-2026"'));
    const hero = html.match(/<section class="hero">[\s\S]*?<\/section>/)?.[0];
    assert.ok(hero?.includes('class="hero-art" aria-hidden="true"'));
    assert.ok(hero.includes('class="art-orbit orbit-one"'));
    assert.ok(!hero.includes('mwcp-2018'));
    assert.ok(html.indexOf('mwcp-2018') > html.indexOf('id="community"'));
    assert.ok(html.includes(description));
    assert.ok(html.includes(photoAlt));
    const historyPhotos = [...html.matchAll(/<figure class="home-history-photo">[\s\S]*?<\/figure>/g)].map(([figure]) => figure);
    assert.equal(historyPhotos.length, 2);
    assert.ok(historyPhotos[0].includes('mwcp-2021-plenary') && historyPhotos[0].includes(plenaryCaption));
    assert.ok(historyPhotos[1].includes('mwcp-2018'));
    const memories = html.match(/<section class="section memories-section">[\s\S]*?<\/section>/)?.[0];
    assert.ok(memories?.includes('community-stage'));
    assert.ok(html.includes(agenda));
    assert.ok(html.includes(speakers));
    assert.ok(html.includes(`href="/website/${prefix}agenda/"`));
    assert.ok(html.includes(`href="/website/${prefix}speakers/"`));
    const images = [...html.matchAll(/<img\b[^>]*src="(\/website\/_astro\/[^"]+\.webp)"[^>]*>/g)];
    assert.equal(images.length, 5);
    for (const [, src] of images) {
      await readFile(new URL(`../dist/${src.slice('/website/'.length)}`, import.meta.url));
    }
    await assert.rejects(readPage(`${prefix}home/`), { code: 'ENOENT' });
  }
});

test('edition index is concise and 2025 details and sessions have dedicated pages', async () => {
  for (const prefix of ['', 'en/']) {
    const index = await readPage(`${prefix}previous-editions/`);
    const edition = await readPage(`${prefix}editions/mwcp-2025/`);
    const agenda = await readPage(`${prefix}editions/mwcp-2025/agenda/`);
    assert.ok(index.includes(`href="/website/${prefix}editions/mwcp-2025/"`));
    assert.ok(index.includes('id="mwcp-2025"'));
    assert.ok(index.includes(prefix ? 'Explore documented editions and their archived information.' : 'Retrouvez les éditions documentées et accédez à leurs informations archivées.'));
    assert.ok(index.includes('EPITECH, 24 Rue Pasteur'));
    assert.ok(!index.includes('agenda-session-card'));
    assert.ok(!index.includes('Alexis Conia'));
    assert.ok(edition.includes('EPITECH, 24 Rue Pasteur'));
    assert.ok(edition.includes('Chloé Moreau'));
    assert.ok(edition.includes('id="speakers"'));
    assert.ok(edition.includes('src="https://sessionize.com/api/v2/mdbg56ai/view/Speakers"'));
    assert.ok(edition.includes('href="https://mwcp25.sessionize.com/speakers"'));
    assert.ok(edition.includes(prefix ? '2025 speakers on Sessionize' : 'Intervenant·es 2025 sur Sessionize'));
    assert.ok(!edition.includes(prefix ? 'photos and profiles' : 'photos et profils'));
    assert.ok(!edition.includes(prefix ? 'Archived profiles' : 'Profils archivés'));
    assert.ok(edition.includes('id="sponsors"'));
    assert.ok(edition.includes(`href="/website/${prefix}editions/mwcp-2025/agenda/"`));
    assert.ok(edition.includes('https://www.eventbrite.fr/e/billets-modern-workplace-conference-paris-2025-hybride-1232220387349'));
    assert.equal((edition.match(/class="edition-surface-card organizer-card"/g) ?? []).length, 12);
    assert.ok(!edition.includes('class="edition-surface-card profile-card"'));
    assert.ok(!edition.includes(prefix ? 'No verified sponsors are listed' : 'Aucun partenaire vérifié'));
    assert.equal((agenda.match(/class="edition-surface-card agenda-session-card"/g) ?? []).length, 65);
    assert.ok(agenda.includes('09:00'));
    assert.ok(agenda.includes('09:50'));
    assert.ok(agenda.includes('https://mwcp25.sessionize.com/schedule'));
    assert.ok(agenda.includes('id="agenda-day-2025-06-10"'));
    assert.ok(agenda.includes('id="agenda-day-2025-06-11"'));
    assert.ok(agenda.includes(prefix ? 'Starts at' : 'Début à'));
    assert.ok(agenda.includes('class="agenda-time-group"'));
    assert.ok(agenda.includes(prefix ? 'Room:' : 'Salle:'));
  }
});

test('agenda header cards link back to the corresponding localized edition overview', async () => {
  for (const prefix of ['', 'en/']) {
    for (const entityId of ['mwcp-2025', 'mwcp-2026']) {
      const html = await readPage(`${prefix}editions/${entityId}/agenda/`);
      const header = html.match(/<header class="edition-hero agenda-heading"[^>]*>[\s\S]*?<\/header>/)?.[0];
      assert.ok(header?.includes(`class="agenda-edition-link" href="/website/${prefix}editions/${entityId}/"`));
    }
  }
});

test('each real localized edition has index, overview and agenda routes', async () => {
  const root = new URL('../src/content/editions/', import.meta.url);
  for (const directory of ['', 'en/']) {
    for (const filename of await readdir(new URL(directory || './', root))) {
      if (!filename.endsWith('.md')) continue;
      const source = await readFile(new URL(`${directory}${filename}`, root), 'utf8');
      const data = parse(source.split('---')[1]);
      if (data.placeholder) continue;
      const prefix = data.locale === 'fr' ? '' : `${data.locale}/`;
      const index = await readPage(`${prefix}previous-editions/`);
      assert.ok(index.includes(`href="/website/${prefix}editions/${data.entityId}/"`));
      await readPage(`${prefix}editions/${data.entityId}/`);
      await readPage(`${prefix}editions/${data.entityId}/agenda/`);
    }
  }
});

test('organizer cards show available portraits without requiring one', async () => {
  for (const prefix of ['', 'en/']) {
    const organizerDir = new URL(`../src/content/organizers/${prefix}`, import.meta.url);
    const edition = await readPage(`${prefix}editions/mwcp-2025/`);
    const cards = [...edition.matchAll(/<li class="edition-surface-card organizer-card"[^>]*>[\s\S]*?<\/li>/g)].map(([card]) => card);
    for (const filename of await readdir(organizerDir)) {
      if (!filename.endsWith('.md')) continue;
      const organizer = parse((await readFile(new URL(filename, organizerDir), 'utf8')).split('---')[1]);
      const card = cards.find((item) => item.includes(organizer.displayName));
      assert.ok(card);
      if (organizer.profileImage) {
        assert.ok(card.includes(`src="${organizer.profileImage}"`));
        assert.match(card, /<img\b[^>]*alt=""/);
      } else {
        assert.ok(!card.includes('<img'));
      }
    }
    assert.ok(cards.some((card) => card.includes('<img')));
    assert.ok(cards.some((card) => !card.includes('<img')));
  }
});

test('agenda and speaker landing pages link to Sessionize 2026 and the 2025 archive', async () => {
  for (const prefix of ['', 'en/']) {
    const agenda = await readPage(`${prefix}agenda/`);
    const speakers = await readPage(`${prefix}speakers/`);
    assert.ok(agenda.includes('../editions/mwcp-2025/agenda/'));
    assert.ok(speakers.includes('../editions/mwcp-2025/#speakers'));
    assert.ok(agenda.includes('href="https://mwcp-2026.sessionize.com/schedule/day/20260623"'));
    assert.equal((speakers.match(/href="https:\/\/mwcp-2026\.sessionize\.com\/speakers"/g) ?? []).length, 1);
    assert.ok(speakers.includes(prefix ? 'View speakers from the 2025 edition' : 'Voir les intervenant·es de l’édition 2025'));
    assert.ok(agenda.includes('src="https://sessionize.com/api/v2/5sz2xx1y/view/GridSmart"'));
    assert.ok(speakers.includes('src="https://sessionize.com/api/v2/5sz2xx1y/view/SpeakerWall"'));
    for (const html of [agenda, speakers]) {
      assert.ok(html.includes('data-sessionize-status'));
      assert.ok(html.includes('<noscript>'));
    }
  }
});

test('contact pages retain their email and community links in both languages', async () => {
  for (const prefix of ['', 'en/']) {
    const contact = await readPage(`${prefix}contact/`);
    assert.ok(contact.includes('href="mailto:mwcparis@outlook.com"'));
    assert.ok(contact.includes('href="https://github.com/mwcparis"'));
    assert.ok(contact.includes('href="https://www.linkedin.com/company/18626261/"'));
    assert.equal((contact.match(/<h2\b/g) ?? []).length, 2);
  }
});

test('association is identified separately from edition sponsors', async () => {
  for (const [prefix, footerLabel, intro] of [
    ['', 'Organisé par', 'Retrouvez les partenaires présentés pour la dernière édition documentée.'],
    ['en/', 'Organized by', 'Explore the partners featured for the latest documented edition.'],
  ]) {
    const page = await readPage(`${prefix}sponsors/`);
    const footer = page.match(/<footer class="site-footer">[\s\S]*?<\/footer>/)?.[0];
    assert.ok(footer?.includes(`${footerLabel} <a href="https://ampcommunity.org/">aMP Community</a>`));
    const main = page.match(/<main id="main">[\s\S]*?<\/main>/)?.[0];
    assert.ok(main?.includes('<a href="https://ampcommunity.org/">aMP Community</a>'));
    assert.ok(main.indexOf('aMP Community') < main.indexOf(intro));
    assert.ok(!main.match(/<ul class="sponsor-list"[^>]*>[\s\S]*?<\/ul>/)?.[0].includes('aMP Community'));
  }
});

test('conduct pages identify the provided policy as specific to 2024', async () => {
  const french = await readPage('code-of-conduct/');
  const english = await readPage('en/code-of-conduct/');
  assert.ok(french.includes('conférence MWCP 2024'));
  assert.ok(french.includes('Son application aux autres éditions reste à confirmer'));
  assert.ok(english.includes('MWCP 2024 conference'));
  assert.ok(english.includes('Its applicability to other editions remains to be confirmed'));
  assert.ok(french.includes('href="mailto:mwcparis@outlook.com"'));
  assert.ok(english.includes('href="mailto:mwcparis@outlook.com"'));
});

test('2025 sponsor cards remain grouped by edition tier on the archive page in both languages', async () => {
  for (const [prefix, organizerTier] of [['', 'Partenaire organisateur'], ['en/', 'Organizing partner']]) {
    const html = await readPage(`${prefix}editions/mwcp-2025/`);
    const start = html.indexOf('id="sponsors"');
    assert.ok(start >= 0);
    const groups = [...html.slice(start).matchAll(/<section class="sponsor-tier-group"[^>]*>[\s\S]*?<\/section>/g)].map(([group]) => group);
    assert.equal(groups.length, 2);
    assert.ok(groups[0].includes('data-tier="Organizing partner"'));
    assert.ok(groups[1].includes('data-tier="Platinum"'));
    assert.match(groups[0], new RegExp(`<h3 class="sponsor-tier-heading"[^>]*>${organizerTier}</h3>`));
    assert.match(groups[1], /<h3 class="sponsor-tier-heading"[^>]*>Platinum<\/h3>/);
    assert.ok(groups[0].includes('Epitech'));
    assert.ok(!groups[0].includes('Martello') && !groups[0].includes('AvePoint'));
    assert.ok(groups[1].includes('Martello') && groups[1].includes('AvePoint'));
    const cards = groups.flatMap((group) => [...group.matchAll(/<li class="edition-surface-card sponsor-detail-card"[^>]*>[\s\S]*?<\/li>/g)].map(([card]) => card));
    assert.equal(cards.length, 3);
    for (const id of ['epitech', 'martello', 'avepoint']) {
      const source = await readFile(new URL(`../src/content/sponsors/${prefix}${id}.md`, import.meta.url), 'utf8');
      const sponsor = parse(source.split('---')[1]);
      const card = cards.find((item) => item.includes(sponsor.name));
      assert.ok(card?.includes(`src="/website${sponsor.logo}"`));
      assert.match(card, /<img\b[^>]*alt=""/);
      await readFile(new URL(`../dist/${sponsor.logo.slice(1)}`, import.meta.url));
    }
    const index = await readPage(`${prefix}sponsors/`);
    assert.ok(index.includes(`href="/website/${prefix}editions/mwcp-2026/#sponsors`));
    assert.ok(!index.includes('id="sponsors-mwcp-2025"'));
  }
});

test('2026 sponsor tiers and Sessionize links appear on localized edition pages', async () => {
  for (const prefix of ['', 'en/']) {
    const page = await readPage(`${prefix}sponsors/`);
    const start = page.indexOf('id="sponsors-mwcp-2026"');
    assert.ok(start >= 0);
    assert.ok(!page.includes('id="sponsors-mwcp-2025"'));
    const section = page.slice(start);
    const groups = [...section.matchAll(/<section class="sponsor-tier-group"[^>]*>[\s\S]*?<\/section>/g)].map(([group]) => group);
    assert.equal(groups.length, 3);
    for (const [index, tier, names] of [
      [0, 'Gold', ['Orange Business', 'Expertime', 'PowerSyncPro', 'Uni5 Technologies']],
      [1, 'Silver', ['AvePoint', 'Luware']],
      [2, 'Bronze', ['CoreView', 'Abalon', 'Magellan']],
    ]) {
      assert.match(groups[index], new RegExp(`<h4 class="sponsor-tier-heading"[^>]*>${tier}</h4>`));
      assert.ok(groups[index].includes(`data-tier="${tier}"`));
      for (const name of names) assert.ok(groups[index].includes(name), `${tier}: ${name}`);
    }
    const cards = groups.flatMap((group) => [...group.matchAll(/<li class="edition-surface-card sponsor-detail-card"[^>]*>[\s\S]*?<\/li>/g)].map(([card]) => card));
    for (const id of ['orange-business', 'expertime', 'powersyncpro', 'uni5-technologies', 'avepoint', 'luware', 'coreview', 'abalon', 'magellan']) {
      const source = await readFile(new URL(`../src/content/sponsors/${prefix}${id}.md`, import.meta.url), 'utf8');
      const sponsor = parse(source.split('---')[1]);
      const card = cards.find((item) => item.includes(sponsor.name));
      assert.ok(card, sponsor.name);
      if (sponsor.logo) {
        assert.ok(card.includes(`src="/website${sponsor.logo}"`));
        assert.match(card, /<img\b[^>]*alt=""/);
        await readFile(new URL(`../dist/${sponsor.logo.slice(1)}`, import.meta.url));
      }
    }
    const edition = await readPage(`${prefix}editions/mwcp-2026/`);
    assert.ok(edition.includes(`href="/website/${prefix}speakers/"`));
    const agenda = await readPage(`${prefix}editions/mwcp-2026/agenda/`);
    assert.ok(agenda.includes(`href="/website/${prefix}agenda/"`));
  }
});
