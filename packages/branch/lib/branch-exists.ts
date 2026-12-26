import { localBranchList } from './branch-list';

/**
 * 在分支清單中尋找相符名稱
 *
 * `branch --list --format=%(refname)` 回傳完整引用 (Ref)，
 * 故允許使用者傳入的簡寫名稱與 refs/heads/ 完整形式互相比對
 */
export function _localBranchExistsCore(name: string, list: string[])
{
	return list.find((current) => {
		return current === name || (current === `refs/heads/${name}` && !name.startsWith('refs/heads/'))
	})
}

/** 取得本地分支清單後比對，回傳相符的引用 (Ref) 字串 */
export function _localBranchExists(name: string, REPO_PATH: string)
{
	const list = localBranchList(REPO_PATH);

	return _localBranchExistsCore(name, list)
}

/** 判斷本地分支是否存在 */
export function localBranchExists(name: string, REPO_PATH: string)
{
	return _localBranchExists(name, REPO_PATH)?.length > 0
}

export default localBranchExists
