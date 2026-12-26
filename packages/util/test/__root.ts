/**
 * 定義測試環境中使用的專案路徑常數，避免在測試中使用相對路徑造成混亂。
 */

import { join } from "path";

/**
 * 套件根目錄
 *
 * 指向 packages/util 目錄，作為所有測試路徑的基準點。
 */
export const __ROOT = join(__dirname, '..');

/**
 * 作業系統判斷：是否為 Windows 平台
 *
 * 用於處理跨平台路徑差異或平台特定測試邏輯。
 */
export const isWin = process.platform === "win32";

/**
 * 測試根目錄
 *
 * 指向 packages/util/test 目錄，包含所有測試相關資源。
 */
export const __TEST_ROOT = join(__ROOT, 'test');

/**
 * 測試資料目錄 (Fixtures，唯讀)
 *
 * 存放靜態測試資料，如 JSON fixtures、模擬檔案等。
 */
export const __TEST_FIXTURES = join(__TEST_ROOT, 'fixtures');
