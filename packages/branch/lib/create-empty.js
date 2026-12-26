"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createEmptyBranch = createEmptyBranch;
const git_1 = require("@git-lazy/util/spawn/git");
const util_1 = require("@git-lazy/util");
const core_1 = require("git-root2/core");
const util_2 = require("@git-lazy/util/spawn/util");
const current_name_1 = require("./current-name");
const branch_exists_1 = require("./branch-exists");
const index_1 = require("@git-lazy/util/util/index");
const gitlog2_1 = require("gitlog2");
const stringify_1 = require("@lazy-spawn/stringify");
/** 未指定 msg 時的預設 commit 訊息 */
const defaultMessage = 'create empty branch by git-lazy';
/**
 * 建立空白分支
 */
function createEmptyBranch(new_name, options) {
    /** 參數無效（分支名稱為空或 cwd 無法解析）時不建立分支，回傳 undefined */
    if ((options = _createEmptyBranch(new_name, options))) {
        let { cwd, msg, author } = options;
        /** 僅允許在 git 根目錄操作，確保 orphan 分支建立於正確倉庫 */
        if (!(0, core_1.isGitRoot)(cwd)) {
            throw new Error(`fatal: target path not a git root "${cwd}"`);
        }
        let opts = {
            cwd,
            stripAnsi: true,
        };
        let current_name = (0, current_name_1.currentBranchName)(cwd);
        /** 取不到目前分支名稱時無法安全切換，立即失敗 */
        if (!(0, util_1.notEmptyString)(current_name)) {
            throw new Error(`fatal: can't get current branch name`);
        }
        /** 目標分支已存在時拒絕建立，避免覆寫既有分支 */
        if ((0, branch_exists_1.localBranchExists)(new_name, cwd)) {
            throw new Error(`fatal: target branch "${new_name}" already exists`);
        }
        /** 以 orphan 方式建立無父提交 (Orphan) 的新分支 */
        let cp = (0, git_1.checkGitOutput)((0, git_1.crossSpawnSync)('git', [
            'checkout',
            '--orphan',
            new_name,
        ], opts), true);
        let current_new = (0, current_name_1.currentBranchName)(cwd);
        /** 切換後仍解析出同名分支，代表目標分支已存在且帶有提交 */
        if (current_new === new_name) {
            throw new Error(`fatal: branch "${new_name}" already exists, delete it or change a new name`);
        }
        /** orphan 分支尚無提交時 HEAD 無法解析；若取得其他名稱代表切換狀態異常 */
        if (current_new != null) {
            throw new Error(`fatal: something wrong, expect new branch is undefined, but got "${current_new}"`);
        }
        util_1.debug.enabled && (0, util_1.debug)((0, stringify_1.crossSpawnOutput)(cp.output));
        let mode_argv;
        /** 依 mode 決定索引 (Index) 與工作區 (Working Tree) 的清理方式 */
        switch (options.mode) {
            case 2 /* createEmptyBranch.EnumMode.ORPHAN_RM_FORCE */:
                mode_argv = [
                    'rm',
                    '-rf',
                    '.',
                ];
                break;
            case 1 /* createEmptyBranch.EnumMode.ORPHAN_RM */:
                mode_argv = [
                    'rm',
                    '-r',
                    '.',
                ];
                break;
            case 0 /* createEmptyBranch.EnumMode.ORPHAN */:
            default:
                mode_argv = [
                    'reset',
                ];
                break;
        }
        util_1.debug.enabled && (0, util_1.debug)(options.mode, mode_argv);
        /** 依選定模式清理索引 (Index) 與工作區 (Working Tree)，使 orphan 分支不含任何檔案狀態 */
        cp = (0, git_1.checkGitOutput)((0, git_1.crossSpawnSync)('git', mode_argv, opts), true);
        util_1.debug.enabled && (0, util_1.debug)((0, stringify_1.crossSpawnOutput)(cp.output));
        /** 未提供 msg 時回退至預設 commit 訊息 */
        if (!msg || !(0, util_1.notEmptyString)(msg = String(msg))) {
            msg = defaultMessage;
        }
        /** 建立空白 commit（--allow-empty），author 有值時指定作者 */
        cp = (0, git_1.checkGitOutput)((0, git_1.crossSpawnSync)('git', (0, util_2.filterCrossSpawnArgv)([
            'commit',
            (0, util_1.notEmptyString)(author) ? `--author=${author}` : null,
            '--allow-empty',
            '-m',
            msg,
        ]), opts), true);
        util_1.debug.enabled && (0, util_1.debug)((0, stringify_1.crossSpawnOutput)(cp.output));
        let current_new2 = (0, current_name_1.currentBranchName)(cwd);
        /** 建立完成後確認目前分支已切至目標分支 */
        if (current_new2 !== new_name) {
            throw new Error(`fatal: current branch "${current_new2}" should same as "${new_name}"`);
        }
        let _logs = gitlog2_1.gitlog.sync({
            cwd,
        });
        util_1.debug.enabled && (0, util_1.debug)(_logs);
        /** 空白分支應僅有剛建立的 1 筆提交 */
        if (_logs.length !== 1) {
            throw new Error(`fatal: expect log length = 1, but got ${_logs.length}`);
        }
        let _log = _logs[0];
        /** 提交訊息應與建立時的 msg 一致 */
        if (_log.subject !== msg) {
            throw new Error(`fatal: commit log not subject not equal, current is:\n${_log.subject}`);
        }
        /** 空白分支的提交不應包含任何變更檔案 */
        if (_log.files.length) {
            throw new Error(`fatal: expect log files length = 0, but got ${_log.files.length}`);
        }
        return cwd;
    }
}
exports.default = createEmptyBranch;
/**
 * 驗證分支名稱與 cwd，回傳補齊後的選項；
 * 分支名稱為空或 cwd 無法解析時回傳 undefined，呼叫端據以略過建立流程
 */
function _createEmptyBranch(new_name, options) {
    if ((0, util_1.notEmptyString)(new_name)) {
        options = options || {};
        /** cwd 經實體路徑 (Realpath) 正規化後寫回選項，供後續 git 指令使用 */
        let cwd = (0, index_1.getCWD)(options.cwd, 1 /* getCWD.EnumRealPath.FS */);
        if ((0, util_1.notEmptyString)(cwd)) {
            options.cwd = cwd;
            return options;
        }
    }
}
//# sourceMappingURL=create-empty.js.map