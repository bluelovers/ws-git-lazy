"use strict";
/**
 * Git 環境變數型別定義與輔助函式
 * Git environment variable type definitions and helper functions
 *
 * 本模組定義了 Git 支援的所有環境變數型別，並提供便捷的存取函式。
 * 透過擴充 NodeJS.ProcessEnv 介面，讓 TypeScript 能在存取 process.env 時
 * 獲得完整的型別提示與自動補全。
 *
 * This module defines type definitions for all Git-supported environment variables
 * and provides convenient accessor functions. By extending the NodeJS.ProcessEnv
 * interface, TypeScript gains full type hints and autocompletion when accessing
 * process.env.
 *
 * @see https://git-scm.com/book/en/v2/Git-Internals-Environment-Variables
 * @packageDocumentation
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.getGitEnv = getGitEnv;
/**
 * 取得指定的 Git 環境變數值
 * Get the value of a specified Git environment variable
 *
 * 此函式提供型別安全的 Git 環境變數存取方式。
 * 可選擇傳入自訂的環境物件，方便測試或模擬場景。
 *
 * This function provides type-safe access to Git environment variables.
 * An optional custom environment object can be passed for testing or
 * mocking scenarios.
 *
 * @param key - Git 環境變數名稱 / Git environment variable name
 * @param env - 可選的環境物件，預設使用 process.env / Optional environment object, defaults to process.env
 * @returns 環境變數值，若不存在則回傳 undefined / Environment variable value, or undefined if not present
 *
 * @example
 * ```typescript
 * import getGitEnv from '@git-lazy/git-env-var';
 *
 * // 取得 GIT_DIR 環境變數
 * const gitDir = getGitEnv('GIT_DIR');
 * console.log(gitDir); // 可能輸出: '/path/to/.git'
 * ```
 *
 * @example
 * ```typescript
 * import { getGitEnv } from '@git-lazy/git-env-var';
 *
 * // 使用自訂環境物件（適用於測試）
 * const mockEnv = {
 *   GIT_AUTHOR_NAME: 'Test User',
 *   GIT_AUTHOR_EMAIL: 'test@example.com'
 * };
 *
 * const authorName = getGitEnv('GIT_AUTHOR_NAME', mockEnv);
 * console.log(authorName); // 輸出: 'Test User'
 * ```
 *
 * @example
 * ```typescript
 * import getGitEnv from '@git-lazy/git-env-var';
 *
 * // 檢查是否啟用 SSL 驗證
 * const sslNoVerify = getGitEnv('GIT_SSL_NO_VERIFY');
 * if (sslNoVerify) {
 *   console.warn('SSL verification is disabled!');
 * }
 * ```
 */
function getGitEnv(key, env) {
    return (env !== null && env !== void 0 ? env : process.env)[key];
}
exports.default = getGitEnv;
//# sourceMappingURL=index.js.map