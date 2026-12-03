# Changelog

All notable changes to the "wtf-commit" extension will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [1.21.0] - 2026-12-03
### Added
- **Gemini 4 support**: Gemini 4 models are sent `thinking_level: "low"` (their lowest supported level) instead of `minimal`, which they reject. Earlier Gemini models keep `minimal`.

### Fixed
- **Garbled CJK / emoji in streamed messages**: SSE chunks are now decoded with a streaming UTF-8 decoder, so a multi-byte character split across network packets no longer turns into `�`.
- **Status bar button and first-use guidance now appear on startup**: The extension activates on `onStartupFinished` instead of waiting for the first command, which also stops the welcome prompt from stacking on top of the missing-key prompt. The button is shown only while a Git repository is open.
- **Honor `git.path`**: Staged-snapshot and push-verification git calls use the binary resolved by the built-in Git extension instead of `git` on `PATH`.
- **Undo Commit targets the right repository** in multi-root workspaces after a failed push.
- **No duplicated preview text on retry**: The SCM input preview is cleared before a retry or non-streaming fallback.
- **Long `Retry-After` is respected**: A 429 asking to wait longer than the auto-retry cap is surfaced immediately instead of retrying early and hitting the limit again.
- `pnpm test` / `pnpm package` work on a fresh clone (`scripts/sync-provider-docs.mjs` is now tracked).

### Changed
- **Cheaper, exact staged snapshot**: Auto Commit fingerprints the index with one `git diff --cached --raw -z --no-abbrev` (blob ids) instead of materializing the full staged patch, avoiding output-size limits on large staged files.
- **Auto-staged files are reported**: When Auto Commit stages the working tree, the success message shows how many files were staged (including untracked) and the Output panel lists them.
- The "Auto Push needs Auto Commit" warning is no longer repeated after every generation; it is shown on activation and when the settings change.
- Gemini key note and README describe the free tier as per-project dynamic rate limits instead of a fixed 15 RPM.
- Internal cleanup: merged duplicate generate/repair request helpers, removed the always-true commit confirmation hook, legacy constant aliases, and backward-compatible re-exports.

## [1.20.3] - 2026-11-04
### Changed
- **README (EN/ZH) rewritten for positioning**: The hero headline, value table, daily-use section, and model-selection section now lead with "one keystroke, clean commits" rather than an emoji feature list. The hero table switched from an icon list to a labeled comparison (`即配即用 / 无感闭环 / 零锁自由 / 双轨额度 / 全端适配`) covering setup, pipeline, lock-in, allowance, and editor support.
- **Model-selection guidance restructured**: The five numbered recommendations were flattened into five scenario-first bullets (direct access, subscription quota, free quota, OpenAI key holders, self-hosted / gateway). OpenCode Go, Gemini, OpenAI, and OpenRouter keep their existing claims and links; only the framing changed.
- **Setup and usage wording tightened**: Provider switching, key acquisition, staging advice, custom keybindings, Auto Push / Confirm Before Push, and review-only flows were reworded for consistency in both languages.

### Note
- 1.20.2 was never published; its changes (OpenCode Go endpoint migration, Go/Gemini allowance corrections, `gpt-6-luna` settings copy) ship together with this release.

## [1.20.2] - 2026-11-04
### Changed
- **OpenCode Go endpoint**: Built-in default base URL is now the documented `https://opencode.ai/inference/go/openai/v1` (the legacy `https://opencode.ai/zen/go/v1` path remains a working alias). README (EN/ZH) provider tables regenerate from the manifest.
- **OpenCode Go allowance docs**: Replaced the retired "**4×** usage credit" claims with Go's current allowance — **$100/mo** of DeepSeek V4.1 Flash on the $10 plan (**$200/mo** on Go Plus $40), which is roughly 10× the subscription price in list-rate usage.
- **Gemini free tier limits**: README (EN/ZH) now states 15 RPM / 500 requests per day (per project) instead of the unverified "1M tokens/day".
- **Pricing footnotes**: DeepSeek / Go peak-hour windows now note that Chinese public holidays are excluded; the OpenRouter free router carries its rate limits (≈20 RPM, ~50 req/day, ~1,000/day after a $10 lifetime credit).
- **Settings copy**: The Provider setting description now names OpenAI's `gpt-6-luna` default instead of the outdated `gpt-5.6-luna`.
- **DeepSeek positioning copy**: README (EN/ZH) now states DeepSeek's no-subscription, mainland-China direct access in the hero table, the provider-defaults table, and the model-selection list; OpenCode Go's hero row shows its $10/mo price and $100/mo Flash allowance.

## [1.20.1] - 2026-09-23
### Changed
- **OpenAI default model**: Use `gpt-6-luna` with `reasoning_effort: none` and the Chat Completions `max_completion_tokens` limit for short commit messages; update English and Chinese pricing guidance.
- **OpenCode Go default model ID**: Use the documented `deepseek-v4.1-flash` ID while leaving DeepSeek's direct `deepseek-flash` default unchanged.

## [1.20.0] - 2026-09-21
### Changed
- **OpenCode Go docs**: Removed “+$5 referral credit” claims from README (EN/ZH), settings description, and Set API Key notes — OpenCode no longer surfaces that offer on the public subscribe flow. Subscribe links (`?ref=…`) are kept as the Go entry point.
- **Localized LLM errors**: Auth / rate-limit / timeout / network / API failure toasts use EN/ZH i18n instead of hardcoded English, with **Retry** and **Show Output** actions.
- **First-run guidance**: “Remind Me Later” snoozes for 72 hours; “Get API Key” opens the provider page and continues into the Set API Key wizard (same for the missing-key prompt).
- **Auto Push copy**: When Auto Commit is off, the warning clarifies the commit message is already ready and Auto Push was skipped.
- **Progress UX**: Generation progress keeps a static title; live preview stays in Source Control only.
- **Keybinding**: `Cmd/Ctrl+Alt+G` only fires when a Git repository is open (`gitOpenRepositoryCount != 0`).
- **Settings / commands i18n**: Added `package.nls.json` + `package.nls.zh-cn.json` so command titles and setting descriptions follow the VS Code display language.

### Fixed
- **Reliable Retry action**: LLM failure retries now start only after the active generation lock is released; retrying a failed AI repair also stops the current workflow instead of continuing toward a commit.
- **Release packaging**: Added the localization bundles and request-failure UI module to the VSIX allowlist.
- **Electron test runner**: Skip Marketplace installation for the built-in `vscode.git` dependency and explicitly import Mocha test functions, allowing the pinned VS Code host suite to run successfully.

## [1.19.4] - 2026-09-13
### Changed
- **DeepSeek V4.1 Flash**: Built-in defaults for DeepSeek and OpenCode Go are now `deepseek-flash` (V4.1 Flash). Legacy `deepseek-v4-flash` still routes to V4.1 Flash on the official API.
- **Pricing & docs**: README (EN/ZH) now uses V4.1 Flash list rates (off-peak $0.15 / $0.60, peak $0.30 / $1.20 per 1M tokens) and notes OpenCode Go’s limited-time 4× usage credit on DeepSeek V4.1 Flash.

## [1.19.3] - 2026-08-29
### Changed
- **OpenCode Go pricing doc sync**: Removed outdated first-month $5 promotional pricing references in README (EN/ZH), aligning with OpenCode Go's standard $10/month subscription pricing.

## [1.19.2] - 2026-08-24
### Changed
- **Pricing & docs update**: Updated pricing tiers, peak/off-peak rates, OpenCode Go credit allocation, and per-generation cost estimates for DeepSeek (`deepseek-v4-flash`), OpenCode Go, and OpenAI (`gpt-5.6-luna`).

## [1.19.1] - 2026-08-07
### Changed
- **README (EN/ZH) opening rewrite**: The headline now covers the full one-keystroke pipeline (message written → committed → optional push), adds a one-line flow (`git diff → ✨ shortcut → message → commit → (optional) push`), a slimmed benefit table (setup time, no lock-in, one-keystroke pipeline, editor support), and a direct **Already installed?** jump link to the Configure AI / Daily use sections so returning users can start in ~1 minute.

## [1.19.0] - 2026-08-07
### Changed
- **Friendlier Set API Key flow**: Replaced the blocking pre-paste notification with a two-step wizard — "Paste API Key now" or "Open {provider} key page" (the wizard stays open while the browser loads, so you can paste once you have a key). Cancelling at any step now shows a status message instead of ending silently, and saved keys are echoed masked (`sk-ab••••wxyz`) in the status bar for verification.
- **Paste-error checks**: The API key input now flags obvious paste mistakes inline (inner whitespace, implausibly short values) before saving.
- **Provider key guidance**: OpenCode Go's key-page entry explains that a subscription is required first (subscribe via the referral link for an extra **$5** Go credit).
- **Docs**: README (EN/ZH) configuration section now documents the full Set API Key flow.

## [1.18.0] - 2026-08-07
### Added
- **OpenCode Go provider**: Select **OpenCode Go**, paste your Go API key, and use the built-in default `deepseek-v4-flash` via `https://opencode.ai/zen/go/v1` (no Custom Base URL needed). Thinking mode is disabled automatically for faster commit messages.
- **OpenCode Go docs**: Clarify Flash list rates match DeepSeek official; recommend Go when you already subscribe (included ~$60 Flash credit / ~6× value). Subscribe / Get API Key links use the referral URL (`opencode.ai/go?ref=…`) for an extra **$5** Go credit; pricing docs stay on the official Go page.

## [1.17.1] - 2026-07-31
### Changed
- **OpenAI Default Model**: Updated the default OpenAI model from `gpt-5-nano` to `gpt-5.6-luna` after the price cut (better capability at similar cost).

## [1.17.0] - 2026-07-23
### Changed
- **Slimmer provider list**: Built-in providers are now **DeepSeek**, **Gemini**, **OpenAI**, **OpenRouter**, and **Custom**. MiMo, GLM, Z.AI, and NVIDIA NIM were removed from Settings.
- **Legacy provider auto-migration**: If Provider was MiMo / GLM / Z.AI / NVIDIA NIM, activation migrates that scope to **Custom**, fills Base URL + Model from the old defaults (or Provider Overrides), and copies the API key to Custom when Custom has no key yet.
- **Thinking disable by host**: Custom endpoints on DeepSeek / GLM / Z.AI hosts still send `thinking: { type: "disabled" }` so migrated users keep fast responses.
- **Custom commit language off Settings UI**: `wtfCommit.customCommitMessageLanguage` is no longer shown in Settings; set it in `settings.json` when Commit Message Language is `Custom`.
- **Faster happy path**: Set API Key defaults to the current/DeepSeek provider with a Get API Key link; mixed staged/unstaged no longer blocks (status tip once); AI repair runs automatically without a modal; post-commit tip when unstaged files remain; snapshot-changed offers Generate Again.
- **DeepSeek-first guidance**: Provider list and docs push DeepSeek as the single default path to reduce choice overload.

## [1.16.1] - 2026-07-23
### Changed
- **UI language follows VS Code**: Removed `wtfCommit.uiLanguage`. The extension UI now tracks `vscode.env.language` (`zh*` → Chinese, otherwise English).
- **System prompt off Settings UI**: `wtfCommit.prompt` is no longer shown in Settings; power users can still override it in `settings.json`.

## [1.16.0] - 2026-07-23
### Changed
- **Leaner settings**: Removed rarely used knobs — `temperature` (fixed at `1`; omitted for Gemini), `smartStage` (always on), `confirmBeforeCommit`, `warnOnTruncatedDiff`, `changelogPopup`, `maxDiffChars`, and `maxUntrackedFiles` (built-in defaults). Everyday flow is Provider + Auto Commit / Auto Push (+ Confirm Before Push).

## [1.15.1] - 2026-07-23
### Changed
- **Gemini Default Model**: Updated the default Gemini model from `gemini-3.1-flash-lite` to GA `gemini-3.5-flash-lite`.

## [1.15.0] - 2026-07-15
### Added
- **Generation workflow integration tests**: Cover generation, local/AI repair, staged-snapshot verification, commit, and manual-message mode through injectable Git/LLM ports.
- **Provider manifest synchronization**: Built-in provider defaults now live in one manifest, with release-time checks that keep `package.json` and both README provider tables aligned.

### Changed
- **Generate flow architecture**: Split Git/diff preparation, generation/commit state transitions, and auto-push handling out of `runGenerate` for clearer ownership and testability.
- **Provider architecture**: Separate provider protocol adapters from the bounded HTTP/SSE transport while preserving existing endpoint and streaming compatibility.
- **Authoritative staged snapshots**: Compare `git diff --cached --name-status -z` plus the staged diff instead of depending on asynchronously refreshed VS Code Git state.
- **Strict test linting**: Test sources are explicitly linted and warnings now fail the lint command.

### Fixed
- **Quoted diff paths**: Correctly parse paths containing spaces and Git C-style quoted UTF-8 escapes, so filtering and diff compaction still apply.
- **Malformed settings**: Invalid runtime values in provider overrides, ignore paths, temperature, and diff limits are safely ignored or clamped instead of throwing.
- **Bounded provider responses**: HTTP bodies, SSE streams, error bodies, and individual SSE events now have memory limits.

## [1.14.1] - 2026-07-11
### Fixed
- **Changelog popup**: Toggling the setting applies without reload; when the popup is off, the last-seen version is still tracked so enabling later does not replay stale update notices.
- **Custom provider errors**: Missing Base URL / Model shows a localized message with an **Open Settings** action instead of a generic failure.
- **Legacy override migration**: Partial `providerOverrides` entries now merge missing fields from legacy per-provider keys instead of skipping the whole provider.
- **Auto Push misconfig**: Warn on activate (not only when the setting changes) if Auto Push is on while Auto Commit is off.

### Changed
- Generate / Set API Key wait for settings migration to finish so upgrades do not briefly use pre-migration defaults.

## [1.14.0] - 2026-07-10
### Changed
- **Settings reorganization**: Split into **WTF Commit** (basics) and **WTF Commit › Advanced** so everyday options (provider, languages, auto commit/push, confirms) are not buried under prompt/diff/endpoint knobs.
- **Clearer language naming**: `wtfCommit.language` → `wtfCommit.commitMessageLanguage`, `wtfCommit.customLanguage` → `wtfCommit.customCommitMessageLanguage` (legacy keys still read; migrated on activate).
- **Single override path**: Stopped reading legacy `wtfCommit.{Provider}.baseUrl/model`; values are migrated into `providerOverrides` on activate.
- **Install docs**: README (EN/ZH) lists **VS Code Marketplace** (`CoderTesla.wtf-commit`) with auto-update, plus Open VSX for Cursor; Marketplace badges added; VSIX kept as optional offline path.
- **Dual-market release**: `publish:vscode` / `release:all` package with temporary publisher `CoderTesla` for Microsoft while keeping `codertesla` for Open VSX (`scripts/run-with-publisher.mjs`).

## [1.13.0] - 2026-07-10
### Changed
- **Default provider**: **DeepSeek** (`deepseek-v4-flash`) instead of OpenAI — better default for fast, low-cost commit messages.
- **Automation defaults**: **Auto Commit on**, **Confirm Before Commit off** for a smooth generate → commit shortcut; **Auto Push off** and **Confirm Before Push on** so new users never surprise-push (power users can enable Auto Push and optionally disable push confirm).
- **Growth-oriented docs**: Stronger marketplace description and keywords; README (EN/ZH) two-phase onboarding (configure once / daily shortcut) and feedback CTA. Demo GIF still pending.

## [1.12.0] - 2026-07-10
### Added
- **Working-tree confirmation**: When nothing is staged and Auto Commit is off, confirm before generating from the working tree (with optional “Don’t Remind Me”).
- **Lightweight staged snapshot**: Auto Commit compares an index signature + content hash instead of raw multi-megabyte string equality.

### Changed
- **Stream preview cleanup**: Live SCM preview applies the same light normalize path as the final message (e.g. strips complete markdown fences).
- **Module split**: Generate / Set API Key commands, diff-source planner, log/errors helpers extracted from the monolithic entrypoint for clearer ownership and unit tests.
- **Marketplace badges**: README header badges now highlight only DeepSeek and Gemini as recommended models (other providers remain fully supported).

## [1.11.5] - 2026-07-10
### Added
- **Generate single-flight lock**: Concurrent Generate triggers are ignored while a run is in progress.
- **Local Conventional Commits repair**: Spacing, full-width colon, and over-long subject fixes run before the AI Repair dialog.
- **Repair diff context**: AI Repair prompts include a capped copy of the (already filtered) diff.

### Fixed
- **Cancel / empty generation**: SCM input box is force-restored to the original intent instead of leaving a partial stream.
- **Large-diff budget**: Summarized diffs are hard-capped to `maxDiffChars`.
- **Smart Stage off**: Missing staged changes shows a localized, actionable error instead of a generic English exception.

## [1.11.4] - 2026-07-09
### Fixed
- **Fallback timeout budget**: Non-streaming fallback after an empty stream now uses a fresh AbortController with the remaining once-timeout, instead of sharing a possibly already-expired timer.
- **Non-streaming field compatibility**: Non-streaming responses now accept the same alternate OpenAI-compatible shapes (`message.text`, `choices[0].text`, top-level `content` / `text` / `output_text`).
- **Streamed think markup**: Unclosed `<think>` blocks are held back from the UI preview until closed, so raw think tags are not flashed into the SCM input.

## [1.11.3] - 2026-07-09
### Fixed
- **Streaming fallback**: When a streaming response returns 2xx but yields no parsable content, automatically retry once without streaming.
- **SSE final buffer**: Process the last SSE `data:` line even when the stream ends without a trailing newline.
- **Stream field compatibility**: Accept alternate OpenAI-compatible stream shapes (`delta.text`, `delta.output_text`, `message.content`, `choices[0].text`, and top-level `content` / `text` / `output_text`).

## [1.11.2] - 2026-07-02
### Changed
- **Release-only bump**: Bumped version to republish on Open VSX after 1.11.1 was already published.

## [1.11.1] - 2026-07-02
### Added
- **NVIDIA NIM Provider**: Added NVIDIA NIM as a built-in OpenAI-compatible provider with default model `nvidia/nemotron-3-super-120b-a12b` and base URL `https://integrate.api.nvidia.com/v1`.

## [1.11.0] - 2026-06-26
### Changed
- **Leaner LLM Context**: Reduced default diff budget (`maxDiffChars` 20k → 10k), per-file caps, and new-file preview lines (400 → 30) so commit generation sends less text to the model — faster and cheaper with similar message quality.
- **Compact Multi-File Diffs**: When more than 12 files change, only a short sample hunk per file is sent automatically.
- **Large Diff Summary**: Oversized diffs now include a file list plus one sample hunk per file instead of long balanced partial slices.
- **Default ignorePaths**: Pre-filters `*.snap`, `*.min.js`, `*.min.css`, `.gen.ts`, and `_generated` from AI context.
- **System Prompt**: Shortened the default prompt to cut fixed per-request overhead; explicitly requires mentioning newly added files.

## [1.10.4] - 2026-06-26
### Changed
- **GLM / Z.AI Default Model**: Switched from the rate-limited free `glm-4.7-flash` to paid `glm-4.7-flashx`. README now recommends **DeepSeek V4 Flash** and **Gemini 3.1 Flash Lite** for speed; notes that GLM FlashX is often slower.
- **README Terminology**: Clarified three concepts — **Default Provider** (OpenAI), **provider default** (per-provider Model/Base URL), and **our recommendation** (editorial picks).

## [1.10.3] - 2026-06-26
### Fixed
- **GLM / Z.AI / DeepSeek Thinking**: Automatically send `thinking: { type: "disabled" }` so GLM-4.7+ models return answer `content` in streaming mode instead of only `reasoning_content` (which caused slow responses and “No content in streaming response” errors).

### Changed
- **GLM API Key URL**: Updated the China GLM API Key link to [open.bigmodel.cn/apikey/platform](https://open.bigmodel.cn/apikey/platform).

## [1.10.2] - 2026-06-26
### Changed
- **Marketplace Badges**: README badges now highlight recommended commit models — free GLM / Z.AI, DeepSeek V4 Flash, MiMo V2.5, and Gemini 3.1 Flash Lite.
- **API Key Links**: README now lists official API Key pages for each built-in provider.
- **Gitignore**: Ignore `.pnpm-store/` so local pnpm cache does not show up in git status.

## [1.10.1] - 2026-06-26
### Added
- **Z.AI Provider**: Added the international Z.AI endpoint (`https://api.z.ai/api/paas/v4`) with default model `glm-4.7-flash` (free per [Z.AI pricing](https://docs.z.ai/guides/overview/pricing)). Separate from the China **GLM** provider on `open.bigmodel.cn` — API keys are not interchangeable.

## [1.10.0] - 2026-06-26
### Added
- **MiMo Provider**: Added Xiaomi MiMo (`mimo-v2.5`) with OpenAI-compatible endpoint `https://api.xiaomimimo.com/v1`.

### Changed
- **GLM Default Model**: Switched from `glm-5.1` to the free `glm-4.7-flash` on [bigmodel.cn](https://bigmodel.cn/pricing).
- **Model Pricing Guide**: README includes a per-provider pricing comparison table and commit-message recommendations.

### Removed
- **Moonshot Provider**: Removed built-in Moonshot/Kimi support — Kimi models are significantly pricier than flash-tier options for commit messages. Former Moonshot users can switch to **Custom** with `https://api.moonshot.cn/v1` if needed.

## [1.9.2] - 2026-06-26
### Changed
- **Gemini Default Model**: Updated the default Gemini model from `gemini-3.5-flash` to the GA `gemini-3.1-flash-lite`.
- **Marketplace Badges**: Replaced the Gemini 3.5 Flash badge with Gemini 3.1 Flash Lite and added a DeepSeek V4 Flash badge.
- **Model Recommendation**: README now suggests lightweight, cost-effective models (e.g. Gemini 3.1 Flash Lite, DeepSeek V4 Flash) for commit-message generation.

## [1.9.1] - 2026-06-26
### Fixed
- **UI Language setting now visible & ordered**: `wtfCommit.uiLanguage` was stuck with `order: 0` alongside many other settings, burying it. All settings now have explicit `order` values grouped by purpose (Interface → Automation → Safety → AI → Diff Filtering) so the settings page reads top-to-bottom in the order you actually use them.
- **Setting descriptions clarified**: Auto Commit / Auto Push / Smart Stage / Confirm Before Commit / Confirm Before Push now lead with a bolded group label and spell out their dependencies, removing the previous ambiguity between the two confirm toggles.

### Added
- **Auto Push self-correction**: Turning on Auto Push while Auto Commit is off now triggers an inline notification offering a one-click "Enable Auto Commit" action, instead of silently no-oping until the next generation.

## [1.9.0] - 2026-06-26
### Added
- **UI Internationalization (中/英)**: New `wtfCommit.uiLanguage` setting (`en` / `zh`). All extension UI — buttons, prompts, notifications, warnings — now localizes independently of the commit-message language. Chinese users get a fully localized experience.
- **Error Response Sanitization**: Provider error bodies shown to the user are trimmed and redacted (strips echoed `sk-...` keys, `Bearer` tokens, `x-goog-api-key` values) to avoid leaking credentials back in error messages.

### Changed
- **Actionable Auto-Push-Without-Commit Warning**: When Auto Push is on but Auto Commit is off, the warning now offers an "Open Settings" action instead of a fleeting status-bar message.
- **Push Progress With Context**: The push progress notification and success message now include the remote/branch (e.g. `origin/main`) when available.
- **Multi-Repository Memory**: With multiple Git repos open, WTF Commit now remembers the last-used repository and reuses it (instead of showing the picker every time) until you switch.
- **Intent Preservation**: If generation fails, is cancelled, or returns an empty message, the text you had typed in the SCM input box is restored so you can retry without retyping your hint. A successful generation is never clobbered.

## [1.8.0] - 2026-06-25
### Changed
- **Internal Refactor & Test Coverage**: Extracted push-failure classification (`src/push-failure.ts`) and streaming/`maskApiKey` helpers (`src/ui.ts`) out of `extension.ts` so the core logic is unit-testable. Added `push-failure.test.ts` and `ui.test.ts`. The extension entry now loads cleanly with all imports resolved.

## [1.7.0] - 2026-06-25
### Changed
- **Smarter Retry Backoff**: Retries now use exponential backoff with equal jitter (instead of fixed linear delays), and respect the server's `Retry-After` header on 429/503 responses to avoid re-hitting rate limits.
- **Stricter Conventional-Commit Validation**: The validator now accepts the `revert:` type and checks the 72-character subject-line limit. When AI Repair is offered, it receives a specific reason (e.g. "first line is 90 characters") instead of a generic format message, and the post-repair warning lists exactly which issues remain.
- **Stronger Message Normalization**: Strips bold/italic/inline-code wrapping and blockquote prefixes that some models add around the whole message, plus interior code-fence lines.
- **Full Reasoning Trace**: All `reasoning_details` segments are now joined (previously only the first was kept), so DeepSeek/o-series thinking traces aren't truncated in the log.

## [1.6.0] - 2026-06-25
### Added
- **Streaming Preview in SCM Input Box**: The commit message now streams live into the Source Control input box as the AI generates it, so you can watch the draft form and cancel early if it goes off track. The progress notification is throttled to avoid flicker.
- **Non-Destructive Set API Key**: Setting an API key for a provider no longer forcibly switches your active provider. You're asked whether to switch, and the picker shows a masked key hint (e.g. `sk-1••••wxyz`) so you can tell keys apart.
- **"Don't Remind Me" for Mixed-Stage Warning**: The recurring "staged and unstaged changes detected" prompt now offers a Don't Remind Me option (persisted).
- **Friendlier First-Run Guidance**: The welcome prompt no longer permanently dismisses itself if you close it or click Set API Key — only an explicit "Don't Show Again" hides it for good, so a slip no longer buries the setup nudge forever.

## [1.5.0] - 2026-06-25
### Added
- **Status Bar Toggle**: New `wtfCommit.showStatusBarItem` setting to hide the status bar button.
- **Changelog Popup Toggle**: New `wtfCommit.changelogPopup` setting to disable the post-update changelog notification.
- **Truncation Warnings**: New `wtfCommit.warnOnTruncatedDiff` setting; the extension now warns when a large diff is summarized or when untracked files are omitted due to limits.
- **Auto-Push Safety Net**: New `wtfCommit.confirmAutoPush` setting that asks for an extra confirmation before pushing, so one-keystroke auto-push flows can't surprise you.
- **Custom Diff Ignore List**: New `wtfCommit.ignorePaths` setting to exclude additional files/directories/extensions (e.g. `generated`, `*.snap`, `.gen.ts`) from the AI context.
- **Configurable Diff Limits**: New `wtfCommit.maxDiffChars` and `wtfCommit.maxUntrackedFiles` settings to tune how much context is sent to the AI.
- **Show Output Command**: New `WTF Commit: Show Output` command to open the extension log channel for troubleshooting.

## [1.4.2] - 2026-06-24
### Changed
- **Package Privacy Guard**: Expanded VSIX exclusions for environment files, credentials, private keys, development metadata, and other non-runtime files.
- **Package Allowlist Audit**: Packaging now fails if any file outside the approved runtime and documentation allowlist would enter the VSIX.

## [1.4.1] - 2026-06-24
### Changed
- **Marketplace Badges**: Replaced the low-signal GitHub Stars badge with VS Code compatibility and Gemini 3.5 Flash support badges.
- **Release Workflow**: Added source commit and remote push steps so repository code stays aligned with each Open VSX release.

## [1.4.0] - 2026-06-24
### Changed
- **Native Gemini Integration**: Replaced the OpenAI-compatible Gemini endpoint with Google's native Interactions REST API, including native authentication, request/response mapping, SSE streaming, and `minimal` thinking for lower latency.
- **Gemini Default Update**: Updated the default Gemini model to `gemini-3.5-flash` and the base URL to `https://generativelanguage.googleapis.com/v1beta`.
- **Safer AI Context**: Sensitive credential files are excluded from model context, and common tokens, secret assignments, and private keys are redacted from diffs.
- **Consistent Auto Commits**: Smart Stage now stages before generation and verifies the staged snapshot immediately before committing, preventing later edits from entering an unrelated commit.
- **Provider Configuration Isolation**: Built-in providers no longer inherit the Custom provider's global endpoint or model settings, avoiding incompatible protocol combinations.
- **Bounded Retry Flow**: Requests only retry transient failures and now share one overall timeout instead of resetting the timeout for every attempt.
- **More Representative Large Diffs**: Large change sets allocate context across files instead of only sending the beginning of the combined diff.
- **Smaller Generation Budget**: Commit message output is capped at 512 tokens to reduce unnecessary latency and cost.

## [1.3.3] - 2026-06-04
### Changed
- **Safer Mixed Change Flow**: When staged and unstaged changes both exist, generation now confirms that only staged changes will be used before calling the model.
- **Clearer Auto Push Feedback**: If Auto Push is enabled without Auto Commit, the extension now explains the dependency instead of silently ignoring the push setting.
- **More Accurate Streaming Errors**: Streaming generation now reports cancellation and timeout cases with the correct error category instead of a generic network failure.
- **Repair Failure Recovery**: If AI Repair fails, the original generated message stays in the Source Control input box for manual editing.

## [1.3.2] - 2025-05-15
### Fixed
- **Package Cleanup**: Removed stale temporary files accidentally included in the v1.3.1 VSIX.

## [1.3.1] - 2025-05-15
### Changed
- **New Icon**: Replaced the dark-background icon with a clean sparkle icon on transparent background for better visibility across all VS Code themes.

## [1.3.0] - 2025-05-15
### Added
- **Status Bar Button**: A persistent `$(sparkle) WTF` button in the status bar for one-click commit message generation — no need to remember the shortcut.
- **First-Use Guidance**: New users are greeted with a welcome notification prompting them to set up an API key, instead of discovering the requirement only after triggering generation.

### Changed
- **Keybinding Always Available**: Removed the `editorTextFocus` restriction from `Cmd+Alt+G` / `Ctrl+Alt+G`. The shortcut now works from anywhere — including the Source Control panel.
- **Node Types Upgraded**: `@types/node` upgraded from `16.x` to `18.x`, matching the VS Code extension host runtime.
- **Stronger ESLint Rules**: Added `no-explicit-any`, `no-unused-vars`, `consistent-type-imports`, `prefer-const`, `no-console`, and `no-duplicate-imports` rules with type-aware linting.
- **Cleaner VSIX Package**: `.vscodeignore` now explicitly excludes `.env.example`, `.DS_Store`, `.git/`, and `assets/icon-drafts/`.

## [1.2.1] - 2025-05-15
### Changed
- **Temperature Default**: Changed default temperature from `0.7` to `1.0`, aligning with recommendations from Gemini, DeepSeek, and other modern model providers.
- **Removed MiniMax Provider**: MiniMax has been removed from the built-in provider list. Users who need MiniMax can still use the Custom provider with their own Base URL and model.
- **Automatic Retry**: Network errors and transient API failures (5xx, timeouts) now retry up to 2 times with exponential backoff, reducing false failures on flaky connections.
- **Modular Filter Layer**: Extracted path filtering and binary detection into a dedicated `filters.ts` module for better testability and reuse.
- **Improved Config Errors**: Missing Base URL or Model for Custom provider now shows actionable guidance pointing to the correct settings path.

### Added
- **Binary Detection Tests**: 5 new unit tests for the `isLikelyBinary` utility (total: 41 tests).

## [1.2.0] - 2025-05-13
### Added
- **Streaming Output**: LLM responses now stream in real-time via SSE, showing generation progress as it happens. Significantly reduces perceived latency, especially with reasoning models.
- **Configurable Temperature**: New `wtfCommit.temperature` setting (default `0.7`) gives users control over generation creativity. Previously hardcoded at `1.0`.
- **Unit Test Suite**: Added 36 unit tests covering commit message normalization, Conventional Commits validation, URL endpoint building, and diff path filtering. New `test:unit` script for fast local testing.

### Changed
- **Stricter TypeScript Checks**: Enabled `noImplicitReturns`, `noFallthroughCasesInSwitch`, and `noUnusedParameters` for better code safety.
- **Codebase Cleanup**: Removed dead empty files (`src/llm.ts`, `src/llm/index.ts`) and stale build artifacts.

## [1.1.0] - 2026-05-13
### Changed
- **Gemini Model GA Update**: Updated default Gemini model from `gemini-3.1-flash-lite-preview` to `gemini-3.1-flash-lite` following the model's General Availability release.

## [1.0.9] - 2026-04-29
### Changed
- **Runtime Request Compatibility**: Replaced the global `fetch` call with a Node `http`/`https` request path and aligned Node types with the supported VS Code extension host range.
- **Smarter Staged Diff Handling**: When staged changes exist, generated messages now stay focused on staged content instead of mixing in unrelated untracked files.
- **Safer Untracked File Context**: Added binary detection and broader generated-file filtering before untracked file content is sent to the model.
- **Provider Type Safety**: Tightened provider typings so built-in provider names are checked as explicit string literals.
- **Smaller Marketplace Icon**: Resized the PNG icon from 1024x1024 to 256x256, reducing package size while keeping a crisp marketplace image.

## [1.0.8] - 2026-04-29
### Changed
- **Refined Marketplace Icon**: Replaced the extension logo with a simpler abstract commit-and-sparkle mark for clearer marketplace recognition.
- **Default Model Refresh**: Updated provider defaults to DeepSeek `deepseek-v4-flash`, MiniMax `MiniMax-M2.7`, Moonshot/Kimi `kimi-k2.6`, and GLM `glm-5.1`.

## [1.0.7] - 2026-04-12
### Fixed
- **Push Success Notification Restored**: Auto-push now shows a clear VS Code information notification again after a successful push, alongside the status bar success signal.

## [1.0.6] - 2026-04-12
### Changed
- **Notification Hierarchy Refresh**: Success and passive states now use status bar feedback with clearer codicon symbols, making commit creation, commit success, push progress, push success, cancellation, and empty-diff states easier to scan.
- **Cleaner Commit Confirmation**: Auto-commit confirmation now uses a modal title plus detail area for the generated message, making long commit messages easier to review before execution.
- **Faster Multi-Repo Picking**: Repository selection now shows the folder name first and the full path as supporting context, which improves scan speed in multi-root workspaces.

## [1.0.5] - 2026-04-12
### Fixed
- **Auto Push False Failures**: Auto-push no longer reports a hard failure when the underlying `git push` succeeds but VS Code's follow-up repository refresh throws an error.
- **Safer Push Recovery**: The `Undo Commit` action is now withheld for post-push refresh failures to avoid encouraging a local undo after the commit may already be on the remote.
- **Clearer Git Diagnostics**: Git operation errors now surface the underlying command and `stderr` output instead of the generic `Failed to execute git` message when available.

## [1.0.4] - 2026-03-25
### Changed
- **Package Cleanup**: Excluded the entire `scripts/` directory from both the repository package and the published VSIX, and moved Open VSX publishing to an inline release command.

## [1.0.3] - 2026-03-25
### Added
- **Zero-Config Intent Hint**: If you type a short hint in the Source Control input box before generation, WTF Commit now uses it as an intent cue so the resulting message stays focused on what you meant to commit.
- **AI Repair Action**: When a generated title does not look like a Conventional Commit, the extension now offers an `AI Repair` action to quickly rewrite the message without leaving the flow.

### Changed
- **Cleaner Diff Context**: Diff filtering now omits more non-code noise up front, including lockfiles, assets, common build outputs, and oversized file patches while still preserving useful file-level context for the model.

## [1.0.2] - 2026-03-06
### Changed
- **Settings Overhaul**: Simplified the extension configuration page by consolidating 16 separate AI provider Base URL/Model settings into a single `wtfCommit.providerOverrides` JSON configuration block, drastically reducing UI clutter.

## [1.0.1] - 2026-03-04
### Fixed
- **Engine Compatibility**: Cleaned up `activationEvents` warnings by explicitly targeting the VS Code `^1.75.0` engine.

## [1.0.0] - 2026-03-04
### Added
- **Interactive Commit Flow**: Introduce an 'Edit in Input Box' action during the auto-commit confirmation dialog, letting users seamlessly review and tweak AI-generated messages before committing.
- **Smart Diff Scaling**: Intelligently skips unhelpful `lock` files in diffs preventing token overrun on massive commits, and keeping the logic strictly focused on your source changes.
- **Extended Reasoner Timeout**: Deep-thinking models (e.g., DeepSeek Reasoner, MiniMax) automatically receive double the timeout allocation (up to 90s) to prevent generation failures.

### Changed
- **Architecture Overhaul**: Internal codebase rewritten and split into modular domains (`git`, `llm`, `diff`, `config`) ensuring better long-term reliability and maintainability.

## [0.2.8] - 2026-03-04
### Changed
- **Default Model Update**: Updated default model for Gemini to `gemini-3.1-flash-lite-preview`.

## [0.2.7] - 2026-03-04
### Added
- **Provider-specific Configuration**: Added independent `Base URL` and `Model` settings for each AI provider. Switching providers now correctly maintains their respective custom values without interference.

## [0.2.6] - 2026-02-19
### Added
- **UI Enhancement**: Improved the provider selection menu (`Set API Key`) to display API key setup status and current provider indicator.

## [0.2.5] - 2026-02-19
### Added
- **New AI Provider**: Added **MiniMax** with support for separate reasoning split (`MiniMax-M2.5`). Reasoning/Thinking process is logged to the `WTF Commit` output channel.

### Changed
- **Kimi Model Update**: Updated default model for Moonshot (Kimi) to `kimi-k2-turbo-preview` for enhanced performance.

## [0.2.4] - 2026-02-18
### Changed
- **API Optimization**: Increased default temperature to `1.0` and `max_tokens` to `1024` for better response quality and compatibility.

## [0.2.3] - 2026-02-18
### Changed
- **Default Models Update**: Updated default model for Moonshot to `kimi-k2.5` and GLM to `glm-5`.

## [0.2.2] - 2026-02-10
### Added
- **Cancelable Generation**: The commit-generation progress notification now supports cancellation.
- **Diagnostic Logging**: Added a dedicated `WTF Commit` output channel to help troubleshoot runtime/API issues.

### Changed
- **Command Registration**: Added `WTF Commit: Set API Key` to command contributions and activation events.
- **Untracked Diff Optimization**: Added limits for large untracked files and long file content when building pseudo-diff.

### Fixed
- **Request Reliability**: Added timeout handling and clearer error categories for authentication, rate limit, timeout, network, and invalid API responses.
- **Message Normalization**: Automatically strips accidental markdown fences and surrounding blank lines in generated commit messages.

## [0.2.1] - 2026-02-09
### Changed
- Updated OpenRouter default model to `openrouter/free` while keeping the OpenAI-compatible base URL as `https://openrouter.ai/api/v1`.

## [0.2.0] - 2026-02-04
### Changed
- **Default Model Update**: Updated the default OpenAI model to `gpt-5-nano`.

### Fixed
- **Improved Error Handling**: Fixed misleading error messages during Git operations. Now displays specific error messages for each stage:
  - `Failed to stage changes` for `git add` errors
  - `Failed to commit` for `git commit` errors
  - `Commit successful, but push failed` for `git push` errors

## [0.1.8] - 2026-01-18
### Changed
- **Package Optimization**: Excluded `UPDATEFLOW.md` and `test` files from the final extension package (VSIX) to reduce size and remove development-only files.

## [0.1.7] - 2026-01-18
### Fixed
- **Support for Untracked Files**: Fixed the "No diff content found" error when only new (untracked) files are present. The extension now intelligently reads content from these files and generates a pseudo-diff for AI processing.

## [0.1.6] - 2026-01-18
### Added
- **Optimization for Large Refactors**: Improved support for large commits (e.g., massive file moves or renames). If the diff exceeds 20,000 characters, the extension now provides a high-level summary of the changes and directory statistics to prevent API context length errors while maintaining generation accuracy.

## [0.1.5] - 2026-01-18
### Fixed
- **Thinking Tag Filter**: Automatically strips `<think>...</think>` tags from AI responses. This fixes the issue where models with Chain-of-Thought reasoning (e.g., DeepSeek-R1, MiniMax-M2.1) would include their reasoning process in the commit message. ([#1](https://github.com/codertesla/wtf-commit/issues/1))

## [0.1.4] - 2026-01-17
### Added
- New AI provider: **OpenRouter** with default model `mistralai/devstral-2512:free`.
  - Supports a wide range of models via the OpenRouter API.
  - Pre-configured with a high-performance free coding model.

## [0.1.3] - 2026-01-15
### Changed
- **Repository Cleanup**: Removed developer-specific configuration files (`.npmrc`, `.vscode/settings.json`) for better open source practices
- **Updated .gitignore**: Added rules to ignore `.npmrc` and `.vscode` personal settings while preserving shared configurations (`launch.json`, `tasks.json`, `extensions.json`)

## [0.1.2] - 2026-01-14
### Added
- **Provider Info in Notifications**: The active AI provider (e.g., [OpenAI], [GLM]) is now displayed in the generation progress and confirmation dialogs, making it clear which model is being used.

## [0.1.1] - 2026-01-14
### Fixed
- **Provider Auto-Selection**: Automatically switches the active provider when a new API Key is set via the command palette. This ensures users don't see "OpenAI key not set" errors after configuring a different provider (e.g., GLM).

## [0.1.0] - 2026-01-13
### Added
- New AI provider: **Gemini** (Google) with default model `gemini-2.5-flash-lite`.
  - Uses Google's OpenAI-compatible endpoint for seamless integration.

## [0.0.10] - 2026-01-12
### Added
- New configuration `wtfCommit.smartStage`:
  - Prevents accidental commits by allowing users to disable auto-staging when the staging area is empty.
  - Default is `true` (maintain existing behavior).
  - If set to `false`, an error will be shown if you try to commit with an empty staging area.

## [0.0.9] - 2026-01-12
### Added
- Enhanced Multi-language support:
  - New presets: 简体中文, 繁体中文, Japanese, Classical Chinese (文言文).
  - Custom Language support: Select "Custom" and enter any target language (e.g., "French", "Emoji only").
- Dynamic prompt injection: Removed hardcoded language logic for better flexibility.

## [0.0.8] - 2026-01-12
### Fixed
- Progress notification: The "Generating commit message..." notification now disappears immediately after generation, even if awaiting user confirmation for auto-commit.

## [0.0.7] - 2026-01-12
### Fixed
- API URL concatenation: Prevents duplicate `/chat/completions` path when Custom provider URL already includes it.

## [0.0.6] - 2026-01-12
### Added
- Multi-root workspace support: Automatically detects and uses the repository of the active file.
- Repository selection dialog when working with multiple Git repositories.

### Changed
- Moved changelog notification to Unreleased section for better tracking.

## [0.0.5] - 2026-01-12
### Added
- Multi-provider support (OpenAI, DeepSeek, Moonshot, GLM, Custom).
- Secure API key storage using `SecretStorage`.
- Enhanced configuration management with refined defaults.

## [0.0.4] - 2026-01-12
### Added
- Repository field in `package.json` for VSCE compliance.
- Chinese translation of README.

## [0.0.3] - 2026-01-12
### Added
- Auto-commit and Auto-push features.
- Keyboard shortcuts (`cmd+alt+g` / `ctrl+alt+g`).
- Confirmation dialog before auto-committing.

## [0.0.2] - 2026-01-12
### Added
- Language support (English and Chinese).
- Configurable AI prompt for more granular control.

## [0.0.1] - 2026-01-12
### Added
- Initial release of AI-powered Git commit message generator.
