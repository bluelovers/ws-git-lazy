/**
 * 測試路徑定義
 * Test Path Definitions
 *
 * 集中管理 gitlog2 測試相關的路徑常數，
 * 避免使用相對路徑造成的維護困難
 * Centralized management of gitlog2 test-related path constants,
 * avoiding maintenance difficulties caused by relative paths.
 */
import { join } from "path";

/** 套件根目錄 / Package root directory */
export const __ROOT = join(__dirname, '..');

/** 作業系統判斷：是否為 Windows / OS check: whether Windows */
export const isWin = process.platform === "win32";

/** 測試根目錄 / Test root directory */
export const __TEST_ROOT = join(__ROOT, 'test');

/** 測試資料目錄（唯讀）/ Test fixtures directory (read-only) */
export const __TEST_FIXTURES = join(__TEST_ROOT, 'fixtures');
