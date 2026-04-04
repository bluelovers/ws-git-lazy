/**
 * @git-lazy/branch 套件入口點
 * @git-lazy/branch package entry point
 *
 * 提供 Git 分支操作的公用 API，包含建立空白分支、取得當前分支名稱、
 * 檢查分支是否存在以及列出本地分支等功能。
 * Provides public APIs for Git branch operations, including creating empty branches,
 * getting current branch name, checking branch existence, and listing local branches.
 *
 * @packageDocumentation
 */
import { createEmptyBranch } from './lib/create-empty';
import { currentBranchName } from './lib/current-name';
import { localBranchExists } from './lib/branch-exists';
import { localBranchList } from './lib/branch-list';
/**
 * 建立一個全新的空白分支
 * Create a brand new empty branch
 *
 * @example
 * ```typescript
 * import { createEmptyBranch } from '@git-lazy/branch';
 *
 * // 在當前 Git 倉庫建立空白分支
 * createEmptyBranch('gh-pages');
 *
 * // 指定倉庫路徑並設定 commit 訊息
 * createEmptyBranch('docs', {
 *   cwd: '/path/to/repo',
 *   msg: 'Initialize docs branch',
 * });
 * ```
 */
export { createEmptyBranch, };
/**
 * 取得目前所在的分支名稱
 * Get the current branch name
 *
 * @example
 * ```typescript
 * import { currentBranchName } from '@git-lazy/branch';
 *
 * const name = currentBranchName('/path/to/repo');
 * console.log(name); // 'main'
 * ```
 */
export { currentBranchName, };
/**
 * 檢查本地分支是否存在
 * Check if a local branch exists
 *
 * @example
 * ```typescript
 * import { localBranchExists } from '@git-lazy/branch';
 *
 * const exists = localBranchExists('main', '/path/to/repo');
 * console.log(exists); // true
 * ```
 */
export { localBranchExists, };
/**
 * 列出所有本地分支
 * List all local branches
 *
 * @example
 * ```typescript
 * import { localBranchList } from '@git-lazy/branch';
 *
 * const branches = localBranchList('/path/to/repo');
 * console.log(branches); // ['refs/heads/main', 'refs/heads/develop']
 * ```
 */
export { localBranchList, };
declare const _default: typeof import("./index");
export default _default;
