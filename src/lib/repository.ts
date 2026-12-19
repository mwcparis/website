import { execFileSync } from 'node:child_process';

const repositoryPattern = /^[a-z\d][a-z\d-]*\/[a-z\d_.-]+$/i;

function githubUrl(repository: string): string | undefined {
  const [owner, name] = repository.split('/');
  if (!repositoryPattern.test(repository) || name === '.' || name === '..') return undefined;
  return `https://github.com/${owner}/${name}`;
}

function remoteRepository(remote: string): string | undefined {
  const scp = remote.match(/^(?:[^@/:]+@)?github\.com:([^?#]+)$/i);
  let pathname: string;
  if (scp) {
    pathname = scp[1];
  } else {
    if (!URL.canParse(remote)) return undefined;
    const url = new URL(remote);
    if (url.hostname !== 'github.com' || url.port || url.search || url.hash || !['https:', 'ssh:'].includes(url.protocol)) return undefined;
    pathname = url.pathname.replace(/^\/+/, '');
  }
  return pathname.replace(/\/$/, '').replace(/\.git$/, '');
}

function findRepositoryUrl(): string | undefined {
  const repository = process.env.GITHUB_REPOSITORY;
  if (repository) {
    const url = githubUrl(repository);
    if (!url) console.warn('Invalid GITHUB_REPOSITORY; the GitHub footer link will be hidden.');
    return url;
  }

  let remote: string;
  try {
    remote = execFileSync('git', ['config', '--get', 'remote.origin.url'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
  } catch (error) {
    console.warn('Unable to read the Git origin; the GitHub footer link will be hidden.', error instanceof Error ? error.message : error);
    return undefined;
  }

  const name = remoteRepository(remote);
  const url = name && githubUrl(name);
  if (!url) console.warn('The Git origin is not a supported GitHub repository; the GitHub footer link will be hidden.');
  return url || undefined;
}

export const repositoryUrl = findRepositoryUrl();
