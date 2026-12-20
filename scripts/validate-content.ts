import { readdir, readFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { parse } from 'yaml';
import { validateContentRelationships, type ContentCollections } from '../src/content/relationships.ts';

const root = resolve(import.meta.dirname, '..');
const collectionPaths = {
  editions: 'src/content/editions',
  sessions: 'src/content/sessions',
  speakers: 'src/content/speakers',
  sponsors: 'src/content/sponsors',
  organizers: 'src/content/organizers',
} as const;

async function markdownFiles(directory: string): Promise<string[]> {
  const entries = await readdir(directory, { withFileTypes: true });
  const paths = await Promise.all(entries.map(async (entry) => {
    const path = join(directory, entry.name);
    return entry.isDirectory() ? markdownFiles(path) : entry.name.endsWith('.md') ? [path] : [];
  }));
  return paths.flat();
}

async function readFrontmatter(path: string): Promise<unknown> {
  const markdown = await readFile(path, 'utf8');
  const match = markdown.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
  if (!match) throw new Error(`${path}: missing YAML frontmatter`);
  try {
    const data: unknown = parse(match[1]);
    if (!data || typeof data !== 'object' || Array.isArray(data)) {
      throw new Error('frontmatter must be a YAML mapping');
    }
    return data;
  } catch (error) {
    throw new Error(`${path}: ${error instanceof Error ? error.message : String(error)}`);
  }
}

async function loadCollection(path: string): Promise<unknown[]> {
  const files = await markdownFiles(join(root, path));
  return Promise.all(files.map(readFrontmatter));
}

const collections = Object.fromEntries(
  await Promise.all(Object.entries(collectionPaths).map(async ([name, path]) => [
    name,
    await loadCollection(path),
  ])),
) as ContentCollections;

validateContentRelationships(collections);
console.log('Content schema relationships are valid.');
