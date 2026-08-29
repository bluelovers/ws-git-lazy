/// <reference types="node" />

/// <reference types="node" />

import { join } from "path";

/** 套件根目錄路徑 / Package root directory path */
export const __ROOT = join(__dirname, '..');

/** 作業系統判斷：是否為 Windows / OS detection: whether Windows */
export const isWin = process.platform === "win32";

/** 測試根目錄 / Test root directory */
export const __TEST_ROOT = join(__ROOT, 'test');
/** 測試資料目錄（唯讀）/ Test fixtures directory (read-only) */
export const __TEST_FIXTURES = join(__TEST_ROOT, 'fixtures');
