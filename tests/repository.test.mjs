import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const modulePath = fileURLToPath(new URL('../src/lib/repository.ts', import.meta.url));

async function withRepository(remote, run) {
  const directory = await mkdtemp(join(tmpdir(), 'mwcp-repository-test-'));
  try {
    if (remote) {
      execFileSync('git', ['init', '--quiet', directory]);
      execFileSync('git', ['-C', directory, 'remote', 'add', 'origin', remote]);
    }
    return await run(directory);
  } finally {
    await rm(directory, { recursive: true, force: true });
  }
}

function resolve(directory, repository = '') {
  const result = spawnSync(process.execPath, ['--input-type=module', '-e',
    `import { repositoryUrl } from ${JSON.stringify(modulePath)}; console.log(JSON.stringify(repositoryUrl ?? null));`,
  ], {
    cwd: directory,
    env: { ...process.env, GITHUB_REPOSITORY: repository },
    encoding: 'utf8',
  });
  assert.equal(result.status, 0, result.stderr);
  return { url: JSON.parse(result.stdout), warning: result.stderr };
}

test('GitHub Actions metadata takes precedence over the local origin', async () => {
  await withRepository('https://github.com/local/project.git', (directory) => {
    const result = resolve(directory, 'action-owner/action-repository');
    assert.equal(result.url, 'https://github.com/action-owner/action-repository');
    assert.equal(result.warning, '');
  });
});

test('GitHub HTTPS and SSH origins resolve to a browser URL', async () => {
  for (const remote of ['https://github.com/example/project.git', 'https://example-user@github.com/example/project.git', 'git@github.com:example/project.git', 'ssh://git@github.com/example/project.git']) {
    await withRepository(remote, (directory) => {
      const result = resolve(directory);
      assert.equal(result.url, 'https://github.com/example/project');
      assert.equal(result.warning, '');
    });
  }
});

test('missing, invalid, or non-GitHub metadata hides the link with a warning', async () => {
  await withRepository(null, (directory) => {
    const missing = resolve(directory);
    assert.equal(missing.url, null);
    assert.match(missing.warning, /link will be hidden/);
    const invalid = resolve(directory, 'not/a/valid/repository');
    assert.equal(invalid.url, null);
    assert.match(invalid.warning, /Invalid GITHUB_REPOSITORY/);
  });
  await withRepository('https://example.com/owner/project.git', (directory) => {
    const result = resolve(directory);
    assert.equal(result.url, null);
    assert.match(result.warning, /not a supported GitHub repository/);
  });
});
