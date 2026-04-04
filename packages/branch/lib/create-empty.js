"use strict";
/**
 * 建立空白 Git 分支
 * Create empty Git branch
 *
 * 使用 `git checkout --orphan` 建立一個沒有歷史紀錄的全新分支，
 * 並可選擇性地清理工作目錄中的檔案。
 * Creates a brand new branch with no history using `git checkout --orphan`,
 * with optional cleanup of working directory files.
 *
 * @packageDocumentation
 */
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
/** 預設 commit 訊息 / Default commit message */
const defaultMessage = 'create empty branch by git-lazy';
/**
 * 建立空白分支
 * Create an empty branch
 *
 * 建立一個沒有歷史紀錄的全新分支（orphan branch），並建立一個空的初始 commit。
 * 此功能常用於建立 gh-pages 分支或獨立的文件分支。
 * Creates a brand new branch (orphan branch) with no history and makes an empty initial commit.
 * This is commonly used for creating gh-pages branches or standalone documentation branches.
 *
 * @param new_name - 新分支名稱 / New branch name
 * @param options - 選項設定 / Options configuration
 * @returns 成功時回傳 Git 倉庫路徑，失敗時回傳 undefined / Returns Git repo path on success, undefined on failure
 * @throws 當目標路徑不是 Git 根目錄時拋出錯誤 / Throws error when target path is not a git root
 * @throws 當無法取得當前分支名稱時拋出錯誤 / Throws error when cannot get current branch name
 * @throws 當目標分支已存在時拋出錯誤 / Throws error when target branch already exists
 *
 * @example
 * ```typescript
 * import { createEmptyBranch } from '@git-lazy/branch/lib/create-empty';
 *
 * // 基本用法：在當前目錄建立 gh-pages 空白分支
 * createEmptyBranch('gh-pages');
 *
 * // 指定倉庫路徑
 * createEmptyBranch('docs', {
 *   cwd: '/path/to/repo',
 * });
 *
 * // 自訂 commit 訊息與作者
 * createEmptyBranch('release', {
 *   cwd: '/path/to/repo',
 *   msg: 'Initialize release branch',
 *   author: 'Bot <bot@example.com>',
 * });
 *
 * // 使用強制移除檔案模式
 * import { createEmptyBranch } from '@git-lazy/branch';
 * createEmptyBranch('clean-branch', {
 *   mode: createEmptyBranch.EnumMode.ORPHAN_RM_FORCE,
 * });
 * ```
 */
function createEmptyBranch(new_name, options) {
    if ((options = _createEmptyBranch(new_name, options))) {
        let { cwd, msg, author } = options;
        /**
         * 驗證目標路徑確實是 Git 倉庫根目錄
         * 避免在非 Git 目錄或子目錄中執行操作造成意外
         * Verify the target path is indeed a Git repository root
         * Avoid accidental operations in non-Git directories or subdirectories
         */
        if (!(0, core_1.isGitRoot)(cwd)) {
            throw new Error(`fatal: target path not a git root "${cwd}"`);
        }
        let opts = {
            cwd,
            stripAnsi: true,
        };
        /**
         * 記錄當前分支名稱，用於後續驗證操作是否成功切換
         * Record current branch name for later verification of successful switch
         */
        let current_name = (0, current_name_1.currentBranchName)(cwd);
        if (!(0, util_1.notEmptyString)(current_name)) {
            throw new Error(`fatal: can't get current branch name`);
        }
        /**
         * 檢查目標分支名稱是否已存在，避免覆蓋現有分支
         * Check if target branch name already exists to avoid overwriting existing branches
         */
        if ((0, branch_exists_1.localBranchExists)(new_name, cwd)) {
            throw new Error(`fatal: target branch "${new_name}" already exists`);
        }
        /**
         * 使用 --orphan 建立新分支
         * 此命令會建立一個沒有父 commit 的全新分支
         * Create new branch with --orphan
         * This command creates a completely new branch with no parent commit
         */
        let cp = (0, git_1.checkGitOutput)((0, git_1.crossSpawnSync)('git', [
            'checkout',
            '--orphan',
            new_name,
        ], opts), true);
        let current_new = (0, current_name_1.currentBranchName)(cwd);
        /**
         * 驗證分支切換結果：
         * 1. 新分支名稱不應與目標名稱相同（因為 --orphan 尚未完成）
         * 2. 當前分支應為 null（表示處於 detached/orphan 狀態）
         * Verify branch switch results:
         * 1. New branch name should not match target yet (--orphan not yet completed)
         * 2. Current branch should be null (in detached/orphan state)
         */
        if (current_new === new_name) {
            throw new Error(`fatal: branch "${new_name}" already exists, delete it or change a new name`);
        }
        if (current_new != null) {
            throw new Error(`fatal: something wrong, expect new branch is undefined, but got "${current_new}"`);
        }
        util_1.debug.enabled && (0, util_1.debug)((0, stringify_1.crossSpawnOutput)(cp.output));
        let mode_argv;
        /**
         * 根據設定的模式決定如何處理工作目錄中的檔案
         * Decide how to handle working directory files based on the configured mode
         */
        switch (options.mode) {
            case 2 /* createEmptyBranch.EnumMode.ORPHAN_RM_FORCE */:
                /**
                 * 強制移除所有檔案（包含被追蹤的檔案）
                 * Force remove all files (including tracked files)
                 */
                mode_argv = [
                    'rm',
                    '-rf',
                    '.',
                ];
                break;
            case 1 /* createEmptyBranch.EnumMode.ORPHAN_RM */:
                /**
                 * 移除檔案但不強制處理被追蹤的檔案
                 * Remove files but don't force handle tracked files
                 */
                mode_argv = [
                    'rm',
                    '-r',
                    '.',
                ];
                break;
            case 0 /* createEmptyBranch.EnumMode.ORPHAN */:
            default:
                /**
                 * 預設模式：僅重置 Git 索引，不移除實際檔案
                 * 速度最快，適合只需要 Git 紀錄而不需要清理檔案的場景
                 * Default mode: only reset Git index, don't remove actual files
                 * Fastest, suitable for scenarios that only need Git records without file cleanup
                 */
                mode_argv = [
                    'reset',
                ];
                break;
        }
        util_1.debug.enabled && (0, util_1.debug)(options.mode, mode_argv);
        cp = (0, git_1.checkGitOutput)((0, git_1.crossSpawnSync)('git', mode_argv, opts), true);
        util_1.debug.enabled && (0, util_1.debug)((0, stringify_1.crossSpawnOutput)(cp.output));
        /**
         * 確保 commit 訊息有效，若未提供則使用預設訊息
         * Ensure commit message is valid, use default message if not provided
         */
        if (!msg || !(0, util_1.notEmptyString)(msg = String(msg))) {
            msg = defaultMessage;
        }
        /**
         * 建立空 commit（--allow-empty）
         * 可選地指定 author 資訊
         * Create empty commit (--allow-empty)
         * Optionally specify author information
         */
        cp = (0, git_1.checkGitOutput)((0, git_1.crossSpawnSync)('git', (0, util_2.filterCrossSpawnArgv)([
            'commit',
            (0, util_1.notEmptyString)(author) ? `--author=${author}` : null,
            '--allow-empty',
            '-m',
            msg,
        ]), opts), true);
        util_1.debug.enabled && (0, util_1.debug)((0, stringify_1.crossSpawnOutput)(cp.output));
        /**
         * 最終驗證：確認當前分支確實切換到了目標名稱
         * Final verification: confirm current branch has indeed switched to target name
         */
        let current_new2 = (0, current_name_1.currentBranchName)(cwd);
        if (current_new2 !== new_name) {
            throw new Error(`fatal: current branch "${current_new2}" should same as "${new_name}"`);
        }
        /**
         * 驗證 Git 日誌：確保只有一筆 commit 紀錄
         * Verify Git log: ensure there is only one commit record
         */
        let _logs = gitlog2_1.gitlog.sync({
            cwd,
        });
        util_1.debug.enabled && (0, util_1.debug)(_logs);
        if (_logs.length !== 1) {
            throw new Error(`fatal: expect log length = 1, but got ${_logs.length}`);
        }
        let _log = _logs[0];
        /**
         * 驗證 commit 訊息與預期一致
         * Verify commit message matches expected value
         */
        if (_log.subject !== msg) {
            throw new Error(`fatal: commit log not subject not equal, current is:\n${_log.subject}`);
        }
        /**
         * 驗證這是一個真正的空分支：不應有任何檔案變更
         * Verify this is truly an empty branch: should have no file changes
         */
        if (_log.files.length) {
            throw new Error(`fatal: expect log files length = 0, but got ${_log.files.length}`);
        }
        return cwd;
    }
}
exports.default = createEmptyBranch;
/**
 * 內部輔助函式：驗證並正規化輸入參數
 * Internal helper function: validate and normalize input parameters
 *
 * 檢查分支名稱是否有效，並解析工作目錄路徑。
 * Checks if branch name is valid and resolves the working directory path.
 *
 * @param new_name - 新分支名稱 / New branch name
 * @param options - 選項設定 / Options configuration
 * @returns 驗證後的選項物件，若驗證失敗則回傳 undefined / Validated options object, or undefined if validation fails
 */
function _createEmptyBranch(new_name, options) {
    if ((0, util_1.notEmptyString)(new_name)) {
        options = options || {};
        /**
         * 解析並驗證工作目錄路徑
         * 使用 FS 模式確保路徑是真實存在的檔案系統路徑
         * Resolve and validate working directory path
         * Use FS mode to ensure path is a real filesystem path
         */
        let cwd = (0, index_1.getCWD)(options.cwd, 1 /* getCWD.EnumRealPath.FS */);
        if ((0, util_1.notEmptyString)(cwd)) {
            options.cwd = cwd;
            return options;
        }
    }
}
//# sourceMappingURL=create-empty.js.map