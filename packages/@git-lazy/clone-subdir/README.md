# @git-lazy/clone-subdir

> Clone a remote repository and extract a specified subdirectory as an independent repository using subtree split

## Installation

```bash
npm install @git-lazy/clone-subdir
# or
pnpm add @git-lazy/clone-subdir
# or
yarn add @git-lazy/clone-subdir
```

## Usage

```typescript
import { gitCloneSubDir } from '@git-lazy/clone-subdir';

// 克隆遠端倉庫並提取 src/utils 子目錄
// Clone remote repository and extract src/utils subdirectory
await gitCloneSubDir('https://github.com/user/repo.git', {
  subDir: 'src/utils',
  targetDir: '/path/to/target',
  defaultSourceBranch: 'main',
  newBranch: 'utils-only',
});
```

## API

### gitCloneSubDir(remote, options)

克隆遠端倉庫並提取指定子目錄為獨立分支結構 / Clone Remote Repository and Extract Specified Subdirectory into Independent Branch Structure

此函式會執行以下流程：
1. 克隆遠端倉庫到指定目標目錄
2. 切換到指定的來源分支
3. 使用 subtree split 將子目錄分離到臨時分支
4. 將分離後的分支切換為新的獨立分支

This function executes the following workflow:
1. Clone remote repository to specified target directory
2. Switch to specified source branch
3. Use subtree split to separate subdirectory into temporary branch
4. Switch separated branch into new independent branch

**Parameters:**
- `remote` (string) - 遠端倉庫 URL / Remote repository URL
- `options` (IOptionsGitCloneSubDir) - 克隆與子目錄提取選項 / Clone and subdirectory extraction options
  - `subDir` (string) - 要提取的子目錄路徑（相對於倉庫根目錄）/ Subdirectory path to extract (relative to repository root)
  - `targetDir` (string) - 克隆後的目標 Git 目錄路徑 / Target Git directory path after cloning
  - `defaultSourceBranch` (string, optional) - 克隆時使用的預設來源分支名稱 / Default source branch name when cloning
  - `newBranch` (string, optional) - 完成操作後的新分支名稱 / New branch name after operation completes
  - `cwd` (string) - 工作目錄路徑 / Working directory path
  - `cloneOptions` (IOptionsClone) - Clone 命令選項 / Clone command options
  - `spawnOptions` (ISpawnGitAsyncOptions) - 子進程產生選項 / Child process spawn options

**Returns:** `Promise<void>`

**Throws:**
- `Error` - 當目標目錄不是 Git 根目錄時 / When target directory is not a Git root
- `Error` - 當 subtree split 分支建立失敗時 / When subtree split branch creation fails
- `Error` - 當分支切換失敗時 / When branch checkout fails

**Example:**
```typescript
import { gitCloneSubDir } from '@git-lazy/clone-subdir';

// 基本用法：提取子目錄
// Basic usage: extract subdirectory
await gitCloneSubDir('https://github.com/user/repo.git', {
  subDir: 'packages/utils',
  targetDir: './my-utils',
});

// 指定分支名稱
// Specify branch names
await gitCloneSubDir('https://github.com/user/repo.git', {
  subDir: 'src/components',
  targetDir: './components',
  defaultSourceBranch: 'develop',
  newBranch: 'main',
});
```

## Types

### IOptionsGitCloneSubDir

Git 子目錄克隆選項介面 / Git Subdirectory Clone Options Interface

繼承自 `IOptionsGitClone`，額外包含子目錄分離所需的參數。

Extends `IOptionsGitClone` with additional parameters required for subdirectory extraction.

| Property | Type | Description |
|----------|------|-------------|
| `subDir` | `string` | 要提取的子目錄路徑 / Subdirectory path to extract |
| `targetDir` | `string` | 克隆後的目標 Git 目錄路徑 / Target Git directory path |
| `defaultSourceBranch` | `string` | 預設來源分支名稱 / Default source branch name |
| `newBranch` | `string` | 完成操作後的新分支名稱 / New branch name after operation |

## Dependencies

- `@git-lazy/clone` - Git Clone 操作 / Git clone operations
- `@git-lazy/root` - Git 根目錄檢測 / Git root detection
- `@git-lazy/spawn` - Git 子進程產生 / Git child process spawning
- `@git-lazy/subtree` - Git Subtree 操作 / Git subtree operations
- `@git-lazy/util-args` - 參數處理工具 / Argument handling utilities
- `tslib` - TypeScript 輔助函式 / TypeScript helpers

## License

ISC
