import assert from 'node:assert/strict';
import { test } from 'node:test';
import { initAgendaNavigation } from '../src/lib/agenda-navigation.ts';

const setup = () => {
  const view = new EventTarget();
  view.innerHeight = 900;
  const bounds = [
    { top: 200, bottom: 1800 },
    { top: 1848, bottom: 3500 },
  ];
  const links = bounds.map((_, index) => ({
    hash: `#day-${index + 1}`,
    attributes: new Map(),
    setAttribute(name, value) { this.attributes.set(name, value); },
    removeAttribute(name) { this.attributes.delete(name); },
  }));
  view.document = {
    getElementById: (id) => ({ getBoundingClientRect: () => bounds[Number(id.slice(-1)) - 1] }),
    querySelector: () => ({ getBoundingClientRect: () => ({ bottom: 76 }) }),
  };
  let navBottom = 140;
  const nav = {
    querySelectorAll: () => links,
    getBoundingClientRect: () => ({ bottom: navBottom }),
  };
  initAgendaNavigation(nav, view);
  return {
    view, bounds,
    setNavBottom(value) { navBottom = value; },
    current: () => links.filter((link) => link.attributes.has('aria-current')).map((link) => link.hash),
  };
};

test('agenda highlights the day occupying the most visible space below navigation', () => {
  const agenda = setup();
  assert.deepEqual(agenda.current(), ['#day-1']);
  agenda.bounds[0] = { top: -1400, bottom: 200 };
  agenda.bounds[1] = { top: 248, bottom: 1900 };
  agenda.view.dispatchEvent(new Event('scroll'));
  assert.deepEqual(agenda.current(), ['#day-2']);
  agenda.bounds[0] = { top: -900, bottom: 700 };
  agenda.bounds[1] = { top: 748, bottom: 2400 };
  agenda.view.dispatchEvent(new Event('scroll'));
  assert.deepEqual(agenda.current(), ['#day-1']);
});

test('agenda recomputes visibility after resize and fragment navigation on mobile', () => {
  const agenda = setup();
  agenda.setNavBottom(-100);
  agenda.bounds[0] = { top: -1100, bottom: 350 };
  agenda.bounds[1] = { top: 398, bottom: 2000 };
  agenda.view.innerHeight = 500;
  agenda.view.dispatchEvent(new Event('resize'));
  assert.deepEqual(agenda.current(), ['#day-1']);
  agenda.view.innerHeight = 900;
  agenda.view.dispatchEvent(new Event('hashchange'));
  assert.deepEqual(agenda.current(), ['#day-2']);
});

test('agenda retains the nearest day when the schedule is outside the viewport', () => {
  const agenda = setup();
  agenda.bounds[0] = { top: 1200, bottom: 2800 };
  agenda.bounds[1] = { top: 2848, bottom: 4500 };
  agenda.view.dispatchEvent(new Event('scroll'));
  assert.deepEqual(agenda.current(), ['#day-1']);
  agenda.bounds[0] = { top: -3500, bottom: -1900 };
  agenda.bounds[1] = { top: -1852, bottom: -200 };
  agenda.view.dispatchEvent(new Event('pageshow'));
  assert.deepEqual(agenda.current(), ['#day-2']);
});
