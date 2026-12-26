/** untracked 執行選項：git 可執行檔 (Executable) */
export interface IOptions {
    bin?: string;
}
/**
 * 取得未追蹤 (Untracked) 的檔案清單
 *
 * @param git_root - 倉庫路徑
 * @param options - git 可執行檔 (Executable) 選項
 * @returns 未追蹤檔案路徑陣列
 */
export declare function gitUntrackedFile(git_root: string, options?: IOptions): string[];
/**
 * 取得未追蹤 (Untracked) 檔案所屬的目錄清單
 *
 * @param git_root - 倉庫路徑
 * @param options - git 可執行檔 (Executable) 選項
 * @returns 去重並排序後的目錄路徑陣列
 */
export declare function gitUntrackedDir(git_root: string, options?: IOptions): string[];
export default gitUntrackedFile;
