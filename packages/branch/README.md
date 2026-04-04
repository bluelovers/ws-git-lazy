# @git-lazy/branch

> Git branch management utilities for creating empty branches, retrieving current branch name, checking branch existence, and listing local branches

## Installation

```bash
npm install @git-lazy/branch
# or
pnpm add @git-lazy/branch
# or
yarn add @git-lazy/branch
```

## Usage

```typescript
import {
  createEmptyBranch,
  currentBranchName,
  localBranchExists,
  localBranchList,
} from '@git-lazy/branch';

// 在當前 Git 倉庫建立 gh-pages 空白分支
// Create an empty gh-pages branch in current Git repo
createEmptyBranch('gh-pages');

// 指定倉庫路徑並設定 commit 訊息
// Specify repo path and set commit message
createEmptyBranch('docs', {
  cwd: '/path/to/repo',
  msg: 'Initialize docs branch',
});

// 取得當前分支名稱
// Get current branch name
const name = currentBranchName('/path/to/repo');
console.log(name); // 'main'

// 檢查分支是否存在
// Check if branch exists
const exists = localBranchExists('main', '/path/to/repo');
console.log(exists); // true

// 列出所有本地分支
// List all local branches
const branches = localBranchList('/path/to/repo');
console.log(branches); // ['refs/heads/main', 'refs/heads/develop']
```

## API

### createEmptyBranch(new_name, options?)

建立一個沒有歷史紀錄的全新分支（orphan branch），並建立一個空的初始 commit。

Creates a brand new branch (orphan branch) with no history and makes an empty initial commit.

此功能常用於建立 gh-pages 分支或獨立的文件分支。

This is commonly used for creating gh-pages branches or standalone documentation branches.

**Parameters:**
- `new_name` (string) - 新分支名稱 / New branch name
- `options` (IOptions, optional) - 選項設定 / Options configuration
  - `options.cwd` (string, optional) - Git 倉庫路徑，預設為當前目錄 / Git repo path, defaults to current directory
  - `options.mode` (EnumMode, optional) - 清理檔案的模式 / Mode for cleaning up files
  - `options.msg` (string, optional) - Commit 訊息 / Commit message
  - `options.author` (string, optional) - Commit 作者 / Commit author

**Returns:** string | undefined - 成功時回傳 Git 倉庫路徑，失敗時回傳 undefined / Returns Git repo path on success, undefined on failure

**Throws:**
- 當目標路徑不是 Git 根目錄時拋出錯誤 / Throws when target path is not a git root
- 當無法取得當前分支名稱時拋出錯誤 / Throws when cannot get current branch name
- 當目標分支已存在時拋出錯誤 / Throws when target branch already exists

**Example:**
```typescript
import { createEmptyBranch } from '@git-lazy/branch';

// 基本用法：在當前目錄建立 gh-pages 空白分支
// Basic usage: create empty gh-pages branch in current directory
createEmptyBranch('gh-pages');

// 指定倉庫路徑
// Specify repo path
createEmptyBranch('docs', {
  cwd: '/path/to/repo',
});

// 自訂 commit 訊息與作者
// Custom commit message and author
createEmptyBranch('release', {
  cwd: '/path/to/repo',
  msg: 'Initialize release branch',
  author: 'Bot <bot@example.com>',
});

// 使用強制移除檔案模式
// Use force remove files mode
createEmptyBranch('clean-branch', {
  mode: createEmptyBranch.EnumMode.ORPHAN_RM_FORCE,
});
```

#### createEmptyBranch.EnumMode

建立空白分支時清理檔案的模式列舉。

Enum for file cleanup modes when creating an empty branch.

| 值 | 說明 / Description |
|---|---|
| `ORPHAN` (0) | 預設模式 — 比較快，不移除檔案，只操作 GIT 紀錄 / Default mode — faster, doesn't remove files, only manipulates GIT records |
| `ORPHAN_RM` (1) | 會移除檔案（非強制）/ Will remove files (non-force) |
| `ORPHAN_RM_FORCE` (2) | 會強制移除檔案（包含被追蹤的檔案）/ Will force remove files (including tracked files) |

#### createEmptyBranch.IOptions

建立空白分支的選項設定。

Options for creating an empty branch.

| 屬性 / Property | 型別 / Type | 說明 / Description |
|---|---|---|
| `cwd` | string (optional) | Git 倉庫路徑 / Git repo path |
| `mode` | EnumMode (optional) | 清理檔案的模式 / File cleanup mode |
| `msg` | string (optional) | Commit 訊息 / Commit message |
| `author` | string (optional) | Commit 作者 / Commit author |

### currentBranchName(REPO_PATH)

取得目前所在的分支名稱。

Get the current branch name.

透過執行 `git rev-parse --abbrev-ref HEAD` 來取得當前分支名稱。

Gets the current branch name by executing `git rev-parse --abbrev-ref HEAD`.

**Parameters:**
- `REPO_PATH` (string) - Git 倉庫路徑 / Git repository path

**Returns:** string | undefined - 分支名稱，若無法取得則回傳 undefined / Branch name, or undefined if cannot be obtained

**Example:**
```typescript
import { currentBranchName } from '@git-lazy/branch';

const name = currentBranchName('/path/to/repo');
// name: 'main' 或 undefined
```

### localBranchExists(name, REPO_PATH)

檢查本地分支是否存在。

Check if a local branch exists.

支援簡短名稱（如 `main`）與完整參考名稱（如 `refs/heads/main`）兩種格式。

Supports both short names (e.g., `main`) and full ref names (e.g., `refs/heads/main`).

**Parameters:**
- `name` (string) - 分支名稱 / Branch name
- `REPO_PATH` (string) - Git 倉庫路徑 / Git repository path

**Returns:** boolean - 分支是否存在 / Whether the branch exists

**Example:**
```typescript
import { localBranchExists } from '@git-lazy/branch';

// 使用簡短名稱
// Using short name
const exists = localBranchExists('main', '/path/to/repo');
// exists: true 或 false

// 使用完整參考名稱
// Using full ref name
const exists2 = localBranchExists('refs/heads/main', '/path/to/repo');
// exists2: true 或 false
```

### localBranchList(REPO_PATH)

列出所有本地分支。

List all local branches.

執行 `git branch --list --format=%(refname)` 取得所有本地分支的完整參考名稱列表。

Executes `git branch --list --format=%(refname)` to get a list of all local branches with full ref names.

**Parameters:**
- `REPO_PATH` (string) - Git 倉庫路徑 / Git repository path

**Returns:** string[] - 分支參考名稱陣列，格式為 `refs/heads/<branch-name>` / Array of branch ref names in `refs/heads/<branch-name>` format

**Example:**
```typescript
import { localBranchList } from '@git-lazy/branch';

const branches = localBranchList('/path/to/repo');
// branches: ['refs/heads/main', 'refs/heads/develop', 'refs/heads/feature/new-feature']
```

## Dependencies

- [@git-lazy/util](https://www.npmjs.com/package/@git-lazy/util) ^1.0.43
- [@lazy-spawn/stringify](https://www.npmjs.com/package/@lazy-spawn/stringify) ^1.0.7
- [git-root2](https://www.npmjs.com/package/git-root2) ^1.0.41
- [gitlog2](https://www.npmjs.com/package/gitlog2) ^5.0.35
- [tslib](https://www.npmjs.com/package/tslib) ^2.8.1

## License

ISC
