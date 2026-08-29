/**
 * 專案路徑定義 / Project Path Definitions
 *
 * 集中管理測試相關的路徑常數，避免在各測試檔案中使用相對路徑。
 * 使用 join() 確保跨平台路徑格式正確。
 *
 * Centralizes test-related path constants to avoid using relative paths
 * in individual test files. Uses join() to ensure correct cross-platform path format.
 */

import { join } from "path";

/**
 * 套件根目錄 / Package Root Directory
 *
 * 指向 @git-lazy/clone-subdir 套件的根目錄位置
 * Points to the root directory location of @git-lazy/clone-subdir package
 */
export const __ROOT = join(__dirname, '..');

/**
 * Windows 作業系統判斷 / Windows Operating System Detection
 *
 * 用於處理跨平台路徑差異或平台特定行為
 * Used for handling cross-platform path differences or platform-specific behavior
 */
export const isWin = process.platform === "win32";

/**
 * 測試根目錄 / Test Root Directory
 *
 * 指向 test/ 目錄，所有測試相關檔案的基礎路徑
 * Points to test/ directory, base path for all test-related files
 */
export const __TEST_ROOT = join(__ROOT, 'test');

/**
 * 測試資料目錄（唯讀）/ Test Fixtures Directory (Read-only)
 *
 * 存放測試用的靜態資料檔案，測試過程中不應修改此目錄內容
 * Stores static test data files, contents should not be modified during tests
 */
export const __TEST_FIXTURES = join(__TEST_ROOT, 'fixtures');
