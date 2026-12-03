import { createGitRunner, type GitCommandRunner } from './git-exec';
import { createStagedSnapshot, type StagedSnapshot } from './staged-snapshot';

/**
 * Fingerprint the index from authoritative git output, independent of VS Code
 * Git UI refresh timing. Raw output carries full blob ids, so any content,
 * mode or membership change alters the hash without materializing the patch.
 */
export const STAGED_SNAPSHOT_GIT_ARGS = ['diff', '--cached', '--raw', '-z', '--no-abbrev', '--no-renames'];

export async function readStagedSnapshot(
  repositoryPath: string,
  runGit: GitCommandRunner = createGitRunner()
): Promise<StagedSnapshot> {
  return createStagedSnapshot(await runGit(repositoryPath, STAGED_SNAPSHOT_GIT_ARGS));
}
