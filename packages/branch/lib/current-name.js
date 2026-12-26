"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.currentBranchName = currentBranchName;
const git_1 = require("@git-lazy/util/spawn/git");
const util_1 = require("@git-lazy/util");
const stringify_1 = require("@lazy-spawn/stringify");
/**
 * 取得目前分支名稱
 *
 * @param REPO_PATH - 倉庫路徑
 * @returns 分支簡名；執行失敗或名稱異常時回傳 undefined
 */
function currentBranchName(REPO_PATH) {
    /** --abbrev-ref HEAD 取得分支簡名；HEAD 尚無提交時會解析失敗但不拋錯 */
    let cp = (0, git_1.crossSpawnSync)('git', [
        'rev-parse',
        '--abbrev-ref',
        'HEAD',
    ], {
        cwd: REPO_PATH,
        throwError: false,
    });
    /** 成功時清理輸出，驗證為不含空白的單一詞彙後回傳 */
    if (!cp.error) {
        // @ts-ignore
        let name = (0, stringify_1.crossSpawnOutput)(cp.stdout, {
            clearEol: true,
            stripAnsi: true,
        });
        /** 名稱為空或含空白代表非正常分支名（如 detached HEAD 回傳 HEAD），忽略並回退 */
        if ((0, util_1.notEmptyString)(name) && !/\s/.test(name)) {
            return name;
        }
    }
    /** 執行失敗或名稱異常時記錄輸出並回傳 undefined */
    util_1.debug.enabled && (0, util_1.debug)((0, stringify_1.crossSpawnOutput)(cp.output));
}
exports.default = currentBranchName;
//# sourceMappingURL=current-name.js.map