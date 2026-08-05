import { getMediaType, parseContentType } from './parse.js';

/** Return whether a value is a syntactically valid Content-Type header. */
export function isContentType(input: unknown): input is string {
    return typeof input === 'string' && parseContentType(input) !== null;
}

function subtypeOf(input: string): string | null {
    return getMediaType(input)?.split('/')[1] ?? null;
}

export function isJsonLike(input: string): boolean {
    const subtype = subtypeOf(input);
    return subtype === 'json' || subtype?.endsWith('+json') === true;
}

export function isXmlLike(input: string): boolean {
    const subtype = subtypeOf(input);
    return subtype === 'xml' || subtype?.endsWith('+xml') === true;
}

export function isTextual(input: string): boolean {
    const type = getMediaType(input);
    return (
        type?.startsWith('text/') === true ||
        isJsonLike(input) ||
        isXmlLike(input) ||
        type === 'application/yaml' ||
        type === 'application/x-yaml' ||
        type === 'application/x-www-form-urlencoded'
    );
}

export function isImage(input: string): boolean {
    return getMediaType(input)?.startsWith('image/') === true;
}

export function isAudio(input: string): boolean {
    return getMediaType(input)?.startsWith('audio/') === true;
}

export function isVideo(input: string): boolean {
    return getMediaType(input)?.startsWith('video/') === true;
}
