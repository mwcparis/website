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
});
