/**
 * 更新日志 Markdown 安全渲染回归测试
 * 用法：node test/changelogSanitization.test.js
 */
'use strict';

const assert = require('assert');
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const SRC = fs.readFileSync(path.join(ROOT, 'js/mods/ModLoader.js'), 'utf8');

function extractFunction(name) {
    const start = SRC.indexOf('    function ' + name + '(');
    assert.ok(start >= 0, '函数未找到: ' + name);
    const next = SRC.indexOf('\n    function ', start + 1);
    assert.ok(next > start, '函数边界未找到: ' + name);
    return SRC.slice(start, next);
}

function escapeHtml(value) {
    return String(value == null ? '' : value)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

function buildParser(options) {
    const code = extractFunction('parseMarkdownToHtml') +
        '\nreturn parseMarkdownToHtml;';
    return new Function(
        'marked', 'DOMPurify', 'loadMarkedLibrary', 'loadSanitizerLibrary', 'escapeHtml', 'log',
        code
    )(
        options.marked,
        options.DOMPurify,
        options.loadMarkedLibrary || function () { return true; },
        options.loadSanitizerLibrary || function () { return true; },
        escapeHtml,
        function () {}
    );
}

async function test(name, fn) {
    try {
        await fn();
        console.log('  ok  ' + name);
    } catch (e) {
        console.error(' FAIL ' + name);
        throw e;
    }
}

console.log('changelogSanitization.test.js');

(async function () {
    await test('marked 输出必须经过 DOMPurify 消毒', async function () {
        const dirty = '<p><img src=x onerror="globalThis.__xssProbe=1">' +
            '<a href="javascript:globalThis.__xssProbe=2">click</a></p>';
        const calls = [];
        const parser = buildParser({
            marked: {
                setOptions: function () {},
                parse: function () { return dirty; }
            },
            DOMPurify: {
                isSupported: true,
                sanitize: function (html, config) {
                    calls.push({ html: html, config: config });
                    return '<p><img src="x"><a>click</a></p>';
                }
            }
        });

        const clean = parser(dirty);
        assert.strictEqual(clean, '<p><img src="x"><a>click</a></p>');
        assert.strictEqual(calls.length, 1);
        assert.strictEqual(calls[0].html, dirty);
        assert.deepStrictEqual(calls[0].config.USE_PROFILES, { html: true });
        assert.ok(calls[0].config.FORBID_TAGS.indexOf('iframe') >= 0);
        assert.ok(calls[0].config.FORBID_ATTR.indexOf('style') >= 0);
    });

    await test('消毒库缺失时回退为转义纯文本', async function () {
        const payload = '<img src=x onerror="globalThis.__xssProbe=1">';
        const parser = buildParser({
            marked: { setOptions: function () {}, parse: function () { return payload; } },
            DOMPurify: undefined,
            loadSanitizerLibrary: function () { return false; }
        });
        const out = parser(payload);
        assert.ok(out.indexOf('&lt;img') >= 0);
        assert.strictEqual(out.indexOf('<img'), -1);
    });

    await test('DOMPurify 不支持当前 DOM 时回退为转义纯文本', async function () {
        const payload = '<svg onload="globalThis.__xssProbe=1"></svg>';
        const parser = buildParser({
            marked: { setOptions: function () {}, parse: function () { return payload; } },
            DOMPurify: { isSupported: false, sanitize: function () { throw new Error('should not run'); } }
        });
        const out = parser(payload);
        assert.ok(out.indexOf('&lt;svg') >= 0);
        assert.strictEqual(out.indexOf('<svg'), -1);
    });

    await test('消毒过程抛错时回退为转义纯文本', async function () {
        const payload = '<img src=x onerror="globalThis.__xssProbe=1">';
        const parser = buildParser({
            marked: { setOptions: function () {}, parse: function () { return payload; } },
            DOMPurify: {
                isSupported: true,
                sanitize: function () { throw new Error('sanitize failed'); }
            }
        });
        const out = parser(payload);
        assert.ok(out.indexOf('&lt;img') >= 0);
        assert.strictEqual(out.indexOf('<img'), -1);
    });

    await test('本地 DOMPurify 依赖存在且版本固定', async function () {
        const vendor = fs.readFileSync(path.join(ROOT, 'js/mods/libs/purify.min.js'), 'utf8');
        assert.ok(vendor.indexOf('DOMPurify 3.2.6') >= 0);
    });

    console.log('All changelog sanitization tests passed.');
})().catch(function (e) {
    console.error(e.stack || e);
    process.exitCode = 1;
});
