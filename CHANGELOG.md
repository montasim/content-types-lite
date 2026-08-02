# Changelog

All notable changes are documented here. The project follows [Semantic Versioning](https://semver.org/) and [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

## [1.9.0] - 2026-08-02

### Changed

- Pointed the npm package homepage to the live demo site.

## [1.8.0] - 2026-08-02

### Added

- Header parsing, formatting, normalization, matching, and semantic guard utilities.
- Focused `constants`, `format`, `guards`, `match`, and `parse` subpath exports.
- `ContentTypeName` and `MediaType` types derived directly from the constants.
- Common API, audio, video, font, image, archive, and document media types.
- Explicit legacy aliases for superseded or unregistered `x-` values.
- ESM, CommonJS, public-type, package-shape, and size validation.

### Changed

- Corrected `YAML` to `application/yaml`, `MSGPACK` to `application/vnd.msgpack`, and `PROTOBUF` to `application/protobuf` according to the IANA registry.
- Reworked the codebase into small, focused modules with a single constants source of truth.
- Replaced the Creative Commons license with the software-friendly MIT license.
- Cleaned and modernized package metadata, documentation, CI, and publishing.

### Deprecated

- `ContentType` is now a compatibility alias; use `ContentTypeName` for constant keys.

### Compatibility note

- The frozen default export and all original key names remain available. Integrations that depend on the former `x-` YAML, MessagePack, or Protobuf values should migrate to `YAML_LEGACY`, `MSGPACK_LEGACY`, or `PROTOBUF_LEGACY` before adopting the canonical constants.

[Unreleased]: https://github.com/montasim/content-types-lite/compare/v1.9.0...HEAD
[1.9.0]: https://github.com/montasim/content-types-lite/compare/v1.8.0...v1.9.0
[1.8.0]: https://github.com/montasim/content-types-lite/compare/v1.7.5...v1.8.0
