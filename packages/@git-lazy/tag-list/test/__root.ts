/**
 * 測試路徑定義
 * Test path definitions
 *
 * 提供測試檔案共用的路徑常數
 * Provides shared path constants for test files
 */
import { join } from "path";

/**
 * 套件根目錄路徑
 * Package root directory path
 *
 * 用於測試中定位相對於套件根目錄的檔案
 * Used to locate files relative to package root in tests
 */
export const __root = join(__dirname, '..');

/**
 * 作業系統判斷 - 是否為 Windows 平台
 * Operating system detection - whether running on Windows
 *
 * 用於處理跨平台路徑差異或平台特定測試邏輯
 * Used to handle cross-platform path differences or platform-specific test logic
 */
export const isWin = process.platform === "win32";
