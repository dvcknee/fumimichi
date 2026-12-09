import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

const errors = [];

function walk(dir, exts) {
  if (!fs.existsSync(dir)) return [];
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walk(full, exts));
    } else if (!exts || exts.some((ext) => entry.name.endsWith(ext))) {
      results.push(full);
    }
  }
  return results;
}

function rel(filePath) {
  return path.relative(ROOT, filePath).replace(/\\/g, '/');
}

// 1. Check AGENTS.md line count (< 60 lines) and pointer files
const agentsPath = path.join(ROOT, 'AGENTS.md');
if (!fs.existsSync(agentsPath)) {
  errors.push('Missing AGENTS.md at repository root.');
} else {
  const lineCount = fs.readFileSync(agentsPath, 'utf8').split(/\r?\n/).length;
  if (lineCount >= 60) {
    errors.push(`AGENTS.md has ${lineCount} lines (must be strictly < 60).`);
  }
}

for (const ptr of ['CLAUDE.md', 'GEMINI.md']) {
  const ptrPath = path.join(ROOT, ptr);
  if (!fs.existsSync(ptrPath) || fs.readFileSync(ptrPath, 'utf8').trim() !== '@AGENTS.md') {
    errors.push(`${ptr} must exist and contain exactly '@AGENTS.md'.`);
  }
}

// 2. Scan for banned U+2014 em-dash across source, docs, HTML, and README
const textFiles = [
  ...walk(path.join(ROOT, 'src'), ['.ts', '.tsx', '.css']),
  ...walk(path.join(ROOT, 'docs'), ['.md']),
  ...walk(path.join(ROOT, 'tests'), ['.ts']),
  path.join(ROOT, 'index.html'),
  path.join(ROOT, 'README.md'),
].filter((f) => fs.existsSync(f));

for (const file of textFiles) {
  const content = fs.readFileSync(file, 'utf8');
  if (content.includes('\u2014')) {
    errors.push(`Banned U+2014 em-dash found in ${rel(file)}.`);
  }
}

// 3. Enforce strict one-way module import boundaries and ban dangerouslySetInnerHTML
const srcFiles = walk(path.join(ROOT, 'src'), ['.ts', '.tsx']);
for (const file of srcFiles) {
  const r = rel(file);
  const content = fs.readFileSync(file, 'utf8');
  if (content.includes('dangerouslySetInnerHTML')) {
    errors.push(`Security violation in ${r}: dangerouslySetInnerHTML is banned (use <RubyText /> parser).`);
  }
  if (r.startsWith('src/client/') && content.includes('style={{')) {
    errors.push(`Style discipline violation in ${r}: inline style={{ ... }} is banned (use semantic CSS classes in styles.css).`);
  }
  const imports = [...content.matchAll(/from\s+['"]([^'"]+)['"]/g)].map((m) => m[1]);

  for (const imp of imports) {
    if (r.startsWith('src/domain/')) {
      if (
        imp.includes('react') ||
        imp.includes('hono') ||
        imp.includes('/client') ||
        imp.includes('/server') ||
        imp.includes('/content')
      ) {
        errors.push(`Boundary violation in ${r}: domain cannot import '${imp}'.`);
      }
    }
    if (r.startsWith('src/content/')) {
      if (imp.includes('react') || imp.includes('hono') || imp.includes('/client') || imp.includes('/server')) {
        errors.push(`Boundary violation in ${r}: content cannot import '${imp}'.`);
      }
    }
    if (r.startsWith('src/server/') && (imp.includes('/client') || imp.includes('react'))) {
      errors.push(`Boundary violation in ${r}: server cannot import client/react '${imp}'.`);
    }
    if (r.startsWith('src/client/') && (imp.includes('/server') || imp.includes('node:'))) {
      errors.push(`Boundary violation in ${r}: client cannot import server/node '${imp}'.`);
    }
  }
}

// 4. Check explicit <label htmlFor="..."> association for every form control in TSX
const tsxFiles = walk(path.join(ROOT, 'src/client'), ['.tsx']);
for (const file of tsxFiles) {
  const r = rel(file);
  const content = fs.readFileSync(file, 'utf8');
  const labelTargets = new Set([...content.matchAll(/<label\b[^>]*htmlFor=(?:['"]([^'"]+)['"]|\{([^}]+)\})/g)].map((m) => (m[1] || m[2]).trim()));

  const controlRegex = /<(input|select|textarea)\b([\s\S]*?)>/g;
  for (const match of content.matchAll(controlRegex)) {
    const tag = match[1];
    const attrs = match[2];
    if (/type=['"]hidden['"]/.test(attrs)) continue;
    const idMatch = attrs.match(/\bid=(?:['"]([^'"]+)['"]|\{([^}]+)\})/);
    if (!idMatch) {
      errors.push(`Accessibility violation in ${r}: <${tag}> is missing an explicit id for <label htmlFor>.`);
      continue;
    }
    const idVal = (idMatch[1] || idMatch[2]).trim();
    if (!labelTargets.has(idVal)) {
      errors.push(`Accessibility violation in ${r}: <${tag} id=${idVal}> has no matching <label htmlFor=${idVal}> in the component file.`);
    }
  }
}

// 5. Check CSS custom properties: zero unused tokens & no floating corner pills
const cssPath = path.join(ROOT, 'src/client/styles.css');
if (fs.existsSync(cssPath)) {
  const css = fs.readFileSync(cssPath, 'utf8');
  const allClientContent = [css, ...tsxFiles.map((f) => fs.readFileSync(f, 'utf8'))].join('\n');
  const declaredVars = new Set([...css.matchAll(/(--[a-z0-9-]+)\s*:/gi)].map((m) => m[1]));
  for (const token of declaredVars) {
    const usageRegex = new RegExp(`var\\(\\s*${token.replace(/[-/\\^$*+?.()|[\]{}]/g, '\\$&')}\\b`);
    if (!usageRegex.test(allClientContent)) {
      errors.push(`Unused CSS token '${token}' declared in src/client/styles.css.`);
    }
  }
  if (!css.includes('prefers-reduced-motion')) {
    errors.push('src/client/styles.css must include @media (prefers-reduced-motion: reduce).');
  }
  if (!css.includes(':active')) {
    errors.push('src/client/styles.css must include :active interaction feedback.');
  }
}

if (errors.length > 0) {
  console.error('Fumimichi Mechanical Verification Gate FAILED:');
  for (const err of errors) {
    console.error(`  - ${err}`);
  }
  process.exit(1);
}

console.log(`Fumimichi Mechanical Verification Gate PASSED (${srcFiles.length} source files audited).`);
