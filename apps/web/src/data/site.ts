export const siteConfig = {
  name: 'content-types-lite',
  title: 'content-types-lite - Type-safe HTTP Content-Type utilities',
  description:
    'Tiny, type-safe HTTP media type constants and utilities for parsing, formatting, matching, and validating Content-Type headers.',
  url: 'https://content-types-lite-demo.netlify.app',
  repository: 'https://github.com/montasim/content-types-lite',
  demoRepository: 'https://github.com/montasim/content-types-lite',
  npm: 'https://www.npmjs.com/package/content-types-lite',
  version: '1.9.0',
} as const;

export const packageManagers = [
  { id: 'npm', label: 'npm', command: 'npm install content-types-lite' },
  { id: 'pnpm', label: 'pnpm', command: 'pnpm add content-types-lite' },
  { id: 'yarn', label: 'Yarn', command: 'yarn add content-types-lite' },
  { id: 'bun', label: 'Bun', command: 'bun add content-types-lite' },
] as const;

export type PackageManager = (typeof packageManagers)[number];
