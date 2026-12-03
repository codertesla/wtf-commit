import * as assert from 'node:assert';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import * as path from 'node:path';
import { describe, it } from 'mocha';
import { readStagedSnapshot, STAGED_SNAPSHOT_GIT_ARGS } from '../git-staged-snapshot';
import { createGitRunner } from '../git-exec';
import { createStagedSnapshot, stagedSnapshotsEqual } from '../staged-snapshot';

describe('readStagedSnapshot', () => {
  it('fingerprints one raw git index diff rather than repository UI state', async () => {
    const calls: string[][] = [];
    const runner = async (_cwd: string, args: string[]): Promise<string> => {
      calls.push(args);
      return 'raw-output';
    };
    const result = await readStagedSnapshot('/repo', runner);
    assert.deepStrictEqual(result, createStagedSnapshot('raw-output'));
    assert.deepStrictEqual(calls, [STAGED_SNAPSHOT_GIT_ARGS]);
  });

  it('changes when staged content changes in a real repository', async () => {
    const dir = mkdtempSync(path.join(tmpdir(), 'wtf-commit-snapshot-'));
    const git = (...args: string[]) => execFileSync('git', args, { cwd: dir, stdio: 'ignore' });
    try {
      git('init', '-q');
      writeFileSync(path.join(dir, 'a.txt'), 'one\n');
      git('add', 'a.txt');
      const runner = createGitRunner();
      const first = await readStagedSnapshot(dir, runner);
      assert.ok(stagedSnapshotsEqual(first, await readStagedSnapshot(dir, runner)));

      writeFileSync(path.join(dir, 'a.txt'), 'two\n');
      assert.ok(stagedSnapshotsEqual(first, await readStagedSnapshot(dir, runner)), 'unstaged edits are ignored');

      git('add', 'a.txt');
      assert.ok(!stagedSnapshotsEqual(first, await readStagedSnapshot(dir, runner)));
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });
});
