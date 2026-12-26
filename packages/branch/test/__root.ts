/**
 * 測試路徑定義
 *
 * 集中管理測試相關路徑，避免使用相對路徑造成的維護問題。
 *
 * @packageDocumentation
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
