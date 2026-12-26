import { crossSpawnSync, crossSpawnAsync, SpawnOptions, checkGitOutput } from '@git-lazy/util/spawn/git';
import { sortTree } from '@lazy-glob/sort-tree';
import { array_unique, lazy_unique } from 'array-hyper-unique';
import { handleSpawnOutputArray } from '@git-lazy/util/spawn/data';
import { hasGit } from '@git-lazy/root';
import { dirname } from 'path'

/** untracked 執行選項：git 可執行檔 (Executable) */
export interface IOptions
{
	bin?: string
}

/**
 * 取得未追蹤 (Untracked) 的檔案清單
 *
 * @param git_root - 倉庫路徑
 * @param options - git 可執行檔 (Executable) 選項
 * @returns 未追蹤檔案路徑陣列
 */
export function gitUntrackedFile(git_root: string, options?: IOptions): string[]
{
	/** 轉為可用的 git 倉庫根目錄，後續指令皆以此為 cwd */
	git_root = hasGit(git_root)

	const { bin = 'git' } = (options || {});

	/** --others 列出未追蹤檔案，--exclude-standard 應用 .gitignore 等忽略規則 */
	let cp = crossSpawnSync(bin, 'ls-files --others --exclude-standard'.split(' '), {
		cwd: git_root,
		stripAnsi: true,
	});

	return handleSpawnOutputArray(cp.stdout.toString());
}

/**
 * 取得未追蹤 (Untracked) 檔案所屬的目錄清單
 *
 * @param git_root - 倉庫路徑
 * @param options - git 可執行檔 (Executable) 選項
 * @returns 去重並排序後的目錄路徑陣列
 */
export function gitUntrackedDir(git_root: string, options?: IOptions): string[]
{
	/** 取各檔案的父目錄並去重，再依樹狀結構排序 (Sort Tree) */
	return sortTree(array_unique(gitUntrackedFile(git_root, options)
		.map(v => dirname(v))))
}

export default gitUntrackedFile
