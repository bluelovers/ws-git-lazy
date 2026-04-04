"use strict";
/**
 * Git Tag 操作模組
 * Git Tag operations module
 *
 * 提供建立 Git 標籤 (Tag) 的同步與非同步方法
 * Provides synchronous and asynchronous methods for creating Git tags
 *
 * @packageDocumentation
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildCmd = buildCmd;
exports.gitTag = gitTag;
exports.gitTagSync = gitTagSync;
const spawn_1 = require("@git-lazy/spawn");
const util_1 = require("@git-lazy/spawn/lib/util");
/**
 * 建立 git tag 命令參數陣列
 * Build git tag command arguments array
 *
 * 根據提供的標籤名稱與選項，生成對應的 git tag 命令參數
 * Generates corresponding git tag command arguments based on the provided tag name and options
 *
 * @param tag - 標籤名稱 / Tag name
 * @param options - 標籤選項 / Tag options
 * @returns 過濾後的命令參數陣列 / Filtered command arguments array
 *
 * @example
 * ```typescript
 * // 建立基本標籤
 * // Create a basic tag
 * buildCmd('v1.0.0');
 * // 回傳: ['tag', 'v1.0.0']
 * ```
 *
 * @example
 * ```typescript
 * // 建立附註標籤並包含訊息
 * // Create an annotated tag with message
 * buildCmd('v1.0.0', { annotated: true, message: 'Release v1.0.0' });
 * // 回傳: ['tag', '-a', 'v1.0.0', '-m', 'Release v1.0.0']
 * ```
 *
 * @example
 * ```typescript
 * // 建立強制覆蓋的簽章標籤
 * // Create a force-overwrite signed tag
 * buildCmd('v2.0.0', { forceGitTag: true, signGitTag: true });
 * // 回傳: ['tag', 'v2.0.0', '--force', '--sign']
 * ```
 */
function buildCmd(tag, options) {
    var _a;
    options !== null && options !== void 0 ? options : (options = {});
    const args = [
        "tag",
        options.annotated && '-a',
        tag,
    ];
    /**
     * 若有訊息內容，加入 -m 參數
     * If message content exists, add -m flag
     *
     * 使用 .length 檢查而非僅檢查 truthy，避免空字串被加入
     * Uses .length check instead of truthy check to prevent empty strings from being added
     */
    if ((_a = options.message) === null || _a === void 0 ? void 0 : _a.length) {
        args.push('-m');
        args.push(options.message);
    }
    /**
     * 強制覆蓋選項：允許替換已存在的標籤
     * Force option: allows replacing existing tags
     */
    if (options.forceGitTag) {
        args.push("--force");
    }
    /**
     * GPG 簽章選項：建立已簽章的標籤
     * GPG sign option: create a signed tag
     */
    if (options.signGitTag) {
        args.push("--sign");
    }
    /**
     * 目標物件：指定要標籤的提交或分支
     * Target object: specifies the commit or branch to tag
     */
    if (options.target) {
        args.push(options.target);
    }
    return (0, util_1.filterCrossSpawnArgv)(args);
}
/**
 * 非同步執行 git tag 命令
 * Asynchronously execute git tag command
 *
 * 使用 cross-spawn 以非同步方式執行 git tag，適合需要等待完成但不阻塞主執行緒的場景
 * Executes git tag asynchronously using cross-spawn, suitable for scenarios that need to wait for completion without blocking the main thread
 *
 * @param tag - 標籤名稱 / Tag name
 * @param options - 標籤選項 / Tag options
 * @param spawnOptions - 程序產生選項 / Spawn options
 * @returns 非同步程序執行結果 / Async process execution result
 *
 * @example
 * ```typescript
 * import { gitTag } from '@git-lazy/tag';
 *
 * // 建立基本標籤
 * // Create a basic tag
 * await gitTag('v1.0.0');
 * ```
 *
 * @example
 * ```typescript
 * import { gitTag } from '@git-lazy/tag';
 *
 * // 建立附註標籤並指定工作目錄
 * // Create an annotated tag with working directory
 * await gitTag('v1.0.0', {
 *   annotated: true,
 *   message: 'Release v1.0.0',
 *   cwd: '/path/to/repo'
 * });
 * ```
 */
function gitTag(tag, options, spawnOptions) {
    var _a, _b;
    /**
     * 優先使用 options.cwd，其次 spawnOptions.cwd，最後回退到 process.cwd()
     * Priority: options.cwd > spawnOptions.cwd > process.cwd()
     */
    let cwd = (_b = (_a = options === null || options === void 0 ? void 0 : options.cwd) !== null && _a !== void 0 ? _a : spawnOptions === null || spawnOptions === void 0 ? void 0 : spawnOptions.cwd) !== null && _b !== void 0 ? _b : process.cwd();
    const args = buildCmd(tag, options);
    return (0, spawn_1.crossSpawnGitAsync)("git", args, {
        ...spawnOptions,
        cwd,
    });
}
/**
 * 同步執行 git tag 命令
 * Synchronously execute git tag command
 *
 * 使用 cross-spawn 以同步方式執行 git tag，適合需要立即確認結果的場景
 * Executes git tag synchronously using cross-spawn, suitable for scenarios that need immediate result confirmation
 *
 * @param tag - 標籤名稱 / Tag name
 * @param options - 標籤選項 / Tag options
 * @param spawnOptions - 程序產生選項 / Spawn options
 * @returns 同步程序執行結果 / Sync process execution result
 *
 * @example
 * ```typescript
 * import { gitTagSync } from '@git-lazy/tag';
 *
 * // 同步建立標籤
 * // Synchronously create a tag
 * const result = gitTagSync('v1.0.0');
 * console.log(result.status); // 0 表示成功 / 0 indicates success
 * ```
 *
 * @example
 * ```typescript
 * import { gitTagSync } from '@git-lazy/tag';
 *
 * // 建立強制覆蓋的簽章標籤
 * // Create a force-overwrite signed tag
 * gitTagSync('v2.0.0', {
 *   forceGitTag: true,
 *   signGitTag: true,
 *   message: 'Major release v2.0.0'
 * });
 * ```
 */
function gitTagSync(tag, options, spawnOptions) {
    var _a, _b;
    /**
     * 優先使用 options.cwd，其次 spawnOptions.cwd，最後回退到 process.cwd()
     * Priority: options.cwd > spawnOptions.cwd > process.cwd()
     */
    let cwd = (_b = (_a = options === null || options === void 0 ? void 0 : options.cwd) !== null && _a !== void 0 ? _a : spawnOptions === null || spawnOptions === void 0 ? void 0 : spawnOptions.cwd) !== null && _b !== void 0 ? _b : process.cwd();
    const args = buildCmd(tag, options);
    return (0, spawn_1.crossSpawnGitSync)("git", args, {
        ...spawnOptions,
        cwd,
    });
}
exports.default = gitTag;
//# sourceMappingURL=index.js.map