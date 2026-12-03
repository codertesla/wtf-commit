import { execFile } from 'node:child_process';
import { promisify } from 'node:util';

const execFileAsync = promisify(execFile);

export type GitCommandRunner = (cwd: string, args: string[]) => Promise<string>;

/**
 * Runs git with the binary resolved by the built-in Git extension (`git.path`),
 * falling back to `git` on PATH. Kept free of `vscode` imports for unit tests.
 */
export function createGitRunner(gitPath = 'git'): GitCommandRunner {
  return async (cwd, args) => {
    const { stdout } = await execFileAsync(gitPath, args, {
      cwd,
      encoding: 'utf8',
      windowsHide: true,
      maxBuffer: 16 * 1024 * 1024,
    });
    return stdout;
  };
}
