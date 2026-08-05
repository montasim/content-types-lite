export const documentationNavigation = [
  {
    label: 'Start here',
    items: [
      { id: 'overview', label: 'Overview' },
      { id: 'install', label: 'Installation' },
      { id: 'quick-start', label: 'Quick start' },
    ],
  },
  {
    label: 'Reference',
    items: [
      { id: 'constants', label: 'Constants & types' },
      { id: 'formatting', label: 'Formatting' },
      { id: 'parsing', label: 'Parsing' },
      { id: 'matching', label: 'Matching' },
      { id: 'guards', label: 'Guards' },
    ],
  },
  {
    label: 'Guides',
    items: [
      { id: 'multipart', label: 'Multipart form data' },
      { id: 'scope', label: 'Package scope' },
    ],
  },
] as const;

export const canonicalConstants = [
  ['JSON', 'application/json'],
  ['YAML', 'application/yaml'],
  ['MSGPACK', 'application/vnd.msgpack'],
  ['PROTOBUF', 'application/protobuf'],
] as const;

export const guardNames = [
  'isContentType',
  'isJsonLike',
  'isXmlLike',
  'isTextual',
  'isImage',
  'isAudio',
  'isVideo',
] as const;
