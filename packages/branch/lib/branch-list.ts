import { crossSpawnSync } from '@git-lazy/util/spawn/git';
import { debug } from '@git-lazy/util';
import { crossSpawnOutput } from '@lazy-spawn/stringify';

/**
 * 取得本地分支完整引用 (Ref) 清單
 *
 * @param REPO_PATH - 倉庫路徑
 * @returns 分支引用字串陣列；執行失敗或無任何分支時回傳空陣列
 */
export function localBranchList(REPO_PATH: string): string[]
{
	let cp = crossSpawnSync('git', [
		'branch',
		'--list',
		'--format=%(refname)',
	], {
		cwd: REPO_PATH,
	});

	/** 執行成功時清理輸出，依換行切分並去除各列前後空白 */
	if (!cp.error)
	{
		// @ts-ignore
		let out = crossSpawnOutput(cp.stdout, {
			clearEol: true,
			stripAnsi: true,
		});

		let ls = out.split(/\n/).map(function (s)
		{
			return s.trim();
		});

		/** 切分後仍有內容才視為有效清單，避免空輸出產生偽空陣列列 */
		if (ls.length)
		{
			return ls
		}
	}

	/** 執行失敗或無分支時記錄輸出並回傳空陣列 */
	debug.enabled && debug(crossSpawnOutput(cp.output));

	return [];
}

export default localBranchList
