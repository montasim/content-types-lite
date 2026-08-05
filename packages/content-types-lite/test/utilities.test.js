import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import {
    formatContentType,
    getMediaType,
    isAudio,
    isContentType,
    isImage,
    isJsonLike,
    isTextual,
    isVideo,
    isXmlLike,
    matchesMediaType,
    normalizeContentType,
    parseContentType,
    withCharset,
} from '../dist/index.js';

describe('parseContentType', () => {
    it('parses and normalizes a header value', () => {
        const parsed = parseContentType('Text/HTML; Charset="utf-8"; title="a; b"');
        assert.deepEqual(parsed, {
            type: 'text/html',
            parameters: { charset: 'utf-8', title: 'a; b' },
        });
        assert(parsed && Object.isFrozen(parsed));
        assert(parsed && Object.isFrozen(parsed.parameters));
    });

    it('rejects malformed and ambiguous values', () => {
        for (const value of [
            '',
            'not-a-type',
            'text/plain;',
            'text/plain; charset',
            'text/plain; charset=utf-8; charset=ascii',
            'text/plain; title="unterminated',
        ]) {
            assert.equal(parseContentType(value), null, value);
        }
    });

    it('returns a normalized bare media type', () => {
        assert.equal(getMediaType('Application/JSON; Charset=UTF-8'), 'application/json');
        assert.equal(getMediaType('invalid'), null);
    });
});

describe('formatContentType', () => {
    it('formats tokens and safely quotes other values', () => {
        assert.equal(
            formatContentType('Text/Plain', {
                charset: 'utf-8',
                title: 'hello "world"',
            }),
            'text/plain; charset=utf-8; title="hello \\"world\\""',
        );
    });

    it('provides charset and normalization conveniences', () => {
        assert.equal(withCharset('text/html'), 'text/html; charset=utf-8');
        assert.equal(
            normalizeContentType('Text/HTML; Charset="utf-8"'),
            'text/html; charset=utf-8',
        );
    });

    it('rejects invalid or injectable values', () => {
        assert.throws(() => formatContentType('invalid'), TypeError);
        assert.throws(
            () => formatContentType('text/plain', { title: 'ok\r\nX-Evil: true' }),
            TypeError,
        );
        assert.throws(() => formatContentType('text/plain', { 'not valid': 'value' }), TypeError);
    });
});

describe('matching and guards', () => {
    it('matches exact, top-level, global, and suffix patterns', () => {
        assert(matchesMediaType('image/png', 'image/png'));
        assert(matchesMediaType('image/png', 'image/*'));
        assert(matchesMediaType('image/png; quality=high', '*/*'));
        assert(matchesMediaType('application/problem+json', 'application/*+json'));
        assert(!matchesMediaType('application/json', 'application/*+json'));
        assert(!matchesMediaType('invalid', '*/*'));
    });

    it('recognizes valid and structured media types', () => {
        assert(isContentType('application/json; charset=utf-8'));
        assert(!isContentType(42));
        assert(isJsonLike('application/problem+json'));
        assert(isXmlLike('image/svg+xml'));
        assert(isTextual('application/yaml'));
        assert(isImage('image/avif'));
        assert(isAudio('audio/mpeg'));
        assert(isVideo('video/mp4'));
    });
});
