/**
 * 管理器在线更新：已移除旧功能文件不得被 remove[] 删除
 * 用法：node test/updaterPreserveLegacy.test.js
 */
'use strict';

const assert = require('assert');
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const SRC = fs.readFileSync(path.join(ROOT, 'js/mods/libs/modLoaderUpdater.js'), 'utf8');

function extractFn(src, name) {
    const start = src.indexOf('function ' + name + '(');
    assert.ok(start >= 0, '函数未找到: ' + name);
    let i = src.indexOf('{', start);
    let depth = 0;
    for (; i < src.length; i++) {
        if (src[i] === '{') depth++;
        else if (src[i] === '}') { depth--; if (depth === 0) return src.slice(start, i + 1); }
    }
    throw new Error('括号未配平: ' + name);
}

function test(name, fn) {
    try {
        fn();
        console.log('  ok  ' + name);
    } catch (e) {
        console.error(' FAIL ' + name);
        throw e;
    }
}

console.log('updaterPreserveLegacy.test.js');

const names = [
    'normalizeRelPath',
    'isHardRejectedPath',
    'isWhitelistedPath',
    'isPublishExcludedPath',
    'isCatalogEligiblePath',
    'isPreservedLegacyPath',
    'validateCatalog'
];
const code = 'function t(k){return k;}\n' +
    names.map(function (n) { return extractFn(SRC, n); }).join('\n') +
    '\nreturn { validateCatalog: validateCatalog, isPreservedLegacyPath: isPreservedLegacyPath };';
const api = new Function(code)();

test('preserved legacy paths are detected', () => {
    assert.strictEqual(api.isPreservedLegacyPath('libs/piracyGate.js'), true);
    assert.strictEqual(api.isPreservedLegacyPath('tools/modstore/gui'), true);
    assert.strictEqual(api.isPreservedLegacyPath('tools/modstore/gui/server.js'), true);
    assert.strictEqual(api.isPreservedLegacyPath('tools/modstore/gui/public/app.js'), true);
    assert.strictEqual(api.isPreservedLegacyPath('libs/modStore.js'), false);
    assert.strictEqual(api.isPreservedLegacyPath('tools/modstore/README.md'), false);
});

test('catalog.remove skips preserved legacy paths', () => {
    const sha = 'a'.repeat(64);
    const res = api.validateCatalog({
        schema: 1,
        version: 'V9.9.9',
        files: [{ path: 'libs/modStore.js', sha256: sha, size: 10 }],
        remove: [
            'libs/piracyGate.js',
            'tools/modstore/gui/server.js',
            'tools/modstore/gui/start-gui.bat',
            'docs/old-doc.md'
        ]
    });
    assert.strictEqual(res.ok, true);
    assert.deepStrictEqual(res.remove, ['docs/old-doc.md']);
});

test('piracyGate is still excluded from catalog files', () => {
    const sha = 'a'.repeat(64);
    const res = api.validateCatalog({
        schema: 1,
        version: 'V9.9.9',
        files: [{ path: 'libs/piracyGate.js', sha256: sha, size: 1 }],
        remove: []
    });
    assert.strictEqual(res.ok, false);
});

console.log('all passed');
