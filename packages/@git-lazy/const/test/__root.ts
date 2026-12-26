/// <reference types="node" />

import { join } from "path";

/**
 * 套件根目錄路徑
 *
 * 用於測試檔案中解析相對於套件根目錄的檔案路徑，
 * 避免使用相對路徑 ../ 造成的路徑地獄問題。
 */
export const __root = join(__dirname, '..');

/**
 * 作業系統平台判斷旗標
 *
 * 用於區分 Windows 與 Unix-like 系統的行為差異，
 * 例如路徑分隔符、換行符號、命令執行方式等。
 */
export const isWin = process.platform === "win32";
