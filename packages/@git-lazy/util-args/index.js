"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.kebabCaseObject = kebabCaseObject;
exports.lazyUnParse = lazyUnParse;
const tslib_1 = require("tslib");
const lodash_1 = require("lodash");
const yargs_unparser_1 = tslib_1.__importDefault(require("yargs-unparser"));
/**
 * 將物件的鍵轉換為 kebab-case 格式
 * Convert object keys to kebab-case format
 *
 * 使用 lodash 的 kebabCase 函式處理每個鍵，
 * 適用於將 camelCase 或 snake_case 的選項鍵轉換為 CLI 參數格式
 * Uses lodash's kebabCase function to process each key,
 * suitable for converting camelCase or snakeCase option keys to CLI argument format
 *
 * @typeParam T - 輸入物件的型別 / Input object type
 * @param data - 要轉換的物件 / Object to convert
 * @returns 鍵已轉換為 kebab-case 的新物件 / New object with keys converted to kebab-case
 *
 * @example
 * ```typescript
 * import { kebabCaseObject } from '@git-lazy/util-args';
 *
 * const result = kebabCaseObject({
 *   fooBar: 'value1',
 *   baz_qux: 'value2',
 *   normalKey: 'value3'
 * });
 * // result: { 'foo-bar': 'value1', 'baz-qux': 'value2', 'normal-key': 'value3' }
 * ```
 */
function kebabCaseObject(data) {
    /**
     * 使用 reduce 遍歷物件的所有鍵值對，
     * 將每個鍵轉換為 kebab-case 後建立新物件
     * Use reduce to iterate over all key-value pairs of the object,
     * create a new object after converting each key to kebab-case
     */
    return Object.entries(data)
        .reduce((a, [k, v]) => {
        // @ts-ignore
        a[(0, lodash_1.kebabCase)(k)] = v;
        return a;
    }, {});
}
/**
 * 將選項物件轉換為 CLI 參數陣列（反向解析 yargs 參數）
 * Convert options object to CLI argument array (reverse parse yargs arguments)
 *
 * 預設會將物件鍵轉換為 kebab-case，除非指定 noKebabCase 選項。
 * 使用 yargs-unparser 將物件格式轉換為命令列參數格式。
 * By default converts object keys to kebab-case, unless noKebabCase option is specified.
 * Uses yargs-unparser to convert object format to command line argument format.
 *
 * @param data - 要轉換的選項物件 / Options object to convert
 * @param options - 轉換選項 / Conversion options
 * @param options.noKebabCase - 是否跳過 kebab-case 轉換 / Whether to skip kebab-case conversion
 * @returns CLI 參數字串陣列 / CLI argument string array
 *
 * @example
 * ```typescript
 * import { lazyUnParse } from '@git-lazy/util-args';
 *
 * // 預設行為：轉換為 kebab-case
 * // Default behavior: convert to kebab-case
 * const args = lazyUnParse({
 *   fooBar: true,
 *   outputDir: '/path/to/output'
 * });
 * // args: ['--foo-bar', '--output-dir', '/path/to/output']
 * ```
 *
 * @example
 * ```typescript
 * import { lazyUnParse } from '@git-lazy/util-args';
 *
 * // 跳過 kebab-case 轉換
 * // Skip kebab-case conversion
 * const args = lazyUnParse({
 *   'foo-bar': true,
 *   output: '/path'
 * }, { noKebabCase: true });
 * // args: ['--foo-bar', '--output', '/path']
 * ```
 */
function lazyUnParse(data, options) {
    /**
     * 若未指定 noKebabCase 選項，則先將物件鍵轉換為 kebab-case
     * If noKebabCase option is not specified, first convert object keys to kebab-case
     */
    if (!(options === null || options === void 0 ? void 0 : options.noKebabCase)) {
        data = kebabCaseObject(data);
    }
    /**
     * 使用 yargs-unparser 將選項物件轉換為 CLI 參數陣列
     * Use yargs-unparser to convert options object to CLI argument array
     */
    return (0, yargs_unparser_1.default)(data);
}
/**
 * 預設匯出 lazyUnParse 函式
 * Default export of lazyUnParse function
 */
exports.default = lazyUnParse;
//# sourceMappingURL=index.js.map