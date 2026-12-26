/**
 * 取得目前分支名稱
 *
 * @param REPO_PATH - 倉庫路徑
 * @returns 分支簡名；執行失敗或名稱異常時回傳 undefined
 */
export declare function currentBranchName(REPO_PATH: string): string;
export default currentBranchName;
