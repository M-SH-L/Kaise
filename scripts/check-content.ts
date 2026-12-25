/** Checks everything in content/ and stops the build if a guide breaks a rule. */
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { basename, join } from 'node:path';
import {
  checkContacts,
  checkGuide,
  type Problem,
  type RawGuide,
} from '../src/content-rules/rules.ts';

const root = process.argv[2] ?? 'content';
const problems: Problem[] = [];

function readJson(path: string): unknown {
  try {
    return JSON.parse(readFileSync(path, 'utf8'));
  } catch (cause) {
    problems.push({ level: 'error', where: path, message: `cannot be read: ${String(cause)}` });
    return undefined;
  }
}

function readGuide(folder: string): RawGuide {
  const path = join(root, 'guides', folder);
  const texts: Record<string, unknown> = {};
  for (const file of readdirSync(path)) {
    if (/^[a-z]{2}\.json$/.test(file)) texts[basename(file, '.json')] = readJson(join(path, file));
    else if (file !== 'guide.json') {
      problems.push({ level: 'error', where: join(path, file), message: 'unexpected file' });
    }
  }
  return { folder, guide: readJson(join(path, 'guide.json')), texts };
}

const checked = checkContacts(readJson(join(root, 'contacts.json')));
problems.push(...checked.problems);

const guidesPath = join(root, 'guides');
const folders = existsSync(guidesPath)
  ? readdirSync(guidesPath, { withFileTypes: true }).filter((entry) => entry.isDirectory())
  : [];
for (const { name } of folders) problems.push(...checkGuide(readGuide(name), checked.contacts));

for (const { level, where, message } of problems) console.log(`${level}  ${where}  ${message}`);
const errors = problems.filter((problem) => problem.level === 'error').length;
console.log(
  `Content: ${folders.length} guides, ${checked.contacts.size} contacts, ${errors} errors, ${problems.length - errors} warnings`,
);
if (errors) process.exit(1);
