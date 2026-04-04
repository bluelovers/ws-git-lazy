/**
 * 測試根路徑定義
 * Test root path definitions
 *
 * 提供測試檔案共用的路徑常數，避免使用相對路徑 `../` 造成的維護困難。
 * Provides shared path constants for test files to avoid maintenance issues
 * caused by relative paths `../`.
 */

import { join } from "path";

/**
 * 套件根目錄路徑
 * Package root directory path
 *
 * 指向 `packages/@git-lazy/git-dir-path/` 目錄。
 * Points to the `packages/@git-lazy/git-dir-path/` directory.
 */
export const __root = join(__dirname, '..');

/**
 * 是否為 Windows 作業系統
 * Whether running on Windows OS
 *
 * 用於處理跨平台路徑差異或測試條件分支。
 * Used for handling cross-platform path differences or conditional test branching.
 */
export const isWin = process.platform === "win32";
