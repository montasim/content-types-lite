# Contributing

Thank you for helping improve `content-types-lite`.

## Setup

```sh
git clone https://github.com/montasim/content-types-lite.git
cd content-types-lite
pnpm install
pnpm check:package
```

Node.js 18.17 or newer is required.

## Changes

- Keep modules focused and the runtime dependency-free.
- Add runtime tests for behavior and compile-time tests for public types.
- Update the README and changelog when public behavior changes.
- Use conventional commit messages where practical.
- Do not edit generated files in `dist`.

## Adding a media type

Open an issue or pull request that includes:

1. A concrete developer use case.
2. The IANA registration or defining specification.
3. Whether the value is registered, vendor-specific, superseded, or merely common in deployed systems.
4. Tests and documentation.

Registered values should use their canonical spelling. Unregistered or superseded values must have an explicit name such as `_LEGACY` unless preserving an existing public API requires otherwise.

This package is curated rather than comprehensive. A type should be broadly useful in HTTP applications; obscure extension mappings belong in a full MIME database.

## Pull request checklist

- [ ] `pnpm check:package` passes.
- [ ] Public package behavior is covered by runtime or type tests.
- [ ] Public behavior and types are tested.
- [ ] Documentation and changelog are updated.
- [ ] No unrelated generated or editor files are included.
