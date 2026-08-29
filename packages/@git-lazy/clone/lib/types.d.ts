/**
 * @file Git Clone 操作相關型別定義
 * @file Type definitions for Git clone operations
 *
 * 定義 git clone 命令所需的所有型別介面
 * Defines all type interfaces required for git clone command
 *
 * @module @git-lazy/clone/lib/types
 */
import { ISpawnGitAsyncOptions, ISpawnGitSyncOptions } from '@git-lazy/spawn/lib/types';
/**
 * Git Clone 選項設定
 * Git clone options configuration
 *
 * 用於控制 git clone 命令的行為參數
 * Used to control the behavior parameters of git clone command
 *
 * @example
 * ```typescript
 * const cloneOpts: IOptionsClone = {
 *   depth: 1,           // 僅克隆最近 1 次提交 / Only clone the most recent 1 commit
 *   singleBranch: true, // 僅克隆單一分支 / Only clone a single branch
 *   noTags: true,       // 不克隆標籤 / Don't clone tags
 * };
 * ```
 */
export interface IOptionsClone {
    /**
     * 克隆深度（提交歷史層數）
     * Clone depth (number of commit history layers)
     *
     * 設定為 1 時僅克隆最近一次提交，可大幅減少克隆時間與磁碟使用量
     * When set to 1, only the most recent commit is cloned, significantly reducing clone time and disk usage
     */
    depth?: number;
    /**
     * 是否僅克隆單一分支
     * Whether to clone only a single branch
     *
     * 啟用後僅克隆遠端倉庫的預設分支，避免下載所有分支資料
     * When enabled, only the default branch of the remote repository is cloned, avoiding downloading all branch data
     */
    singleBranch?: boolean;
    /**
     * 是否不克隆標籤
     * Whether to not clone tags
     *
     * 啟用後跳過標籤下載，可進一步減少克隆資料量
     * When enabled, skips tag downloads, further reducing clone data size
     */
    noTags?: boolean;
}
/**
 * 非同步 Git Clone 選項
 * Asynchronous Git clone options
 *
 * 用於 gitClone() 非同步函數的完整選項設定
 * Complete options configuration for gitClone() async function
 *
 * @example
 * ```typescript
 * import { gitClone } from '@git-lazy/clone';
 *
 * await gitClone('https://github.com/user/repo.git', {
 *   cwd: '/path/to/parent/dir',     // 工作目錄 / Working directory
 *   targetDir: 'my-repo',           // 目標資料夾名稱 / Target folder name
 *   cloneOptions: {
 *     depth: 1,                     // 淺層克隆 / Shallow clone
 *     singleBranch: true,           // 單一分支 / Single branch
 *   },
 *   spawnOptions: {
 *     env: { ...process.env },      // 環境變數 / Environment variables
 *   },
 * });
 * ```
 */
export interface IOptionsGitClone {
    /**
     * 工作目錄路徑
     * Working directory path
     *
     * git clone 命令執行的起始目錄，預設為 process.cwd()
     * The starting directory where git clone command executes, defaults to process.cwd()
     */
    cwd?: string;
    /**
     * 目標目錄名稱或路徑
     * Target directory name or path
     *
     * 克隆後倉庫存放的目錄名稱，若為相對路徑則相對於 cwd 解析
     * The directory name where the repository will be stored after cloning, if relative path then resolved relative to cwd
     */
    targetDir?: string;
    /**
     * Clone 命令選項
     * Clone command options
     *
     * 控制 git clone 的具體行為，如深度、分支、標籤等
     * Controls specific behavior of git clone, such as depth, branch, tags, etc.
     */
    cloneOptions?: IOptionsClone;
    /**
     * 子進程產生選項
     * Child process spawn options
     *
     * 傳遞給底層 cross-spawn 的進程控制選項
     * Process control options passed to the underlying cross-spawn
     */
    spawnOptions?: ISpawnGitAsyncOptions;
}
/**
 * 同步 Git Clone 選項
 * Synchronous Git clone options
 *
 * 用於 gitCloneSync() 同步函數的完整選項設定
 * Complete options configuration for gitCloneSync() sync function
 *
 * @example
 * ```typescript
 * import { gitCloneSync } from '@git-lazy/clone';
 *
 * const result = gitCloneSync('https://github.com/user/repo.git', {
 *   cwd: '/path/to/parent/dir',
 *   targetDir: 'my-repo',
 *   cloneOptions: {
 *     depth: 1,
 *     singleBranch: true,
 *   },
 * });
 * ```
 */
export interface IOptionsGitCloneSync {
    /**
     * 工作目錄路徑
     * Working directory path
     *
     * git clone 命令執行的起始目錄，預設為 process.cwd()
     * The starting directory where git clone command executes, defaults to process.cwd()
     */
    cwd?: string;
    /**
     * 目標目錄名稱或路徑
     * Target directory name or path
     *
     * 克隆後倉庫存放的目錄名稱，若為相對路徑則相對於 cwd 解析
     * The directory name where the repository will be stored after cloning, if relative path then resolved relative to cwd
     */
    targetDir?: string;
    /**
     * Clone 命令選項
     * Clone command options
     *
     * 控制 git clone 的具體行為，如深度、分支、標籤等
     * Controls specific behavior of git clone, such as depth, branch, tags, etc.
     */
    cloneOptions?: IOptionsClone;
    /**
     * 子進程產生選項（同步）
     * Child process spawn options (sync)
     *
     * 傳遞給底層 cross-spawn-sync 的進程控制選項
     * Process control options passed to the underlying cross-spawn-sync
     */
    spawnOptions?: ISpawnGitSyncOptions;
}
