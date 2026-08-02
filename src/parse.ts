import { isBareMediaType, isToken, splitHeaderSegments } from './internal/syntax.js';

export interface ParsedContentType {
    readonly type: string;
    readonly parameters: Readonly<Record<string, string>>;
}

function decodeParameterValue(value: string): string | null {
    if (!value.startsWith('"')) {
        return isToken(value) ? value : null;
    }

    if (!value.endsWith('"') || value.length < 2) {
        return null;
    }

    const body = value.slice(1, -1);
    let decoded = '';
    let escaped = false;

    for (const character of body) {
        if (escaped) {
            decoded += character;
            escaped = false;
        } else if (character === '\\') {
            escaped = true;
        } else if (character === '"' || /[\u0000-\u001f\u007f]/.test(character)) {
            return null;
        } else {
            decoded += character;
        }
    }

    return escaped ? null : decoded;
}

/** Parse a Content-Type header. Returns `null` for malformed input. */
export function parseContentType(input: string): ParsedContentType | null {
    const segments = splitHeaderSegments(input);

    if (!segments?.length) {
        return null;
    }

    const type = segments[0]?.toLowerCase();
    if (!type || !isBareMediaType(type)) {
        return null;
    }

    const parameters: Record<string, string> = Object.create(null) as Record<string, string>;

    for (const segment of segments.slice(1)) {
        const separator = segment.indexOf('=');
        if (separator <= 0) {
            return null;
        }

        const name = segment.slice(0, separator).trim().toLowerCase();
        const rawValue = segment.slice(separator + 1).trim();
        const value = decodeParameterValue(rawValue);

        if (!isToken(name) || value === null || Object.hasOwn(parameters, name)) {
            return null;
        }

        parameters[name] = value;
    }

    return Object.freeze({
        type,
        parameters: Object.freeze({ ...parameters }),
    });
}

/** Return only the normalized media type from a valid Content-Type header. */
export function getMediaType(input: string): string | null {
    return parseContentType(input)?.type ?? null;
}
