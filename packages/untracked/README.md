# @git-lazy/untracked

> Retrieve untracked files and directories in a Git repository using git ls-files

## Installation

```bash
npm install @git-lazy/untracked
# or
pnpm add @git-lazy/untracked
# or
yarn add @git-lazy/untracked
```

## Usage

```typescript
import { gitUntrackedFile, gitUntrackedDir } from '@git-lazy/untracked';

// 取得未追蹤檔案列表 / Get untracked files list
const files = gitUntrackedFile('/path/to/repo');
console.log(files);
// ['src/new-file.ts', 'docs/draft.md']

// 取得未追蹤檔案所在的目錄列表 / Get directories containing untracked files
const dirs = gitUntrackedDir('/path/to/repo');
console.log(dirs);
// ['src', 'docs']

// 指定自訂 git 路徑 / Specify custom git path
const files = gitUntrackedFile('/path/to/repo', { bin: '/custom/git' });
```

## API

### gitUntrackedFile(git_root, options?)

取得 Git 倉庫中所有未追蹤的檔案路徑 / Get all untracked file paths in a Git repository

使用 `git ls-files --others --exclude-standard` 命令列出未追蹤的檔案。
Uses `git ls-files --others --exclude-standard` command to list untracked files.

**Parameters:**
- `git_root` (string) - Git 倉庫根目錄路徑 / Git repository root path
- `options` (IOptions, optional) - 查詢選項 / Query options
  - `bin` (string, default: `'git'`) - Git 執行檔路徑或命令名稱 / Git executable path or command name

**Returns:** `string[]` - 未追蹤檔案路徑陣列，相對於倉庫根目錄 / Array of untracked file paths, relative to repository root

**Example:**
```typescript
import { gitUntrackedFile } from '@git-lazy/untracked';

// 取得未追蹤檔案列表
const files = gitUntrackedFile('/path/to/repo');
console.log(files);
// ['src/new-file.ts', 'docs/draft.md']

// 指定自訂 git 路徑
const files = gitUntrackedFile('/path/to/repo', { bin: '/custom/git' });
```

### gitUntrackedDir(git_root, options?)

取得 Git 倉庫中所有未追蹤檔案所在的目錄 / Get all directories containing untracked files in a Git repository

此函式會取得所有未追蹤檔案路徑、提取父目錄、去除重複後排序。
This function gets all untracked file paths, extracts parent directories, deduplicates and sorts.

**Parameters:**
- `git_root` (string) - Git 倉庫根目錄路徑 / Git repository root path
- `options` (IOptions, optional) - 查詢選項 / Query options
  - `bin` (string, default: `'git'`) - Git 執行檔路徑或命令名稱 / Git executable path or command name

**Returns:** `string[]` - 未追蹤檔案所在目錄陣列，已排序並去除重複 / Array of directories containing untracked files, sorted and deduplicated

**Example:**
```typescript
import { gitUntrackedDir } from '@git-lazy/untracked';

// 取得未追蹤檔案所在的目錄列表
const dirs = gitUntrackedDir('/path/to/repo');
console.log(dirs);
// ['src', 'docs', 'tests/unit']
```

### IOptions

Git 未追蹤檔案查詢選項介面 / Git untracked file query options interface

**Properties:**
- `bin` (string, optional) - Git 執行檔路徑或命令名稱 / Git executable path or command name

## License

ISC
