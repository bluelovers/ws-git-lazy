/// <reference types="node" />

/**
 * 測試路徑定義 — 共享路徑常數
 *
 * 提供測試檔案中常用的路徑常數，避免在各測試檔案中重複計算相對路徑。
 *
 * @packageDocumentation
 */

import { join } from "path";

/**
 * 套件根目錄（packages/info）
 *
 * 基於此檔案位於 test/ 目錄下，向上層目錄計算得到套件根目錄。
 */
export const __ROOT = join(__dirname, '..');

/**
 * 作業系統判斷 — 是否為 Windows 平台
 *
 * 用於處理跨平台路徑差異或平台特定測試邏輯。
 */
export const isWin = process.platform === "win32";

/**
 * 測試根目錄（packages/info/test）
 *
 * 所有測試相關檔案（fixtures、temp 等）的基礎路徑。
 */
export const __TEST_ROOT = join(__ROOT, 'test');

/**
 * 測試資料目錄 (Fixtures，唯讀)
 *
 * 存放靜態測試資料，測試中僅讀取不修改。
 */
export const __TEST_FIXTURES = join(__TEST_ROOT, 'fixtures');
