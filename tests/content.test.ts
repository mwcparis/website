import assert from 'node:assert/strict';
import { test } from 'node:test';
import { validateContentRelationships } from '../src/content/relationships.ts';
import {
  eventSchema,
  organizerSchema,
  sessionSchema,
  speakerSchema,
  sponsorSchema,
} from '../src/content/schemas.ts';

const event = (locale = 'fr') => ({
  locale,
  entityId: 'mwcp-2026',
  title: locale === 'fr' ? 'MWCP 2026' : 'MWCP 2026',
  description: locale === 'fr' ? 'Conférence' : 'Conference',
  year: 2026,
  startDate: '2026-06-23',
  endDate: '2026-06-24',
  venue: { name: 'Microsoft France', locality: 'Issy-les-Moulineaux', country: 'France' },
  registrationUrl: 'https://example.org/register',
  registrationProvider: 'Example',
  status: 'completed',
  sponsors: [{ sponsorId: 'example-sponsor', tier: 'Gold' }],
  organizers: [{ organizerId: 'example-organizer', role: 'Organizer' }],
});

const speaker = (locale = 'fr') => ({
  locale,
  entityId: 'ada-lovelace',
  name: 'Ada Lovelace',
  role: 'Engineer',
  organization: 'Example',
  biography: locale === 'fr' ? 'Biographie française.' : 'English biography.',
  links: [{ label: 'Profile', url: 'https://example.org/ada' }],
});

const sponsor = (locale = 'fr') => ({
  locale,
  entityId: 'example-sponsor',
  name: 'Example Sponsor',
  description: locale === 'fr' ? 'Description française.' : 'English description.',
  websiteUrl: 'https://example.org',
});

const organizer = (locale = 'fr') => ({
  locale,
  entityId: 'example-organizer',
  displayName: 'Example Organizer',
  biography: locale === 'fr' ? 'Biographie française.' : 'English biography.',
});

const session = (locale = 'fr') => ({
  locale,
  entityId: 'opening-keynote',
  eventId: 'mwcp-2026',
  title: locale === 'fr' ? 'Ouverture' : 'Opening',
  description: locale === 'fr' ? 'Description française.' : 'English description.',
  speakerIds: ['ada-lovelace'],
  startTime: '2026-06-23T09:30:00+02:00',
  endTime: '2026-06-23T10:00:00+02:00',
  room: 'Main room',
  format: 'Keynote',
});

const validContent = () => ({
  editions: [event()],
  sessions: [session()],
  speakers: [speaker()],
  sponsors: [sponsor()],
  organizers: [organizer()],
});

test('accepts complete records and valid cross-collection references', () => {
  assert.doesNotThrow(() => validateContentRelationships(validContent()));
});

test('rejects missing required fields', () => {
  const invalid = { ...event(), title: '' };
  assert.equal(eventSchema.safeParse(invalid).success, false);
  assert.equal(sessionSchema.safeParse({ ...session(), eventId: undefined }).success, false);
  assert.equal(speakerSchema.safeParse({ ...speaker(), biography: undefined }).success, false);
  assert.equal(sponsorSchema.safeParse({ ...sponsor(), description: undefined }).success, false);
  assert.equal(organizerSchema.safeParse({ ...organizer(), biography: undefined }).success, false);
});

test('rejects invalid event and session date ranges', () => {
  assert.equal(eventSchema.safeParse({ ...event(), startDate: '2026-02-30' }).success, false);
  assert.equal(eventSchema.safeParse({ ...event(), endDate: '2026-06-22' }).success, false);
  assert.equal(sessionSchema.safeParse({ ...session(), endTime: '2026-06-23T09:30:00+02:00' }).success, false);
  assert.equal(sessionSchema.safeParse({ ...session(), startTime: '2026-06-23T09:30:00' }).success, false);
});

test('rejects invalid URLs in registration, public links, and sponsor websites', () => {
  assert.equal(eventSchema.safeParse({ ...event(), registrationUrl: 'javascript:alert(1)' }).success, false);
  assert.equal(speakerSchema.safeParse({ ...speaker(), links: [{ label: 'Profile', url: '/profile' }] }).success, false);
  assert.equal(sponsorSchema.safeParse({ ...sponsor(), websiteUrl: 'not-a-url' }).success, false);
});

test('requires supported locales and event-specific sponsor and organizer details', () => {
  assert.equal(eventSchema.safeParse({ ...event(), locale: 'de' }).success, false);
  assert.equal(eventSchema.safeParse({ ...event(), sponsors: [{ sponsorId: 'example-sponsor', tier: '' }] }).success, false);
  assert.equal(eventSchema.safeParse({ ...event(), organizers: [{ organizerId: 'example-organizer', role: '' }] }).success, false);
  assert.equal(sessionSchema.safeParse({ ...session(), speakerIds: ['ada-lovelace', 'ada-lovelace'] }).success, false);
  assert.equal(sponsorSchema.safeParse({ ...sponsor(), tier: 'Gold' }).success, false);
});

test('rejects broken references and duplicate identifiers', () => {
  const broken = validContent();
  broken.sessions = [session(), { ...session(), entityId: 'another-session', speakerIds: ['missing-speaker'] }];
  assert.throws(() => validateContentRelationships(broken), /missing speaker/);

  broken.editions = [{ ...event(), sponsors: [{ sponsorId: 'missing-sponsor', tier: 'Gold' }] }];
  assert.throws(() => validateContentRelationships(broken), /missing sponsor/);

  broken.editions = [{ ...event(), organizers: [{ organizerId: 'missing-organizer', role: 'Organizer' }] }];
  assert.throws(() => validateContentRelationships(broken), /missing organizer/);

  broken.editions = [event()];
  broken.sessions = [{ ...session(), eventId: 'missing-event' }];
  assert.throws(() => validateContentRelationships(broken), /missing event/);

  const duplicate = validContent();
  duplicate.speakers = [speaker(), speaker()];
  assert.throws(() => validateContentRelationships(duplicate), /more than one fr record/);
});

test('validates bilingual entity pairs without duplicating stable identities', () => {
  const bilingual = validContent();
  bilingual.editions = [event(), event('en')];
  bilingual.sessions = [session(), session('en')];
  bilingual.speakers = [speaker(), speaker('en')];
  bilingual.sponsors = [sponsor(), sponsor('en')];
  bilingual.organizers = [organizer(), organizer('en')];
  assert.doesNotThrow(() => validateContentRelationships(bilingual));

  bilingual.editions[1] = { ...event('en'), year: 2025 };
  assert.throws(() => validateContentRelationships(bilingual), /inconsistent shared fields across locales/);
});

test('allows one sponsor to have a different tier for each event', () => {
  const content = validContent();
  content.editions.push({
    ...event(),
    entityId: 'mwcp-2025',
    year: 2025,
    startDate: '2025-06-10',
    endDate: '2025-06-10',
    sponsors: [{ sponsorId: 'example-sponsor', tier: 'Silver' }],
  });
  assert.doesNotThrow(() => validateContentRelationships(content));
});

test('keeps existing placeholder records valid', () => {
  assert.equal(speakerSchema.safeParse({
    locale: 'fr',
    name: 'Intervenant·e à annoncer',
    role: 'Voix de la communauté · Exemple fictif',
    placeholder: true,
  }).success, true);
  assert.equal(sponsorSchema.safeParse({
    locale: 'en',
    name: 'Your organization here',
    tier: 'Community partner',
    placeholder: true,
  }).success, true);
});
