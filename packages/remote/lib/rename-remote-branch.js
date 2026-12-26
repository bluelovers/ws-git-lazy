"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.renameRemoteBranch = renameRemoteBranch;
const git_1 = require("@git-lazy/util/spawn/git");
const util_1 = require("@git-lazy/util");
const fs_1 = require("fs");
const stringify_1 = require("@lazy-spawn/stringify");
/**
 * 重新命名遠端分支：推送新名稱後刪除遠端舊名稱
 *
 * @param remote - 遠端名稱
 * @param old_name - 舊分支名稱
 * @param new_name - 新分支名稱
 * @param options - 工作目錄 (cwd) 選項
 * @returns 成功回傳 true；參數無效或執行失敗回傳 undefined
 */
function renameRemoteBranch(remote, old_name, new_name, options) {
    /** 參數驗證與 cwd 正規化通過後才執行推送 */
    if (options = _check_before(remote, old_name, new_name, options)) {
        let { cwd } = options;
        /**
         * 以 remote/old_name 為來源建立 new_name，
         * 空來源 ref（:old_name）則刪除遠端的舊分支
         */
        let cp = (0, git_1.crossSpawnSync)('git', [
            'push',
            remote,
            `${remote}/${old_name}:${new_name}`,
            `:${old_name}`,
        ], {
            cwd,
        });
        /** 推送成功時輸出結果並回傳 true */
        if (!cp.error) {
            console.log((0, stringify_1.crossSpawnOutput)(cp.output));
            return true;
        }
        /** 推送失敗時記錄輸出並回傳 undefined */
        util_1.debug.enabled && (0, util_1.debug)((0, stringify_1.crossSpawnOutput)(cp.output));
    }
}
exports.default = renameRemoteBranch;
/**
 * 驗證參數與 cwd：remote / old_name / new_name 皆須為非空字串且新舊名稱不同，
 * 通過後回傳補齊 cwd 的選項；任一條件不成立回傳 undefined
 */
function _check_before(remote, old_name, new_name, options) {
    /** 名稱為空或新舊名稱相同時無意義，拒絕執行 */
    if ((0, util_1.notEmptyString)(remote) && (0, util_1.notEmptyString)(old_name) && (0, util_1.notEmptyString)(new_name) && old_name !== new_name) {
        options = options || {};
        let { cwd = process.cwd() } = options;
        /** cwd 以 realpathSync 正規化為實體路徑後寫回選項，供 git 指令使用 */
        if ((0, util_1.notEmptyString)(cwd) && (cwd = (0, fs_1.realpathSync)(cwd))) {
            options.cwd = cwd;
            return options;
        }
    }
}
//# sourceMappingURL=rename-remote-branch.js.map