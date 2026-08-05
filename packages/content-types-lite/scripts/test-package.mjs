import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const directory = mkdtempSync(join(tmpdir(), 'content-types-lite-'));
const expectedVersion = JSON.parse(readFileSync('package.json', 'utf8')).version;

try {
    const packed = JSON.parse(
        execFileSync(
            'npm',
            ['pack', '--ignore-scripts', '--json', '--pack-destination', directory],
            { encoding: 'utf8' },
        ),
    );
    const filename = packed[0]?.filename;

    if (!filename) {
        throw new Error('npm pack did not return a package filename');
    }

    writeFileSync(
        join(directory, 'package.json'),
        JSON.stringify({ private: true, type: 'module' }),
    );
    execFileSync(
        'npm',
        ['install', '--ignore-scripts', '--no-package-lock', join(directory, filename)],
        { cwd: directory, stdio: 'pipe' },
    );

    const packageJson = JSON.parse(
        readFileSync(join(directory, 'node_modules/content-types-lite/package.json'), 'utf8'),
    );
    if (packageJson.version !== expectedVersion) {
        throw new Error(`Packed unexpected version ${packageJson.version}`);
    }

    execFileSync(
        process.execPath,
        [
            '--input-type=module',
            '--eval',
            "import c, { JSON, withCharset } from 'content-types-lite'; if (c.JSON !== JSON || withCharset(JSON) !== 'application/json; charset=utf-8') process.exit(1)",
        ],
        { cwd: directory, stdio: 'pipe' },
    );
    execFileSync(
        process.execPath,
        [
            '--input-type=commonjs',
            '--eval',
            "const c = require('content-types-lite'); const f = require('content-types-lite/format'); if (c.JSON !== 'application/json' || f.withCharset(c.HTML) !== 'text/html; charset=utf-8') process.exit(1)",
        ],
        { cwd: directory, stdio: 'pipe' },
    );

    console.log('Packed package works for ESM, CommonJS, and subpath consumers');
} finally {
    rmSync(directory, { recursive: true, force: true });
}
