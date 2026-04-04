"use strict";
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
Object.defineProperty(exports, "__esModule", { value: true });
exports.subtreeAdd = subtreeAdd;
exports.subtreePush = subtreePush;
exports.subtreePull = subtreePull;
exports.subtreeSplit = subtreeSplit;
const tslib_1 = require("tslib");
const types_1 = require("./lib/types");
const core_1 = require("./lib/core");
const split_1 = require("./lib/core/split");
/** 重新匯出所有型別定義 / Re-export all type definitions */
tslib_1.__exportStar(require("./lib/types"), exports);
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
async function subtreeAdd(options) {
    return (0, core_1._call)(types_1.EnumSubtreeCmd.add, options);
}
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
async function subtreePush(options) {
    return (0, core_1._call)(types_1.EnumSubtreeCmd.push, options);
}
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
async function subtreePull(options) {
    return (0, core_1._call)(types_1.EnumSubtreeCmd.pull, options);
}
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
async function subtreeSplit(options) {
    return (0, split_1._callSplit)(types_1.EnumSubtreeCmd.split, options);
}
exports.default = exports;
//# sourceMappingURL=index.js.map