import { getMediaType, isJsonLike, isTextual, isXmlLike } from 'content-types-lite';

export * from 'content-types-lite';

/** Return human-readable labels used only by the playground result panel. */
export function getContentGuards(input: string): string[] {
  const type = getMediaType(input);
  if (!type) return [];

  const guards = [
    isJsonLike(input) && 'JSON-like',
    isXmlLike(input) && 'XML-like',
    isTextual(input) && 'Textual',
    type.startsWith('image/') && 'Image',
    type.startsWith('audio/') && 'Audio',
    type.startsWith('video/') && 'Video',
  ].filter((value): value is string => Boolean(value));

  return guards.length > 0 ? guards : ['Valid content type'];
}
