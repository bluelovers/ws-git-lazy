# @lazy-spawn/strip-ansi

> Strip ANSI escape sequences and color codes from strings and Buffers, preserving input type when possible

## Installation

```bash
npm install @lazy-spawn/strip-ansi
# or
pnpm add @lazy-spawn/strip-ansi
# or
yarn add @lazy-spawn/strip-ansi
```

## Usage

```typescript
import { stripAnsiValue } from '@lazy-spawn/strip-ansi';

// 基本使用：字串輸入
stripAnsiValue('\x1b[31mred\x1b[39m');
// => 'red'

// Buffer 輸入，保持 Buffer 型別
stripAnsiValue(Buffer.from('\x1b[31mred\x1b[39m'));
// => Buffer.from('red')

// Buffer 輸入，強制轉為字串
stripAnsiValue(Buffer.from('\x1b[31mred\x1b[39m'), true);
// => 'red'
```

## API

### stripAnsiValue(input, toStr?)

移除輸入值中的 ANSI 顏色碼 / Strip ANSI color codes from input value

支援字串和 Buffer 輸入，可選擇回傳字串或保持原始型別。
Supports string and Buffer input, optionally returns string or preserves original type.

**Parameters:**
- `input` (string | Buffer) - 待處理的輸入值（字串或 Buffer）/ Input value to process (string or Buffer)
- `toStr` (boolean, optional) - 是否強制轉換為字串 / Whether to force conversion to string

**Returns:** `string | Buffer | T` - 移除 ANSI 碼後的結果 / Result after stripping ANSI codes
- 當輸入為字串時，回傳字串 / Returns string when input is string
- 當輸入為 Buffer 且 `toStr` 為 `true` 時，回傳字串 / Returns string when input is Buffer and `toStr` is `true`
- 當輸入為 Buffer 且 `toStr` 為 `false` 或未指定時，回傳 Buffer / Returns Buffer when input is Buffer and `toStr` is `false` or unspecified

**Example:**
```typescript
import { stripAnsiValue } from '@lazy-spawn/strip-ansi';

// 基本使用：字串輸入
stripAnsiValue('\x1b[31mred\x1b[39m');
// => 'red'

// Buffer 輸入，保持 Buffer 型別
stripAnsiValue(Buffer.from('\x1b[31mred\x1b[39m'));
// => Buffer.from('red')

// Buffer 輸入，強制轉為字串
stripAnsiValue(Buffer.from('\x1b[31mred\x1b[39m'), true);
// => 'red'
```

## License

ISC
