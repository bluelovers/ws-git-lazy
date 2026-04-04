# @git-lazy/change-root-dir

> Change the root directory of a Git repository to a specified subdirectory using git filter-branch --subdirectory-filter

## Installation

```bash
npm install @git-lazy/change-root-dir
# or
pnpm add @git-lazy/change-root-dir
# or
yarn add @git-lazy/change-root-dir
```

## Usage

```typescript
import gitChangeRootDir from '@git-lazy/change-root-dir';

// 將 packages/my-lib 子目錄提升為新的儲存庫根目錄
// Promote packages/my-lib subdirectory to become the new repository root
gitChangeRootDir({
  cwd: '/path/to/repo',
  targetPath: 'packages/my-lib',
  yesDoIt: true,  // 必須明確確認 / Must explicitly confirm
  force: true,    // 強制執行，覆蓋現有備份 / Force execution, overwrite existing backup
});
```

> ⚠️ **警告 / Warning:** 此操作會重寫 Git 歷史記錄且不可逆，請務必先備份所有資料！
>
> This operation rewrites Git history and is irreversible. Please backup all data before proceeding!

## API

### gitChangeRootDir(options)

使用 `git filter-branch --subdirectory-filter` 將指定的子目錄提升為儲存庫的新根目錄。

Uses `git filter-branch --subdirectory-filter` to promote a specified subdirectory to become the new root directory of the repository.

這是一個不安全的操作，會重寫 Git 歷史記錄，因此必須明確設定 `yesDoIt: true` 並確保已備份資料。

This is an unsafe operation that rewrites Git history, so `yesDoIt: true` must be explicitly set and data backup must be ensured.

參考 / Reference: https://stackoverflow.com/a/11764065/4563339

**Parameters:**
- `options` (IOptions) - 變更根目錄的配置選項 / Configuration options for changing root directory
  - `options.cwd` (string) - 工作目錄，必須是 Git 儲存庫的根目錄 / Working directory, must be the root of a Git repository
  - `options.targetPath` (string) - 目標子目錄路徑，將成為新的儲存庫根目錄 / Target subdirectory path that will become the new repository root
  - `options.bin` (string, optional) - Git 二進位檔名稱或路徑，預設為 `'git'` / Git binary name or path, defaults to `'git'`
  - `options.force` (boolean, optional) - 是否強制執行，傳入時會在 git filter-branch 加上 `-f` 旗標 / Whether to force execution, adds `-f` flag to git filter-branch when provided
  - `options.yesDoIt` (boolean, optional) - 安全確認旗標，必須為 true 才會執行變更操作 / Safety confirmation flag, must be true to execute the change operation
  - `options.stdio` (SpawnSyncOptions["stdio"], optional) - 子程序的標準 I/O 配置 / Standard I/O configuration for the child process

**Returns:** SpawnSyncReturns[] - git filter-branch 執行結果陣列，每個路徑層級對應一個結果 / Array of git filter-branch execution results, one per path level

**Throws:**
- `RangeError` - 當 cwd 不是 Git 根目錄時拋出 / Throws when cwd is not a Git root
- `Error` - 當 yesDoIt 未設定為 true 時拋出 / Throws when yesDoIt is not set to true
- `RangeError` - 當 targetPath 不符合預期條件時拋出 / Throws when targetPath does not meet expected conditions

**Example:**
```typescript
import gitChangeRootDir from '@git-lazy/change-root-dir';

// 將 packages/my-lib 子目錄提升為新的儲存庫根目錄
// Promote packages/my-lib subdirectory to become the new repository root
gitChangeRootDir({
  cwd: '/path/to/repo',
  targetPath: 'packages/my-lib',
  yesDoIt: true,  // 必須明確確認 / Must explicitly confirm
  force: true,    // 強制執行，覆蓋現有備份 / Force execution, overwrite existing backup
});
```

**Error Example:**
```typescript
// 錯誤示範：未設定 yesDoIt 會拋出錯誤
// Error example: Not setting yesDoIt will throw an error
gitChangeRootDir({
  cwd: '/path/to/repo',
  targetPath: 'packages/my-lib',
  // yesDoIt: true,  // 缺少此選項會拋出 Error: options.yesDoIt must be true
});
// Error: options.yesDoIt must be true, this is unsafe action, make sure u backup all data
```

### IOptions

變更 Git 儲存庫根目錄的選項介面。

Options interface for changing Git repository root directory.

| 屬性 / Property | 型別 / Type | 必填 / Required | 說明 / Description |
|---|---|---|---|
| `cwd` | string | 是 / Yes | 工作目錄，必須是 Git 儲存庫的根目錄 / Working directory, must be the root of a Git repository |
| `targetPath` | string | 是 / Yes | 目標子目錄路徑 / Target subdirectory path |
| `bin` | string | 否 / No | Git 二進位檔名稱或路徑，預設為 `'git'` / Git binary name or path, defaults to `'git'` |
| `force` | boolean | 否 / No | 是否強制執行 / Whether to force execution |
| `yesDoIt` | boolean | 否 / No | 安全確認旗標，必須為 true 才會執行 / Safety confirmation flag, must be true to execute |
| `stdio` | SpawnSyncOptions["stdio"] | 否 / No | 子程序的標準 I/O 配置 / Standard I/O configuration for the child process |

### _core(options)

核心函式：執行單層 `git filter-branch --subdirectory-filter`。

Core function: Execute a single level of `git filter-branch --subdirectory-filter`.

此為內部函式，負責實際執行 git filter-branch 命令來重寫儲存庫歷史。它會將指定子目錄的內容提升為儲存庫的根目錄，同時保留所有提交歷史。

This is an internal function responsible for actually executing the git filter-branch command to rewrite repository history. It promotes the contents of a specified subdirectory to become the repository root while preserving all commit history.

**Parameters:**
- `options` (Required) - 核心執行選項，所有欄位皆為必填 / Core execution options, all fields are required
  - `options.bin` (string) - Git 二進位檔名稱 / Git binary name
  - `options.cwd` (string) - 工作目錄 / Working directory
  - `options.targetPath` (string) - 目標子目錄路徑 / Target subdirectory path
  - `options.force` (boolean) - 是否強制執行 / Whether to force execution
  - `options.stdio` (SpawnSyncOptions["stdio"]) - 標準 I/O 配置 / Standard I/O configuration

**Returns:** SpawnSyncReturns - git filter-branch 的子程序執行結果 / Child process execution result of git filter-branch

**Throws:**
- `RangeError` - 當 targetPath 為空字串或非字串時拋出 / Throws when targetPath is empty string or not a string
- `Error` - 當 git filter-branch 無法建立新備份時拋出 / Throws when git filter-branch cannot create a new backup
- `Error` - 當子程序執行發生錯誤時拋出 / Throws when child process execution encounters an error

**Example:**
```typescript
import { _core } from '@git-lazy/change-root-dir';

// 執行單一層級的子目錄過濾
// Execute a single level subdirectory filter
_core({
  cwd: '/path/to/repo',
  targetPath: 'my-lib',
  bin: 'git',
  force: true,
  stdio: 'inherit',
});
```

## Dependencies

- [@bluelovers/fast-glob](https://www.npmjs.com/package/@bluelovers/fast-glob) ^3.0.4
- [@git-lazy/root](https://www.npmjs.com/package/@git-lazy/root) ^1.0.39
- [@git-lazy/util](https://www.npmjs.com/package/@git-lazy/util) ^1.0.43
- [@lazy-spawn/stringify](https://www.npmjs.com/package/@lazy-spawn/stringify) ^1.0.7
- [ts-type](https://www.npmjs.com/package/ts-type) ^3.0.13
- [tslib](https://www.npmjs.com/package/tslib) ^2.8.1

## License

ISC
