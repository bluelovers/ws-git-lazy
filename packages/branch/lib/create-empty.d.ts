/**
 * 建立空白 Git 分支
 * Create empty Git branch
 *
 * 使用 `git checkout --orphan` 建立一個沒有歷史紀錄的全新分支，
 * 並可選擇性地清理工作目錄中的檔案。
 * Creates a brand new branch with no history using `git checkout --orphan`,
 * with optional cleanup of working directory files.
 *
 * @packageDocumentation
 */
/**
 * 建立空白分支
 * Create an empty branch
 *
 * 建立一個沒有歷史紀錄的全新分支（orphan branch），並建立一個空的初始 commit。
 * 此功能常用於建立 gh-pages 分支或獨立的文件分支。
 * Creates a brand new branch (orphan branch) with no history and makes an empty initial commit.
 * This is commonly used for creating gh-pages branches or standalone documentation branches.
 *
 * @param new_name - 新分支名稱 / New branch name
 * @param options - 選項設定 / Options configuration
 * @returns 成功時回傳 Git 倉庫路徑，失敗時回傳 undefined / Returns Git repo path on success, undefined on failure
 * @throws 當目標路徑不是 Git 根目錄時拋出錯誤 / Throws error when target path is not a git root
 * @throws 當無法取得當前分支名稱時拋出錯誤 / Throws error when cannot get current branch name
 * @throws 當目標分支已存在時拋出錯誤 / Throws error when target branch already exists
 *
 * @example
 * ```typescript
 * import { createEmptyBranch } from '@git-lazy/branch/lib/create-empty';
 *
 * // 基本用法：在當前目錄建立 gh-pages 空白分支
 * createEmptyBranch('gh-pages');
 *
 * // 指定倉庫路徑
 * createEmptyBranch('docs', {
 *   cwd: '/path/to/repo',
 * });
 *
 * // 自訂 commit 訊息與作者
 * createEmptyBranch('release', {
 *   cwd: '/path/to/repo',
 *   msg: 'Initialize release branch',
 *   author: 'Bot <bot@example.com>',
 * });
 *
 * // 使用強制移除檔案模式
 * import { createEmptyBranch } from '@git-lazy/branch';
 * createEmptyBranch('clean-branch', {
 *   mode: createEmptyBranch.EnumMode.ORPHAN_RM_FORCE,
 * });
 * ```
 */
export declare function createEmptyBranch(new_name: string, options?: createEmptyBranch.IOptions): string;
/**
 * createEmptyBranch 函式的命名空間，包含選項介面與列舉型別
 * Namespace for createEmptyBranch function, containing options interface and enum types
 */
export declare namespace createEmptyBranch {
    /**
     * 建立空白分支的選項設定
     * Options for creating an empty branch
     */
    interface IOptions {
        /**
         * 要建立空白分支的 git repo 路徑，只允許根目錄
         * Path to the git repo where the empty branch should be created, only root directory is allowed
         */
        cwd?: string;
        /**
         * 清理檔案的模式
         * Mode for cleaning up files
         */
        mode?: EnumMode;
        /**
         * 設定 commit 的 訊息
         * Set the commit message
         */
        msg?: string;
        /**
         * 設定 commit 的 author
         * Set the commit author
         */
        author?: string;
    }
    /**
     * 建立空白分支時清理檔案的模式列舉
     * Enum for file cleanup modes when creating an empty branch
     */
    const enum EnumMode {
        /**
         * 預設模式 — 比較快，不移除檔案，只操作 GIT 紀錄
         * Default mode — faster, doesn't remove files, only manipulates GIT records
         */
        ORPHAN = 0,
        /**
         * 會移除檔案（非強制）
         * Will remove files (non-force)
         */
        ORPHAN_RM = 1,
        /**
         * 會強制移除檔案（包含被追蹤的檔案）
         * Will force remove files (including tracked files)
         */
        ORPHAN_RM_FORCE = 2
    }
}
export default createEmptyBranch;
