import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

const COMMERCIAL_SAFE_LICENSES = new Set([
  'CC-BY-SA-4.0',
  'CC-BY-SA-3.0',
  'CC-BY-4.0',
  'CC-BY-2.0-FR',
  'CC0-1.0',
  'Public-Domain',
  'Original-Fumimichi',
]);

const VALID_LEVELS = new Set(['kana', 'n5', 'n4', 'n3', 'n2', 'n1']);

function hasBalancedSimpleRuby(html) {
  if (typeof html !== 'string') return false;
  const strippedAllowed = html.replace(/<\/?(ruby|rt|strong|mark)>/g, '');
  if (/[<>]/.test(strippedAllowed)) {
    return false;
  }
  const openRuby = (html.match(/<ruby>/g) ?? []).length;
  const closeRuby = (html.match(/<\/ruby>/g) ?? []).length;
  const openRt = (html.match(/<rt>/g) ?? []).length;
  const closeRt = (html.match(/<\/rt>/g) ?? []).length;
  return openRuby === closeRuby && openRt === closeRt;
}

function parseArgs(argv) {
  let inputPath = path.join(ROOT, 'data', 'open-lexicon-sample.json');
  let outPath = null;
  let checkOnly = false;

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '--check') {
      checkOnly = true;
    } else if (arg === '--input' && argv[i + 1]) {
      inputPath = path.resolve(ROOT, argv[++i]);
    } else if (arg === '--out' && argv[i + 1]) {
      outPath = path.resolve(ROOT, argv[++i]);
    }
  }

  return { inputPath, outPath, checkOnly };
}

const { inputPath, outPath, checkOnly } = parseArgs(process.argv.slice(2));

if (!fs.existsSync(inputPath)) {
  console.error(`Open-data batch file not found: ${inputPath}`);
  process.exit(1);
}

const rawJson = fs.readFileSync(inputPath, 'utf8');
if (rawJson.includes('\u2014')) {
  console.error(`Banned U+2014 em-dash detected in ${inputPath}.`);
  process.exit(1);
}

const batch = JSON.parse(rawJson);
const errors = [];

if (!batch || typeof batch !== 'object' || Array.isArray(batch)) {
  errors.push('Batch root must be a JSON object.');
} else {
  if (typeof batch.batchId !== 'string' || !batch.batchId.trim()) {
    errors.push('Missing non-empty batchId.');
  }
  if (!Array.isArray(batch.items) || batch.items.length === 0) {
    errors.push('Batch items array must contain at least 1 item.');
  } else {
    const seenIds = new Set();
    for (let i = 0; i < batch.items.length; i++) {
      const item = batch.items[i];
      const label = `Item[${i}]`;
      if (!VALID_LEVELS.has(item.level)) {
        errors.push(`${label}: invalid volume level '${String(item.level)}'.`);
      }
      if (typeof item.sourceName !== 'string' || !item.sourceName.trim()) {
        errors.push(`${label}: missing sourceName attribution.`);
      }
      if (!COMMERCIAL_SAFE_LICENSES.has(item.license)) {
        errors.push(
          `${label}: license '${String(item.license)}' is rejected by commercial-safe gate.`
        );
      }
      const card = item.card;
      if (!card || typeof card !== 'object') {
        errors.push(`${label}: missing card object.`);
        continue;
      }
      if (!card.id || seenIds.has(card.id)) {
        errors.push(`${label}: duplicate or missing card.id '${String(card.id)}'.`);
      }
      seenIds.add(card.id);
      if (!card.headword?.trim() || !card.reading?.trim() || !card.meaningVi?.trim()) {
        errors.push(`${label} (${card.id}): headword, reading, and meaningVi are required.`);
      }
      if (!hasBalancedSimpleRuby(card.exampleRubyHtml)) {
        errors.push(`${label} (${card.id}): unsafe or unbalanced <ruby> markup in exampleRubyHtml.`);
      }
    }
  }
}

if (errors.length > 0) {
  console.error('Fumimichi Open-Data License & Schema Gate FAILED:');
  for (const err of errors) {
    console.error(`  - ${err}`);
  }
  process.exit(1);
}

const byLevel = {};
const byLicense = {};
for (const item of batch.items) {
  byLevel[item.level] = (byLevel[item.level] ?? 0) + 1;
  byLicense[item.license] = (byLicense[item.license] ?? 0) + 1;
}

if (outPath && !checkOnly) {
  const grouped = {};
  for (const item of batch.items) {
    if (!grouped[item.level]) grouped[item.level] = [];
    grouped[item.level].push(item.card);
  }
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, `${JSON.stringify(grouped, null, 2)}\n`, 'utf8');
  console.log(`Normalized open-data cards written to ${outPath}`);
}

console.log(
  `Open-Data License Gate PASSED: batch='${batch.batchId}', items=${batch.items.length}, volumes=${JSON.stringify(byLevel)}, licenses=${JSON.stringify(byLicense)}`
);
