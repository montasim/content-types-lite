# content-types-lite

[![npm version](https://img.shields.io/npm/v/content-types-lite.svg)](https://www.npmjs.com/package/content-types-lite)
[![CI](https://github.com/montasim/content-types-lite/actions/workflows/ci.yml/badge.svg)](https://github.com/montasim/content-types-lite/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Support on SupportKori](https://img.shields.io/badge/Support-SupportKori-FFDD00)](https://www.supportkori.com/montasim)

A pnpm monorepo for the zero-dependency `content-types-lite` TypeScript package and its interactive TanStack Start documentation and playground. Keeping both workspaces together means the website exercises the local package on every check and build, so implementation, examples, and documentation can evolve in one repository.

**[Try the live playground](https://content-types-lite-demo.netlify.app/playground) · [Read the interactive docs](https://content-types-lite-demo.netlify.app/docs) · [Install from npm](https://www.npmjs.com/package/content-types-lite)**

## What is included

| Workspace                     | Purpose                                                                       | Documentation                                           |
| ----------------------------- | ----------------------------------------------------------------------------- | ------------------------------------------------------- |
| `packages/content-types-lite` | Published ESM/CommonJS package with constants and HTTP Content-Type utilities | [Package README](packages/content-types-lite/README.md) |
| `apps/web`                    | React 19 and TanStack Start documentation site and interactive playground     | [Web README](apps/web/README.md)                        |

The web app declares `content-types-lite` with pnpm's `workspace:*` protocol. Its playground and tests therefore use the package built from this checkout instead of a separately installed npm release.

## Use the package

Install the published package in an application:

```sh
pnpm add content-types-lite
```

Parse, normalize, format, and match Content-Type values:

```ts
import {
  JSON,
  formatContentType,
  matchesMediaType,
  parseContentType,
  withCharset,
} from "content-types-lite";

withCharset(JSON); // "application/json; charset=utf-8"
parseContentType('Text/HTML; Charset="utf-8"');
// { type: "text/html", parameters: { charset: "utf-8" } }
formatContentType("application/problem+json", { charset: "utf-8" });
matchesMediaType("application/problem+json", "application/*+json"); // true
```

The package also exposes focused entry points such as `content-types-lite/constants`, `/format`, `/guards`, `/match`, and `/parse`. See the [package API documentation](packages/content-types-lite/README.md) for constants, behavior, validation rules, CommonJS usage, and the complete public surface.

## Local development

Prerequisites:

- Node.js 24 (selected by `.node-version` and `.nvmrc`)
- pnpm 11.7.0

```sh
git clone https://github.com/montasim/content-types-lite.git
cd content-types-lite
pnpm install
pnpm dev
```

The root development command builds the local package and starts the web app at [http://localhost:3000](http://localhost:3000). No environment variables, accounts, or external services are required.

## Workspace commands

Run these from the repository root:

| Command              | Purpose                                                     |
| -------------------- | ----------------------------------------------------------- |
| `pnpm dev`           | Build the package and start the web app on port 3000        |
| `pnpm build`         | Build the npm package, then create the production web build |
| `pnpm build:package` | Build ESM, CommonJS, and declaration outputs                |
| `pnpm build:web`     | Build the package and production website                    |
| `pnpm test`          | Run the package runtime and public-type tests               |
| `pnpm test:web`      | Run the web workspace's playground tests                    |
| `pnpm check:package` | Run the package's complete validation pipeline              |
| `pnpm check:web`     | Build the package, then validate and build the website      |
| `pnpm check`         | Validate both workspaces                                    |
| `pnpm format`        | Format workspaces that provide a write-mode formatter       |
| `pnpm format:check`  | Check formatting across both workspaces                     |

## Repository layout

```text
.
├── apps/
│   └── web/                       # TanStack Start site and playground
├── packages/
│   └── content-types-lite/        # Published package, tests, and package docs
├── .github/workflows/             # Workspace CI and npm publishing
├── netlify.toml                   # Monorepo-aware website deployment
├── package.json                   # Root command orchestration
└── pnpm-workspace.yaml            # Workspace discovery and build policy
```

The dependency direction is one-way: `apps/web` consumes `packages/content-types-lite`; the publishable package does not depend on the application. The package remains runtime dependency-free.

## Package scope and compatibility

`content-types-lite` provides a curated set of common HTTP media-type constants and utilities for parsing, formatting, validation, and wildcard matching. It does not infer types from filenames, inspect file contents, or replace a comprehensive MIME database.

The package supports Node.js 18.17 or newer and ships ESM, CommonJS, and TypeScript declarations. Repository-wide web development uses Node.js 24 because the current web toolchain requires it. CI additionally runs the package tests on Node.js 20, 22, and 24.

When sending browser `FormData`, let the browser generate the `multipart/form-data` header and boundary. A manually supplied bare value can produce an invalid request body/header combination.

## Quality and release workflow

CI installs the frozen pnpm lockfile, runs the full package pipeline, and checks the web workspace's linting, types, tests, formatting, and production build. The package pipeline also validates the packed API with Publint, Are the Types Wrong, size limits, CommonJS/ESM consumers, and public TypeScript types.

Package releases use tags in the form `content-types-lite-vX.Y.Z`. The publish workflow verifies the tag against `packages/content-types-lite/package.json` before publishing that workspace to npm with provenance. Release notes are maintained in the [package changelog](packages/content-types-lite/CHANGELOG.md).

## Deployment

The root [Netlify configuration](netlify.toml) runs `pnpm build:web` and publishes `apps/web/dist/client`. TanStack Start SSR and server functions use the official Netlify Vite integration. Local Netlify development listens on port 8888 and proxies to the Vite server on port 3000.

The deployed site is [content-types-lite-demo.netlify.app](https://content-types-lite-demo.netlify.app). It does not require application secrets or a backing service; playground operations run locally through the package code bundled with the site.

## Contributing, support, and security

Issues and focused pull requests are welcome. Read the [contribution guide](packages/content-types-lite/CONTRIBUTING.md) for setup, tests, and media-type inclusion criteria. Use [GitHub Issues](https://github.com/montasim/content-types-lite/issues) for reproducible bugs and feature requests.

Report vulnerabilities privately according to the [security policy](packages/content-types-lite/SECURITY.md), not through a public issue. Optional support through [SupportKori](https://www.supportkori.com/montasim) helps fund ongoing maintenance.

## Author and license

Created and maintained by [Mohammad Montasim-Al-Mamun Shuvo](https://github.com/montasim). Licensed under the [MIT License](LICENSE).
