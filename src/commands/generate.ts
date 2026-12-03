import * as vscode from 'vscode';
import {
  type LlmCallInput,
  RequestFailure,
  DEFAULT_TIMEOUT_MS,
  type Repository,
} from '../types';
import { readExtensionConfig, getSecretKeyName } from '../config';
import { getGitPath, resolveRepository } from '../git';
import { createGitRunner } from '../git-exec';
import { IncompleteProviderConfigError } from '../provider-config';
import { buildProviderEndpoint, callLLM } from '../llm/provider';
import { runAutoPush } from './auto-push';
import { createStreamingSink, restoreIntent, restoreIntentOnAbort } from '../ui';
import { setUiLanguage, t, asUiLanguage } from '../i18n';
import { finishGenerateRun, generateLock } from '../generate-lock';
import { readStagedSnapshot } from '../git-staged-snapshot';
import { executeGenerationWorkflow } from '../flow/generation-workflow';
import { prepareGeneration } from './prepare-generation';
import { offerMissingApiKeyActions } from './set-api-key';
import {
  LONG_STATUS_MESSAGE_TIMEOUT_MS,
  STATUS_MESSAGE_TIMEOUT_MS,
  showStatusMessage,
} from '../status';
import { formatRequestFailureMessage } from '../request-failure-ui';
import {
  normalizeCommitMessage,
  findConventionalCommitIssues,
  type ConventionalCommitIssue,
} from '../prompt';
import { getErrorMessage } from '../errors';
import { logError, logInfo } from '../log';

export async function runGenerate(context: vscode.ExtensionContext): Promise<void> {
  if (!generateLock.tryAcquire()) {
    showStatusMessage(`$(sync~spin) ${t('generateInProgress')}`, STATUS_MESSAGE_TIMEOUT_MS);
    return;
  }

  let repositoryForRestore: Repository | null = null;
  let intentForRestore = '';
  let retryRequested = false;
  try {
    const config = readExtensionConfig();
    setUiLanguage(asUiLanguage(vscode.env.language));
    const apiKey = await context.secrets.get(getSecretKeyName(config.provider));

    if (!apiKey) {
      await offerMissingApiKeyActions(config.provider);
      return;
    }

    const endpoint = buildProviderEndpoint(config.baseUrl, config.provider);
    const repository = await resolveRepository(context);
    if (!repository) {
      return;
    }
    repositoryForRestore = repository;

    const prepared = await prepareGeneration(context, config, repository);
    if (!prepared) {
      return;
    }
    const { diff, intent, stagedSnapshot, remainingUnstagedCount, autoStagedCount } = prepared;
    intentForRestore = intent;

    // Clear the input box so the streaming preview starts from a clean slate.
    repository.inputBox.value = '';

    const llm: LlmContext = {
      provider: config.provider,
      endpoint,
      apiKey,
      model: config.model,
      systemPrompt: config.systemPrompt,
      diff,
      intent,
    };
    const runGit = createGitRunner(getGitPath());
    const workflowResult = await executeGenerationWorkflow(
      { diff, intent, autoCommit: config.autoCommit, expectedSnapshot: stagedSnapshot },
      {
        generate: () => streamCompletion(t('generatingProgress'), llm, repository.inputBox),
        resolveIssues: (message, issues) => resolveCommitIssues(
          llm,
          message,
          issues,
          repository.inputBox,
          () => { retryRequested = true; }
        ),
        setMessage: (message) => { repository.inputBox.value = message; },
        readSnapshot: () => readStagedSnapshot(repository.rootUri.fsPath, runGit),
        commit: (message) => repository.commit(message),
        onLocalRepair: () => logInfo('Applied local Conventional Commits repair.'),
      }
    );

    if (workflowResult.status === 'empty') {
      vscode.window.showErrorMessage(t('generatedEmpty'));
      restoreIntentOnAbort(repository.inputBox, intent);
      return;
    }
    if (workflowResult.status === 'cancelled') {
      return;
    }
    if (workflowResult.status === 'message_ready') {
      // autoPush without autoCommit is reported once from extension.ts on activation/config change.
      await vscode.commands.executeCommand('workbench.view.scm');
      showStatusMessage(
        `$(sparkle) [${config.provider}] ${t('messageReadyInScm')}`,
        LONG_STATUS_MESSAGE_TIMEOUT_MS
      );
      return;
    }
    if (workflowResult.status === 'snapshot_changed') {
      await vscode.commands.executeCommand('workbench.view.scm');
      const again = t('generateAgain');
      const action = await vscode.window.showWarningMessage(t('stagedSnapshotChanged'), again);
      if (action === again) {
        void vscode.commands.executeCommand('wtf-commit.generate');
      }
      return;
    }
    if (autoStagedCount > 0) {
      showStatusMessage(
        `$(check) ${t('commitSuccessfulAutoStaged', { count: autoStagedCount })}`,
        LONG_STATUS_MESSAGE_TIMEOUT_MS
      );
    } else if (remainingUnstagedCount > 0) {
      showStatusMessage(
        `$(check) ${t('commitSuccessfulUnstagedRemain', { count: remainingUnstagedCount })}`,
        LONG_STATUS_MESSAGE_TIMEOUT_MS
      );
    } else {
      showStatusMessage(`$(check) ${t('commitSuccessful')}`, STATUS_MESSAGE_TIMEOUT_MS);
    }

    if (config.autoPush) {
      await runAutoPush(repository, workflowResult.message, config.confirmAutoPush);
    }
  } catch (error) {
    if (error instanceof IncompleteProviderConfigError) {
      const messageKey =
        error.field === 'baseUrl' ? 'providerBaseUrlMissing' : 'providerModelMissing';
      const action = await vscode.window.showErrorMessage(
        t(messageKey, { provider: error.provider }),
        t('openSettings')
      );
      if (action === t('openSettings')) {
        void vscode.commands.executeCommand('workbench.action.openSettings', 'wtfCommit');
      }
      return;
    }

    if (error instanceof RequestFailure) {
      if (error.code === 'cancelled') {
        restoreIntentOnAbort(repositoryForRestore?.inputBox, intentForRestore);
      } else {
        restoreIntent(repositoryForRestore?.inputBox, intentForRestore);
      }
      retryRequested = (await handleRequestFailure(error)) === 'retry';
      return;
    }

    logError('Generate flow failed', error);
    vscode.window.showErrorMessage(t('generateFailed', { message: getErrorMessage(error) }));
    restoreIntent(repositoryForRestore?.inputBox, intentForRestore);
  } finally {
    finishGenerateRun(generateLock, retryRequested, () => {
      void vscode.commands.executeCommand('wtf-commit.generate');
    });
  }
}

/** Provider and prompt context shared by generation and repair requests. */
type LlmContext = Pick<
  LlmCallInput,
  'provider' | 'endpoint' | 'apiKey' | 'model' | 'systemPrompt' | 'diff' | 'intent'
>;

async function resolveCommitIssues(
  llm: LlmContext,
  message: string,
  issues: ConventionalCommitIssue[],
  inputBox?: { value: string },
  onRetry?: () => void
): Promise<string | undefined> {
  const issueSummary = issues.map((issue) => issue.message).join(' ');
  logInfo(`Commit message needs adjustment (${issueSummary}); attempting AI repair.`);
  showStatusMessage(`$(tools) ${t('autoRepairing')}`, STATUS_MESSAGE_TIMEOUT_MS);

  try {
    const repaired = await streamCompletion(
      t('repairingProgress'),
      {
        ...llm,
        repairMessage: message,
        repairReason: issues.map((issue) => issue.repairReason).join('\n'),
      },
      inputBox
    );
    if (!repaired || !normalizeCommitMessage(repaired)) {
      if (inputBox) {
        inputBox.value = message;
      }
      showStatusMessage(`$(warning) ${t('repairFailedOriginalKept')}`, LONG_STATUS_MESSAGE_TIMEOUT_MS);
      return message;
    }
    const remainingIssues = findConventionalCommitIssues(normalizeCommitMessage(repaired));
    if (remainingIssues.length > 0) {
      showStatusMessage(
        `$(warning) ${t('repairRemainingIssues', {
          count: remainingIssues.length,
          detail: remainingIssues.map((issue) => issue.message).join(' '),
        })}`,
        LONG_STATUS_MESSAGE_TIMEOUT_MS
      );
    }
    return repaired;
  } catch (error) {
    if (!(error instanceof RequestFailure)) {
      throw error;
    }
    if (inputBox) {
      inputBox.value = message;
    }
    if (error.code !== 'cancelled') {
      const action = await handleRequestFailure(error);
      if (action === 'retry') {
        onRetry?.();
        return undefined;
      }
    }
    showStatusMessage(`$(warning) ${t('repairFailedOriginalKept')}`, LONG_STATUS_MESSAGE_TIMEOUT_MS);
    return message;
  }
}

/** Runs one cancellable LLM request, streaming the preview into the SCM input box. */
async function streamCompletion(
  title: string,
  input: LlmContext & Pick<LlmCallInput, 'repairMessage' | 'repairReason'>,
  inputBox?: { value: string }
): Promise<string | undefined> {
  return vscode.window.withProgress(
    { location: vscode.ProgressLocation.Notification, title, cancellable: true },
    async (progress, token) => {
      const sink = createStreamingSink(progress, inputBox);
      return callLLM({
        ...input,
        token,
        timeoutMs: DEFAULT_TIMEOUT_MS,
        onStream: (chunk) => sink.push(chunk),
        onStreamReset: () => sink.reset(),
      }).finally(() => sink.flush());
    }
  );
}

type RequestFailureAction = 'dismissed' | 'retry';

async function handleRequestFailure(error: RequestFailure): Promise<RequestFailureAction> {
  logError('LLM request failed', error);

  if (error.code === 'cancelled') {
    showStatusMessage(`$(debug-pause) ${t('cancelled')}`, STATUS_MESSAGE_TIMEOUT_MS);
    return 'dismissed';
  }

  const message = formatRequestFailureMessage(error);
  const showOutputLabel = t('showOutput');
  const retryLabel = t('retry');
  const setKeyLabel = t('setApiKey');

  if (error.code === 'auth') {
    const action = await vscode.window.showErrorMessage(message, setKeyLabel, showOutputLabel);
    if (action === setKeyLabel) {
      void vscode.commands.executeCommand('wtf-commit.setApiKey');
    } else if (action === showOutputLabel) {
      void vscode.commands.executeCommand('wtf-commit.showOutput');
    }
    return 'dismissed';
  }

  const action = await vscode.window.showErrorMessage(message, retryLabel, showOutputLabel);
  if (action === retryLabel) {
    return 'retry';
  } else if (action === showOutputLabel) {
    void vscode.commands.executeCommand('wtf-commit.showOutput');
  }
  return 'dismissed';
}
