import { defaultOptions, EnumGitDateFormat, EnumGitDateFormat as _EnumGitDateFormat, IOptions, IOptionsGitFlogs, IOptionsGitWithValue, IOptionsGitFlogsExtra, IParseCommit, IReturnCommits, IFieldsArray, defaultFields } from './lib/type';
import { IAsyncCallback } from './lib/util';
import Bluebird from 'bluebird';
export { EnumGitDateFormat, IReturnCommits, IParseCommit, IFieldsArray, defaultFields, defaultOptions };
export { IOptions, IOptionsGitFlogs, IOptionsGitWithValue, IOptionsGitFlogsExtra, };
/**
 * 執行 git log 並回傳解析後的 commit 列表
 *
 * 未提供 callback 時同步執行；提供 callback 時以 Promise 執行，
 * 結果會先行通知 callback 再續傳
 *
 * @param options - git log 選項
 * @param cb - 可選的非同步回呼 (Async Callback)
 */
export declare function gitlog(options: IOptions): IParseCommit[];
export declare function gitlog(options: IOptions, cb: IAsyncCallback): Bluebird<IParseCommit[]>;
export declare function gitlog(options: IOptions, cb?: IAsyncCallback): IParseCommit[] | Bluebird<IParseCommit[]>;
export declare namespace gitlog {
    export var gitlog: typeof import(".").gitlog;
    var _a: typeof import(".").gitlog;
    export { _a as default };
}
export declare namespace gitlog {
    /**
     * 強制以同步 (Sync) 模式執行，直接回傳解析結果
     */
    function sync(options: IOptions): IParseCommit[];
    /**
     * callback 模式亦可 `await`；注意 callback 模式下回傳值不可更動
     */
    function asyncCallback(options: IOptions, cb: IAsyncCallback): Bluebird<IParseCommit[]>;
    /**
     * 非同步 Promise 模式：以 Promise 回傳解析結果
     */
    function async(options: IOptions): Bluebird<IParseCommit[]>;
    const EnumGitDateFormat: typeof _EnumGitDateFormat;
}
export import sync = gitlog.sync;
export import asyncCallback = gitlog.asyncCallback;
export import async = gitlog.async;
export default gitlog;
