"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EnumSort = void 0;
exports.buildCmd = buildCmd;
exports.gitTagList = gitTagList;
exports.gitTagListSync = gitTagListSync;
exports._handleResult = _handleResult;
/**
 * Git 標籤列表模組
 * Git tag list module
 *
 * 用於從 Git 倉庫中獲取標籤列表，支援排序、過濾和同步/非同步操作
 * Used to retrieve tag lists from Git repositories, supporting sorting, filtering, and sync/async operations
 */
const spawn_1 = require("@git-lazy/spawn");
const util_1 = require("@git-lazy/spawn/lib/util");
const data_1 = require("@git-lazy/spawn/lib/data");
/**
 * Git 標籤排序方式列舉
 * Git tag sort mode enumeration
 *
 * 定義標籤的排序依據，對應 Git 的 --sort 參數
 * Defines the sort basis for tags, corresponding to Git's --sort parameter
 */
var EnumSort;
(function (EnumSort) {
    /** 提交者日期 / Committer date */
    EnumSort["commiterdate"] = "committerdate";
    /** 標籤者日期（用於 annotated tags）/ Tagger date (for annotated tags) */
    EnumSort["taggerdate"] = "taggerdate";
    /** 建立者日期（根據標籤類型自動選擇 committerdate 或 taggerdate）/ Creator date (auto-selects committerdate or taggerdate based on tag type) */
    EnumSort["creatordate"] = "creatordate";
    /** 引用名稱（按字母順序）/ Reference name (alphabetical order) */
    EnumSort["refname"] = "refname";
})(EnumSort || (exports.EnumSort = EnumSort = {}));
/**
 * 建立 Git 標籤查詢命令參數
 * Build Git tag query command arguments
 *
 * 根據選項組建 git tag 命令的參數陣列
 * Assembles the argument array for the git tag command based on options
 *
 * @param options - 標籤列表選項 / Tag list options
 * @returns Git 命令參數陣列 / Git command argument array
 *
 * @example
 * ```typescript
 * import { buildCmd, EnumSort } from '@git-lazy/tag-list';
 *
 * // 預設查詢（HEAD~20 以內的標籤）
 * const args = buildCmd();
 * // ['tag', '--format', ';%(...)', '--contains', 'HEAD~20', '--sort', 'taggerdate']
 *
 * // 查詢所有標籤並按建立日期排序
 * const allArgs = buildCmd({ target: null, sort: EnumSort.creatordate });
 *
 * // 查詢已合併到 main 分支的標籤
 * const mergedArgs = buildCmd({ merged: 'main' });
 * ```
 */
function buildCmd(options) {
    options !== null && options !== void 0 ? options : (options = {});
    const args = [
        'tag',
        /**
         * 不加上格式的話會變成依照 TAG 名稱來排序
         * Without this format option, tags will be sorted by name instead of date
         *
         * 格式說明：tagger日期\t\tcreator日期\t\t標籤名稱
         * Format: tagger_date\t\tcreator_date\t\ttag_name
         */
        '--format',
        `;%(${"taggerdate" /* EnumSort.taggerdate */}:iso-strict)%09%09%(${"creatordate" /* EnumSort.creatordate */}:iso-strict)%09%09%(${"refname" /* EnumSort.refname */}:strip=2)`,
    ];
    let target = options.target;
    /**
     * 若未指定 target，預設使用 HEAD~20
     * If target is not specified, default to HEAD~20
     *
     * 這是為了避免返回過多歷史標籤，通常只需要最近的標籤
     * This avoids returning too many historical tags; usually only recent tags are needed
     */
    if (typeof target === 'undefined') {
        target = 'HEAD~20';
    }
    /**
     * 當 target 為有效字串時，加入 --contains 參數
     * When target is a valid string, add --contains parameter
     *
     * 若 target 為 null，則不加入此參數以返回所有標籤
     * If target is null, skip this parameter to return all tags
     */
    if (target) {
        args.push('--contains');
        args.push(target);
    }
    /**
     * 若指定 merged 選項，加入 --merged 參數
     * If merged option is specified, add --merged parameter
     *
     * 用於過濾僅返回已合併到指定分支的標籤
     * Used to filter and return only tags merged into the specified branch
     */
    if (options.merged) {
        args.push('--merged');
        args.push(options.merged);
    }
    /**
     * 加入排序參數，預設使用 taggerdate
     * Add sort parameter, defaulting to taggerdate
     *
     * 使用 taggerdate 而非 refname 可確保標籤按時間而非字母順序排列
     * Using taggerdate instead of refname ensures tags are ordered by time rather than alphabetically
     */
    args.push('--sort');
    args.push(options.sort || "taggerdate" /* EnumSort.taggerdate */);
    return (0, util_1.filterCrossSpawnArgv)(args);
}
/**
 * 非同步獲取 Git 標籤列表
 * Asynchronously retrieve Git tag list
 *
 * 執行 git tag 命令並解析輸出結果，返回標籤名稱與日期的配對陣列
 * Executes the git tag command and parses the output, returning an array of tag name and date pairs
 *
 * @param options - 標籤列表選項 / Tag list options
 * @param spawnOptions - 子進程選項 / Spawn process options
 * @returns Promise，解析後返回 [標籤名稱, 日期] 的陣列 / Promise resolving to array of [tag name, date]
 *
 * @see https://gist.github.com/rponte/fdc0724dd984088606b0
 *
 * @example
 * ```typescript
 * import { gitTagList, EnumSort } from '@git-lazy/tag-list';
 *
 * // 獲取最近 20 個提交的標籤
 * const tags = await gitTagList();
 * // [['v1.0.0', Date], ['v1.0.1', Date], ...]
 *
 * // 獲取所有標籤並按建立日期排序
 * const allTags = await gitTagList({ target: null, sort: EnumSort.creatordate });
 *
 * // 指定工作目錄
 * const tagsInProject = await gitTagList({ cwd: '/path/to/repo' });
 *
 * // 獲取已合併到 main 分支的標籤
 * const mergedTags = await gitTagList({ merged: 'main' });
 * ```
 */
function gitTagList(options, spawnOptions) {
    var _a, _b;
    let cwd = (_b = (_a = options === null || options === void 0 ? void 0 : options.cwd) !== null && _a !== void 0 ? _a : spawnOptions === null || spawnOptions === void 0 ? void 0 : spawnOptions.cwd) !== null && _b !== void 0 ? _b : process.cwd();
    const args = buildCmd(options);
    return (0, spawn_1.crossSpawnGitAsync)("git", args, {
        ...spawnOptions,
        cwd,
    })
        .then(cp => {
        return (0, data_1.handleSpawnOutputArray)(cp.stdout.toString());
    })
        .then(_handleResult);
}
/**
 * 同步獲取 Git 標籤列表
 * Synchronously retrieve Git tag list
 *
 * 與 gitTagList 功能相同，但採用同步方式執行
 * Same functionality as gitTagList, but executed synchronously
 *
 * @param options - 標籤列表選項 / Tag list options
 * @param spawnOptions - 子進程選項 / Spawn process options
 * @returns [標籤名稱, 日期] 的陣列 / Array of [tag name, date]
 *
 * @example
 * ```typescript
 * import { gitTagListSync, EnumSort } from '@git-lazy/tag-list';
 *
 * // 同步獲取標籤列表
 * const tags = gitTagListSync();
 * // [['v1.0.0', Date], ['v1.0.1', Date], ...]
 *
 * // 獲取所有標籤
 * const allTags = gitTagListSync({ target: null });
 * ```
 */
function gitTagListSync(options, spawnOptions) {
    var _a, _b;
    let cwd = (_b = (_a = options === null || options === void 0 ? void 0 : options.cwd) !== null && _a !== void 0 ? _a : spawnOptions === null || spawnOptions === void 0 ? void 0 : spawnOptions.cwd) !== null && _b !== void 0 ? _b : process.cwd();
    const args = buildCmd(options);
    const cp = (0, spawn_1.crossSpawnGitSync)("git", args, {
        ...spawnOptions,
        cwd,
    });
    return _handleResult((0, data_1.handleSpawnOutputArray)(cp.stdout.toString()));
}
/**
 * 處理 Git 標籤命令的原始輸出結果
 * Process raw output from Git tag command
 *
 * 解析格式化的標籤輸出，提取標籤名稱和日期，並按日期降序排序
 * Parses formatted tag output, extracts tag names and dates, and sorts by date in descending order
 *
 * @param list - 原始輸出字串陣列 / Raw output string array
 * @returns [標籤名稱, 日期] 的陣列，按日期降序排列 / Array of [tag name, date], sorted by date descending
 *
 * @internal 內部函式，供 gitTagList 和 gitTagListSync 使用 / Internal function for use by gitTagList and gitTagListSync
 *
 * @example
 * ```typescript
 * import { _handleResult } from '@git-lazy/tag-list';
 *
 * // 解析原始輸出
 * const rawOutput = [
 *   ';2024-01-01T00:00:00+00:00\t\t2024-01-01T00:00:00+00:00\t\tv1.0.0',
 *   ';2024-01-15T00:00:00+00:00\t\t2024-01-15T00:00:00+00:00\t\tv1.1.0',
 * ];
 *
 * const result = _handleResult(rawOutput);
 * // [['v1.1.0', Date], ['v1.0.0', Date]] - 按日期降序
 * ```
 */
function _handleResult(list) {
    return list.map(v => {
        /**
         * 移除開頭的分號（格式標記），然後以雙製表符分割
         * Remove leading semicolon (format marker), then split by double tab
         *
         * 資料格式：;tagger日期\t\tcreator日期\t\t標籤名稱
         * Data format: ;tagger_date\t\tcreator_date\t\ttag_name
         */
        let data = v
            .replace(/^;/, '')
            .split('\t\t');
        /**
         * 嘗試使用第一個日期（taggerdate），若不存在則使用第二個（creatordate）
         * Try using the first date (taggerdate), fallback to second (creatordate) if not available
         *
         * annotated tag 會有 taggerdate，lightweight tag 則只有 creatordate
         * Annotated tags have taggerdate, lightweight tags only have creatordate
         */
        let date = new Date(data[0] || data[1]);
        return [data[2], date];
    })
        /**
         * 反轉陣列後再按日期降序排序
         * Reverse array then sort by date descending
         *
         * 使用 @ts-ignore 是因為 Date 物件相減在 TypeScript 中需要類型轉換
         * Using @ts-ignore because Date object subtraction requires type coercion in TypeScript
         */
        .reverse()
        // @ts-ignore
        .sort((a, b) => (b[1] - a[1]));
}
exports.default = gitTagList;
//# sourceMappingURL=index.js.map