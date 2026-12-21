import assert from 'node:assert/strict';
import { test } from 'node:test';
import { initEditionNavigation } from '../src/lib/edition-navigation.ts';

const setup = (hash = '') => {
  const links = ['#speakers', '#sponsors'].map((hash) => ({
    hash,
    attributes: new Map(),
    setAttribute(name, value) { this.attributes.set(name, value); },
    removeAttribute(name) { this.attributes.delete(name); },
  }));
  const nav = { querySelectorAll: () => links };
  const view = new EventTarget();
  view.location = { hash };
  initEditionNavigation(nav, view);
  return {
    current: () => links.filter((link) => link.attributes.get('aria-current') === 'location').map((link) => link.hash),
    navigate(hash) {
      view.location.hash = hash;
      view.dispatchEvent(new Event('hashchange'));
    },
  };
};

test('edition section deep links initialize the matching current location', () => {
  assert.deepEqual(setup('#speakers').current(), ['#speakers']);
  assert.deepEqual(setup('#sponsors').current(), ['#sponsors']);
});

test('selecting sections and history navigation update the current location exclusively', () => {
  const nav = setup();
  assert.deepEqual(nav.current(), []);
  nav.navigate('#speakers');
  assert.deepEqual(nav.current(), ['#speakers']);
  nav.navigate('#sponsors');
  assert.deepEqual(nav.current(), ['#sponsors']);
  nav.navigate('#speakers');
  assert.deepEqual(nav.current(), ['#speakers']);
});

test('clearing the fragment or visiting an unrelated anchor removes the section highlight', () => {
  const nav = setup('#speakers');
  nav.navigate('');
  assert.deepEqual(nav.current(), []);
  nav.navigate('#sponsors');
  nav.navigate('#top');
  assert.deepEqual(nav.current(), []);
});
