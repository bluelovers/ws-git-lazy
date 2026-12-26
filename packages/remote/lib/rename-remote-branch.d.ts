/**
 * 重新命名遠端分支：推送新名稱後刪除遠端舊名稱
 *
 * @param remote - 遠端名稱
 * @param old_name - 舊分支名稱
 * @param new_name - 新分支名稱
 * @param options - 工作目錄 (cwd) 選項
 * @returns 成功回傳 true；參數無效或執行失敗回傳 undefined
 */
export declare function renameRemoteBranch(remote: string, old_name: string, new_name: string, options?: renameRemoteBranch.IOptions): boolean;
export declare namespace renameRemoteBranch {
    interface IOptions {
        /**
         * 執行 git 操作的工作目錄，未提供時取 process.cwd() 並以 realpathSync 正規化
         */
        cwd?: string;
    }
}
export default renameRemoteBranch;
