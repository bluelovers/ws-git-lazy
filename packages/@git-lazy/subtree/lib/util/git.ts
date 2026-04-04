/**
 * Created by user on 2020/6/6.
 */

import { resolve, normalize } from 'upath2';
import { gitRoot } from 'git-root2/core';

/**
 * 處理並解析 Git 相關路徑
 * Process and resolve Git-related paths
 *
 * 此函式會：
 * 1. 將 options.cwd 解析為絕對路徑（若未提供則使用 process.cwd()）
 * 2. 使用 gitRoot 找出 Git 倉庫的根目錄
 *
 * This function will:
 * 1. Resolve options.cwd to absolute path (uses process.cwd() if not provided)
 * 2. Use gitRoot to find the Git repository root directory
 *
 * @param options - 包含 cwd 選項的物件 / Object containing cwd option
 * @returns 包含 cwd 和 root 的物件 / Object containing cwd and root
 *
 * @example
 * ```typescript
 * handleGitPath({ cwd: '/some/nested/path' });
 * // => { cwd: '/some/nested/path', root: '/repo/root' }
 *
 * handleGitPath({});
 * // => { cwd: '/current/working/dir', root: '/repo/root' }
 * ```
 */
export function handleGitPath(options: {
	cwd?: string,
})
{
	/**
	 * 解析 cwd 為絕對路徑，若未提供則使用當前工作目錄
	 * Resolve cwd to absolute path, use current working directory if not provided
	 */
	let cwd = resolve(options.cwd ?? process.cwd());
	/**
	 * 使用 gitRoot 找出 Git 倉庫根目錄
	 * Use gitRoot to find Git repository root directory
	 */
	let root = normalize(gitRoot(cwd));

	return {
		cwd,
		root,
	}
}
