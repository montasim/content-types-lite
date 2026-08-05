import { describe, expect, it } from 'vitest';

import {
  formatContentType,
  getContentGuards,
  matchesMediaType,
  normalizeContentType,
  parseContentType,
} from './index';

describe('Content-Type utilities', () => {
  it('parses and normalizes header parameters', () => {
    expect(parseContentType('Application/Problem+JSON; Charset="utf-8"')).toEqual({
      type: 'application/problem+json',
      parameters: { charset: 'utf-8' },
    });
  });

  it('rejects malformed and duplicate parameters', () => {
    expect(parseContentType('invalid')).toBeNull();
    expect(parseContentType('text/plain; charset=utf-8; charset=ascii')).toBeNull();
  });

  it('formats and normalizes values safely', () => {
    expect(formatContentType('TEXT/PLAIN', { title: 'hello world' })).toBe(
      'text/plain; title="hello world"'
    );
    expect(normalizeContentType('Text/HTML; Charset="utf-8"')).toBe('text/html; charset=utf-8');
  });

  it('matches wildcards and structured suffixes', () => {
    expect(matchesMediaType('image/avif', 'image/*')).toBe(true);
    expect(matchesMediaType('application/problem+json', 'application/*+json')).toBe(true);
  });

  it('returns useful guard labels', () => {
    expect(getContentGuards('application/vnd.api+json')).toEqual(['JSON-like', 'Textual']);
  });
});
