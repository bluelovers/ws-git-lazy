/**
 * @file 測試路徑定義
 *
 * 集中管理測試相關的路徑常數，避免在各測試檔案中使用相對路徑
 */

import { join } from "path";

/**
 * 套件根目錄
 *
 * 指向 packages/@git-lazy/clone 目錄
 */
export const __ROOT = join(__dirname, '..');

/**
 * 作業系統判斷 - 是否為 Windows 平台
 *
 * 用於處理跨平台路徑差異或平台特定測試邏輯
 */
export const isWin = process.platform === "win32";

/**
 * 測試根目錄
 *
 * 指向 packages/@git-lazy/clone/test 目錄
 */
export const __TEST_ROOT = join(__ROOT, 'test');

/**
 * 測試資料目錄 (Fixtures，唯讀)
 *
 * 存放靜態測試資料的路徑
 */
export const __TEST_FIXTURES = join(__TEST_ROOT, 'fixtures');
