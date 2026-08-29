//@noUnusedParameters:false
/// <reference types="node" />

import { join } from 'path';

/** 專案根目錄 / Project root directory */
export const __ROOT = join(__dirname, '..');

/** 作業系統判斷：是否為 Windows 平台 / Operating system check: Whether Windows platform */
export const isWin = process.platform === 'win32';

/** 測試根目錄 / Test root directory */
export const __TEST_ROOT = join(__ROOT, 'test');

/** 測試資料目錄（唯讀）/ Test fixtures directory (read-only) */
export const __TEST_FIXTURES = join(__TEST_ROOT, 'fixtures');
