/**
 * @git-lazy/spawn - 測試路徑定義模組
 * @git-lazy/spawn - Test path definitions module
 *
 * 定義測試環境中使用的所有路徑常數，避免使用相對路徑造成的混亂。
 * Defines all path constants used in test environment to avoid confusion from relative paths.
 *
 * Created by user on 2024/5/31.
 */

import { join } from "path";

/**
 * 套件根目錄
 * Package root directory
 *
 * 指向 packages/spawn 目錄，用於計算其他測試相關路徑。
 * Points to packages/spawn directory, used to calculate other test-related paths.
 */
export const __ROOT = join(__dirname, '..');

/**
 * 作業系統判斷：是否為 Windows 平台
 * Operating system detection: whether running on Windows platform
 *
 * 用於處理跨平台路徑差異或平台特定的測試邏輯。
 * Used for handling cross-platform path differences or platform-specific test logic.
 */
export const isWin = process.platform === "win32";

/**
 * 測試根目錄
 * Test root directory
 *
 * 指向 packages/spawn/test 目錄，所有測試相關檔案應放置於此。
 * Points to packages/spawn/test directory, all test-related files should be placed here.
 */
export const __TEST_ROOT = join(__ROOT, 'test');

/**
 * 測試資料目錄（唯讀）
 * Test fixtures directory (read-only)
 *
 * 用於存放靜態測試資料，測試過程中不應修改此目錄內容。
 * Used for storing static test data, contents should not be modified during testing.
 */
export const __TEST_FIXTURES = join(__TEST_ROOT, 'fixtures');
