import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import contentTypes, {
    JSON,
    MSGPACK,
    MSGPACK_LEGACY,
    PROTOBUF,
    PROTOBUF_LEGACY,
    YAML,
    YAML_LEGACY,
} from '../dist/index.js';

describe('media type constants', () => {
    it('preserves the 1.x default export shape', () => {
        assert.equal(contentTypes.JSON, 'application/json');
        assert.equal(contentTypes.PDF, 'application/pdf');
        assert(Object.keys(contentTypes).length > 60);
    });

    it('exports named literal constants', () => {
        assert.equal(JSON, contentTypes.JSON);
        assert.equal(YAML, 'application/yaml');
        assert.equal(MSGPACK, 'application/vnd.msgpack');
        assert.equal(PROTOBUF, 'application/protobuf');
    });

    it('labels common legacy values explicitly', () => {
        assert.equal(YAML_LEGACY, 'application/x-yaml');
        assert.equal(MSGPACK_LEGACY, 'application/x-msgpack');
        assert.equal(PROTOBUF_LEGACY, 'application/x-protobuf');
    });

    it('is immutable', () => {
        assert(Object.isFrozen(contentTypes));
        assert.throws(() => {
            contentTypes.JSON = 'text/plain';
        }, TypeError);
    });
});
