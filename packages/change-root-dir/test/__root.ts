/**
 * 測試路徑定義模組
 *
 * 集中管理測試相關的路徑常數，避免使用相對路徑造成的維護困難。
 * 所有路徑皆基於 `__dirname` 計算，確保跨平台相容性。
 *
 * @example
 * ```typescript
 * import { __ROOT, __TEST_ROOT, __TEST_FIXTURES } from './test/__root';
 *
 * // 取得套件根目錄
 * console.log(__ROOT); // '/path/to/packages/change-root-dir'
 *
 * // 取得測試根目錄
 * console.log(__TEST_ROOT); // '/path/to/packages/change-root-dir/test'
 *
 * // 取得 fixtures 目錄（唯讀）
 * console.log(__TEST_FIXTURES); // '/path/to/packages/change-root-dir/test/fixtures'
 * ```
 */

import { join } from "path";

/** 套件根目錄 */
export const __ROOT = join(__dirname, '..');

/** 作業系統判斷：是否為 Windows 平台 */
export const isWin = process.platform === "win32";

/** 測試根目錄 */
export const __TEST_ROOT = join(__ROOT, 'test');

/** 測試資料目錄 (Fixtures，唯讀) */
export const __TEST_FIXTURES = join(__TEST_ROOT, 'fixtures');
