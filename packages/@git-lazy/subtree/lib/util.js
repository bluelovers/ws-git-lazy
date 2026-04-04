"use strict";
/**
 * Created by user on 2020/6/5.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.handlePrefix = handlePrefix;
exports.inSubPath = inSubPath;
exports.handlePrefixPath = handlePrefixPath;
exports.assertString = assertString;
const upath2_1 = require("upath2");
const path_1 = require("path");
const types_1 = require("./types");
/**
 * 處理 prefix 字串並判斷其類型
 * Process prefix string and determine its type
 *
 * 此函式會：
 * 1. 將路徑統一為正斜線格式
 * 2. 判斷 prefix 是根路徑、相對路徑還是絕對路徑
 * 3. 確保路徑格式一致性（如 `./` 開頭的路徑）
 *
 * This function will:
 * 1. Normalize path to forward slash format
 * 2. Determine if prefix is root, relative, or absolute path
 * 3. Ensure path format consistency (e.g., paths starting with `./`)
 *
 * @param prefix - 原始 prefix 路徑字串 / Raw prefix path string
 * @returns 包含 prefixType 和 prefix 的物件 / Object containing prefixType and prefix
 *
 * @example
 * ```typescript
 * // 根路徑格式
 * handlePrefix('packages/foo');
 * // => { prefixType: EnumPrefixType.ROOT, prefix: 'packages/foo' }
 *
 * // 相對路徑格式
 * handlePrefix('./node-novel-info');
 * // => { prefixType: EnumPrefixType.RELATIVE, prefix: './node-novel-info' }
 *
 * // 絕對路徑格式
 * handlePrefix('/absolute/path');
 * // => { prefixType: EnumPrefixType.ABSOLUTE, prefix: 'absolute/path' }
 * ```
 */
function handlePrefix(prefix) {
    /**
     * 檢查是否為 ./ 或 .\ 開頭的相對路徑
     * Check if path starts with ./ or .\
     */
    const bool = /^\.[\/\\]/.test(prefix);
    prefix = (0, upath2_1.normalize)(prefix);
    /**
     * 確保 ./ 開頭的路徑在 normalize 後仍保留 ./ 前綴
     * （normalize 可能會移除開頭的 ./）
     * Ensure ./ prefixed paths retain ./ prefix after normalize
     * (normalize may remove leading ./)
     */
    if (bool && !prefix.startsWith('../')) {
        prefix = './' + prefix;
    }
    let prefixType = types_1.EnumPrefixType.ROOT;
    /**
     * 處理以 / 開頭的路徑（移除前導斜線，因為它不是絕對路徑）
     * Process paths starting with / (remove leading slash as it's not an absolute path)
     */
    if (/^\/[^\/]/.test(prefix)) {
        prefix = prefix.slice(1);
    }
    /**
     * 判斷為相對路徑（以 ../ 或 ./ 開頭）
     * Identify as relative path (starts with ../ or ./)
     */
    else if (prefix.startsWith('../') || prefix.startsWith('./')) {
        prefixType = types_1.EnumPrefixType.RELATIVE;
    }
    /**
     * 判斷為絕對路徑（使用 isAbsolute 檢查）
     * Identify as absolute path (check using isAbsolute)
     */
    else if ((0, path_1.isAbsolute)(prefix)) {
        prefixType = types_1.EnumPrefixType.ABSOLUTE;
    }
    return {
        prefixType,
        prefix,
    };
}
/**
 * 檢查 sub 路徑是否在 root 路徑之下（且不相等）
 * Check if sub path is under root path (and not equal)
 *
 * 用於驗證 prefix 路徑是否在 git 倉庫根目錄範圍內，
 * 防止 prefix 指向倉庫外部
 *
 * Used to verify that prefix path is within git repository root scope,
 * preventing prefix from pointing outside the repository
 *
 * @param sub - 待檢查的子路徑 / Child path to check
 * @param root - 根路徑 / Root path
 * @returns 如果 sub 在 root 之下且不相等則回傳 true / Returns true if sub is under root and not equal
 *
 * @example
 * ```typescript
 * inSubPath('/repo/packages/foo', '/repo');
 * // => true
 *
 * inSubPath('/other/bar', '/repo');
 * // => false
 * ```
 */
function inSubPath(sub, root) {
    let r = (0, upath2_1.normalize)(root);
    let s = (0, upath2_1.normalize)(sub);
    return s.indexOf(r) === 0 && s.length > r.length;
}
/**
 * 處理並解析 prefix 路徑為相對於 git 根目錄的路徑
 * Process and resolve prefix path to a path relative to git root directory
 *
 * 此函式是 prefix 路徑處理的核心邏輯：
 * - 對於 ROOT 類型：直接使用原始 prefix
 * - 對於 RELATIVE/ABSOLUTE 類型：先解析為絕對路徑，再計算相對於 root 的相對路徑
 * - 如果解析後的路徑不在 root 範圍內，則拋出錯誤
 *
 * This function is the core logic for prefix path processing:
 * - For ROOT type: use raw prefix directly
 * - For RELATIVE/ABSOLUTE type: resolve to absolute path first, then calculate relative path to root
 * - If resolved path is not within root scope, throw an error
 *
 * @param options - prefix 處理選項 / Prefix processing options
 * @returns 包含解析後 prefixPath 的完整結果物件 / Complete result object containing resolved prefixPath
 *
 * @example
 * ```typescript
 * handlePrefixPath({
 *   prefix: './packages/foo',
 *   prefixType: EnumPrefixType.RELATIVE,
 *   root: '/repo',
 *   cwd: '/repo/packages',
 * });
 * // => { prefixPath: 'packages/foo', ... }
 * ```
 */
function handlePrefixPath(options) {
    let { prefix, prefixType, root, cwd, } = options;
    let prefixPath = prefix;
    /**
     * 非 ROOT 類型的路徑需要解析：
     * 1. 先基於 cwd 解析為絕對路徑
     * 2. 檢查是否在 root 範圍內
     * 3. 計算相對於 root 的相對路徑
     *
     * Non-ROOT type paths need resolution:
     * 1. Resolve to absolute path based on cwd first
     * 2. Check if within root scope
     * 3. Calculate relative path to root
     */
    if (prefixType !== types_1.EnumPrefixType.ROOT) {
        prefixPath = (0, upath2_1.resolve)(cwd, prefix);
        if (inSubPath(prefixPath, root)) {
            prefixPath = (0, upath2_1.relative)(root, prefixPath);
        }
        else {
            throw new Error(`prefix path is not allow: ${prefixPath}`);
        }
    }
    return {
        prefixPath,
        prefix,
        prefixType,
        root,
        cwd,
    };
}
/**
 * 斷言值為非空字串
 * Assert value is a non-empty string
 *
 * 用於驗證關鍵選項（如 remote、branch、root）必須為有效的非空字串，
 * 避免在 git 命令執行時出現不可預期的錯誤
 *
 * Used to validate that critical options (like remote, branch, root) must be valid non-empty strings,
 * preventing unexpected errors during git command execution
 *
 * @param value - 待驗證的值 / Value to validate
 * @param name - 值的名稱（用於錯誤訊息）/ Name of the value (for error message)
 * @throws TypeError 當值不是字串或為空字串時 / Throws TypeError when value is not a string or is empty
 *
 * @example
 * ```typescript
 * assertString('origin', 'remote');  // 通過 / passes
 * assertString('', 'branch');        // 拋出 TypeError / throws TypeError
 * assertString(null, 'root');        // 拋出 TypeError / throws TypeError
 * ```
 */
function assertString(value, name) {
    if (typeof value !== 'string' || !value.length) {
        throw new TypeError(`${name !== null && name !== void 0 ? name : 'value'} is not valid: ${value}`);
    }
}
//# sourceMappingURL=util.js.map