//@noUnusedParameters:false
/// <reference types="node" />

/**
 * handlePrefix 函式測試
 *
 * 測試各種路徑格式（包含 Windows 和 Unix 風格）的 prefix 處理結果
 */

import { describe, test, type TestContext } from 'node:test';
import { handlePrefix } from '../lib/util';

/**
 * prefix 路徑處理測試
 *
 * 涵蓋以下路徑格式：
 * - 相對路徑（./ 和 .\）
 * - 上層路徑（../ 和 ..\）
 * - 根路徑（無前導斜線）
 * - 絕對路徑風格（/ 和 \ 開頭）
 * - Windows UNC 路徑風格（\\ 開頭）
 */
describe(`prefix`, () =>
{

	[
		/** 相對路徑 - Unix 風格 */
		`./node-novel-info`,
		/** 相對路徑 - Windows 風格 */
		`.\\node-novel-info`,

		/** 上層路徑 - Unix 風格 */
		`../node-novel-info`,
		/** 上層路徑 - Windows 風格 */
		`..\\node-novel-info`,

		/** 根路徑 - Unix 風格 */
		`packages/node-novel-info`,
		/** 根路徑 - Windows 風格 */
		`packages\\node-novel-info`,


		/** 絕對路徑風格 - 雙斜線 Unix */
		`//node-novel-info`,
		/** 絕對路徑風格 - 雙斜線 Windows */
		`\\\\node-novel-info`,

		/** 絕對路徑風格 - 單斜線 Unix */
		`/node-novel-info`,
		/** 絕對路徑風格 - 單斜線 Windows */
		`\\node-novel-info`,
	]
		.forEach(prefix =>
		{
			/**
			 * 測試特定 prefix 格式的處理結果
			 */
			test(prefix, (t: TestContext) =>
			{

				let actual = handlePrefix(prefix);

				/** 使用 snapshot 比對處理結果，包含 prefixType 和 prefix */
				t.assert.snapshot(actual);

			});
		})
	;

})
