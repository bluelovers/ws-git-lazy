/**
 * Git 標籤列表模組 - 型別定義
 * Git tag list module - Type definitions
 *
 * 提供模組的 TypeScript 型別宣告
 * Provides TypeScript type declarations for the module
 */
/// <reference types="bluebird" />
import { ISpawnGitAsyncOptions } from '@git-lazy/spawn';
import { ITSTypeAndStringLiteral } from 'ts-type/lib/helper/string';

/**
 * Git 標籤排序方式列舉
 * Git tag sort mode enumeration
 */
export declare const enum EnumSort
{
	/** 提交者日期 / Committer date */
	commiterdate = "committerdate",
	/** 標籤者日期（用於 annotated tags）/ Tagger date (for annotated tags) */
	taggerdate = "taggerdate",
	/** 建立者日期 / Creator date */
	creatordate = "creatordate",
	/** 引用名稱（按字母順序）/ Reference name (alphabetical order) */
	refname = "refname"
}

/**
 * Git 標籤列表選項介面
 * Git tag list options interface
 */
export interface IOptions
{
	/** 工作目錄路徑 / Working directory path */
	cwd?: string;
	/**
	 * 排序方式 / Sort mode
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
 * @param options - 標籤列表選項 / Tag list options
 * @returns Git 命令參數陣列 / Git command argument array
 */
export declare function buildCmd(options?: IOptions): string[];

/**
 * 非同步獲取 Git 標籤列表
 * Asynchronously retrieve Git tag list
 *
 * @param options - 標籤列表選項 / Tag list options
 * @param spawnOptions - 子進程選項 / Spawn process options
 * @returns Promise，解析後返回 [標籤名稱, 日期] 的陣列 / Promise resolving to array of [tag name, date]
 *
 * @see https://gist.github.com/rponte/fdc0724dd984088606b0
 */
export declare function gitTagList(options?: IOptions, spawnOptions?: ISpawnGitAsyncOptions): import("bluebird")<[string, Date][]>;

/**
 * 同步獲取 Git 標籤列表
 * Synchronously retrieve Git tag list
 *
 * @param options - 標籤列表選項 / Tag list options
 * @param spawnOptions - 子進程選項 / Spawn process options
 * @returns [標籤名稱, 日期] 的陣列 / Array of [tag name, date]
 */
export declare function gitTagListSync(options?: IOptions, spawnOptions?: ISpawnGitAsyncOptions): [string, Date][];

/**
 * 處理 Git 標籤命令的原始輸出結果
 * Process raw output from Git tag command
 *
 * @param list - 原始輸出字串陣列 / Raw output string array
 * @returns [標籤名稱, 日期] 的陣列，按日期降序排列 / Array of [tag name, date], sorted by date descending
 *
 * @internal 內部函式 / Internal function
 */
export declare function _handleResult(list: string[]): [string, Date][];

export default gitTagList;
