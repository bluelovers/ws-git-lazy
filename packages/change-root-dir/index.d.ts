/**
 * Created by user on 2019/7/6.
 */
import { SpawnSyncOptions, SpawnSyncReturns } from '@git-lazy/util/spawn/git';
import { ITSRequiredWith } from 'ts-type';
/**
 * 變更 Git 儲存庫根目錄的選項介面
 * Options interface for changing Git repository root directory
 *
 * 此介面定義了 `gitChangeRootDir` 和 `_core` 函式所需的所有配置選項，
 * 包含工作目錄、目標路徑、Git 二進位檔位置及安全確認旗標。
 * This interface defines all configuration options required by `gitChangeRootDir` and `_core` functions,
 * including working directory, target path, Git binary location, and safety confirmation flags.
 */
export interface IOptions {
    /** 工作目錄，必須是 Git 儲存庫的根目錄 / Working directory, must be the root of a Git repository */
    cwd: string;
    /** 目標子目錄路徑，將成為新的儲存庫根目錄 / Target subdirectory path that will become the new repository root */
    targetPath: string;
    /** Git 二進位檔名稱或路徑，預設為 'git' / Git binary name or path, defaults to 'git' */
    bin?: string;
    /** 是否強制執行，傳入時會在 git filter-branch 加上 -f 旗標 / Whether to force execution, adds -f flag to git filter-branch when provided */
    force?: boolean;
    /** 安全確認旗標，必須為 true 才會執行變更操作 / Safety confirmation flag, must be true to execute the change operation */
    yesDoIt?: boolean;
    /** 子程序的標準 I/O 配置 / Standard I/O configuration for the child process */
    stdio?: SpawnSyncOptions["stdio"];
}
/**
 * 變更 Git 儲存庫的根目錄至指定子目錄
 * Change the root directory of a Git repository to a specified subdirectory
 *
 * 此函式使用 `git filter-branch --subdirectory-filter` 將指定的子目錄提升為儲存庫的新根目錄。
 * 這是一個不安全的操作，會重寫 Git 歷史記錄，因此必須明確設定 `yesDoIt: true` 並確保已備份資料。
 * This function uses `git filter-branch --subdirectory-filter` to promote a specified subdirectory
 * to become the new root directory of the repository. This is an unsafe operation that rewrites Git
 * history, so `yesDoIt: true` must be explicitly set and data backup must be ensured.
 *
 * 參考：https://stackoverflow.com/a/11764065/4563339
 * Reference: https://stackoverflow.com/a/11764065/4563339
 *
 * @param options - 變更根目錄的配置選項 / Configuration options for changing root directory
 * @returns git filter-branch 執行結果陣列，每個路徑層級對應一個結果 / Array of git filter-branch execution results, one per path level
 * @throws {RangeError} 當 cwd 不是 Git 根目錄時拋出 / Throws when cwd is not a Git root
 * @throws {Error} 當 yesDoIt 未設定為 true 時拋出 / Throws when yesDoIt is not set to true
 * @throws {RangeError} 當 targetPath 不符合預期條件時拋出 / Throws when targetPath does not meet expected conditions
 *
 * @example
 * ```typescript
 * import gitChangeRootDir from '@git-lazy/change-root-dir';
 *
 * // 將 packages/my-lib 子目錄提升為新的儲存庫根目錄
 * // Promote packages/my-lib subdirectory to become the new repository root
 * gitChangeRootDir({
 *   cwd: '/path/to/repo',
 *   targetPath: 'packages/my-lib',
 *   yesDoIt: true,  // 必須明確確認 / Must explicitly confirm
 *   force: true,    // 強制執行，覆蓋現有備份 / Force execution, overwrite existing backup
 * });
 * ```
 *
 * @example
 * ```typescript
 * // 錯誤示範：未設定 yesDoIt 會拋出錯誤
 * // Error example: Not setting yesDoIt will throw an error
 * gitChangeRootDir({
 *   cwd: '/path/to/repo',
 *   targetPath: 'packages/my-lib',
 *   // yesDoIt: true,  // 缺少此選項會拋出 Error: options.yesDoIt must be true
 * });
 * ```
 */
export declare function gitChangeRootDir(options: IOptions): SpawnSyncReturns<string | Buffer<ArrayBufferLike>>[];
/**
 * 核心函式：執行單層 git filter-branch --subdirectory-filter
 * Core function: Execute a single level of git filter-branch --subdirectory-filter
 *
 * 此為內部函式，負責實際執行 git filter-branch 命令來重寫儲存庫歷史。
 * 它會將指定子目錄的內容提升為儲存庫的根目錄，同時保留所有提交歷史。
 * This is an internal function responsible for actually executing the git filter-branch command
 * to rewrite repository history. It promotes the contents of a specified subdirectory to become
 * the repository root while preserving all commit history.
 *
 * @param options - 核心執行選項，所有欄位皆為必填 / Core execution options, all fields are required
 * @returns git filter-branch 的子程序執行結果 / Child process execution result of git filter-branch
 * @throws {RangeError} 當 targetPath 為空字串或非字串時拋出 / Throws when targetPath is empty string or not a string
 * @throws {Error} 當 git filter-branch 無法建立新備份時拋出 / Throws when git filter-branch cannot create a new backup
 * @throws {Error} 當子程序執行發生錯誤時拋出 / Throws when child process execution encounters an error
 *
 * @example
 * ```typescript
 * import { _core } from '@git-lazy/change-root-dir';
 *
 * // 執行單一層級的子目錄過濾
 * // Execute a single level subdirectory filter
 * _core({
 *   cwd: '/path/to/repo',
 *   targetPath: 'my-lib',
 *   bin: 'git',
 *   force: true,
 *   stdio: 'inherit',
 * });
 * ```
 */
export declare function _core(options: ITSRequiredWith<IOptions, 'targetPath' | 'cwd' | 'force' | 'stdio' | 'bin'>): SpawnSyncReturns<string | Buffer<ArrayBufferLike>>;
export default gitChangeRootDir;
