/**
 * Created by user on 2020/6/5.
 */
import { EnumSubtreeCmd, IOptionsCommon, IOptionsRuntime, IOptions } from './types';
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
export declare function handleOptions<O extends IOptions = IOptionsCommon>(options: O): IOptionsRuntime<O>;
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
export declare function unparseCmd(cmd: EnumSubtreeCmd, opts: IOptionsRuntime): string[];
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
export declare function _cmd(cmd: EnumSubtreeCmd, opts: IOptionsRuntime): import("cross-spawn-extra").SpawnASyncReturnsPromise<string | Buffer<ArrayBufferLike>>;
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
export declare function _call(cmd: EnumSubtreeCmd, options: IOptionsCommon): import("cross-spawn-extra").SpawnASyncReturnsPromise<string | Buffer<ArrayBufferLike>>;
