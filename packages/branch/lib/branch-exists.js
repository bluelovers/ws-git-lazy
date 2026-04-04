"use strict";
/**
 * 檢查本地 Git 分支是否存在
 * Check if local Git branch exists
 *
 * 透過比對分支名稱與本地分支列表來確認分支是否存在。
 * 支援完整參考名稱（refs/heads/xxx）與簡短名稱兩種格式。
 * Checks branch existence by comparing against the local branch list.
 * Supports both full ref names (refs/heads/xxx) and short names.
 *
 * @packageDocumentation
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports._localBranchExistsCore = _localBranchExistsCore;
exports._localBranchExists = _localBranchExists;
exports.localBranchExists = localBranchExists;
const branch_list_1 = require("./branch-list");
/**
 * 核心分支存在檢查邏輯
 * Core branch existence check logic
 *
 * 在已取得的分支列表中搜尋目標分支名稱。
 * 同時支援簡短名稱（如 `main`）與完整參考名稱（如 `refs/heads/main`）。
 * Searches for the target branch name in the already-obtained branch list.
 * Supports both short names (e.g., `main`) and full ref names (e.g., `refs/heads/main`).
 *
 * @param name - 分支名稱或完整參考名稱 / Branch name or full ref name
 * @param list - 本地分支列表 / Local branch list
 * @returns 找到的分支名稱，若不存在則回傳 undefined / Found branch name, or undefined if not found
 *
 * @example
 * ```typescript
 * import { _localBranchExistsCore } from '@git-lazy/branch/lib/branch-exists';
 *
 * const branches = ['refs/heads/main', 'refs/heads/develop'];
 *
 * // 使用簡短名稱搜尋
 * _localBranchExistsCore('main', branches);
 * // 回傳: 'refs/heads/main'
 *
 * // 使用完整參考名稱搜尋
 * _localBranchExistsCore('refs/heads/develop', branches);
 * // 回傳: 'refs/heads/develop'
 * ```
 */
function _localBranchExistsCore(name, list) {
    return list.find((current) => {
        /**
         * 完全匹配或自動補上 refs/heads/ 前綴進行匹配
         * Exact match or match with auto-prefixed refs/heads/
         *
         * 避免將已經是完整參考名稱的輸入再次加上前綴造成錯誤匹配
         * Avoid double-prefixing inputs that are already full ref names
         */
        return current === name || (current === `refs/heads/${name}` && !name.startsWith('refs/heads/'));
    });
}
/**
 * 內部使用的分支存在檢查函式
 * Internal branch existence check function
 *
 * 先取得本地分支列表，再呼叫核心檢查邏輯進行比對。
 * First obtains the local branch list, then calls the core check logic for comparison.
 *
 * @param name - 分支名稱 / Branch name
 * @param REPO_PATH - Git 倉庫路徑 / Git repository path
 * @returns 找到的分支名稱，若不存在則回傳 undefined / Found branch name, or undefined if not found
 */
function _localBranchExists(name, REPO_PATH) {
    const list = (0, branch_list_1.localBranchList)(REPO_PATH);
    return _localBranchExistsCore(name, list);
}
/**
 * 檢查本地分支是否存在
 * Check if a local branch exists
 *
 * @param name - 分支名稱 / Branch name
 * @param REPO_PATH - Git 倉庫路徑 / Git repository path
 * @returns 分支是否存在 / Whether the branch exists
 *
 * @example
 * ```typescript
 * import { localBranchExists } from '@git-lazy/branch/lib/branch-exists';
 *
 * const exists = localBranchExists('main', '/path/to/repo');
 * // exists: true 或 false
 *
 * // 也支援完整參考名稱
 * const exists2 = localBranchExists('refs/heads/main', '/path/to/repo');
 * // exists2: true 或 false
 * ```
 */
function localBranchExists(name, REPO_PATH) {
    var _a;
    return ((_a = _localBranchExists(name, REPO_PATH)) === null || _a === void 0 ? void 0 : _a.length) > 0;
}
exports.default = localBranchExists;
//# sourceMappingURL=branch-exists.js.map