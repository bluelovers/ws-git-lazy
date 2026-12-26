/**
 * 集中管理測試相關路徑，讓所有測試檔案統一自此匯入路徑常數，
 * 避免各自使用相對路徑引用而難以維護
 */
import { join } from "path";

/** 套件根目錄 */
export const __ROOT = join(__dirname, '..');

/** 作業系統判斷：是否為 Windows 平台 */
export const isWin = process.platform === "win32";

/** 測試根目錄 */
export const __TEST_ROOT = join(__ROOT, 'test');

/** 測試資料夾 (Fixtures，靜態測試資料) */
export const __TEST_FIXTURES = join(__TEST_ROOT, 'fixtures');
