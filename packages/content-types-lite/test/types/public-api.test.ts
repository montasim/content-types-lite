import contentTypes, {
    type ContentType,
    type ContentTypeName,
    type MediaType,
    JSON,
    formatContentType,
    parseContentType,
} from 'content-types-lite';
import { withCharset } from 'content-types-lite/format';

const name: ContentTypeName = 'JSON';
const legacyName: ContentType = name;
const mediaType: MediaType = JSON;

void contentTypes[name];
void contentTypes[legacyName];
formatContentType(mediaType, { charset: 'utf-8' });
withCharset(contentTypes.HTML);
parseContentType('application/json');

// @ts-expect-error unknown keys are rejected
const invalidName: ContentTypeName = 'NOT_REAL';

// @ts-expect-error arbitrary strings are not known MediaType values
const invalidMediaType: MediaType = 'application/not-real';

void invalidName;
void invalidMediaType;
