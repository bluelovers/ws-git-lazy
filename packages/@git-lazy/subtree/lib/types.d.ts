/**
 * Created by user on 2020/6/5.
 */
import { ITSRequireAtLeastOne } from 'ts-type';
/**
 * 核心選項介面 — subtree 操作的基本參數
 * Core options interface — base parameters for subtree operations
 *
 * @property prefix - 子樹目錄路徑 / Subtree directory path
 * @property cwd - 工作目錄（可選，預設為當前目錄）/ Working directory (optional, defaults to current directory)
 * @property branch - 分支名稱（可選，預設為 'master'）/ Branch name (optional, defaults to 'master')
 * @property squash - 是否合併提交記錄 / Whether to squash commit history
 */
export interface IOptionsCore {
    /** 子樹目錄路徑 / Subtree directory path */
    prefix: string;
    /** 工作目錄（可選，預設為當前目錄）/ Working directory (optional, defaults to current directory) */
    cwd?: string;
    /** 分支名稱（可選，預設為 'master'）/ Branch name (optional, defaults to 'master') */
    branch?: string;
    /** 是否合併提交記錄 / Whether to squash commit history */
    squash?: boolean;
}
/**
 * 核心選項處理者介面 — 允許自訂選項處理邏輯
 * Core options with handlers interface — allows customizing options processing logic
 *
 * @property handlers - 自訂處理函式集合 / Custom handler function collection
 */
export interface IOptionsCoreWithHandlers<O extends IOptions = IOptionsCommon> {
    /** 自訂處理函式集合 / Custom handler function collection */
    handlers?: IOptionsCoreHandlers<O>;
}
/**
 * 核心選項處理者函式集合 — 定義可覆寫的處理鉤子
 * Core options handler functions collection — defines overridable processing hooks
 *
 * 這些處理者允許在 subtree 操作的生命週期中注入自訂邏輯：
 * - handlePrefixPath: 處理 prefix 路徑解析
 * - assertValue: 驗證運行時選項
 * - handleValue: 轉換/預處理選項值
 *
 * These handlers allow injecting custom logic during the subtree operation lifecycle:
 * - handlePrefixPath: Process prefix path resolution
 * - assertValue: Validate runtime options
 * - handleValue: Transform/preprocess option values
 */
export interface IOptionsCoreHandlers<O extends IOptions = IOptionsCommon> {
    /**
     * 處理 prefix 路徑
     * Process prefix path
     * @param options - prefix 處理選項 / Prefix processing options
     * @returns 處理後的 prefix 路徑結果 / Processed prefix path result
     */
    handlePrefixPath?(options: IOptionsHandlePrefixPath): IReturnTypeHandlePrefixPath;
    /**
     * 驗證運行時選項值
     * Validate runtime option values
     * @param optionsRuntime - 運行時選項物件 / Runtime options object
     */
    assertValue?(optionsRuntime: IOptionsRuntime<O> | any): asserts optionsRuntime is IOptionsRuntime<O>;
    /**
     * 處理/轉換選項值
     * Process/transform option values
     * @param options - 原始選項 / Raw options
     * @returns 處理後的選項 / Processed options
     */
    handleValue?(options: O): O;
}
/**
 * 核心額外選項 — remote 和 name 的補充定義
 * Core plus options — supplementary definitions for remote and name
 *
 * @property remote - 遠端倉庫名稱或 URL / Remote repository name or URL
 * @property name - 子樹名稱（可用於推導 remote）/ Subtree name (can be used to derive remote)
 */
export interface IOptionsCorePlus {
    /** 遠端倉庫名稱或 URL / Remote repository name or URL */
    remote?: string;
    /** 子樹名稱（可用於推導 remote）/ Subtree name (can be used to derive remote) */
    name?: string;
}
/**
 * 通用選項核心型別 — 必須至少提供 remote 或 name 其中之一
 * Common options core type — must provide at least one of remote or name
 */
type IOptionsCommonCore = IOptionsCore & ITSRequireAtLeastOne<IOptionsCorePlus>;
/**
 * 通用選項型別 — 用於 add/push/pull 操作
 * Common options type — used for add/push/pull operations
 *
 * 結合基本核心選項與處理者，並要求至少提供 remote 或 name
 * Combines basic core options with handlers, requiring at least remote or name
 */
export type IOptionsCommon = IOptionsCommonCore & IOptionsCoreWithHandlers;
/**
 * Split 核心選項 — 專用於 git subtree split 操作
 * Split core options — specifically for git subtree split operations
 *
 * 繼承基本核心選項，但移除 handlers（透過 IOptionsSplit 重新加入），
 * 並添加 split 特有的 rejoin 和 ignoreJoins 選項
 *
 * Inherits basic core options but removes handlers (re-added via IOptionsSplit),
 * and adds split-specific rejoin and ignoreJoins options
 */
interface IOptionsSplitCore extends Omit<IOptionsCore & IOptionsCorePlus, 'handlers'> {
    /** 是否重新加入已分割的提交 / Whether to rejoin split commits */
    rejoin?: boolean;
    /** 是否忽略之前的 join 記錄 / Whether to ignore previous join records */
    ignoreJoins?: boolean;
}
/**
 * Split 選項型別 — 用於 git subtree split 操作
 * Split options type — used for git subtree split operations
 *
 * 包含 split 特有的選項（rejoin、ignoreJoins）以及自訂處理者
 * Includes split-specific options (rejoin, ignoreJoins) and custom handlers
 */
export interface IOptionsSplit extends IOptionsSplitCore, IOptionsCoreWithHandlers<IOptionsSplitCore> {
}
/**
 * 通用選項型別聯合 — 所有可用操作的選項
 * Union options type — options for all available operations
 */
export type IOptions = IOptionsCommon | IOptionsSplit;
/**
 * 運行時選項型別 — 經 handleOptions 處理後的完整選項物件
 * Runtime options type — complete options object after handleOptions processing
 *
 * 包含解析後的 cwd、root、prefixPath 以及 remote 和 branch 的確定值
 * Contains resolved cwd, root, prefixPath along with definite remote and branch values
 */
export interface IOptionsRuntime<O extends IOptionsCore = IOptionsCommon> extends IReturnTypeHandlePrefixPath {
    /** 原始選項物件 / Original options object */
    options: O;
    /** 遠端倉庫名稱（已確定值）/ Remote repository name (resolved value) */
    remote: string;
    /** 分支名稱（已確定值）/ Branch name (resolved value) */
    branch: string;
}
/**
 * Prefix 類型列舉 — 用於識別 prefix 路徑的格式
 * Prefix type enumeration — used to identify prefix path format
 */
export declare enum EnumPrefixType {
    /** 根路徑格式（如 'packages/foo'）/ Root path format (e.g., 'packages/foo') */
    ROOT = 0,
    /** 相對路徑格式（如 './foo' 或 '../foo'）/ Relative path format (e.g., './foo' or '../foo') */
    RELATIVE = 1,
    /** 絕對路徑格式 / Absolute path format */
    ABSOLUTE = 2
}
/**
 * Subtree 命令列舉 — 定義所有支援的 git subtree 操作
 * Subtree command enumeration — defines all supported git subtree operations
 */
export declare enum EnumSubtreeCmd {
    /** 新增子樹 / Add subtree */
    add = "add",
    /** 推送子樹變更到遠端 / Push subtree changes to remote */
    push = "push",
    /** 從遠端拉取子樹變更 / Pull subtree changes from remote */
    pull = "pull",
    /** 分割子樹為獨立分支 / Split subtree into independent branch */
    split = "split"
}
/**
 * Prefix 路徑處理選項 — 用於 handlePrefixPath 函式的輸入
 * Prefix path processing options — input for handlePrefixPath function
 *
 * @property prefix - 原始 prefix 字串 / Raw prefix string
 * @property prefixType - prefix 的類型（ROOT/RELATIVE/ABSOLUTE）/ Prefix type (ROOT/RELATIVE/ABSOLUTE)
 * @property root - Git 倉庫根目錄 / Git repository root directory
 * @property cwd - 當前工作目錄 / Current working directory
 */
export interface IOptionsHandlePrefixPath {
    /** 原始 prefix 字串 / Raw prefix string */
    prefix: string;
    /** prefix 的類型（ROOT/RELATIVE/ABSOLUTE）/ Prefix type (ROOT/RELATIVE/ABSOLUTE) */
    prefixType: EnumPrefixType;
    /** Git 倉庫根目錄 / Git repository root directory */
    root: string;
    /** 當前工作目錄 / Current working directory */
    cwd: string;
}
/**
 * Prefix 路徑處理回傳型別 — handlePrefixPath 的輸出結果
 * Prefix path processing return type — output result of handlePrefixPath
 *
 * 繼承 IOptionsHandlePrefixPath 並添加解析後的 prefixPath
 * Inherits IOptionsHandlePrefixPath and adds the resolved prefixPath
 */
export interface IReturnTypeHandlePrefixPath extends IOptionsHandlePrefixPath {
    /** 解析後的 prefix 路徑（相對於 root）/ Resolved prefix path (relative to root) */
    prefixPath: string;
}
export {};
