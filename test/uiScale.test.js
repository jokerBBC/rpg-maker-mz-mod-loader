/**
 * uiScale 单元测试（字体档位 / 画布尺度 / 旧配置迁移）
 * 用法：在仓库根目录执行  node test/uiScale.test.js
 */
'use strict';

const assert = require('assert');
const path = require('path');

const createUiScale = require(path.join(__dirname, '../js/mods/modloader/uiScale'));
const ui = createUiScale();

function test(name, fn) {
    try {
        fn();
        console.log('  ok  ' + name);
    } catch (e) {
        console.error(' FAIL ' + name);
        throw e;
    }
}

console.log('uiScale.test.js');

test('normalizeFontLevel: default / case / invalid', () => {
    assert.strictEqual(ui.normalizeFontLevel(undefined), 'm');
    assert.strictEqual(ui.normalizeFontLevel(null), 'm');
    assert.strictEqual(ui.normalizeFontLevel(''), 'm');
    assert.strictEqual(ui.normalizeFontLevel('XL'), 'xl');
    assert.strictEqual(ui.normalizeFontLevel(' l '), 'l');
    assert.strictEqual(ui.normalizeFontLevel('nope'), 'm');
    assert.strictEqual(ui.normalizeFontLevel('nope', 's'), 's');
});

test('migrateLegacyScale: old five levels + legacy 90/125', () => {
    assert.strictEqual(ui.migrateLegacyScale('70'), 's');
    assert.strictEqual(ui.migrateLegacyScale('85'), 's');
    assert.strictEqual(ui.migrateLegacyScale('90'), 's');
    assert.strictEqual(ui.migrateLegacyScale('100'), 'm');
    assert.strictEqual(ui.migrateLegacyScale('115'), 'l');
    assert.strictEqual(ui.migrateLegacyScale('125'), 'xl');
    assert.strictEqual(ui.migrateLegacyScale('130'), 'xl');
    assert.strictEqual(ui.migrateLegacyScale('999'), '');
    assert.strictEqual(ui.migrateLegacyScale(undefined), '');
});

test('resolveGameScale: realScale wins', () => {
    const scale = ui.resolveGameScale({
        realScale: 1.5,
        innerWidth: 800,
        innerHeight: 450,
        boxWidth: 1280,
        boxHeight: 720
    });
    assert.strictEqual(scale, 1.5);
});

test('resolveGameScale: fallback to window / box', () => {
    assert.strictEqual(ui.resolveGameScale({
        realScale: 0,
        innerWidth: 1920,
        innerHeight: 1080,
        boxWidth: 1280,
        boxHeight: 720
    }), 1.5);
    assert.strictEqual(ui.resolveGameScale({
        innerWidth: 1080,
        innerHeight: 612,
        boxWidth: 1280,
        boxHeight: 720
    }), 1080 / 1280);
    assert.strictEqual(ui.resolveGameScale({}), 1);
});

test('computeMetrics: UI unit fixed at 1× / standard regardless of window', () => {
    const m = ui.computeMetrics(1, 'm');
    assert.strictEqual(m.level, 'm');
    assert.strictEqual(m.fontRatio, 1);
    assert.strictEqual(m.unitPx, 1);
    assert.strictEqual(m.popupUnitPx, 1);
    assert.strictEqual(m.windowUnitPx, 1);

    const big = ui.computeMetrics(2, 'm');
    assert.strictEqual(big.unitPx, 1);
    assert.strictEqual(big.popupUnitPx, 1);
    assert.strictEqual(big.windowUnitPx, 2);
});

test('computeMetrics: font level scales UI, window unit does not', () => {
    const m = ui.computeMetrics(1.5, 'l');
    const ratio = 15 / 13;
    assert.strictEqual(m.unitPx, Math.round(ratio * 10000) / 10000);
    assert.strictEqual(m.popupUnitPx, Math.round(ratio * 10000) / 10000);
    assert.strictEqual(m.windowUnitPx, 1.5);
});

test('computeMetrics: small canvas scale keeps UI fixed, title follows raw', () => {
    const m = ui.computeMetrics(0.557, 'm');
    assert.strictEqual(m.unitPx, 1);
    assert.strictEqual(m.popupUnitPx, 1);
    assert.strictEqual(m.windowUnitPx, 0.557);
});

test('computeMetrics: invalid scale falls back to 1', () => {
    const m = ui.computeMetrics(0, 'm');
    assert.strictEqual(m.rawScale, 1);
    assert.strictEqual(m.unitPx, 1);
    assert.strictEqual(m.windowUnitPx, 1);
});

test('computeTitlePosition: letterboxed canvas keeps button inside canvas', () => {
    // 713 宽的窗口显示 1280 画布，上下黑边：canvas top=156，scale=0.557
    const pos = ui.computeTitlePosition(
        { left: 0, top: 156, width: 713 },
        1280,
        20,
        20
    );
    assert.strictEqual(pos.left, 11.1406);
    assert.strictEqual(pos.top, 167.1406);
    assert.strictEqual(pos.scale, 0.557);
});

test('computeTitlePosition: pillarboxed canvas offsets button inside canvas', () => {
    // 1080 宽窗口显示 1280 画布，左右黑边：canvas left=200，scale=0.84375
    const pos = ui.computeTitlePosition(
        { left: 200, top: 0, width: 1080 },
        1280,
        20,
        20
    );
    assert.strictEqual(pos.left, 216.875);
    assert.strictEqual(pos.top, 16.875);
});

console.log('all passed');
