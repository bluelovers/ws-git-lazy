import { resolveRevision, revisionRange, getCwd, revisionRangeData, IOptions as IGitRevRangeOptions } from 'git-rev-range';
import { join, relative, resolve } from 'upath2';
import { crlf, chkcrlf, LF, CRLF, CR } from 'crlf-normalize';
import { gitRoot } from 'git-root2/core';
import { decode, decode2 } from 'git-decode';
import { crossSpawnGitSync } from '@git-lazy/spawn';

/** diff 執行選項：輸出編碼與工作目錄 (cwd) */
export interface IOptions
{
	encoding?: string,
	cwd?: string,
}

/** diff 預設選項：輸出編碼為 UTF-8 */
export const defaultOptions: IOptions = {
	encoding: 'UTF-8',
};

/**
 * 單一檔案變更列 (Row)：status 為 git name-status 狀態碼，
 * path 為相對根目錄路徑，fullpath 為絕對路徑
 */
export interface IGitDiffFromRow
{
	status: string,
	path: string,
	fullpath: string,
}

/**
 * 變更列 (Row) 陣列，附加本次比對的版本範圍 (Revision Range) 與路徑脈絡
 */
export type IGitDiffFrom = Array<IGitDiffFromRow> & {
	from: string,
	to: string,
	cwd: string,
	root: string,
	files: string[],
}

/**
 * 以 git diff-tree -r --no-commit-id --name-status --encoding=UTF-8 比對 from → to 的檔案變更
 *
 * @param from - 起始 revision，可為 hash 或與 to 合併傳入的範圍字串
 * @param to - 結束 revision，預設 HEAD；傳入物件時視為 options
 * @param options - 編碼與工作目錄 (cwd) 選項
 * @returns 附帶 from / to / cwd / root / files 脈絡的變更列 (Row) 陣列
 */
// @ts-ignore
export function gitDiffFrom(from: string | number, options?: IOptions): IGitDiffFrom
export function gitDiffFrom(from: string | number, to: string, options?: IOptions): IGitDiffFrom
export function gitDiffFrom(from: string | number = 'HEAD', to: string | any = 'HEAD', options: IOptions = {})
{
	/** 第二參數傳入物件時視為 options，to 回退至預設 HEAD */
	if (typeof to === 'object' && to !== null)
	{
		[options, to] = [to, 'HEAD'];
	}

	options = Object.assign({}, defaultOptions, options);

	let cwd = getCwd(options.cwd);
	let root = gitRoot(cwd) as string;

	/** 找不到 git 倉庫根目錄 (git root) 時立即失敗，避免後續在無效路徑下執行 git */
	if (!root)
	{
		throw new RangeError(`no exists git at ${cwd}`);
	}

	let opts2: IGitRevRangeOptions = {
		cwd,
		realHash: true,
		gitlogOptions: {
			firstParent: true,
			displayFilesChangedDuringMerge: true,
		},
	};

	/** 解析 from / to 為實際比對用的 revision 值 */
	({ from, to } = revisionRangeData(from, to, opts2));

	let files: string[] = [];
	let list: {
		status: string,
		path: string,
		fullpath: string,
	}[] = [];

	/** 版本範圍起訖相同時無差異可比，略過 diff-tree 執行 */
	if (from != to)
	{
		let log = crossSpawnGitSync('git', filterArgv([
			...'diff-tree -r --no-commit-id --name-status'.split(' '),
			`--encoding=${options.encoding}`,
			revisionRange(from, to, opts2),
		]), {
			//stdio: 'inherit',
			cwd,
			stripAnsi: true,
		});

		/** git 執行失敗時直接拋出 stderr 內容 */
		if (log.error || log.stderr.length)
		{
			throw new Error(log.stderr.toString())
		}

		list = crlf(log.stdout.toString())
			.split(LF)
			.reduce(function (a, line)
			{
				line = line.replace(/^\s+/g, '');

				if (line)
				{
					let [status, file] = line.split(/\t/);

					/**
					 * 路徑未以 UTF-8 回傳而是被轉義時，以 decode2 還原原始字串
					 */
					file = decode2(file);

					/** 組出絕對路徑，再正規化為相對根目錄的路徑，同時提供兩種形式 */
					let fullpath = join(root, file);
					file = relative(root, fullpath);

					let row = {
						status,
						path: file,
						fullpath,
					};

					files.push(file);

					a.push(row)
				}

				return a;
			}, [])
		;
	}

	/** 正規化為絕對路徑，確保回傳脈絡可跨比對使用 */
	cwd = resolve(cwd);
	root = resolve(root);

	/** 變更列 (Row) 陣列附加比對脈絡後回傳 */
	return Object.assign(list, {
		from,
		to,
		cwd,
		root,
		files,
	});
}

/** 過濾 argv 中的 null 與空字串，避免產生無效參數 */
export function filterArgv(argv: string[])
{
	return argv.filter(function (v)
	{
		return v !== null && v !== ''
	});
}

export default gitDiffFrom;
