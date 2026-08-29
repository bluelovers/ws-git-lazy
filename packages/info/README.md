# @git-lazy/info

> Parse Git repository configuration and extract remote URL information

## Installation

```bash
npm install @git-lazy/info
# or
pnpm add @git-lazy/info
# or
yarn add @git-lazy/info
```

## Usage

```typescript
import { findConfigPathLocal, parseConfig, filterRemoteUrl } from '@git-lazy/info';

// 尋找本地 Git 配置檔案路徑
// Find local Git configuration file path
const configPath = findConfigPathLocal();
console.log(configPath); // '/path/to/project/.git/config'

// 解析 Git 配置檔案內容
// Parse Git configuration file content
const config = parseConfig(configPath);

// 存取遠端 URL
// Access remote URL
console.log(config.remote?.origin?.url);

// 存取分支追蹤資訊
// Access branch tracking information
console.log(config.branch?.master?.remote); // 'origin'
console.log(config.branch?.master?.merge);  // 'refs/heads/master'

// 過濾並取得主要遠端 URL
// Filter and obtain primary remote URL
const remoteUrl = filterRemoteUrl(config);
console.log(remoteUrl); // 'https://github.com/user/repo.git'
```

## API

### findConfigPathLocal(cwd?)

尋找本地 Git 配置檔案路徑 / Find local Git configuration file path

從指定目錄向上搜尋至 Git 根目錄，尋找 `.git/config` 檔案的絕對路徑。

Searches upward from the specified directory to the Git root to find the absolute path of `.git/config`.

**Parameters:**
- `cwd` (string, optional) - 起始搜尋目錄（預設為目前工作目錄）/ Starting search directory (defaults to current working directory)

**Returns:** `string | undefined` - `.git/config` 的絕對路徑，若找不到則回傳 undefined / Absolute path to `.git/config`, or undefined if not found

**Example:**
```typescript
import { findConfigPathLocal } from '@git-lazy/info';

const configPath = findConfigPathLocal();
console.log(configPath); // '/path/to/project/.git/config'

const configPath2 = findConfigPathLocal('/some/other/dir');
```

### parseConfig(file)

解析 Git 配置檔案內容 / Parse Git configuration file content

讀取指定的 Git 配置檔案並解析為結構化物件，同時展開縮寫的鍵名（如 `remote.origin.url` 展開為 `{ remote: { origin: { url: ... } } }`）。

Reads the specified Git configuration file and parses it into a structured object, while expanding abbreviated keys (e.g., `remote.origin.url` expands to `{ remote: { origin: { url: ... } } }`).

**Parameters:**
- `file` (string) - Git 配置檔案的絕對路徑 / Absolute path to the Git configuration file

**Returns:** `IGitConfig` - 解析後的配置物件 / Parsed configuration object

**Example:**
```typescript
import { parseConfig, findConfigPathLocal } from '@git-lazy/info';

const configPath = findConfigPathLocal();
const config = parseConfig(configPath);

console.log(config.remote?.origin?.url);
console.log(config.branch?.master?.remote); // 'origin'
console.log(config.branch?.master?.merge);  // 'refs/heads/master'
```

#### IGitConfig 型別 / IGitConfig Type

```typescript
interface IGitConfig {
    core?: {
        repositoryformatversion?: number;
        filemode?: boolean;
        bare?: boolean;
        logallrefupdates?: boolean;
        symlinks?: boolean;
        ignorecase?: boolean;
    };
    remote?: Record<string, {
        url?: string;
        fetch?: string;
    }>;
    branch?: Record<string, {
        remote?: string;
        merge?: string;
    }>;
}
```

### filterRemoteUrl(config)

過濾並取得遠端倉庫 URL / Filter and obtain remote repository URL

依照優先順序嘗試取得遠端 URL：
1. master 分支配置的遠端 URL
2. origin 遠端的 URL
3. 第一個有 URL 的遠端

Attempts to obtain remote URL in priority order:
1. Remote URL configured for master branch
2. URL of the origin remote
3. URL of the first remote that has one

**Parameters:**
- `config` (IGitConfig) - `parseConfig` 回傳的配置物件 / Configuration object returned by `parseConfig`

**Returns:** `string | undefined` - 遠端倉庫 URL，若找不到則回傳 undefined / Remote repository URL, or undefined if not found

**Example:**
```typescript
import { parseConfig, findConfigPathLocal, filterRemoteUrl } from '@git-lazy/info';

const configPath = findConfigPathLocal();
const config = parseConfig(configPath);

const remoteUrl = filterRemoteUrl(config);
console.log(remoteUrl); // 'https://github.com/user/repo.git'
```

## License

ISC
