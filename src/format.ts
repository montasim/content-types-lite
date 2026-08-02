import { isBareMediaType, isToken } from './internal/syntax.js';
import { parseContentType } from './parse.js';

export type ContentTypeParameters = Readonly<Record<string, string>>;

function encodeParameterValue(value: string): string {
    if (/[\u0000-\u001f\u007f]/.test(value)) {
        throw new TypeError('Content-Type parameter values cannot contain control characters');
    }

    if (value && isToken(value)) {
        return value;
    }

    return `"${value.replaceAll('\\', '\\\\').replaceAll('"', '\\"')}"`;
}

/** Format a media type and parameters as a valid Content-Type header value. */
export function formatContentType(
    mediaType: string,
    parameters: ContentTypeParameters = {},
): string {
    const normalizedType = mediaType.trim().toLowerCase();
    if (!isBareMediaType(normalizedType)) {
        throw new TypeError(`Invalid media type: ${mediaType}`);
    }

    const parts = [normalizedType];
    for (const [rawName, value] of Object.entries(parameters)) {
        const name = rawName.toLowerCase();
        if (!isToken(name)) {
            throw new TypeError(`Invalid Content-Type parameter name: ${rawName}`);
        }
        parts.push(`${name}=${encodeParameterValue(value)}`);
    }

    return parts.join('; ');
}

/** Add a charset parameter to a media type. */
export function withCharset(mediaType: string, charset = 'utf-8'): string {
    return formatContentType(mediaType, { charset });
}

/** Parse and serialize a Content-Type value into a consistent representation. */
export function normalizeContentType(input: string): string | null {
    const parsed = parseContentType(input);
    return parsed ? formatContentType(parsed.type, parsed.parameters) : null;
}
