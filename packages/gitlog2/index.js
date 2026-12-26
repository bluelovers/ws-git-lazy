"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.defaultOptions = exports.defaultFields = exports.EnumGitDateFormat = void 0;
exports.gitlog = gitlog;
exports.sync = sync;
exports.gitlogSync = sync;
exports.asyncCallback = asyncCallback;
exports.gitlogAsyncCallback = asyncCallback;
exports.async = async;
exports.gitlogAsync = async;
const tslib_1 = require("tslib");
const type_1 = require("./lib/type");
Object.defineProperty(exports, "defaultOptions", { enumerable: true, get: function () { return type_1.defaultOptions; } });
Object.defineProperty(exports, "EnumGitDateFormat", { enumerable: true, get: function () { return type_1.EnumGitDateFormat; } });
Object.defineProperty(exports, "defaultFields", { enumerable: true, get: function () { return type_1.defaultFields; } });
const util_1 = require("./lib/util");
const bluebird_1 = tslib_1.__importDefault(require("bluebird"));
const spawn_1 = require("@git-lazy/spawn");
function gitlog(options, cb) {
    var _a;
    options = (0, util_1.handleOptions)(options);
    let cmdResult = (0, util_1.buildCommands)(options);
    if (!cb) {
        const child = (0, spawn_1.crossSpawnGitSync)(cmdResult.bin, cmdResult.commands, options.execOptions);
        /** 於執行 git 前呼叫 options 的 runtime hook，同步 (Sync) 模式亦可藉此取得除錯脈絡 */
        (_a = options.fnHandleRuntime) === null || _a === void 0 ? void 0 : _a.call(options, (0, util_1.createRuntime)(cmdResult, child));
        /** 未提供 callback：同步執行並直接回傳解析結果 */
        return (0, util_1.parseCommitsStdout)(options, child.stdout);
    }
    return (0, spawn_1.crossSpawnGitAsync)(cmdResult.bin, cmdResult.commands, options.execOptions)
        .then(function (child) {
        var _a;
        let { stdout, stderr, error } = child;
        const runtime = (0, util_1.createRuntime)(cmdResult, child);
        /** 於執行 git 前呼叫 options 的 runtime hook，同步 (Sync) 模式亦可藉此取得除錯脈絡 */
        (_a = options.fnHandleRuntime) === null || _a === void 0 ? void 0 : _a.call(options, runtime);
        let commits = (0, util_1.parseCommitsStdout)(options, stdout);
        let err = stderr && stderr.toString() || error || null;
        /**
         * 存在 stderr 或執行錯誤時 reject 原始錯誤；
         * callback 會收到掛有執行脈絡（bin / commands / child / commits）的錯誤物件、
         * 已解析結果與執行期變數 (Runtime)
         */
        if (err) {
            let e = (0, util_1.createError)(err, {
                ...cmdResult,
                child,
                commits,
            });
            return bluebird_1.default.reject(err)
                .tapCatch(function () {
                return cb(e, commits, runtime);
            });
        }
        else {
            /** 無錯誤時以解析結果 resolve，callback 於此先行收到通知並取得執行期變數 (Runtime) */
            return bluebird_1.default.resolve(commits)
                .tap(function () {
                return cb(null, commits, runtime);
            });
        }
    });
}
/**
     * 強制以同步 (Sync) 模式執行，直接回傳解析結果
     */
function sync(options) {
    return gitlog(options);
}
/**
 * callback 模式亦可 `await`；注意 callback 模式下回傳值不可更動
 */
function asyncCallback(options, cb) {
    if (typeof cb !== 'function') {
        throw new TypeError(`expected cb as function`);
    }
    // @ts-ignore
    return gitlog(options, cb);
}
/**
 * 空 callback：僅用於讓 gitlog 走入 Promise 分支
 */
function dummy() { }
/**
 * 非同步 Promise 模式：以 Promise 回傳解析結果
 */
function async(options, cb) {
    return gitlog(options, cb !== null && cb !== void 0 ? cb : dummy);
    /*
    return new Bluebird<IReturnCommits>(function (resolve, reject)
    {
        gitlog(options, function (error, commits)
        {
            if (error)
            {
                reject(error)
            }
            else
            {
                resolve(commits)
            }
        })
    });
    */
}
exports.default = gitlog;
//# sourceMappingURL=index.js.map