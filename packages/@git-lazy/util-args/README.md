# @git-lazy/util-args

> Utility for converting JavaScript option objects to CLI argument arrays with automatic kebab-case key conversion

## Installation

```bash
npm install @git-lazy/util-args
# or
pnpm add @git-lazy/util-args
# or
yarn add @git-lazy/util-args
```

## Usage

```typescript
import { lazyUnParse, kebabCaseObject } from '@git-lazy/util-args';

// 預設行為：轉換為 kebab-case
// Default behavior: convert to kebab-case
const args = lazyUnParse({
  fooBar: true,
  outputDir: '/path/to/output'
});
// args: ['--foo-bar', '--output-dir', '/path/to/output']

// 跳過 kebab-case 轉換
// Skip kebab-case conversion
const args2 = lazyUnParse({
  'foo-bar': true,
  output: '/path'
}, { noKebabCase: true });
// args2: ['--foo-bar', '--output', '/path']

// 單獨使用 kebabCaseObject
// Use kebabCaseObject independently
const result = kebabCaseObject({
  fooBar: 'value1',
  baz_qux: 'value2',
  normalKey: 'value3'
});
// result: { 'foo-bar': 'value1', 'baz-qux': 'value2', 'normal-key': 'value3' }
```

## API

### lazyUnParse(data, options?)

將選項物件轉換為 CLI 參數陣列（反向解析 yargs 參數）。

Convert options object to CLI argument array (reverse parse yargs arguments).

預設會將物件鍵轉換為 kebab-case，除非指定 `noKebabCase` 選項。使用 yargs-unparser 將物件格式轉換為命令列參數格式。

By default converts object keys to kebab-case, unless noKebabCase option is specified. Uses yargs-unparser to convert object format to command line argument format.

**Parameters:**
- `data` (Record<string, any>) - 要轉換的選項物件 / Options object to convert
- `options` (object, optional) - 轉換選項 / Conversion options
  - `options.noKebabCase` (boolean, optional) - 是否跳過 kebab-case 轉換 / Whether to skip kebab-case conversion

**Returns:** string[] - CLI 參數字串陣列 / CLI argument string array

**Example:**
```typescript
import { lazyUnParse } from '@git-lazy/util-args';

// 預設行為：轉換為 kebab-case
// Default behavior: convert to kebab-case
const args = lazyUnParse({
  fooBar: true,
  outputDir: '/path/to/output'
});
// args: ['--foo-bar', '--output-dir', '/path/to/output']

// 跳過 kebab-case 轉換
// Skip kebab-case conversion
const args2 = lazyUnParse({
  'foo-bar': true,
  output: '/path'
}, { noKebabCase: true });
// args2: ['--foo-bar', '--output', '/path']
```

### kebabCaseObject(data)

將物件的鍵轉換為 kebab-case 格式。

Convert object keys to kebab-case format.

使用 lodash 的 kebabCase 函式處理每個鍵，適用於將 camelCase 或 snake_case 的選項鍵轉換為 CLI 參數格式。

Uses lodash's kebabCase function to process each key, suitable for converting camelCase or snake_case option keys to CLI argument format.

**Parameters:**
- `data` (Record<string, any>) - 要轉換的物件 / Object to convert

**Returns:** T - 鍵已轉換為 kebab-case 的新物件 / New object with keys converted to kebab-case

**Example:**
```typescript
import { kebabCaseObject } from '@git-lazy/util-args';

const result = kebabCaseObject({
  fooBar: 'value1',
  baz_qux: 'value2',
  normalKey: 'value3'
});
// result: { 'foo-bar': 'value1', 'baz-qux': 'value2', 'normal-key': 'value3' }
```

## Dependencies

- [lodash](https://www.npmjs.com/package/lodash) ^4.18.1
- [yargs-unparser](https://www.npmjs.com/package/yargs-unparser) ^2.0.0
- [tslib](https://www.npmjs.com/package/tslib) ^2.8.1

## License

ISC
