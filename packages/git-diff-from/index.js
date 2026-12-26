"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.defaultOptions = void 0;
exports.gitDiffFrom = gitDiffFrom;
exports.filterArgv = filterArgv;
const git_rev_range_1 = require("git-rev-range");
const upath2_1 = require("upath2");
const crlf_normalize_1 = require("crlf-normalize");
const core_1 = require("git-root2/core");
const git_decode_1 = require("git-decode");
const spawn_1 = require("@git-lazy/spawn");
/** diff 預設選項：輸出編碼為 UTF-8 */
exports.defaultOptions = {
    encoding: 'UTF-8',
};
function gitDiffFrom(from = 'HEAD', to = 'HEAD', options = {}) {
    /** 第二參數傳入物件時視為 options，to 回退至預設 HEAD */
    if (typeof to === 'object' && to !== null) {
        [options, to] = [to, 'HEAD'];
    }
    options = Object.assign({}, exports.defaultOptions, options);
    let cwd = (0, git_rev_range_1.getCwd)(options.cwd);
    let root = (0, core_1.gitRoot)(cwd);
    /** 找不到 git 倉庫根目錄 (git root) 時立即失敗，避免後續在無效路徑下執行 git */
    if (!root) {
        throw new RangeError(`no exists git at ${cwd}`);
    }
    let opts2 = {
        cwd,
        realHash: true,
        gitlogOptions: {
            firstParent: true,
            displayFilesChangedDuringMerge: true,
        },
    };
    /** 解析 from / to 為實際比對用的 revision 值 */
    ({ from, to } = (0, git_rev_range_1.revisionRangeData)(from, to, opts2));
    let files = [];
    let list = [];
    /** 版本範圍起訖相同時無差異可比，略過 diff-tree 執行 */
    if (from != to) {
        let log = (0, spawn_1.crossSpawnGitSync)('git', filterArgv([
            ...'diff-tree -r --no-commit-id --name-status'.split(' '),
            `--encoding=${options.encoding}`,
            (0, git_rev_range_1.revisionRange)(from, to, opts2),
        ]), {
            //stdio: 'inherit',
            cwd,
            stripAnsi: true,
        });
        /** git 執行失敗時直接拋出 stderr 內容 */
        if (log.error || log.stderr.length) {
            throw new Error(log.stderr.toString());
        }
        list = (0, crlf_normalize_1.crlf)(log.stdout.toString())
            .split(crlf_normalize_1.LF)
            .reduce(function (a, line) {
            line = line.replace(/^\s+/g, '');
            if (line) {
                let [status, file] = line.split(/\t/);
                /**
                 * 路徑未以 UTF-8 回傳而是被轉義時，以 decode2 還原原始字串
                 */
                file = (0, git_decode_1.decode2)(file);
                /** 組出絕對路徑，再正規化為相對根目錄的路徑，同時提供兩種形式 */
                let fullpath = (0, upath2_1.join)(root, file);
                file = (0, upath2_1.relative)(root, fullpath);
                let row = {
                    status,
                    path: file,
                    fullpath,
                };
                files.push(file);
                a.push(row);
            }
            return a;
        }, []);
    }
    /** 正規化為絕對路徑，確保回傳脈絡可跨比對使用 */
    cwd = (0, upath2_1.resolve)(cwd);
    root = (0, upath2_1.resolve)(root);
    /** 變更列 (Row) 陣列附加比對脈絡後回傳 */
    return Object.assign(list, {
        from,
        to,
        cwd,
        root,
        files,
    });
}
/** 過濾 argv 中的 null 與空字串，避免產生無效參數 */
function filterArgv(argv) {
    return argv.filter(function (v) {
        return v !== null && v !== '';
    });
}
exports.default = gitDiffFrom;
//# sourceMappingURL=index.js.map