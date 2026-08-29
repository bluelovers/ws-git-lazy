/**
 * 測試路徑定義
 * Test path definitions
 *
 * 定義測試環境中使用的專案路徑常數，
 * 避免在測試中使用相對路徑造成的混亂。
 *
 * Defines project path constants used in test environment,
 * avoiding confusion from relative paths in tests.
 */

import { join } from "path";

/**
 * 套件根目錄
 * Package root directory
 *
 * 指向 packages/util 目錄，作為所有測試路徑的基準點。
 * Points to packages/util directory, serving as base for all test paths.
 */
export const __ROOT = join(__dirname, '..');

/**
 * 作業系統判斷 — 是否為 Windows 平台
 * Operating system detection — whether running on Windows
 *
 * 用於處理跨平台路徑差異或平台特定測試邏輯。
 * Used to handle cross-platform path differences or platform-specific test logic.
 */
export const isWin = process.platform === "win32";

/**
 * 測試根目錄
 * Test root directory
 *
 * 指向 packages/util/test 目錄，包含所有測試相關資源。
 * Points to packages/util/test directory, containing all test-related resources.
 */
export const __TEST_ROOT = join(__ROOT, 'test');

/**
 * 測試資料夾目錄（唯讀）
 * Test fixtures directory (read-only)
 *
 * 存放靜態測試資料，如 JSON fixtures、模擬檔案等。
 * Stores static test data such as JSON fixtures, mock files, etc.
 */
export const __TEST_FIXTURES = join(__TEST_ROOT, 'fixtures');
