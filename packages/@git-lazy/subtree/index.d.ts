/**
 * @git-lazy/subtree - Git subtree 操作封裝庫
 * Git subtree operations wrapper library
 *
 * 提供 git subtree add/push/pull/split 的程式化介面
 * Provides programmatic interface for git subtree add/push/pull/split
 *
 * @example
 * ```typescript
 * import { subtreeAdd, subtreePush, subtreePull, subtreeSplit } from '@git-lazy/subtree';
 *
 * // 新增 subtree / Add subtree
 * await subtreeAdd({
 *   prefix: 'packages/my-lib',
 *   remote: 'https://github.com/user/my-lib.git',
 *   branch: 'main',
 * });
 *
 * // 推送 subtree / Push subtree
 * await subtreePush({
 *   prefix: 'packages/my-lib',
 *   remote: 'origin',
 *   branch: 'main',
 * });
 *
 * // 拉取 subtree / Pull subtree
 * await subtreePull({
 *   prefix: 'packages/my-lib',
 *   remote: 'origin',
 *   branch: 'main',
 * });
 *
 * // 分割 subtree / Split subtree
 * await subtreeSplit({
 *   prefix: 'packages/my-lib',
 *   branch: 'extracted-branch',
 * });
 * ```
 *
 * @packageDocumentation
 */
import { IOptionsCommon, IOptionsSplit } from './lib/types';
/** 重新匯出所有型別定義 / Re-export all type definitions */
export * from './lib/types';
/**
 * 新增 git subtree
 * Add a git subtree
 *
 * 將遠端倉庫的指定分支合併到本地專案的指定前綴路徑
 * Merges a specified branch from a remote repository into the local project at the specified prefix path
 *
 * @param options - 通用選項設定 / Common options configuration
 * @returns Git 命令執行結果 / Git command execution result
 *
 * @example
 * ```typescript
 * await subtreeAdd({
 *   prefix: 'packages/my-lib',
 *   remote: 'https://github.com/user/my-lib.git',
 *   branch: 'main',
 *   squash: true,  // 將所有提交壓縮為單一提交 / Squash all commits into a single commit
 * });
 * ```
 */
export declare function subtreeAdd(options: IOptionsCommon): Promise<import("cross-spawn-extra").SpawnASyncReturns<string | Buffer<ArrayBufferLike>>>;
/**
 * 推送 git subtree 到遠端倉庫
 * Push a git subtree to a remote repository
 *
 * 將本地指定前綴路徑的變更推送到遠端倉庫的指定分支
 * Pushes changes from the local specified prefix path to the specified branch of the remote repository
 *
 * @param options - 通用選項設定 / Common options configuration
 * @returns Git 命令執行結果 / Git command execution result
 *
 * @example
 * ```typescript
 * await subtreePush({
 *   prefix: 'packages/my-lib',
 *   remote: 'origin',
 *   branch: 'main',
 * });
 * ```
 */
export declare function subtreePush(options: IOptionsCommon): Promise<import("cross-spawn-extra").SpawnASyncReturns<string | Buffer<ArrayBufferLike>>>;
/**
 * 從遠端倉庫拉取 git subtree 更新
 * Pull git subtree updates from a remote repository
 *
 * 從遠端倉庫的指定分支拉取變更並合併到本地指定前綴路徑
 * Pulls changes from the specified branch of the remote repository and merges them into the local specified prefix path
 *
 * @param options - 通用選項設定 / Common options configuration
 * @returns Git 命令執行結果 / Git command execution result
 *
 * @example
 * ```typescript
 * await subtreePull({
 *   prefix: 'packages/my-lib',
 *   remote: 'origin',
 *   branch: 'main',
 *   squash: true,
 * });
 * ```
 */
export declare function subtreePull(options: IOptionsCommon): Promise<import("cross-spawn-extra").SpawnASyncReturns<string | Buffer<ArrayBufferLike>>>;
/**
 * 分割 git subtree 為獨立分支
 * Split a git subtree into a separate branch
 *
 * 將指定前綴路徑的歷史記錄提取為獨立分支，可用於建立子模組或獨立倉庫
 * Extracts the history of the specified prefix path into a separate branch, useful for creating submodules or standalone repositories
 *
 * @param options - 分割選項設定 / Split options configuration
 * @returns Git 命令執行結果 / Git command execution result
 *
 * @example
 * ```typescript
 * // 基本分割 / Basic split
 * await subtreeSplit({
 *   prefix: 'packages/my-lib',
 *   branch: 'extracted-branch',
 * });
 *
 * // 使用 rejoin 選項繼續累積提交 / Use rejoin option to continue accumulating commits
 * await subtreeSplit({
 *   prefix: 'packages/my-lib',
 *   branch: 'extracted-branch',
 *   rejoin: true,
 * });
 * ```
 */
export declare function subtreeSplit(options: IOptionsSplit): Promise<import("cross-spawn-extra").SpawnASyncReturns<string | Buffer<ArrayBufferLike>>>;
declare const _default: typeof import("./index");
export default _default;
