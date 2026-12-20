import assert from 'node:assert/strict';
import { test } from 'node:test';
import { getEditionAgendaPaths, groupSessionsByStart } from '../src/lib/edition-agenda.ts';

const localizedEditions = [
  { data: { locale: 'fr', entityId: 'mwcp-2025' } },
  { data: { locale: 'en', entityId: 'mwcp-2025' } },
  { data: { locale: 'fr', title: 'Édition à annoncer', placeholder: true } },
  { data: { locale: 'en', title: 'Edition to be announced', placeholder: true } },
];

test('agenda paths are generated for real editions in each available locale', () => {
  assert.deepEqual(getEditionAgendaPaths(localizedEditions, 'fr'), [
    { params: { entityId: 'mwcp-2025' }, props: { locale: 'fr' } },
  ]);
  assert.deepEqual(getEditionAgendaPaths(localizedEditions, 'en'), [
    { params: { entityId: 'mwcp-2025' }, props: { locale: 'en' } },
  ]);
});

test('agenda route generation does not depend on session availability', () => {
  const editionWithoutSessions = [{ data: { locale: 'en', entityId: 'mwcp-future' } }];
  assert.deepEqual(getEditionAgendaPaths(editionWithoutSessions, 'en'), [
    { params: { entityId: 'mwcp-future' }, props: { locale: 'en' } },
  ]);
});

test('sessions are grouped by their actual start instant in chronological order', () => {
  const sessions = [
    { data: { startTime: '2025-06-10T10:00:00+02:00', title: 'Later' } },
    { data: { startTime: '2025-06-10T09:00:00+02:00', title: 'First room' } },
    { data: { startTime: '2025-06-10T07:00:00Z', title: 'Second room' } },
  ];
  assert.deepEqual(groupSessionsByStart(sessions).map((group) => group.sessions.map(({ data }) => data.title)), [
    ['First room', 'Second room'],
    ['Later'],
  ]);
  assert.deepEqual(groupSessionsByStart([]), []);
});
