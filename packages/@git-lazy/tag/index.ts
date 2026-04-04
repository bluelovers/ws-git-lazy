/**
 * Git Tag 操作模組
 * Git Tag operations module
 *
 * 提供建立 Git 標籤 (Tag) 的同步與非同步方法
 * Provides synchronous and asynchronous methods for creating Git tags
 *
 * @packageDocumentation
 */

import { crossSpawnGitSync, crossSpawnGitAsync, ISpawnGitAsyncOptions, ISpawnGitSyncOptions } from '@git-lazy/spawn';
import { filterCrossSpawnArgv } from '@git-lazy/spawn/lib/util';

/**
 * Git Tag 操作選項
 * Git Tag operation options
 *
 * 用於配置 git tag 命令的各項參數
 * Used to configure various parameters for the git tag command
 */
export interface IOptions
{
	/**
	 * 工作目錄路徑
	 * Working directory path
	 *
	 * 指定執行 git tag 命令的目錄，若未指定則使用當前工作目錄
	 * Specifies the directory to execute the git tag command. Defaults to current working directory if not specified.
	 */
	cwd?: string,
	/**
	 * 標籤訊息
	 * Tag message
	 *
	 * 僅在 annotated 模式或明確指定時，會以 -m 參數傳遞給 git tag
	 * Only passed to git tag with -m flag when in annotated mode or explicitly specified
	 */
	message?: string,
	/**
	 * 是否強制覆蓋已存在的標籤
	 * Whether to force overwrite existing tags
	 *
	 * 對應 git tag 的 --force 選項，允許替換已存在的標籤
	 * Corresponds to git tag's --force option, allows replacing existing tags
	 */
	forceGitTag?: boolean,
	/**
	 * 是否對標籤進行 GPG 簽章
	 * Whether to GPG sign the tag
	 *
	 * 對應 git tag 的 --sign 選項，用於建立已簽章的標籤
	 * Corresponds to git tag's --sign option, used to create signed tags
	 */
	signGitTag?: boolean,
	/**
	 * 是否建立附註標籤 (Annotated Tag)
	 * Whether to create an annotated tag
	 *
	 * 附註標籤會包含標籤建立者的資訊、日期與訊息，適合用於版本發布
	 * Annotated tags include tagger information, date, and message, suitable for releases
	 *
	 * @see https://gitbook.tw/chapters/tag/using-tag
	 * @see https://git-tutorial.readthedocs.io/zh/latest/tagging.html
	 */
	annotated?: boolean,

	/**
	 * 目標物件（Commit SHA、Branch 等）
	 * Target object (Commit SHA, Branch, etc.)
	 *
	 * 指定要標籤的目標提交或分支，若未指定則標籤當前 HEAD
	 * Specifies the target commit or branch to tag. Defaults to current HEAD if not specified.
	 */
	target?: string,
}

/**
 * 建立 git tag 命令參數陣列
 * Build git tag command arguments array
 *
 * 根據提供的標籤名稱與選項，生成對應的 git tag 命令參數
 * Generates corresponding git tag command arguments based on the provided tag name and options
 *
 * @param tag - 標籤名稱 / Tag name
 * @param options - 標籤選項 / Tag options
 * @returns 過濾後的命令參數陣列 / Filtered command arguments array
 *
 * @example
 * ```typescript
 * // 建立基本標籤
 * // Create a basic tag
 * buildCmd('v1.0.0');
 * // 回傳: ['tag', 'v1.0.0']
 * ```
 *
 * @example
 * ```typescript
 * // 建立附註標籤並包含訊息
 * // Create an annotated tag with message
 * buildCmd('v1.0.0', { annotated: true, message: 'Release v1.0.0' });
 * // 回傳: ['tag', '-a', 'v1.0.0', '-m', 'Release v1.0.0']
 * ```
 *
 * @example
 * ```typescript
 * // 建立強制覆蓋的簽章標籤
 * // Create a force-overwrite signed tag
 * buildCmd('v2.0.0', { forceGitTag: true, signGitTag: true });
 * // 回傳: ['tag', 'v2.0.0', '--force', '--sign']
 * ```
 */
export function buildCmd(tag: string, options?: IOptions): string[]
{
	options ??= {};

	const args = [
		"tag",
		options.annotated && '-a',
		tag,
	];

	/**
	 * 若有訊息內容，加入 -m 參數
	 * If message content exists, add -m flag
	 *
	 * 使用 .length 檢查而非僅檢查 truthy，避免空字串被加入
	 * Uses .length check instead of truthy check to prevent empty strings from being added
	 */
	if (options.message?.length)
	{
		args.push('-m');
		args.push(options.message);
	}

	/**
	 * 強制覆蓋選項：允許替換已存在的標籤
	 * Force option: allows replacing existing tags
	 */
	if (options.forceGitTag) {
		args.push("--force");
	}

	/**
	 * GPG 簽章選項：建立已簽章的標籤
	 * GPG sign option: create a signed tag
	 */
	if (options.signGitTag) {
		args.push("--sign");
	}

	/**
	 * 目標物件：指定要標籤的提交或分支
	 * Target object: specifies the commit or branch to tag
	 */
	if (options.target)
	{
		args.push(options.target);
	}

	return filterCrossSpawnArgv(args)
}

/**
 * 非同步執行 git tag 命令
 * Asynchronously execute git tag command
 *
 * 使用 cross-spawn 以非同步方式執行 git tag，適合需要等待完成但不阻塞主執行緒的場景
 * Executes git tag asynchronously using cross-spawn, suitable for scenarios that need to wait for completion without blocking the main thread
 *
 * @param tag - 標籤名稱 / Tag name
 * @param options - 標籤選項 / Tag options
 * @param spawnOptions - 程序產生選項 / Spawn options
 * @returns 非同步程序執行結果 / Async process execution result
 *
 * @example
 * ```typescript
 * import { gitTag } from '@git-lazy/tag';
 *
 * // 建立基本標籤
 * // Create a basic tag
 * await gitTag('v1.0.0');
 * ```
 *
 * @example
 * ```typescript
 * import { gitTag } from '@git-lazy/tag';
 *
 * // 建立附註標籤並指定工作目錄
 * // Create an annotated tag with working directory
 * await gitTag('v1.0.0', {
 *   annotated: true,
 *   message: 'Release v1.0.0',
 *   cwd: '/path/to/repo'
 * });
 * ```
 */
export function gitTag(tag: string, options?: IOptions, spawnOptions?: ISpawnGitAsyncOptions)
{
	/**
	 * 優先使用 options.cwd，其次 spawnOptions.cwd，最後回退到 process.cwd()
	 * Priority: options.cwd > spawnOptions.cwd > process.cwd()
	 */
	let cwd = options?.cwd ?? spawnOptions?.cwd ?? process.cwd();

	const args = buildCmd(tag, options);

	return crossSpawnGitAsync("git", args, {
		...spawnOptions,
		cwd,
	});
}

/**
 * 同步執行 git tag 命令
 * Synchronously execute git tag command
 *
 * 使用 cross-spawn 以同步方式執行 git tag，適合需要立即確認結果的場景
 * Executes git tag synchronously using cross-spawn, suitable for scenarios that need immediate result confirmation
 *
 * @param tag - 標籤名稱 / Tag name
 * @param options - 標籤選項 / Tag options
 * @param spawnOptions - 程序產生選項 / Spawn options
 * @returns 同步程序執行結果 / Sync process execution result
 *
 * @example
 * ```typescript
 * import { gitTagSync } from '@git-lazy/tag';
 *
 * // 同步建立標籤
 * // Synchronously create a tag
 * const result = gitTagSync('v1.0.0');
 * console.log(result.status); // 0 表示成功 / 0 indicates success
 * ```
 *
 * @example
 * ```typescript
 * import { gitTagSync } from '@git-lazy/tag';
 *
 * // 建立強制覆蓋的簽章標籤
 * // Create a force-overwrite signed tag
 * gitTagSync('v2.0.0', {
 *   forceGitTag: true,
 *   signGitTag: true,
 *   message: 'Major release v2.0.0'
 * });
 * ```
 */
export function gitTagSync(tag: string, options?: IOptions, spawnOptions?: ISpawnGitSyncOptions)
{
	/**
	 * 優先使用 options.cwd，其次 spawnOptions.cwd，最後回退到 process.cwd()
	 * Priority: options.cwd > spawnOptions.cwd > process.cwd()
	 */
	let cwd = options?.cwd ?? spawnOptions?.cwd ?? process.cwd();

	const args = buildCmd(tag, options);

	return crossSpawnGitSync("git", args, {
		...spawnOptions,
		cwd,
	});
}

export default gitTag
