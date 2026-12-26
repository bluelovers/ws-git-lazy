/**
 * Git 目錄路徑尋找模組
 *
 * 從指定目錄開始向上尋找 `.git` 目錄，支援同步與非同步兩種模式。
 *
 * 預設使用環境變數 `GIT_DIR` 或 `.git` 作為目標目錄名稱，
 * 允許透過 `options.env` 覆寫環境變數以進行測試。
 *
 * @packageDocumentation
 */

import { getGitEnv } from '@git-lazy/git-env-var';
import { findUpPaths, findUpPathsAsync } from 'find-up-paths';

/**
 * 預設 Git 目錄名稱
 *
 * 當環境變數 `GIT_DIR` 未設定時使用此值。
 */
const DEFAULT_GIT_DIR = '.git';

/**
 * 尋找 Git 目錄的選項介面
 *
 * @example
 * ```typescript
 * import { findGitDir } from '@git-lazy/git-dir-path';
 *
 * // 基本用法：從當前工作目錄尋找 .git
 * const gitDir = findGitDir();
 *
 * // 指定起始目錄
 * const gitDir = findGitDir({ cwd: '/path/to/project' });
 *
 * // 覆寫環境變數（用於測試）
 * const gitDir = findGitDir({
 *   cwd: '/path/to/project',
 *   env: { GIT_DIR: '.custom-git' }
 * });
 *
 * // 找不到時拋出錯誤而非返回 undefined
 * const gitDir = findGitDir({ throwIfNoEntry: true });
 * ```
 */
export interface IOptionsFindGitDir
{
	/**
	 * 開始搜尋的目錄路徑
	 *
	 * 若未指定，則使用當前工作目錄。
	 */
	cwd?: string,
	/**
	 * 環境變數物件，用於覆寫程序環境變數
	 *
	 * 主要用於測試情境，可模擬不同的 `GIT_DIR` 設定。
	 */
	env?: Record<string, string>,
	/**
	 * 找不到目標時是否拋出錯誤
	 *
	 * 預設為 `false`（找不到時返回 `undefined`）。
	 */
	throwIfNoEntry?: boolean,
}

/**
 * 同步尋找 Git 目錄
 *
 * 從指定的目錄開始向上尋找 `.git` 目錄（或 `GIT_DIR` 環境變數指定的名稱）。
 *
 * 使用 `find-up-paths` 進行檔案系統搜尋，僅匹配目錄。
 *
 * @param options - 搜尋選項
 * @returns 找到的 Git 目錄路徑，找不到時返回 `undefined`（除非 `throwIfNoEntry: true`）
 *
 * @example
 * ```typescript
 * import { findGitDir } from '@git-lazy/git-dir-path';
 *
 * // 從當前目錄尋找
 * const gitDir = findGitDir();
 * // => '/path/to/project/.git'
 *
 * // 從指定目錄尋找
 * const gitDir = findGitDir({ cwd: '/some/nested/dir' });
 * // => '/path/to/project/.git'（向上尋找到最近的 .git）
 * ```
 */
export function findGitDir(options?: IOptionsFindGitDir)
{
	options ??= {};

	/**
	 * 取得 Git 目錄名稱：優先使用環境變數，其次使用預設值
	 *
	 * 支援透過 `options.env` 覆寫，便於測試時模擬不同環境。
	 */
	const GIT_DIR = getGitEnv('GIT_DIR', options.env) ?? DEFAULT_GIT_DIR;

	return findUpPaths(GIT_DIR, {
		cwd: options.cwd,
		/**
		 * 僅匹配目錄，排除同名檔案
		 */
		onlyDirectories: true,
		throwIfNoEntry: options.throwIfNoEntry,
	})?.result
}

/**
 * 非同步尋找 Git 目錄
 *
 * 與 `findGitDir` 功能相同，但使用非同步方式執行，
 * 適合在需要避免阻塞主執行緒的情境中使用。
 *
 * @param options - 搜尋選項
 * @returns Promise，解析為找到的 Git 目錄路徑或 `undefined`
 *
 * @example
 * ```typescript
 * import { findGitDirAsync } from '@git-lazy/git-dir-path';
 *
 * // 非同步尋找 Git 目錄
 * async function getProjectRoot() {
 *   const gitDir = await findGitDirAsync();
 *   if (gitDir) {
 *     console.log('Git 目錄位於:', gitDir);
 *   }
 * }
 * ```
 */
export function findGitDirAsync(options?: IOptionsFindGitDir)
{
	options ??= {};

	/**
	 * 取得 Git 目錄名稱：優先使用環境變數，其次使用預設值
	 */
	const GIT_DIR = getGitEnv('GIT_DIR', options.env) ?? DEFAULT_GIT_DIR;

	return findUpPathsAsync(GIT_DIR, {
		cwd: options.cwd,
		/**
		 * 僅匹配目錄，排除同名檔案
		 */
		onlyDirectories: true,
		throwIfNoEntry: options.throwIfNoEntry,
	}).then(data => data?.result)
}

/**
 * 預設匯出：同步尋找 Git 目錄函式
 *
 * 提供便捷的預設匯出，方便直接引入使用。
 *
 * @example
 * ```typescript
 * import findGitDir from '@git-lazy/git-dir-path';
 *
 * // 等同於 import { findGitDir }
 * // Equivalent to import { findGitDir }
 * const gitDir = findGitDir();
 * ```
 */
export default findGitDir
