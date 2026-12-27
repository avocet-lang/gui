import { readdirSync, readFileSync } from 'node:fs';
import { join, relative, resolve, sep } from 'node:path';
import { avocet, root, targetDirectory, writeExamplePackage } from './avocet.mjs';

const [input, ...rest] = process.argv.slice(2);
if (rest.length) throw new Error('Usage: node tools/check-design.mjs [example-directory]');
const directory = input ? resolve(input) : join(root, 'examples', 'design');
const files = readdirSync(directory, { withFileTypes: true })
    .filter((entry) => entry.isFile() && entry.name.endsWith('.avo'))
    .map((entry) => entry.name)
    .sort();
if (!files.length) throw new Error(`No Avocet examples in ${directory}`);

const target = targetDirectory('api-design-');
let passed = 0;
for (const [index, file] of files.entries()) {
    const name = `example_${index + 1}_${file.slice(0, -4).replace(/[^a-zA-Z0-9_]/g, '_')}`;
    const example = join(target, name);
    const guiPath = relative(example, root).split(sep).join('/');
    writeExamplePackage(example, name, readFileSync(join(directory, file), 'utf8'), guiPath);
    // Check full types against the real gui package (0 extern stubs).
    const docResult = avocet(['doc', example, '-o', join(example, 'doc')]);
    if (docResult.status !== 0) {
        console.error(`${file}: FAIL (typecheck)\n${docResult.stdout}${docResult.stderr}`);
        continue;
    }
    const exe = join(example, process.platform === 'win32' ? `${name}.exe` : name);
    const buildResult = avocet(['build', example, '-o', exe]);
    if (buildResult.status !== 0) {
        console.error(`${file}: FAIL (native build)\n${buildResult.stdout}${buildResult.stderr}`);
        continue;
    }
    passed++;
    console.log(`${file}: PASS (typecheck + native build)`);
}
console.log(`Design examples: ${passed}/${files.length} passed`);
process.exitCode = passed === files.length ? 0 : 1;
