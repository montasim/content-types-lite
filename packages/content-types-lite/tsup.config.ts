import { defineConfig } from 'tsup';

export default defineConfig({
    entry: {
        index: 'src/index.ts',
        constants: 'src/constants.ts',
        format: 'src/format.ts',
        guards: 'src/guards.ts',
        match: 'src/match.ts',
        parse: 'src/parse.ts',
    },
    format: ['esm', 'cjs'],
    dts: true,
    clean: true,
    sourcemap: false,
    target: 'es2022',
    minify: true,
    splitting: false,
    treeshake: true,
    outExtension({ format }) {
        return { js: format === 'esm' ? '.js' : '.cjs' };
    },
});
