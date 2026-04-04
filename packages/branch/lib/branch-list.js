"use strict";
/**
 * 列出本地 Git 分支
 * List local Git branches
 *
 * 使用 `git branch --list --format=%(refname)` 命令列出所有本地分支的完整參考名稱。
 * Uses `git branch --list --format=%(refname)` command to list all local branches with full ref names.
 *
 * @packageDocumentation
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.localBranchList = localBranchList;
const git_1 = require("@git-lazy/util/spawn/git");
const util_1 = require("@git-lazy/util");
const stringify_1 = require("@lazy-spawn/stringify");
/**
 * 列出所有本地分支
 * List all local branches
 *
 * 執行 `git branch --list --format=%(refname)` 取得所有本地分支的完整參考名稱列表。
 * 回傳格式為 `refs/heads/<branch-name>` 的字串陣列。
 * Executes `git branch --list --format=%(refname)` to get a list of all local branches with full ref names.
 * Returns an array of strings in the format `refs/heads/<branch-name>`.
 *
 * @param REPO_PATH - Git 倉庫路徑 / Git repository path
 * @returns 分支參考名稱陣列，若執行失敗則回傳空陣列 / Array of branch ref names, or empty array if command fails
 *
 * @example
 * ```typescript
 * import { localBranchList } from '@git-lazy/branch/lib/branch-list';
 *
 * const branches = localBranchList('/path/to/repo');
 * // branches: ['refs/heads/main', 'refs/heads/develop', 'refs/heads/feature/new-feature']
 * ```
 */
function localBranchList(REPO_PATH) {
    let cp = (0, git_1.crossSpawnSync)('git', [
        'branch',
        '--list',
        '--format=%(refname)',
    ], {
        cwd: REPO_PATH,
    });
    if (!cp.error) {
        // @ts-ignore
        let out = (0, stringify_1.crossSpawnOutput)(cp.stdout, {
            clearEol: true,
            stripAnsi: true,
        });
        /**
         * 將輸出按行分割並去除每行首尾空白
         * Split output by lines and trim whitespace from each line
         */
        let ls = out.split(/\n/).map(function (s) {
            return s.trim();
        });
        /**
         * 若有有效分支資料則回傳，避免回傳包含空字串的陣列
         * Return if there are valid branch entries, avoid returning array with empty strings
         */
        if (ls.length) {
            return ls;
        }
    }
    util_1.debug.enabled && (0, util_1.debug)((0, stringify_1.crossSpawnOutput)(cp.output));
    return [];
}
exports.default = localBranchList;
//# sourceMappingURL=branch-list.js.map