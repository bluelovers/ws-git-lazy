"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.localBranchList = exports.localBranchExists = exports.currentBranchName = exports.createEmptyBranch = void 0;
/**
 * @git-lazy/branch 套件入口點
 * @git-lazy/branch package entry point
 *
 * 提供 Git 分支操作的公用 API，包含建立空白分支、取得當前分支名稱、
 * 檢查分支是否存在以及列出本地分支等功能。
 * Provides public APIs for Git branch operations, including creating empty branches,
 * getting current branch name, checking branch existence, and listing local branches.
 *
 * @packageDocumentation
 */
const create_empty_1 = require("./lib/create-empty");
Object.defineProperty(exports, "createEmptyBranch", { enumerable: true, get: function () { return create_empty_1.createEmptyBranch; } });
const current_name_1 = require("./lib/current-name");
Object.defineProperty(exports, "currentBranchName", { enumerable: true, get: function () { return current_name_1.currentBranchName; } });
const branch_exists_1 = require("./lib/branch-exists");
Object.defineProperty(exports, "localBranchExists", { enumerable: true, get: function () { return branch_exists_1.localBranchExists; } });
const branch_list_1 = require("./lib/branch-list");
Object.defineProperty(exports, "localBranchList", { enumerable: true, get: function () { return branch_list_1.localBranchList; } });
exports.default = exports;
//# sourceMappingURL=index.js.map