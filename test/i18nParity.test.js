/**
 * 语言包一致性检查：三语键集合一致 + 字体档位键存在
 * 用法：在仓库根目录执行  node test/i18nParity.test.js
 */
'use strict';

const assert = require('assert');
const fs = require('fs');
const path = require('path');

const LANG_DIR = path.join(__dirname, '../js/mods/config/language');
const LANGS = ['zh_CN', 'zh_TW', 'en'];
const REQUIRED = [
    'settings.fontSize',
    'settings.fontSmall',
    'settings.fontStandard',
    'settings.fontLarge',
    'settings.fontXLarge'
];

function load(name) {
    return JSON.parse(fs.readFileSync(path.join(LANG_DIR, name + '.json'), 'utf8'));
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

console.log('i18nParity.test.js');

const packs = {};
LANGS.forEach(function (name) { packs[name] = load(name); });

test('all language packs share the same key set', () => {
    const base = Object.keys(packs.zh_CN).sort();
    LANGS.forEach(function (name) {
        const keys = Object.keys(packs[name]).sort();
        assert.deepStrictEqual(keys, base, name + ' keys differ from zh_CN');
    });
});

test('font size keys exist in every language', () => {
    LANGS.forEach(function (name) {
        REQUIRED.forEach(function (key) {
            assert.ok(Object.prototype.hasOwnProperty.call(packs[name], key), name + ' missing ' + key);
            assert.ok(String(packs[name][key]).trim().length > 0, name + ' empty ' + key);
        });
    });
});

console.log('all passed');
