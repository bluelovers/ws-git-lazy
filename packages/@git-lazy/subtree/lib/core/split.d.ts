/**
 * Git subtree split 操作核心模組
 * Git subtree split operations core module
 *
 * 提供 split 命令特有的選項處理和命令執行邏輯
 * Provides split command-specific options processing and command execution logic
 *
 * @packageDocumentation
 */
import { IOptionsRuntime, IOptionsSplit, EnumSubtreeCmd } from '../types';
/**
 * Split 操作的選項值斷言函式
 * Split operation options value assertion function
 *
 * 與一般操作不同，split 命令的 branch 是選擇性的，
 * 因此這裡不進行 branch 的強制驗證
 *
 * Unlike common operations, split command's branch is optional,
 * so branch validation is not enforced here
 *
 * @typeParam O - Split 選項型別 / Split options type
 * @param optionsRuntime - 運行時選項物件 / Runtime options object
 */
export declare function assertValueSplit<O extends IOptionsSplit = IOptionsSplit>(optionsRuntime: IOptionsRuntime<O> | any): asserts optionsRuntime is IOptionsRuntime<O>;
/**
 * Split 操作的選項值處理函式
 * Split operation options value handler function
 *
 * 目前為直通實現，直接回傳原始選項
 * 可透過 handlers.handleValue 覆寫以加入自訂邏輯
 *
 * Currently a pass-through implementation, returns raw options directly
 * Can be overridden via handlers.handleValue to add custom logic
 *
 * @typeParam O - Split 選項型別 / Split options type
 * @param options - 原始選項 / Raw options
 * @returns 處理後的選項 / Processed options
 */
export declare function handleValueSplit<O extends IOptionsSplit = IOptionsSplit>(options: O | any): O;
/**
 * 處理並解析 Split 選項為完整的運行時選項
 * Process and resolve Split options into complete runtime options
 *
 * 基於 handleOptions 並注入 split 特有的預設處理器：
 * - assertValue: 使用 assertValueSplit（不強制驗證 branch）
 * - handleValue: 使用 handleValueSplit（直通處理）
 *
 * Based on handleOptions and injects split-specific default handlers:
 * - assertValue: uses assertValueSplit (does not enforce branch validation)
 * - handleValue: uses handleValueSplit (pass-through processing)
 *
 * @typeParam O - Split 選項型別 / Split options type
 * @param options - Split 選項物件 / Split options object
 * @returns 完整的 Split 運行時選項 / Complete split runtime options
 *
 * @example
 * ```typescript
 * const runtime = handleOptionsSplit({
 *   prefix: 'packages/my-lib',
 *   branch: 'extracted',
 *   rejoin: true,
 * });
 * ```
 */
export declare function handleOptionsSplit<O extends IOptionsSplit = IOptionsSplit>(options: O): IOptionsRuntime<O>;
/**
 * 將 Split 選項轉換為 git subtree split 命令的參數陣列
 * Convert Split options into git subtree split command arguments array
 *
 * 與一般 unparseCmd 不同，此函式：
 * - branch 為選擇性參數（使用 -b 旗標）
 * - 支援 --rejoin 和 --ignore-joins 選項
 *
 * Unlike common unparseCmd, this function:
 * - branch is optional (uses -b flag)
 * - supports --rejoin and --ignore-joins options
 *
 * @typeParam O - Split 選項型別 / Split options type
 * @param cmd - 必須為 EnumSubtreeCmd.split / Must be EnumSubtreeCmd.split
 * @param opts - Split 運行時選項 / Split runtime options
 * @returns git subtree split 命令參數陣列 / Git subtree split command arguments array
 *
 * @example
 * ```typescript
 * unparseCmdSplit(EnumSubtreeCmd.split, {
 *   branch: 'extracted',
 *   prefixPath: 'packages/my-lib',
 *   options: { rejoin: true, ignoreJoins: false },
 *   // ... other fields
 * });
 * // => ['subtree', 'split', '-b', 'extracted', '--prefix', 'packages/my-lib', '--rejoin']
 * ```
 */
export declare function unparseCmdSplit<O extends IOptionsSplit = IOptionsSplit>(cmd: EnumSubtreeCmd.split, opts: IOptionsRuntime<O>): string[];
/**
 * 執行 git subtree split 命令
 * Execute git subtree split command
 *
 * @typeParam O - Split 選項型別 / Split options type
 * @param cmd - 必須為 EnumSubtreeCmd.split / Must be EnumSubtreeCmd.split
 * @param opts - Split 運行時選項 / Split runtime options
 * @returns Git 命令執行結果 / Git command execution result
 */
export declare function _cmdSplit<O extends IOptionsSplit = IOptionsSplit>(cmd: EnumSubtreeCmd.split, opts: IOptionsRuntime<O>): import("cross-spawn-extra").SpawnASyncReturnsPromise<string | Buffer<ArrayBufferLike>>;
/**
 * 高層級 API：處理 Split 選項並執行 git subtree split 命令
 * High-level API: process Split options and execute git subtree split command
 *
 * 結合 handleOptionsSplit 和 _cmdSplit，提供簡化的呼叫介面
 * Combines handleOptionsSplit and _cmdSplit, providing a simplified call interface
 *
 * @typeParam O - Split 選項型別 / Split options type
 * @param cmd - 必須為 EnumSubtreeCmd.split / Must be EnumSubtreeCmd.split
 * @param options - Split 選項物件 / Split options object
 * @returns Git 命令執行結果 / Git command execution result
 *
 * @example
 * ```typescript
 * await _callSplit(EnumSubtreeCmd.split, {
 *   prefix: 'packages/my-lib',
 *   branch: 'extracted',
 *   rejoin: true,
 * });
 * ```
 */
export declare function _callSplit<O extends IOptionsSplit = IOptionsSplit>(cmd: EnumSubtreeCmd.split, options: O): import("cross-spawn-extra").SpawnASyncReturnsPromise<string | Buffer<ArrayBufferLike>>;
