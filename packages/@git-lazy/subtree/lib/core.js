"use strict";
/**
 * Created by user on 2020/6/5.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.handleOptions = handleOptions;
exports.unparseCmd = unparseCmd;
exports._cmd = _cmd;
exports._call = _call;
const util_1 = require("./util");
const spawn_1 = require("@git-lazy/spawn");
const git_1 = require("./util/git");
/**
 * 處理並解析選項物件為完整的運行時選項
 * Process and resolve options object into complete runtime options
 *
 * 此函式是選項處理的核心邏輯，負責：
 * 1. 解析 cwd 和 git root 路徑
 * 2. 處理 prefix 路徑格式並判斷類型
 * 3. 呼叫自訂處理器（若存在）或套用預設值
 * 4. 驗證關鍵欄位是否為有效字串
 *
 * This function is the core logic for options processing, responsible for:
 * 1. Resolving cwd and git root paths
 * 2. Processing prefix path format and determining type
 * 3. Calling custom handlers (if exist) or applying defaults
 * 4. Validating critical fields are valid strings
 *
 * @typeParam O - 選項型別，預設為 IOptionsCommon / Options type, defaults to IOptionsCommon
 * @param options - 原始選項物件 / Raw options object
 * @returns 完整的運行時選項物件 / Complete runtime options object
 *
 * @example
 * ```typescript
 * const runtime = handleOptions({
 *   prefix: 'packages/my-lib',
 *   remote: 'origin',
 *   branch: 'main',
 * });
 * // => { options, cwd, root, remote, branch, prefixType, prefix, prefixPath }
 * ```
 */
function handleOptions(options) {
    var _a, _b, _c, _d, _e, _f;
    /** 解析工作目錄和 git 倉庫根目錄 / Resolve working directory and git repository root */
    let { cwd, root } = (0, git_1.handleGitPath)(options);
    /** 處理 prefix 路徑格式並判斷類型 / Process prefix path format and determine type */
    let { prefix, prefixType } = (0, util_1.handlePrefix)(options.prefix);
    /**
     * 處理 prefix 路徑（使用自訂處理器或預設處理器）
     * Process prefix path (use custom handler or default handler)
     */
    let { prefixPath } = ((_b = (_a = options.handlers) === null || _a === void 0 ? void 0 : _a.handlePrefixPath) !== null && _b !== void 0 ? _b : util_1.handlePrefixPath)({
        prefix,
        prefixType,
        root,
        cwd,
    });
    /** 建立選項副本以供處理器使用 / Create options copy for handler use */
    let options2 = {
        ...options,
    };
    /**
     * 若有自訂 handleValue 處理器，使用它來轉換選項
     * 否則套用預設值：branch 預設為 'master'，remote 預設為 name
     * If custom handleValue handler exists, use it to transform options
     * Otherwise apply defaults: branch defaults to 'master', remote defaults to name
     */
    if ((_c = options.handlers) === null || _c === void 0 ? void 0 : _c.handleValue) {
        options = options.handlers.handleValue(options2);
    }
    else {
        options2.branch = (_d = options2.branch) !== null && _d !== void 0 ? _d : 'master';
        options2.remote = (_e = options2.remote) !== null && _e !== void 0 ? _e : options2.name;
    }
    let { remote, branch, } = options2;
    /** 組裝完整的運行時選項物件 / Assemble complete runtime options object */
    let data = {
        options,
        cwd,
        root,
        remote,
        branch,
        prefixType,
        prefix,
        prefixPath,
    };
    /**
     * 驗證選項值（使用自訂斷言或預設斷言）
     * 預設斷言會檢查 remote 和 branch 是否為非空字串
     * Validate option values (use custom assertion or default assertion)
     * Default assertion checks that remote and branch are non-empty strings
     */
    if ((_f = options.handlers) === null || _f === void 0 ? void 0 : _f.assertValue) {
        options.handlers.assertValue(data);
    }
    else {
        (0, util_1.assertString)(data.remote, 'remote');
        (0, util_1.assertString)(data.branch, 'branch');
    }
    /** 驗證 root 和 prefixPath 必須為非空字串 / Validate root and prefixPath must be non-empty strings */
    (0, util_1.assertString)(data.root, 'root');
    (0, util_1.assertString)(data.prefixPath, 'prefix');
    return data;
}
/**
 * 將選項轉換為 git subtree 命令的參數陣列
 * Convert options into git subtree command arguments array
 *
 * 用於 add/push/pull 命令，不包含 split 特有的參數
 * Used for add/push/pull commands, does not include split-specific arguments
 *
 * @param cmd - subtree 命令類型 / Subtree command type
 * @param opts - 運行時選項物件 / Runtime options object
 * @returns git 命令參數陣列 / Git command arguments array
 *
 * @example
 * ```typescript
 * unparseCmd(EnumSubtreeCmd.add, {
 *   remote: 'origin',
 *   branch: 'main',
 *   prefixPath: 'packages/my-lib',
 *   options: { squash: true },
 *   // ... other fields
 * });
 * // => ['subtree', 'add', 'origin', 'main', '--prefix', 'packages/my-lib', '--squash']
 * ```
 */
function unparseCmd(cmd, opts) {
    return [
        'subtree',
        cmd,
        opts.remote,
        opts.branch,
        '--prefix',
        opts.prefixPath,
        /** 若啟用 squash 選項，添加 --squash 參數以壓縮提交記錄 / If squash option enabled, add --squash argument to squash commit history */
        ...(opts.options.squash ? ['--squash'] : []),
    ];
}
/**
 * 執行 git subtree 命令
 * Execute git subtree command
 *
 * 使用 crossSpawnGitAsync 執行 git 命令，並將輸出繼承到父進程
 * Executes git command using crossSpawnGitAsync, inheriting output to parent process
 *
 * @param cmd - subtree 命令類型 / Subtree command type
 * @param opts - 運行時選項物件 / Runtime options object
 * @returns Git 命令執行結果 / Git command execution result
 */
function _cmd(cmd, opts) {
    return (0, spawn_1.crossSpawnGitAsync)('git', unparseCmd(cmd, opts), {
        cwd: opts.root,
        stdio: 'inherit',
    });
}
/**
 * 高層級 API：處理選項並執行 git subtree 命令
 * High-level API: process options and execute git subtree command
 *
 * 結合 handleOptions 和 _cmd，提供簡化的呼叫介面
 * Combines handleOptions and _cmd, providing a simplified call interface
 *
 * @param cmd - subtree 命令類型 / Subtree command type
 * @param options - 原始選項物件 / Raw options object
 * @returns Git 命令執行結果 / Git command execution result
 *
 * @example
 * ```typescript
 * await _call(EnumSubtreeCmd.add, {
 *   prefix: 'packages/my-lib',
 *   remote: 'origin',
 *   branch: 'main',
 * });
 * ```
 */
function _call(cmd, options) {
    let opts = handleOptions(options);
    return _cmd(cmd, opts);
}
//# sourceMappingURL=core.js.map