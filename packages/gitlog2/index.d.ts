import { defaultOptions, EnumGitDateFormat, IOptions, IOptionsGitFlogs, IOptionsGitWithValue, IOptionsGitFlogsExtra, IParseCommit, IReturnCommits, IRuntime, IFieldsArray, defaultFields } from './lib/type';
import { IAsyncCallback } from './lib/util';
import Bluebird from 'bluebird';
export { EnumGitDateFormat, IReturnCommits, IParseCommit, IFieldsArray, defaultFields, defaultOptions };
export { IOptions, IOptionsGitFlogs, IOptionsGitWithValue, IOptionsGitFlogsExtra, IRuntime, };
/**
 * 執行 git log 並回傳解析後的 commit 列表
 *
 * 未提供 callback 時同步執行；提供 callback 時以 Promise 執行，
 * 結果會先行通知 callback 再續傳
 *
 * @param options - git log 選項
 * @param cb - 可選的非同步回呼 (Async Callback)，第三參數接收除錯用執行期變數 (Runtime)
 */
export declare function gitlog(options: IOptions): IParseCommit[];
export declare function gitlog(options: IOptions, cb?: null): IParseCommit[];
export declare function gitlog(options: IOptions, cb: IAsyncCallback): Bluebird<IParseCommit[]>;
export declare function gitlog(options: IOptions, cb?: IAsyncCallback): IParseCommit[] | Bluebird<IParseCommit[]>;
/**
     * 強制以同步 (Sync) 模式執行，直接回傳解析結果
     */
export declare function sync(options: IOptions): IParseCommit[];
export { sync as gitlogSync };
/**
 * callback 模式亦可 `await`；注意 callback 模式下回傳值不可更動
 */
export declare function asyncCallback(options: IOptions, cb: IAsyncCallback): Bluebird<IParseCommit[]>;
export { asyncCallback as gitlogAsyncCallback };
/**
 * 非同步 Promise 模式：以 Promise 回傳解析結果
 */
export declare function async(options: IOptions, cb?: IAsyncCallback): Bluebird<IParseCommit[]>;
export { async as gitlogAsync };
export default gitlog;
