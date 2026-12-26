/**
 * 測試根路徑定義
 *
 * 提供測試檔案共用的路徑常數，避免使用相對路徑造成的維護問題。
 */
/// <reference types="node" />

import { join } from "path";

/**
 * 套件根目錄路徑
 *
 * 指向 @git-lazy/git-env-var 套件的根目錄，
 * 用於測試中需要存取套件內檔案的場景。
 */
export const __root = join(__dirname, '..');

/**
 * 作業系統判斷 - 是否為 Windows 平台
 *
 * 用於處理跨平台路徑差異或平台特定的測試邏輯。
 */
export const isWin = process.platform === "win32";
