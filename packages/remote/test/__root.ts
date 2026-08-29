/**
 * 測試路徑定義模組
 * Test path definitions module
 *
 * 集中管理測試相關的路徑常數，避免使用相對路徑造成的維護問題
 * Centralized management of test-related path constants to avoid maintenance issues with relative paths
 *
 * @module test/__root
 */

import { join } from "path";

/**
 * 套件根目錄路徑
 * Package root directory path
 *
 * 指向 packages/remote/ 目錄，用於計算其他路徑的基準點
 * Points to packages/remote/ directory, used as base for calculating other paths
 */
export const __ROOT = join(__dirname, '..');

/**
 * 作業系統判斷：是否為 Windows 平台
 * Operating system detection: whether running on Windows platform
 *
 * 用於處理跨平台路徑差異或平台特定行為
 * Used for handling cross-platform path differences or platform-specific behaviors
 */
export const isWin = process.platform === "win32";

/**
 * 測試根目錄路徑
 * Test root directory path
 *
 * 指向 packages/remote/test/ 目錄
 * Points to packages/remote/test/ directory
 */
export const __TEST_ROOT = join(__ROOT, 'test');

/**
 * 測試資料夾路徑（唯讀）
 * Test fixtures directory path (read-only)
 *
 * 存放靜態測試資料，不應在測試中修改
 * Stores static test data, should not be modified during tests
 */
export const __TEST_FIXTURES = join(__TEST_ROOT, 'fixtures');
