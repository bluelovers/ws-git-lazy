/** diff 執行選項：輸出編碼與工作目錄 (cwd) */
export interface IOptions {
    encoding?: string;
    cwd?: string;
}
/** diff 預設選項：輸出編碼為 UTF-8 */
export declare const defaultOptions: IOptions;
/**
 * 單一檔案變更列 (Row)：status 為 git name-status 狀態碼，
 * path 為相對根目錄路徑，fullpath 為絕對路徑
 */
export interface IGitDiffFromRow {
    status: string;
    path: string;
    fullpath: string;
}
/**
 * 變更列 (Row) 陣列，附加本次比對的版本範圍 (Revision Range) 與路徑脈絡
 */
export type IGitDiffFrom = Array<IGitDiffFromRow> & {
    from: string;
    to: string;
    cwd: string;
    root: string;
    files: string[];
};
/**
 * 以 git diff-tree -r --no-commit-id --name-status --encoding=UTF-8 比對 from → to 的檔案變更
 *
 * @param from - 起始 revision，可為 hash 或與 to 合併傳入的範圍字串
 * @param to - 結束 revision，預設 HEAD；傳入物件時視為 options
 * @param options - 編碼與工作目錄 (cwd) 選項
 * @returns 附帶 from / to / cwd / root / files 脈絡的變更列 (Row) 陣列
 */
export declare function gitDiffFrom(from: string | number, options?: IOptions): IGitDiffFrom;
export declare function gitDiffFrom(from: string | number, to: string, options?: IOptions): IGitDiffFrom;
/** 過濾 argv 中的 null 與空字串，避免產生無效參數 */
export declare function filterArgv(argv: string[]): string[];
export default gitDiffFrom;
