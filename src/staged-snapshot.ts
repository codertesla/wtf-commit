import { createHash } from 'node:crypto';

export interface StagedSnapshot {
  /** SHA-256 of `git diff --cached --raw -z --no-abbrev` (paths, modes and blob ids). */
  indexHash: string;
}

export function createStagedSnapshot(rawIndexDiff: string): StagedSnapshot {
  return { indexHash: createHash('sha256').update(rawIndexDiff, 'utf8').digest('hex') };
}

export function stagedSnapshotsEqual(a: StagedSnapshot, b: StagedSnapshot): boolean {
  return a.indexHash === b.indexHash;
}
