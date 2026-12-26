"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.localBranchList = localBranchList;
const git_1 = require("@git-lazy/util/spawn/git");
const util_1 = require("@git-lazy/util");
const stringify_1 = require("@lazy-spawn/stringify");
/**
 * 取得本地分支完整引用 (Ref) 清單
 *
 * @param REPO_PATH - 倉庫路徑
 * @returns 分支引用字串陣列；執行失敗或無任何分支時回傳空陣列
 */
function localBranchList(REPO_PATH) {
    let cp = (0, git_1.crossSpawnSync)('git', [
        'branch',
        '--list',
        '--format=%(refname)',
    ], {
        cwd: REPO_PATH,
    });
    /** 執行成功時清理輸出，依換行切分並去除各列前後空白 */
    if (!cp.error) {
        // @ts-ignore
        let out = (0, stringify_1.crossSpawnOutput)(cp.stdout, {
            clearEol: true,
            stripAnsi: true,
        });
        let ls = out.split(/\n/).map(function (s) {
            return s.trim();
        });
        /** 切分後仍有內容才視為有效清單，避免空輸出產生偽空陣列列 */
        if (ls.length) {
            return ls;
        }
    }
    /** 執行失敗或無分支時記錄輸出並回傳空陣列 */
    util_1.debug.enabled && (0, util_1.debug)((0, stringify_1.crossSpawnOutput)(cp.output));
    return [];
}
exports.default = localBranchList;
//# sourceMappingURL=branch-list.js.map