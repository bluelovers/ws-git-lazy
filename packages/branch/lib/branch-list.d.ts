/**
 * 列出本地 Git 分支
 * List local Git branches
 *
 * 使用 `git branch --list --format=%(refname)` 命令列出所有本地分支的完整參考名稱。
 * Uses `git branch --list --format=%(refname)` command to list all local branches with full ref names.
 *
 * @packageDocumentation
 */
/**
 * 列出所有本地分支
 * List all local branches
 *
 * 執行 `git branch --list --format=%(refname)` 取得所有本地分支的完整參考名稱列表。
 * 回傳格式為 `refs/heads/<branch-name>` 的字串陣列。
 * Executes `git branch --list --format=%(refname)` to get a list of all local branches with full ref names.
 * Returns an array of strings in the format `refs/heads/<branch-name>`.
 *
 * @param REPO_PATH - Git 倉庫路徑 / Git repository path
 * @returns 分支參考名稱陣列，若執行失敗則回傳空陣列 / Array of branch ref names, or empty array if command fails
 *
 * @example
 * ```typescript
 * import { localBranchList } from '@git-lazy/branch/lib/branch-list';
 *
 * const branches = localBranchList('/path/to/repo');
 * // branches: ['refs/heads/main', 'refs/heads/develop', 'refs/heads/feature/new-feature']
 * ```
 */
export declare function localBranchList(REPO_PATH: string): string[];
export default localBranchList;
