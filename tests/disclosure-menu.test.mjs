import assert from 'node:assert/strict';
import { test } from 'node:test';
import { resolveMenuKey } from '../src/lib/disclosure-menu.ts';

test('arrow keys open a closed menu and Escape only closes an open one', () => {
  assert.deepEqual(resolveMenuKey('ArrowDown', 3, -1, false), { type: 'open' });
  assert.deepEqual(resolveMenuKey('ArrowUp', 3, -1, false), { type: 'open' });
  assert.equal(resolveMenuKey('Enter', 3, -1, false), null);
  assert.equal(resolveMenuKey('Escape', 3, -1, false), null);
  assert.deepEqual(resolveMenuKey('Escape', 3, 1, true), { type: 'close' });
});

test('focus moves through items with wrapping and Home/End shortcuts', () => {
  assert.deepEqual(resolveMenuKey('ArrowDown', 3, -1, true), { type: 'focus', index: 0 });
  assert.deepEqual(resolveMenuKey('ArrowDown', 3, 1, true), { type: 'focus', index: 2 });
  assert.deepEqual(resolveMenuKey('ArrowDown', 3, 2, true), { type: 'focus', index: 0 });
  assert.deepEqual(resolveMenuKey('ArrowUp', 3, -1, true), { type: 'focus', index: 2 });
  assert.deepEqual(resolveMenuKey('ArrowUp', 3, 0, true), { type: 'focus', index: 2 });
  assert.deepEqual(resolveMenuKey('ArrowUp', 3, 2, true), { type: 'focus', index: 1 });
  assert.deepEqual(resolveMenuKey('Home', 3, 2, true), { type: 'focus', index: 0 });
  assert.deepEqual(resolveMenuKey('End', 3, 0, true), { type: 'focus', index: 2 });
});

test('unrelated keys and empty menus keep default browser behavior', () => {
  assert.equal(resolveMenuKey('Tab', 3, 0, true), null);
  assert.equal(resolveMenuKey('a', 3, 0, true), null);
  assert.equal(resolveMenuKey('ArrowDown', 0, -1, true), null);
  assert.equal(resolveMenuKey('ArrowDown', 0, -1, false), null);
});
