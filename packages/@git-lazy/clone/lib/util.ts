/**
 * Git Clone 命令處理工具函數
 *
 * 提供 git clone 命令參數組裝與選項處理的核心邏輯
 *
 * @module @git-lazy/clone/lib/util
 */

import { resolve } from "path";
import { lazyUnParse } from '@git-lazy/util-args';
import { IOptionsGitClone, IOptionsGitCloneSync } from './types';
import { defaultsDeep } from 'lodash';

/**
 * 處理並標準化 Git Clone 選項
 *
 * 將使用者傳入的選項進行合併與預設值填充，確保後續命令組裝時
 * 所有必要參數都已具備。使用 defaultsDeep 進行深層合併，
 * 保留使用者自訂值的同時補充缺失的預設配置。
 *
 * @param remote - Git 遠端倉庫 URL
 * @param options - 使用者選項（可選）
 * @returns 包含處理後的 remote 和 options 物件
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
export function handleOptions<T extends IOptionsGitClone | IOptionsGitCloneSync>(remote: string, options?: T)
{
	/**
	 * 建立選項淺拷貝，避免修改原始傳入物件
	 */
	options = {
		...options,
	};

	/**
	 * 設定工作目錄，若未提供則使用當前程序工作目錄
	 */
	options.cwd = options.cwd ?? process.cwd();

	/**
	 * 若指定了目標目錄且非空字串，則解析為絕對路徑
	 * 使用 resolve 確保相對路徑能正確相對於 cwd 解析
	 */
	if (options.targetDir?.length > 0)
	{
		options.targetDir = resolve(options.cwd, options.targetDir)
	}

	/**
	 * 深層合併預設值
	 * 僅在使用者未提供對應值時才套用預設配置
	 * 預設採用淺層克隆（depth: 50）且僅克隆單一分支
	 */
	options = defaultsDeep(options, {
		cloneOptions: {
			depth: 50,
			singleBranch: true,
		},
	} as IOptionsGitClone)

	return {
		remote,
		options,
	}
}

/**
 * 組裝 Git Clone 命令參數陣列
 *
 * 根據提供的 remote URL 和選項，組裝成可直接傳遞給
 * git 子進程的命令參數陣列。內部會先呼叫 handleOptions
 * 進行選項標準化，再依序加入 clone、remote、目標目錄
 * 以及 cloneOptions 轉換後的命令列旗標。
 *
 * @param remote - Git 遠端倉庫 URL
 * @param options - Clone 選項（可選）
 * @returns Git 命令參數陣列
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
export function gitCloneCmd(remote: string, options?: IOptionsGitClone)
{
	/**
	 * 先標準化選項，確保所有預設值已套用
	 */
	({ remote, options } = handleOptions(remote, options));

	/**
	 * 初始化命令參數：clone 命令 + 遠端 URL
	 */
	const args = [
		'clone',
		remote,
	]

	/**
	 * 若有指定目標目錄，則加入參數陣列
	 * git clone 語法：git clone <remote> [directory]
	 */
	if (options.targetDir?.length > 0)
	{
		args.push(options.targetDir)
	}

	/**
	 * 將 cloneOptions 物件轉換為命令列旗標陣列
	 * 例如：{ depth: 1, singleBranch: true } → ['--depth=1', '--single-branch']
	 */
	let ls = lazyUnParse(options.cloneOptions ?? {})

	/**
	 * 若有轉換後的旗標，則展開加入命令參數
	 */
	if (ls.length)
	{
		args.push(...ls)
	}

	return args
}
