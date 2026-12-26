/**
 * 測試根路徑定義
 *
 * 提供測試檔案共用的路徑常數，避免使用相對路徑 `../` 造成的維護困難。
 */

import { join } from "path";

/**
 * 套件根目錄路徑
 *
 * 指向 `packages/@git-lazy/git-dir-path/` 目錄。
 */
export const __root = join(__dirname, '..');

/**
 * 是否為 Windows 作業系統
 *
 * 用於處理跨平台路徑差異或測試條件分支。
 */
export const isWin = process.platform === "win32";
