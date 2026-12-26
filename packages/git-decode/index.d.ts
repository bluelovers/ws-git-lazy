/**
 * 以八進位跳脫 (Octal Escape) 轉義非 ASCII 字元的 UTF-8 位元組（如 `\350`），
 * ASCII 可印字元維持原樣
 */
export declare function encode(s: string): string;
/**
 * 還原 encode 產生的八進位跳脫 (Octal Escape) 序列，
 * 將 `\nnn` 解析回原始位元組並組回字串
 */
export declare function decode(s: string): string;
export declare function decode2(input: string): string;
declare const _default: typeof import("./index");
export default _default;
