/**
 * 移除 ANSI 顏色碼工具
 * Strip ANSI color codes utility
 *
 * 用於清理 spawn 命令輸出中的 ANSI 轉義序列
 * Used to clean up ANSI escape sequences from spawn command output
 */
/**
 * 移除 ANSI 顏色碼工具
 * Strip ANSI color codes utility
 *
 * 用於清理 spawn 命令輸出中的 ANSI 轉義序列
 * Used to clean up ANSI escape sequences from spawn command output
 */
import _stripAnsi from 'strip-ansi';
import _hasAnsi from 'has-ansi';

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
export function stripAnsiValue(input: Buffer, toStr: true): string
export function stripAnsiValue(input: Buffer, toStr?: boolean): Buffer
export function stripAnsiValue(input: string, toStr?: boolean): string
export function stripAnsiValue<T>(input: T, toStr: true): string
export function stripAnsiValue<T>(input: T, toStr?: boolean): T
export function stripAnsiValue(input: string | Buffer, toStr?: boolean)
{
	/**
	 * 空值檢查：null/undefined 直接回傳，避免後續操作錯誤
	 * Null check: return null/undefined directly to avoid errors in subsequent operations
	 */
	if (!input)
	{
		return input;
	}

	/**
	 * 判斷是否為 Buffer 型別
	 * Check if input is Buffer type
	 */
	let isBuffer = typeof input !== 'string';

	/**
	 * 轉換為字串並移除 ANSI 碼
	 * Convert to string and strip ANSI codes
	 */
	let output = input.toString();
	output = _stripAnsi(output);

	/**
	 * Buffer 輸入且未要求轉字串時：
	 * 若仍有 ANSI 碼則轉回 Buffer，否則回傳原始輸入（避免不必要的轉換）
	 * When input is Buffer and not forced to string:
	 * If ANSI codes still exist, convert back to Buffer; otherwise return original input (avoid unnecessary conversion)
	 */
	if (isBuffer && !toStr)
	{
		if (_hasAnsi(output))
		{
			return Buffer.from(output);
		}

		return input;
	}

	return output;
}

/**
 * 預設匯出：移除 ANSI 顏色碼函式
 * Default export: Strip ANSI color codes function
 */
export default stripAnsiValue
