import { gzipSync } from 'node:zlib';
import { readFile } from 'node:fs/promises';

const MAX_GZIP_BYTES = 8_000;
const entries = ['dist/index.js', 'dist/index.cjs'];

for (const entry of entries) {
    const source = await readFile(entry);
    const gzipBytes = gzipSync(source).byteLength;
    const formatted = `${(gzipBytes / 1_000).toFixed(2)} kB gzip`;

    if (gzipBytes > MAX_GZIP_BYTES) {
        throw new Error(`${entry} is ${formatted}; the budget is 8.00 kB gzip`);
    }

    console.log(`${entry}: ${formatted}`);
}
