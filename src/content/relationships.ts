import { z } from 'astro/zod';
import {
  editionSchema,
  eventSchema,
  organizerSchema,
  sessionSchema,
  speakerSchema,
  sponsorSchema,
} from './schemas.ts';

type ValidationSchema<T> = {
  safeParse: (value: unknown) =>
    | { success: true; data: T }
    | { success: false; error: { issues: Array<{ path: PropertyKey[]; message: string }> } };
};

function parseEntries<T>(
  name: string,
  schema: ValidationSchema<T>,
  entries: unknown[],
  errors: string[],
): T[] {
  return entries.flatMap((entry, index) => {
    const result = schema.safeParse(entry);
    if (result.success) return [result.data];
    errors.push(...result.error.issues.map(({ path, message }) =>
      `${name}[${index}]${path.length ? `.${path.join('.')}` : ''}: ${message}`));
    return [];
  });
}

function indexEntities<T extends { entityId: string; locale: string }>(
  name: string,
  entries: T[],
  sharedFields: string[],
  errors: string[],
): Map<string, T> {
  const byId = new Map<string, T>();
  const localesById = new Map<string, Set<string>>();

  for (const entry of entries) {
    const locales = localesById.get(entry.entityId) ?? new Set<string>();
    if (locales.has(entry.locale)) {
      errors.push(`${name} "${entry.entityId}" has more than one ${entry.locale} record`);
    }
    locales.add(entry.locale);
    localesById.set(entry.entityId, locales);

    const first = byId.get(entry.entityId);
    if (first) {
      if (JSON.stringify(first, sharedFields) !== JSON.stringify(entry, sharedFields)) {
        errors.push(`${name} "${entry.entityId}" has inconsistent shared fields across locales`);
      }
    } else {
      byId.set(entry.entityId, entry);
    }
  }

  return byId;
}

export interface ContentCollections {
  editions: unknown[];
  sessions: unknown[];
  speakers: unknown[];
  sponsors: unknown[];
  organizers: unknown[];
}

export function validateContentRelationships(content: ContentCollections): void {
  const errors: string[] = [];
  const editionEntries = parseEntries('editions', editionSchema, content.editions, errors);
  const sessionEntries = parseEntries('sessions', sessionSchema, content.sessions, errors);
  const speakerEntries = parseEntries('speakers', speakerSchema, content.speakers, errors);
  const sponsorEntries = parseEntries('sponsors', sponsorSchema, content.sponsors, errors);
  const organizerEntries = parseEntries('organizers', organizerSchema, content.organizers, errors);

  const events = editionEntries.filter(
    (entry): entry is z.infer<typeof eventSchema> => !('placeholder' in entry),
  );
  const sessions = sessionEntries;
  const speakers = speakerEntries.filter(
    (entry): entry is z.infer<typeof speakerSchema> & { entityId: string } => 'entityId' in entry,
  );
  const sponsors = sponsorEntries.filter(
    (entry): entry is z.infer<typeof sponsorSchema> & { entityId: string } => 'entityId' in entry,
  );
  const organizers = organizerEntries;

  const eventById = indexEntities('event', events, [
    'year', 'startDate', 'endDate', 'venue', 'registrationUrl', 'registrationProvider', 'status', 'sponsors', 'organizers',
  ], errors);
  const sessionById = indexEntities('session', sessions, [
    'eventId', 'speakerIds', 'startTime', 'endTime', 'room', 'format', 'sourceUrl',
  ], errors);
  const speakerById = indexEntities('speaker', speakers, [
    'name', 'role', 'organization', 'profileImage', 'links',
  ], errors);
  const sponsorById = indexEntities('sponsor', sponsors, [
    'name', 'websiteUrl', 'logo', 'links',
  ], errors);
  const organizerById = indexEntities('organizer', organizers, [
    'displayName', 'profileImage', 'links',
  ], errors);

  for (const session of sessionById.values()) {
    if (!eventById.has(session.eventId)) {
      errors.push(`session "${session.entityId}" references missing event "${session.eventId}"`);
    }
    for (const speakerId of session.speakerIds) {
      if (!speakerById.has(speakerId)) {
        errors.push(`session "${session.entityId}" references missing speaker "${speakerId}"`);
      }
    }
  }

  for (const event of eventById.values()) {
    for (const { sponsorId } of event.sponsors) {
      if (!sponsorById.has(sponsorId)) {
        errors.push(`event "${event.entityId}" references missing sponsor "${sponsorId}"`);
      }
    }
    for (const { organizerId } of event.organizers) {
      if (!organizerById.has(organizerId)) {
        errors.push(`event "${event.entityId}" references missing organizer "${organizerId}"`);
      }
    }
  }

  if (errors.length) {
    throw new Error(`Content relationship validation failed:\n- ${errors.join('\n- ')}`);
  }
}
