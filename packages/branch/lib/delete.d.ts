/**
 * 刪除分支
 *
 * @param REPO_PATH - 倉庫路徑
 * @param name - 分支名稱
 * @param force - 為 true 時以 -D 強制刪除（含未合併提交）
 * @returns 刪除成功回傳 true
 */
export declare function deleteBranch(REPO_PATH: string, name: string, force?: boolean): boolean;
export default deleteBranch;
