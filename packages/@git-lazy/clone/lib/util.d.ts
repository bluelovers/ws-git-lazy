/**
 * @file Git Clone 命令處理工具函數
 * @file Git clone command utility functions
 *
 * 提供 git clone 命令參數組裝與選項處理的核心邏輯
 * Provides core logic for git clone command argument assembly and option processing
 *
 * @module @git-lazy/clone/lib/util
 */
import { IOptionsGitClone, IOptionsGitCloneSync } from './types';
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
export declare function handleOptions<T extends IOptionsGitClone | IOptionsGitCloneSync>(remote: string, options?: T): {
    remote: string;
    options: T;
};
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
export declare function gitCloneCmd(remote: string, options?: IOptionsGitClone): string[];
