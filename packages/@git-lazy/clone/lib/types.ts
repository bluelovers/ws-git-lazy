/**
 * @file Git Clone 操作相關型別定義
 *
 * 定義 git clone 命令所需的所有型別介面
 *
 * @module @git-lazy/clone/lib/types
 */

import { SpawnOptions } from '@git-lazy/spawn';
import { ISpawnGitAsyncOptions, ISpawnGitSyncOptions } from '@git-lazy/spawn/lib/types';

/**
 * Git Clone 選項設定
 *
 * 用於控制 git clone 命令的行為參數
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
export interface IOptionsClone
{
	/**
	 * 克隆深度（提交歷史層數）
	 *
	 * 設定為 1 時僅克隆最近一次提交，可大幅減少克隆時間與磁碟使用量
	 */
	depth?: number,
	/**
	 * 是否僅克隆單一分支
	 *
	 * 啟用後僅克隆遠端倉庫的預設分支，避免下載所有分支資料
	 */
	singleBranch?: boolean,
	/**
	 * 是否不克隆標籤
	 *
	 * 啟用後跳過標籤下載，可進一步減少克隆資料量
	 */
	noTags?: boolean,
}

/**
 * 非同步 Git Clone 選項
 *
 * 用於 gitClone() 非同步函數的完整選項設定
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
export interface IOptionsGitClone
{
	/**
	 * 工作目錄路徑
	 *
	 * git clone 命令執行的起始目錄，預設為 process.cwd()
	 */
	cwd?: string,
	/**
	 * 目標目錄名稱或路徑
	 *
	 * 克隆後倉庫存放的目錄名稱，若為相對路徑則相對於 cwd 解析
	 */
	targetDir?: string,

	/**
	 * Clone 命令選項
	 *
	 * 控制 git clone 的具體行為，如深度、分支、標籤等
	 */
	cloneOptions?: IOptionsClone,

	/**
	 * 子進程產生選項
	 *
	 * 傳遞給底層 cross-spawn 的進程控制選項
	 */
	spawnOptions?: ISpawnGitAsyncOptions,
}

/**
 * 同步 Git Clone 選項
 *
 * 用於 gitCloneSync() 同步函數的完整選項設定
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
export interface IOptionsGitCloneSync
{
	/**
	 * 工作目錄路徑
	 *
	 * git clone 命令執行的起始目錄，預設為 process.cwd()
	 */
	cwd?: string,
	/**
	 * 目標目錄名稱或路徑
	 *
	 * 克隆後倉庫存放的目錄名稱，若為相對路徑則相對於 cwd 解析
	 */
	targetDir?: string,

	/**
	 * Clone 命令選項
	 *
	 * 控制 git clone 的具體行為，如深度、分支、標籤等
	 */
	cloneOptions?: IOptionsClone,

	/**
	 * 子進程產生選項（同步）
	 *
	 * 傳遞給底層 cross-spawn-sync 的進程控制選項
	 */
	spawnOptions?: ISpawnGitSyncOptions,
}
