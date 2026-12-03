import * as assert from 'node:assert';
import { describe, it } from 'mocha';
import { createStagedSnapshot, stagedSnapshotsEqual } from '../staged-snapshot';

const RAW_A = ':100644 100644 1111111111111111111111111111111111111111 2222222222222222222222222222222222222222 M\0src/a.ts\0';
const RAW_A_EDITED = ':100644 100644 1111111111111111111111111111111111111111 3333333333333333333333333333333333333333 M\0src/a.ts\0';
const RAW_B = ':000000 100644 0000000000000000000000000000000000000000 4444444444444444444444444444444444444444 A\0b.ts\0';

describe('staged-snapshot', () => {
  it('equal snapshots match for the same raw index output', () => {
    assert.ok(stagedSnapshotsEqual(createStagedSnapshot(RAW_A), createStagedSnapshot(RAW_A)));
  });

  it('detects content changes with the same file list', () => {
    assert.ok(!stagedSnapshotsEqual(createStagedSnapshot(RAW_A), createStagedSnapshot(RAW_A_EDITED)));
  });

  it('detects index membership changes', () => {
    assert.ok(!stagedSnapshotsEqual(createStagedSnapshot(RAW_A), createStagedSnapshot(RAW_A + RAW_B)));
  });
});
