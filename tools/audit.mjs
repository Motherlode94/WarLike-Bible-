#!/usr/bin/env node
// Audits local clones of the WarLike repositories against the rules of this bible that a
// machine can check. It reads files only: nothing is run, fetched or changed.
//
//   node tools/audit.mjs <folder containing one clone per repository> [--json | --doc]
import {execFileSync} from 'node:child_process';
import {existsSync, readFileSync, readdirSync, statSync} from 'node:fs';
import path from 'node:path';
import {pathToFileURL} from 'node:url';

const CODE = new Set(['.js', '.mjs', '.ts', '.tsx', '.jsx', '.py', '.cs', '.cpp', '.h', '.c', '.rs', '.go', '.kt', '.java', '.html', '.css', '.gd', '.lua', '.swift', '.sh', '.ps1', '.vue', '.svelte']);
const VENDORED = /(^|\/)(vendor|node_modules|third_party|dist\/vendor)\//;
// Android projects keep their tests under src/test (JVM) and src/androidTest (device or emulator).
const TEST = /(^|\/)(tests?|__tests__|spec|androidTest)\/|\.test\.|\.spec\.|(^|\/)test_[^/]*\.py$/;

// The rules, in the order of docs/. Each takes the facts gathered about one repository.
export const RULES = [
  {id: 'readme', label: 'README', doc: '02-depot.md', check: f => f.readmeBytes >= 400},
  {id: 'version', label: 'Version', doc: '02-depot.md', check: f => f.version !== null},
  {id: 'tests', label: 'Tests', doc: '03-qualite.md', check: f => f.tests > 0},
  {id: 'ci', label: 'CI', doc: '03-qualite.md', check: f => f.workflows > 0},
  {id: 'policy', label: 'CSP', doc: '04-securite-web.md', applies: f => f.web, check: f => f.policy},
  {id: 'agents', label: 'Règles', doc: '05-travail.md', check: f => f.agents},
];

export function facts(files, read) {
  const code = files.filter(file => CODE.has(path.extname(file).toLowerCase()) && !VENDORED.test(file));
  const readme = files.find(file => /^readme(\.md)?$/i.test(file));
  let version = null;
  for (const [file, pattern] of [['package.json', /"version"\s*:\s*"([^"]+)"/], ['pyproject.toml', /^version\s*=\s*"([^"]+)"/m]]) {
    if (version === null && files.includes(file)) version = read(file).match(pattern)?.[1] ?? null;
  }
  // A version kept in code and read by the packaging (the Python packages here do this) counts too.
  if (version === null && files.includes('pyproject.toml') && /dynamic\s*=\s*\[[^\]]*"version"/.test(read('pyproject.toml'))) version = 'dynamique';
  // An Android application declares its version in its Gradle build file.
  for (const file of files.filter(file => /(^|\/)build\.gradle(\.kts)?$/.test(file))) {
    if (version === null) version = read(file).match(/versionName\s*=?\s*["']([^"']+)["']/)?.[1] ?? null;
  }
  // A .NET application declares its version in its project file.
  for (const file of files.filter(file => /\.csproj$/.test(file) && !TEST.test(file))) {
    if (version === null) version = read(file).match(/<Version>([^<]+)<\/Version>/)?.[1] ?? null;
  }
  const headers = files.filter(file => path.basename(file) === '_headers');
  const pages = files.filter(file => /(^|\/)index\.html$/.test(file) && !VENDORED.test(file) && !TEST.test(file));
  return {
    files: files.length, code: code.length, lines: code.reduce((sum, file) => sum + read(file, true), 0),
    tests: files.filter(file => TEST.test(file)).length, workflows: files.filter(file => /^\.github\/workflows\/[^/]+\.ya?ml$/.test(file)).length,
    readmeBytes: readme ? Buffer.byteLength(read(readme)) : 0, version,
    web: pages.length > 0,
    // A policy sent by the host (_headers) or carried by the page itself (a <meta> element).
    policy: headers.some(file => /Content-Security-Policy:/i.test(read(file))) || pages.some(file => /<meta[^>]+http-equiv=["']Content-Security-Policy["']/i.test(read(file)))
      // …or set by the code that serves the pages: a worker, a Pages Function, or the server module that adds the security headers.
      || files.filter(file => /(^|\/)_?worker\.js$|(^|\/)(functions|worker)\/.*\.(js|ts)$|^(lib|app|src)\/(.*\/)?(security|middleware|headers)\.(js|mjs|ts)$|^middleware\.(js|ts)$/.test(file) && !VENDORED.test(file)).some(file => /headers\.set\(\s*['"]Content-Security-Policy['"]|['"]Content-Security-Policy['"]\s*:/i.test(read(file)))
      // …or written at build time: a build script that produces the _headers file with its policy.
      || (builders => builders.some(text => /['"`][^'"`\n]*_headers['"`]/.test(text)) && builders.some(text => /Content-Security-Policy: /.test(text)))(files.filter(file => /^(scripts|tools)\/[^/]+\.(m?js|ts)$/.test(file)).map(file => read(file))),
    agents: files.some(file => /^(AGENTS|CLAUDE)\.md$/.test(file)),
  };
}

export function verdict(f) {
  if (f.files === 0) return {empty: true, met: [], missing: [], notApplicable: RULES.map(rule => rule.id)};
  const met = [], missing = [], notApplicable = [];
  for (const rule of RULES) (rule.applies && !rule.applies(f) ? notApplicable : rule.check(f) ? met : missing).push(rule.id);
  return {empty: false, met, missing, notApplicable};
}

export function auditClone(folder) {
  // Large repositories list tens of thousands of files: give git room to answer.
  const git = (...args) => execFileSync('git', ['-C', folder, ...args], {encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], maxBuffer: 512 * 1024 * 1024}).trim();
  let files = [], last = null, born = true;
  try { git('rev-parse', '--verify', 'HEAD'); } catch { born = false; }   // an empty repository has no commit
  if (born) { files = git('ls-files').split('\n').filter(Boolean); last = git('log', '-1', '--format=%cs') || null; }
  const read = (file, countLines = false) => {
    const full = path.join(folder, file);
    try {
      if (statSync(full).size > 2_000_000) return countLines ? 0 : '';
      const text = readFileSync(full, 'utf8');
      return countLines ? text.split('\n').length : text;
    } catch { return countLines ? 0 : ''; }
  };
  const gathered = facts(files, read);
  return {name: path.basename(folder), last, ...gathered, ...verdict(gathered)};
}

export function table(rows, date) {
  const mark = (row, rule) => row.empty ? '·' : row.notApplicable.includes(rule.id) ? '—' : row.met.includes(rule.id) ? 'oui' : '**non**';
  const sorted = [...rows].sort((a, b) => b.missing.length - a.missing.length || a.lines - b.lines || a.name.localeCompare(b.name));
  const lines = [`| Dépôt | Lignes de code | Tests | Dernier commit | ${RULES.map(rule => rule.label).join(' | ')} | Manques |`, `| --- | ---: | ---: | --- | ${RULES.map(() => ':-:').join(' | ')} | ---: |`];
  for (const row of sorted) lines.push(`| ${row.name} | ${row.lines.toLocaleString('fr-FR')} | ${row.tests} | ${row.last ?? 'vide'} | ${RULES.map(rule => mark(row, rule)).join(' | ')} | ${row.empty ? 'vide' : row.missing.length} |`);
  const count = id => rows.filter(row => row.met.includes(id)).length, applicable = id => rows.filter(row => !row.empty && !row.notApplicable.includes(id)).length;
  return {markdown: lines.join('\n'), summary: RULES.map(rule => ({id: rule.id, label: rule.label, met: count(rule.id), of: applicable(rule.id)})), date, repositories: rows.length, empty: rows.filter(row => row.empty).length};
}

// The page docs/06-etat-des-depots.md, regenerated with: node tools/audit.mjs <dossier> --doc
export function document(result) {
  const lines = result.summary.map(s => `| ${s.label} | ${s.met} | ${s.of} | ${Math.round(100 * s.met / (s.of || 1))} % |`);
  return `# État des dépôts

Relevé du ${result.date} sur ${result.repositories} dépôts${result.empty ? `, dont ${result.empty} vide${result.empty > 1 ? 's' : ''}` : ''}, par \`tools/audit.mjs\`. **Page générée : ne pas la modifier à la main.**

Le relevé lit la branche par défaut de chaque dépôt telle qu'elle était ce jour-là. Il ne voit pas les pull requests ouvertes, et ne juge ni la qualité du code ni celle des tests : seulement la présence de ce que les règles demandent.

## Vue d'ensemble

| Règle | Dépôts conformes | Dépôts concernés | Part |
| --- | ---: | ---: | ---: |
${lines.join('\n')}

- **README** : un README d'au moins 400 octets ([règles du dépôt](02-depot.md)).
- **Version** : une version déclarée dans \`package.json\` ou \`pyproject.toml\`.
- **Tests** : au moins un fichier de test ([qualité](03-qualite.md)).
- **CI** : au moins un workflow GitHub Actions.
- **CSP** : pour les dépôts qui ont une page \`index.html\`, une Content-Security-Policy dans \`_headers\` ou dans la page ([sécurité web](04-securite-web.md)). « — » : pas de page web.
- **Règles** : un fichier \`AGENTS.md\` ou \`CLAUDE.md\` ([travail](05-travail.md)).

## Détail

Les dépôts auxquels il manque le plus de choses sont en tête.

${result.markdown}
`;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const [folder, flag] = process.argv.slice(2);
  if (!folder || !existsSync(folder)) { console.error('Usage : node tools/audit.mjs <dossier des clones> [--json | --doc]'); process.exit(2); }
  const rows = readdirSync(folder).filter(name => existsSync(path.join(folder, name, '.git'))).map(name => auditClone(path.join(folder, name)));
  const result = table(rows, new Date().toISOString().slice(0, 10));
  if (flag === '--json') console.log(JSON.stringify({...result, rows}, null, 2));
  else if (flag === '--doc') console.log(document(result));
  else { console.log(result.markdown); console.log(); for (const s of result.summary) console.log(`${s.label} : ${s.met} sur ${s.of}`); }
}
