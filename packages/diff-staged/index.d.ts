/** diff 執行選項：git 可執行檔 (Executable) */
export interface IOptions {
    bin?: string;
}
/**
 * 取得已暫存 (Staged) 的檔案清單
 *
 * @param git_root - 倉庫路徑
 * @param options - git 可執行檔 (Executable) 選項
 * @returns 已暫存檔案路徑陣列
 */
export declare function gitDiffStaged(git_root: string, options?: IOptions): string[];
/**
 * 取得目錄層級的變更統計：併入已暫存 (Staged) 與未暫存的 dirstat 結果
 *
 * @param git_root - 倉庫路徑
 * @param options - git 可執行檔 (Executable) 選項
 * @returns 去除占比數字後的目錄清單
 */
export declare function gitDiffStagedDir(git_root: string, options?: IOptions): string[];
/**
 * 取得檔案層級的變更清單：併入已暫存 (Staged) 與未暫存的變更
 *
 * @param git_root - 倉庫路徑
 * @param options - git 可執行檔 (Executable) 選項
 * @returns 檔案路徑陣列
 */
export declare function gitDiffStagedFile(git_root: string, options?: IOptions): string[];
export default gitDiffStagedFile;
