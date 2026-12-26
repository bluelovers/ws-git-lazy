/**
 * 測試路徑定義模組
 *
 * 提供測試環境中使用的路徑常數，
 * 避免使用相對路徑造成的路徑層級混亂
 */

import { join } from "path";

/** 套件根目錄 */
export const __ROOT = join(__dirname, '..');

/** 作業系統判斷：是否為 Windows 平台 */
export const isWin = process.platform === "win32";

/** 測試根目錄 */
export const __TEST_ROOT = join(__ROOT, 'test');
/** 測試 fixtures 目錄（靜態測試資料） */
export const __TEST_FIXTURES = join(__TEST_ROOT, 'fixtures');
