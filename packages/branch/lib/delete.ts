/**
 * 刪除本地 Git 分支
 * Delete local Git branch
 *
 * 使用 `git branch -d` 或 `git branch -D` 命令刪除本地分支。
 * Uses `git branch -d` or `git branch -D` command to delete a local branch.
 *
 * @packageDocumentation
 */

import { crossSpawnSync } from '@git-lazy/util/spawn/git';
import { debug } from '@git-lazy/util';
import { getCWD } from '@git-lazy/util/util/index';
import { crossSpawnOutput } from '@lazy-spawn/stringify';

/**
 * 刪除本地分支
 * Delete a local branch
 *
 * 執行 `git branch -d`（安全刪除）或 `git branch -D`（強制刪除）來刪除指定的本地分支。
 * 安全刪除會檢查分支是否已合併，強制刪除則不檢查。
 * Executes `git branch -d` (safe delete) or `git branch -D` (force delete) to delete the specified local branch.
 * Safe delete checks if the branch is merged, force delete does not check.
 *
 * @param REPO_PATH - Git 倉庫路徑 / Git repository path
 * @param name - 要刪除的分支名稱 / Branch name to delete
 * @param force - 是否強制刪除（使用 -D 而非 -d）/ Whether to force delete (use -D instead of -d)
 * @returns 刪除成功回傳 true，失敗回傳 undefined / Returns true on success, undefined on failure
 *
 * @example
 * ```typescript
 * import { deleteBranch } from '@git-lazy/branch/lib/delete';
 *
 * // 安全刪除（檢查是否已合併）
 * deleteBranch('/path/to/repo', 'feature/old-feature');
 *
 * // 強制刪除（不檢查合併狀態）
 * deleteBranch('/path/to/repo', 'feature/wip', true);
 * ```
 */
export function deleteBranch(REPO_PATH: string, name: string, force?: boolean)
{
	let cp = crossSpawnSync('git', [
		'branch',
		/**
		 * 根據 force 參數決定使用 -d（安全刪除）或 -D（強制刪除）
		 * Decide between -d (safe delete) or -D (force delete) based on force parameter
		 *
		 * -d：僅在分支已合併時允許刪除
		 * -D：無論合併狀態都強制刪除
		 * -d: only allows deletion when branch is merged
		 * -D: force deletion regardless of merge status
		 */
		force === true ? '-D' : '-d',
		name,
	], {
		cwd: getCWD(REPO_PATH, getCWD.EnumRealPath.FS),
	});

	debug.enabled && debug(crossSpawnOutput(cp.output));

	if (!cp.error)
	{
		return true;
	}
}

export default deleteBranch
