import test from 'node:test';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {mkdtempSync, mkdirSync, writeFileSync, readFileSync, readdirSync, existsSync, rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import path from 'node:path';
import {RULES, facts, verdict, auditClone, table, document} from '../tools/audit.mjs';

const root = path.resolve(import.meta.dirname, '..');
const reader = contents => (file, countLines = false) => countLines ? (contents[file] ?? '').split('\n').length : (contents[file] ?? '');
const gather = contents => facts(Object.keys(contents), reader(contents));
const long = '# Projet\n' + 'Une phrase utile. '.repeat(40);

test('a repository that follows every rule has nothing missing', () => {
  const f = gather({'README.md': long, 'package.json': '{"version": "1.2.3"}', 'tests/a.test.mjs': 'x', '.github/workflows/ci.yml': 'x',
    'index.html': '<p>', '_headers': '/*\n  Content-Security-Policy: default-src \'self\'', 'AGENTS.md': 'x', 'src/a.mjs': 'a\nb'});
  assert.equal(f.version, '1.2.3');
  assert.deepEqual(verdict(f).missing, []);
  assert.deepEqual(verdict(f).notApplicable, []);
});

test('each rule fails on its own', () => {
  const full = {'README.md': long, 'package.json': '{"version": "1.0.0"}', 'tests/a.test.mjs': 'x', '.github/workflows/ci.yml': 'x',
    'index.html': '<p>', '_headers': 'Content-Security-Policy: x', 'AGENTS.md': 'x'};
  const without = {readme: 'README.md', version: 'package.json', tests: 'tests/a.test.mjs', ci: '.github/workflows/ci.yml', policy: '_headers', agents: 'AGENTS.md'};
  assert.deepEqual(Object.keys(without), RULES.map(rule => rule.id));
  for (const [id, file] of Object.entries(without)) {
    const contents = {...full}; delete contents[file];
    assert.deepEqual(verdict(gather(contents)).missing, [id], id);
  }
});

test('a README reduced to its title does not count', () => {
  assert.ok(verdict(gather({'README.md': '# Titre'})).missing.includes('readme'));
});

test('the security policy rule only concerns repositories that serve a page', () => {
  assert.ok(verdict(gather({'tool.py': 'x'})).notApplicable.includes('policy'));
  assert.ok(verdict(gather({'index.html': '<p>'})).missing.includes('policy'));
  assert.ok(verdict(gather({'index.html': '<meta http-equiv="Content-Security-Policy" content="default-src \'self\'">'})).met.includes('policy'));
  assert.ok(verdict(gather({'index.html': '<p>', '_headers': '/*\n  X-Frame-Options: DENY'})).missing.includes('policy'), 'a _headers file without a policy');
  assert.ok(verdict(gather({'vendor/lib/index.html': '<p>'})).notApplicable.includes('policy'), 'a vendored page is not the application');
  assert.ok(verdict(gather({'index.html': '<p>', '_worker.js': "headers.set('Content-Security-Policy', \"default-src 'self'\")"})).met.includes('policy'), 'a policy set by the worker');
  assert.ok(verdict(gather({'index.html': '<p>', 'functions/_middleware.js': "return new Response(body, {headers: {'Content-Security-Policy': policy}})"})).met.includes('policy'), 'a policy set by a function');
  assert.ok(verdict(gather({'index.html': '<p>', '_worker.js': '// TODO Content-Security-Policy'})).missing.includes('policy'), 'a mention in a comment is not a policy');
  assert.ok(verdict(gather({'public/index.html': '<p>', 'lib/security.ts': "if (!headers.has('Content-Security-Policy')) headers.set('Content-Security-Policy', policy)"})).met.includes('policy'), 'a policy set by the server module');
  assert.ok(verdict(gather({'public/index.html': '<p>', 'lib/notes.ts': "headers.set('Content-Security-Policy', policy)"})).missing.includes('policy'), 'any file mentioning the header is not enough');
  assert.ok(verdict(gather({'public/index.html': '<p>', 'scripts/build.mjs': "await writeFile('dist/_headers', ['/*', '  Content-Security-Policy: ' + csp].join('\\n'))"})).met.includes('policy'), 'a policy written by the build');
  assert.ok(verdict(gather({'public/index.html': '<p>', 'scripts/build.mjs': "await writeFile('dist/_headers', '/*\\n  X-Frame-Options: DENY')"})).missing.includes('policy'), 'a build that writes headers without a policy');
  assert.ok(verdict(gather({'public/index.html': '<p>', 'worker/theme/worker.js': "headers.set('content-security-policy', POLICY)"})).met.includes('policy'), 'a policy set by a separate worker');
});

test('versions are read from package.json and pyproject.toml, including dynamic ones', () => {
  assert.equal(gather({'pyproject.toml': '[project]\nversion = "0.4.0"\n'}).version, '0.4.0');
  assert.equal(gather({'pyproject.toml': '[project]\ndynamic = ["version"]\n'}).version, 'dynamique');
  assert.equal(gather({'package.json': '{"name": "x"}'}).version, null);
});

test('an Android project is read as one: version in Gradle, tests under androidTest', () => {
  const f = gather({'app/build.gradle.kts': 'android {\n  defaultConfig {\n    versionCode = 1\n    versionName = "0.1.0"\n  }\n}', 'app/src/androidTest/java/x/SmokeTest.kt': 'x', 'app/src/main/java/x/Main.kt': 'a'});
  assert.equal(f.version, '0.1.0');
  assert.equal(f.tests, 1);
  assert.equal(gather({'app/build.gradle': "versionName '2.3'"}).version, '2.3');
  assert.equal(gather({'build.gradle.kts': 'plugins { }'}).version, null);
  assert.equal(gather({'App.csproj': '<Project><PropertyGroup><Version>0.3.0</Version></PropertyGroup></Project>'}).version, '0.3.0', 'a .NET project');
  assert.equal(gather({'tests/App.Tests.csproj': '<Version>9</Version>'}).version, null, 'the version of a test project is not the version of the application');
  assert.equal(gather({'package.json': '{"version": "1.0.0"}', 'android/build.gradle': 'versionName "9"'}).version, '1.0.0', 'package.json comes first');
});

test('vendored code is not counted and tests are recognised by place or name', () => {
  const f = gather({'src/a.js': '1\n2\n3', 'vendor/big.js': '1\n'.repeat(500), 'tests/x.mjs': '', 'lib/y.test.js': '', 'test_z.py': '', 'src/contest.js': ''});
  assert.equal(f.lines, 3 + 1 + 1 + 1 + 1);
  assert.equal(f.tests, 3);
});

test('real clones: an empty repository, and one with commits', () => {
  const folder = mkdtempSync(path.join(tmpdir(), 'bible-'));
  const git = (dir, ...args) => execFileSync('git', ['-C', dir, '-c', 'user.name=t', '-c', 'user.email=t@example.invalid', '-c', 'commit.gpgsign=false', ...args], {stdio: 'ignore'});
  try {
    for (const name of ['vide', 'plein']) { mkdirSync(path.join(folder, name)); git(path.join(folder, name), 'init', '-q'); }
    const full = path.join(folder, 'plein');
    writeFileSync(path.join(full, 'README.md'), long);
    writeFileSync(path.join(full, 'ignored.js'), 'not committed');
    git(full, 'add', 'README.md'); git(full, 'commit', '-q', '-m', 'first');
    const empty = auditClone(path.join(folder, 'vide')), filled = auditClone(full);
    assert.equal(empty.empty, true);
    assert.equal(empty.last, null);
    assert.equal(filled.files, 1, 'only committed files are read');
    assert.match(filled.last, /^\d{4}-\d{2}-\d{2}$/);
    assert.deepEqual(filled.met, ['readme']);
    const result = table([empty, filled], '2026-01-01');
    assert.equal(result.repositories, 2);
    assert.equal(result.empty, 1);
    assert.deepEqual(result.summary.find(s => s.id === 'readme'), {id: 'readme', label: 'README', met: 1, of: 1});
    assert.equal(result.summary.find(s => s.id === 'policy').of, 0, 'no page: nobody is concerned');
    const page = document(result);
    assert.match(page, /Relevé du 2026-01-01 sur 2 dépôts, dont 1 vide/);
    assert.match(page, /\| vide \| 0 \| 0 \| vide \|/);
    const out = execFileSync(process.execPath, [path.join(root, 'tools/audit.mjs'), folder, '--json'], {encoding: 'utf8'});
    assert.equal(JSON.parse(out).rows.length, 2);
  } finally { rmSync(folder, {recursive: true, force: true}); }
});

test('the command explains itself when given no folder', () => {
  assert.throws(() => execFileSync(process.execPath, [path.join(root, 'tools/audit.mjs')], {stdio: 'pipe'}), error => error.status === 2 && /Usage/.test(String(error.stderr)));
});
