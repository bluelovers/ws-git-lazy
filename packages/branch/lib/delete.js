"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteBranch = deleteBranch;
const git_1 = require("@git-lazy/util/spawn/git");
const util_1 = require("@git-lazy/util");
const index_1 = require("@git-lazy/util/util/index");
const stringify_1 = require("@lazy-spawn/stringify");
/**
 * 刪除分支
 *
 * @param REPO_PATH - 倉庫路徑
 * @param name - 分支名稱
 * @param force - 為 true 時以 -D 強制刪除（含未合併提交）
 * @returns 刪除成功回傳 true
 */
function deleteBranch(REPO_PATH, name, force) {
    let cp = (0, git_1.crossSpawnSync)('git', [
        'branch',
        /** -d 僅允許刪除已合併分支，force 時改用 -D 強制刪除 */
        force === true ? '-D' : '-d',
        name,
    ], {
        cwd: (0, index_1.getCWD)(REPO_PATH, 1 /* getCWD.EnumRealPath.FS */),
    });
    util_1.debug.enabled && (0, util_1.debug)((0, stringify_1.crossSpawnOutput)(cp.output));
    /** 未發生錯誤時回傳 true；失敗路徑由 crossSpawnSync 處理 */
    if (!cp.error) {
        return true;
    }
}
exports.default = deleteBranch;
//# sourceMappingURL=delete.js.map