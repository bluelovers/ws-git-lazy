"use strict";
/**
 * Git 目錄路徑尋找模組
 * Git directory path finding module
 *
 * 從指定目錄開始向上尋找 `.git` 目錄，支援同步與非同步兩種模式。
 * Searches upward from a specified directory for the `.git` directory,
 * supporting both synchronous and asynchronous modes.
 *
 * 預設使用環境變數 `GIT_DIR` 或 `.git` 作為目標目錄名稱，
 * 允許透過 `options.env` 覆寫環境變數以進行測試。
 * Defaults to using the `GIT_DIR` environment variable or `.git` as the target directory name,
 * allowing environment variable overrides via `options.env` for testing purposes.
 *
 * @packageDocumentation
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.findGitDir = findGitDir;
exports.findGitDirAsync = findGitDirAsync;
const git_env_var_1 = require("@git-lazy/git-env-var");
const find_up_paths_1 = require("find-up-paths");
/**
 * 預設 Git 目錄名稱
 * Default Git directory name
 *
 * 當環境變數 `GIT_DIR` 未設定時使用此值。
 * Used when the `GIT_DIR` environment variable is not set.
 */
const DEFAULT_GIT_DIR = '.git';
/**
 * 同步尋找 Git 目錄
 * Synchronously find the Git directory
 *
 * 從指定的目錄開始向上尋找 `.git` 目錄（或 `GIT_DIR` 環境變數指定的名稱）。
 * Searches upward from the specified directory for the `.git` directory
 * (or the name specified by the `GIT_DIR` environment variable).
 *
 * 使用 `find-up-paths` 進行檔案系統搜尋，僅匹配目錄。
 * Uses `find-up-paths` for filesystem searching, matching only directories.
 *
 * @param options - 搜尋選項 / Search options
 * @returns 找到的 Git 目錄路徑，找不到時返回 `undefined`（除非 `throwIfNoEntry: true`）
 *          / Found Git directory path, or `undefined` if not found (unless `throwIfNoEntry: true`)
 *
 * @example
 * ```typescript
 * import { findGitDir } from '@git-lazy/git-dir-path';
 *
 * // 從當前目錄尋找
 * const gitDir = findGitDir();
 * // => '/path/to/project/.git'
 *
 * // 從指定目錄尋找
 * const gitDir = findGitDir({ cwd: '/some/nested/dir' });
 * // => '/path/to/project/.git'（向上尋找到最近的 .git）
 * ```
 */
function findGitDir(options) {
    var _a, _b;
    options !== null && options !== void 0 ? options : (options = {});
    /**
     * 取得 Git 目錄名稱：優先使用環境變數，其次使用預設值
     * Get Git directory name: prefer environment variable, then default
     *
     * 支援透過 `options.env` 覆寫，便於測試時模擬不同環境。
     * Supports override via `options.env` for testing different environments.
     */
    const GIT_DIR = (_a = (0, git_env_var_1.getGitEnv)('GIT_DIR', options.env)) !== null && _a !== void 0 ? _a : DEFAULT_GIT_DIR;
    return (_b = (0, find_up_paths_1.findUpPaths)(GIT_DIR, {
        cwd: options.cwd,
        /**
         * 僅匹配目錄，排除同名檔案
         * Match only directories, exclude files with the same name
         */
        onlyDirectories: true,
        throwIfNoEntry: options.throwIfNoEntry,
    })) === null || _b === void 0 ? void 0 : _b.result;
}
/**
 * 非同步尋找 Git 目錄
 * Asynchronously find the Git directory
 *
 * 與 `findGitDir` 功能相同，但使用非同步方式執行，
 * 適合在需要避免阻塞主執行緒的情境中使用。
 * Same functionality as `findGitDir`, but executes asynchronously,
 * suitable for scenarios where blocking the main thread should be avoided.
 *
 * @param options - 搜尋選項 / Search options
 * @returns Promise，解析為找到的 Git 目錄路徑或 `undefined`
 *          / Promise resolving to found Git directory path or `undefined`
 *
 * @example
 * ```typescript
 * import { findGitDirAsync } from '@git-lazy/git-dir-path';
 *
 * // 非同步尋找 Git 目錄
 * async function getProjectRoot() {
 *   const gitDir = await findGitDirAsync();
 *   if (gitDir) {
 *     console.log('Git 目錄位於:', gitDir);
 *   }
 * }
 * ```
 */
function findGitDirAsync(options) {
    var _a;
    options !== null && options !== void 0 ? options : (options = {});
    /**
     * 取得 Git 目錄名稱：優先使用環境變數，其次使用預設值
     * Get Git directory name: prefer environment variable, then default
     */
    const GIT_DIR = (_a = (0, git_env_var_1.getGitEnv)('GIT_DIR', options.env)) !== null && _a !== void 0 ? _a : DEFAULT_GIT_DIR;
    return (0, find_up_paths_1.findUpPathsAsync)(GIT_DIR, {
        cwd: options.cwd,
        /**
         * 僅匹配目錄，排除同名檔案
         * Match only directories, exclude files with the same name
         */
        onlyDirectories: true,
        throwIfNoEntry: options.throwIfNoEntry,
    }).then(data => data === null || data === void 0 ? void 0 : data.result);
}
/**
 * 預設匯出：同步尋找 Git 目錄函式
 * Default export: synchronous find Git directory function
 *
 * 提供便捷的預設匯出，方便直接引入使用。
 * Provides a convenient default export for direct import usage.
 *
 * @example
 * ```typescript
 * import findGitDir from '@git-lazy/git-dir-path';
 *
 * // 等同於 import { findGitDir }
 * // Equivalent to import { findGitDir }
 * const gitDir = findGitDir();
 * ```
 */
/**
 * 預設匯出：同步尋找 Git 目錄函式
 * Default export: synchronous find Git directory function
 *
 * 提供便捷的預設匯出，方便直接引入使用。
 * Provides a convenient default export for direct import usage.
 *
 * @example
 * ```typescript
 * import findGitDir from '@git-lazy/git-dir-path';
 *
 * // 等同於 import { findGitDir }
 * // Equivalent to import { findGitDir }
 * const gitDir = findGitDir();
 * ```
 */
exports.default = findGitDir;
//# sourceMappingURL=index.js.map