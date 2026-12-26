import { resolveConfigPath, sync as parseGitConfig, expandKeys } from 'parse-git-config';
import { gitRoot } from 'git-root2/core';
import { globSearch, globSearchSync, async, sync } from 'glob-search';

/**
 * 取得本地倉庫的 .git/config 絕對路徑
 *
 * @param cwd - 起始路徑，未指定時使用 process.cwd()
 * @returns .git/config 路徑；找不到時回傳 undefined
 */
export function findConfigPathLocal(cwd?: string)
{
	/** 以 git 倉庫根目錄為搜尋基準 */
	let root = gitRoot(cwd || process.cwd());

	/** 自根目錄向下搜尋 .git/config，stopPath 限制不向上越界，取第一筆結果 */
	return globSearchSync([
		".git/config",
	], {
		cwd: root,
		absolute: true,
		onlyFiles: true,
		stopPath: root,
	}).value[0]
}

/**
 * 解析 git config 檔案為結構化設定物件
 *
 * @param file - git config 檔案路徑
 * @returns 含 core / remote / branch 區段的設定物件
 */
export function parseConfig(file: string): {
	core?: {
		repositoryformatversion?: number,

		filemode?: boolean,
		bare?: boolean,
		logallrefupdates?: boolean,
		symlinks?: boolean,
		ignorecase?: boolean,

		[k: string]: unknown
	},
	remote?: Record<string | 'origin', {
		url?: string,
		fetch?: string
		[k: string]: unknown
	}>
	branch?: Record<string | 'master', {
		remote?: 'origin' | string,
		merge?: string,
		[k: string]: unknown
	}>
}
{
	/** 解析檔案後展開點號鍵名（如 core.filemode）為巢狀結構 */
	let o = parseGitConfig({
		path: file,
	});

	return expandKeys(o)
}

/**
 * 取得 remote 的 fetch URL：
 * 優先取 master 分支綁定的 remote，回退 origin，
 * 仍無結果時逐一遍歷已設定的 remote
 */
export function filterRemoteUrl(o: ReturnType<typeof parseConfig>): string
{
	let ret: string;

	/** 優先取 master 分支綁定的 remote 名稱 */
	if (o.branch && o.branch['master'] && o.branch['master'].remote)
	{
		ret = _(o.branch['master'].remote)
	}

	/** 未綁定分支 remote 時回退至 origin */
	if (!ret)
	{
		ret = _('origin')
	}

	/** 仍無結果時逐一遍歷已設定的 remote，取第一個具有 url 者 */
	if (!ret)
	{
		let ls = Object.keys(o.remote);

		for (let row of ls)
		{
			ret = _(row)

			if (ret)
			{
				break;
			}
		}
	}

	return ret

	/** 取出指定名稱 remote 的 url；未設定該 remote 時回傳 undefined */
	function _(name: string): string
	{
		if (o.remote && o.remote[name] && o.remote[name].url)
		{
			return o.remote[name].url
		}
	}
}

export default findConfigPathLocal
