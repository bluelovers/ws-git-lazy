//@noUnusedParameters:false
/// <reference types="node" />
/// <reference types="jest" />

/**
 * 測試路徑定義
 *
 * 集中管理測試相關的路徑常數，避免在各測試檔案中重複計算相對路徑。
 */
import { join } from "path";

/** 套件根目錄 */
export const __ROOT = join(__dirname, '..');

/** 作業系統判斷：是否為 Windows */
export const isWin = process.platform === "win32";

/** 測試根目錄 */
export const __TEST_ROOT = join(__ROOT, 'test');

/** 測試資料目錄 (Fixtures，唯讀) */
export const __TEST_FIXTURES = join(__TEST_ROOT, 'fixtures');
