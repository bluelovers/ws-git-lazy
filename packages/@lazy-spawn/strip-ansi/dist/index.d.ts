/**
 * 移除輸入值中的 ANSI 顏色碼
 * Strip ANSI color codes from input value
 *
 * 支援字串和 Buffer 輸入，可選擇回傳字串或保持原始型別
 * Supports string and Buffer input, optionally returns string or preserves original type
 *
 * @param input - 待處理的輸入值（字串或 Buffer）/ Input value to process (string or Buffer)
 * @param toStr - 是否強制轉換為字串 / Whether to force conversion to string
 * @returns 移除 ANSI 碼後的結果 / Result after stripping ANSI codes
 *
 * @example
 * ```typescript
 * // 基本使用：字串輸入
 * stripAnsiValue('\x1b[31mred\x1b[39m');
 * // => 'red'
 *
 * @example
 * ```typescript
 * // Buffer 輸入，保持 Buffer 型別
 * stripAnsiValue(Buffer.from('\x1b[31mred\x1b[39m'));
 * // => Buffer.from('red')
 *
 * @example
 * ```typescript
 * // Buffer 輸入，強制轉為字串
 * stripAnsiValue(Buffer.from('\x1b[31mred\x1b[39m'), true);
 * // => 'red'
 * ```
 */
export declare function stripAnsiValue(input: Buffer, toStr: true): string;
export declare function stripAnsiValue(input: Buffer, toStr?: boolean): Buffer;
export declare function stripAnsiValue(input: string, toStr?: boolean): string;
export declare function stripAnsiValue<T>(input: T, toStr: true): string;
export declare function stripAnsiValue<T>(input: T, toStr?: boolean): T;

export {
	stripAnsiValue as default,
};

export {};
