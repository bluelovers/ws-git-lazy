//@noUnusedParameters:false
/// <reference types="node" />
/// <reference types="jest" />

/**
 * handlePrefix 函式測試
 * handlePrefix function tests
 *
 * 測試各種路徑格式（包含 Windows 和 Unix 風格）的 prefix 處理結果
 * Tests prefix processing results for various path formats (including Windows and Unix styles)
 */

import { handlePrefix } from '../lib/util';

/**
 * prefix 路徑處理測試
 * Prefix path processing tests
 *
 * 涵蓋以下路徑格式：
 * - 相對路徑（./ 和 .\）
 * - 上層路徑（../ 和 ..\）
 * - 根路徑（無前導斜線）
 * - 絕對路徑風格（/ 和 \ 開頭）
 * - Windows UNC 路徑風格（\\ 開頭）
 *
 * Covers following path formats:
 * - Relative paths (./ and .\)
 * - Parent paths (../ and ..\)
 * - Root paths (no leading slash)
 * - Absolute path style (/ and \ prefix)
 * - Windows UNC path style (\\ prefix)
 */
describe(`prefix`, () =>
{

	[
		/** 相對路徑 - Unix 風格 / Relative path - Unix style */
		`./node-novel-info`,
		/** 相對路徑 - Windows 風格 / Relative path - Windows style */
		`.\\node-novel-info`,

		/** 上層路徑 - Unix 風格 / Parent path - Unix style */
		`../node-novel-info`,
		/** 上層路徑 - Windows 風格 / Parent path - Windows style */
		`..\\node-novel-info`,

		/** 根路徑 - Unix 風格 / Root path - Unix style */
		`packages/node-novel-info`,
		/** 根路徑 - Windows 風格 / Root path - Windows style */
		`packages\\node-novel-info`,


		/** 絕對路徑風格 - 雙斜線 Unix / Absolute path style - double slash Unix */
		`//node-novel-info`,
		/** 絕對路徑風格 - 雙斜線 Windows / Absolute path style - double slash Windows */
		`\\\\node-novel-info`,

		/** 絕對路徑風格 - 單斜線 Unix / Absolute path style - single slash Unix */
		`/node-novel-info`,
		/** 絕對路徑風格 - 單斜線 Windows / Absolute path style - single slash Windows */
		`\\node-novel-info`,
	]
		.forEach(prefix =>
		{
			/**
			 * 測試特定 prefix 格式的處理結果
			 * Test processing result for specific prefix format
			 */
			test(prefix, () =>
			{

				let actual = handlePrefix(prefix);
				let expected;

				/** 使用 snapshot 比對處理結果，包含 prefixType 和 prefix / Use snapshot to compare processing result, including prefixType and prefix */
				expect(actual).toMatchSnapshot();

			});
		})
	;

})
