"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.gitUntrackedFile = gitUntrackedFile;
exports.gitUntrackedDir = gitUntrackedDir;
const git_1 = require("@git-lazy/util/spawn/git");
const sort_tree_1 = require("@lazy-glob/sort-tree");
const array_hyper_unique_1 = require("array-hyper-unique");
const data_1 = require("@git-lazy/util/spawn/data");
const root_1 = require("@git-lazy/root");
const path_1 = require("path");
/**
 * 取得未追蹤 (Untracked) 的檔案清單
 *
 * @param git_root - 倉庫路徑
 * @param options - git 可執行檔 (Executable) 選項
 * @returns 未追蹤檔案路徑陣列
 */
function gitUntrackedFile(git_root, options) {
    /** 轉為可用的 git 倉庫根目錄，後續指令皆以此為 cwd */
    git_root = (0, root_1.hasGit)(git_root);
    const { bin = 'git' } = (options || {});
    /** --others 列出未追蹤檔案，--exclude-standard 應用 .gitignore 等忽略規則 */
    let cp = (0, git_1.crossSpawnSync)(bin, 'ls-files --others --exclude-standard'.split(' '), {
        cwd: git_root,
        stripAnsi: true,
    });
    return (0, data_1.handleSpawnOutputArray)(cp.stdout.toString());
}
/**
 * 取得未追蹤 (Untracked) 檔案所屬的目錄清單
 *
 * @param git_root - 倉庫路徑
 * @param options - git 可執行檔 (Executable) 選項
 * @returns 去重並排序後的目錄路徑陣列
 */
function gitUntrackedDir(git_root, options) {
    /** 取各檔案的父目錄並去重，再依樹狀結構排序 (Sort Tree) */
    return (0, sort_tree_1.sortTree)((0, array_hyper_unique_1.array_unique)(gitUntrackedFile(git_root, options)
        .map(v => (0, path_1.dirname)(v))));
}
exports.default = gitUntrackedFile;
//# sourceMappingURL=index.js.map