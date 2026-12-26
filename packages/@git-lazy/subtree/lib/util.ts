import { normalize, resolve, relative } from 'upath2';
import { isAbsolute } from "path";
import { EnumPrefixType, IOptionsHandlePrefixPath, IReturnTypeHandlePrefixPath } from './types';

/**
 * 處理 prefix 字串並判斷其類型
 *
 * 此函式會：
 * 1. 將路徑統一為正斜線格式
 * 2. 判斷 prefix 是根路徑、相對路徑還是絕對路徑
 * 3. 確保路徑格式一致性（如 `./` 開頭的路徑）
 *
 * @param prefix - 原始 prefix 路徑字串
 * @returns 包含 prefixType 和 prefix 的物件
 *
 * @example
 * ```typescript
 * // 根路徑格式
 * handlePrefix('packages/foo');
 * // => { prefixType: EnumPrefixType.ROOT, prefix: 'packages/foo' }
 *
 * // 相對路徑格式
 * handlePrefix('./node-novel-info');
 * // => { prefixType: EnumPrefixType.RELATIVE, prefix: './node-novel-info' }
 *
 * // 絕對路徑格式
 * handlePrefix('/absolute/path');
 * // => { prefixType: EnumPrefixType.ABSOLUTE, prefix: 'absolute/path' }
 * ```
 */
export function handlePrefix(prefix: string)
{
	/**
	 * 檢查是否為 ./ 或 .\ 開頭的相對路徑
	 */
	const bool = /^\.[\/\\]/.test(prefix);

	prefix = normalize(prefix);

	/**
	 * 確保 ./ 開頭的路徑在 normalize 後仍保留 ./ 前綴
	 * （normalize 可能會移除開頭的 ./）
	 */
	if (bool && !prefix.startsWith('../'))
	{
		prefix = './' + prefix;
	}

	let prefixType: EnumPrefixType = EnumPrefixType.ROOT;

	/**
	 * 處理以 / 開頭的路徑（移除前導斜線，因為它不是絕對路徑）
	 */
	if (/^\/[^\/]/.test(prefix))
	{
		prefix = prefix.slice(1);
	}
	/**
	 * 判斷為相對路徑（以 ../ 或 ./ 開頭）
	 */
	else if (prefix.startsWith('../') || prefix.startsWith('./'))
	{
		prefixType = EnumPrefixType.RELATIVE;
	}
	/**
	 * 判斷為絕對路徑（使用 isAbsolute 檢查）
	 */
	else if (isAbsolute(prefix))
	{
		prefixType = EnumPrefixType.ABSOLUTE;
	}

	return {
		prefixType,
		prefix,
	}
}

/**
 * 檢查 sub 路徑是否在 root 路徑之下（且不相等）
 *
 * 用於驗證 prefix 路徑是否在 git 倉庫根目錄範圍內，
 * 防止 prefix 指向倉庫外部
 *
 * @param sub - 待檢查的子路徑
 * @param root - 根路徑
 * @returns 如果 sub 在 root 之下且不相等則回傳 true
 *
 * @example
 * ```typescript
 * inSubPath('/repo/packages/foo', '/repo');
 * // => true
 *
 * inSubPath('/other/bar', '/repo');
 * // => false
 * ```
 */
export function inSubPath(sub: string, root: string)
{
	let r = normalize(root)
	let s = normalize(sub)

	return s.indexOf(r) === 0 && s.length > r.length
}

/**
 * 處理並解析 prefix 路徑為相對於 git 根目錄的路徑
 *
 * 此函式是 prefix 路徑處理的核心邏輯：
 * - 對於 ROOT 類型：直接使用原始 prefix
 * - 對於 RELATIVE/ABSOLUTE 類型：先解析為絕對路徑，再計算相對於 root 的相對路徑
 * - 如果解析後的路徑不在 root 範圍內，則拋出錯誤
 *
 * @param options - prefix 處理選項
 * @returns 包含解析後 prefixPath 的完整結果物件
 *
 * @example
 * ```typescript
 * handlePrefixPath({
 *   prefix: './packages/foo',
 *   prefixType: EnumPrefixType.RELATIVE,
 *   root: '/repo',
 *   cwd: '/repo/packages',
 * });
 * // => { prefixPath: 'packages/foo', ... }
 * ```
 */
export function handlePrefixPath(options: IOptionsHandlePrefixPath): IReturnTypeHandlePrefixPath
{
	let {
		prefix,
		prefixType,
		root,
		cwd,
	} = options;
	let prefixPath = prefix;

	/**
	 * 非 ROOT 類型的路徑需要解析：
	 * 1. 先基於 cwd 解析為絕對路徑
	 * 2. 檢查是否在 root 範圍內
	 * 3. 計算相對於 root 的相對路徑
	 */
	if (prefixType !== EnumPrefixType.ROOT)
	{
		prefixPath = resolve(cwd, prefix)

		if (inSubPath(prefixPath, root))
		{
			prefixPath = relative(root, prefixPath)
		}
		else
		{
			throw new Error(`prefix path is not allow: ${prefixPath}`)
		}
	}

	return {
		prefixPath,

		prefix,
		prefixType,
		root,
		cwd,
	}
}

/**
 * 斷言值為非空字串
 *
 * 用於驗證關鍵選項（如 remote、branch、root）必須為有效的非空字串，
 * 避免在 git 命令執行時出現不可預期的錯誤
 *
 * @param value - 待驗證的值
 * @param name - 值的名稱（用於錯誤訊息）
 * @throws TypeError 當值不是字串或為空字串時
 *
 * @example
 * ```typescript
 * assertString('origin', 'remote');  // 通過 / passes
 * assertString('', 'branch');        // 拋出 TypeError / throws TypeError
 * assertString(null, 'root');        // 拋出 TypeError / throws TypeError
 * ```
 */
export function assertString(value: any, name?: string): asserts value is string
{
	if (typeof value !== 'string' || !value.length)
	{
		throw new TypeError(`${name ?? 'value'} is not valid: ${value}`)
	}
}
