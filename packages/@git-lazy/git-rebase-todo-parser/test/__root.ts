//@noUnusedParameters:false
/// <reference types="node" />
/// <reference types="jest" />

/**
 * 測試路徑定義 / Test Path Definitions
 *
 * 集中管理測試相關的路徑常數，避免在各測試檔案中重複計算相對路徑。
 * Centralized management of test-related path constants to avoid recalculating relative paths in each test file.
 */
import { join } from "path";

/** 套件根目錄 / Package root directory */
export const __ROOT = join(__dirname, '..');

/** 作業系統判斷：是否為 Windows / OS detection: whether running on Windows */
export const isWin = process.platform === "win32";

/** 測試根目錄 / Test root directory */
export const __TEST_ROOT = join(__ROOT, 'test');

/** 測試資料目錄（唯讀）/ Test fixtures directory (read-only) */
export const __TEST_FIXTURES = join(__TEST_ROOT, 'fixtures');
