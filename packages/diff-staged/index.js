"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.gitDiffStaged = gitDiffStaged;
exports.gitDiffStagedDir = gitDiffStagedDir;
exports.gitDiffStagedFile = gitDiffStagedFile;
const root_1 = require("@git-lazy/root");
const spawn_1 = require("@git-lazy/spawn");
const data_1 = require("@git-lazy/spawn/lib/data");
/**
 * 取得已暫存 (Staged) 的檔案清單
 *
 * @param git_root - 倉庫路徑
 * @param options - git 可執行檔 (Executable) 選項
 * @returns 已暫存檔案路徑陣列
 */
function gitDiffStaged(git_root, options) {
    /** 轉為可用的 git 倉庫根目錄，後續指令皆以此為 cwd */
    git_root = (0, root_1.hasGit)(git_root);
    const { bin = 'git' } = (options || {});
    let cp = (0, spawn_1.crossSpawnGitSync)(bin, 'diff --cached --name-only'.split(' '), {
        cwd: git_root,
        stripAnsi: true,
    });
    return (0, data_1.handleSpawnOutputArray)(cp.stdout.toString());
}
/**
 * 取得目錄層級的變更統計：併入已暫存 (Staged) 與未暫存的 dirstat 結果
 *
 * @param git_root - 倉庫路徑
 * @param options - git 可執行檔 (Executable) 選項
 * @returns 去除占比數字後的目錄清單
 */
function gitDiffStagedDir(git_root, options) {
    /** 轉為可用的 git 倉庫根目錄，後續指令皆以此為 cwd */
    git_root = (0, root_1.hasGit)(git_root);
    const { bin = 'git' } = (options || {});
    /** 已暫存 (Staged) 變更的目錄占比統計 (Dirstat) */
    let cp = (0, spawn_1.crossSpawnGitSync)(bin, 'diff --cached --dirstat=files,0 --no-color'.split(' '), {
        cwd: git_root,
        stripAnsi: true,
    });
    /** 未暫存變更的目錄占比統計 (Dirstat)，與暫存結果合併涵蓋全部變更 */
    let cp2 = (0, spawn_1.crossSpawnGitSync)(bin, 'diff --dirstat=files,0 --no-color'.split(' '), {
        cwd: git_root,
        stripAnsi: true,
    });
    return (0, data_1.handleSpawnOutputArray)([
        cp.stdout.toString(),
        cp2.stdout.toString(),
    ].join('\n'), s => {
        /** dirstat 行首為占比 (Percentage) 數字，去除後只保留目錄名 */
        return s.replace(/^\s+\d+(\.\d+)%\s+/, '');
    });
}
/**
 * 取得檔案層級的變更清單：併入已暫存 (Staged) 與未暫存的變更
 *
 * @param git_root - 倉庫路徑
 * @param options - git 可執行檔 (Executable) 選項
 * @returns 檔案路徑陣列
 */
function gitDiffStagedFile(git_root, options) {
    /** 轉為可用的 git 倉庫根目錄，後續指令皆以此為 cwd */
    git_root = (0, root_1.hasGit)(git_root);
    const { bin = 'git' } = (options || {});
    /** 已暫存 (Staged) 變更的檔案清單 */
    let cp = (0, spawn_1.crossSpawnGitSync)(bin, 'diff --cached --name-only --relative'.split(' '), {
        cwd: git_root,
        stripAnsi: true,
    });
    /** 未暫存變更的檔案清單，與暫存結果合併涵蓋全部變更 */
    let cp2 = (0, spawn_1.crossSpawnGitSync)(bin, 'diff --name-only --relative'.split(' '), {
        cwd: git_root,
        stripAnsi: true,
    });
    return (0, data_1.handleSpawnOutputArray)([
        cp.stdout.toString(),
        cp2.stdout.toString(),
    ].join('\n'));
}
exports.default = gitDiffStagedFile;
//# sourceMappingURL=index.js.map