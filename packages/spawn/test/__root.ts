/**
 * 測試路徑常數：定義測試環境使用的路徑，作為計算其他測試路徑的基準
 */

import { join } from "path";

/**
 * 套件根目錄：指向 packages/spawn，作為計算其他測試路徑的基準
 */
export const __ROOT = join(__dirname, '..');

/**
 * 作業系統判斷：是否為 Windows 平台，用於處理跨平台路徑差異
 */
export const isWin = process.platform === "win32";

/**
 * 測試根目錄：指向 packages/spawn/test，測試相關檔案置於此
 */
export const __TEST_ROOT = join(__ROOT, 'test');

/**
 * 測試資料目錄 (Fixtures，唯讀)：存放靜態測試資料，測試期間不得修改
 */
export const __TEST_FIXTURES = join(__TEST_ROOT, 'fixtures');
