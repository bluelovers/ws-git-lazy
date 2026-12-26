import debug0 from 'debug';
import { EnumPrettyFormatFlags, ICommands, IFieldsArray, IOptions, IOptionsGitFlogs, IParseCommit, IReturnCommits, IRuntime, IBuildCommands } from './type';
import { SpawnSyncReturns } from 'cross-spawn-extra';
export declare const debug: debug0.Debugger;
/**
 * 驗證 repo 路徑存在，並補齊選項與 execOptions 的預設值
 *
 * @param options - 使用者傳入的選項
 * @returns 經合併預設值後的選項
 * @throws Error repo 未提供或路徑不存在
 */
export declare function handleOptions(options: IOptions): IOptions;
/**
 * 組裝 git log 指令：依序加入數量限制、布林旗標、自訂欄位格式、branch 與檔案路徑
 *
 * @param options - 已由 handleOptions 補齊預設值的選項
 * @returns git 執行檔與指令參數陣列
 * @throws TypeError 檔案清單為空，或非單一檔案時啟用 follow
 */
export declare function buildCommands(options: IOptions): IBuildCommands;
/**
 * 建立除錯用執行期變數 (Runtime) 物件，統一收納本次執行 git 的指令脈絡
 *
 * @param bin - 執行 git 的可執行檔 (Executable)
 * @param commands - 傳入 git 的參數陣列
 * @returns 含 bin、commands 與最終完整指令的執行期變數
 */
export declare function createRuntime<CP = unknown>(cmdResult: IBuildCommands, child: CP): IRuntime<CP>;
export declare function addPrettyFormat(commands: ICommands, options: IOptions, flagName?: EnumPrettyFormatFlags): ICommands;
/**
 * 還原 git 輸出路徑中的引號與轉義字元，非轉義路徑原樣回傳
 */
export declare function decode(file: string): string;
/**
 * 駝峰命名 (CamelCase) 轉為以 - 分隔的 kebab-case
 */
export declare function decamelize(key: string): string;
/**
 * 選項名轉為 --kebab-case 形式的指令旗標
 */
export declare function toFlag(key: string): string;
/**
 * 將已啟用的布林選項轉為對應旗標 (Boolean Flag) 並加入指令
 */
export declare function addFlagsBool(commands: ICommands, options: IOptions, flagNames: (keyof IOptionsGitFlogs)[]): ICommands;
/**
 * 將帶值的可選參數 (Value Option) 以 --key=value 形式加入指令
 */
export declare function addOptional(commands: ICommands, options: IOptions): ICommands;
/**
 * 依欄位索引解析單一欄位值：tags 拆為陣列、時間轉為整數，其餘維持字串
 */
export declare function parseCommitFields(parsed: IParseCommit, commitField: string, index: number, fields: IFieldsArray): IParseCommit;
/**
 * 將 git log 輸出的原始區塊解析為結構化 commit 物件列表
 */
export declare function parseCommits(commits: string[], options: IOptions): IReturnCommits;
/**
 * 將 spawn 的 stdout 解碼為字串後，切分並解析為 commit 列表
 */
export declare function parseCommitsStdout(options: IOptions, stdout: SpawnSyncReturns["output"] | Buffer): IReturnCommits;
/**
 * 非同步回呼 (Async Callback) 簽名：失敗分支回傳 error，成功分支 error 型別為 never；
 * 第三參數為除錯用執行期變數 (Runtime)，可取得最終用於執行 git 的指令
 */
export interface IAsyncCallback<E = ReturnType<typeof createError>> {
    (error: E, commits: IReturnCommits, runtime: IRuntime): void;
    (error: never, commits: IReturnCommits, runtime: IRuntime): void;
}
/**
 * 建立錯誤物件並將附加資料掛上 error.data，供呼叫端取得執行脈絡
 */
export declare function createError<D extends any, E extends Error>(message?: any, data?: D, err?: {
    new (): E;
    new (...argv: any[]): E;
}): E & {
    data: D;
};
