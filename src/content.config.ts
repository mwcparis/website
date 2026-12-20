import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { locales } from './i18n/config';
import {
  editionSchema,
  organizerSchema,
  sessionSchema,
  speakerSchema,
  sponsorSchema,
} from './content/schemas';

const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
  schema: z.object({
    locale: z.enum(locales),
    pageSlug: z.string(),
    title: z.string(),
    description: z.string(),
    featuredSpeakerIds: z.array(z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)).max(10)
      .refine((ids) => new Set(ids).size === ids.length, 'Featured speaker IDs must be unique')
      .optional(),
  }),
});

const speakers = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/speakers' }),
  schema: speakerSchema,
});

const sponsors = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/sponsors' }),
  schema: sponsorSchema,
});

const editions = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/editions' }),
  schema: editionSchema,
});

const sessions = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/sessions' }),
  schema: sessionSchema,
});

const organizers = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/organizers' }),
  schema: organizerSchema,
});

export const collections = { pages, speakers, sponsors, editions, sessions, organizers };
