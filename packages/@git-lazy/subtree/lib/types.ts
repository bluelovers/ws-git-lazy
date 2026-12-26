import { ITSRequireAtLeastOne, ITSRequiredWith } from 'ts-type';

/**
 * 核心選項介面 — subtree 操作的基本參數
 */
export interface IOptionsCore
{

	/** 子樹目錄路徑 */
	prefix: string,

	/** 工作目錄（可選，預設為當前目錄） */
	cwd?: string,
	/** 分支名稱（可選，預設為 'master'） */
	branch?: string,

	/** 是否合併提交記錄 */
	squash?: boolean,
}

/**
 * 核心選項處理者介面 — 允許自訂選項處理邏輯
 */
export interface IOptionsCoreWithHandlers<O extends IOptions = IOptionsCommon>
{
	/** 自訂處理函式集合 */
	handlers?: IOptionsCoreHandlers<O>,
}

/**
 * 核心選項處理者函式集合 — 定義可覆寫的處理鉤子
 *
 * 這些處理者允許在 subtree 操作的生命週期中注入自訂邏輯：
 * - handlePrefixPath: 處理 prefix 路徑解析
 * - assertValue: 驗證運行時選項
 * - handleValue: 轉換/預處理選項值
 */
export interface IOptionsCoreHandlers<O extends IOptions = IOptionsCommon>
{
	/**
	 * 處理 prefix 路徑
	 * @param options - prefix 處理選項
	 * @returns 處理後的 prefix 路徑結果
	 */
	handlePrefixPath?(options: IOptionsHandlePrefixPath): IReturnTypeHandlePrefixPath;

	/**
	 * 驗證運行時選項值
	 * @param optionsRuntime - 運行時選項物件
	 */
	assertValue?(optionsRuntime: IOptionsRuntime<O> | any): asserts optionsRuntime is IOptionsRuntime<O>;

	/**
	 * 處理/轉換選項值
	 * @param options - 原始選項
	 * @returns 處理後的選項
	 */
	handleValue?(options: O): O;
}

/**
 * 核心額外選項 — remote 和 name 的補充定義
 */
export interface IOptionsCorePlus
{
	/** 遠端倉庫名稱或 URL */
	remote?: string,
	/** 子樹名稱（可用於推導 remote） */
	name?: string,
}

/** 通用選項核心型別 — 必須至少提供 remote 或 name 其中之一 */
type IOptionsCommonCore = IOptionsCore & ITSRequireAtLeastOne<IOptionsCorePlus>

/**
 * 通用選項型別 — 用於 add/push/pull 操作
 *
 * 結合基本核心選項與處理者，並要求至少提供 remote 或 name
 */
export type IOptionsCommon = IOptionsCommonCore & IOptionsCoreWithHandlers;

/**
 * Split 核心選項 — 專用於 git subtree split 操作
 *
 * 繼承基本核心選項，但移除 handlers（透過 IOptionsSplit 重新加入），
 * 並添加 split 特有的 rejoin 和 ignoreJoins 選項
 */
interface IOptionsSplitCore extends Omit<IOptionsCore & IOptionsCorePlus, 'handlers'>
{
	/** 是否重新加入已分割的提交 */
	rejoin?: boolean,
	/** 是否忽略之前的 join 記錄 */
	ignoreJoins?: boolean,
}

/**
 * Split 選項型別 — 用於 git subtree split 操作
 *
 * 包含 split 特有的選項（rejoin、ignoreJoins）以及自訂處理者
 */
export interface IOptionsSplit extends IOptionsSplitCore, IOptionsCoreWithHandlers<IOptionsSplitCore>
{

}

/** 通用選項型別聯合 — 所有可用操作的選項 */
export type IOptions = IOptionsCommon | IOptionsSplit;

/**
 * 運行時選項型別 — 經 handleOptions 處理後的完整選項物件
 *
 * 包含解析後的 cwd、root、prefixPath 以及 remote 和 branch 的確定值
 */
export interface IOptionsRuntime<O extends IOptionsCore = IOptionsCommon> extends IReturnTypeHandlePrefixPath
{
	/** 原始選項物件 */
	options: O;

	/** 遠端倉庫名稱（已確定值） */
	remote: string;
	/** 分支名稱（已確定值） */
	branch: string;
}

/** Prefix 類型列舉 — 用於識別 prefix 路徑的格式 */
export enum EnumPrefixType
{
	/** 根路徑格式（如 'packages/foo'） */
	ROOT,
	/** 相對路徑格式（如 './foo' 或 '../foo'） */
	RELATIVE,
	/** 絕對路徑格式 */
	ABSOLUTE,
}

/** Subtree 命令列舉 — 定義所有支援的 git subtree 操作 */
export enum EnumSubtreeCmd
{
	/** 新增子樹 */
	add = 'add',
	/** 推送子樹變更到遠端 */
	push = 'push',
	/** 從遠端拉取子樹變更 */
	pull = 'pull',

	/** 分割子樹為獨立分支 */
	split = 'split',
}

/**
 * Prefix 路徑處理選項 — 用於 handlePrefixPath 函式的輸入
 */
export interface IOptionsHandlePrefixPath
{
	/** 原始 prefix 字串 */
	prefix: string,
	/** prefix 的類型（ROOT/RELATIVE/ABSOLUTE） */
	prefixType: EnumPrefixType,
	/** Git 倉庫根目錄 */
	root: string,
	/** 當前工作目錄 */
	cwd: string,
}

/**
 * Prefix 路徑處理回傳型別 — handlePrefixPath 的輸出結果
 *
 * 繼承 IOptionsHandlePrefixPath 並添加解析後的 prefixPath
 */
export interface IReturnTypeHandlePrefixPath extends IOptionsHandlePrefixPath
{
	/** 解析後的 prefix 路徑（相對於 root） */
	prefixPath: string,
}
