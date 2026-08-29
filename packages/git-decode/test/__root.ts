/**
 * 測試路徑定義
 * Test path definitions
 *
 * 集中管理測試相關路徑，避免在各測試檔案中使用相對路徑
 * 造成維護困難。所有測試檔案應從本模組匯入路徑常數。
 *
 * Centralizes test-related path management to avoid maintenance
 * difficulties from using relative paths across test files.
 * All test files should import path constants from this module.
 */
import { join } from "path";

/** 套件根目錄 / Package root directory */
export const __ROOT = join(__dirname, '..');

/** 作業系統判斷：是否為 Windows 平台 / OS detection: whether running on Windows */
export const isWin = process.platform === "win32";

/** 測試根目錄 / Test root directory */
export const __TEST_ROOT = join(__ROOT, 'test');

/** 測試資料夾（靜態測試資料）/ Test fixtures directory (static test data) */
export const __TEST_FIXTURES = join(__TEST_ROOT, 'fixtures');
