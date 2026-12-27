'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');

const ROOT = path.join(__dirname, '..');
const CASES = [
    ['&amp;lt;tag&amp;gt;', '&lt;tag&gt;'],
    ['a=1&amp;b=2', 'a=1&b=2'],
    ['&lt;b&gt; &quot;q&quot; &apos;s&#39; &#x27;', '<b> "q" \'s\' \''],
    ['&#38;amp;', '&amp;'],
    ['&#xD800;', '&#xD800;'],
    ['\n  https://example.com/\n', 'https://example.com/'],
    [undefined, '']
];

for (const file of ['check-search.mjs', 'check-production-search.mjs']) {
    test(`${file} decodes each XML entity exactly once`, () => {
        const source = fs.readFileSync(path.join(ROOT, 'scripts', file), 'utf8');
        const match = source.match(/const XML_ENTITIES = [^\n]+\n[\s\S]*?\nfunction decode\(value\) \{\n[\s\S]*?\n\}\n/);
        assert.ok(match, 'single-pass decoder is missing');
        const decode = new Function(`${match[0]}return decode;`)();
        for (const [input, expected] of CASES) assert.equal(decode(input), expected);
        assert.ok(!source.includes("replace(/&amp;/g, '&')"), 'chained entity decoding must not return');
    });
}
