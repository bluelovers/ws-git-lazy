/**
 * 專案路徑定義
 *
 * 集中管理測試相關的路徑常數，避免在各測試檔案中使用相對路徑。
 * 使用 join() 確保跨平台路徑格式正確。
 */

import { join } from "path";

/**
 * 套件根目錄
 *
 * 指向 @git-lazy/clone-subdir 套件的根目錄位置
 */
export const __ROOT = join(__dirname, '..');

/**
 * Windows 作業系統判斷
 *
 * 用於處理跨平台路徑差異或平台特定行為
 */
export const isWin = process.platform === "win32";

/**
 * 測試根目錄
 *
 * 指向 test/ 目錄，所有測試相關檔案的基礎路徑
 */
export const __TEST_ROOT = join(__ROOT, 'test');

/**
 * 測試資料目錄 (Fixtures，唯讀)
 *
 * 存放測試用的靜態資料檔案，測試過程中不應修改此目錄內容
 */
export const __TEST_FIXTURES = join(__TEST_ROOT, 'fixtures');
