import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { locales } from './i18n/config';

const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
  schema: z.object({
    locale: z.enum(locales),
    pageSlug: z.string(),
    title: z.string(),
    description: z.string(),
  }),
});

const speakers = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/speakers' }),
  schema: z.object({
    locale: z.enum(locales),
    name: z.string(),
    role: z.string(),
    placeholder: z.literal(true),
  }),
});

const sponsors = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/sponsors' }),
  schema: z.object({
    locale: z.enum(locales),
    name: z.string(),
    tier: z.string(),
    placeholder: z.literal(true),
  }),
});

const editions = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/editions' }),
  schema: z.object({
    locale: z.enum(locales),
    title: z.string(),
    description: z.string(),
    placeholder: z.literal(true),
  }),
});

export const collections = { pages, speakers, sponsors, editions };
