/**
 * Git 子目錄克隆模組
 * Git Subdirectory Clone Module
 *
 * 提供從遠端倉庫克隆並提取指定子目錄為獨立倉庫的功能。
 * 內部使用 subtree split 技術將子目錄分離為新的分支結構。
 *
 * Provides functionality to clone a remote repository and extract a specified
 * subdirectory as an independent repository. Uses subtree split technology
 * internally to separate the subdirectory into a new branch structure.
 *
 * @module @git-lazy/clone-subdir
 * @example
 * ```typescript
 * import { gitCloneSubDir } from '@git-lazy/clone-subdir';
 *
 * // 克隆遠端倉庫並提取 src/utils 子目錄
 * // Clone remote repository and extract src/utils subdirectory
 * await gitCloneSubDir('https://github.com/user/repo.git', {
 *   subDir: 'src/utils',
 *   targetDir: '/path/to/target',
 *   defaultSourceBranch: 'main',
 *   newBranch: 'utils-only',
 * });
 * ```
 */

import { gitClone, IOptionsGitClone } from '@git-lazy/clone';
import { subtreeSplit } from '@git-lazy/subtree';
import { handleOptions } from '@git-lazy/clone/lib/util';
import { console, debugConsole, debug, enableDebug } from '@git-lazy/debug';
import { crossSpawnGitAsync } from '@git-lazy/spawn';
import lazyUnParse from '@git-lazy/util-args';
import { isGitRoot } from '@git-lazy/root';
import { _localBranchExists, localBranchExists } from '@git-lazy/branch/lib/branch-exists';
import { currentBranchName } from '@git-lazy/branch/lib/current-name';
import { deepStrictEqual } from 'assert';

/**
 * Git 子目錄克隆選項介面
 * Git Subdirectory Clone Options Interface
 *
 * 繼承自 IOptionsGitClone，額外包含子目錄分離所需的參數。
 * 用於指定要提取的子目錄路徑、目標目錄及分支命名規則。
 *
 * Extends IOptionsGitClone with additional parameters required for
 * subdirectory extraction. Specifies the subdirectory path, target
 * directory, and branch naming rules.
 */
export interface IOptionsGitCloneSubDir extends IOptionsGitClone
{
	/**
	 * 要提取的子目錄路徑（相對於倉庫根目錄）
	 * Subdirectory path to extract (relative to repository root)
	 */
	subDir: string;

	/**
	 * 克隆後的目標 Git 目錄路徑
	 * Target Git directory path after cloning
	 */
	targetDir: string,

	/**
	 * 克隆時使用的預設來源分支名稱
	 * 若未指定，將使用當前分支名稱
	 * Default source branch name when cloning
	 * Falls back to current branch name if not specified
	 */
	defaultSourceBranch?: string,

	/**
	 * 完成操作後的新分支名稱
	 * 若未指定，將使用 defaultSourceBranch 或當前分支名稱
	 * New branch name after operation completes
	 * Falls back to defaultSourceBranch or current branch name if not specified
	 */
	newBranch?: string,
}

/**
 * 克隆遠端倉庫並提取指定子目錄為獨立分支結構
 * Clone Remote Repository and Extract Specified Subdirectory into Independent Branch Structure
 *
 * 此函式會執行以下流程：
 * 1. 克隆遠端倉庫到指定目標目錄
 * 2. 切換到指定的來源分支
 * 3. 使用 subtree split 將子目錄分離到臨時分支
 * 4. 將分離後的分支切換為新的獨立分支
 *
 * This function executes the following workflow:
 * 1. Clone remote repository to specified target directory
 * 2. Switch to specified source branch
 * 3. Use subtree split to separate subdirectory into temporary branch
 * 4. Switch separated branch into new independent branch
 *
 * @param remote - 遠端倉庫 URL / Remote repository URL
 * @param options - 克隆與子目錄提取選項 / Clone and subdirectory extraction options
 *
 * @throws Error 當目標目錄不是 Git 根目錄時拋出 / Throws when target directory is not a Git root
 * @throws Error 當 subtree split 分支建立失敗時拋出 / Throws when subtree split branch creation fails
 * @throws Error 當分支切換失敗時拋出 / Throws when branch checkout fails
 *
 * @example
 * ```typescript
 * import { gitCloneSubDir } from '@git-lazy/clone-subdir';
 *
 * // 基本用法：提取子目錄
 * // Basic usage: extract subdirectory
 * await gitCloneSubDir('https://github.com/user/repo.git', {
 *   subDir: 'packages/utils',
 *   targetDir: './my-utils',
 * });
 *
 * // 指定分支名稱
 * // Specify branch names
 * await gitCloneSubDir('https://github.com/user/repo.git', {
 *   subDir: 'src/components',
 *   targetDir: './components',
 *   defaultSourceBranch: 'develop',
 *   newBranch: 'main',
 * });
 * ```
 */
export async function gitCloneSubDir(remote: string, options: IOptionsGitCloneSubDir)
{
	/**
	 * 標準化 remote 與 options 參數
	 * Normalize remote and options parameters
	 *
	 * handleOptions 會處理 remote 為物件或字串的不同呼叫方式
	 * handleOptions handles different call patterns where remote can be an object or string
	 */
	({ remote, options } = handleOptions(remote, options));

	console.info(`clone remote:`, remote);

	/**
	 * 執行完整倉庫克隆
	 * Perform full repository clone
	 *
	 * 先克隆整個倉庫，後續再使用 subtree split 提取子目錄
	 * Clone entire repository first, then use subtree split to extract subdirectory
	 */
	await gitClone(remote, options);

	let cwd = options.targetDir;

	/**
	 * 驗證目標目錄是否為有效的 Git 倉庫根目錄
	 * Validate that target directory is a valid Git repository root
	 *
	 * 必須確認 .git 目錄存在，後續的 Git 操作才能正常執行
	 * Must confirm .git directory exists for subsequent Git operations to work properly
	 */
	if (!isGitRoot(cwd))
	{
		throw new Error(`${options.targetDir} not a git root`)
	}

	/**
	 * 取得當前所在分支名稱
	 * Get current branch name
	 *
	 * 用於判斷是否需要切換到指定的來源分支
	 * Used to determine whether to switch to specified source branch
	 */
	const _defaultBranch = currentBranchName(cwd);

	/**
	 * 決定最終要使用的來源分支
	 * Determine final source branch to use
	 *
	 * 優先使用 options.defaultSourceBranch，若未指定則使用當前分支
	 * Prefer options.defaultSourceBranch, fall back to current branch if not specified
	 */
	const defaultBranch = options.defaultSourceBranch ?? _defaultBranch;

	/**
	 * 當前分支與目標分支不同時，執行分支切換
	 * Switch branches when current branch differs from target branch
	 *
	 * 使用 -B 強制建立或重置分支，確保操作可重複執行
	 * Use -B to force create or reset branch, ensuring operation is repeatable
	 */
	if (_defaultBranch !== defaultBranch)
	{
		await crossSpawnGitAsync('git', [
			'checkout',
			'-B',
			defaultBranch
		], {
			cwd,
			stdio: 'inherit',
		});

		/**
		 * 驗證分支切換是否成功
		 * Verify branch switch succeeded
		 *
		 * 確保實際所在分支與預期一致，避免後續操作在錯誤分支上執行
		 * Ensure actual branch matches expectation to prevent subsequent operations on wrong branch
		 */
		_assertCurrentBranchName(defaultBranch, cwd);
	}

	console.info(`defaultBranch:`, defaultBranch);

	/**
	 * 建立臨時分支名稱（使用時間戳確保唯一性）
	 * Create temporary branch name (using timestamp for uniqueness)
	 *
	 * 此分支將存放 subtree split 的結果，使用時間戳避免並行操作時的命名衝突
	 * This branch will hold subtree split results, using timestamp to avoid naming conflicts during parallel operations
	 */
	let branch = 'temp/' + Date.now().toString();

	/**
	 * 執行 subtree split 將子目錄分離到臨時分支
	 * Execute subtree split to separate subdirectory into temporary branch
	 *
	 * subtree split 會將指定前綴路徑的歷史記錄提取到新分支
	 * subtree split extracts history of specified prefix path into new branch
	 */
	await subtreeSplit({
		cwd,
		prefix: options.subDir,
		branch,
	});

	/**
	 * 驗證 subtree split 產生的分支是否存在
	 * Verify that branch created by subtree split exists
	 *
	 * _localBranchExists 會回傳分支名稱或空值
	 * _localBranchExists returns branch name or empty value
	 */
	let branch2 = _localBranchExists(branch, cwd);

	/**
	 * 分支不存在時拋出錯誤
	 * Throw error when branch does not exist
	 *
	 * 表示 subtree split 操作失敗，需要終止流程
	 * Indicates subtree split operation failed, need to terminate workflow
	 */
	if (!branch2?.length)
	{
		throw new Error(`branch '${branch}' not exists, current branch is ${currentBranchName(cwd)}`)
	}

	/**
	 * 建立過渡用的臨時分支名稱
	 * Create intermediate temporary branch name
	 *
	 * 用於從 subtree split 結果分支切換到最終目標分支的中間步驟
	 * Used as intermediate step when switching from subtree split result branch to final target branch
	 */
	const _tempBranch = `${branch}-master`;

	/**
	 * 從 subtree split 結果分支建立過渡分支
	 * Create intermediate branch from subtree split result branch
	 *
	 * 使用 -B 強制建立分支，以 subtree split 產生的分支為起點
	 * Use -B to force create branch, starting from subtree split generated branch
	 */
	await crossSpawnGitAsync('git', [
		'checkout',
		'-B',
		_tempBranch,
		branch2
	], {
		cwd,
		stdio: 'inherit',
	});

	/**
	 * 取得過渡分支的實際名稱並驗證
	 * Get actual intermediate branch name and verify
	 *
	 * 確認 checkout 操作確實切換到了預期分支
	 * Confirm checkout operation actually switched to expected branch
	 */
	const branch3 = currentBranchName(cwd);

	if (_tempBranch !== branch3)
	{
		throw new Error(`something wrong when checkout branch ${_tempBranch}, current branch is ${branch3}`)
	}

	/**
	 * 決定最終分支名稱
	 * Determine final branch name
	 *
	 * 優先使用 options.newBranch，若未指定則使用 defaultBranch
	 * Prefer options.newBranch, fall back to defaultBranch if not specified
	 */
	const newBranch = options.newBranch ?? defaultBranch;

	/**
	 * 從過渡分支建立最終目標分支
	 * Create final target branch from intermediate branch
	 *
	 * 此分支僅包含子目錄的內容與歷史記錄
	 * This branch contains only the subdirectory's content and history
	 */
	await crossSpawnGitAsync('git', [
		'checkout',
		'-B',
		newBranch,
		_tempBranch,
	], {
		cwd,
		stdio: 'inherit',
	})

	/**
	 * 最終驗證：確認當前分支與預期一致
	 * Final verification: confirm current branch matches expectation
	 */
	_assertCurrentBranchName(newBranch, cwd);
}

/**
 * 斷言當前分支名稱與預期值一致
 * Assert Current Branch Name Matches Expected Value
 *
 * 使用 deepStrictEqual 進行嚴格比較，確保分支切換操作正確無誤。
 * 此為內部驗證函式，用於關鍵操作後的一致性檢查。
 *
 * Uses deepStrictEqual for strict comparison to ensure branch switch
 * operations are correct. This is an internal validation function used
 * for consistency checks after critical operations.
 *
 * @param name - 預期的分支名稱 / Expected branch name
 * @param cwd - Git 倉庫工作目錄 / Git repository working directory
 * @param message - 自定義錯誤訊息（可選）/ Custom error message (optional)
 *
 * @throws AssertionError 當實際分支名稱與預期不符時拋出
 *                        Throws AssertionError when actual branch name does not match expectation
 */
function _assertCurrentBranchName(name: string, cwd: string, message?: string)
{
	const _branch = currentBranchName(cwd);

	deepStrictEqual(_branch, name, message);
}

export default gitCloneSubDir
