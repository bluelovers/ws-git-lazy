/// <reference types="node" />

import { join } from "path";

/**
 * 套件根目錄路徑
 * Package root directory path
 *
 * 用於測試檔案中解析相對於套件根目錄的檔案路徑，
 * 避免使用相對路徑 ../ 造成的路徑地獄問題。
 * Used in test files to resolve file paths relative to the package root,
 * avoiding path hell issues caused by relative paths ../.
 */
export const __root = join(__dirname, '..');

/**
 * 作業系統平台判斷旗標
 * Operating system platform detection flag
 *
 * 用於區分 Windows 與 Unix-like 系統的行為差異，
 * 例如路徑分隔符、換行符號、命令執行方式等。
 * Used to distinguish behavioral differences between Windows and Unix-like systems,
 * such as path separators, line endings, command execution methods, etc.
 */
export const isWin = process.platform === "win32";
