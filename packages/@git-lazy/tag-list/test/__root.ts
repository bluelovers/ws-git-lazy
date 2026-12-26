/** 提供測試檔案共用的路徑常數 */
import { join } from "path";

/**
 * 套件根目錄路徑
 *
 * 用於測試中定位相對於套件根目錄的檔案
 */
export const __root = join(__dirname, '..');

/**
 * 作業系統判斷：是否為 Windows 平台
 *
 * 用於處理跨平台路徑差異或平台特定測試邏輯
 */
export const isWin = process.platform === "win32";
