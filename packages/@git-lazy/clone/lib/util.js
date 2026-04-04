"use strict";
/**
 * @file Git Clone 命令處理工具函數
 * @file Git clone command utility functions
 *
 * 提供 git clone 命令參數組裝與選項處理的核心邏輯
 * Provides core logic for git clone command argument assembly and option processing
 *
 * @module @git-lazy/clone/lib/util
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.handleOptions = handleOptions;
exports.gitCloneCmd = gitCloneCmd;
const path_1 = require("path");
const util_args_1 = require("@git-lazy/util-args");
const lodash_1 = require("lodash");
/**
 * 處理並標準化 Git Clone 選項
 * Process and normalize Git clone options
 *
 * 將使用者傳入的選項進行合併與預設值填充，確保後續命令組裝時
 * 所有必要參數都已具備。使用 defaultsDeep 進行深層合併，
 * 保留使用者自訂值的同時補充缺失的預設配置。
 *
 * Merges and fills default values for user-provided options, ensuring all
 * necessary parameters are available for subsequent command assembly.
 * Uses defaultsDeep for deep merging, preserving user custom values
 * while supplementing missing default configurations.
 *
 * @param remote - Git 遠端倉庫 URL / Git remote repository URL
 * @param options - 使用者選項（可選）/ User options (optional)
 * @returns 包含處理後的 remote 和 options 物件 / Object containing processed remote and options
 *
 * @example
 * ```typescript
 * import { handleOptions } from '@git-lazy/clone/lib/util';
 *
 * // 僅提供 remote，使用全部預設值
 * // Provide only remote, use all defaults
 * const result = handleOptions('https://github.com/user/repo.git');
 * // result.options.cloneOptions.depth === 50
 * // result.options.cloneOptions.singleBranch === true
 *
 * // 提供部分選項，其餘使用預設值
 * // Provide partial options, rest use defaults
 * const result2 = handleOptions('https://github.com/user/repo.git', {
 *   targetDir: 'my-repo',
 *   cloneOptions: { depth: 1 },
 * });
 * // result2.options.cloneOptions.depth === 1 (使用者自訂 / User custom)
 * // result2.options.cloneOptions.singleBranch === true (預設值 / Default)
 * ```
 */
function handleOptions(remote, options) {
    var _a, _b;
    /**
     * 建立選項淺拷貝，避免修改原始傳入物件
     * Create shallow copy of options to avoid mutating the original passed object
     */
    options = {
        ...options,
    };
    /**
     * 設定工作目錄，若未提供則使用當前程序工作目錄
     * Set working directory, use current process working directory if not provided
     */
    options.cwd = (_a = options.cwd) !== null && _a !== void 0 ? _a : process.cwd();
    /**
     * 若指定了目標目錄且非空字串，則解析為絕對路徑
     * 使用 resolve 確保相對路徑能正確相對於 cwd 解析
     * If target directory is specified and not empty string, resolve to absolute path
     * Uses resolve to ensure relative paths are correctly resolved relative to cwd
     */
    if (((_b = options.targetDir) === null || _b === void 0 ? void 0 : _b.length) > 0) {
        options.targetDir = (0, path_1.resolve)(options.cwd, options.targetDir);
    }
    /**
     * 深層合併預設值
     * 僅在使用者未提供對應值時才套用預設配置
     * 預設採用淺層克隆（depth: 50）且僅克隆單一分支
     * Deep merge default values
     * Only applies default configuration when user hasn't provided corresponding values
     * Defaults to shallow clone (depth: 50) and single branch only
     */
    options = (0, lodash_1.defaultsDeep)(options, {
        cloneOptions: {
            depth: 50,
            singleBranch: true,
        },
    });
    return {
        remote,
        options,
    };
}
/**
 * 組裝 Git Clone 命令參數陣列
 * Assemble Git clone command arguments array
 *
 * 根據提供的 remote URL 和選項，組裝成可直接傳遞給
 * git 子進程的命令參數陣列。內部會先呼叫 handleOptions
 * 進行選項標準化，再依序加入 clone、remote、目標目錄
 * 以及 cloneOptions 轉換後的命令列旗標。
 *
 * Assembles command arguments array that can be directly passed to
 * git child process based on provided remote URL and options.
 * Internally calls handleOptions for option normalization first,
 * then sequentially adds clone, remote, target directory,
 * and command line flags converted from cloneOptions.
 *
 * @param remote - Git 遠端倉庫 URL / Git remote repository URL
 * @param options - Clone 選項（可選）/ Clone options (optional)
 * @returns Git 命令參數陣列 / Git command arguments array
 *
 * @example
 * ```typescript
 * import { gitCloneCmd } from '@git-lazy/clone/lib/util';
 *
 * // 基本用法 - 使用預設選項
 * // Basic usage - with default options
 * const args = gitCloneCmd('https://github.com/user/repo.git');
 * // ['clone', 'https://github.com/user/repo.git', '--depth=50', '--single-branch']
 *
 * // 指定目標目錄與自訂選項
 * // Specify target directory and custom options
 * const args2 = gitCloneCmd('https://github.com/user/repo.git', {
 *   targetDir: 'my-project',
 *   cloneOptions: {
 *     depth: 1,
 *     noTags: true,
 *   },
 * });
 * // ['clone', 'my-project', 'https://github.com/user/repo.git', '--depth=1', '--single-branch', '--no-tags']
 * ```
 */
function gitCloneCmd(remote, options) {
    var _a, _b;
    /**
     * 先標準化選項，確保所有預設值已套用
     * Normalize options first to ensure all default values are applied
     */
    ({ remote, options } = handleOptions(remote, options));
    /**
     * 初始化命令參數：clone 命令 + 遠端 URL
     * Initialize command arguments: clone command + remote URL
     */
    const args = [
        'clone',
        remote,
    ];
    /**
     * 若有指定目標目錄，則加入參數陣列
     * git clone 語法：git clone <remote> [directory]
     * If target directory is specified, add to arguments array
     * git clone syntax: git clone <remote> [directory]
     */
    if (((_a = options.targetDir) === null || _a === void 0 ? void 0 : _a.length) > 0) {
        args.push(options.targetDir);
    }
    /**
     * 將 cloneOptions 物件轉換為命令列旗標陣列
     * 例如：{ depth: 1, singleBranch: true } → ['--depth=1', '--single-branch']
     * Convert cloneOptions object to command line flags array
     * e.g.: { depth: 1, singleBranch: true } → ['--depth=1', '--single-branch']
     */
    let ls = (0, util_args_1.lazyUnParse)((_b = options.cloneOptions) !== null && _b !== void 0 ? _b : {});
    /**
     * 若有轉換後的旗標，則展開加入命令參數
     * If there are converted flags, spread and add to command arguments
     */
    if (ls.length) {
        args.push(...ls);
    }
    return args;
}
//# sourceMappingURL=util.js.map