/**
 * Git 子目錄克隆模組
 * Git Subdirectory Clone Module
 *
 * 提供從遠端倉庫克隆並提取指定子目錄為獨立倉庫的功能。
 * 內部使用 subtree split 技術將子目錄分離為新的分支結構。
 *
 * Provides functionality to clone a remote repository and extract a specified
 * subdirectory as an independent repository. Uses subtree split technology
 * internally to separate the subdirectory into a new branch structure.
 *
 * @module @git-lazy/clone-subdir
 * @example
 * ```typescript
 * import { gitCloneSubDir } from '@git-lazy/clone-subdir';
 *
 * // 克隆遠端倉庫並提取 src/utils 子目錄
 * // Clone remote repository and extract src/utils subdirectory
 * await gitCloneSubDir('https://github.com/user/repo.git', {
 *   subDir: 'src/utils',
 *   targetDir: '/path/to/target',
 *   defaultSourceBranch: 'main',
 *   newBranch: 'utils-only',
 * });
 * ```
 */
import { IOptionsGitClone } from '@git-lazy/clone';
/**
 * Git 子目錄克隆選項介面
 * Git Subdirectory Clone Options Interface
 *
 * 繼承自 IOptionsGitClone，額外包含子目錄分離所需的參數。
 * 用於指定要提取的子目錄路徑、目標目錄及分支命名規則。
 *
 * Extends IOptionsGitClone with additional parameters required for
 * subdirectory extraction. Specifies the subdirectory path, target
 * directory, and branch naming rules.
 */
export interface IOptionsGitCloneSubDir extends IOptionsGitClone {
    /**
     * 要提取的子目錄路徑（相對於倉庫根目錄）
     * Subdirectory path to extract (relative to repository root)
     */
    subDir: string;
    /**
     * 克隆後的目標 Git 目錄路徑
     * Target Git directory path after cloning
     */
    targetDir: string;
    /**
     * 克隆時使用的預設來源分支名稱
     * 若未指定，將使用當前分支名稱
     * Default source branch name when cloning
     * Falls back to current branch name if not specified
     */
    defaultSourceBranch?: string;
    /**
     * 完成操作後的新分支名稱
     * 若未指定，將使用 defaultSourceBranch 或當前分支名稱
     * New branch name after operation completes
     * Falls back to defaultSourceBranch or current branch name if not specified
     */
    newBranch?: string;
}
/**
 * 克隆遠端倉庫並提取指定子目錄為獨立分支結構
 * Clone Remote Repository and Extract Specified Subdirectory into Independent Branch Structure
 *
 * 此函式會執行以下流程：
 * 1. 克隆遠端倉庫到指定目標目錄
 * 2. 切換到指定的來源分支
 * 3. 使用 subtree split 將子目錄分離到臨時分支
 * 4. 將分離後的分支切換為新的獨立分支
 *
 * This function executes the following workflow:
 * 1. Clone remote repository to specified target directory
 * 2. Switch to specified source branch
 * 3. Use subtree split to separate subdirectory into temporary branch
 * 4. Switch separated branch into new independent branch
 *
 * @param remote - 遠端倉庫 URL / Remote repository URL
 * @param options - 克隆與子目錄提取選項 / Clone and subdirectory extraction options
 *
 * @throws Error 當目標目錄不是 Git 根目錄時拋出 / Throws when target directory is not a Git root
 * @throws Error 當 subtree split 分支建立失敗時拋出 / Throws when subtree split branch creation fails
 * @throws Error 當分支切換失敗時拋出 / Throws when branch checkout fails
 *
 * @example
 * ```typescript
 * import { gitCloneSubDir } from '@git-lazy/clone-subdir';
 *
 * // 基本用法：提取子目錄
 * // Basic usage: extract subdirectory
 * await gitCloneSubDir('https://github.com/user/repo.git', {
 *   subDir: 'packages/utils',
 *   targetDir: './my-utils',
 * });
 *
 * // 指定分支名稱
 * // Specify branch names
 * await gitCloneSubDir('https://github.com/user/repo.git', {
 *   subDir: 'src/components',
 *   targetDir: './components',
 *   defaultSourceBranch: 'develop',
 *   newBranch: 'main',
 * });
 * ```
 */
export declare function gitCloneSubDir(remote: string, options: IOptionsGitCloneSubDir): Promise<void>;
export default gitCloneSubDir;
