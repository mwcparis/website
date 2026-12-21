import assert from 'node:assert/strict';
import { test } from 'node:test';
import { initEditionNavigation } from '../src/lib/edition-navigation.ts';

const setup = (hash = '') => {
  const links = ['#speakers', '#sponsors'].map((hash) => Object.assign(new EventTarget(), {
    hash,
    attributes: new Map(),
    setAttribute(name, value) { this.attributes.set(name, value); },
    removeAttribute(name) { this.attributes.delete(name); },
    left: 20,
    getBoundingClientRect() { return { left: this.left - nav.scrollLeft, right: this.left + 100 - nav.scrollLeft }; },
  }));
  const nav = {
    querySelectorAll: () => links,
    scrollLeft: 0,
    getBoundingClientRect: () => ({ left: 0, right: 300 }),
  };
  const view = new EventTarget();
  view.location = { hash };
  view.getComputedStyle = () => ({ paddingInlineStart: '8px' });
  initEditionNavigation(nav, view);
  return {
    nav, links,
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

test('clipped section selections and focused links are revealed within the horizontal scroller', () => {
  const menu = setup();
  menu.links[1].left = 280;
  menu.navigate('#sponsors');
  assert.ok(menu.nav.scrollLeft > 0);
  const selectedOffset = menu.nav.scrollLeft;
  menu.navigate('#sponsors');
  assert.equal(menu.nav.scrollLeft, selectedOffset);
  menu.nav.scrollLeft = 0;
  menu.links[1].dispatchEvent(new Event('focus'));
  assert.equal(menu.nav.scrollLeft, selectedOffset);
});
