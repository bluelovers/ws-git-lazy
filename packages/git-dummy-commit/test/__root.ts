import { join } from "path";

/** 專案根目錄：本檔案所在目錄的上一層 */
export const __ROOT = join(__dirname, '..');

/** 作業系統判斷：是否為 Windows 平台，用於處理跨平台路徑或命令差異 */
export const isWin = process.platform === "win32";

/** 測試根目錄 */
export const __TEST_ROOT = join(__ROOT, 'test');

/** 測試資料目錄 (Fixtures，唯讀) */
export const __TEST_FIXTURES = join(__TEST_ROOT, 'fixtures');
