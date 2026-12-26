import { crossSpawnSync, SpawnSyncOptions, SpawnSyncReturns } from '@git-lazy/util/spawn/git';
import { handleSpawnOutputArray } from '@git-lazy/util/spawn/data';
import { hasGit, isGitRoot } from '@git-lazy/root';
import { Options, EntryItem, sync as syncFastGlob } from '@bluelovers/fast-glob';
import { ITSRequiredWith } from 'ts-type';
import { crossSpawnOutput } from '@lazy-spawn/stringify';

/** gitChangeRootDir 執行選項 */
export interface IOptions
{
	/** 必須為 git 倉庫根目錄 */
	cwd: string,
	/** 目標子路徑，過濾後將成為新的根目錄 (Root Directory) */
	targetPath: string,

	bin?: string,

	/** 對應 filter-branch 的 -f，允許覆寫既有的備份 (Backup) */
	force?: boolean,

	/** 破壞性操作的明確確認：未設定為 true 時拒絕執行 */
	yesDoIt?: boolean,

	stdio?: SpawnSyncOptions["stdio"],
}

/**
 * 以 git filter-branch --subdirectory-filter 將 targetPath 過濾為新的根目錄 (Root Directory)，
 * 依路徑段逐層重寫歷史
 *
 * 執行前強制驗證 cwd 為 git 根目錄，且需 yesDoIt 明確確認
 *
 * @see https://stackoverflow.com/a/11764065/4563339
 */
export function gitChangeRootDir(options: IOptions)
{
	const { bin = 'git', cwd, yesDoIt, force, stdio = 'inherit' } = options;

	/** 僅允許在 git 根目錄執行，避免過濾出錯誤的歷史範圍 */
	if (!isGitRoot(cwd))
	{
		throw new RangeError(`cwd not a git root ${cwd}`)
	}

	/** 破壞性操作需明確確認，防止誤執行造成資料遺失 */
	if (!yesDoIt)
	{
		const msg = `options.yesDoIt must be true, this is unsafe action, make sure u backup all data`;

		throw new Error(msg)
	}

	let { targetPath } = options;

	/** 以 glob 確認 targetPath 恰對應單一目錄，排除 .git */
	let ls = syncFastGlob([
		targetPath,
		'!**/.git',
	], {
		cwd,
		onlyFiles: false,
		onlyDirectories: true,
	});

	/** 匹配數量非 1 時拒絕，避免過濾到非預期路徑 */
	if (ls.length != 1)
	{
		throw new RangeError(`targetPath is not allow, [${ls}], length: ${ls.length}`)
	}

	/**
	 * 依路徑段逐層執行：前一段成為根目錄後，
	 * 下一段方能於新根目錄之下繼續過濾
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
 * 以 git filter-branch --subdirectory-filter 將指定層級過濾為根目錄
 *
 * @param options - 已補齊必要值的執行選項
 * @throws Error 無法建立備份 (Backup) 或 filter-branch 執行失敗
 */
export function _core(options: ITSRequiredWith<IOptions, 'targetPath' | 'cwd' | 'force' | 'stdio' | 'bin' >)
{
	const { bin = 'git', cwd, targetPath, force, stdio = 'inherit' } = options;

	/** 拒絕空值或非字串路徑，避免 filter-branch 收到無效篩選 */
	if (typeof targetPath !== 'string' || targetPath === '')
	{
		throw new RangeError(`targetPath is not allow, '${targetPath}'`)
	}

	/**
	 * --tag-name-filter cat 保留原標籤名稱，
	 * --all 覆蓋全部分支與 ref，force 時加入 -f 允許覆寫備份 (Backup)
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

	let msg = crossSpawnOutput(cp.output);

	/** 無法建立備份 (Backup) 時直接拋出輸出內容 */
	if (/Cannot create a new backup/i.test(msg))
	{
		throw new Error(msg)
	}
	/** filter-branch 執行錯誤時拋出原始錯誤 */
	else if (cp.error)
	{
		throw cp.error
	}

	return cp;
}

export default gitChangeRootDir
