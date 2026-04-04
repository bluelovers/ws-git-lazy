"use strict";
/**
 * Created by user on 2020/6/5.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.EnumSubtreeCmd = exports.EnumPrefixType = void 0;
/**
 * Prefix 類型列舉 — 用於識別 prefix 路徑的格式
 * Prefix type enumeration — used to identify prefix path format
 */
var EnumPrefixType;
(function (EnumPrefixType) {
    /** 根路徑格式（如 'packages/foo'）/ Root path format (e.g., 'packages/foo') */
    EnumPrefixType[EnumPrefixType["ROOT"] = 0] = "ROOT";
    /** 相對路徑格式（如 './foo' 或 '../foo'）/ Relative path format (e.g., './foo' or '../foo') */
    EnumPrefixType[EnumPrefixType["RELATIVE"] = 1] = "RELATIVE";
    /** 絕對路徑格式 / Absolute path format */
    EnumPrefixType[EnumPrefixType["ABSOLUTE"] = 2] = "ABSOLUTE";
})(EnumPrefixType || (exports.EnumPrefixType = EnumPrefixType = {}));
/**
 * Subtree 命令列舉 — 定義所有支援的 git subtree 操作
 * Subtree command enumeration — defines all supported git subtree operations
 */
var EnumSubtreeCmd;
(function (EnumSubtreeCmd) {
    /** 新增子樹 / Add subtree */
    EnumSubtreeCmd["add"] = "add";
    /** 推送子樹變更到遠端 / Push subtree changes to remote */
    EnumSubtreeCmd["push"] = "push";
    /** 從遠端拉取子樹變更 / Pull subtree changes from remote */
    EnumSubtreeCmd["pull"] = "pull";
    /** 分割子樹為獨立分支 / Split subtree into independent branch */
    EnumSubtreeCmd["split"] = "split";
})(EnumSubtreeCmd || (exports.EnumSubtreeCmd = EnumSubtreeCmd = {}));
//# sourceMappingURL=types.js.map