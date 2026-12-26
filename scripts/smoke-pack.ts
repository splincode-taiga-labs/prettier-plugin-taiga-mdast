import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {mkdtempSync, readFileSync, rmSync, writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join, resolve} from 'node:path';
import {createRequire} from 'node:module';

const require = createRequire(import.meta.url);
const dir = mkdtempSync(join(tmpdir(), 'mdast-packed-'));
const root = resolve(import.meta.dirname, '..');
const version = require('prettier/package.json').version;

try {
    const [pack] = JSON.parse(
        execFileSync('npm', ['pack', '--json', '--pack-destination', dir], {
            cwd: root,
            encoding: 'utf8',
        }),
    ) as Array<{filename: string; files: Array<{path: string}>}>;

    assert.deepEqual(pack.files.map(({path}) => path).sort(), [
        'LICENSE',
        'README.md',
        'dist/index.d.ts',
        'dist/index.js',
        'package.json',
    ]);
    writeFileSync(
        join(dir, 'package.json'),
        JSON.stringify({private: true, type: 'module'}),
    );
    execFileSync(
        'npm',
        [
            'install',
            '--ignore-scripts',
            '--no-package-lock',
            '--no-audit',
            '--no-fund',
            join(dir, pack.filename),
            'prettier@' + version,
        ],
        {cwd: dir, stdio: 'inherit'},
    );
    writeFileSync(
        join(dir, 'prettier.config.ts'),
        "export default {plugins: ['prettier-plugin-taiga-mdast'], tabWidth: 2, overrides: [{files: '*.ts', options: {tabWidth: 4}}]};\n",
    );
    writeFileSync(join(dir, 'example.md'), '```ts\nfunction f(){ return 1 }\n```\n');
    const cli = join(dir, 'node_modules/prettier/bin/prettier.cjs');

    execFileSync(process.execPath, [cli, 'example.md', '--write'], {
        cwd: dir,
        stdio: 'inherit',
    });
    assert.equal(
        readFileSync(join(dir, 'example.md'), 'utf8'),
        '```ts\nfunction f() {\n    return 1;\n}\n```\n',
    );
    execFileSync(process.execPath, [cli, 'example.md', '--check'], {
        cwd: dir,
        stdio: 'inherit',
    });
} finally {
    rmSync(dir, {recursive: true, force: true});
}
