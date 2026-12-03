import { createRequire } from 'node:module';
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const require = createRequire(import.meta.url);
const { PROVIDER_MANIFEST, BUILT_IN_PROVIDER_NAMES, DEFAULT_PROVIDER } = require(
  path.join(root, 'out/provider-manifest.js')
);
const start = '<!-- provider-manifest:start -->';
const end = '<!-- provider-manifest:end -->';
const write = process.argv.includes('--write');
let failed = false;

for (const filename of ['README.md', 'README_zh.md']) {
  const filepath = path.join(root, filename);
  const content = readFileSync(filepath, 'utf8');
  const pattern = new RegExp(`${escapeRegex(start)}[\\s\\S]*?${escapeRegex(end)}`);
  if (!pattern.test(content)) {
    throw new Error(`${filename} is missing provider manifest markers.`);
  }
  const header = filename === 'README.md'
    ? '| Provider | Default Model | Default Base URL |'
    : '| 服务商 (Provider) | 默认模型 (Model) | 默认 Base URL |';
  const rows = [
    header,
    '|----------|---------------|-----------------|',
    ...BUILT_IN_PROVIDER_NAMES.map((name) => {
      const entry = PROVIDER_MANIFEST[name];
      return `| **${name}** | \`${entry.model}\` | \`${entry.baseUrl}\` |`;
    }),
    '| **Custom** | - | - |',
  ].join('\n');
  const expectedBlock = `${start}\n${rows}\n${end}`;
  const next = content.replace(pattern, expectedBlock);
  if (next === content) {
    continue;
  }
  if (write) {
    writeFileSync(filepath, next);
  } else {
    failed = true;
    process.stderr.write(`${filename} provider table is stale. Run pnpm docs:providers:write.\n`);
  }
}

const packageJson = JSON.parse(readFileSync(path.join(root, 'package.json'), 'utf8'));
const providerSetting = packageJson.contributes.configuration[0].properties['wtfCommit.provider'];
const expectedNames = [...BUILT_IN_PROVIDER_NAMES, 'Custom'];
if (JSON.stringify(providerSetting.enum) !== JSON.stringify(expectedNames)
    || providerSetting.default !== DEFAULT_PROVIDER) {
  failed = true;
  process.stderr.write('package.json provider enum/default does not match provider-manifest.ts.\n');
}

if (failed) {
  process.exitCode = 1;
} else {
  process.stdout.write('Provider manifest, package configuration, and README tables are synchronized.\n');
}

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}
