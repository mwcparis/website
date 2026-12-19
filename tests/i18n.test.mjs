import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';

const slugs = ['', 'agenda/', 'code-of-conduct/', 'conference/', 'contact/', 'previous-editions/', 'speakers/', 'sponsors/'];
const readPage = (route) => readFile(new URL(`../dist/${route}index.html`, import.meta.url), 'utf8');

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

test('homepages show content in the selected language', async () => {
  const french = await readPage('');
  const english = await readPage('en/');
  assert.ok(french.includes('Intervenant·e à annoncer'));
  assert.ok(!french.includes('Speaker to be announced'));
  assert.ok(english.includes('Speaker to be announced'));
  assert.ok(!english.includes('Intervenant·e à annoncer'));
  assert.ok(!french.includes('Alexis Conia'));
  assert.ok(!english.includes('Alexis Conia'));
});

test('the 2025 archive renders verified event and session details in both locales', async () => {
  const french = await readPage('previous-editions/');
  const english = await readPage('en/previous-editions/');
  for (const html of [french, english]) {
    assert.ok(html.includes('id="mwcp-2025"'));
    assert.ok(html.includes('EPITECH, 24 Rue Pasteur'));
    assert.ok(html.includes('Le Kremlin-Bicêtre'));
    assert.ok(html.includes('Chloé Moreau'));
    assert.ok(html.includes('Alexis Conia'));
    assert.ok(html.includes('https://www.eventbrite.fr/e/billets-modern-workplace-conference-paris-2025-hybride-1232220387349'));
    assert.ok(html.includes('https://mwcp25.sessionize.com/schedule'));
    assert.equal((html.match(/class="edition-organizer"/g) ?? []).length, 12);
    assert.equal((html.match(/class="edition-speaker-profile"/g) ?? []).length, 84);
    assert.equal((html.match(/class="edition-session"/g) ?? []).length, 65);
    assert.equal((html.match(/class="edition-organizers"/g) ?? []).length, 1);
  }
  assert.ok(french.includes('10 juin 2025'));
  assert.ok(english.includes('10 June 2025'));
  for (const html of [french, english]) {
    assert.ok(html.includes('09:00'));
    assert.ok(html.includes('09:50'));
  }
  assert.ok(french.includes('ÉDITION PASSÉE'));
  assert.ok(english.includes('PAST EDITION'));
  assert.ok(french.includes('Boostez Microsoft 365 Copilot avec des agents personnalisés'));
  assert.ok(english.includes('Microsoft 365 Copilot'));
  assert.ok(french.includes('Programme publié'));
  assert.ok(english.includes('Published programme'));
});

test('agenda pages link to the localized 2025 archive within the GitHub Pages base path', async () => {
  const frenchAgenda = await readPage('agenda/');
  const englishAgenda = await readPage('en/agenda/');
  const frenchHref = frenchAgenda.match(/href="([^"]*previous-editions\/#mwcp-2025)"/)?.[1];
  const englishHref = englishAgenda.match(/href="([^"]*previous-editions\/#mwcp-2025)"/)?.[1];
  assert.ok(frenchHref);
  assert.ok(englishHref);
  assert.equal(new URL(frenchHref, 'https://mwcparis.github.io/website/agenda/').pathname, '/website/previous-editions/');
  assert.equal(new URL(englishHref, 'https://mwcparis.github.io/website/en/agenda/').pathname, '/website/en/previous-editions/');
});

test('speaker pages link to the archived 2025 profiles in both locales', async () => {
  const frenchSpeakers = await readPage('speakers/');
  const englishSpeakers = await readPage('en/speakers/');
  const frenchHref = frenchSpeakers.match(/href="([^"]*previous-editions\/#mwcp-2025)"/)?.[1];
  const englishHref = englishSpeakers.match(/href="([^"]*previous-editions\/#mwcp-2025)"/)?.[1];
  assert.ok(frenchHref);
  assert.ok(englishHref);
  assert.equal(new URL(frenchHref, 'https://mwcparis.github.io/website/speakers/').pathname, '/website/previous-editions/');
  assert.equal(new URL(englishHref, 'https://mwcparis.github.io/website/en/speakers/').pathname, '/website/en/previous-editions/');
  assert.ok(!frenchSpeakers.includes('Les intervenant·es n’ont pas encore été annoncé·es'));
  assert.ok(!englishSpeakers.includes('Speakers have not yet been announced'));
});

test('sponsor pages disclose the unverified 2025 list without inventing partners', async () => {
  const french = await readPage('sponsors/');
  const english = await readPage('en/sponsors/');
  assert.ok(french.includes('La liste des partenaires de l’édition 2025 n’a pas pu être vérifiée'));
  assert.ok(english.includes('The 2025 partner list could not be verified'));
  assert.ok(!french.includes('AvePoint'));
  assert.ok(!english.includes('AvePoint'));
});
