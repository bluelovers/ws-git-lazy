"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.gitChangeRootDir = gitChangeRootDir;
exports._core = _core;
const git_1 = require("@git-lazy/util/spawn/git");
const root_1 = require("@git-lazy/root");
const fast_glob_1 = require("@bluelovers/fast-glob");
const stringify_1 = require("@lazy-spawn/stringify");
/**
 * 以 git filter-branch --subdirectory-filter 將 targetPath 過濾為新的根目錄 (Root Directory)，
 * 依路徑段逐層重寫歷史
 *
 * 執行前強制驗證 cwd 為 git 根目錄，且需 yesDoIt 明確確認
 *
 * @see https://stackoverflow.com/a/11764065/4563339
 */
function gitChangeRootDir(options) {
    const { bin = 'git', cwd, yesDoIt, force, stdio = 'inherit' } = options;
    /** 僅允許在 git 根目錄執行，避免過濾出錯誤的歷史範圍 */
    if (!(0, root_1.isGitRoot)(cwd)) {
        throw new RangeError(`cwd not a git root ${cwd}`);
    }
    /** 破壞性操作需明確確認，防止誤執行造成資料遺失 */
    if (!yesDoIt) {
        const msg = `options.yesDoIt must be true, this is unsafe action, make sure u backup all data`;
        throw new Error(msg);
    }
    let { targetPath } = options;
    /** 以 glob 確認 targetPath 恰對應單一目錄，排除 .git */
    let ls = (0, fast_glob_1.sync)([
        targetPath,
        '!**/.git',
    ], {
        cwd,
        onlyFiles: false,
        onlyDirectories: true,
    });
    /** 匹配數量非 1 時拒絕，避免過濾到非預期路徑 */
    if (ls.length != 1) {
        throw new RangeError(`targetPath is not allow, [${ls}], length: ${ls.length}`);
    }
    /**
     * 依路徑段逐層執行：前一段成為根目錄後，
     * 下一段方能於新根目錄之下繼續過濾
     */
    return targetPath
        .split('/')
        .map((targetPath) => {
        console.debug(`current: ${targetPath}`);
        return _core({
            bin,
            cwd,
            targetPath,
            force,
            stdio,
        });
    });
}
/**
 * 以 git filter-branch --subdirectory-filter 將指定層級過濾為根目錄
 *
 * @param options - 已補齊必要值的執行選項
 * @throws Error 無法建立備份 (Backup) 或 filter-branch 執行失敗
 */
function _core(options) {
    const { bin = 'git', cwd, targetPath, force, stdio = 'inherit' } = options;
    /** 拒絕空值或非字串路徑，避免 filter-branch 收到無效篩選 */
    if (typeof targetPath !== 'string' || targetPath === '') {
        throw new RangeError(`targetPath is not allow, '${targetPath}'`);
    }
    /**
     * --tag-name-filter cat 保留原標籤名稱，
     * --all 覆蓋全部分支與 ref，force 時加入 -f 允許覆寫備份 (Backup)
     */
    let cp = (0, git_1.crossSpawnSync)(bin, [
        'filter-branch',
        '--subdirectory-filter',
        targetPath,
        '--tag-name-filter',
        'cat',
        force ? '-f' : '',
        '--',
        '--all',
    ], {
        cwd,
        stripAnsi: true,
        stdio,
    });
    let msg = (0, stringify_1.crossSpawnOutput)(cp.output);
    /** 無法建立備份 (Backup) 時直接拋出輸出內容 */
    if (/Cannot create a new backup/i.test(msg)) {
        throw new Error(msg);
    }
    /** filter-branch 執行錯誤時拋出原始錯誤 */
    else if (cp.error) {
        throw cp.error;
    }
    return cp;
}
exports.default = gitChangeRootDir;
//# sourceMappingURL=index.js.map