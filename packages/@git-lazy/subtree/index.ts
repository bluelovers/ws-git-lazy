/**
 * @git-lazy/subtree - Git subtree 操作封裝庫
 *
 * 提供 git subtree add/push/pull/split 的程式化介面
 *
 * @example
 * ```typescript
 * import { subtreeAdd, subtreePush, subtreePull, subtreeSplit } from '@git-lazy/subtree';
 *
 * // 新增 subtree / Add subtree
 * await subtreeAdd({
 *   prefix: 'packages/my-lib',
 *   remote: 'https://github.com/user/my-lib.git',
 *   branch: 'main',
 * });
 *
 * // 推送 subtree / Push subtree
 * await subtreePush({
 *   prefix: 'packages/my-lib',
 *   remote: 'origin',
 *   branch: 'main',
 * });
 *
 * // 拉取 subtree / Pull subtree
 * await subtreePull({
 *   prefix: 'packages/my-lib',
 *   remote: 'origin',
 *   branch: 'main',
 * });
 *
 * // 分割 subtree / Split subtree
 * await subtreeSplit({
 *   prefix: 'packages/my-lib',
 *   branch: 'extracted-branch',
 * });
 * ```
 *
 * @packageDocumentation
 */

import { EnumSubtreeCmd, IOptionsCommon, IOptionsSplit } from './lib/types';
import { _call } from './lib/core';
import { _callSplit } from './lib/core/split';

export * from './lib/types';

/**
 * 新增 git subtree
 *
 * 將遠端倉庫的指定分支合併到本地專案的指定前綴路徑
 *
 * @param options - 通用選項設定
 * @returns Git 命令執行結果
 *
 * @example
 * ```typescript
 * await subtreeAdd({
 *   prefix: 'packages/my-lib',
 *   remote: 'https://github.com/user/my-lib.git',
 *   branch: 'main',
 *   squash: true,  // 將所有提交壓縮為單一提交 / Squash all commits into a single commit
 * });
 * ```
 */
export async function subtreeAdd(options: IOptionsCommon)
{
	return _call(EnumSubtreeCmd.add, options)
}

/**
 * 推送 git subtree 到遠端倉庫
 *
 * 將本地指定前綴路徑的變更推送到遠端倉庫的指定分支
 *
 * @param options - 通用選項設定
 * @returns Git 命令執行結果
 *
 * @example
 * ```typescript
 * await subtreePush({
 *   prefix: 'packages/my-lib',
 *   remote: 'origin',
 *   branch: 'main',
 * });
 * ```
 */
export async function subtreePush(options: IOptionsCommon)
{
	return _call(EnumSubtreeCmd.push, options)
}

/**
 * 從遠端倉庫拉取 git subtree 更新
 *
 * 從遠端倉庫的指定分支拉取變更並合併到本地指定前綴路徑
 *
 * @param options - 通用選項設定
 * @returns Git 命令執行結果
 *
 * @example
 * ```typescript
 * await subtreePull({
 *   prefix: 'packages/my-lib',
 *   remote: 'origin',
 *   branch: 'main',
 *   squash: true,
 * });
 * ```
 */
export async function subtreePull(options: IOptionsCommon)
{
	return _call(EnumSubtreeCmd.pull, options)
}

/**
 * 分割 git subtree 為獨立分支
 *
 * 將指定前綴路徑的歷史記錄提取為獨立分支，可用於建立子模組或獨立倉庫
 *
 * @param options - 分割選項設定
 * @returns Git 命令執行結果
 *
 * @example
 * ```typescript
 * // 基本分割 / Basic split
 * await subtreeSplit({
 *   prefix: 'packages/my-lib',
 *   branch: 'extracted-branch',
 * });
 *
 * // 使用 rejoin 選項繼續累積提交 / Use rejoin option to continue accumulating commits
 * await subtreeSplit({
 *   prefix: 'packages/my-lib',
 *   branch: 'extracted-branch',
 *   rejoin: true,
 * });
 * ```
 */
export async function subtreeSplit(options: IOptionsSplit)
{
	return _callSplit(EnumSubtreeCmd.split, options)
}

export default exports as typeof import('./index');
