import { crossSpawnSync } from '@git-lazy/util/spawn/git';
import { debug, notEmptyString } from '@git-lazy/util';
import { crossSpawnOutput } from '@lazy-spawn/stringify';

/**
 * 取得目前分支名稱
 *
 * @param REPO_PATH - 倉庫路徑
 * @returns 分支簡名；執行失敗或名稱異常時回傳 undefined
 */
export function currentBranchName(REPO_PATH: string)
{
	/** --abbrev-ref HEAD 取得分支簡名；HEAD 尚無提交時會解析失敗但不拋錯 */
	let cp = crossSpawnSync('git', [
		'rev-parse',
		'--abbrev-ref',
		'HEAD',
	], {
		cwd: REPO_PATH,
		throwError: false,
	});

	/** 成功時清理輸出，驗證為不含空白的單一詞彙後回傳 */
	if (!cp.error)
	{
		// @ts-ignore
		let name = crossSpawnOutput(cp.stdout, {
			clearEol: true,
			stripAnsi: true,
		});

		/** 名稱為空或含空白代表非正常分支名（如 detached HEAD 回傳 HEAD），忽略並回退 */
		if (notEmptyString(name) && !/\s/.test(name))
		{
			return name;
		}
	}

	/** 執行失敗或名稱異常時記錄輸出並回傳 undefined */
	debug.enabled && debug(crossSpawnOutput(cp.output));
}

export default currentBranchName
