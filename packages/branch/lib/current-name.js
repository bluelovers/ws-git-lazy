"use strict";
/**
 * 取得目前 Git 分支名稱
 * Get current Git branch name
 *
 * 使用 `git rev-parse --abbrev-ref HEAD` 命令取得當前分支名稱。
 * Uses `git rev-parse --abbrev-ref HEAD` command to get the current branch name.
 *
 * @packageDocumentation
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.currentBranchName = currentBranchName;
const git_1 = require("@git-lazy/util/spawn/git");
const util_1 = require("@git-lazy/util");
const stringify_1 = require("@lazy-spawn/stringify");
/**
 * 取得目前所在的分支名稱
 * Get the current branch name
 *
 * 透過執行 `git rev-parse --abbrev-ref HEAD` 來取得當前分支名稱。
 * 若執行失敗或無法解析分支名稱則回傳 undefined。
 * Gets the current branch name by executing `git rev-parse --abbrev-ref HEAD`.
 * Returns undefined if the command fails or cannot resolve the branch name.
 *
 * @param REPO_PATH - Git 倉庫路徑 / Git repository path
 * @returns 分支名稱，若無法取得則回傳 undefined / Branch name, or undefined if cannot be obtained
 *
 * @example
 * ```typescript
 * import { currentBranchName } from '@git-lazy/branch/lib/current-name';
 *
 * const name = currentBranchName('/path/to/repo');
 * // name: 'main' 或 undefined
 * ```
 */
function currentBranchName(REPO_PATH) {
    let cp = (0, git_1.crossSpawnSync)('git', [
        'rev-parse',
        '--abbrev-ref',
        'HEAD',
    ], {
        cwd: REPO_PATH,
        throwError: false,
    });
    if (!cp.error) {
        // @ts-ignore
        let name = (0, stringify_1.crossSpawnOutput)(cp.stdout, {
            clearEol: true,
            stripAnsi: true,
        });
        /**
         * 驗證分支名稱有效：非空字串且不包含空白字元
         * Validate branch name is valid: non-empty string without whitespace characters
         */
        if ((0, util_1.notEmptyString)(name) && !/\s/.test(name)) {
            return name;
        }
    }
    util_1.debug.enabled && (0, util_1.debug)((0, stringify_1.crossSpawnOutput)(cp.output));
}
exports.default = currentBranchName;
//# sourceMappingURL=current-name.js.map