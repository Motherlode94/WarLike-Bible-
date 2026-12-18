import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync, readdirSync, existsSync} from 'node:fs';
import path from 'node:path';
import {RULES} from '../tools/audit.mjs';

const root = path.resolve(import.meta.dirname, '..');
const read = file => readFileSync(path.join(root, file), 'utf8');
const pages = ['README.md', 'AGENTS.md', ...readdirSync(path.join(root, 'docs')).map(f => `docs/${f}`), ...readdirSync(path.join(root, 'templates')).filter(f => f.endsWith('.md')).map(f => `templates/${f}`)];
const chapters = readdirSync(path.join(root, 'docs')).filter(f => /^0[1-5]-/.test(f)).map(f => `docs/${f}`);
const defined = new Map();
for (const file of chapters) for (const [, id] of read(file).matchAll(/^## (WL-[A-Z]+-\d{3}) — /gm)) {
  assert.ok(!defined.has(id), `${id} is defined twice`);
  defined.set(id, file);
}

test('every relative link points at a file that exists', () => {
  for (const file of pages) for (const [, target] of read(file).matchAll(/\]\((?!https?:|#)([^)#]+)(?:#[^)]*)?\)/g)) {
    assert.ok(existsSync(path.resolve(root, path.dirname(file), target)), `${file} → ${target}`);
  }
});

test('every rule cited somewhere is defined in a chapter', () => {
  assert.ok(defined.size >= 20, `${defined.size} rules`);
  const engineOnly = new Set(['WL-COMPAT-001', 'WL-CI-001', 'WL-GODOT-001', 'WL-SCOPE-001', 'WL-ENGINE-001']);   // cited as origins, defined in WarLike-Engine
  for (const file of pages) for (const [id] of read(file).matchAll(/WL-[A-Z]+-\d{3}/g)) {
    assert.ok(defined.has(id) || engineOnly.has(id), `${file} cites ${id}, which no chapter defines`);
  }
});

test('every rule says whether it is proposed or taken from an existing repository', () => {
  for (const file of chapters) for (const [heading] of read(file).matchAll(/^## WL-.*$/gm)) {
    assert.match(heading + '\n' + read(file).split(heading)[1].split(/^## /m)[0], /\(proposé\)|\(repris\)|Origine : WarLike-Engine, repris tel quel/, heading);
  }
});

test('the audit measures rules that the chapters describe', () => {
  for (const rule of RULES) {
    assert.ok(existsSync(path.join(root, 'docs', rule.doc)), rule.doc);
    assert.match(read(`docs/${rule.doc}`), /\*\(relevé\)\*/, `${rule.doc} marks what the audit measures`);
    assert.match(read('docs/06-etat-des-depots.md'), new RegExp(`\\*\\*${rule.label}\\*\\*`), `${rule.label} explained in the state page`);
  }
});

test('the state page is the generated one and the figures quoted in the chapters match it', () => {
  const state = read('docs/06-etat-des-depots.md');
  assert.match(state, /Page générée/);
  const row = label => state.match(new RegExp(`^\\| ${label} \\| (\\d+) \\| (\\d+) \\|`, 'm')).slice(1).map(Number);
  const [policyMet, policyOf] = row('CSP'), [agentsMet, agentsOf] = row('Règles'), [readmeMet, readmeOf] = row('README');
  assert.ok(read('docs/04-securite-web.md').includes(`${policyMet} des ${policyOf} dépôts`));
  assert.ok(read('docs/05-travail.md').includes(`${agentsMet} dépôts sur ${agentsOf}`));
  assert.ok(read('docs/02-depot.md').includes(`${['zéro', 'un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf'][readmeOf - readmeMet]} dépôts étaient`.replace(/^./, c => c.toUpperCase())) || read('docs/02-depot.md').includes(`${['zéro', 'un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf'][readmeOf - readmeMet]} dépôts étaient`));
});

test('the version is written once and the README quotes the same', () => {
  const {version} = JSON.parse(read('package.json'));
  assert.ok(read('README.md').includes(`version ${version}`));
});

test('the templates are usable as they are', () => {
  const headers = read('templates/_headers');
  assert.match(headers, /Content-Security-Policy: default-src 'self'; script-src 'self';/);
  assert.doesNotMatch(headers, /unsafe-inline|unsafe-eval/);
  const ci = read('templates/ci.yml');
  assert.doesNotMatch(ci, /ubuntu-latest/, 'the image is pinned');
  assert.doesNotMatch(ci, /branches: \[main, /, 'no working branch is named (WL-REPO-005)');
  for (const part of ['Ce qui change', 'À savoir', 'Vérification']) assert.ok(read('templates/pull_request_template.md').includes(`## ${part}`));
});
