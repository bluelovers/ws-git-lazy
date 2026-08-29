/**
 * 測試路徑定義
 * Test path definitions
 *
 * 集中管理測試相關的專案路徑常數，
 * 避免在各測試檔案中使用相對路徑造成的維護問題。
 *
 * Centralizes test-related project path constants,
 * avoiding maintenance issues caused by relative paths in test files.
 */

import { join } from "path";

/** 套件根目錄 / Package root directory */
export const __ROOT = join(__dirname, '..');

/** 作業系統判斷：是否為 Windows / OS detection: whether Windows */
export const isWin = process.platform === "win32";

/** 測試根目錄 / Test root directory */
export const __TEST_ROOT = join(__ROOT, 'test');

/** 測試資料目錄（唯讀）/ Test fixtures directory (read-only) */
export const __TEST_FIXTURES = join(__TEST_ROOT, 'fixtures');
