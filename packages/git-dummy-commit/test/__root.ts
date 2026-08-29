import { join } from "path";

/**
 * 專案根目錄
 * Project root directory
 *
 * 相對於此檔案所在位置的上一層目錄
 * Parent directory relative to this file's location
 */
export const __ROOT = join(__dirname, '..');

/**
 * 作業系統判斷：是否為 Windows 平台
 * Operating system check: Whether running on Windows platform
 *
 * 用於處理跨平台路徑或命令差異
 * Used for handling cross-platform path or command differences
 */
export const isWin = process.platform === "win32";

/**
 * 測試根目錄
 * Test root directory
 */
export const __TEST_ROOT = join(__ROOT, 'test');

/**
 * 測試資料目錄（唯讀）
 * Test fixtures directory (read-only)
 */
export const __TEST_FIXTURES = join(__TEST_ROOT, 'fixtures');
