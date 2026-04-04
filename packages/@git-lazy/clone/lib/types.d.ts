/**
 * @file Git Clone 操作型別宣告
 * @file Git clone operation type declarations
 *
 * 此為 TypeScript 編譯產生的宣告檔案，提供型別資訊給使用此模組的專案
 * This is a TypeScript compiler-generated declaration file, providing type information for projects using this module
 *
 * 原始碼請參閱 / See source code at: lib/types.ts
 */
/// <reference types="node" />
import { ISpawnGitAsyncOptions, ISpawnGitSyncOptions } from '@git-lazy/spawn/lib/types';
/**
 * Git Clone 選項設定
 * Git clone options configuration
 *
 * 用於控制 git clone 命令的行為參數
 * Used to control the behavior parameters of git clone command
 */
export interface IOptionsClone {
    /**
     * 克隆深度（提交歷史層數）/ Clone depth (number of commit history layers)
     */
    depth?: number;
    /**
     * 是否僅克隆單一分支 / Whether to clone only a single branch
     */
    singleBranch?: boolean;
    /**
     * 是否不克隆標籤 / Whether to not clone tags
     */
    noTags?: boolean;
}
/**
 * 非同步 Git Clone 選項
 * Asynchronous Git clone options
 *
 * 用於 gitClone() 非同步函數的完整選項設定
 * Complete options configuration for gitClone() async function
 */
export interface IOptionsGitClone {
    /**
     * 工作目錄路徑 / Working directory path
     */
    cwd?: string;
    /**
     * 目標目錄名稱或路徑 / Target directory name or path
     */
    targetDir?: string;
    /**
     * Clone 命令選項 / Clone command options
     */
    cloneOptions?: IOptionsClone;
    /**
     * 子進程產生選項 / Child process spawn options
     */
    spawnOptions?: ISpawnGitAsyncOptions;
}
/**
 * 同步 Git Clone 選項
 * Synchronous Git clone options
 *
 * 用於 gitCloneSync() 同步函數的完整選項設定
 * Complete options configuration for gitCloneSync() sync function
 */
export interface IOptionsGitCloneSync {
    /**
     * 工作目錄路徑 / Working directory path
     */
    cwd?: string;
    /**
     * 目標目錄名稱或路徑 / Target directory name or path
     */
    targetDir?: string;
    /**
     * Clone 命令選項 / Clone command options
     */
    cloneOptions?: IOptionsClone;
    /**
     * 子進程產生選項（同步）/ Child process spawn options (sync)
     */
    spawnOptions?: ISpawnGitSyncOptions;
}
