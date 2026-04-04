/**
 * 取得目前 Git 分支名稱
 * Get current Git branch name
 *
 * 使用 `git rev-parse --abbrev-ref HEAD` 命令取得當前分支名稱。
 * Uses `git rev-parse --abbrev-ref HEAD` command to get the current branch name.
 *
 * @packageDocumentation
 */
/**
 * 取得目前所在的分支名稱
 * Get the current branch name
 *
 * 透過執行 `git rev-parse --abbrev-ref HEAD` 來取得當前分支名稱。
 * 若執行失敗或無法解析分支名稱則回傳 undefined。
 * Gets the current branch name by executing `git rev-parse --abbrev-ref HEAD`.
 * Returns undefined if the command fails or cannot resolve the branch name.
 *
 * @param REPO_PATH - Git 倉庫路徑 / Git repository path
 * @returns 分支名稱，若無法取得則回傳 undefined / Branch name, or undefined if cannot be obtained
 *
 * @example
 * ```typescript
 * import { currentBranchName } from '@git-lazy/branch/lib/current-name';
 *
 * const name = currentBranchName('/path/to/repo');
 * // name: 'main' 或 undefined
 * ```
 */
export declare function currentBranchName(REPO_PATH: string): any;
export default currentBranchName;
