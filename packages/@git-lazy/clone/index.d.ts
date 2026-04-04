/**
 * @file @git-lazy/clone 主要入口點
 * @file @git-lazy/clone main entry point
 *
 * 提供 git clone 的非同步與同步操作 API
 * 封裝底層 git 子進程產生，簡化克隆遠端倉庫的流程
 *
 * Provides async and sync APIs for git clone operations
 * Wraps underlying git child process spawning, simplifying the process of cloning remote repositories
 *
 * @module @git-lazy/clone
 * @example
 * ```typescript
 * import gitClone, { gitCloneSync } from '@git-lazy/clone';
 *
 * // 非同步克隆（推薦）/ Async clone (recommended)
 * await gitClone('https://github.com/user/repo.git', {
 *   targetDir: 'my-project',
 *   cloneOptions: { depth: 1 },
 * });
 *
 * // 同步克隆 / Sync clone
 * gitCloneSync('https://github.com/user/repo.git', {
 *   targetDir: 'my-project',
 * });
 * ```
 */
export * from './lib/types';
import { IOptionsGitClone, IOptionsGitCloneSync } from './lib/types';
/**
 * 非同步執行 Git Clone 操作
 * Asynchronously execute Git clone operation
 *
 * 透過子進程執行 git clone 命令，將遠端倉庫克隆到本地。
 * 預設採用淺層克隆（depth: 50）且僅克隆單一分支，
 * 可透過選項自訂克隆行為。
 *
 * Executes git clone command via child process to clone remote repository to local.
 * Defaults to shallow clone (depth: 50) and single branch only,
 * clone behavior can be customized through options.
 *
 * @param remote - Git 遠端倉庫 URL / Git remote repository URL
 * @param options - Clone 選項（可選）/ Clone options (optional)
 * @returns 子進程執行結果 Promise / Child process execution result Promise
 *
 * @example
 * ```typescript
 * import { gitClone } from '@git-lazy/clone';
 *
 * // 基本克隆 - 使用預設選項（depth: 50, singleBranch: true）
 * // Basic clone - using default options (depth: 50, singleBranch: true)
 * await gitClone('https://github.com/user/repo.git');
 *
 * // 指定目標目錄
 * // Specify target directory
 * await gitClone('https://github.com/user/repo.git', {
 *   targetDir: 'my-project',
 * });
 *
 * // 完整選項配置
 * // Full options configuration
 * await gitClone('https://github.com/user/repo.git', {
 *   cwd: '/path/to/parent',      // 工作目錄 / Working directory
 *   targetDir: 'my-repo',         // 目標資料夾 / Target folder
 *   cloneOptions: {
 *     depth: 1,                   // 僅克隆最近 1 次提交 / Only clone most recent 1 commit
 *     singleBranch: true,         // 僅克隆預設分支 / Only clone default branch
 *     noTags: true,               // 不克隆標籤 / Don't clone tags
 *   },
 *   spawnOptions: {
 *     env: { ...process.env },    // 自訂環境變數 / Custom environment variables
 *   },
 * });
 *
 * // 克隆特定分支（透過 remote URL 指定）
 * // Clone specific branch (via remote URL)
 * await gitClone('https://github.com/user/repo.git', {
 *   cloneOptions: { singleBranch: true },
 * });
 * ```
 */
export declare function gitClone(remote: string, options?: IOptionsGitClone): import("cross-spawn-extra").SpawnASyncReturnsPromise<string | Buffer<ArrayBufferLike>>;
/**
 * 同步執行 Git Clone 操作
 * Synchronously execute Git clone operation
 *
 * 透過子進程同步執行 git clone 命令，阻塞直到克隆完成。
 * 適用於腳本或需要等待克隆完成後繼續執行的場景。
 *
 * Synchronously executes git clone command via child process, blocking until clone completes.
 * Suitable for scripts or scenarios that need to wait for clone to complete before continuing.
 *
 * @param remote - Git 遠端倉庫 URL / Git remote repository URL
 * @param options - Clone 選項（可選）/ Clone options (optional)
 * @returns 子進程同步執行結果 / Child process sync execution result
 *
 * @example
 * ```typescript
 * import { gitCloneSync } from '@git-lazy/clone';
 *
 * // 基本同步克隆
 * // Basic sync clone
 * const result = gitCloneSync('https://github.com/user/repo.git');
 *
 * // 指定選項
 * // With options
 * const result = gitCloneSync('https://github.com/user/repo.git', {
 *   targetDir: 'my-project',
 *   cloneOptions: {
 *     depth: 1,
 *     singleBranch: true,
 *   },
 * });
 *
 * // 檢查執行結果
 * // Check execution result
 * if (result.status === 0) {
 *   console.log('克隆成功 / Clone successful');
 * }
 * ```
 */
export declare function gitCloneSync(remote: string, options?: IOptionsGitCloneSync): import("cross-spawn-extra").SpawnSyncReturns<string | Buffer<ArrayBufferLike>>;
/**
 * 預設匯出 - 非同步 gitClone 函數
 * Default export - async gitClone function
 *
 * 提供簡短的預設匯出，方便使用 import gitClone from '@git-lazy/clone' 語法
 * Provides concise default export for convenient usage with import gitClone from '@git-lazy/clone' syntax
 */
export default gitClone;
