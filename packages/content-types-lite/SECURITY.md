# Security policy

## Supported versions

Only the latest published version receives security fixes.

## Reporting a vulnerability

Please use [GitHub private vulnerability reporting](https://github.com/montasim/content-types-lite/security/advisories/new). If that is unavailable, email `montasimmamun@gmail.com` with reproduction steps and expected impact.

Do not disclose a vulnerability publicly until a fix is available. You should receive an acknowledgement within 72 hours.

## Security model

The package has no runtime dependencies and performs no network or filesystem access. Formatting rejects control characters to prevent header injection. Parsing returns `null` for malformed or ambiguous input and never treats header data as trusted application data.
