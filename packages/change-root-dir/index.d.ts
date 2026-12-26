import { SpawnSyncOptions, SpawnSyncReturns } from '@git-lazy/util/spawn/git';
import { ITSRequiredWith } from 'ts-type';
/** gitChangeRootDir 執行選項 */
export interface IOptions {
    /** 必須為 git 倉庫根目錄 */
    cwd: string;
    /** 目標子路徑，過濾後將成為新的根目錄 (Root Directory) */
    targetPath: string;
    bin?: string;
    /** 對應 filter-branch 的 -f，允許覆寫既有的備份 (Backup) */
    force?: boolean;
    /** 破壞性操作的明確確認：未設定為 true 時拒絕執行 */
    yesDoIt?: boolean;
    stdio?: SpawnSyncOptions["stdio"];
}
/**
 * 以 git filter-branch --subdirectory-filter 將 targetPath 過濾為新的根目錄 (Root Directory)，
 * 依路徑段逐層重寫歷史
 *
 * 執行前強制驗證 cwd 為 git 根目錄，且需 yesDoIt 明確確認
 *
 * @see https://stackoverflow.com/a/11764065/4563339
 */
export declare function gitChangeRootDir(options: IOptions): SpawnSyncReturns<string | Buffer<ArrayBufferLike>>[];
/**
 * 以 git filter-branch --subdirectory-filter 將指定層級過濾為根目錄
 *
 * @param options - 已補齊必要值的執行選項
 * @throws Error 無法建立備份 (Backup) 或 filter-branch 執行失敗
 */
export declare function _core(options: ITSRequiredWith<IOptions, 'targetPath' | 'cwd' | 'force' | 'stdio' | 'bin'>): SpawnSyncReturns<string | Buffer<ArrayBufferLike>>;
export default gitChangeRootDir;
