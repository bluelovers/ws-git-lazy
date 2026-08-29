/**
 * @file 測試路徑定義
 * @file Test path definitions
 *
 * 集中管理測試相關的路徑常數，避免在各測試檔案中使用相對路徑
 * Centralizes test-related path constants to avoid using relative paths in each test file
 */

import { join } from "path";

/**
 * 套件根目錄
 * Package root directory
 *
 * 指向 packages/@git-lazy/clone 目錄
 * Points to packages/@git-lazy/clone directory
 */
export const __ROOT = join(__dirname, '..');

/**
 * 作業系統判斷 - 是否為 Windows 平台
 * Operating system detection - whether running on Windows platform
 *
 * 用於處理跨平台路徑差異或平台特定測試邏輯
 * Used for handling cross-platform path differences or platform-specific test logic
 */
export const isWin = process.platform === "win32";

/**
 * 測試根目錄
 * Test root directory
 *
 * 指向 packages/@git-lazy/clone/test 目錄
 * Points to packages/@git-lazy/clone/test directory
 */
export const __TEST_ROOT = join(__ROOT, 'test');

/**
 * 測試資料目錄（唯讀）
 * Test fixtures directory (read-only)
 *
 * 存放靜態測試資料的路徑
 * Path for storing static test data
 */
export const __TEST_FIXTURES = join(__TEST_ROOT, 'fixtures');
