import assert from 'node:assert/strict';
import { test } from 'node:test';
import { initBackToTop } from '../src/lib/back-to-top.ts';

test('back-to-top appears after a viewport and keeps keyboard focus until blur', () => {
  const view = new EventTarget();
  view.innerHeight = 800;
  view.scrollY = 0;
  view.document = { activeElement: null };
  const link = new EventTarget();
  link.hidden = true;
  initBackToTop(link, view);
  assert.equal(link.hidden, true);

  view.scrollY = 800;
  view.dispatchEvent(new Event('scroll'));
  assert.equal(link.hidden, false);

  view.document.activeElement = link;
  view.scrollY = 0;
  view.dispatchEvent(new Event('scroll'));
  assert.equal(link.hidden, false);

  view.document.activeElement = null;
  link.dispatchEvent(new Event('blur'));
  assert.equal(link.hidden, true);

  view.scrollY = 600;
  view.innerHeight = 500;
  view.dispatchEvent(new Event('resize'));
  assert.equal(link.hidden, false);
});
