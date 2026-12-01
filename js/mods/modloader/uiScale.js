/**
 * UI 尺度核心（纯逻辑，无 DOM / fs）
 *
 * 管理器按「桌面软件」方式工作：
 *   - 主界面/子面板/小弹窗的字号与控件尺寸 = 设计值 × 字体档位系数，**不随窗口缩放**
 *   - 窗口变大只显示更多内容，不把字放大
 *   - CSS 侧统一写成 calc(设计值 * var(--ml-u, 1px))
 *
 * 标题画面按钮例外：按游戏画布的实际缩放等比缩放，并由 ModLoader 对齐到画布左上角。
 */
'use strict';

const FONT_LEVELS = {
    s: 11 / 13,
    m: 1,
    l: 15 / 13,
    xl: 17 / 13
};

const FONT_LEVEL_ORDER = ['s', 'm', 'l', 'xl'];

/** 旧版界面缩放 → 字体档位（90 / 125 为更早的遗留档） */
const LEGACY_UI_SCALE_MAP = {
    '70': 's',
    '85': 's',
    '90': 's',
    '100': 'm',
    '115': 'l',
    '125': 'xl',
    '130': 'xl'
};

function round4(value) {
    return Math.round(value * 10000) / 10000;
}

function normalizeFontLevel(value, fallback) {
    const level = value !== undefined && value !== null ? String(value).trim().toLowerCase() : '';
    if (Object.prototype.hasOwnProperty.call(FONT_LEVELS, level)) return level;
    return fallback || 'm';
}

function migrateLegacyScale(value) {
    const key = value !== undefined && value !== null ? String(value).trim() : '';
    return LEGACY_UI_SCALE_MAP[key] || '';
}

/**
 * 游戏画布当前缩放。
 * 优先 Graphics._realScale（已包含 F3 拉伸开关的语义）；取不到时按窗口/内部分辨率估算。
 */
function resolveGameScale(env) {
    const e = env || {};
    const real = Number(e.realScale);
    if (isFinite(real) && real > 0) return real;

    const innerWidth = Number(e.innerWidth) > 0 ? Number(e.innerWidth) : 1280;
    const innerHeight = Number(e.innerHeight) > 0 ? Number(e.innerHeight) : 720;
    const boxWidth = Number(e.boxWidth) > 0 ? Number(e.boxWidth) : 1280;
    const boxHeight = Number(e.boxHeight) > 0 ? Number(e.boxHeight) : 720;
    const scale = Math.min(innerWidth / boxWidth, innerHeight / boxHeight);
    return isFinite(scale) && scale > 0 ? scale : 1;
}

/**
 * 标题画面按钮位置：以游戏画布（canvas）左上角为基准，而不是窗口左上角。
 * 窗口宽高比与游戏不一致时，canvas 会居中并出现黑边；必须用 rect.left/top
 * 加上按画布缩放后的设计偏移，按钮才不会落进黑边。
 *
 * @param {{left:number, top:number, width:number}} rect canvas.getBoundingClientRect()
 * @param {number} boxWidth Graphics.boxWidth（画布内部宽度）
 * @param {number} buttonX 设计偏移 X（20）
 * @param {number} buttonY 设计偏移 Y（20）
 */
function computeTitlePosition(rect, boxWidth, buttonX, buttonY) {
    const r = rect || {};
    const width = Number(r.width);
    const bw = Number(boxWidth);
    const scale = isFinite(width) && width > 0 && isFinite(bw) && bw > 0
        ? width / bw
        : 1;
    const left = (Number(r.left) || 0) + (Number(buttonX) || 0) * scale;
    const top = (Number(r.top) || 0) + (Number(buttonY) || 0) * scale;
    return { left: round4(left), top: round4(top), scale: round4(scale) };
}

/**
 * @param {number} rawScale resolveGameScale 的结果（只用于标题画面按钮）
 * @param {string} fontLevel s | m | l | xl
 */
function computeMetrics(rawScale, fontLevel) {
    const level = normalizeFontLevel(fontLevel);
    const fontRatio = FONT_LEVELS[level];
    const raw = Number(rawScale);
    const safeRaw = isFinite(raw) && raw > 0 ? raw : 1;

    return {
        level: level,
        fontRatio: fontRatio,
        rawScale: safeRaw,
        // 主界面/小弹窗：固定桌面尺寸，只随字体档位变化
        unitPx: round4(fontRatio),
        popupUnitPx: round4(fontRatio),
        // 标题画面按钮：按游戏画布实际缩放
        windowUnitPx: round4(safeRaw)
    };
}

module.exports = function createUiScale() {
    return {
        FONT_LEVELS: FONT_LEVELS,
        FONT_LEVEL_ORDER: FONT_LEVEL_ORDER,
        LEGACY_UI_SCALE_MAP: LEGACY_UI_SCALE_MAP,
        normalizeFontLevel: normalizeFontLevel,
        migrateLegacyScale: migrateLegacyScale,
        resolveGameScale: resolveGameScale,
        computeTitlePosition: computeTitlePosition,
        computeMetrics: computeMetrics
    };
};

module.exports.FONT_LEVELS = FONT_LEVELS;
module.exports.FONT_LEVEL_ORDER = FONT_LEVEL_ORDER;
module.exports.LEGACY_UI_SCALE_MAP = LEGACY_UI_SCALE_MAP;
module.exports.normalizeFontLevel = normalizeFontLevel;
module.exports.migrateLegacyScale = migrateLegacyScale;
module.exports.resolveGameScale = resolveGameScale;
module.exports.computeTitlePosition = computeTitlePosition;
module.exports.computeMetrics = computeMetrics;
