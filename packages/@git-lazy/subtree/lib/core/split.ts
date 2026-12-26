/**
 * Git subtree split 操作核心模組
 *
 * 提供 split 命令特有的選項處理和命令執行邏輯
 *
 * @packageDocumentation
 */

import { IOptionsCommon, IOptionsRuntime, IOptionsSplit, IOptionsCore, EnumSubtreeCmd } from '../types';
import { handleGitPath } from '../util/git';
import { handlePrefix, handlePrefixPath, assertString } from '../util';
import { handleOptions, _cmd } from '../core';
import { crossSpawnGitAsync } from '@git-lazy/spawn';

/**
 * Split 操作的選項值斷言函式
 *
 * 與一般操作不同，split 命令的 branch 是選擇性的，
 * 因此這裡不進行 branch 的強制驗證
 *
 * @typeParam O - Split 選項型別
 * @param optionsRuntime - 運行時選項物件
 */
export function assertValueSplit<O extends IOptionsSplit = IOptionsSplit>(optionsRuntime: IOptionsRuntime<O> | any): asserts optionsRuntime is IOptionsRuntime<O>
{
	/**
	 * split 命令允許不指定 branch
	 * 若需要驗證 branch，可取消下方註解
	 */
	//assertString(optionsRuntime.branch, 'branch');
}

/**
 * Split 操作的選項值處理函式
 *
 * 目前為直通實現，直接回傳原始選項
 * 可透過 handlers.handleValue 覆寫以加入自訂邏輯
 *
 * @typeParam O - Split 選項型別
 * @param options - 原始選項
 * @returns 處理後的選項
 */
export function handleValueSplit<O extends IOptionsSplit = IOptionsSplit>(options: O | any): O
{
	return options
}

/**
 * 處理並解析 Split 選項為完整的運行時選項
 *
 * 基於 handleOptions 並注入 split 特有的預設處理器：
 * - assertValue: 使用 assertValueSplit（不強制驗證 branch）
 * - handleValue: 使用 handleValueSplit（直通處理）
 *
 * @typeParam O - Split 選項型別
 * @param options - Split 選項物件
 * @returns 完整的 Split 運行時選項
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
export function handleOptionsSplit<O extends IOptionsSplit = IOptionsSplit>(options: O): IOptionsRuntime<O>
{
	let handlers = options.handlers ?? {};

	return handleOptions<O>({
		...options,
		handlers: {
			...handlers,
			assertValue: handlers.assertValue || assertValueSplit,
			handleValue: handlers.handleValue || handleValueSplit,
		}
	})
}

/**
 * 將 Split 選項轉換為 git subtree split 命令的參數陣列
 *
 * 與一般 unparseCmd 不同，此函式：
 * - branch 為選擇性參數（使用 -b 旗標）
 * - 支援 --rejoin 和 --ignore-joins 選項
 *
 * @typeParam O - Split 選項型別
 * @param cmd - 必須為 EnumSubtreeCmd.split
 * @param opts - Split 運行時選項
 * @returns git subtree split 命令參數陣列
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
export function unparseCmdSplit<O extends IOptionsSplit = IOptionsSplit>(cmd: EnumSubtreeCmd.split, opts: IOptionsRuntime<O>)
{
	return [
		'subtree',
		cmd,
		/** branch 為選擇性參數，若存在則添加 -b 旗標 */
		...(opts.branch ? ['-b', opts.branch] : []),
		'--prefix',
		opts.prefixPath,
		/** 若啟用 rejoin，添加 --rejoin 參數以繼續累積分割記錄 */
		...(opts.options.rejoin ? ['--rejoin'] : []),
		/** 若啟用 ignoreJoins，添加 --ignore-joins 參數以忽略之前的分割記錄 */
		...(opts.options.ignoreJoins ? ['--ignore-joins'] : []),
	]
}

/**
 * 執行 git subtree split 命令
 *
 * @typeParam O - Split 選項型別
 * @param cmd - 必須為 EnumSubtreeCmd.split
 * @param opts - Split 運行時選項
 * @returns Git 命令執行結果
 */
export function _cmdSplit<O extends IOptionsSplit = IOptionsSplit>(cmd: EnumSubtreeCmd.split, opts: IOptionsRuntime<O>)
{
	return crossSpawnGitAsync('git', unparseCmdSplit(cmd, opts), {
		cwd: opts.root,
		stdio: 'inherit',
	})
}

/**
 * 高層級 API：處理 Split 選項並執行 git subtree split 命令
 *
 * 結合 handleOptionsSplit 和 _cmdSplit，提供簡化的呼叫介面
 *
 * @typeParam O - Split 選項型別
 * @param cmd - 必須為 EnumSubtreeCmd.split
 * @param options - Split 選項物件
 * @returns Git 命令執行結果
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
export function _callSplit<O extends IOptionsSplit = IOptionsSplit>(cmd: EnumSubtreeCmd.split, options: O)
{
	let opts = handleOptionsSplit(options)

	return _cmdSplit(cmd, opts)
}
