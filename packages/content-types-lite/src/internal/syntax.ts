export const TOKEN_PATTERN = /^[!#$%&'*+\-.^_`|~0-9A-Za-z]+$/;
export const MEDIA_TYPE_PATTERN = /^[!#$%&'*+\-.^_`|~0-9A-Za-z]+\/[!#$%&'*+\-.^_`|~0-9A-Za-z]+$/;

export function isToken(value: string): boolean {
    return TOKEN_PATTERN.test(value);
}

export function isBareMediaType(value: string): boolean {
    return MEDIA_TYPE_PATTERN.test(value);
}

export function splitHeaderSegments(value: string): string[] | null {
    const segments: string[] = [];
    let segment = '';
    let quoted = false;
    let escaped = false;

    for (const character of value) {
        if (escaped) {
            segment += character;
            escaped = false;
            continue;
        }

        if (quoted && character === '\\') {
            segment += character;
            escaped = true;
            continue;
        }

        if (character === '"') {
            quoted = !quoted;
            segment += character;
            continue;
        }

        if (character === ';' && !quoted) {
            segments.push(segment.trim());
            segment = '';
            continue;
        }

        segment += character;
    }

    if (quoted || escaped) {
        return null;
    }

    segments.push(segment.trim());
    return segments;
}
