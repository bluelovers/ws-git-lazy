/**
 * 測試路徑定義
 * Test path definitions
 *
 * 集中管理測試相關路徑，避免使用相對路徑造成的維護問題
 * Centralizes test-related paths to avoid maintenance issues caused by relative paths
 *
 * @packageDocumentation
 */

import { join } from "path";

/**
 * 套件根目錄
 * Package root directory
 *
 * 指向 packages/@git-lazy/tag 目錄，用於計算其他路徑的基準點
 * Points to the packages/@git-lazy/tag directory, used as the base for calculating other paths
 */
export const __ROOT = join(__dirname, '..');

/**
 * 作業系統判斷：是否為 Windows 平台
 * Operating system detection: Whether running on Windows platform
 *
 * 用於處理跨平台路徑差異或平台特定行為
 * Used to handle cross-platform path differences or platform-specific behaviors
 */
export const isWin = process.platform === "win32";

/**
 * 測試根目錄
 * Test root directory
 *
 * 所有測試相關檔案的基礎路徑
 * Base path for all test-related files
 */
export const __TEST_ROOT = join(__ROOT, 'test');

/**
 * 測試資料目錄（唯讀）
 * Test fixtures directory (read-only)
 *
 * 存放靜態測試資料，不應在測試中修改此目錄內容
 * Stores static test data. Contents should not be modified during tests
 */
export const __TEST_FIXTURES = join(__TEST_ROOT, 'fixtures');
