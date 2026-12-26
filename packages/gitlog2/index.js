"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.async = exports.asyncCallback = exports.sync = exports.defaultOptions = exports.defaultFields = exports.EnumGitDateFormat = void 0;
exports.gitlog = gitlog;
const tslib_1 = require("tslib");
const type_1 = require("./lib/type");
Object.defineProperty(exports, "defaultOptions", { enumerable: true, get: function () { return type_1.defaultOptions; } });
Object.defineProperty(exports, "EnumGitDateFormat", { enumerable: true, get: function () { return type_1.EnumGitDateFormat; } });
Object.defineProperty(exports, "defaultFields", { enumerable: true, get: function () { return type_1.defaultFields; } });
const util_1 = require("./lib/util");
const bluebird_1 = tslib_1.__importDefault(require("bluebird"));
const spawn_1 = require("@git-lazy/spawn");
function gitlog(options, cb) {
    options = (0, util_1.handleOptions)(options);
    let { bin, commands } = (0, util_1.buildCommands)(options);
    if (!cb) {
        /** 未提供 callback：同步執行並直接回傳解析結果 */
        return (0, util_1.parseCommitsStdout)(options, (0, spawn_1.crossSpawnGitSync)(bin, commands, options.execOptions).stdout);
    }
    return (0, spawn_1.crossSpawnGitAsync)(bin, commands, options.execOptions)
        .then(function (child) {
        let { stdout, stderr, error } = child;
        let commits = (0, util_1.parseCommitsStdout)(options, stdout);
        let err = stderr && stderr.toString() || error || null;
        /**
         * 存在 stderr 或執行錯誤時 reject 原始錯誤；
         * callback 會收到掛有執行脈絡（bin / commands / child / commits）的錯誤物件與已解析結果
         */
        if (err) {
            let e = (0, util_1.createError)(err, {
                bin,
                commands,
                child,
                commits,
            });
            return bluebird_1.default.reject(err)
                .tapCatch(function () {
                return cb(e, commits);
            });
        }
        else {
            /** 無錯誤時以解析結果 resolve，callback 於此先行收到通知 */
            return bluebird_1.default.resolve(commits)
                .tap(function () {
                return cb(null, commits);
            });
        }
    });
}
(function (gitlog) {
    /**
     * 強制以同步 (Sync) 模式執行，直接回傳解析結果
     */
    function sync(options) {
        return gitlog(options);
    }
    gitlog.sync = sync;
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
    gitlog.asyncCallback = asyncCallback;
    /**
     * 非同步 Promise 模式：以 Promise 回傳解析結果
     */
    function async(options) {
        return gitlog(options, dummy);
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
    gitlog.async = async;
    /**
     * 空 callback：僅用於讓 gitlog 走入 Promise 分支
     */
    function dummy() { }
    gitlog.EnumGitDateFormat = type_1.EnumGitDateFormat;
})(gitlog || (exports.gitlog = gitlog = {}));
exports.sync = gitlog.sync;
exports.asyncCallback = gitlog.asyncCallback;
exports.async = gitlog.async;
gitlog.gitlog = gitlog;
gitlog.default = gitlog;
exports.default = gitlog;
//# sourceMappingURL=index.js.map