[English](README.md) | 简体中文

# WTF Commit

[![Visual Studio Marketplace Version](https://badgen.net/vs-marketplace/v/CoderTesla.wtf-commit)](https://marketplace.visualstudio.com/items?itemName=CoderTesla.wtf-commit)
[![Visual Studio Marketplace Installs](https://badgen.net/vs-marketplace/i/CoderTesla.wtf-commit)](https://marketplace.visualstudio.com/items?itemName=CoderTesla.wtf-commit)
[![Open VSX Downloads](https://img.shields.io/open-vsx/dt/codertesla/wtf-commit)](https://open-vsx.org/extension/codertesla/wtf-commit)
[![License](https://img.shields.io/github/license/codertesla/wtf-commit)](https://github.com/codertesla/wtf-commit)

[GitHub](https://github.com/codertesla/wtf-commit) · [VS Marketplace](https://marketplace.visualstudio.com/items?itemName=CoderTesla.wtf-commit) · [Open VSX](https://open-vsx.org/extension/codertesla/wtf-commit) · [插件介绍页](https://codertesla.github.io/wtf-commit/index-zh.html)

**AI 自动生成 Commit 消息，一键提交。**

WTF Commit 读取你的 `git diff`，即刻生成符合规范的约定式提交信息（如 `feat: add dark mode`），流式写入输入框并自动 Commit；开启 Auto Push 后，同一次按键就能推到远程。不必手敲模板，也不用切出编辑器。

**流水线：** `git diff → 快捷键 → 流式生成 → 自动 commit →（可选）push`

| 维度 | 说明 |
|:---|:---|
| **开箱可用** | 只需粘贴一次 API Key。默认 DeepSeek，国内直连、免订阅按量付费 |
| **生成即提交** | 默认自动 Commit；开启 Auto Push 后，按一次键走完「生成 → 提交 → 推送」 |
| **自带密钥** | 支持 DeepSeek、OpenCode Go、Gemini、OpenAI、OpenRouter 或本地 Ollama |
| **按量或订阅** | 既可按量计费（单次低至 $0.0008），也可直接抵扣 OpenCode Go 月度额度 |
| **多编辑器** | 适配 VS Code、Cursor 与 VSCodium。MIT 开源，配置随账号漫游 |

**已安装？** 直接看 [① 配置 AI](#-配置-ai只需一次)（约 1 分钟）→ [② 日常使用](#-日常使用每次提交)。

### 安装方式

| 编辑器 | 如何安装 | 更新 |
|--------|----------|------|
| **VS Code** | 扩展市场搜索 **`WTF Commit`** → 安装（[Marketplace 页面](https://marketplace.visualstudio.com/items?itemName=CoderTesla.wtf-commit)） | **自动更新**（微软市场） |
| **Cursor / VSCodium** | 扩展市场搜索 **`WTF Commit`** → 安装（[Open VSX](https://open-vsx.org/extension/codertesla/wtf-commit)） | **自动更新**（Open VSX） |

**VSIX（可选 / 离线）：** 从 [GitHub Releases](https://github.com/codertesla/wtf-commit/releases) 或上述市场下载 `.vsix`，打开扩展视图 → **⋯** → **从 VSIX 安装…**，或直接拖入「已安装」列表。手动安装的 VSIX 不会自动更新；条件允许时优先走扩展市场。

## ① 配置 AI（只需一次）

默认配置即可开工：**Provider = DeepSeek**，你只需要一个 Key。

1. **安装** — 在编辑器扩展视图搜索 **`WTF Commit`**（VS Code 或 Cursor）。
2. **设置 API Key** — 命令面板 → **`WTF Commit: Set API Key`**，然后：
   - 第一项是**当前服务商**（会标明是否已存 Key）；要换别家，选 **选择其他服务商…**。
   - 首次配置会弹出向导：已有 Key 直接在 **我已有 Key，开始粘贴** 回车；还没有就选 **打开申请页** —— 浏览器打开后向导留在原地，拿到 Key 回来直接粘贴。
   - 粘贴时输入框自动遮罩并做实时校验（可拦下复制不全、混入空格等常见失误）；保存后状态栏会回显掩码（如 **`sk-ab••••wxyz`**）供核对。
   - 若填写的是**其他服务商**的 Key，会提示是否**切换 Provider**。
3. 获取 API Key：[DeepSeek API keys](https://platform.deepseek.com/api_keys)（扩展内也可直接跳转）。

> 随时切换服务商：运行 `Set API Key` 选 **选择其他服务商…**，或在设置里修改 **Provider**。使用内置服务商时，**Model** 留空即可。

## ② 日常使用（每次提交）

**执行逻辑：** 优先读取暂存区（`staged`）；若暂存区为空且开启 Auto Commit，自动暂存工作区改动，生成约定式信息并本地提交（Auto Push 默认关闭）。

1. 保存代码改动（推荐先 `git add` 目标文件）。
2. 按下生成快捷键 — 提交信息流式写入输入框，随后自动 **commit**。
3. 需要同步远程时再 push — **Auto Push 默认关闭**。

**默认快捷键：** `Cmd+Alt+G`（Mac）/ `Ctrl+Alt+G`（Windows/Linux）。

**自定义快捷键：** 键位可自由重绑。许多 Cursor 用户习惯**连按两次 `Cmd+G` / `Ctrl+G`**：

1. 打开键盘快捷键设置（`Cmd+K Cmd+S` / `Ctrl+K Ctrl+S`）。
2. 搜索 **`WTF Commit: Generate`**。
3. 双击条目 → **连按两次 `Cmd+G`**（Windows/Linux 连按两次 `Ctrl+G`）→ 回车确认。

**一键直推（可选）：** 在设置中开启 **Auto Push**。初期建议保留 **Confirm Before Push**（推送前确认），顺手后关掉，即可按一次键走完「生成 → 提交 → 推送」。

其它入口：源代码管理标题栏的 ✨ 图标，或命令面板 → **`WTF Commit: Generate`**。

> 想先审阅再提交？关闭 **Auto Commit**，生成的提交信息会留在输入框里等你修改。

## 最新更新（v1.21.0）

- **流式输出不再乱码**：跨网络包被切开的中文、emoji 等多字节字符现在能正确解码，实时预览和最终提交信息都不会出现 `�`。
- **启动即可用**：VS Code 启动后状态栏按钮和首次使用引导立即出现（仅在打开 Git 仓库时显示按钮）。
- **Auto Commit 更稳妥**：自动暂存的文件数会写进提交成功提示，清单记录在输出面板；暂存区一致性校验更轻量，大文件也不受影响；Git 调用遵循 `git.path` 设置。
- **支持 Gemini 4**：Gemini 4 系列自动使用 `low` 思考等级。
- **重试更合理**：服务端要求较长等待时直接提示剩余秒数，不再提前重试；重试时预览文本不再重复叠加。

> 完整历史见 [CHANGELOG](CHANGELOG.md)。

## 功能特性

- **约定式提交** — 自动输出 `feat` / `fix` / `docs` 等规范格式，带本地校验与一键 AI 修复。
- **智能读取 diff** — 优先读取暂存区；开启 Auto Commit 且暂存区为空时，自动暂存工作区改动。
- **意图感知** — 预先写在 SCM 输入框里的草稿会直接作为提示词，不必另开弹窗。
- **流式预览** — 生成过程实时写入输入框，边出字边看。
- **自动提交与推送** — 可选单键全流程，推送前支持弹窗确认。
- **多语言输出** — 支持英文、简体中文、繁体中文、日语、文言文或 **Custom** 自定义。
- **兼容任意端点** — 内置主流服务商，也可用 **Custom** 接入 Ollama 或中转服务。
- **自由改键** — 默认 `Cmd+Alt+G` / `Ctrl+Alt+G`，支持连击键位（如双击 `Cmd+G`）。

---

## 进阶教程

### 1. 插件设置
打开 VS Code **设置**（`Cmd+,`），搜索 `WTF Commit`。设置项分为 **WTF Commit**（基础）与 **WTF Commit › Advanced**（高级）。

**基础设置：**

| 设置项 | 说明 |
|--------|------|
| **Commit Message Language** | 生成的提交信息语言。 |
| **Provider** | AI 服务商（默认 DeepSeek）。 |
| **Auto Commit** | **默认开启** — 生成后自动 commit；关闭则只填入输入框，由你手动提交。 |
| **Auto Push** | **默认关闭** — 自动提交后推送远程（需同时开启 Auto Commit）。 |
| **Confirm Before Push** | **默认开启** — 自动推送前弹框确认；关掉即可无确认直推。 |

**高级设置：** Custom 模式的 Base URL / Model、Provider Overrides、忽略路径与状态栏图标开关。

> 插件界面语言跟随 VS Code（`vscode.env.language`）：`zh*` 显示中文，其余显示英文。仅在 `settings.json` 中提供的进阶项：`wtfCommit.prompt`，以及 Commit Message Language 设为 `Custom` 时的 `wtfCommit.customCommitMessageLanguage`。

### 2. 自定义模型与端点
接入任意 OpenAI 兼容端点（如本地 Ollama）：

1. 在设置中将 **Provider** 设为 `Custom`。
2. 在 **WTF Commit › Advanced** 中填写 **Base URL**（如 `http://localhost:11434/v1`）。
3. 填写 **Model**（如 `llama3`）。

若要覆写内置服务商的端点或模型，请使用 **Provider Overrides**，不要修改全局 Base URL / Model。

### 3. 自定义提交语言
需要让 AI 用特定语言或风格（如法语、粤语或纯 Emoji）生成提交信息：

1. 将 **Commit Message Language** 设为 `Custom`。
2. 在 `settings.json` 中指定目标语言，例如：

```json
{
  "wtfCommit.commitMessageLanguage": "Custom",
  "wtfCommit.customCommitMessageLanguage": "Emoji only"
}
```

---

## 支持的服务商与模型

**默认值概念区分：**

| 术语 | 含义 |
|------|------|
| **默认服务商** | **DeepSeek** — 首次安装时默认启用。纯按量付费、免订阅，国内网络直连，支持微信/支付宝充值。 |
| **服务商默认** | 每个内置 Provider 自带的默认 **Model** 与 **Base URL**（见下表）。仅在选中该 Provider 且未配置 **Provider Overrides** 时生效。 |
| **场景推荐** | 针对提交信息生成场景的选型建议（见[如何选型](#提交信息场景如何选型)）— DeepSeek 与 OpenCode Go 均推荐，与「默认服务商」不是同一概念。 |

**各服务商默认模型**（**Base URL** 和 **Model** 留空时生效）：

<!-- provider-manifest:start -->
| 服务商 (Provider) | 默认模型 (Model) | 默认 Base URL |
|----------|---------------|-----------------|
| **DeepSeek** | `deepseek-flash` | `https://api.deepseek.com` |
| **OpenCode Go** | `deepseek-v4.1-flash` | `https://opencode.ai/inference/go/openai/v1` |
| **Gemini** | `gemini-3.5-flash-lite` | `https://generativelanguage.googleapis.com/v1beta` |
| **OpenAI** | `gpt-6-luna` | `https://api.openai.com/v1` |
| **OpenRouter** | `openrouter/free` | `https://openrouter.ai/api/v1` |
| **Custom** | - | - |
<!-- provider-manifest:end -->

### 获取 API Key

| 服务商 | 获取 API Key |
|--------|-------------|
| **DeepSeek** | [platform.deepseek.com/api_keys](https://platform.deepseek.com/api_keys) |
| **OpenCode Go** | [订阅 / 获取 Key](https://opencode.ai/go?ref=J9E8732NMP) · [定价文档](https://opencode.ai/docs/zh-cn/go) |
| **Gemini** | [aistudio.google.com/api-keys](https://aistudio.google.com/api-keys) |
| **OpenAI** | [platform.openai.com/api-keys](https://platform.openai.com/api-keys) |
| **OpenRouter** | [openrouter.ai/keys](https://openrouter.ai/keys) |

> 其它 OpenAI 兼容 API（MiMo、GLM、Z.AI、NVIDIA NIM、中转等）：将 **Provider** 设为 **Custom**，在 Advanced 填写 **Base URL** 与 **Model**；或直接经由 **OpenRouter** 路由。需要挑选聚合/中转网关可参考 [AI 中转站介绍](https://shuita.xyz/relay)。

### 提交信息场景如何选型

生成 Git 提交信息讲究响应快、格式稳，轻量模型最趁手：

- **国内直连 · 按量付费（默认）** → **DeepSeek** (`deepseek-flash`)
  - 免订阅、无月租门槛，支持微信/支付宝充值，单次生成约 $0.0008。
  - 原生关闭长思考，输出干脆，对中文语境与 Conventional Commits 把握准确。
- **订阅配额 · 海外节点（推荐）** → **OpenCode Go** (`deepseek-v4.1-flash`)
  - 适合已订阅 [OpenCode Go](https://opencode.ai/go?ref=J9E8732NMP) 的开发者。
  - 全球多节点低延迟，消耗直接计入 Go 月度额度（$10 套餐含每月 **$100** 的 DeepSeek V4.1 Flash 额度）。
- **免费配额 · 官方接口** → **Gemini** (`gemini-3.5-flash-lite`)
  - Google AI Studio 提供免费额度（按项目动态限流，可在 AI Studio 控制台查看）；走原生 Interactions REST API，首字响应快。
- **OpenAI 密钥 · 极低延迟** → **OpenAI** (`gpt-6-luna`)
  - 调用 OpenAI 官方端点并将推理强度设为 `none`，兼顾速度与低 token 消耗。
- **私有部署 · 自由网关** → **Custom** 或 **OpenRouter**
  - 可指向本地 Ollama、局域网服务，或通过 `openrouter/free` 零成本试跑；如需第三方聚合服务，也可参考 [AI 中转站介绍](https://shuita.xyz/relay)。

**DeepSeek 与 OpenCode Go（同源模型）：** DeepSeek 使用 `deepseek-flash`，Go 文档标注 `deepseek-v4.1-flash`，两者均路由至 V4.1 Flash，标价一致（闲时输入 **$0.15** / 输出 **$0.60**，高峰输入 **$0.30** / 输出 **$1.20** / 百万 tokens）。Go 订阅价 **$10/月**，含 **$100/月** DeepSeek V4.1 Flash 额度（Go Plus **$40/月** → **$200/月**），约合订阅费的 10 倍等值用量（见 [Go 定价](https://opencode.ai/docs/zh-cn/go)）。未订阅且用量轻时，DeepSeek 免月租且国内直连更省心；已有 Go 订阅，提交可直接走订阅额度。

**价格对比**（美元 / 百万 tokens，输入按未命中缓存计价）：

| 服务商 | 模型 | 输入 | 输出 | 约单次成本† | 说明 |
|--------|------|-----:|-----:|------------:|------|
| **OpenRouter** | `openrouter/free` | $0 | $0 | ~$0 | 免费试用；速度与底层模型会轮换 |
| **DeepSeek** | `deepseek-flash` | $0.15 / $0.30* | $0.60 / $1.20* | ~$0.0008 / ~$0.0017* | **默认** — V4.1 Flash 按量付费，闲时 5 折 |
| **OpenCode Go** | `deepseek-v4.1-flash` | $0.15‡ / $0.30*‡ | $0.60‡ / $1.20*‡ | ~$0.0008‡ / 额度内约 $0 | **推荐**（已有 Go 时）— $10 套餐含 **$100/月** V4.1 Flash 额度 |
| **OpenAI** | `gpt-6-luna` | $0.10 | $0.50 | ~$0.0006 | OpenAI 默认；关闭推理 |
| **Gemini** | `gemini-3.5-flash-lite` | $0.30 | $2.50 | ~$0.0019 | 备选；提供[免费额度](https://ai.google.dev/gemini-api/docs/pricing) |

* DeepSeek 与 OpenCode Go 高峰时段为 UTC 01:00–04:00 及 06:00–10:00（即北京时间工作日 09:00–12:00 与 14:00–18:00，中国法定节假日除外）；其余时段享闲时 5 折。

† 按 **约 5K 输入 + 150 输出 tokens**（典型 diff 与提交信息）估算，未计入提示词缓存。

‡ OpenCode Go 按与 DeepSeek 相同的 Flash 标价扣减月度额度（见 [Go 定价](https://opencode.ai/docs/zh-cn/go)）。在 $10 套餐 **$100/月** 额度内（Go Plus 为 $200/月），生成提交信息的边际成本约为 $0。

官方定价：[DeepSeek](https://api-docs.deepseek.com/quick_start/pricing) · [OpenCode Go](https://opencode.ai/docs/zh-cn/go) · [Gemini](https://ai.google.dev/gemini-api/docs/pricing) · [OpenAI](https://developers.openai.com/api/docs/pricing) · [OpenRouter](https://openrouter.ai/models)

> OpenRouter 的**服务商默认**为 `openrouter/free`，受免费速率限制（约 20 RPM、每日约 50 次请求；历史充值 $10 后每日约 1,000 次），底层模型会轮换。

> Gemini 通过 Google 原生 Interactions REST API（`/v1beta/interactions`）与 `x-goog-api-key` 认证，并将思考等级设为 `minimal`（Gemini 4 系列自动使用 `low`）以压低延迟。

> 从内置 MiMo / GLM / Z.AI / NVIDIA NIM 的旧版本升级时，扩展会自动将 Provider 迁至 **Custom**，并保留原有的 Base URL 与 Model。

> [!NOTE]
> **关于 Claude**：Claude 原生格式暂未支持，可通过提供 OpenAI 兼容端点的中转服务接入。

## 其它入口

- **源代码管理**标题栏 ✨ 图标 · 命令面板 **`WTF Commit: Generate`** · 自定义快捷键（见[日常使用](#②-日常使用每次提交)）。
- 随时运行 **`WTF Commit: Set API Key`** 更换密钥。

## 反馈与支持

如果 WTF Commit 帮到了你，欢迎点个 [GitHub Star](https://github.com/codertesla/wtf-commit)、在 [Open VSX](https://open-vsx.org/extension/codertesla/wtf-commit) 留条评价，或提交 [Issue](https://github.com/codertesla/wtf-commit/issues) 反馈问题与想法。

## 开源协议
MIT License.
