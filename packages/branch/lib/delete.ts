import { crossSpawnSync } from '@git-lazy/util/spawn/git';
import { debug } from '@git-lazy/util';
import { getCWD } from '@git-lazy/util/util/index';
import { crossSpawnOutput } from '@lazy-spawn/stringify';

/**
 * 刪除分支
 *
 * @param REPO_PATH - 倉庫路徑
 * @param name - 分支名稱
 * @param force - 為 true 時以 -D 強制刪除（含未合併提交）
 * @returns 刪除成功回傳 true
 */
export function deleteBranch(REPO_PATH: string, name: string, force?: boolean)
{
	let cp = crossSpawnSync('git', [
		'branch',
		/** -d 僅允許刪除已合併分支，force 時改用 -D 強制刪除 */
		force === true ? '-D' : '-d',
		name,
	], {
		cwd: getCWD(REPO_PATH, getCWD.EnumRealPath.FS),
	});

	debug.enabled && debug(crossSpawnOutput(cp.output));

	/** 未發生錯誤時回傳 true；失敗路徑由 crossSpawnSync 處理 */
	if (!cp.error)
	{
		return true;
	}
}

export default deleteBranch
