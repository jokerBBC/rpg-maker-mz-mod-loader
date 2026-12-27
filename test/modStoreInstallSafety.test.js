/**
 * Mod 商店安装安全回归测试
 * 用法：node test/modStoreInstallSafety.test.js
 */
'use strict';

const assert = require('assert');
const fs = require('fs');
const os = require('os');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const SRC = fs.readFileSync(path.join(ROOT, 'js/mods/libs/modStore.js'), 'utf8');

function extractFunction(name) {
    const start = SRC.indexOf('    function ' + name + '(');
    assert.ok(start >= 0, '函数未找到: ' + name);
    const next = SRC.indexOf('\n    function ', start + 1);
    assert.ok(next > start, '函数边界未找到: ' + name);
    return SRC.slice(start, next);
}

const FUNCTION_NAMES = [
    'ensureDir',
    'removePathSafe',
    'isDirectChildPath',
    'writeInstallJournal',
    'createRollbackError',
    'recoverInterruptedInstalls',
    'commitStagedPackage',
    'isSafePackageName',
    'normalizeVersion',
    'compareVersions',
    'resolvePackageEntryFileName',
    'listRootJsFiles',
    'discoverPackageScripts',
    'readPackageVersionAt',
    'readLocalPackageVersion',
    'assertStagedPackageVersion',
    'installFromEntry'
];

function buildModule(options) {
    const code = FUNCTION_NAMES.map(extractFunction).join('\n') +
        '\nreturn { installFromEntry: installFromEntry, recoverInterruptedInstalls: recoverInterruptedInstalls, assertStagedPackageVersion: assertStagedPackageVersion };';
    const factory = new Function(
        'fs', 'pathMod', 'TMP_ROOT', 'LOCALMODS_DIR', 'DEFAULT_MAX_BYTES',
        'getConfig', 'setJob', 'assertDownloadHost', 'downloadToFile',
        'extractStandardPackage', 'storeT', 'formatInstallError', 'logWarn',
        code
    );
    return factory(
        options.fs,
        path,
        options.tmpRoot,
        options.localmodsDir,
        104857600,
        function () { return { maxDownloadBytes: 104857600 }; },
        function (sourceId, packageName, job) { options.jobs.push(job); },
        function () {},
        function (url, dest) {
            fs.writeFileSync(dest, Buffer.from('zip'));
            return Promise.resolve({ bytes: 3, sha256: options.entry.sha256 });
        },
        function (buf, packageName, extractRoot) {
            const out = path.join(extractRoot, packageName);
            fs.mkdirSync(out, { recursive: true });
            const manifest = options.stagedVersion == null ? {} : { version: options.stagedVersion };
            fs.writeFileSync(path.join(out, 'modloader.json'), JSON.stringify(manifest), 'utf8');
            fs.writeFileSync(path.join(out, 'new.txt'), 'NEW', 'utf8');
            return out;
        },
        function (key) { return key; },
        function (err) { return err.message; },
        function () { options.warnings.push(Array.prototype.slice.call(arguments)); }
    );
}

function createCase(stagedVersion) {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), 'ml-modstore-safety-'));
    const localmodsDir = path.join(root, '_localmods');
    const tmpRoot = path.join(root, 'config', '.modstore-tmp');
    const packageName = 'ProbeMod';
    const finalPkg = path.join(localmodsDir, packageName);
    fs.mkdirSync(finalPkg, { recursive: true });
    fs.mkdirSync(tmpRoot, { recursive: true });
    fs.writeFileSync(path.join(finalPkg, 'modloader.json'), JSON.stringify({ version: '1.0.0' }), 'utf8');
    fs.writeFileSync(path.join(finalPkg, 'old.txt'), 'OLD', 'utf8');

    const state = {
        root: root,
        localmodsDir: localmodsDir,
        tmpRoot: tmpRoot,
        packageName: packageName,
        finalPkg: finalPkg,
        stagedVersion: stagedVersion,
        entry: {
            sourceId: 'probe-source',
            packageName: packageName,
            version: '2.0.0',
            sha256: 'a'.repeat(64),
            size: 3,
            downloadUrl: 'https://example.com/probe.zip'
        },
        jobs: [],
        warnings: [],
        renameCalls: [],
        copyCalls: [],
        renameHook: null
    };

    const trackedFs = {
        existsSync: fs.existsSync.bind(fs),
        statSync: fs.statSync.bind(fs),
        lstatSync: fs.lstatSync.bind(fs),
        readdirSync: fs.readdirSync.bind(fs),
        readFileSync: fs.readFileSync.bind(fs),
        writeFileSync: fs.writeFileSync.bind(fs),
        mkdirSync: fs.mkdirSync.bind(fs),
        unlinkSync: fs.unlinkSync.bind(fs),
        rmSync: fs.rmSync.bind(fs),
        copyFileSync: function (from, to) {
            state.copyCalls.push({ from: from, to: to });
            return fs.copyFileSync(from, to);
        },
        renameSync: function (from, to) {
            state.renameCalls.push({ from: from, to: to });
            if (state.renameHook) state.renameHook(from, to);
            return fs.renameSync(from, to);
        }
    };

    state.fs = trackedFs;
    state.api = buildModule(state);
    state.cleanup = function () {
        fs.rmSync(root, { recursive: true, force: true });
    };
    return state;
}

function listBackups(c) {
    return fs.readdirSync(c.localmodsDir)
        .filter(function (name) { return name.indexOf(c.packageName + '.bak-') === 0; });
}

function listInstallDirs(c) {
    return fs.readdirSync(c.tmpRoot, { withFileTypes: true })
        .filter(function (ent) { return ent.isDirectory() && ent.name.indexOf('dl-') === 0; })
        .map(function (ent) { return ent.name; });
}

function partialPath(c) {
    return path.join(c.tmpRoot, 'resume', c.entry.sha256 + '.partial');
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

console.log('modStoreInstallSafety.test.js');

(async function () {
    await test('版本不一致时旧包保持原样，暂存包和 partial 被清理', async function () {
        const c = createCase('1.0.0');
        try {
            await assert.rejects(c.api.installFromEntry(c.entry), /errVersionMismatch/);
            assert.strictEqual(fs.readFileSync(path.join(c.finalPkg, 'old.txt'), 'utf8'), 'OLD');
            assert.strictEqual(fs.existsSync(path.join(c.finalPkg, 'new.txt')), false);
            assert.deepStrictEqual(listBackups(c), []);
            assert.deepStrictEqual(listInstallDirs(c), []);
            assert.strictEqual(fs.existsSync(partialPath(c)), false);
            assert.strictEqual(c.jobs[c.jobs.length - 1].status, 'error');
        } finally {
            c.cleanup();
        }
    });

    await test('暂存包版本缺失或不可解析时失败关闭，旧包不受影响', async function () {
        const c = createCase(null);
        try {
            await assert.rejects(c.api.installFromEntry(c.entry), /errVersionMismatch/);
            assert.strictEqual(fs.readFileSync(path.join(c.finalPkg, 'old.txt'), 'utf8'), 'OLD');
            assert.strictEqual(fs.existsSync(path.join(c.finalPkg, 'new.txt')), false);
            assert.deepStrictEqual(listBackups(c), []);
            assert.strictEqual(c.jobs[c.jobs.length - 1].status, 'error');
        } finally {
            c.cleanup();
        }
    });

    await test('成功更新使用两次目录重命名，不复制 ZIP 或逐文件复制目录', async function () {
        const c = createCase('2.0.0');
        try {
            assert.strictEqual(await c.api.installFromEntry(c.entry), true);
            assert.strictEqual(fs.readFileSync(path.join(c.finalPkg, 'new.txt'), 'utf8'), 'NEW');
            assert.strictEqual(fs.existsSync(path.join(c.finalPkg, 'old.txt')), false);
            assert.deepStrictEqual(listBackups(c), []);
            assert.deepStrictEqual(listInstallDirs(c), []);
            assert.strictEqual(fs.existsSync(partialPath(c)), false);
            assert.strictEqual(c.jobs[c.jobs.length - 1].status, 'done');
            assert.strictEqual(c.copyCalls.length, 0);
            assert.ok(c.renameCalls.some(function (call) {
                return call.from === c.finalPkg && call.to.indexOf('.bak-') >= 0;
            }));
            assert.ok(c.renameCalls.some(function (call) {
                return call.from.indexOf(c.tmpRoot + path.sep) === 0 && call.to === c.finalPkg;
            }));
        } finally {
            c.cleanup();
        }
    });

    await test('新包提交失败时自动恢复旧包', async function () {
        const c = createCase('2.0.0');
        try {
            c.renameHook = function (from, to) {
                if (from.indexOf(c.tmpRoot + path.sep) === 0 && to === c.finalPkg) {
                    throw new Error('commit failed');
                }
            };
            await assert.rejects(c.api.installFromEntry(c.entry), /commit failed/);
            assert.strictEqual(fs.readFileSync(path.join(c.finalPkg, 'old.txt'), 'utf8'), 'OLD');
            assert.strictEqual(fs.existsSync(path.join(c.finalPkg, 'new.txt')), false);
            assert.deepStrictEqual(listBackups(c), []);
            assert.deepStrictEqual(listInstallDirs(c), []);
            assert.strictEqual(c.jobs[c.jobs.length - 1].status, 'error');
            assert.ok(c.renameCalls.some(function (call) {
                return call.from.indexOf('.bak-') >= 0 && call.to === c.finalPkg;
            }));
        } finally {
            c.cleanup();
        }
    });

    await test('回滚失败时保留备份和日志，下次启动可恢复', async function () {
        const c = createCase('2.0.0');
        try {
            c.renameHook = function (from, to) {
                if (to === c.finalPkg && (from.indexOf(c.tmpRoot + path.sep) === 0 || from.indexOf('.bak-') >= 0)) {
                    throw new Error('rename blocked');
                }
            };
            let failure = null;
            try {
                await c.api.installFromEntry(c.entry);
            } catch (e) {
                failure = e;
            }
            assert.ok(failure);
            assert.strictEqual(failure.message, 'errRollbackFailed');
            assert.strictEqual(failure.preserveTmp, true);
            assert.strictEqual(fs.existsSync(c.finalPkg), false);
            assert.strictEqual(listBackups(c).length, 1);
            assert.strictEqual(listInstallDirs(c).length, 1);

            c.renameHook = null;
            c.api.recoverInterruptedInstalls();
            assert.strictEqual(fs.readFileSync(path.join(c.finalPkg, 'old.txt'), 'utf8'), 'OLD');
            assert.deepStrictEqual(listBackups(c), []);
            assert.deepStrictEqual(listInstallDirs(c), []);
        } finally {
            c.cleanup();
        }
    });

    await test('崩溃恢复识别已提交的新包并清理旧备份', async function () {
        const c = createCase('2.0.0');
        try {
            const backupPath = c.finalPkg + '.bak-recovery';
            fs.renameSync(c.finalPkg, backupPath);
            fs.mkdirSync(c.finalPkg, { recursive: true });
            fs.writeFileSync(path.join(c.finalPkg, 'modloader.json'), JSON.stringify({ version: '2.0.0' }), 'utf8');
            fs.writeFileSync(path.join(c.finalPkg, 'new.txt'), 'NEW', 'utf8');
            const tmpDir = path.join(c.tmpRoot, 'dl-recovery');
            fs.mkdirSync(tmpDir, { recursive: true });
            fs.writeFileSync(path.join(tmpDir, 'install-journal.json'), JSON.stringify({
                packageName: c.packageName,
                finalPkg: c.finalPkg,
                backupPath: backupPath,
                expectedVersion: '2.0.0',
                hadOld: true
            }), 'utf8');

            c.api.recoverInterruptedInstalls();
            assert.strictEqual(fs.readFileSync(path.join(c.finalPkg, 'new.txt'), 'utf8'), 'NEW');
            assert.strictEqual(fs.existsSync(backupPath), false);
            assert.deepStrictEqual(listInstallDirs(c), []);
        } finally {
            c.cleanup();
        }
    });

    console.log('All modStore install safety tests passed.');
})().catch(function (e) {
    console.error(e.stack || e);
    process.exitCode = 1;
});
