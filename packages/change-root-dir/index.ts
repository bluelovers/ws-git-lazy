/**
 * Created by user on 2019/7/6.
 */

import { crossSpawnSync, SpawnSyncOptions, SpawnSyncReturns } from '@git-lazy/util/spawn/git';
import { handleSpawnOutputArray } from '@git-lazy/util/spawn/data';
import { hasGit, isGitRoot } from '@git-lazy/root';
import { Options, EntryItem, sync as syncFastGlob } from '@bluelovers/fast-glob';
import { ITSRequiredWith } from 'ts-type';
import { crossSpawnOutput } from '@lazy-spawn/stringify';

/**
 * 變更 Git 儲存庫根目錄的選項介面
 * Options interface for changing Git repository root directory
 *
 * 此介面定義了 `gitChangeRootDir` 和 `_core` 函式所需的所有配置選項，
 * 包含工作目錄、目標路徑、Git 二進位檔位置及安全確認旗標。
 * This interface defines all configuration options required by `gitChangeRootDir` and `_core` functions,
 * including working directory, target path, Git binary location, and safety confirmation flags.
 */
export interface IOptions
{
	/** 工作目錄，必須是 Git 儲存庫的根目錄 / Working directory, must be the root of a Git repository */
	cwd: string,
	/** 目標子目錄路徑，將成為新的儲存庫根目錄 / Target subdirectory path that will become the new repository root */
	targetPath: string,

	/** Git 二進位檔名稱或路徑，預設為 'git' / Git binary name or path, defaults to 'git' */
	bin?: string,

	/** 是否強制執行，傳入時會在 git filter-branch 加上 -f 旗標 / Whether to force execution, adds -f flag to git filter-branch when provided */
	force?: boolean,

	/** 安全確認旗標，必須為 true 才會執行變更操作 / Safety confirmation flag, must be true to execute the change operation */
	yesDoIt?: boolean,

	/** 子程序的標準 I/O 配置 / Standard I/O configuration for the child process */
	stdio?: SpawnSyncOptions["stdio"],
}

/**
 * 變更 Git 儲存庫的根目錄至指定子目錄
 * Change the root directory of a Git repository to a specified subdirectory
 *
 * 此函式使用 `git filter-branch --subdirectory-filter` 將指定的子目錄提升為儲存庫的新根目錄。
 * 這是一個不安全的操作，會重寫 Git 歷史記錄，因此必須明確設定 `yesDoIt: true` 並確保已備份資料。
 * This function uses `git filter-branch --subdirectory-filter` to promote a specified subdirectory
 * to become the new root directory of the repository. This is an unsafe operation that rewrites Git
 * history, so `yesDoIt: true` must be explicitly set and data backup must be ensured.
 *
 * 參考：https://stackoverflow.com/a/11764065/4563339
 * Reference: https://stackoverflow.com/a/11764065/4563339
 *
 * @param options - 變更根目錄的配置選項 / Configuration options for changing root directory
 * @returns git filter-branch 執行結果陣列，每個路徑層級對應一個結果 / Array of git filter-branch execution results, one per path level
 * @throws {RangeError} 當 cwd 不是 Git 根目錄時拋出 / Throws when cwd is not a Git root
 * @throws {Error} 當 yesDoIt 未設定為 true 時拋出 / Throws when yesDoIt is not set to true
 * @throws {RangeError} 當 targetPath 不符合預期條件時拋出 / Throws when targetPath does not meet expected conditions
 *
 * @example
 * ```typescript
 * import gitChangeRootDir from '@git-lazy/change-root-dir';
 *
 * // 將 packages/my-lib 子目錄提升為新的儲存庫根目錄
 * // Promote packages/my-lib subdirectory to become the new repository root
 * gitChangeRootDir({
 *   cwd: '/path/to/repo',
 *   targetPath: 'packages/my-lib',
 *   yesDoIt: true,  // 必須明確確認 / Must explicitly confirm
 *   force: true,    // 強制執行，覆蓋現有備份 / Force execution, overwrite existing backup
 * });
 * ```
 *
 * @example
 * ```typescript
 * // 錯誤示範：未設定 yesDoIt 會拋出錯誤
 * // Error example: Not setting yesDoIt will throw an error
 * gitChangeRootDir({
 *   cwd: '/path/to/repo',
 *   targetPath: 'packages/my-lib',
 *   // yesDoIt: true,  // 缺少此選項會拋出 Error: options.yesDoIt must be true
 * });
 * ```
 */
export function gitChangeRootDir(options: IOptions)
{
	const { bin = 'git', cwd, yesDoIt, force, stdio = 'inherit' } = options;

	/**
	 * 驗證工作目錄是否為 Git 儲存庫根目錄
	 * Validate whether the working directory is a Git repository root
	 *
	 * 使用 @git-lazy/root 的 isGitRoot 函式檢查，避免在非 Git 目錄執行造成意外
	 * Uses isGitRoot function from @git-lazy/root to check, preventing accidents from running in non-Git directories
	 */
	if (!isGitRoot(cwd))
	{
		throw new RangeError(`cwd not a git root ${cwd}`)
	}

	/**
	 * 安全檢查：必須明確設定 yesDoIt 為 true
	 * Safety check: yesDoIt must be explicitly set to true
	 *
	 * 因為 git filter-branch 會重寫歷史記錄且不可逆，此檢查確保使用者已了解風險
	 * Because git filter-branch rewrites history and is irreversible, this check ensures the user understands the risks
	 */
	if (!yesDoIt)
	{
		const msg = `options.yesDoIt must be true, this is unsafe action, make sure u backup all data`;

		throw new Error(msg)
	}

	let { targetPath } = options;

	/**
	 * 使用 fast-glob 驗證目標路徑是否存在且唯一
	 * Use fast-glob to verify that the target path exists and is unique
	 *
	 * 排除 .git 目錄以避免誤判，確保只有一個符合的目錄
	 * Excludes .git directory to avoid false positives, ensuring only one matching directory
	 */
	let ls = syncFastGlob([
		targetPath,
		'!**/.git',
	], {
		cwd,
		onlyFiles: false,
		onlyDirectories: true,
	});

	/**
	 * 驗證結果必須恰好匹配一個目錄
	 * Validation result must match exactly one directory
	 *
	 * 如果匹配零個或多個目錄，表示 targetPath 不明確或不存在
	 * If zero or multiple directories match, targetPath is ambiguous or does not exist
	 */
	if (ls.length != 1)
	{
		throw new RangeError(`targetPath is not allow, [${ls}], length: ${ls.length}`)
	}

	/**
	 * 將目標路徑以 '/' 分割，逐層執行 git filter-branch
	 * Split target path by '/' and execute git filter-branch level by level
	 *
	 * 為什麼要逐層執行？/ Why execute level by level?
	 * 因為 git filter-branch --subdirectory-filter 一次只能處理單層目錄，
	 * 對於多層路徑（如 'packages/my-lib'），必須先將 'packages' 提升為根目錄，
	 * 然後才能在新的根目錄下將 'my-lib' 再次提升。
	 * Because git filter-branch --subdirectory-filter can only handle a single directory level at a time,
	 * for multi-level paths (e.g., 'packages/my-lib'), 'packages' must first be promoted to root,
	 * then 'my-lib' can be promoted again under the new root.
	 *
	 * 例如 'packages/my-lib' 會先處理 'packages'，再處理 'my-lib'
	 * For example, 'packages/my-lib' will process 'packages' first, then 'my-lib'
	 */
	return targetPath
		.split('/')
		.map((targetPath) =>
		{
			console.debug(`current: ${targetPath}`);

			return _core({
				bin,
				cwd,
				targetPath,
				force,
				stdio,
			})
		})
	;
}

/**
 * 核心函式：執行單層 git filter-branch --subdirectory-filter
 * Core function: Execute a single level of git filter-branch --subdirectory-filter
 *
 * 此為內部函式，負責實際執行 git filter-branch 命令來重寫儲存庫歷史。
 * 它會將指定子目錄的內容提升為儲存庫的根目錄，同時保留所有提交歷史。
 * This is an internal function responsible for actually executing the git filter-branch command
 * to rewrite repository history. It promotes the contents of a specified subdirectory to become
 * the repository root while preserving all commit history.
 *
 * @param options - 核心執行選項，所有欄位皆為必填 / Core execution options, all fields are required
 * @returns git filter-branch 的子程序執行結果 / Child process execution result of git filter-branch
 * @throws {RangeError} 當 targetPath 為空字串或非字串時拋出 / Throws when targetPath is empty string or not a string
 * @throws {Error} 當 git filter-branch 無法建立新備份時拋出 / Throws when git filter-branch cannot create a new backup
 * @throws {Error} 當子程序執行發生錯誤時拋出 / Throws when child process execution encounters an error
 *
 * @example
 * ```typescript
 * import { _core } from '@git-lazy/change-root-dir';
 *
 * // 執行單一層級的子目錄過濾
 * // Execute a single level subdirectory filter
 * _core({
 *   cwd: '/path/to/repo',
 *   targetPath: 'my-lib',
 *   bin: 'git',
 *   force: true,
 *   stdio: 'inherit',
 * });
 * ```
 */
export function _core(options: ITSRequiredWith<IOptions, 'targetPath' | 'cwd' | 'force' | 'stdio' | 'bin' >)
{
	const { bin = 'git', cwd, targetPath, force, stdio = 'inherit' } = options;

	/**
	 * 驗證目標路徑必須是非空字串
	 * Validate that target path must be a non-empty string
	 *
	 * 空路徑會導致 git filter-branch 行為異常，因此提前檢查
	 * Empty paths would cause git filter-branch to behave unexpectedly, so check in advance
	 */
	if (typeof targetPath !== 'string' || targetPath === '')
	{
		throw new RangeError(`targetPath is not allow, '${targetPath}'`)
	}

	/**
	 * 執行 git filter-branch --subdirectory-filter 命令
	 * Execute git filter-branch --subdirectory-filter command
	 *
	 * 命令參數說明 / Command parameters explanation:
	 * - --subdirectory-filter: 將指定子目錄提升為根目錄 / Promote specified subdirectory to root
	 * - --tag-name-filter cat: 保留標籤名稱不變 / Keep tag names unchanged
	 * - -f: 強制執行（當 force 為 true 時）/ Force execution (when force is true)
	 * - --all: 套用至所有分支和標籤 / Apply to all branches and tags
	 */
	let cp = crossSpawnSync(bin, [
		'filter-branch',
		'--subdirectory-filter',
		targetPath,
		'--tag-name-filter',
		'cat',
		force ? '-f' : '',
		'--',
		'--all',
	], {
		cwd,
		stripAnsi: true,
		stdio,
	});

	/**
	 * 取得並格式化子程序的輸出訊息
	 * Get and format the child process output message
	 */
	let msg = crossSpawnOutput(cp.output);

	/**
	 * 檢查是否因為已存在備份而無法建立新備份
	 * Check if unable to create new backup due to existing backup
	 *
	 * git filter-branch 在已有 refs/original/ 時會拒絕執行，需要加上 -f 旗標
	 * git filter-branch refuses to run when refs/original/ already exists, needs -f flag
	 */
	if (/Cannot create a new backup/i.test(msg))
	{
		throw new Error(msg)
	}
	/**
	 * 檢查子程序是否有其他執行錯誤
	 * Check if the child process has any other execution errors
	 */
	else if (cp.error)
	{
		throw cp.error
	}

	return cp;
}

export default gitChangeRootDir
