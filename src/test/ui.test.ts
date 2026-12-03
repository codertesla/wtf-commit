import * as assert from 'node:assert';
import { describe, it } from 'mocha';
import {
  createStreamingSink,
  maskApiKey,
  previewStreamText,
  restoreIntent,
  restoreIntentOnAbort,
  validateApiKeyInput,
} from '../ui';
import { setUiLanguage } from '../i18n';

describe('maskApiKey', () => {
  it('should mask the middle of a long key', () => {
    assert.strictEqual(maskApiKey('sk-abcdef1234567890wxyz'), 'sk-a••••wxyz');
  });

  it('should collapse short keys to bullets', () => {
    assert.strictEqual(maskApiKey('short'), '••••');
    assert.strictEqual(maskApiKey('12345678'), '••••');
  });

  it('should mask keys just over the threshold', () => {
    assert.strictEqual(maskApiKey('123456789'), '1234••••6789');
  });
});

describe('validateApiKeyInput', () => {
  it('should accept a plausible long key with a trailing newline', () => {
    assert.strictEqual(validateApiKeyInput('sk-abcdef1234567890wxyz\n'), undefined);
  });

  it('should accept a leading/trailing-space paste of a long key', () => {
    assert.strictEqual(validateApiKeyInput('  sk-abcdef1234567890wxyz  '), undefined);
  });

  it('should reject inner whitespace as a paste error', () => {
    assert.ok(validateApiKeyInput('sk-abc def1234567890wxyz'));
  });

  it('should reject implausibly short values', () => {
    assert.ok(validateApiKeyInput('sk-short'));
  });

  it('should pass empty values so callers can treat them as cancel', () => {
    assert.strictEqual(validateApiKeyInput(''), undefined);
    assert.strictEqual(validateApiKeyInput('   '), undefined);
  });

  it('should localize the error message', () => {
    setUiLanguage('zh');
    assert.match(validateApiKeyInput('sk-abc def1234567890wxyz') ?? '', /空格/);
    setUiLanguage('en');
  });
});

describe('previewStreamText', () => {
  it('should strip complete markdown fences for the live preview', () => {
    assert.strictEqual(previewStreamText('```\nfeat: add login\n```'), 'feat: add login');
  });

  it('should keep partial raw text when normalize would be empty', () => {
    // Whitespace-only after trim → fall back to buffered.
    assert.strictEqual(previewStreamText('   '), '   ');
  });
});

describe('createStreamingSink', () => {
  it('should write buffered content into the input box as chunks arrive', () => {
    const reports: string[] = [];
    const inputBox = { value: '' };
    const sink = createStreamingSink(
      { report: (value) => reports.push(value.message || '') },
      inputBox,
      Number.POSITIVE_INFINITY,
      () => 0
    );

    sink.push('feat');
    sink.push(': add login');
    assert.strictEqual(inputBox.value, 'feat: add login');
    assert.strictEqual(sink.buffered, 'feat: add login');
    // Progress stays on the static title — stream text only updates SCM.
    assert.deepStrictEqual(reports, []);
  });

  it('should write a fence-stripped preview into the input box', () => {
    const inputBox = { value: '' };
    const sink = createStreamingSink(
      { report: () => undefined },
      inputBox,
      Number.POSITIVE_INFINITY,
      () => 0
    );
    sink.push('```\nfeat: add login\n```');
    assert.strictEqual(inputBox.value, 'feat: add login');
    assert.strictEqual(sink.buffered, '```\nfeat: add login\n```');
  });

  it('should not mirror stream text into the progress notification', () => {
    let clock = 0;
    const reports: string[] = [];
    const sink = createStreamingSink(
      { report: (value) => reports.push(value.message || '') },
      undefined,
      100,
      () => clock
    );

    clock = 0;
    sink.push('first');
    clock = 50;
    sink.push('-chunk');
    clock = 120;
    sink.push('-chunk2');
    sink.flush();
    assert.deepStrictEqual(reports, []);
  });

  it('should keep the buffer after flush without progress updates', () => {
    const reports: string[] = [];
    const sink = createStreamingSink(
      { report: (value) => reports.push(value.message || '') },
      undefined,
      Number.POSITIVE_INFINITY,
      () => 0
    );

    sink.push('hello world');
    sink.flush();
    assert.strictEqual(sink.buffered, 'hello world');
    assert.deepStrictEqual(reports, []);
  });

  it('should not concatenate attempts after reset', () => {
    const inputBox = { value: '' };
    const sink = createStreamingSink({ report: () => undefined }, inputBox);

    sink.push('feat: partial');
    sink.reset();
    assert.strictEqual(inputBox.value, '');
    sink.push('fix: retry');
    assert.strictEqual(sink.buffered, 'fix: retry');
    assert.strictEqual(inputBox.value, 'fix: retry');
  });
});

describe('restoreIntent', () => {
  it('should restore the intent when the input box is empty', () => {
    const inputBox = { value: '' };
    restoreIntent(inputBox, 'add login form');
    assert.strictEqual(inputBox.value, 'add login form');
  });

  it('should not clobber a non-empty input box (e.g. a generated message)', () => {
    const inputBox = { value: 'feat: add login' };
    restoreIntent(inputBox, 'add login form');
    assert.strictEqual(inputBox.value, 'feat: add login');
  });

  it('should do nothing when there is no captured intent', () => {
    const inputBox = { value: '' };
    restoreIntent(inputBox, '');
    assert.strictEqual(inputBox.value, '');
  });

  it('should treat a whitespace-only input box as empty', () => {
    const inputBox = { value: '   ' };
    restoreIntent(inputBox, 'fix bug');
    assert.strictEqual(inputBox.value, 'fix bug');
  });

  it('should be a no-op when the input box is undefined', () => {
    assert.doesNotThrow(() => restoreIntent(undefined, 'fix bug'));
  });
});

describe('restoreIntentOnAbort', () => {
  it('should replace a partial stream with the original intent', () => {
    const inputBox = { value: 'feat: add log' };
    restoreIntentOnAbort(inputBox, 'fix auth bug');
    assert.strictEqual(inputBox.value, 'fix auth bug');
  });

  it('should clear the input box when intent was empty', () => {
    const inputBox = { value: 'partial stream junk' };
    restoreIntentOnAbort(inputBox, '');
    assert.strictEqual(inputBox.value, '');
  });

  it('should be a no-op when the input box is undefined', () => {
    assert.doesNotThrow(() => restoreIntentOnAbort(undefined, 'fix bug'));
  });
});
