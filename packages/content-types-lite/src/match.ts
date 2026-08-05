import { getMediaType } from './parse.js';
import { isToken } from './internal/syntax.js';

function isValidPatternPart(value: string): boolean {
    return value === '*' || isToken(value);
}

/**
 * Match a Content-Type value against an exact type, a wildcard such as
 * `image/*`, or a structured-suffix wildcard such as `application/*+json`.
 */
export function matchesMediaType(input: string, pattern: string): boolean {
    const mediaType = getMediaType(input);
    const normalizedPattern = pattern.trim().toLowerCase();
    const slash = normalizedPattern.indexOf('/');

    if (!mediaType || slash <= 0 || slash !== normalizedPattern.lastIndexOf('/')) {
        return false;
    }

    const patternType = normalizedPattern.slice(0, slash);
    const patternSubtype = normalizedPattern.slice(slash + 1);
    const suffixWildcard = patternSubtype.startsWith('*+') ? patternSubtype.slice(2) : null;

    if (
        !isValidPatternPart(patternType) ||
        (!isValidPatternPart(patternSubtype) && !suffixWildcard) ||
        (suffixWildcard !== null && !isToken(suffixWildcard))
    ) {
        return false;
    }

    const [actualType, actualSubtype] = mediaType.split('/') as [string, string];
    const typeMatches = patternType === '*' || patternType === actualType;
    const subtypeMatches =
        patternSubtype === '*' ||
        patternSubtype === actualSubtype ||
        (suffixWildcard !== null && actualSubtype.endsWith(`+${suffixWildcard}`));

    return typeMatches && subtypeMatches;
}
