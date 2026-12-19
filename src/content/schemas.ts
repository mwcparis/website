import { z } from 'astro/zod';
import { locales } from '../i18n/config.ts';

const locale = z.enum(locales);
const nonEmptyString = z.string().trim().min(1);
const stableId = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);

const httpUrl = z.url({ protocol: /^https?$/ });

const imageReference = z.string().trim().min(1).refine((value) => {
  if (value.startsWith('/') && !value.startsWith('//')) return true;
  if (value.startsWith('./')) return true;
  return httpUrl.safeParse(value).success;
}, 'Image must be a local path or an HTTP(S) URL');

const links = z.array(z.object({
  label: nonEmptyString,
  url: httpUrl,
})).optional();

const eventDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/).refine((value) => {
  const date = new Date(`${value}T00:00:00.000Z`);
  return Number.isFinite(date.valueOf()) && date.toISOString().slice(0, 10) === value;
}, 'Date must be a real ISO calendar date (YYYY-MM-DD)');

const zonedDateTime = z.string().regex(
  /^(\d{4})-(\d{2})-(\d{2})T(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:0\d|1\d|2[0-3]):[0-5]\d)$/,
).refine((value) => {
  const [, year, month, day] = value.match(/^(\d{4})-(\d{2})-(\d{2})T/) ?? [];
  if (!year || !month || !day || !Number.isFinite(Date.parse(value))) return false;
  const date = new Date(Date.UTC(Number(year), Number(month) - 1, Number(day)));
  return date.getUTCFullYear() === Number(year)
    && date.getUTCMonth() === Number(month) - 1
    && date.getUTCDate() === Number(day);
}, 'Date-time must be a real ISO date-time with a timezone');

const uniqueIds = (ids: string[]) => new Set(ids).size === ids.length;

const placeholderEditionSchema = z.object({
  locale,
  title: z.string(),
  description: z.string(),
  placeholder: z.literal(true),
});

const eventSponsorSchema = z.object({
  sponsorId: stableId,
  tier: nonEmptyString,
});

const eventOrganizerSchema = z.object({
  organizerId: stableId,
  role: nonEmptyString,
});

export const eventSchema = z.object({
  locale,
  entityId: stableId,
  title: nonEmptyString,
  description: nonEmptyString,
  year: z.number().int().min(1900).max(9999),
  startDate: eventDate,
  endDate: eventDate,
  venue: z.object({
    name: nonEmptyString,
    locality: nonEmptyString,
    region: nonEmptyString.optional(),
    country: nonEmptyString.optional(),
  }),
  registrationUrl: httpUrl.optional(),
  registrationProvider: nonEmptyString.optional(),
  status: z.enum([
    'upcoming',
    'registration-open',
    'registration-closed',
    'sold-out',
    'completed',
    'cancelled',
  ]),
  sponsors: z.array(eventSponsorSchema).default([]).refine(
    (items) => uniqueIds(items.map(({ sponsorId }) => sponsorId)),
    'A sponsor may only be listed once per event',
  ),
  organizers: z.array(eventOrganizerSchema).default([]).refine(
    (items) => uniqueIds(items.map(({ organizerId }) => organizerId)),
    'An organizer may only be listed once per event',
  ),
  seo: z.object({
    title: nonEmptyString.optional(),
    description: nonEmptyString.optional(),
  }).strict().optional(),
}).strict().superRefine((event, context) => {
  if (event.startDate > event.endDate) {
    context.addIssue({ code: 'custom', path: ['endDate'], message: 'End date must be on or after start date' });
  }
});

export const editionSchema = z.union([placeholderEditionSchema, eventSchema]);

const placeholderSpeakerSchema = z.object({
  locale,
  name: z.string(),
  role: z.string(),
  placeholder: z.literal(true),
});

const speakerRecordSchema = z.object({
  locale,
  entityId: stableId,
  name: nonEmptyString,
  role: nonEmptyString,
  organization: nonEmptyString.optional(),
  biography: nonEmptyString,
  profileImage: imageReference.optional(),
  links,
}).strict();

export const speakerSchema = z.union([placeholderSpeakerSchema, speakerRecordSchema]);

const placeholderSponsorSchema = z.object({
  locale,
  name: z.string(),
  tier: z.string(),
  placeholder: z.literal(true),
});

const sponsorRecordSchema = z.object({
  locale,
  entityId: stableId,
  name: nonEmptyString,
  description: nonEmptyString,
  websiteUrl: httpUrl.optional(),
  logo: imageReference.optional(),
  links,
  // Keep the existing sponsor-card prop shape without storing a global tier.
  tier: z.literal('').default(''),
}).strict();

export const sponsorSchema = z.union([placeholderSponsorSchema, sponsorRecordSchema]);

export const organizerSchema = z.object({
  locale,
  entityId: stableId,
  displayName: nonEmptyString,
  biography: nonEmptyString,
  profileImage: imageReference.optional(),
  links,
}).strict();

export const sessionSchema = z.object({
  locale,
  entityId: stableId,
  eventId: stableId,
  title: nonEmptyString,
  description: nonEmptyString,
  speakerIds: z.array(stableId).refine(uniqueIds, 'A speaker may only be listed once per session'),
  startTime: zonedDateTime,
  endTime: zonedDateTime,
  room: nonEmptyString.optional(),
  format: nonEmptyString.optional(),
  sourceUrl: httpUrl.optional(),
  track: nonEmptyString.optional(),
  topic: nonEmptyString.optional(),
}).strict().superRefine((session, context) => {
  if (Date.parse(session.startTime) >= Date.parse(session.endTime)) {
    context.addIssue({ code: 'custom', path: ['endTime'], message: 'Session end time must be after start time' });
  }
});
