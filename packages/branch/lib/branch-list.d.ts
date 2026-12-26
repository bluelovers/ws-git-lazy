/**
 * 取得本地分支完整引用 (Ref) 清單
 *
 * @param REPO_PATH - 倉庫路徑
 * @returns 分支引用字串陣列；執行失敗或無任何分支時回傳空陣列
 */
export declare function localBranchList(REPO_PATH: string): string[];
export default localBranchList;
