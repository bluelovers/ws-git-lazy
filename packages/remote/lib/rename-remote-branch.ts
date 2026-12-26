import { crossSpawnSync, crossSpawnAsync, SpawnOptions, checkGitOutput } from '@git-lazy/util/spawn/git';
import { notEmptyString, debug } from '@git-lazy/util';
import { realpathSync } from 'fs';
import { crossSpawnOutput } from '@lazy-spawn/stringify';

/**
 * 重新命名遠端分支：推送新名稱後刪除遠端舊名稱
 *
 * @param remote - 遠端名稱
 * @param old_name - 舊分支名稱
 * @param new_name - 新分支名稱
 * @param options - 工作目錄 (cwd) 選項
 * @returns 成功回傳 true；參數無效或執行失敗回傳 undefined
 */
export function renameRemoteBranch(remote: string, old_name: string, new_name: string, options?: renameRemoteBranch.IOptions)
{
	/** 參數驗證與 cwd 正規化通過後才執行推送 */
	if (options = _check_before(remote, old_name, new_name, options))
	{
		let { cwd } = options;

		/**
		 * 以 remote/old_name 為來源建立 new_name，
		 * 空來源 ref（:old_name）則刪除遠端的舊分支
		 */
		let cp = crossSpawnSync('git', [
			'push',
			remote,
			`${remote}/${old_name}:${new_name}`,
			`:${old_name}`,
		], {
			cwd,
		});

		/** 推送成功時輸出結果並回傳 true */
		if (!cp.error)
		{
			console.log(crossSpawnOutput(cp.output));

			return true;
		}

		/** 推送失敗時記錄輸出並回傳 undefined */
		debug.enabled && debug(crossSpawnOutput(cp.output));
	}
}

export declare namespace renameRemoteBranch
{

	export interface IOptions
	{
		/**
		 * 執行 git 操作的工作目錄，未提供時取 process.cwd() 並以 realpathSync 正規化
		 */
		cwd?: string,
	}

}

export default renameRemoteBranch

/**
 * 驗證參數與 cwd：remote / old_name / new_name 皆須為非空字串且新舊名稱不同，
 * 通過後回傳補齊 cwd 的選項；任一條件不成立回傳 undefined
 */
function _check_before(remote: string, old_name: string, new_name: string, options?: renameRemoteBranch.IOptions)
{
	/** 名稱為空或新舊名稱相同時無意義，拒絕執行 */
	if (notEmptyString(remote) && notEmptyString(old_name) && notEmptyString(new_name) && old_name !== new_name)
	{
		options = options || {};

		let { cwd = process.cwd() } = options;

		/** cwd 以 realpathSync 正規化為實體路徑後寫回選項，供 git 指令使用 */
		if (notEmptyString(cwd) && (cwd = realpathSync(cwd)))
		{
			options.cwd = cwd;

			return options;
		}
	}
}
