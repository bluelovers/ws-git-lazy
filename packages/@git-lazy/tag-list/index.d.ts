/**
 * Git 標籤列表模組
 * Git tag list module
 *
 * 用於從 Git 倉庫中獲取標籤列表，支援排序、過濾和同步/非同步操作
 * Used to retrieve tag lists from Git repositories, supporting sorting, filtering, and sync/async operations
 */
import { ISpawnGitAsyncOptions } from '@git-lazy/spawn';
import { ITSTypeAndStringLiteral } from 'ts-type/lib/helper/string';
/**
 * Git 標籤排序方式列舉
 * Git tag sort mode enumeration
 *
 * 定義標籤的排序依據，對應 Git 的 --sort 參數
 * Defines the sort basis for tags, corresponding to Git's --sort parameter
 */
export declare const enum EnumSort {
    /** 提交者日期 / Committer date */
    commiterdate = "committerdate",
    /** 標籤者日期（用於 annotated tags）/ Tagger date (for annotated tags) */
    taggerdate = "taggerdate",
    /** 建立者日期（根據標籤類型自動選擇 committerdate 或 taggerdate）/ Creator date (auto-selects committerdate or taggerdate based on tag type) */
    creatordate = "creatordate",
    /** 引用名稱（按字母順序）/ Reference name (alphabetical order) */
    refname = "refname"
}
/**
 * Git 標籤列表選項介面
 * Git tag list options interface
 */
export interface IOptions {
    /** 工作目錄路徑 / Working directory path */
    cwd?: string;
    /**
     * 排序方式
     * Sort mode
     *
     * 可使用 EnumSort 列舉值或自訂字串
     * Can use EnumSort enum values or custom string
     */
    sort?: string | ITSTypeAndStringLiteral<EnumSort>;
    /**
     * 目標參考點，用於過濾包含此提交的標籤
     * Target reference point, used to filter tags containing this commit
     *
     * 設定為 `null` 時將返回所有標籤
     * When set to `null`, will return all tags
     *
     * @default 'HEAD~20'
     */
    target?: string | 'master' | 'main' | 'HEAD' | 'HEAD~20' | null;
    /**
     * 已合併到指定分支的標籤過濾
     * Filter tags merged into specified branch
     *
     * 僅返回已合併到指定參考點的標籤
     * Only returns tags merged into the specified reference point
     */
    merged?: string | 'master' | 'main' | 'HEAD';
}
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
export declare function buildCmd(options?: IOptions): string[];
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
export declare function gitTagList(options?: IOptions, spawnOptions?: ISpawnGitAsyncOptions): import("bluebird")<[string, Date][]>;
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
export declare function gitTagListSync(options?: IOptions, spawnOptions?: ISpawnGitAsyncOptions): [string, Date][];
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
export declare function _handleResult(list: string[]): [string, Date][];
export default gitTagList;
