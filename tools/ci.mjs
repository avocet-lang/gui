import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { avocet, root } from './avocet.mjs';

// .github/workflows/ci.yml runs `--checks` after its own native build and window smoke tests.
const args = process.argv.slice(2);
if (args.length > 1 || (args.length === 1 && args[0] !== '--checks')) {
    console.error('Usage: node tools/ci.mjs [--checks]');
    process.exit(2);
}
const checksOnly = args[0] === '--checks';

const cli = process.env.AVOCET ?? 'avocet';
const node = (...rest) => [process.execPath, ...rest];
const native = [
    ['native build and M002 window smoke test', node('tools/build-m002.mjs', '--smoke')],
];
const checks = [
    ['format', [cli, 'fmt', '--check', 'src', 'tests', 'examples/design', 'examples/window-events', 'examples/m009']],
    ['lock file', [cli, 'pkg', 'lock', '--check']],
    ['type check', [cli, 'check']],
    ['unit tests', [cli, 'test']],
    ['local dependency test', [cli, 'test', 'tests/local_dependency']],
    ['API snapshot tool tests', node('--test', 'tools/api-snapshot.test.mjs')],
    ['API snapshot', node('tools/api-snapshot.mjs', '--check')],
    ['README example', node('tools/check-readme.mjs')],
    ['design examples', node('tools/check-design.mjs')],
    ...['m005', 'm006', 'm007', 'm008', 'm009'].map((name) => [`${name} smoke test`, [cli, 'run', `examples/${name}`, '--', '--smoke']]),
    ['performance regression', node('tools/run-benchmarks.mjs', '--ci')],
];

function checkCompilerVersion() {
    const workflow = readFileSync(join(root, '.github', 'workflows', 'ci.yml'), 'utf8');
    const expected = workflow.match(/Check out Avocet (\S+)/)?.[1];
    if (!expected) throw new Error('Missing the Avocet version in .github/workflows/ci.yml.');
    const actual = avocet(['--version']).stdout.trim();
    console.log(`compiler: ${actual} (CI: ${expected})`);
    return actual === `avocet ${expected}`;
}

const results = [['compiler version', checkCompilerVersion()]];
for (const [name, [program, ...rest]] of checksOnly ? checks : [...native, ...checks]) {
    console.log(`\n=== ${name}`);
    const result = spawnSync(program, rest, { cwd: root, stdio: 'inherit' });
    if (result.error) console.error(result.error.message);
    results.push([name, result.status === 0]);
}

console.log('\n=== Summary');
for (const [name, passed] of results) console.log(`${passed ? 'PASS' : 'FAIL'}  ${name}`);
if (!checksOnly) {
    const status = spawnSync('git', ['status', '--porcelain'], { cwd: root, encoding: 'utf8' });
    if (status.stdout?.trim()) console.log('NOTE  Uncommitted files exist. Remote CI checks only committed files.');
}
process.exitCode = results.every(([, passed]) => passed) ? 0 : 1;
