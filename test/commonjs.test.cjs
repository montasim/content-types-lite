const assert = require('node:assert/strict');
const { it } = require('node:test');

it('supports CommonJS consumers and subpath exports', () => {
    const root = require('../dist/index.cjs');
    const format = require('../dist/format.cjs');

    assert.equal(root.JSON, 'application/json');
    assert.equal(root.default.JSON, 'application/json');
    assert.equal(format.withCharset(root.HTML), 'text/html; charset=utf-8');
});
