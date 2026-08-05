/**
 * Common media types used in HTTP applications.
 *
 * Registered values follow the IANA Media Types registry. A small number of
 * widely deployed, unregistered values are explicitly marked as legacy.
 * @see https://www.iana.org/assignments/media-types/media-types.xhtml
 */
export const contentTypes = Object.freeze({
    // Text
    PLAIN_TEXT: 'text/plain',
    HTML: 'text/html',
    CSS: 'text/css',
    CSV: 'text/csv',
    XML: 'text/xml',
    MARKDOWN: 'text/markdown',
    RICH_TEXT: 'text/richtext',
    RTF_TEXT: 'text/rtf',
    JAVASCRIPT: 'text/javascript',
    EVENT_STREAM: 'text/event-stream',

    // Structured application data
    JSON: 'application/json',
    JSON_API: 'application/vnd.api+json',
    PROBLEM_JSON: 'application/problem+json',
    JSON_PATCH: 'application/json-patch+json',
    MERGE_PATCH_JSON: 'application/merge-patch+json',
    JSON_SEQUENCE: 'application/json-seq',
    XML_APP: 'application/xml',
    YAML: 'application/yaml',
    CBOR: 'application/cbor',
    JWT: 'application/jwt',
    MSGPACK: 'application/vnd.msgpack',
    PROTOBUF: 'application/protobuf',
    PROTOBUF_JSON: 'application/protobuf+json',
    FORM_URLENCODED: 'application/x-www-form-urlencoded',
    WASM: 'application/wasm',

    // Common unregistered or superseded values retained for interoperability
    NDJSON: 'application/x-ndjson',
    YAML_LEGACY: 'application/x-yaml',
    MSGPACK_LEGACY: 'application/x-msgpack',
    PROTOBUF_LEGACY: 'application/x-protobuf',

    // Multipart
    MULTIPART_FORM_DATA: 'multipart/form-data',
    MULTIPART_MIXED: 'multipart/mixed',
    MULTIPART_ALTERNATIVE: 'multipart/alternative',
    MULTIPART_DIGEST: 'multipart/digest',
    MULTIPART_RELATED: 'multipart/related',
    MULTIPART_SIGNED: 'multipart/signed',
    MULTIPART_ENCRYPTED: 'multipart/encrypted',

    // Documents and archives
    OCTET_STREAM: 'application/octet-stream',
    PDF: 'application/pdf',
    RTF: 'application/rtf',
    ZIP: 'application/zip',
    GZIP: 'application/gzip',
    TAR: 'application/x-tar',
    BZIP2: 'application/x-bzip2',
    SEVEN_ZIP: 'application/x-7z-compressed',
    MSWORD: 'application/msword',
    DOCX: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    EXCEL: 'application/vnd.ms-excel',
    XLSX: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    POWERPOINT: 'application/vnd.ms-powerpoint',
    PPTX: 'application/vnd.openxmlformats-officedocument.presentationml.presentation',

    // Images
    GIF: 'image/gif',
    PNG: 'image/png',
    JPEG: 'image/jpeg',
    WEBP: 'image/webp',
    SVG: 'image/svg+xml',
    HEIF: 'image/heif',
    AVIF: 'image/avif',
    BMP: 'image/bmp',
    TIFF: 'image/tiff',
    ICON: 'image/vnd.microsoft.icon',

    // Audio
    MP3: 'audio/mpeg',
    WAV: 'audio/wav',
    OGG_AUDIO: 'audio/ogg',
    AAC: 'audio/aac',
    FLAC: 'audio/flac',

    // Video
    MP4: 'video/mp4',
    WEBM: 'video/webm',
    OGG_VIDEO: 'video/ogg',
    MPEG_VIDEO: 'video/mpeg',
    QUICKTIME: 'video/quicktime',

    // Fonts
    WOFF: 'font/woff',
    WOFF2: 'font/woff2',
    TTF: 'font/ttf',
    OTF: 'font/otf',
} as const);

export type ContentTypeName = keyof typeof contentTypes;
export type MediaType = (typeof contentTypes)[ContentTypeName];

/** @deprecated Use {@link ContentTypeName}. Kept for compatibility with 1.x. */
export type ContentType = ContentTypeName;

export const {
    PLAIN_TEXT,
    HTML,
    CSS,
    CSV,
    XML,
    MARKDOWN,
    RICH_TEXT,
    RTF_TEXT,
    JAVASCRIPT,
    EVENT_STREAM,
    JSON,
    JSON_API,
    PROBLEM_JSON,
    JSON_PATCH,
    MERGE_PATCH_JSON,
    JSON_SEQUENCE,
    XML_APP,
    YAML,
    CBOR,
    JWT,
    MSGPACK,
    PROTOBUF,
    PROTOBUF_JSON,
    FORM_URLENCODED,
    WASM,
    NDJSON,
    YAML_LEGACY,
    MSGPACK_LEGACY,
    PROTOBUF_LEGACY,
    MULTIPART_FORM_DATA,
    MULTIPART_MIXED,
    MULTIPART_ALTERNATIVE,
    MULTIPART_DIGEST,
    MULTIPART_RELATED,
    MULTIPART_SIGNED,
    MULTIPART_ENCRYPTED,
    OCTET_STREAM,
    PDF,
    RTF,
    ZIP,
    GZIP,
    TAR,
    BZIP2,
    SEVEN_ZIP,
    MSWORD,
    DOCX,
    EXCEL,
    XLSX,
    POWERPOINT,
    PPTX,
    GIF,
    PNG,
    JPEG,
    WEBP,
    SVG,
    HEIF,
    AVIF,
    BMP,
    TIFF,
    ICON,
    MP3,
    WAV,
    OGG_AUDIO,
    AAC,
    FLAC,
    MP4,
    WEBM,
    OGG_VIDEO,
    MPEG_VIDEO,
    QUICKTIME,
    WOFF,
    WOFF2,
    TTF,
    OTF,
} = contentTypes;

export default contentTypes;
